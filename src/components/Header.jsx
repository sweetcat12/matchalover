import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = ({ currentUser, onLoginClick, onSignupClick, onLogout, onEditProfile, onPlayGamesClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMobileMenuClose = () => {
    setMobileMenuOpen(false);
  };

  const handleProfileClick = () => {
    onEditProfile();
    setShowProfileMenu(false);
  };

  return (
    <header style={{
      background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      {mobileMenuOpen && (
        <div 
          onClick={handleMobileMenuClose}
          style={{
            position: 'fixed',
            top: '70px',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 998,
            display: 'none'
          }}
          className="mobile-overlay"
        />
      )}

      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <Link 
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            transition: 'transform 0.2s',
            minWidth: 'fit-content'
          }}
          onMouseOver={(e) => {
            if (window.innerWidth > 768) {
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseOut={(e) => {
            if (window.innerWidth > 768) {
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
          onClick={handleMobileMenuClose}
        >
          <div style={{
            width: '42px',
            height: '42px',
            backgroundColor: '#FFF9F0',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.4rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            flexShrink: 0
          }}>
            ☕
          </div>
          <span style={{
            fontSize: '1.4rem',
            fontWeight: 'bold',
            color: '#FFF9F0',
            letterSpacing: '0.5px',
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
            display: 'none'
          }}
          className="logo-text-header"
          >
            CoffeePlease
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div style={{ 
          display: 'none',
          gap: '2.5rem', 
          alignItems: 'center',
          flex: 1,
          justifyContent: 'center'
        }}
        className="desktop-nav"
        >
          <button
            onClick={() => scrollToSection('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.5rem 0',
              transition: 'all 0.2s',
              position: 'relative'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#FFD700';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#FFF9F0';
            }}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('about')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.5rem 0',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#FFD700';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#FFF9F0';
            }}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.5rem 0',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#FFD700';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#FFF9F0';
            }}
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.5rem 0',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#FFD700';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#FFF9F0';
            }}
          >
            Contact
          </button>
        </div>

        {/* Desktop Auth/User Section */}
        <div style={{ 
          display: 'none',
          alignItems: 'center', 
          gap: '1rem'
        }}
        className="desktop-auth"
        >
          {currentUser ? (
            <>
              {/* Dashboard Button */}
              <Link
                to="/passport"
                style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  color: '#5D4037',
                  padding: '0.65rem 1.5rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 3px 10px rgba(255,215,0,0.4)',
                  transition: 'all 0.2s',
                  border: '2px solid rgba(255,255,255,0.2)',
                  whiteSpace: 'nowrap'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(255,215,0,0.5)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 3px 10px rgba(255,215,0,0.4)';
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>🏆</span>
                Dashboard
              </Link>

              {/* Profile Dropdown */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  style={{
                    backgroundColor: 'rgba(255, 249, 240, 0.15)',
                    color: '#FFF9F0',
                    border: '2px solid rgba(255, 249, 240, 0.3)',
                    padding: '0.65rem 1.2rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.25)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.15)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>👤</span>
                  <span>{currentUser.name}</span>
                  <span style={{ fontSize: '0.75rem' }}>▼</span>
                </button>

                {showProfileMenu && (
                  <>
                    <div
                      onClick={() => setShowProfileMenu(false)}
                      style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 998
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '100%',
                        right: 0,
                        marginTop: '0.5rem',
                        backgroundColor: '#FFF9F0',
                        borderRadius: '0.75rem',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                        padding: '0.5rem',
                        zIndex: 999,
                        minWidth: '200px',
                        border: '2px solid rgba(139, 111, 71, 0.2)'
                      }}
                    >
                      <button
                        onClick={handleProfileClick}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          textAlign: 'left',
                          backgroundColor: 'transparent',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontSize: '0.95rem',
                          color: '#5D4037',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontWeight: '600'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFE8CC';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        ✏️ Edit Profile
                      </button>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onLogout();
                        }}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          textAlign: 'left',
                          backgroundColor: 'transparent',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontSize: '0.95rem',
                          color: '#D84315',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontWeight: '600'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFEBEE';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                onClick={onLoginClick}
                style={{
                  backgroundColor: 'transparent',
                  color: '#FFF9F0',
                  border: '2px solid #FFF9F0',
                  padding: '0.65rem 1.5rem',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFF9F0';
                  e.currentTarget.style.color = '#6F5835';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#FFF9F0';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Login
              </button>
              <button
                onClick={onSignupClick}
                style={{
                  backgroundColor: '#FFD700',
                  color: '#5D4037',
                  border: '2px solid #FFD700',
                  padding: '0.65rem 1.5rem',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '700',
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                  whiteSpace: 'nowrap'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFA500';
                  e.currentTarget.style.borderColor = '#FFA500';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(255,165,0,0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFD700';
                  e.currentTarget.style.borderColor = '#FFD700';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
                }}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#FFF9F0',
            fontSize: '1.8rem',
            cursor: 'pointer',
            padding: '0.5rem',
            zIndex: 1001,
            transition: 'transform 0.3s'
          }}
          className="hamburger-btn"
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          background: 'linear-gradient(135deg, #6F5835 0%, #5D4A2B 100%)',
          padding: '1.5rem',
          borderTop: '2px solid rgba(255, 249, 240, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          maxHeight: 'calc(100vh - 70px)',
          overflowY: 'auto',
          animation: 'slideDown 0.3s ease-out'
        }}
        className="mobile-menu"
        >
          <button
            onClick={() => scrollToSection('home')}
            style={{
              background: 'rgba(255, 249, 240, 0.1)',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.8rem 1.2rem',
              borderRadius: '0.75rem',
              transition: 'all 0.3s',
              textAlign: 'left',
              width: '100%'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.1)';
            }}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('about')}
            style={{
              background: 'rgba(255, 249, 240, 0.1)',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.8rem 1.2rem',
              borderRadius: '0.75rem',
              transition: 'all 0.3s',
              textAlign: 'left',
              width: '100%'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.1)';
            }}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            style={{
              background: 'rgba(255, 249, 240, 0.1)',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.8rem 1.2rem',
              borderRadius: '0.75rem',
              transition: 'all 0.3s',
              textAlign: 'left',
              width: '100%'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.1)';
            }}
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            style={{
              background: 'rgba(255, 249, 240, 0.1)',
              border: 'none',
              color: '#FFF9F0',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              padding: '0.8rem 1.2rem',
              borderRadius: '0.75rem',
              transition: 'all 0.3s',
              textAlign: 'left',
              width: '100%'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.1)';
            }}
          >
            Contact
          </button>

          {currentUser && (
            <Link
              to="/passport"
              onClick={handleMobileMenuClose}
              style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                color: '#5D4037',
                padding: '0.8rem 1.2rem',
                borderRadius: '0.75rem',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 12px rgba(255,215,0,0.4)',
                transition: 'all 0.3s',
                textAlign: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                width: '100%'
              }}
            >
              🏆 My Dashboard
            </Link>
          )}

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8rem',
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '2px solid rgba(255, 249, 240, 0.2)'
          }}>
            {currentUser ? (
              <>
                <button
                  onClick={() => {
                    onEditProfile();
                    handleMobileMenuClose();
                  }}
                  style={{
                    backgroundColor: '#F57C00',
                    color: 'white',
                    border: 'none',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s',
                    width: '100%'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#E65100';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#F57C00';
                  }}
                >
                  ✏️ Edit Profile
                </button>

                <button
                  onClick={() => {
                    onLogout();
                    handleMobileMenuClose();
                  }}
                  style={{
                    backgroundColor: 'rgba(216, 67, 21, 0.9)',
                    color: 'white',
                    border: 'none',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s',
                    width: '100%'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(216, 67, 21, 1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(216, 67, 21, 0.9)';
                  }}
                >
                  🚪 Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    onLoginClick();
                    handleMobileMenuClose();
                  }}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#FFF9F0',
                    border: '2px solid #FFF9F0',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s',
                    width: '100%'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFF9F0';
                    e.currentTarget.style.color = '#6F5835';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#FFF9F0';
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onSignupClick();
                    handleMobileMenuClose();
                  }}
                  style={{
                    backgroundColor: '#FFD700',
                    color: '#5D4037',
                    border: '2px solid #FFD700',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '700',
                    transition: 'all 0.3s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    width: '100%'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFA500';
                    e.currentTarget.style.borderColor = '#FFA500';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFD700';
                    e.currentTarget.style.borderColor = '#FFD700';
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav,
          .desktop-auth,
          .logo-text-header {
            display: none !important;
          }
          
          .hamburger-btn {
            display: block !important;
          }
        }

        @media (min-width: 769px) {
          .hamburger-btn,
          .mobile-menu {
            display: none !important;
          }
          
          .desktop-nav,
          .desktop-auth,
          .logo-text-header {
            display: flex !important;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;