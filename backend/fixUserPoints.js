// backend/fixUserPoints.js
// Run this once to award points for existing reviews

const mongoose = require('mongoose');
require('dotenv').config();

// Import your existing connection function
const connectDB = require('./config');
const User = require('./models/User');
const Feedback = require('./models/Feedback');

const fixUserPoints = async () => {
  try {
    console.log('🔧 Starting points migration...\n');
    console.log('🔌 Connecting to MongoDB...');
    
    // Check if MONGODB_URI exists
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env file');
    }

    // Connect to MongoDB using your existing config
    await connectDB();
    console.log('✅ Connected to MongoDB\n');

    // Get all users
    const users = await User.find();
    console.log(`📊 Found ${users.length} users\n`);

    let usersUpdated = 0;
    let totalPointsAwarded = 0;

    for (const user of users) {
      console.log(`\n👤 Processing user: ${user.name} (${user._id})`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Current points: ${user.points?.total || 0}`);
      console.log(`   Current review count: ${user.reviewStats?.totalReviews || 0}`);

      // Get all feedbacks by this user
      const feedbacks = await Feedback.find({ userId: user._id });
      console.log(`   Found ${feedbacks.length} reviews in database`);

      if (feedbacks.length === 0) {
        console.log(`   ⏭️  No reviews to process, skipping...`);
        continue;
      }

      // Initialize points structure if it doesn't exist
      if (!user.points) {
        user.points = {
          total: 0,
          fromReviews: 0,
          fromGames: 0,
          fromMissions: 0,
          lifetime: 0
        };
      }

      // Initialize reviewStats if it doesn't exist
      if (!user.reviewStats) {
        user.reviewStats = {
          totalReviews: 0,
          lastReviewDate: null,
          reviewedProducts: [],
          categoriesCompleted: []
        };
      }

      // Store old values for comparison
      const oldTotal = user.points.total || 0;
      const oldFromReviews = user.points.fromReviews || 0;
      const oldReviewCount = user.reviewStats.totalReviews || 0;
      
      // Reset review-related stats to recalculate from scratch
      user.points.total = (user.points.total || 0) - (user.points.fromReviews || 0);
      user.points.fromReviews = 0;
      user.reviewStats.totalReviews = 0;
      user.reviewStats.reviewedProducts = [];

      // Award points for each review (20 points each)
      for (const feedback of feedbacks) {
        // updateReviewStats adds 20 points per review
        user.updateReviewStats(feedback.productId);
        user.reviewStats.lastReviewDate = feedback.createdAt;
      }

      // Update lifetime points (should never decrease)
      if (user.points.total > (user.points.lifetime || 0)) {
        user.points.lifetime = user.points.total;
      }

      await user.save();

      const pointsAwarded = user.points.total - oldTotal + oldFromReviews;
      totalPointsAwarded += pointsAwarded;
      usersUpdated++;

      console.log(`   ✅ Points updated:`);
      console.log(`      Old total: ${oldTotal}`);
      console.log(`      Old from reviews: ${oldFromReviews}`);
      console.log(`      Old review count: ${oldReviewCount}`);
      console.log(`      ───────────────────────────`);
      console.log(`      New total: ${user.points.total}`);
      console.log(`      New from reviews: ${user.points.fromReviews}`);
      console.log(`      New review count: ${user.reviewStats.totalReviews}`);
      console.log(`      Lifetime points: ${user.points.lifetime}`);
      console.log(`      Points awarded: +${pointsAwarded}`);
    }

    console.log('\n\n🎉 Migration completed successfully!');
    console.log('═══════════════════════════════════');
    console.log('📊 Summary:');
    console.log(`   Total users processed: ${users.length}`);
    console.log(`   Users updated: ${usersUpdated}`);
    console.log(`   Total points awarded: ${totalPointsAwarded}`);
    
    const updatedUsers = await User.find({ 'reviewStats.totalReviews': { $gt: 0 } });
    const totalReviews = updatedUsers.reduce((sum, u) => sum + (u.reviewStats?.totalReviews || 0), 0);
    
    console.log(`   Users with reviews: ${updatedUsers.length}`);
    console.log(`   Total reviews: ${totalReviews}`);
    console.log('═══════════════════════════════════\n');

    // List users with points
    console.log('👥 Users with points:');
    const usersWithPoints = await User.find({ 'points.total': { $gt: 0 } })
      .select('name email points reviewStats');
    
    usersWithPoints.forEach(u => {
      console.log(`   - ${u.name} (${u.email}): ${u.points.total} points, ${u.reviewStats.totalReviews} reviews`);
    });

    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
};

fixUserPoints();