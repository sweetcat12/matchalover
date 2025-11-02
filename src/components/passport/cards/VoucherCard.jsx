const VoucherCard = ({ voucher, copiedCode, onCopy }) => {
  const isUsed = voucher.used;
  
  // Map discount to badge tier and icon
  const getBadgeInfo = (discount) => {
    switch(discount) {
      case 5: return { tier: 'Bronze', icon: '🥉' };
      case 10: return { tier: 'Silver', icon: '🥈' };
      case 15: return { tier: 'Gold', icon: '🥇' };
      case 20: return { tier: 'Platinum', icon: '💎' };
      case 30: return { tier: 'Ultimate', icon: '👑' };
      default: return { tier: 'Special', icon: '🎁' };
    }
  };
  
  const badgeInfo = getBadgeInfo(voucher.discount);
  
  return (
    <div style={{
      background: isUsed 
        ? 'rgba(255, 255, 255, 0.03)' 
        : 'linear-gradient(135deg, rgba(252, 211, 77, 0.1) 0%, rgba(252, 211, 77, 0.05) 100%)',
      borderRadius: '1.5rem',
      padding: '2rem',
      border: isUsed 
        ? '2px solid rgba(255, 255, 255, 0.1)' 
        : '3px solid #FCD34D',
      boxShadow: isUsed 
        ? 'none' 
        : '0 8px 24px rgba(252, 211, 77, 0.3)',
      textAlign: 'center',
      position: 'relative',
      opacity: isUsed ? 0.6 : 1,
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={(e) => {
      if (!isUsed) {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 12px 32px rgba(252, 211, 77, 0.4)';
      }
    }}
    onMouseLeave={(e) => {
      if (!isUsed) {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(252, 211, 77, 0.3)';
      }
    }}>
      {/* Used Stamp */}
      {isUsed && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-15deg)',
          fontSize: '4rem',
          fontWeight: '900',
          color: 'rgba(239, 68, 68, 0.3)',
          textTransform: 'uppercase',
          letterSpacing: '0.2rem',
          border: '6px solid rgba(239, 68, 68, 0.3)',
          padding: '1rem 2rem',
          borderRadius: '1rem',
          pointerEvents: 'none'
        }}>
          USED
        </div>
      )}

      {/* Badge Icon */}
      <div style={{ 
        fontSize: '5rem', 
        marginBottom: '1rem',
        filter: isUsed ? 'grayscale(100%)' : 'none'
      }}>
        {badgeInfo.icon}
      </div>

      {/* Badge Name */}
      <div style={{
        fontWeight: '900',
        color: isUsed ? '#6B7280' : 'white',
        fontSize: '1.5rem',
        marginBottom: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {badgeInfo.tier} Gamer
      </div>

      {/* Discount Amount */}
      <div style={{
        fontSize: '2.5rem',
        fontWeight: '900',
        color: isUsed ? '#6B7280' : '#FCD34D',
        marginBottom: '1.5rem',
        letterSpacing: '-2px'
      }}>
        {voucher.discount}% OFF
      </div>

      {/* Voucher Code Section */}
      {!isUsed ? (
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '1rem',
          border: '2px dashed #FCD34D'
        }}>
          <div style={{
            fontSize: '0.8rem',
            color: '#FCD34D',
            marginBottom: '0.75rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            🎟️ YOUR CODE
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <code style={{
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.75rem',
              fontSize: '1.2rem',
              fontWeight: '900',
              color: '#FCD34D',
              fontFamily: 'monospace',
              letterSpacing: '2px',
              border: '2px solid rgba(252, 211, 77, 0.3)'
            }}>
              {voucher.code}
            </code>
            <button
              onClick={() => onCopy(voucher.code)}
              style={{
                padding: '0.75rem 1.5rem',
                background: copiedCode === voucher.code 
                  ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)',
                color: copiedCode === voucher.code ? 'white' : '#78350F',
                border: 'none',
                borderRadius: '0.75rem',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '700',
                transition: 'all 0.2s',
                minWidth: '100px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {copiedCode === voucher.code ? '✓ COPIED!' : 'COPY'}
            </button>
          </div>
          
          {/* Expiry Date */}
          <div style={{
            fontSize: '0.75rem',
            color: '#9CA3AF',
            marginTop: '0.75rem',
            fontWeight: '600'
          }}>
            ⏰ Expires: {new Date(voucher.expiresAt).toLocaleDateString()}
          </div>
        </div>
      ) : (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '1rem',
          padding: '1rem',
          color: '#6B7280',
          fontWeight: '600'
        }}>
          ✓ Used on {voucher.usedAt ? new Date(voucher.usedAt).toLocaleDateString() : 'N/A'}
        </div>
      )}

      {/* Unlock Date */}
      <div style={{
        fontSize: '0.75rem',
        color: '#6B7280',
        marginTop: '0.5rem',
        fontWeight: '500'
      }}>
        Unlocked: {voucher.generatedAt ? new Date(voucher.generatedAt).toLocaleDateString() : 'N/A'}
      </div>
    </div>
  );
};

export default VoucherCard;