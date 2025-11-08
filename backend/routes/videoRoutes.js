import express from 'express';
import {
  uploadVideo,
  analyzeVideo,
  getMyVideos,
  getVideo
} from '../controllers/videoController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.use(protect);

router.post('/upload', upload, uploadVideo);
router.post('/:id/analyze', analyzeVideo);
router.get('/my-videos', getMyVideos);
router.get('/:id', getVideo);

export default router;