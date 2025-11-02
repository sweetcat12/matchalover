const mongoose = require('mongoose');

const gameSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  feedbackId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Feedback',
    required: false, // 🆕 CHANGED: Now optional for standalone games
    index: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false, // 🆕 ADDED: Optional for standalone games
    index: true
  },
  gameType: {
    type: String,
    enum: ['memory', 'bean-catcher', 'quiz', 'latte-art'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  passed: {
    type: Boolean,
    required: true
  },
  duration: {
    type: Number, // Time taken in seconds
    required: true
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  bonuses: {
    type: mongoose.Schema.Types.Mixed, // Store bonus details
    default: {}
  },
  gameData: {
    type: mongoose.Schema.Types.Mixed, // Store game-specific data
    default: {}
  },
  isPerfect: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

// Compound indexes for analytics
gameSessionSchema.index({ userId: 1, gameType: 1 });
gameSessionSchema.index({ userId: 1, passed: 1 });
gameSessionSchema.index({ gameType: 1, score: -1 });
gameSessionSchema.index({ createdAt: -1 });
gameSessionSchema.index({ feedbackId: 1 }); // 🆕 ADDED

// Static method to get user game history
gameSessionSchema.statics.getUserHistory = async function(userId, limit = 10) {
  return await this.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('feedbackId', 'productId rating comment')
    .populate('productId', 'name category');
};

// 🆕 ADDED: Static method to get user stats
gameSessionSchema.statics.getUserStats = async function(userId) {
  const stats = await this.aggregate([
    { $match: { userId: mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: '$gameType',
        totalPlayed: { $sum: 1 },
        totalWins: { $sum: { $cond: ['$passed', 1, 0] } },
        totalPoints: { $sum: '$pointsEarned' },
        avgScore: { $avg: '$score' },
        highScore: { $max: '$score' }
      }
    }
  ]);
  
  return stats;
};

// Static method to get leaderboard
gameSessionSchema.statics.getLeaderboard = async function(gameType, limit = 10) {
  return await this.aggregate([
    { $match: gameType ? { gameType, passed: true } : { passed: true } },
    {
      $group: {
        _id: '$userId',
        totalScore: { $sum: '$score' },
        gamesPlayed: { $sum: 1 },
        perfectGames: {
          $sum: { $cond: ['$isPerfect', 1, 0] }
        },
        avgScore: { $avg: '$score' },
        highestScore: { $max: '$score' }
      }
    },
    { $sort: { totalScore: -1 } },
    { $limit: limit },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user'
      }
    },
    { $unwind: '$user' },
    {
      $project: {
        username: '$user.username',
        name: '$user.name',
        totalScore: 1,
        gamesPlayed: 1,
        perfectGames: 1,
        avgScore: { $round: ['$avgScore', 1] },
        highestScore: 1
      }
    }
  ]);
};

// Static method to get game statistics
gameSessionSchema.statics.getGameStats = async function(gameType) {
  const stats = await this.aggregate([
    { $match: gameType ? { gameType } : {} },
    {
      $group: {
        _id: '$gameType',
        totalPlayed: { $sum: 1 },
        totalPassed: {
          $sum: { $cond: ['$passed', 1, 0] }
        },
        avgScore: { $avg: '$score' },
        avgTime: { $avg: '$duration' },
        perfectGames: {
          $sum: { $cond: ['$isPerfect', 1, 0] }
        }
      }
    },
    {
      $project: {
        gameType: '$_id',
        totalPlayed: 1,
        totalPassed: 1,
        passRate: {
          $multiply: [
            { $divide: ['$totalPassed', '$totalPlayed'] },
            100
          ]
        },
        avgScore: { $round: ['$avgScore', 1] },
        avgTime: { $round: ['$avgTime', 1] },
        perfectGames: 1
      }
    }
  ]);

  return stats;
};

const GameSession = mongoose.model('GameSession', gameSessionSchema);

module.exports = GameSession;