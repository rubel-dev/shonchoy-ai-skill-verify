import Badge from '../models/Badge.js';
import Video from '../models/Video.js';
import BlockchainService from '../utils/blockchain.js';

// @desc    Create badge from video analysis
// @route   POST /api/badges/create-from-video/:videoId
// @access  Private
export const createBadgeFromVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);
    
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    if (video.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Video analysis not completed yet'
      });
    }

    // Create badge based on highest scored skill
    const highestSkill = video.analysisResult.skills.reduce((prev, current) => 
      (prev.confidence > current.confidence) ? prev : current
    );

    const badgeData = {
      user: req.user.id,
      video: video._id,
      name: highestSkill.name,
      description: `Verified ${highestSkill.level} ${highestSkill.name} skill`,
      level: highestSkill.level,
      score: highestSkill.confidence,
      skills: video.analysisResult.skills.map(skill => skill.name),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
    };

    const badge = await Badge.create(badgeData);

    // Issue on blockchain
    const blockchainResult = await BlockchainService.issueBadge(badge);
    
    if (blockchainResult.success) {
      badge.blockchainTxHash = blockchainResult.transaction.txHash;
      badge.verificationUrl = blockchainResult.transaction.verificationUrl;
      await badge.save();
    }

    res.status(201).json({
      success: true,
      message: 'Badge created successfully',
      data: {
        badge,
        blockchain: blockchainResult
      }
    });
  } catch (error) {
    console.error('Create badge error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create badge'
    });
  }
};

// @desc    Get user's badges
// @route   GET /api/badges/my-badges
// @access  Private
export const getMyBadges = async (req, res) => {
  try {
    const badges = await Badge.find({ user: req.user.id, isActive: true })
      .populate('video')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: badges.length,
      data: badges
    });
  } catch (error) {
    console.error('Get badges error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch badges'
    });
  }
};

// @desc    Verify badge on blockchain
// @route   GET /api/badges/verify/:badgeId
// @access  Public
export const verifyBadge = async (req, res) => {
  try {
    const badge = await Badge.findById(req.params.badgeId)
      .populate('user', 'name email')
      .populate('video');

    if (!badge) {
      return res.status(404).json({
        success: false,
        message: 'Badge not found'
      });
    }

    const verification = await BlockchainService.verifyTransaction(badge.blockchainTxHash);

    res.json({
      success: true,
      data: {
        badge,
        verification
      }
    });
  } catch (error) {
    console.error('Verify badge error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify badge'
    });
  }
};