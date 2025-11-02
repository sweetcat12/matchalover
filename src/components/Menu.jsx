import { useState, useEffect } from 'react';
import MenuItem from './MenuItem';

const PRODUCTS_API_URL = 'http://localhost:5001/api/products';
const FEEDBACK_API_URL = 'http://localhost:5001/api/feedback';

function Menu({ openRatingModal }) {
  const [menuItems, setMenuItems] = useState({});
  const [productRatings, setProductRatings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenuData();
  }, []);

  const fetchMenuData = async () => {
    try {
      setLoading(true);
      
      const productsRes = await fetch(PRODUCTS_API_URL);
      const productsData = await productsRes.json();
      
      if (productsData.success) {
        setMenuItems(productsData.data);
        
        const allProductIds = [];
        Object.values(productsData.data).forEach(categoryItems => {
          categoryItems.forEach(item => {
            allProductIds.push(item.id);
          });
        });
        
        await fetchAllRatings(allProductIds);
      }
    } catch (error) {
      console.error('Error fetching menu data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllRatings = async (productIds) => {
    try {
      const ratingsPromises = productIds.map(async (productId) => {
        try {
          const response = await fetch(`${FEEDBACK_API_URL}/product/${productId}`);
          const data = await response.json();
          
          if (data.success) {
            return {
              productId,
              averageRating: data.averageRating || 0,
              reviewCount: data.count || 0,
              reviews: data.data || []
            };
          }
          return {
            productId,
            averageRating: 0,
            reviewCount: 0,
            reviews: []
          };
        } catch (error) {
          console.error(`Error fetching ratings for product ${productId}:`, error);
          return {
            productId,
            averageRating: 0,
            reviewCount: 0,
            reviews: []
          };
        }
      });

      const ratingsResults = await Promise.all(ratingsPromises);
      
      const ratingsObj = {};
      ratingsResults.forEach(result => {
        ratingsObj[result.productId] = result;
      });
      
      setProductRatings(ratingsObj);
    } catch (error) {
      console.error('Error fetching all ratings:', error);
    }
  };

  const getAverageRating = (productId) => {
    return productRatings[productId]?.averageRating || 0;
  };

  const getReviewCount = (productId) => {
    return productRatings[productId]?.reviewCount || 0;
  };

  if (loading) {
    return (
      <section id="menu" className="menu" style={{
        background: 'linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 50%, #FFE8CC 100%)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        padding: '6rem 2rem'
      }}>
        <div style={{
          position: 'absolute',
          top: '15%',
          right: '8%',
          fontSize: '4rem',
          opacity: 0.08,
          transform: 'rotate(-15deg)'
        }}>☕</div>
        <div style={{
          position: 'absolute',
          bottom: '25%',
          left: '10%',
          fontSize: '3rem',
          opacity: 0.06,
          transform: 'rotate(25deg)'
        }}>🫘</div>
        
        <div className="container" style={{
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '900',
            color: '#5D4037',
            marginBottom: '1rem',
            textShadow: '2px 2px 0 #FFECB3',
            textAlign: 'center'
          }}>☕ Our Menu</h2>
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            fontSize: '1.2rem',
            color: '#8D6E63'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              border: '4px solid #F3F4F6',
              borderTop: '4px solid #D97706',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 1rem'
            }} />
            Loading menu...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="menu" style={{
      background: 'linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 50%, #FFE8CC 100%)',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh',
      padding: '6rem 2rem'
    }}>
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '8%',
        fontSize: '4rem',
        opacity: 0.08,
        transform: 'rotate(-15deg)'
      }}>☕</div>
      <div style={{
        position: 'absolute',
        bottom: '25%',
        left: '10%',
        fontSize: '3rem',
        opacity: 0.06,
        transform: 'rotate(25deg)'
      }}>🫘</div>
      <div style={{
        position: 'absolute',
        top: '40%',
        right: '15%',
        fontSize: '2.5rem',
        opacity: 0.05,
        transform: 'rotate(-45deg)'
      }}>☕</div>
      
      <div className="container" style={{
        position: 'relative',
        zIndex: 1
      }}>
        <h2 style={{
          fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
          fontWeight: '900',
          color: '#5D4037',
          marginBottom: '1rem',
          textShadow: '2px 2px 0 #FFECB3',
          textAlign: 'center'
        }}>☕ Our Menu</h2>
        
        <div className="menu-categories">
          {Object.entries(menuItems).map(([category, items]) => (
            <div key={category} className="menu-category">
              <h3>{category}</h3>
              {items.map(item => (
                <MenuItem 
                  key={item.id}
                  item={item}
                  category={category}
                  openRatingModal={openRatingModal}
                  averageRating={getAverageRating(item.id)}
                  reviewCount={getReviewCount(item.id)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

export default Menu;