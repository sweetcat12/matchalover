const mongoose = require('mongoose');
const User = require('./models/User');
const GameSession = require('./models/GameSession');

// Use the same connection as server.js
const connectDB = require('./config');

console.log('🔗 Connecting to MongoDB...');

// Connect using the same method as server.js
connectDB().then(async () => {
  console.log('✅ Connected to MongoDB\n');
  await fixGameStats();
}).catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1);
});

async function fixGameStats() {
  try {
    console.log('🔍 Checking all users...\n');
    
    const users = await User.find({});
    
    if (users.length === 0) {
      console.log('⚠️  No users found in database.');
      await mongoose.connection.close();
      process.exit(0);
    }
    
    for (const user of users) {
      console.log(`\n${'='.repeat(60)}`);
      console.log(`👤 User: ${user.username} (${user.name})`);
      console.log(`📊 Current Stats in DB:`);
      console.log(`   - Total Games Played: ${user.gameStats.totalGamesPlayed}`);
      console.log(`   - Total Games Won: ${user.gameStats.totalGamesWon}`);
      console.log(`   - Total Game Points: ${user.gameStats.totalGamePoints || 0}`);
      console.log(`   - Win Streak: ${user.gameStats.winStreak || 0}`);
      console.log(`   - Games Played Today: ${user.gameStats.gamesPlayedToday}`);
      console.log(`   - Remaining Games: ${user.getRemainingGames()}`);
      console.log(`\n   Games Won by Type:`, user.gameStats.gamesWon);
      console.log(`   High Scores:`, user.gameStats.highScores);
      
      // Get game sessions for this user
      const sessions = await GameSession.find({ userId: user._id }).sort({ createdAt: -1 });
      console.log(`\n🎮 Game Sessions Found: ${sessions.length}`);
      
      if (sessions.length > 0) {
        console.log('\n📋 Recent Game Sessions:');
        sessions.slice(0, 10).forEach((session, i) => {
          const emoji = session.passed ? '✅' : '❌';
          console.log(`   ${i+1}. [${session.gameType}] ${emoji} ${session.passed ? 'WON' : 'LOST'} - Score: ${session.score} - Points: ${session.pointsEarned || 0} - ${new Date(session.createdAt).toLocaleString()}`);
        });
        
        if (sessions.length > 10) {
          console.log(`   ... and ${sessions.length - 10} more`);
        }
        
        // Recalculate what stats SHOULD be
        let correctStats = {
          totalGamesPlayed: sessions.length,
          totalGamesWon: sessions.filter(s => s.passed).length,
          totalGamePoints: sessions.filter(s => s.passed).reduce((sum, s) => sum + (s.pointsEarned || 0), 0),
          gamesWon: {
            memory: 0,
            beanCatcher: 0,
            quiz: 0
          },
          highScores: {
            memory: 0,
            beanCatcher: 0,
            quiz: 0
          }
        };
        
        // Count wins and high scores by type
        sessions.forEach(session => {
          const gameTypeMap = {
            'memory': 'memory',
            'bean-catcher': 'beanCatcher',
            'quiz': 'quiz'
          };
          const mappedType = gameTypeMap[session.gameType] || session.gameType;
          
          if (session.passed) {
            if (correctStats.gamesWon[mappedType] !== undefined) {
              correctStats.gamesWon[mappedType]++;
            }
          }
          
          if (correctStats.highScores[mappedType] !== undefined && session.score > correctStats.highScores[mappedType]) {
            correctStats.highScores[mappedType] = session.score;
          }
        });
        
        console.log('\n✨ What Stats SHOULD Be (based on sessions):');
        console.log(`   - Total Games Played: ${correctStats.totalGamesPlayed}`);
        console.log(`   - Total Games Won: ${correctStats.totalGamesWon}`);
        console.log(`   - Total Game Points: ${correctStats.totalGamePoints}`);
        console.log(`   - Games Won by Type:`, correctStats.gamesWon);
        console.log(`   - High Scores:`, correctStats.highScores);
        
        // Check if stats need fixing
        const needsFix = 
          user.gameStats.totalGamesPlayed !== correctStats.totalGamesPlayed ||
          user.gameStats.totalGamesWon !== correctStats.totalGamesWon ||
          user.gameStats.totalGamePoints !== correctStats.totalGamePoints ||
          user.gameStats.gamesWon.memory !== correctStats.gamesWon.memory ||
          user.gameStats.gamesWon.beanCatcher !== correctStats.gamesWon.beanCatcher ||
          user.gameStats.gamesWon.quiz !== correctStats.gamesWon.quiz;
        
        if (needsFix) {
          console.log('\n🔧 MISMATCH DETECTED! Fixing stats...');
          
          user.gameStats.totalGamesPlayed = correctStats.totalGamesPlayed;
          user.gameStats.totalGamesWon = correctStats.totalGamesWon;
          user.gameStats.totalGamePoints = correctStats.totalGamePoints;
          user.gameStats.gamesWon = correctStats.gamesWon;
          user.gameStats.highScores = correctStats.highScores;
          
          // Also update unified points system
          user.points.fromGames = correctStats.totalGamePoints;
          user.points.total = user.points.fromReviews + user.points.fromGames + user.points.fromMissions;
          user.points.lifetime = user.points.fromReviews + user.points.fromGames + user.points.fromMissions;
          
          await user.save();
          console.log('✅ Stats FIXED and saved to database!');
        } else {
          console.log('\n✅ Stats are already correct! No changes needed.');
        }
      } else {
        console.log('   📭 No game sessions found for this user.');
      }
    }
    
    console.log(`\n${'='.repeat(60)}`);
    console.log('✅ All done! You can now refresh your app.\n');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}