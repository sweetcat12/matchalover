const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Please provide a username'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [20, 'Username must be less than 20 characters'],
    match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores']
  },
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Please provide your phone number'],
    validate: {
      validator: function(v) {
        return /^\d{10,13}$/.test(v);
      },
      message: 'Phone number must be 10-13 digits'
    }
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  },
  
  // ===== USER APPROVAL =====
  accountStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  approvedAt: {
    type: Date,
    default: null
  },
  rejectionReason: {
    type: String,
    default: null
  },
  
  // ===== PASSWORD RESET =====
  resetPasswordOTP: {
    type: String,
    select: false
  },
  resetPasswordExpires: {
    type: Date,
    select: false
  },
  
  // ===== 🎮 UNIFIED POINT SYSTEM =====
  points: {
    total: { type: Number, default: 0 },
    fromReviews: { type: Number, default: 0 },
    fromGames: { type: Number, default: 0 },
    fromMissions: { type: Number, default: 0 },
    lifetime: { type: Number, default: 0 }
  },
  
  // ===== 🎮 GAME STATS =====
  gameStats: {
    totalGamesPlayed: { type: Number, default: 0 },
    totalGamesWon: { type: Number, default: 0 },
    totalGamePoints: { type: Number, default: 0 },
    winStreak: { type: Number, default: 0 },
    maxWinStreak: { type: Number, default: 0 },
    lastGameDate: { type: Date, default: null },
    
    gamesPlayedToday: { type: Number, default: 0 },
    lastResetDate: { type: Date, default: null },
    
    gamesWon: {
      memory: { type: Number, default: 0 },
      beanCatcher: { type: Number, default: 0 },
      quiz: { type: Number, default: 0 }
    },
    
    highScores: {
      memory: { type: Number, default: 0 },
      beanCatcher: { type: Number, default: 0 },
      quiz: { type: Number, default: 0 }
    },
    
    perfectGames: { type: Number, default: 0 }
  },
  
  // ===== 📊 REVIEW STATS =====
  reviewStats: {
    totalReviews: { type: Number, default: 0 },
    lastReviewDate: { type: Date, default: null },
    reviewedProducts: [{ 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Product' 
    }],
    categoriesCompleted: [{
      category: String,
      completedAt: Date
    }]
  },
  
  // ===== 🎯 MISSIONS =====
  missions: {
    active: [{
      missionId: String,
      type: String,
      name: String,
      description: String,
      requirement: Number,
      progress: { type: Number, default: 0 },
      reward: {
        points: Number,
        badge: String
      },
      startedAt: { type: Date, default: Date.now },
      expiresAt: Date
    }],
    completed: [{
      missionId: String,
      name: String,
      completedAt: { type: Date, default: Date.now },
      reward: {
        points: Number,
        badge: String
      }
    }]
  },
  
  // ===== 🏆 BADGES =====
  badges: [{
    type: {
      type: String,
      enum: ['game', 'mission', 'special'],
      required: true
    },
    tier: String,
    name: String,
    description: String,
    icon: String,
    unlockedAt: { type: Date, default: Date.now }
  }],
  
  // ===== 💰 DISCOUNT VOUCHERS =====
  vouchers: [{
    code: String,
    discount: Number,
    pointsCost: Number,
    generatedAt: { type: Date, default: Date.now },
    expiresAt: Date,
    used: { type: Boolean, default: false },
    usedAt: Date
  }],
  
  // ===== TIMESTAMPS =====
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    this.updatedAt = Date.now();
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  this.updatedAt = Date.now();
  next();
});

// Compare password for login
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Add points (unified system)
userSchema.methods.addPoints = function(amount, source) {
  this.points.total += amount;
  this.points.lifetime += amount;
  
  if (source === 'review') {
    this.points.fromReviews += amount;
  } else if (source === 'game') {
    this.points.fromGames += amount;
  } else if (source === 'mission') {
    this.points.fromMissions += amount;
  }
};

// Spend points (for vouchers)
userSchema.methods.spendPoints = function(amount) {
  if (this.points.total >= amount) {
    this.points.total -= amount;
    return true;
  }
  return false;
};

// Generate discount voucher from points
userSchema.methods.generateVoucher = function(pointsCost, discount) {
  if (this.spendPoints(pointsCost)) {
    const code = `COFFEE${discount}-${this.username.toUpperCase().slice(0, 4)}${Date.now().toString().slice(-4)}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);
    
    this.vouchers.push({
      code,
      discount,
      pointsCost,
      expiresAt
    });
    
    return { success: true, code, discount, expiresAt };
  }
  return { success: false, error: 'Insufficient points' };
};

// ✅ FIXED: Check if user can play game (5 per day limit) - NO AUTO-SAVE
userSchema.methods.canPlayGame = function() {
  const today = new Date().setHours(0, 0, 0, 0);
  const lastReset = this.gameStats.lastResetDate ? new Date(this.gameStats.lastResetDate).setHours(0, 0, 0, 0) : null;
  
  // ✅ Reset counter if new day (but DON'T save here - let caller handle it)
  if (lastReset !== today) {
    this.gameStats.gamesPlayedToday = 0;
    this.gameStats.lastResetDate = new Date();
    console.log(`🔄 Daily reset prepared for user ${this.username}`);
  }
  
  return this.gameStats.gamesPlayedToday < 5;
};

// ✅ FIXED: Get remaining games - NO AUTO-SAVE
userSchema.methods.getRemainingGames = function() {
  const today = new Date().setHours(0, 0, 0, 0);
  const lastReset = this.gameStats.lastResetDate ? new Date(this.gameStats.lastResetDate).setHours(0, 0, 0, 0) : null;
  
  // ✅ Reset counter if new day (but DON'T save here - let caller handle it)
  if (lastReset !== today) {
    this.gameStats.gamesPlayedToday = 0;
    this.gameStats.lastResetDate = new Date();
    console.log(`🔄 Daily reset prepared for user ${this.username}`);
    return 5;
  }
  
  return Math.max(0, 5 - this.gameStats.gamesPlayedToday);
};

// Calculate User Rank (based on lifetime points)
userSchema.methods.getRank = function() {
  const pts = this.points.lifetime;
  if (pts >= 1000) return { name: 'Legendary Barista', icon: '👑', color: '#8B5CF6', level: 5 };
  if (pts >= 500) return { name: 'Master Brewer', icon: '💎', color: '#F59E0B', level: 4 };
  if (pts >= 250) return { name: 'Coffee Expert', icon: '⚡', color: '#EF4444', level: 3 };
  if (pts >= 100) return { name: 'Cafe Regular', icon: '☕', color: '#10B981', level: 2 };
  return { name: 'Coffee Newbie', icon: '🌱', color: '#9CA3AF', level: 1 };
};

// Update game stats after game (with gameType mapping)
userSchema.methods.updateGameStats = function(gameType, won, score, points) {
  const today = new Date().setHours(0, 0, 0, 0);
  const lastReset = this.gameStats.lastResetDate ? new Date(this.gameStats.lastResetDate).setHours(0, 0, 0, 0) : null;
  
  // ✅ Note: We don't auto-save here because this is already called within a save operation
  if (lastReset !== today) {
    this.gameStats.gamesPlayedToday = 0;
    this.gameStats.lastResetDate = new Date();
  }
  
  this.gameStats.gamesPlayedToday += 1;
  this.gameStats.totalGamesPlayed += 1;
  
  // Convert kebab-case to camelCase
  const gameTypeMap = {
    'memory': 'memory',
    'bean-catcher': 'beanCatcher',
    'quiz': 'quiz',
    'latte-art': 'latteArt'
  };
  
  const mappedGameType = gameTypeMap[gameType] || gameType;
  
  if (won) {
    this.gameStats.totalGamesWon += 1;
    
    // Use mapped game type
    if (this.gameStats.gamesWon[mappedGameType] !== undefined) {
      this.gameStats.gamesWon[mappedGameType] += 1;
    }
    
    // Track total game points
    this.gameStats.totalGamePoints += points;
    
    // Add points to unified system
    this.addPoints(points, 'game');
    
    // Update streak
    const lastGame = this.gameStats.lastGameDate ? new Date(this.gameStats.lastGameDate).setHours(0, 0, 0, 0) : null;
    
    if (lastGame === today) {
      // Same day - don't change streak
    } else if (lastGame === today - 86400000) {
      // Yesterday - increment streak
      this.gameStats.winStreak += 1;
      if (this.gameStats.winStreak > this.gameStats.maxWinStreak) {
        this.gameStats.maxWinStreak = this.gameStats.winStreak;
      }
    } else {
      // More than 1 day gap - reset streak
      this.gameStats.winStreak = 1;
    }
    
    // Update high score using mapped game type
    if (this.gameStats.highScores[mappedGameType] !== undefined && score > this.gameStats.highScores[mappedGameType]) {
      this.gameStats.highScores[mappedGameType] = score;
    }
    
    // Perfect game
    if (score === 100) {
      this.gameStats.perfectGames += 1;
    }
  } else {
    this.gameStats.winStreak = 0;
  }
  
  this.gameStats.lastGameDate = new Date();
};

// Update review stats and add points
userSchema.methods.updateReviewStats = function(productId) {
  this.reviewStats.totalReviews += 1;
  this.reviewStats.lastReviewDate = new Date();
  
  if (!this.reviewStats.reviewedProducts.includes(productId)) {
    this.reviewStats.reviewedProducts.push(productId);
  }
  
  this.addPoints(20, 'review');
};

// Check and update missions
userSchema.methods.updateMissions = async function(action) {
  const completedMissions = [];
  
  for (let mission of this.missions.active) {
    if (action.type === 'review' && mission.type.includes('review')) {
      mission.progress += 1;
    } else if (action.type === 'category' && mission.type === 'category' && action.category === mission.category) {
      mission.progress += 1;
    }
    
    if (mission.progress >= mission.requirement) {
      this.addPoints(mission.reward.points, 'mission');
      
      if (mission.reward.badge) {
        this.badges.push({
          type: 'mission',
          name: mission.reward.badge,
          icon: '🏆',
          description: mission.description
        });
      }
      
      this.missions.completed.push({
        missionId: mission.missionId,
        name: mission.name,
        completedAt: new Date(),
        reward: mission.reward
      });
      
      completedMissions.push(mission);
    }
  }
  
  this.missions.active = this.missions.active.filter(m => 
    !completedMissions.some(cm => cm.missionId === m.missionId)
  );
  
  return completedMissions;
};

// Check and award discount badges based on lifetime points
userSchema.methods.checkDiscountBadges = function() {
  const totalPoints = this.points.lifetime;
  const newBadges = [];
  
  const badgeTiers = [
    { points: 100, tier: 'bronze', discount: 5, icon: '🥉', name: 'Bronze Achiever' },
    { points: 300, tier: 'silver', discount: 10, icon: '🥈', name: 'Silver Champion' },
    { points: 600, tier: 'gold', discount: 15, icon: '🥇', name: 'Gold Master' },
    { points: 1000, tier: 'platinum', discount: 20, icon: '💎', name: 'Platinum Elite' },
    { points: 2000, tier: 'ultimate', discount: 30, icon: '👑', name: 'Ultimate Legend' }
  ];
  
  for (const badge of badgeTiers) {
    const hasThisBadge = this.badges.some(b => b.tier === badge.tier && b.type === 'game');
    
    if (totalPoints >= badge.points && !hasThisBadge) {
      const voucherCode = `COFFEE${badge.discount}-${this.username.toUpperCase().slice(0, 4)}${Date.now().toString().slice(-4)}`;
      
      this.badges.push({
        type: 'game',
        tier: badge.tier,
        name: badge.name,
        description: `Unlocked by earning ${badge.points} lifetime points`,
        icon: badge.icon
      });
      
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 90);
      
      this.vouchers.push({
        code: voucherCode,
        discount: badge.discount,
        pointsCost: 0,
        expiresAt
      });
      
      newBadges.push({
        ...badge,
        voucherCode,
        expiresAt
      });
    }
  }
  
  return newBadges;
};

// Get next badge tier info
userSchema.methods.getNextBadge = function() {
  const totalPoints = this.points.lifetime;
  
  const badgeTiers = [
    { points: 100, tier: 'bronze', discount: 5, icon: '🥉', name: 'Bronze Achiever' },
    { points: 300, tier: 'silver', discount: 10, icon: '🥈', name: 'Silver Champion' },
    { points: 600, tier: 'gold', discount: 15, icon: '🥇', name: 'Gold Master' },
    { points: 1000, tier: 'platinum', discount: 20, icon: '💎', name: 'Platinum Elite' },
    { points: 2000, tier: 'ultimate', discount: 30, icon: '👑', name: 'Ultimate Legend' }
  ];
  
  for (const tier of badgeTiers) {
    const hasThisBadge = this.badges.some(b => b.tier === tier.tier && b.type === 'game');
    if (!hasThisBadge && totalPoints < tier.points) {
      return {
        ...tier,
        progress: totalPoints,
        remaining: tier.points - totalPoints
      };
    }
  }
  
  return null;
};

// Get all badge tier progress
userSchema.methods.getAllBadgeProgress = function() {
  const totalPoints = this.points.lifetime;
  
  const badgeTiers = [
    { points: 100, tier: 'bronze', discount: 5, icon: '🥉', name: 'Bronze Achiever' },
    { points: 300, tier: 'silver', discount: 10, icon: '🥈', name: 'Silver Champion' },
    { points: 600, tier: 'gold', discount: 15, icon: '🥇', name: 'Gold Master' },
    { points: 1000, tier: 'platinum', discount: 20, icon: '💎', name: 'Platinum Elite' },
    { points: 2000, tier: 'ultimate', discount: 30, icon: '👑', name: 'Ultimate Legend' }
  ];
  
  return badgeTiers.map(tier => {
    const hasThisBadge = this.badges.some(b => b.tier === tier.tier && b.type === 'game');
    const progress = Math.min((totalPoints / tier.points) * 100, 100);
    
    return {
      ...tier,
      unlocked: hasThisBadge,
      progress: totalPoints,
      progressPercent: progress
    };
  });
};

// Virtual property for discount badges - FIXED VERSION
userSchema.virtual('discountBadges').get(function() {
  // ✅ Add null/undefined check
  if (!this.badges || !Array.isArray(this.badges)) {
    return [];
  }
  return this.badges.filter(b => b && b.type === 'game');
});

// Make sure virtuals are included when converting to JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

const User = mongoose.model('User', userSchema);

module.exports = User;