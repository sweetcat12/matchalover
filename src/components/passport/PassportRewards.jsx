import VoucherCard from './cards/VoucherCard';
import EmptyState from './cards/EmptyState';

const PassportRewards = ({ user, copiedCode, copyVoucherCode, setActiveTab }) => {
  // Extract vouchers from the user object
  const allVouchers = user?.vouchers || [];
  const availableVouchers = allVouchers.filter(v => !v.used);
  const usedVouchers = allVouchers.filter(v => v.used);
  
  // ✅ CHANGED: Use lifetime points instead of wins
  const totalPoints = user?.points?.lifetime || 0;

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
        🎁 YOUR REWARDS
      </h3>

      {/* ✅ FIX: Always show badge progress section */}
      <div style={{
        marginBottom: '3rem',
        padding: '2rem',
        background: 'linear-gradient(135deg, rgba(252, 211, 77, 0.1) 0%, rgba(252, 211, 77, 0.05) 100%)',
        borderRadius: '1.5rem',
        border: '2px solid rgba(252, 211, 77, 0.3)'
      }}>
        <h4 style={{
          color: '#FCD34D',
          fontSize: '1.5rem',
          fontWeight: '800',
          marginBottom: '0.5rem',
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          🏆 BADGE PROGRESS
        </h4>
        <p style={{
          color: '#9CA3AF',
          textAlign: 'center',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>
          You have {totalPoints.toLocaleString()} {totalPoints === 1 ? 'point' : 'points'}. Keep earning to unlock more discount vouchers!
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          <BadgeRequirement 
            icon="🥉" 
            name="Bronze" 
            points={100} 
            discount={5}
            currentPoints={totalPoints}
          />
          <BadgeRequirement 
            icon="🥈" 
            name="Silver" 
            points={300} 
            discount={10}
            currentPoints={totalPoints}
          />
          <BadgeRequirement 
            icon="🥇" 
            name="Gold" 
            points={600} 
            discount={15}
            currentPoints={totalPoints}
          />
          <BadgeRequirement 
            icon="💎" 
            name="Platinum" 
            points={1000} 
            discount={20}
            currentPoints={totalPoints}
          />
          <BadgeRequirement 
            icon="👑" 
            name="Ultimate" 
            points={2000} 
            discount={30}
            currentPoints={totalPoints}
          />
        </div>
      </div>

      {/* Voucher sections */}
      {allVouchers.length > 0 ? (
        <>
          {/* Summary Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderRadius: '1.5rem',
            border: '2px solid rgba(16, 185, 129, 0.3)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#10B981', marginBottom: '0.25rem' }}>
                {allVouchers.length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                Total Vouchers
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FCD34D', marginBottom: '0.25rem' }}>
                {availableVouchers.length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                Available
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#6B7280', marginBottom: '0.25rem' }}>
                {usedVouchers.length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                Used
              </div>
            </div>
          </div>

          {/* Available Vouchers */}
          {availableVouchers.length > 0 && (
            <div style={{ marginBottom: '3rem' }}>
              <h4 style={{
                color: '#10B981',
                fontSize: '1.5rem',
                fontWeight: '800',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                ✨ ACTIVE VOUCHERS
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {availableVouchers.map((voucher, index) => (
                  <VoucherCard
                    key={index}
                    voucher={voucher}
                    copiedCode={copiedCode}
                    onCopy={copyVoucherCode}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Used Vouchers */}
          {usedVouchers.length > 0 && (
            <div>
              <h4 style={{
                color: '#6B7280',
                fontSize: '1.5rem',
                fontWeight: '800',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                📜 USED VOUCHERS
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {usedVouchers.map((voucher, index) => (
                  <VoucherCard
                    key={index}
                    voucher={voucher}
                    copiedCode={copiedCode}
                    onCopy={copyVoucherCode}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon="🎁"
          title="No Vouchers Yet"
          description="Keep earning points to unlock your first discount voucher! Check your badge progress above."
          actionText="Start Earning Points"
          onAction={() => setActiveTab('overview')}
        />
      )}
    </div>
  );
};

const BadgeRequirement = ({ icon, name, points, discount, currentPoints }) => {
  const isUnlocked = currentPoints >= points;
  const progress = Math.min((currentPoints / points) * 100, 100);
  
  return (
    <div style={{
      background: isUnlocked 
        ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.1) 100%)'
        : 'rgba(255, 255, 255, 0.05)',
      padding: '1.5rem',
      borderRadius: '1rem',
      textAlign: 'center',
      border: isUnlocked 
        ? '2px solid rgba(16, 185, 129, 0.5)' 
        : '2px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.borderColor = isUnlocked 
        ? 'rgba(16, 185, 129, 0.8)' 
        : 'rgba(252, 211, 77, 0.5)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = isUnlocked 
        ? 'rgba(16, 185, 129, 0.5)' 
        : 'rgba(255, 255, 255, 0.1)';
    }}>
      {/* Progress Bar Background */}
      {!isUnlocked && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: `${progress}%`,
          height: '4px',
          background: 'linear-gradient(90deg, #FCD34D 0%, #F59E0B 100%)',
          transition: 'width 0.3s ease'
        }} />
      )}
      
      {/* Unlocked Badge */}
      {isUnlocked && (
        <div style={{
          position: 'absolute',
          top: '0.5rem',
          right: '0.5rem',
          background: '#10B981',
          color: 'white',
          padding: '0.25rem 0.5rem',
          borderRadius: '0.5rem',
          fontSize: '0.7rem',
          fontWeight: '800',
          textTransform: 'uppercase'
        }}>
          ✓ UNLOCKED
        </div>
      )}
      
      <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
        {icon}
      </div>
      <div style={{ 
        fontSize: '1.2rem', 
        fontWeight: '800', 
        color: isUnlocked ? '#10B981' : 'white',
        marginBottom: '0.5rem',
        textTransform: 'uppercase'
      }}>
        {name}
      </div>
      <div style={{ 
        fontSize: '1.5rem', 
        fontWeight: '900', 
        color: '#FCD34D',
        marginBottom: '0.5rem'
      }}>
        {discount}% OFF
      </div>
      <div style={{ 
        fontSize: '0.85rem', 
        color: '#9CA3AF',
        fontWeight: '700'
      }}>
        {isUnlocked 
          ? `Unlocked at ${points} points!` 
          : `${currentPoints.toLocaleString()} / ${points.toLocaleString()} Points`}
      </div>
    </div>
  );
};

export default PassportRewards;