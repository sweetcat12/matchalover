const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Product ID is required'],
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  comment: {
    type: String,
    trim: true,
    default: ''
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true
  },
  customerEmail: {
    type: String,
    trim: true,
    lowercase: true
  },
  image: {
    type: String, // Base64 encoded image
    default: null
  },
  
  // ===== 🎮 OPTIONAL GAME TRACKING (NOT REQUIRED) =====
  // These fields are now optional - customer can skip games after review
  gameAttempted: {
    type: Boolean,
    default: false
  },
  gameWon: {
    type: Boolean,
    default: false
  },
  gameSession: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GameSession',
    default: null
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  retryUsed: {
    type: Boolean,
    default: false
  },
  
  // ===== VERIFICATION =====
  isVerified: {
    type: Boolean,
    default: false
  },
  verifiedAt: {
    type: Date,
    default: null
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

// Compound indexes
feedbackSchema.index({ productId: 1, rating: -1 });
feedbackSchema.index({ productId: 1, createdAt: -1 });
feedbackSchema.index({ userId: 1, createdAt: -1 });
feedbackSchema.index({ userId: 1, gameWon: 1 });

// Virtual for formatted date
feedbackSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString();
});

// Static method to get product rating summary
feedbackSchema.statics.getProductSummary = async function(productId) {
  const result = await this.aggregate([
    { $match: { productId: mongoose.Types.ObjectId(productId) } },
    {
      $group: {
        _id: '$productId',
        totalReviews: { $sum: 1 },
        averageRating: { $avg: '$rating' },
        totalGamesWon: { $sum: { $cond: ['$gameWon', 1, 0] } },
        ratings: {
          $push: {
            rating: '$rating',
            comment: '$comment',
            customerName: '$customerName',
            gameWon: '$gameWon',
            createdAt: '$createdAt'
          }
        }
      }
    }
  ]);
  
  return result[0] || {
    totalReviews: 0,
    averageRating: 0,
    totalGamesWon: 0,
    ratings: []
  };
};

const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;