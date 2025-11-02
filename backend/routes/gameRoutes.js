const express = require('express');
const router = express.Router();
const GameSession = require('../models/GameSession');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const Product = require('../models/Product');
const { generateQuizQuestions, generateRandomCoffeeQuiz } = require('../utils/aiQuizGenerator');

// ===== GET RANDOM COFFEE QUIZ (For standalone games) =====
router.post('/quiz/random', async (req, res) => {
  try {
    const { userId } = req.body;
    
    const user = await User.findById(userId);
    const totalWins = user?.gameStats?.totalGamesWon || 0;
    
    // Determine difficulty based on total wins
    let userLevel = 'beginner';
    if (totalWins >= 16) userLevel = 'expert';
    else if (totalWins >= 6) userLevel = 'regular';

    // Generate random AI questions
    const quizData = await generateRandomCoffeeQuiz(userLevel);

    res.json({ 
      success: true, 
      data: {
        questions: quizData.questions,
        difficulty: userLevel,
        generatedBy: quizData.generatedBy,
        topics: quizData.topics || []
      }
    });
  } catch (error) {
    console.error('Error generating random quiz:', error);
    res.status(500).json({ success: false, error: 'Failed to generate quiz' });
  }
});

// ===== GET AI-POWERED QUIZ QUESTIONS (For review-based games) =====
router.post('/quiz/generate', async (req, res) => {
  try {
    const { productId, userId, rating, comment } = req.body;
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    const user = await User.findById(userId);
    const totalWins = user?.gameStats?.totalGamesWon || 0;
    
    // Determine difficulty based on total wins
    let userLevel = 'beginner';
    if (totalWins >= 16) userLevel = 'expert';
    else if (totalWins >= 6) userLevel = 'regular';

    const userReview = {
      rating: rating || 5,
      comment: comment || ''
    };

    // Generate AI-powered questions
    const quizData = await generateQuizQuestions(product, userReview, userLevel);

    res.json({ 
      success: true, 
      data: {
        questions: quizData.questions,
        difficulty: userLevel,
        generatedBy: quizData.generatedBy,
        productName: product.name
      }
    });
  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ success: false, error: 'Failed to generate quiz' });
  }
});

// ===== SUBMIT GAME RESULT (WITH DAILY LIMIT) =====
router.post('/submit', async (req, res) => {
  try {
    const { 
      userId, 
      feedbackId, 
      productId, 
      gameType, 
      score, 
      passed, 
      duration,
      isRetry = false
    } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // ✅ Check if user can play (this will reset counter if new day)
    const canPlay = user.canPlayGame();
    if (!canPlay) {
      return res.status(429).json({ 
        success: false, 
        error: 'Daily game limit reached (5 games per day)',
        remainingGames: 0
      });
    }

    // Calculate points ONLY if won
    let pointsEarned = 0;
    let bonuses = {
      perfectBonus: 0,
      speedBonus: 0,
      streakMultiplier: 1
    };

    if (passed) {
      // Base points based on difficulty
      const totalWins = user.gameStats.totalGamesWon;
      let basePoints = 10;
      if (totalWins >= 16) basePoints = 25; // Expert
      else if (totalWins >= 6) basePoints = 15; // Regular
      
      // If retry, half points
      if (isRetry) {
        basePoints = Math.floor(basePoints / 2);
      }
      
      pointsEarned = basePoints;

      // Performance bonuses
      if (score >= 100) {
        bonuses.perfectBonus = 5;
        pointsEarned += 5;
      }

      const timeLeft = 30 - duration;
      if (timeLeft >= 8) {
        bonuses.speedBonus = 3;
        pointsEarned += 3;
      }

      // Streak multiplier
      const streak = user.gameStats.winStreak;
      if (streak >= 7) {
        bonuses.streakMultiplier = 3;
      } else if (streak >= 3) {
        bonuses.streakMultiplier = 2;
      }

      pointsEarned = Math.floor(pointsEarned * bonuses.streakMultiplier);
    }

    // Create game session
    const sessionData = {
      userId,
      gameType,
      score,
      passed,
      duration,
      pointsEarned,
      bonuses,
      gameData: { isRetry, standalone: !feedbackId }
    };
    
    // Only add feedbackId and productId if they exist
    if (feedbackId) sessionData.feedbackId = feedbackId;
    if (productId) sessionData.productId = productId;
    
    const gameSession = new GameSession(sessionData);
    await gameSession.save();

    // Update user stats (increments daily counter)
    user.updateGameStats(gameType, passed, score, pointsEarned);
    
    // Check for new discount badges (POINTS-BASED)
    const newBadges = user.checkDiscountBadges();
    
    // ✅ CRITICAL: Save user ONCE with all updates
    await user.save();
    
    // ✅ Get remaining games AFTER save
    const remainingGames = user.getRemainingGames();

    console.log(`✅ Game submitted - User: ${user.username}, Remaining: ${remainingGames}/5`);

    // Update feedback if exists (only for review-tied games)
    if (feedbackId) {
      try {
        const feedback = await Feedback.findById(feedbackId);
        if (feedback) {
          feedback.gameAttempted = true;
          feedback.gameWon = passed;
          feedback.gameSession = gameSession._id;
          feedback.pointsEarned = pointsEarned;
          if (isRetry) feedback.retryUsed = true;
          await feedback.save();
        }
      } catch (err) {
        console.error('Error updating feedback:', err);
      }
    }

    res.json({ 
      success: true, 
      data: { 
        gameSession,
        pointsEarned,
        totalPoints: user.gameStats.totalGamePoints,
        totalWins: user.gameStats.totalGamesWon,
        winStreak: user.gameStats.winStreak,
        newBadges,
        canRetry: !passed && !isRetry,
        rank: user.getRank(),
        remainingGames,
        gamesPlayedToday: user.gameStats.gamesPlayedToday
      } 
    });
  } catch (error) {
    console.error('Error submitting game:', error);
    res.status(500).json({ success: false, error: 'Failed to submit game result' });
  }
});

// ===== GET USER GAME STATS (WITH VOUCHERS & BADGES) =====
router.get('/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId)
      .select('gameStats reviewStats points vouchers badges missions');
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Get detailed stats from game sessions
    let detailedStats = null;
    try {
      if (typeof GameSession.getUserStats === 'function') {
        detailedStats = await GameSession.getUserStats(userId);
      }
    } catch (statsError) {
      console.error('Error fetching detailed stats:', statsError);
    }
    
    // ✅ Get remaining games (this will reset if new day)
    const remainingGames = user.getRemainingGames();
    const canPlayGame = user.canPlayGame();
    
    // ✅ If counter was reset, save the user
    if (user.isModified('gameStats')) {
      await user.save();
      console.log(`✅ User stats saved after daily reset for ${user.username}`);
    }
    
    const rank = user.getRank();
    
    res.json({ 
      success: true, 
      data: {
        gameStats: user.gameStats,
        reviewStats: user.reviewStats,
        points: user.points,
        vouchers: user.vouchers || [],
        badges: user.badges || [],
        missions: user.missions,
        rank,
        discountBadges: user.discountBadges || [],
        detailed: detailedStats,
        remainingGamesToday: remainingGames,
        canPlayGame: canPlayGame,
        gamesPlayedToday: user.gameStats.gamesPlayedToday
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch stats',
      message: error.message 
    });
  }
});

// ===== CHECK IF USER CAN PLAY (Quick endpoint for frontend) =====
router.get('/can-play/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // ✅ Check and get remaining games
    const canPlay = user.canPlayGame();
    const remainingGames = user.getRemainingGames();
    
    // ✅ If counter was reset, save the user
    if (user.isModified('gameStats')) {
      await user.save();
      console.log(`✅ User stats saved after daily reset check for ${user.username}`);
    }
    
    res.json({ 
      success: true, 
      data: {
        canPlay,
        remainingGames,
        gamesPlayedToday: user.gameStats.gamesPlayedToday,
        lastResetDate: user.gameStats.lastResetDate
      }
    });
  } catch (error) {
    console.error('Error checking play status:', error);
    res.status(500).json({ success: false, error: 'Failed to check play status' });
  }
});

// ===== GET LEADERBOARD =====
router.get('/leaderboard/:period', async (req, res) => {
  try {
    const { period } = req.params; // 'daily', 'weekly', 'alltime'
    
    let dateFilter = {};
    const now = new Date();
    
    if (period === 'daily') {
      const startOfDay = new Date(now.setHours(0, 0, 0, 0));
      dateFilter = { 'gameStats.lastGameDate': { $gte: startOfDay } };
    } else if (period === 'weekly') {
      const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      startOfWeek.setHours(0, 0, 0, 0);
      dateFilter = { 'gameStats.lastGameDate': { $gte: startOfWeek } };
    }
    
    const leaderboard = await User.find(dateFilter)
      .select('username name gameStats reviewStats')
      .sort({ 'gameStats.totalGamePoints': -1 })
      .limit(50);
    
    const formattedLeaderboard = leaderboard.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      username: user.username,
      name: user.name,
      points: user.gameStats.totalGamePoints,
      wins: user.gameStats.totalGamesWon,
      winStreak: user.gameStats.winStreak,
      totalReviews: user.reviewStats.totalReviews,
      currentRank: user.getRank()
    }));
    
    res.json({ success: true, data: formattedLeaderboard });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch leaderboard' });
  }
});

// ===== DEBUG ENDPOINT (Temporary - for troubleshooting) =====
router.get('/debug/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    const today = new Date().setHours(0, 0, 0, 0);
    const lastReset = user.gameStats.lastResetDate ? new Date(user.gameStats.lastResetDate).setHours(0, 0, 0, 0) : null;
    
    res.json({
      success: true,
      username: user.username,
      gamesPlayedToday: user.gameStats.gamesPlayedToday,
      lastResetDate: user.gameStats.lastResetDate,
      todayDate: new Date(today),
      lastResetDateFormatted: lastReset ? new Date(lastReset) : 'NEVER SET',
      todayTimestamp: today,
      lastResetTimestamp: lastReset,
      shouldReset: lastReset !== today,
      comparison: {
        today: today,
        lastReset: lastReset,
        areEqual: lastReset === today,
        difference: lastReset ? (today - lastReset) : 'N/A'
      },
      serverTime: new Date(),
      serverTimezonOffset: new Date().getTimezoneOffset()
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;