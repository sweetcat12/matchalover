import { useState, useEffect } from 'react';
import EmptyState from './cards/EmptyState';

const PassportRecommendations = ({ userId, userProducts, allProducts }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateRecommendations();
  }, [userProducts, allProducts]);

  const generateRecommendations = () => {
    console.log('🔍 Generating recommendations...');
    console.log('User products:', userProducts);
    console.log('All products:', allProducts);

    if (!userProducts || userProducts.length === 0) {
      console.log('❌ No user products found');
      setLoading(false);
      return;
    }

    if (!allProducts || allProducts.length === 0) {
      console.log('❌ No products available');
      setLoading(false);
      return;
    }

    // Extract reviewed product IDs correctly
    const reviewedIds = userProducts.map(feedback => {
      if (feedback.productId?._id) {
        return feedback.productId._id.toString();
      } else if (feedback.productId) {
        return feedback.productId.toString();
      }
      return null;
    }).filter(Boolean);

    console.log('📋 Reviewed product IDs:', reviewedIds);
    console.log('📦 Total products available:', allProducts.length);

    // Calculate user preferences
    const categoryRatings = {};
    const categoryCount = {};

    userProducts.forEach(feedback => {
      const category = feedback.productId?.category || feedback.category;
      const rating = feedback.rating || 0;

      if (category) {
        if (!categoryRatings[category]) {
          categoryRatings[category] = 0;
          categoryCount[category] = 0;
        }

        categoryRatings[category] += rating;
        categoryCount[category] += 1;
      }
    });

    // Calculate average rating per category
    const categoryAverages = {};
    Object.keys(categoryRatings).forEach(category => {
      categoryAverages[category] = categoryRatings[category] / categoryCount[category];
    });

    // Find favorite category (highest average rating)
    const favoriteCategory = Object.keys(categoryAverages).length > 0
      ? Object.keys(categoryAverages).reduce((a, b) => 
          categoryAverages[a] > categoryAverages[b] ? a : b
        )
      : null;

    console.log('❤️ Favorite category:', favoriteCategory);

    // Generate recommendations
    const recommended = [];

    // 1. Same category as favorite (not reviewed)
    if (favoriteCategory) {
      const sameCategoryProducts = allProducts.filter(product => {
        if (!product || !product._id) return false;
        
        const productId = product._id.toString();
        const isReviewed = reviewedIds.includes(productId);
        const isSameCategory = product.category === favoriteCategory;
        
        return isSameCategory && !isReviewed;
      }).slice(0, 3);

      recommended.push(...sameCategoryProducts.map(product => ({
        ...product,
        reason: `Perfect match for your taste`,
        reasonDetail: `You rated ${favoriteCategory} highly, so you'll love this!`,
        reasonIcon: '❤️'
      })));
    }

    // 2. Similar to highly rated products
    const highRatedProducts = userProducts.filter(p => p.rating >= 4);

    if (highRatedProducts.length > 0) {
      const highRatedCategories = [...new Set(
        highRatedProducts
          .map(p => p.productId?.category || p.category)
          .filter(Boolean)
      )];

      const similarProducts = allProducts.filter(product => {
        if (!product || !product._id) return false;
        const productId = product._id.toString();
        return highRatedCategories.includes(product.category) &&
               !reviewedIds.includes(productId) &&
               !recommended.some(r => r._id && r._id.toString() === productId);
      }).slice(0, 2);

      recommended.push(...similarProducts.map(product => ({
        ...product,
        reason: 'Similar to your favorites',
        reasonDetail: `Based on your 4-5 star reviews, this matches your preferences!`,
        reasonIcon: '⭐'
      })));
    }

    // 3. Unexplored categories
    const exploredCategories = Object.keys(categoryCount);
    const allCategories = [...new Set(allProducts.map(p => p.category))];
    const unexploredCategories = allCategories.filter(cat => !exploredCategories.includes(cat));

    if (unexploredCategories.length > 0 && recommended.length < 6) {
      const unexploredProducts = allProducts.filter(product => {
        if (!product || !product._id) return false;
        const productId = product._id.toString();
        return unexploredCategories.includes(product.category) &&
               !reviewedIds.includes(productId) &&
               !recommended.some(r => r._id && r._id.toString() === productId);
      }).slice(0, 2);

      recommended.push(...unexploredProducts.map(product => ({
        ...product,
        reason: 'New category to explore',
        reasonDetail: `Branch out and discover something new in ${product.category}!`,
        reasonIcon: '🔍'
      })));
    }

    // 4. Fill remaining with popular items
    if (recommended.length < 6) {
      const remaining = allProducts.filter(product => {
        if (!product || !product._id) return false;
        const productId = product._id.toString();
        return !reviewedIds.includes(productId) &&
               !recommended.some(r => r._id && r._id.toString() === productId);
      }).slice(0, 6 - recommended.length);

      recommended.push(...remaining.map(product => ({
        ...product,
        reason: 'Popular choice',
        reasonDetail: `A fan favorite that other customers highly recommend!`,
        reasonIcon: '🔥'
      })));
    }

    console.log('✅ Total recommendations generated:', recommended.length);
    setRecommendations(recommended.slice(0, 6));
    setLoading(false);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'white' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
        <p>Generating recommendations...</p>
      </div>
    );
  }

  if (!userProducts || userProducts.length === 0) {
    return (
      <div>
        <h3 style={{
          color: 'white',
          fontSize: '2rem',
          fontWeight: '900',
          marginBottom: '2rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          textAlign: 'center'
        }}>
          ✨ RECOMMENDED FOR YOU
        </h3>

        <EmptyState
          icon="🎯"
          title="No Reviews Yet!"
          description="Review some products first to get personalized recommendations based on your taste preferences!"
          actionText="Start Reviewing"
          onAction={() => window.location.href = '#menu'}
        />
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div>
        <h3 style={{
          color: 'white',
          fontSize: '2rem',
          fontWeight: '900',
          marginBottom: '2rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          textAlign: 'center'
        }}>
          ✨ RECOMMENDED FOR YOU
        </h3>

        <EmptyState
          icon="🎉"
          title="You've Tried Everything!"
          description="Congratulations! You've reviewed all available products. Check back when we add new items!"
          actionText="View Your Collection"
          onAction={() => window.location.href = '#passport'}
        />
      </div>
    );
  }

  return (
    <div>
      <h3 style={{
        color: 'white',
        fontSize: '2rem',
        fontWeight: '900',
        marginBottom: '1rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        textAlign: 'center'
      }}>
        ✨ RECOMMENDED FOR YOU
      </h3>

      <p style={{
        textAlign: 'center',
        color: '#9CA3AF',
        fontSize: '1rem',
        marginBottom: '2rem',
        fontWeight: '500'
      }}>
        Based on your {userProducts.length} review{userProducts.length !== 1 ? 's' : ''}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {recommendations.map((product) => (
          <ProductRecommendationCard
            key={product._id}
            product={product}
          />
        ))}
      </div>

      {/* Stats Section */}
      <div style={{
        marginTop: '3rem',
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)',
        border: '2px solid rgba(139, 92, 246, 0.3)',
        borderRadius: '1.5rem',
        padding: '2rem'
      }}>
        <h4 style={{
          color: '#8B5CF6',
          fontSize: '1.3rem',
          fontWeight: '800',
          marginBottom: '1.5rem',
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          📊 YOUR TASTE PROFILE
        </h4>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          <TasteStatCard
            icon="❤️"
            label="Reviews Given"
            value={userProducts.length}
          />
          <TasteStatCard
            icon="⭐"
            label="Avg Rating"
            value={(userProducts.reduce((sum, p) => sum + p.rating, 0) / userProducts.length).toFixed(1)}
          />
          <TasteStatCard
            icon="🎯"
            label="Categories Tried"
            value={[...new Set(userProducts.map(p => p.productId?.category || p.category).filter(Boolean))].length}
          />
        </div>
      </div>
    </div>
  );
};

const ProductRecommendationCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '1.5rem',
        padding: '1.5rem',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        borderColor: isHovered ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.1)',
        boxShadow: isHovered ? '0 20px 40px rgba(139, 92, 246, 0.3)' : 'none'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Recommendation Icon Badge */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
        color: 'white',
        width: '3rem',
        height: '3rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)',
        zIndex: 2
      }}>
        {product.reasonIcon}
      </div>

      {/* Product Image */}
      <div style={{
        width: '100%',
        height: '200px',
        borderRadius: '1rem',
        overflow: 'hidden',
        marginBottom: '1rem',
        background: 'rgba(255, 255, 255, 0.05)'
      }}>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem'
          }}>
            ☕
          </div>
        )}
      </div>

      {/* Product Info */}
      <div>
        <div style={{
          display: 'inline-block',
          background: 'rgba(139, 92, 246, 0.2)',
          color: '#8B5CF6',
          padding: '0.25rem 0.75rem',
          borderRadius: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: '700',
          marginBottom: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {product.category}
        </div>

        <h4 style={{
          color: 'white',
          fontSize: '1.3rem',
          fontWeight: '800',
          marginBottom: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {product.name}
        </h4>

        {product.description && (
          <p style={{
            color: '#9CA3AF',
            fontSize: '0.9rem',
            marginBottom: '1rem',
            fontWeight: '500',
            lineHeight: '1.5'
          }}>
            {product.description}
          </p>
        )}

        {/* Why You Should Try This */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: '0.75rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{
            color: '#8B5CF6',
            fontSize: '0.75rem',
            fontWeight: '800',
            marginBottom: '0.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ fontSize: '1rem' }}>💡</span>
            <span>WHY TRY THIS?</span>
          </div>
          <p style={{
            color: '#D1D5DB',
            fontSize: '0.85rem',
            margin: 0,
            fontWeight: '500',
            lineHeight: '1.4'
          }}>
            {product.reasonDetail}
          </p>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{
            color: '#8B5CF6',
            fontSize: '1.8rem',
            fontWeight: '900'
          }}>
            ₱{product.price}
          </span>

          <div style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%)',
            color: '#8B5CF6',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            fontSize: '0.75rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {product.reason}
          </div>
        </div>
      </div>
    </div>
  );
};

const TasteStatCard = ({ icon, label, value }) => {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '1rem',
      padding: '1.5rem',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        {icon}
      </div>
      <div style={{
        color: 'white',
        fontSize: '2rem',
        fontWeight: '900',
        marginBottom: '0.25rem'
      }}>
        {value}
      </div>
      <div style={{
        color: '#9CA3AF',
        fontSize: '0.9rem',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </div>
    </div>
  );
};

export default PassportRecommendations;