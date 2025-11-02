const BadgeUnlockedModal = ({ badges, closeModal }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  // Handle single badge or multiple badges
  const badgeList = Array.isArray(badges) ? badges : [badges];
  const currentBadge = badgeList[0]; // Show first badge if multiple

  return (
    <div 
      className="modal-overlay"
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        zIndex: 99999,
        backdropFilter: 'blur(8px)'
      }}
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          padding: '3rem 2rem',
          borderRadius: '1.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          width: '100%',
          maxWidth: '500px',
          position: 'relative',
          textAlign: 'center',
          animation: 'badgeAppear 0.5s ease-out'
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            color: '#9CA3AF',
            fontSize: '2rem',
            fontWeight: 'bold',
            width: '2.5rem',
            height: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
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

        {/* Celebration Animation */}
        <div style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          borderRadius: '1.5rem'
        }}>
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-20px',
                width: '10px',
                height: '10px',
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'][Math.floor(Math.random() * 4)],
                animation: `fall ${2 + Math.random() * 2}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.random(),
                borderRadius: '50%'
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Trophy Icon */}
          <div style={{
            fontSize: '6rem',
            marginBottom: '1rem',
            animation: 'bounce 1s ease-in-out infinite'
          }}>
            🏆
          </div>

          {/* Title */}
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: '0.5rem'
          }}>
            Badge Unlocked!
          </h2>

          <p style={{
            fontSize: '1rem',
            color: '#6B7280',
            marginBottom: '2rem'
          }}>
            Congratulations on your achievement!
          </p>

          {/* Badge Display */}
          <div style={{
            background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
            borderRadius: '1.5rem',
            padding: '2rem',
            marginBottom: '2rem',
            border: '3px solid #F59E0B',
            boxShadow: '0 10px 30px rgba(245, 158, 11, 0.3)'
          }}>
            {/* Badge Icon */}
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>
              {currentBadge.icon}
            </div>

            {/* Badge Name */}
            <div style={{
              fontSize: '1.8rem',
              fontWeight: 'bold',
              color: '#92400E',
              marginBottom: '0.5rem'
            }}>
              {currentBadge.name || `${currentBadge.tier} Gamer`}
            </div>

            {/* Discount */}
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '900',
              color: '#D97706',
              marginBottom: '1.5rem'
            }}>
              {currentBadge.discount}% OFF
            </div>

            {/* Voucher Code */}
            {currentBadge.voucherCode && (
              <div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#78350F',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  textTransform: 'uppercase'
                }}>
                  Your Discount Code
                </div>
                <code style={{
                  display: 'inline-block',
                  backgroundColor: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.75rem',
                  fontSize: '1.3rem',
                  fontWeight: 'bold',
                  color: '#92400E',
                  fontFamily: 'monospace',
                  letterSpacing: '2px',
                  border: '2px solid #F59E0B',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                }}>
                  {currentBadge.voucherCode}
                </code>
              </div>
            )}

            {/* Expiry */}
            {currentBadge.expiresAt && (
              <div style={{
                fontSize: '0.875rem',
                color: '#78350F',
                marginTop: '1rem',
                fontWeight: '600'
              }}>
                Valid until: {new Date(currentBadge.expiresAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            )}
          </div>

          {/* Multiple Badges Notice */}
          {badgeList.length > 1 && (
            <div style={{
              backgroundColor: '#F3F4F6',
              borderRadius: '0.75rem',
              padding: '1rem',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
              color: '#4B5563'
            }}>
              🎉 You unlocked {badgeList.length} badges! Check your Passport for all rewards.
            </div>
          )}

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center'
          }}>
            <button
              onClick={closeModal}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#F59E0B',
                color: 'white',
                border: 'none',
                borderRadius: '0.75rem',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#D97706';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(217, 119, 6, 0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#F59E0B';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.3)';
              }}
            >
              Awesome! 🎉
            </button>
          </div>

          <p style={{
            fontSize: '0.875rem',
            color: '#9CA3AF',
            marginTop: '1.5rem'
          }}>
            Your discount code has been saved to your Passport
          </p>
        </div>

        {/* Animations */}
        <style>
          {`
            @keyframes badgeAppear {
              from {
                opacity: 0;
                transform: scale(0.8) translateY(20px);
              }
              to {
                opacity: 1;
                transform: scale(1) translateY(0);
              }
            }
            
            @keyframes bounce {
              0%, 100% {
                transform: translateY(0);
              }
              50% {
                transform: translateY(-20px);
              }
            }
            
            @keyframes fall {
              to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
              }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default BadgeUnlockedModal;