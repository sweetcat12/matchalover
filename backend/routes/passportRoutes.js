const express = require('express');
const router = express.Router();
const Passport = require('../models/Passport');
const User = require('../models/User');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// @route   PUT /api/passport/:userId/review
// @desc    Update passport after a review (called from feedback route)
// @access  Private
router.put('/:userId/review', async (req, res) => {
  try {
    const { userId } = req.params;
    const { productId, category } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID format'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found or has been deleted'
      });
    }

    let passport = await Passport.findOne({ userId });

    if (!passport) {
      passport = await Passport.create({
        userId,
        reviewedProducts: [],
        badges: [],
        stats: {
          totalReviews: 0,
          currentStreak: 0,
          longestStreak: 0,
          categoriesExplored: {}
        },
        rank: 'Newbie'
      });
    }

    const alreadyReviewed = passport.reviewedProducts.some(
      item => item.productId.toString() === productId.toString()
    );

    if (!alreadyReviewed) {
      passport.reviewedProducts.push({
        productId,
        category: category || 'Uncategorized',
        reviewedAt: new Date()
      });

      passport.stats.totalReviews += 1;

      // ✅ FIX: Treat categoriesExplored as a plain object, not a Map
      if (category) {
        if (!passport.stats.categoriesExplored) {
          passport.stats.categoriesExplored = {};
        }
        const currentCount = passport.stats.categoriesExplored[category] || 0;
        passport.stats.categoriesExplored[category] = currentCount + 1;
        passport.markModified('stats.categoriesExplored'); // Mark as modified for Mongoose
      }

      passport.updateStreak();
      passport.rank = passport.calculateRank();
      await passport.checkBadges(userId);
      passport.updatedAt = new Date();

      await passport.save();
    }

    res.status(200).json({
      success: true,
      data: passport
    });
  } catch (error) {
    console.error('❌ Update Passport Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error. Please try again later.'
    });
  }
});

// @route   GET /api/passport/:userId
// @desc    Get passport data for a user with category progress
// @access  Public
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    console.log('📍 Fetching passport for user:', userId);

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      console.log('❌ Invalid userId format');
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID format',
        data: null
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      console.log('❌ User not found:', userId);
      return res.status(200).json({
        success: true,
        data: {
          passport: null,
          categoryProgress: {},
          totalProducts: 0,
          completionPercentage: 0
        }
      });
    }

    console.log('✅ User found:', user.name);

    // Find passport - don't populate yet
    let passport = await Passport.findOne({ userId });

    console.log('📦 Passport found:', passport ? 'Yes' : 'No');

    if (!passport) {
      console.log('✅ Creating new passport for user:', userId);
      try {
        passport = await Passport.create({
          userId,
          reviewedProducts: [],
          badges: [],
          stats: {
            totalReviews: 0,
            currentStreak: 0,
            longestStreak: 0,
            categoriesExplored: {}
          },
          rank: 'Newbie'
        });
        console.log('✅ New passport created successfully');
      } catch (createError) {
        console.error('❌ Error creating passport:', createError);
        return res.status(500).json({
          success: false,
          error: 'Failed to create passport',
          data: null
        });
      }
    }

    // Now populate after we have the passport
    try {
      await passport.populate('userId', 'username name email');
      console.log('✅ Passport populated with user data');
    } catch (populateError) {
      console.error('❌ Error populating passport:', populateError);
      // Continue without populated data
    }

    // Get all products to calculate category progress
    let allProducts = [];
    try {
      allProducts = await Product.find();
      console.log(`✅ Found ${allProducts.length} products`);
    } catch (productError) {
      console.error('❌ Error fetching products:', productError);
      // Continue with empty products array
    }
    
    // Group products by category
    const productsByCategory = {};
    allProducts.forEach(product => {
      if (!productsByCategory[product.category]) {
        productsByCategory[product.category] = [];
      }
      productsByCategory[product.category].push(product._id.toString());
    });

    // Calculate category progress
    const categoryProgress = {};
    const reviewedProductIds = passport.reviewedProducts.map(rp => rp.productId.toString());

    Object.keys(productsByCategory).forEach(category => {
      const totalInCategory = productsByCategory[category].length;
      const reviewedInCategory = productsByCategory[category].filter(
        productId => reviewedProductIds.includes(productId)
      ).length;
      
      categoryProgress[category] = {
        total: totalInCategory,
        reviewed: reviewedInCategory,
        percentage: totalInCategory > 0 ? Math.round((reviewedInCategory / totalInCategory) * 100) : 0
      };
    });

    // Calculate overall completion
    const totalProducts = allProducts.length;
    const completionPercentage = totalProducts > 0 
      ? Math.round((passport.stats.totalReviews / totalProducts) * 100) 
      : 0;

    console.log('✅ Passport data retrieved successfully');

    res.status(200).json({
      success: true,
      data: {
        passport,
        categoryProgress,
        totalProducts,
        completionPercentage
      }
    });
  } catch (error) {
    console.error('❌ Get Passport Error:', error);
    console.error('❌ Error stack:', error.stack);
    res.status(500).json({
      success: false,
      error: `Server error: ${error.message}`,
      data: null
    });
  }
});

module.exports = router;