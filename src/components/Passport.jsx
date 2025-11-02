import { useState, useEffect } from 'react';
import { Trophy, AlertCircle } from 'lucide-react';
import PassportTabs from './passport/PassportTabs';
import PassportOverview from './passport/PassportOverview';
import PassportProducts from './passport/PassportProducts';
import PassportMissions from './passport/PassportMissions';
import PassportRecommendations from './passport/PassportRecommendations';
import PassportGames from './passport/PassportGames';
import PassportRewards from './passport/PassportRewards';

const PASSPORT_API_URL = 'http://localhost:5001/api/passport';
const GAME_API_URL = 'http://localhost:5001/api/games';
const FEEDBACK_API_URL = 'http://localhost:5001/api/feedback';
const PRODUCTS_API_URL = 'http://localhost:5001/api/products';

const Passport = ({ currentUser }) => {
  const [passportData, setPassportData] = useState(null);
  const [userData, setUserData] = useState(null);
  const [myProducts, setMyProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    if (currentUser) {
      fetchAllData();
    }
  }, [currentUser]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      await Promise.all([
        fetchPassportData(),
        fetchGameStats(),
        fetchMyProducts(),
        fetchAllProducts()
      ]);
      
    } catch (err) {
      console.error('Error fetching passport data:', err);
      setError(err.message || 'Failed to load passport data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const fetchPassportData = async () => {
    try {
      console.log('🔍 Fetching passport data for user:', currentUser.id);
      const response = await fetch(`${PASSPORT_API_URL}/${currentUser.id}`);
      
      console.log('📡 Passport response status:', response.status);
      
      if (!response.ok) {
        console.warn(`⚠️ Passport API returned status ${response.status}`);
        return;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error('❌ Passport API returned non-JSON response');
        return;
      }

      const result = await response.json();
      console.log('✅ Passport data received:', result);
      
      if (result.success) {
        setPassportData(result.data);
      }
    } catch (error) {
      console.error('❌ Error fetching passport:', error);
    }
  };

  const fetchGameStats = async () => {
    try {
      console.log('🔍 Fetching game stats for user:', currentUser.id);
      const response = await fetch(`${GAME_API_URL}/stats/${currentUser.id}`);
      
      console.log('📡 Game stats response status:', response.status);
      
      if (!response.ok) {
        console.warn(`⚠️ Game stats API returned status ${response.status}`);
        setUserData({
          gameStats: {
            totalGamesPlayed: 0,
            totalGamesWon: 0,
            winStreak: 0,
            maxWinStreak: 0,
            gamesPlayedToday: 0,
            gamesWon: { memory: 0, beanCatcher: 0, quiz: 0 },
            highScores: { memory: 0, beanCatcher: 0, quiz: 0 },
            perfectGames: 0
          },
          reviewStats: {
            totalReviews: 0,
            reviewedProducts: []
          },
          points: { total: 0, fromReviews: 0, fromGames: 0, lifetime: 0 },
          vouchers: [],
          badges: [],
          rank: { name: 'Coffee Newbie', icon: '🌱', color: '#9CA3AF', level: 1 },
          remainingGamesToday: 5,
          canPlayGame: true
        });
        return;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error('❌ Game stats API returned non-JSON response');
        setUserData({
          gameStats: {
            totalGamesPlayed: 0,
            totalGamesWon: 0,
            winStreak: 0,
            maxWinStreak: 0,
            gamesPlayedToday: 0,
            gamesWon: { memory: 0, beanCatcher: 0, quiz: 0 },
            highScores: { memory: 0, beanCatcher: 0, quiz: 0 },
            perfectGames: 0
          },
          reviewStats: {
            totalReviews: 0,
            reviewedProducts: []
          },
          points: { total: 0, fromReviews: 0, fromGames: 0, lifetime: 0 },
          vouchers: [],
          badges: [],
          rank: { name: 'Coffee Newbie', icon: '🌱', color: '#9CA3AF', level: 1 },
          remainingGamesToday: 5,
          canPlayGame: true
        });
        return;
      }

      const result = await response.json();
      console.log('✅ Game stats received:', result);
      
      if (result.success) {
        setUserData(result.data);
      }
    } catch (error) {
      console.error('❌ Error fetching game stats:', error);
      setUserData({
        gameStats: {
          totalGamesPlayed: 0,
          totalGamesWon: 0,
          winStreak: 0,
          maxWinStreak: 0,
          gamesPlayedToday: 0,
          gamesWon: { memory: 0, beanCatcher: 0, quiz: 0 },
          highScores: { memory: 0, beanCatcher: 0, quiz: 0 },
          perfectGames: 0
        },
        reviewStats: {
          totalReviews: 0,
          reviewedProducts: []
        },
        points: { total: 0, fromReviews: 0, fromGames: 0, lifetime: 0 },
        vouchers: [],
        badges: [],
        rank: { name: 'Coffee Newbie', icon: '🌱', color: '#9CA3AF', level: 1 },
        remainingGamesToday: 5,
        canPlayGame: true
      });
    }
  };

  const fetchMyProducts = async () => {
    try {
      console.log('🔍 Fetching user products for:', currentUser.id);
      const response = await fetch(`${FEEDBACK_API_URL}/user/${currentUser.id}`);
      
      console.log('📡 Products response status:', response.status);
      
      if (!response.ok) {
        console.warn('⚠️ Products API returned non-OK status, setting empty array');
        setMyProducts([]);
        return;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.warn('⚠️ Products API returned non-JSON response, setting empty array');
        setMyProducts([]);
        return;
      }

      const result = await response.json();
      console.log('✅ Products received:', result);
      
      if (result.success) {
        setMyProducts(result.data || []);
      } else {
        setMyProducts([]);
      }
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      setMyProducts([]);
    }
  };

  const fetchAllProducts = async () => {
    try {
      console.log('🔍 Fetching all products for recommendations');
      const response = await fetch(PRODUCTS_API_URL);
      
      console.log('📡 All products response status:', response.status);
      
      if (!response.ok) {
        console.warn('⚠️ All products API returned non-OK status');
        setAllProducts([]);
        return;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.warn('⚠️ All products API returned non-JSON response');
        setAllProducts([]);
        return;
      }

      const result = await response.json();
      console.log('✅ All products received:', result);
      
      let productsArray = [];
      
      if (result.success && result.data) {
        if (Array.isArray(result.data)) {
          productsArray = result.data;
        } else if (typeof result.data === 'object') {
          console.log('📦 Products grouped by category, flattening...');
          const categories = Object.keys(result.data);
          console.log('📦 Categories found:', categories);
          
          categories.forEach(category => {
            if (Array.isArray(result.data[category])) {
              console.log(`📦 ${category}: ${result.data[category].length} products`);
              productsArray.push(...result.data[category]);
            }
          });
        }
        
        console.log('✅ Total products after flattening:', productsArray.length);
        console.log('✅ First product:', productsArray[0]);
        
        const normalizedProducts = productsArray.map(p => ({
          ...p,
          _id: p.id || p._id,
          available: p.available !== false
        }));
        
        console.log('✅ Normalized products:', normalizedProducts.length);
        console.log('✅ First normalized product:', normalizedProducts[0]);
        
        setAllProducts(normalizedProducts);
      } else {
        console.log('❌ No products data found');
        setAllProducts([]);
      }
    } catch (error) {
      console.error('❌ Error fetching all products:', error);
      setAllProducts([]);
    }
  };

  const copyVoucherCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handlePlayGames = () => {
    window.dispatchEvent(new CustomEvent('openGameHub'));
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(180deg, #1F2937 0%, #111827 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ textAlign: 'center', color: '#9CA3AF' }}>
          <div style={{
            width: '80px',
            height: '80px',
            border: '6px solid #374151',
            borderTop: '6px solid #FF6B35',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1.5rem'
          }} />
          <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>LOADING PASSPORT...</p>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error && !userData) {
    return (
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(180deg, #1F2937 0%, #111827 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem'
      }}>
        <div style={{
          textAlign: 'center',
          color: '#9CA3AF',
          maxWidth: '600px',
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '3rem',
          borderRadius: '1rem',
          border: '2px solid rgba(255, 107, 53, 0.3)'
        }}>
          <AlertCircle size={64} color="#FF6B35" style={{ margin: '0 auto 1.5rem' }} />
          <h2 style={{ color: '#FF6B35', fontSize: '1.8rem', marginBottom: '1rem' }}>
            Oops! Something went wrong
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            {error}
          </p>
          <button
            onClick={fetchAllData}
            style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(255, 107, 53, 0.4)'
            }}
          >
            🔄 Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(180deg, #1F2937 0%, #111827 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ textAlign: 'center', color: '#9CA3AF' }}>
          <div style={{
            width: '80px',
            height: '80px',
            border: '6px solid #374151',
            borderTop: '6px solid #FF6B35',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1.5rem'
          }} />
          <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>INITIALIZING...</p>
        </div>
      </div>
    );
  }

  const rank = userData.rank;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #1F2937 0%, #111827 100%)',
      padding: '8rem 2rem 4rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(255, 107, 53, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '2rem',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
            fontWeight: '800',
            fontSize: '1.2rem',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            <Trophy size={32} />
            <span>COFFEE PASSPORT</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #FCD34D 50%, #FF6B35 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            letterSpacing: '-2px'
          }}>
            {currentUser.name.toUpperCase()}
          </h1>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            background: `linear-gradient(135deg, ${rank.color} 0%, ${rank.color}DD 100%)`,
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '2rem',
            fontSize: '1.1rem',
            fontWeight: '700',
            boxShadow: `0 4px 20px ${rank.color}60`,
            marginTop: '1rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>{rank.icon}</span>
            <span>{rank.name.toUpperCase()}</span>
            <span style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '0.25rem 0.75rem',
              borderRadius: '1rem',
              fontSize: '0.9rem'
            }}>
              LVL {rank.level}
            </span>
          </div>
        </div>

        <PassportTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '2rem',
          padding: '2.5rem',
          backdropFilter: 'blur(10px)',
          border: '2px solid rgba(255, 255, 255, 0.1)',
          minHeight: '500px'
        }}>
          {activeTab === 'overview' && (
            <PassportOverview 
              gameStats={userData}
              setActiveTab={setActiveTab}
              onPlayGames={handlePlayGames}
            />
          )}
          
          {activeTab === 'products' && (
            <PassportProducts 
              myProducts={myProducts}
            />
          )}
          
          {activeTab === 'missions' && (
            <PassportMissions 
              gameStats={userData}
            />
          )}
          
          {activeTab === 'recommendations' && (
            <PassportRecommendations 
              userId={currentUser.id}
              userProducts={myProducts}
              allProducts={allProducts}
            />
          )}
          
          {activeTab === 'games' && (
            <PassportGames 
              gameStats={userData}
              onPlayGames={handlePlayGames}
            />
          )}
          
          {activeTab === 'rewards' && (
            <PassportRewards 
              user={userData}
              copiedCode={copiedCode}
              copyVoucherCode={copyVoucherCode}
              setActiveTab={setActiveTab}
            />
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default Passport;