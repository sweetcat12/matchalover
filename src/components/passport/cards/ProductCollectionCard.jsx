import { Star } from 'lucide-react';

const ProductCollectionCard = ({ product }) => {
  const productName = product.productName || product.productId?.name || 'Product';
  const rating = product.rating || 0;
  const comment = product.comment || '';
  
  // Try multiple date fields and format properly
  const getFormattedDate = () => {
    const dateValue = product.reviewedAt || product.createdAt || product.date;
    
    if (!dateValue) {
      return 'Recently';
    }
    
    try {
      const date = new Date(dateValue);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return 'Recently';
      }
      
      // Format as: Jan 15, 2024
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Recently';
    }
  };

  const formattedDate = getFormattedDate();

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 12px 32px rgba(255, 107, 53, 0.3)';
      e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.5)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }}>
      {/* Collection Badge */}
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)',
        color: '#78350F',
        padding: '0.4rem 0.8rem',
        borderRadius: '1rem',
        fontSize: '0.7rem',
        fontWeight: '700',
        boxShadow: '0 4px 12px rgba(252, 211, 77, 0.4)'
      }}>
        ✓ TRIED
      </div>

      {/* Coffee Icon */}
      <div style={{ 
        fontSize: '4rem', 
        marginBottom: '1rem',
        filter: 'drop-shadow(0 4px 8px rgba(255, 107, 53, 0.3))'
      }}>
        ☕
      </div>

      {/* Product Name */}
      <h4 style={{ 
        color: 'white', 
        fontSize: '1.1rem', 
        fontWeight: '700', 
        marginBottom: '0.75rem',
        lineHeight: '1.3'
      }}>
        {productName}
      </h4>

      {/* Rating Stars */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.25rem',
        marginBottom: '0.75rem'
      }}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            fill={i < rating ? '#FCD34D' : 'none'}
            color={i < rating ? '#FCD34D' : '#4B5563'}
            strokeWidth={2}
          />
        ))}
        <span style={{
          color: '#FCD34D',
          fontSize: '0.9rem',
          fontWeight: '700',
          marginLeft: '0.5rem'
        }}>
          {rating}.0
        </span>
      </div>

      {/* Comment Preview */}
      {comment && (
        <p style={{
          color: '#9CA3AF',
          fontSize: '0.85rem',
          fontStyle: 'italic',
          marginBottom: '0.75rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: '1.4'
        }}>
          "{comment}"
        </p>
      )}

      {/* Date */}
      <div style={{
        color: '#6B7280',
        fontSize: '0.75rem',
        fontWeight: '600',
        padding: '0.5rem',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '0.75rem'
      }}>
        📅 {formattedDate}
      </div>
    </div>
  );
};

export default ProductCollectionCard;