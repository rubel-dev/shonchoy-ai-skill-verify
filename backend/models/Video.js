import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  path: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    required: true
  },
  duration: Number,
  analysisResult: {
    skills: [{
      name: String,
      confidence: Number,
      level: String,
      details: String
    }],
    overallScore: Number,
    aiFeedback: String,
    processingTime: Number
  },
  status: {
    type: String,
    enum: ['uploaded', 'processing', 'completed', 'failed'],
    default: 'uploaded'
  },
  blockchainTxHash: String,
  isPublic: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for faster queries
videoSchema.index({ user: 1, createdAt: -1 });
videoSchema.index({ status: 1 });

export default mongoose.model('Video', videoSchema);