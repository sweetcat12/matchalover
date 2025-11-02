const ActionCard = ({ icon, title, description, color, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `2px solid ${color}30`,
        borderRadius: '1.5rem',
        padding: '2rem',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        width: '100%'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
        e.currentTarget.style.boxShadow = `0 12px 32px ${color}40`;
        e.currentTarget.style.background = `linear-gradient(135deg, ${color}25 0%, ${color}10 100%)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`;
      }}
    >
      <div style={{ 
        color: color, 
        marginBottom: '1rem',
        animation: 'bounce 2s ease-in-out infinite'
      }}>
        {icon}
      </div>
      <h4 style={{ 
        color: 'white', 
        fontSize: '1.3rem', 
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
        margin: 0,
        fontWeight: '500'
      }}>
        {description}
      </p>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </button>
  );
};

export default ActionCard;