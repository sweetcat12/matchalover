const StatCard = ({ icon, label, value, color, detail }) => {
  return (
    <div 
      style={{
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `2px solid ${color}30`,
        borderRadius: '1.5rem',
        padding: '1.5rem',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = `0 8px 24px ${color}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ marginBottom: '0.75rem' }}>{icon}</div>
      <div style={{
        fontSize: '2.5rem',
        fontWeight: '900',
        color: color,
        marginBottom: '0.5rem',
        letterSpacing: '-1px'
      }}>
        {value}
      </div>
      <div style={{ 
        fontSize: '0.9rem', 
        color: 'white', 
        fontWeight: '700', 
        marginBottom: '0.25rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </div>
      {detail && (
        <div style={{ 
          fontSize: '0.75rem', 
          color: '#9CA3AF', 
          fontWeight: '500' 
        }}>
          {detail}
        </div>
      )}
    </div>
  );
};

export default StatCard;