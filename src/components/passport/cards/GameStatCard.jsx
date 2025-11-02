const GameStatCard = ({ icon, name, wins, highScore, color }) => {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: `3px solid ${color}`,
      boxShadow: `0 4px 20px ${color}40`,
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
      e.currentTarget.style.boxShadow = `0 12px 32px ${color}60`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0) scale(1)';
      e.currentTarget.style.boxShadow = `0 4px 20px ${color}40`;
    }}>
      {/* Game Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
        paddingBottom: '1rem',
        borderBottom: '2px solid rgba(255, 255, 255, 0.1)'
      }}>
        <span style={{ fontSize: '3rem' }}>{icon}</span>
        <div>
          <div style={{
            fontWeight: '700',
            color: 'white',
            fontSize: '1.3rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {name}
          </div>
          <div style={{ 
            fontSize: '0.9rem', 
            color: color,
            fontWeight: '700'
          }}>
            {wins} WINS
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem'
      }}>
        {/* Wins */}
        <div style={{
          background: `${color}15`,
          padding: '1rem',
          borderRadius: '1rem',
          textAlign: 'center',
          border: `2px solid ${color}30`
        }}>
          <div style={{ 
            fontSize: '0.75rem', 
            color: '#9CA3AF', 
            marginBottom: '0.5rem',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            Victories
          </div>
          <div style={{ 
            fontSize: '2rem', 
            fontWeight: '900', 
            color: color,
            letterSpacing: '-1px'
          }}>
            {wins}
          </div>
        </div>

        {/* High Score */}
        <div style={{
          background: `${color}15`,
          padding: '1rem',
          borderRadius: '1rem',
          textAlign: 'center',
          border: `2px solid ${color}30`
        }}>
          <div style={{ 
            fontSize: '0.75rem', 
            color: '#9CA3AF', 
            marginBottom: '0.5rem',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            High Score
          </div>
          <div style={{ 
            fontSize: '2rem', 
            fontWeight: '900', 
            color: color,
            letterSpacing: '-1px'
          }}>
            {highScore}
          </div>
        </div>
      </div>

      {/* Achievement Badge */}
      {wins >= 10 && (
        <div style={{
          marginTop: '1rem',
          background: `linear-gradient(135deg, ${color} 0%, ${color}DD 100%)`,
          color: 'white',
          padding: '0.75rem',
          borderRadius: '1rem',
          textAlign: 'center',
          fontSize: '0.85rem',
          fontWeight: '700',
          boxShadow: `0 4px 12px ${color}60`,
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          🏆 MASTER PLAYER
        </div>
      )}
    </div>
  );
};

export default GameStatCard;