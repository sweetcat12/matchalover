import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RatingModal from './components/RatingModal';
import AuthModal from './components/AuthModal';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Passport from './components/Passport';
import ProfileEdit from './components/ProfileEdit';
import Toast from './components/Toast';
import GameHub from './components/GameHub';
import BadgeUnlockedModal from './components/BadgeUnlockedModal';
import './App.css';

const AUTH_API_URL = 'http://localhost:5001/api/auth';
const PRODUCTS_API_URL = 'http://localhost:5001/api/products';
const FEEDBACK_API_URL = 'http://localhost:5001/api/feedback';

const LogoutConfirmModal = ({ closeModal, onConfirm, userName }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <div 
      className="logout-modal-overlay"
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        zIndex: 99999
      }}
    >
      <div 
        className="logout-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '0.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          width: '100%',
          maxWidth: '28rem',
          position: 'relative'
        }}
      >
        <button
          onClick={closeModal}
          type="button"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            color: '#9CA3AF',
            fontSize: '2rem',
            fontWeight: 'bold',
            width: '2rem',
            height: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '9999px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.color = '#4B5563';
            e.currentTarget.style.backgroundColor = '#F3F4F6';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = '#9CA3AF';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ×
        </button>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '4rem',
            height: '4rem',
            margin: '0 auto 1rem',
            backgroundColor: '#FEF3C7',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem'
          }}>
            👋
          </div>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: 'bold', 
            color: '#1F2937',
            marginBottom: '0.5rem'
          }}>
            Leaving Already?
          </h2>
          <p style={{ color: '#6B7280', fontSize: '1rem' }}>
            {userName}, are you sure you want to log out?
          </p>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem',
          justifyContent: 'center'
        }}>
          <button
            onClick={closeModal}
            style={{
              flex: 1,
              backgroundColor: '#F3F4F6',
              color: '#374151',
              fontWeight: '600',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '1rem'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#E5E7EB';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#F3F4F6';
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1,
              backgroundColor: '#DC2626',
              color: 'white',
              fontWeight: '600',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              fontSize: '1rem'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#B91C1C';
              e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#DC2626';
              e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

function App() {
  const navigate = useNavigate();
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showGameHub, setShowGameHub] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [ratings, setRatings] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [menuItems, setMenuItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchProducts();
    fetchFeedback();
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    const handleOpenGameHub = () => {
      if (currentUser) {
        setShowGameHub(true);
      } else {
        setAuthMode('login');
        setShowAuthModal(true);
        showToast('Please login to play games!', 'info');
      }
    };
    
    window.addEventListener('openGameHub', handleOpenGameHub);
    return () => window.removeEventListener('openGameHub', handleOpenGameHub);
  }, [currentUser]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(PRODUCTS_API_URL);
      const result = await response.json();
      if (result.success) {
        setMenuItems(result.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      showToast('Failed to load products.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      const response = await fetch(FEEDBACK_API_URL);
      const result = await response.json();
      if (result.success) {
        const groupedRatings = {};
        result.data.forEach(feedback => {
          const productId = feedback.productId._id || feedback.productId;
          if (!groupedRatings[productId]) groupedRatings[productId] = [];
          groupedRatings[productId].push({
            rating: feedback.rating,
            comment: feedback.comment,
            customerName: feedback.userId?.name || feedback.customerName,
            customerEmail: feedback.userId?.email || feedback.customerEmail,
            image: feedback.image,
            date: new Date(feedback.createdAt).toLocaleDateString()
          });
        });
        setRatings(groupedRatings);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
      showToast('Failed to load feedback.', 'error');
    }
  };

  const openRatingModal = (item, category) => {
    if (!currentUser) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    setSelectedProduct({ ...item, category });
    setShowRatingModal(true);
  };

  const closeRatingModal = () => {
    setShowRatingModal(false);
    setSelectedProduct(null);
  };

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  const handleForgotPassword = () => {
    setShowAuthModal(false);
    setShowForgotPassword(true);
  };

  const handleForgotPasswordSuccess = (message) => {
    showToast(message, 'success');
    setShowForgotPassword(false);
    setShowAuthModal(true);
    setAuthMode('login');
  };

  const handlePlayGamesClick = () => {
    if (!currentUser) {
      setAuthMode('login');
      setShowAuthModal(true);
      showToast('Please login to play games!', 'info');
      return;
    }
    setShowGameHub(true);
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch(`${AUTH_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        if (data.accountStatus === 'pending') {
          return { 
            success: false, 
            error: 'Your account is pending admin approval. Please wait for confirmation.' 
          };
        }
        if (data.accountStatus === 'rejected') {
          return { 
            success: false, 
            error: data.error || 'Your account has been rejected. Please contact support.' 
          };
        }
        return { success: false, error: data.error || 'Invalid credentials.' };
      }

      if (data.user && data.user.accountStatus === 'pending') {
        return { 
          success: false, 
          error: 'Your account is pending admin approval. Please wait for confirmation.' 
        };
      }

      const userSession = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        username: data.user.username
      };
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      setCurrentUser(userSession);
      closeAuthModal();
      showToast(`Welcome, ${data.user.name}!`, 'success');
      return { success: true };

    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const handleSignup = async (email, password, name, phone, username) => {
    try {
      const response = await fetch(`${AUTH_API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, name, email, phone, password }),
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        return { success: false, error: data.error || 'Signup failed. Please try again.' };
      }

      if (data.user && data.user.accountStatus === 'pending') {
        return { 
          success: true, 
          message: data.message || 'Account created successfully! Please wait for admin approval before logging in.'
        };
      }

      const userSession = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        username: data.user.username
      };
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      setCurrentUser(userSession);
      closeAuthModal();
      showToast(`Account created! Welcome, ${data.user.name}! 🎉`, 'success');
      return { success: true };

    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    const userName = currentUser?.name || 'User';
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setShowLogoutConfirm(false);
    navigate('/');
    showToast(`Goodbye, ${userName}!`, 'info');
  };

  const handleProfileUpdate = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setShowProfileEdit(false);
    showToast('Profile updated successfully!', 'success');
  };

  const submitRating = async (rating, comment, image = null) => {
    try {
      const feedbackData = {
        userId: currentUser.id,
        productId: selectedProduct.id,
        rating,
        comment,
        image
      };
      
      const response = await fetch(FEEDBACK_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        if (result.newBadges && result.newBadges.length > 0) {
          result.newBadges.forEach(badge => {
            showToast(`🎉 Badge Unlocked: ${badge.name} - ${badge.discount}% OFF!`, 'success');
          });
        }

        const newRating = {
          rating,
          comment,
          customerName: currentUser.name,
          customerEmail: currentUser.email,
          image,
          date: new Date().toLocaleDateString()
        };
        
        setRatings(prev => ({
          ...prev,
          [selectedProduct.id]: [...(prev[selectedProduct.id] || []), newRating]
        }));
        
        return { 
          success: true, 
          pointsEarned: result.pointsEarned || 20,
          newBadges: result.newBadges || []
        };
      } else {
        showToast('Failed to submit review: ' + result.error, 'error');
        return { success: false, error: result.error };
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      showToast('Error submitting review. Please try again.', 'error');
      return { success: false, error: 'Network error' };
    }
  };

  const getAverageRating = (productId) => {
    const productRatings = ratings[productId];
    if (!productRatings || productRatings.length === 0) return 0;
    const sum = productRatings.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productRatings.length).toFixed(1);
  };

  const HomePage = () => (
    <>
      <Hero currentUser={currentUser} />
      <About />
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', fontSize: '1.2rem', color: '#666' }}>
          Loading menu...
        </div>
      ) : (
        <Menu 
          menuItems={menuItems} 
          openRatingModal={openRatingModal}
          ratings={ratings}
          getAverageRating={getAverageRating}
          currentUser={currentUser}
        />
      )}
      <Contact />
    </>
  );

  return (
    <div className="App">
      <Header 
        currentUser={currentUser}
        onLoginClick={() => openAuthModal('login')}
        onSignupClick={() => openAuthModal('signup')}
        onLogout={handleLogoutClick}
        onEditProfile={() => setShowProfileEdit(true)}
        onPlayGamesClick={handlePlayGamesClick}
      />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route 
          path="/passport" 
          element={
            currentUser ? (
              <Passport currentUser={currentUser} />
            ) : (
              <div style={{ 
                minHeight: '60vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                <h2>Please login to view your Coffee Passport</h2>
                <button 
                  onClick={() => openAuthModal('login')}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#D97706',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Login
                </button>
              </div>
            )
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      <Footer />

      {showRatingModal && (
        <RatingModal 
          product={selectedProduct}
          closeModal={closeRatingModal}
          submitRating={submitRating}
          existingRatings={ratings[selectedProduct.id] || []}
          currentUser={currentUser}
          onPlayGame={handlePlayGamesClick}
        />
      )}

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          closeModal={closeAuthModal}
          onLogin={handleLogin}
          onSignup={handleSignup}
          switchMode={(mode) => setAuthMode(mode)}
          onForgotPassword={handleForgotPassword}
        />
      )}

      {showForgotPassword && (
        <ForgotPasswordModal
          closeModal={() => {
            setShowForgotPassword(false);
            setShowAuthModal(true);
          }}
          onSuccess={handleForgotPasswordSuccess}
        />
      )}

      {showProfileEdit && currentUser && (
        <ProfileEdit
          currentUser={currentUser}
          onClose={() => setShowProfileEdit(false)}
          onUpdateSuccess={handleProfileUpdate}
        />
      )}

      {showLogoutConfirm && (
        <LogoutConfirmModal
          closeModal={() => setShowLogoutConfirm(false)}
          onConfirm={handleLogoutConfirm}
          userName={currentUser?.name || 'User'}
        />
      )}

      {showGameHub && currentUser && (
        <GameHub
          currentUser={currentUser}
          onClose={() => setShowGameHub(false)}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;