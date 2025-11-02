// backend/cleanupOrphanedFeedback.js
// Run this script to remove feedback that references deleted products

const mongoose = require('mongoose');
const Feedback = require('./models/Feedback');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const cleanupOrphanedFeedback = async () => {
  try {
    console.log('🧹 Starting orphaned feedback cleanup...\n');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/coffeeplease', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB\n');

    // Get all feedback
    const allFeedback = await Feedback.find({});
    console.log(`📊 Total feedback in database: ${allFeedback.length}\n`);

    let orphanedCount = 0;
    let orphanedFeedback = [];

    // Check each feedback to see if product exists
    for (const feedback of allFeedback) {
      const productExists = await Product.findById(feedback.productId);
      
      if (!productExists) {
        orphanedCount++;
        orphanedFeedback.push(feedback);
        console.log(`❌ Orphaned feedback found:`);
        console.log(`   Feedback ID: ${feedback._id}`);
        console.log(`   Product ID: ${feedback.productId} (DELETED)`);
        console.log(`   Customer: ${feedback.customerName}`);
        console.log(`   Rating: ${feedback.rating}⭐`);
        console.log(`   User ID: ${feedback.userId}`);
        console.log('');
      }
    }

    if (orphanedCount === 0) {
      console.log('✅ No orphaned feedback found! Database is clean.\n');
      await mongoose.connection.close();
      return;
    }

    console.log(`\n⚠️ Found ${orphanedCount} orphaned feedback entries\n`);
    console.log('🗑️ Removing orphaned feedback and updating users...\n');

    // Delete orphaned feedback and update users
    for (const feedback of orphanedFeedback) {
      try {
        // Update user if exists
        if (feedback.userId) {
          const user = await User.findById(feedback.userId);
          if (user) {
            // Deduct points
            user.points.total = Math.max(0, user.points.total - 20);
            user.points.fromReviews = Math.max(0, user.points.fromReviews - 20);
            user.points.lifetime = Math.max(0, user.points.lifetime - 20);
            
            // Decrease review count
            user.reviewStats.totalReviews = Math.max(0, user.reviewStats.totalReviews - 1);
            
            // Remove product from reviewedProducts
            user.reviewStats.reviewedProducts = user.reviewStats.reviewedProducts.filter(
              pid => pid.toString() !== feedback.productId.toString()
            );
            
            await user.save();
            console.log(`   ✅ Updated user: ${user.username} (-20 points)`);
          }
        }

        // Delete the feedback
        await Feedback.findByIdAndDelete(feedback._id);
        console.log(`   ✅ Deleted feedback: ${feedback._id}`);
        
      } catch (error) {
        console.log(`   ❌ Error processing feedback ${feedback._id}: ${error.message}`);
      }
    }

    console.log(`\n✅ Cleanup complete! Removed ${orphanedCount} orphaned feedback entries\n`);

    // Verify cleanup
    const remainingOrphaned = [];
    const verifyFeedback = await Feedback.find({});
    for (const fb of verifyFeedback) {
      const productExists = await Product.findById(fb.productId);
      if (!productExists) {
        remainingOrphaned.push(fb);
      }
    }

    if (remainingOrphaned.length === 0) {
      console.log('✅ VERIFICATION PASSED: No orphaned feedback remaining\n');
    } else {
      console.log(`⚠️ WARNING: ${remainingOrphaned.length} orphaned feedback still exist\n`);
    }

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    
  } catch (error) {
    console.error('❌ Cleanup Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

// Run the cleanup
cleanupOrphanedFeedback();