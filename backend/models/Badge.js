import mongoose from 'mongoose';

const badgeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  video: {
    type: mongoose.Schema.ObjectId,
    ref: 'Video',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  skills: [String],
  imageUrl: String,
  blockchainTxHash: {
    type: String,
    unique: true
  },
  verificationUrl: String,
  isActive: {
    type: Boolean,
    default: true
  },
  expiresAt: Date
}, {
  timestamps: true
});

// Compound index
badgeSchema.index({ user: 1, name: 1 });
badgeSchema.index({ blockchainTxHash: 1 });

// Virtual for isExpired
badgeSchema.virtual('isExpired').get(function() {
  return this.expiresAt && this.expiresAt < new Date();
});

export default mongoose.model('Badge', badgeSchema);