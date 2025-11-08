import Video from '../models/Video.js';
import AIAnalyzer from '../utils/aiAnalyzer.js';
import BlockchainService from '../utils/blockchain.js';

// @desc    Upload video for analysis
// @route   POST /api/videos/upload
// @access  Private
export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a video file'
      });
    }

    const video = await Video.create({
      user: req.user.id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path,
      size: req.file.size
    });

    res.status(201).json({
      success: true,
      message: 'Video uploaded successfully',
      data: video
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Video upload failed'
    });
  }
};

// @desc    Analyze uploaded video
// @route   POST /api/videos/:id/analyze
// @access  Private
export const analyzeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    // Check if user owns the video
    if (video.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to analyze this video'
      });
    }

    // Update status to processing
    video.status = 'processing';
    await video.save();

    // Start AI analysis
    const analysisResult = await AIAnalyzer.analyzeVideo(video.path, req.user.id);
    
    if (!analysisResult.success) {
      video.status = 'failed';
      await video.save();
      
      return res.status(500).json({
        success: false,
        message: 'Video analysis failed'
      });
    }

    // Update video with analysis results
    video.analysisResult = analysisResult.analysis;
    video.status = 'completed';
    await video.save();

    res.json({
      success: true,
      message: 'Video analysis completed',
      data: {
        video,
        analysis: analysisResult.analysis
      }
    });
  } catch (error) {
    console.error('Analysis error:', error);
    
    // Update video status to failed
    await Video.findByIdAndUpdate(req.params.id, { status: 'failed' });
    
    res.status(500).json({
      success: false,
      message: 'Video analysis failed'
    });
  }
};

// @desc    Get user's videos
// @route   GET /api/videos/my-videos
// @access  Private
export const getMyVideos = async (req, res) => {
  try {
    const videos = await Video.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate('user', 'name email');

    res.json({
      success: true,
      count: videos.length,
      data: videos
    });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch videos'
    });
  }
};

// @desc    Get single video
// @route   GET /api/videos/:id
// @access  Private
export const getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id).populate('user', 'name email');
    
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    // Check if user owns the video
    if (video.user._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this video'
      });
    }

    res.json({
      success: true,
      data: video
    });
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch video'
    });
  }
};