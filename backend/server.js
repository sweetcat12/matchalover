const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config');

// Initialize app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware - CORS must be before routes
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite frontend URL
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const passportRoutes = require('./routes/passportRoutes');
const gameRoutes = require('./routes/gameRoutes');

// Register routes with logging
console.log('📡 Registering routes...');

app.use('/api/auth', authRoutes);
console.log('✅ Auth routes registered');

app.use('/api/products', productRoutes);
console.log('✅ Product routes registered');

app.use('/api/feedback', feedbackRoutes);
console.log('✅ Feedback routes registered');

app.use('/api/admin', adminRoutes);
console.log('✅ Admin routes registered');

app.use('/api/notifications', notificationRoutes);
console.log('✅ Notification routes registered');

app.use('/api/passport', passportRoutes);
console.log('✅ Passport routes registered');

app.use('/api/games', gameRoutes);
console.log('✅ Game routes registered');

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ 
    message: 'CoffeePlease API is running!',
    availableRoutes: [
      '/api/auth',
      '/api/products',
      '/api/feedback',
      '/api/admin',
      '/api/notifications',
      '/api/passport',
      '/api/games',
      '/api/debug/user/:userId (temporary debug endpoint)'
    ]
  });
});

// 🔍 DEBUG ENDPOINT - Remove after testing
app.get('/api/debug/user/:userId', async (req, res) => {
  try {
    const User = require('./models/User');
    const Feedback = require('./models/Feedback');
    
    const user = await User.findById(req.params.userId);
    const feedbacks = await Feedback.find({ userId: req.params.userId });
    
    if (!user) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }
    
    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          username: user.username
        },
        points: user.points || {
          total: 0,
          fromReviews: 0,
          fromGames: 0,
          fromMissions: 0,
          lifetime: 0
        },
        reviewStats: user.reviewStats || {
          totalReviews: 0,
          reviewedProducts: []
        },
        gameStats: {
          totalGamesPlayed: user.gameStats?.totalGamesPlayed || 0,
          totalGamesWon: user.gameStats?.totalGamesWon || 0,
          gamesPlayedToday: user.gameStats?.gamesPlayedToday || 0,
          winStreak: user.gameStats?.winStreak || 0
        },
        feedbackCount: feedbacks.length,
        feedbacks: feedbacks.map(f => ({
          id: f._id,
          productId: f.productId,
          rating: f.rating,
          comment: f.comment,
          createdAt: f.createdAt
        })),
        rank: user.getRank()
      }
    });
  } catch (error) {
    console.error('❌ Debug endpoint error:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 Not Found:', req.method, req.url);
  res.status(404).json({
    success: false,
    error: 'Route not found',
    requestedUrl: req.url,
    availableRoutes: [
      '/api/auth',
      '/api/products',
      '/api/feedback',
      '/api/admin',
      '/api/notifications',
      '/api/passport',
      '/api/games'
    ]
  });
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
  console.log(`🎮 Test game API: http://localhost:${PORT}/api/games/can-play/test`);
  console.log(`🎫 Test passport API: http://localhost:${PORT}/api/passport/test`);
  console.log(`🔍 Debug user: http://localhost:${PORT}/api/debug/user/YOUR_USER_ID`);
  console.log(`\n📊 Available endpoints:`);
  console.log(`   - GET  /api/debug/user/:userId (Check user points & reviews)`);
  console.log(`   - GET  /api/games/stats/:userId`);
  console.log(`   - GET  /api/passport/:userId`);
  console.log(`   - GET  /api/feedback/user/:userId\n`);
});

module.exports = app;