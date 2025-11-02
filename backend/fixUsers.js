const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/coffeeplease');

async function fixUsers() {
  try {
    console.log('🔧 Starting user fix...\n');
    
    // Use raw MongoDB update to avoid validation issues
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');
    
    const users = await usersCollection.find({}).toArray();
    
    console.log(`Found ${users.length} users to fix\n`);
    
    for (let user of users) {
      console.log(`Fixing user: ${user.email}`);
      
      const updates = {};
      
      // Fix points
      if (!user.points || typeof user.points !== 'object') {
        updates.points = {
          total: 0,
          fromReviews: 0,
          fromGames: 0,
          fromMissions: 0,
          lifetime: 0
        };
      }
      
      // Fix gameStats
      if (!user.gameStats || typeof user.gameStats !== 'object') {
        updates.gameStats = {
          totalGamesPlayed: 0,
          totalGamesWon: 0,
          winStreak: 0,
          maxWinStreak: 0,
          lastGameDate: null,
          gamesPlayedToday: 0,
          lastResetDate: null,
          gamesWon: { memory: 0, beanCatcher: 0, quiz: 0 },
          highScores: { memory: 0, beanCatcher: 0, quiz: 0 },
          perfectGames: 0
        };
      }
      
      // Fix reviewStats (handle corrupted data)
      if (!user.reviewStats || typeof user.reviewStats !== 'object') {
        updates.reviewStats = {
          totalReviews: 0,
          lastReviewDate: null,
          reviewedProducts: [],
          categoriesCompleted: []
        };
      } else {
        // Fix corrupted categoriesCompleted
        if (!Array.isArray(user.reviewStats.categoriesCompleted)) {
          updates['reviewStats.categoriesCompleted'] = [];
        }
        
        // Fix corrupted reviewedProducts
        if (!Array.isArray(user.reviewStats.reviewedProducts)) {
          updates['reviewStats.reviewedProducts'] = [];
        }
      }
      
      // Fix missions
      if (!user.missions || typeof user.missions !== 'object') {
        updates.missions = {
          active: [],
          completed: []
        };
      }
      
      // Fix badges
      if (!Array.isArray(user.badges)) {
        updates.badges = [];
      }
      
      // Fix vouchers
      if (!Array.isArray(user.vouchers)) {
        updates.vouchers = [];
      }
      
      // Apply updates if any
      if (Object.keys(updates).length > 0) {
        await usersCollection.updateOne(
          { _id: user._id },
          { $set: updates }
        );
        console.log(`✅ Fixed: ${user.email} (${Object.keys(updates).length} fields updated)`);
      } else {
        console.log(`✅ OK: ${user.email} (no fixes needed)`);
      }
      console.log('');
    }
    
    console.log('🎉 All users fixed!\n');
    
    // Verify the fix
    console.log('🔍 Verifying fixes...\n');
    const User = require('./models/User');
    const fixedUsers = await User.find({});
    
    for (let user of fixedUsers) {
      console.log(`✓ ${user.email}:`);
      console.log(`  - Points: ${user.points?.total || 0}`);
      console.log(`  - Games Played: ${user.gameStats?.totalGamesPlayed || 0}`);
      console.log(`  - Reviews: ${user.reviewStats?.totalReviews || 0}`);
    }
    
    console.log('\n✅ Verification complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Connect to MongoDB then run fix
mongoose.connection.once('open', () => {
  console.log('✅ MongoDB Connected\n');
  fixUsers();
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});