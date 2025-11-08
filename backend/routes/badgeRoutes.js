import express from 'express';
import {
  createBadgeFromVideo,
  getMyBadges,
  verifyBadge
} from '../controllers/badgeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/create-from-video/:videoId', createBadgeFromVideo);
router.get('/my-badges', getMyBadges);
router.get('/verify/:badgeId', verifyBadge);

export default router;