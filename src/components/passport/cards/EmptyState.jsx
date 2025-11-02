const EmptyState = ({ icon, title, description, actionText, onAction }) => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '4rem 2rem',
      background: 'rgba(255, 255, 255, 0.03)',
      borderRadius: '2rem',
      border: '2px dashed rgba(255, 255, 255, 0.1)'
    }}>
      <div style={{ 
        fontSize: '6rem', 
        marginBottom: '1.5rem',
        filter: 'grayscale(50%)',
        opacity: 0.6
      }}>
        {icon}
      </div>
      
      <h3 style={{
        color: 'white',
        fontSize: '2rem',
        fontWeight: '800',
        marginBottom: '1rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {title}
      </h3>
      
      <p style={{
        color: '#9CA3AF',
        fontSize: '1.1rem',
        marginBottom: '2rem',
        maxWidth: '500px',
        margin: '0 auto 2rem',
        fontWeight: '500'
      }}>
        {description}
      </p>
      
      {actionText && onAction && (
        <button
          onClick={onAction}
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #F43F5E 100%)',
            color: 'white',
            padding: '1rem 2.5rem',
            border: 'none',
            borderRadius: '2rem',
            fontSize: '1.1rem',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(255, 107, 53, 0.4)',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(255, 107, 53, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 107, 53, 0.4)';
          }}
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;