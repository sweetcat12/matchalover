const MissionCard = ({ title, description, progress, required, reward, color }) => {
  const percentage = Math.min((progress / required) * 100, 100);
  const isCompleted = progress >= required;
  
  return (
    <div style={{
      background: isCompleted 
        ? `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`
        : 'rgba(255, 255, 255, 0.05)',
      border: `2px solid ${color}30`,
      borderRadius: '1rem',
      padding: '1.5rem',
      marginBottom: '1rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top Right Badges Container */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        alignItems: 'flex-end'
      }}>
        {/* Completion Badge */}
        {isCompleted && (
          <div style={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}DD 100%)`,
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '1rem',
            fontSize: '0.85rem',
            fontWeight: '700',
            boxShadow: `0 4px 12px ${color}60`,
            whiteSpace: 'nowrap'
          }}>
            ✓ COMPLETED
          </div>
        )}

        {/* Reward Badge */}
        <div style={{
          background: `${color}20`,
          color: color,
          padding: '0.5rem 1rem',
          borderRadius: '1rem',
          fontSize: '0.85rem',
          fontWeight: '700',
          whiteSpace: 'nowrap',
          border: `2px solid ${color}40`
        }}>
          🎁 {reward}
        </div>
      </div>

      {/* Content */}
      <div style={{
        paddingRight: '160px' // Fixed padding for badges
      }}>
        <h4 style={{ 
          color: 'white', 
          fontSize: '1.2rem', 
          fontWeight: '700', 
          marginBottom: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {title}
        </h4>
        <p style={{ 
          color: '#9CA3AF', 
          fontSize: '0.9rem', 
          margin: '0 0 1rem 0' 
        }}>
          {description}
        </p>
      </div>

      {/* Progress Bar */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '0.5rem',
          fontSize: '0.85rem'
        }}>
          <span style={{ color: '#9CA3AF', fontWeight: '600' }}>
            Progress: {progress} / {required}
          </span>
          <span style={{ 
            color: color, 
            fontWeight: '700',
            fontSize: '1rem'
          }}>
            {Math.round(percentage)}%
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '12px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '1rem',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            width: `${percentage}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${color} 0%, ${color}CC 100%)`,
            transition: 'width 0.3s ease',
            boxShadow: `0 0 10px ${color}80`,
            position: 'relative'
          }}>
            {/* Animated shine effect */}
            {percentage > 0 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shine 2s infinite'
              }} />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 200%; }
        }
      `}</style>
    </div>
  );
};

export default MissionCard;