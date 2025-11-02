const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const Notification = require('../models/Notification');
const Product = require('../models/Product');
const User = require('../models/User');

// @route   POST /api/feedback
// @desc    Submit product feedback/rating and award 20 points
router.post('/', async (req, res) => {
  try {
    const { productId, userId, rating, comment, customerName, customerEmail, image } = req.body;

    console.log('📝 Received feedback submission:', { productId, userId, rating, customerName });

    // Validation
    if (!productId || !rating) {
      return res.status(400).json({
        success: false,
        error: 'Please provide productId and rating'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        error: 'Rating must be between 1 and 5'
      });
    }

    // Validate image if provided
    if (image) {
      const base64Regex = /^data:image\/(jpeg|jpg);base64,/;
      if (!base64Regex.test(image)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid image format. Only JPG images are allowed'
        });
      }

      const sizeInBytes = (image.length * 3) / 4;
      const sizeInMB = sizeInBytes / (1024 * 1024);
      if (sizeInMB > 5) {
        return res.status(400).json({
          success: false,
          error: 'Image size must be less than 5MB'
        });
      }
    }

    // Create feedback
    const feedback = await Feedback.create({
      productId,
      userId,
      rating,
      comment: comment || '',
      customerName: customerName || 'Anonymous',
      customerEmail: customerEmail || '',
      image: image || null
    });

    console.log('✅ Feedback created:', feedback._id);

    // Get product details
    const product = await Product.findById(productId);
    const productName = product ? product.name : 'Unknown Product';
    const userName = customerName || 'Anonymous';
    const stars = '⭐'.repeat(rating);

    // Create notification for admin
    await Notification.create({
      type: 'feedback',
      title: 'New Product Review',
      message: `${userName} rated "${productName}" ${stars} (${rating}/5)`,
      relatedId: feedback._id,
      relatedModel: 'Feedback'
    });

    console.log('✅ Notification created');

    // ✅ ADD 20 POINTS TO USER & CHECK FOR BADGE UNLOCKS
    let newBadges = null;
    let userPoints = null;
    
    if (userId) {
      try {
        const user = await User.findById(userId);
        
        if (user) {
          // Add 20 points for the review
          user.updateReviewStats(productId);
          
          // ✅ CRITICAL: Check for badge unlocks after earning points
          newBadges = user.checkDiscountBadges();
          
          await user.save();
          
          userPoints = {
            total: user.points.total,
            lifetime: user.points.lifetime,
            fromReviews: user.points.fromReviews,
            totalReviews: user.reviewStats.totalReviews
          };
          
          console.log('💰 USER POINTS UPDATED:', userPoints);
          
          if (newBadges && newBadges.length > 0) {
            console.log('🎉 NEW BADGES UNLOCKED:', newBadges.map(b => b.name));
          }
        }
      } catch (userError) {
        console.error('❌ Error updating user points:', userError);
      }
    }

    // Return success with points earned and badge info
    res.status(201).json({
      success: true,
      data: feedback,
      pointsEarned: 20,
      userPoints: userPoints,
      newBadges: newBadges && newBadges.length > 0 ? newBadges : null
    });

  } catch (error) {
    console.error('❌ Submit Feedback Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.'
    });
  }
});

// @route   GET /api/feedback/user/:userId
// @desc    Get all products reviewed by a specific user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const feedbacks = await Feedback.find({ userId })
      .populate('productId', 'name category image price')
      .sort({ createdAt: -1 });

    const myProducts = feedbacks.map(feedback => ({
      _id: feedback._id,
      productId: feedback.productId?._id,
      productName: feedback.productId?.name || 'Unknown Product',
      category: feedback.productId?.category || 'Uncategorized',
      image: feedback.productId?.image,
      price: feedback.productId?.price,
      rating: feedback.rating,
      comment: feedback.comment,
      reviewedAt: feedback.createdAt,
      gameAttempted: feedback.gameAttempted || false,
      gameWon: feedback.gameWon || false,
      pointsEarned: 20
    }));

    res.json({
      success: true,
      count: myProducts.length,
      data: myProducts
    });
  } catch (error) {
    console.error('Error fetching user products:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user products'
    });
  }
});

// @route   GET /api/feedback/product/:productId
// @desc    Get all feedback for a specific product
router.get('/product/:productId', async (req, res) => {
  try {
    const feedback = await Feedback.find({ productId: req.params.productId })
      .populate('userId', 'name email')
      .sort({ rating: -1, createdAt: -1 });

    const averageRating = feedback.length > 0
      ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
      : 0;

    const formattedFeedback = feedback.map(item => ({
      _id: item._id,
      username: item.userId?.name || item.customerName || 'Anonymous',
      rating: item.rating,
      comment: item.comment,
      image: item.image,
      createdAt: item.createdAt
    }));

    res.status(200).json({
      success: true,
      count: feedback.length,
      averageRating: parseFloat(averageRating),
      data: formattedFeedback
    });
  } catch (error) {
    console.error('Get Feedback Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.'
    });
  }
});

// @route   GET /api/feedback/product/:productId/summary
// @desc    Get review summary for a product
router.get('/product/:productId/summary', async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ productId: req.params.productId });
    
    const totalReviews = feedbacks.length;
    const averageRating = totalReviews > 0
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalReviews
      : 0;

    res.json({
      success: true,
      totalReviews,
      averageRating: Math.round(averageRating * 10) / 10
    });
  } catch (error) {
    console.error('Error fetching review summary:', error);
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.'
    });
  }
});

// @route   GET /api/feedback
// @desc    Get all feedback (Admin) - FIXED VERSION
router.get('/', async (req, res) => {
  try {
    console.log('📊 Fetching all feedback for admin...');
    
    // Fetch feedback as plain objects
    const feedback = await Feedback.find()
      .lean()
      .sort({ createdAt: -1 });

    console.log(`✅ Found ${feedback.length} feedback entries`);
    
    // Get unique product IDs
    const productIds = [...new Set(feedback.map(f => f.productId).filter(Boolean))];
    
    // Only fetch products - skip User model to avoid virtual error
    const products = await Product.find({ _id: { $in: productIds } })
      .select('name category price image')
      .lean();
    
    const productMap = {};
    products.forEach(p => { productMap[p._id.toString()] = p; });

    console.log(`✅ Found ${products.length} products`);
    
    // ✅ Filter out feedback for deleted products (orphaned feedback)
    const validFeedback = feedback.filter(f => {
      const hasProduct = f.productId && productMap[f.productId.toString()];
      if (!hasProduct) {
        console.log(`⚠️ Orphaned feedback found (deleted product): ${f._id}`);
      }
      return hasProduct;
    });
    
    console.log(`✅ Valid feedback after filtering: ${validFeedback.length}`);

    // Format response WITHOUT user data from User model (use customerName/customerEmail from feedback)
    const formattedFeedback = validFeedback.map(item => {
      try {
        const product = item.productId ? productMap[item.productId.toString()] : null;
        
        return {
          _id: item._id,
          productId: item.productId || null,
          productName: product?.name || 'Unknown Product',
          productCategory: product?.category || 'Uncategorized',
          productImage: product?.image || null,
          productPrice: product?.price || 0,
          userId: item.userId || null,
          userName: item.customerName || 'Anonymous',
          userEmail: item.customerEmail || 'N/A',
          rating: item.rating || 0,
          comment: item.comment || '',
          image: item.image || null,
          gameAttempted: item.gameAttempted || false,
          gameWon: item.gameWon || false,
          pointsEarned: item.pointsEarned || 0,
          retryUsed: item.retryUsed || false,
          isVerified: item.isVerified || false,
          verifiedAt: item.verifiedAt || null,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt
        };
      } catch (mapError) {
        console.error('❌ Error formatting feedback item:', mapError, item);
        return null;
      }
    }).filter(item => item !== null);

    console.log(`✅ Successfully formatted ${formattedFeedback.length} feedback entries`);

    res.status(200).json({
      success: true,
      count: formattedFeedback.length,
      data: formattedFeedback
    });
  } catch (error) {
    console.error('❌ Get All Feedback Error:', error);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// @route   DELETE /api/feedback/cleanup-orphaned
// @desc    Delete all feedback for products that no longer exist
// @access  Admin
router.delete('/cleanup-orphaned', async (req, res) => {
  try {
    console.log('🧹 Cleaning up orphaned feedback...');
    
    // Get all feedback
    const allFeedback = await Feedback.find();
    
    // Get all valid product IDs
    const allProducts = await Product.find().select('_id');
    const validProductIds = allProducts.map(p => p._id.toString());
    
    // Find orphaned feedback
    const orphanedFeedback = allFeedback.filter(f => 
      !validProductIds.includes(f.productId.toString())
    );
    
    console.log(`Found ${orphanedFeedback.length} orphaned feedback entries`);
    
    // Delete orphaned feedback
    const result = await Feedback.deleteMany({
      _id: { $in: orphanedFeedback.map(f => f._id) }
    });
    
    console.log(`✅ Deleted ${result.deletedCount} orphaned feedback entries`);
    
    res.json({
      success: true,
      deletedCount: result.deletedCount,
      message: `Cleaned up ${result.deletedCount} orphaned feedback entries`
    });
  } catch (error) {
    console.error('❌ Cleanup error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @route   DELETE /api/feedback/:id
// @desc    Delete feedback and deduct points (⚠️ May affect badge status)
router.delete('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: 'Feedback not found'
      });
    }

    const { userId, productId } = feedback;

    await Feedback.findByIdAndDelete(req.params.id);

    // ✅ Deduct 20 points from user
    if (userId) {
      try {
        const user = await User.findById(userId);
        if (user && user.points.fromReviews >= 20) {
          // Deduct from all point sources
          user.points.total = Math.max(0, user.points.total - 20);
          user.points.fromReviews = Math.max(0, user.points.fromReviews - 20);
          user.points.lifetime = Math.max(0, user.points.lifetime - 20);
          
          user.reviewStats.totalReviews = Math.max(0, user.reviewStats.totalReviews - 1);
          
          // Remove from reviewed products
          const productIndex = user.reviewStats.reviewedProducts.indexOf(productId);
          if (productIndex !== -1) {
            user.reviewStats.reviewedProducts.splice(productIndex, 1);
          }
          
          await user.save();
          console.log('✅ User points deducted after review deletion');
          console.log('⚠️ NOTE: User may lose badge eligibility if points drop below threshold');
        }
      } catch (userError) {
        console.error('Error updating user after deletion:', userError);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    console.error('Delete Feedback Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.'
    });
  }
});

module.exports = router;