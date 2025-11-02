import { useState, useMemo } from 'react';

const FeedbackTab = ({ feedback, onDeleteFeedback, onImageClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRating, setFilterRating] = useState('all');

  // Filter feedback based on search and rating
  const filteredFeedback = useMemo(() => {
    return feedback.filter(item => {
      // Search filter
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        (item.productId?.name || 'Unknown').toLowerCase().includes(searchLower) ||
        (item.customerName || '').toLowerCase().includes(searchLower) ||
        (item.customerEmail || '').toLowerCase().includes(searchLower) ||
        (item.userId?.name || '').toLowerCase().includes(searchLower) ||
        (item.userId?.email || '').toLowerCase().includes(searchLower) ||
        (item.comment || '').toLowerCase().includes(searchLower);

      // Rating filter
      const matchesRating = 
        filterRating === 'all' || 
        (filterRating === '5' && item.rating === 5) ||
        (filterRating === '4' && item.rating === 4) ||
        (filterRating === '3' && item.rating === 3) ||
        (filterRating === '1-2' && item.rating <= 2);

      return matchesSearch && matchesRating;
    });
  }, [feedback, searchTerm, filterRating]);

  return (
    <div>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
          Feedback ({filteredFeedback.length} / {feedback.length})
        </h1>
      </div>

      {/* Search and Filter Bar */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '1.5rem',
        flexWrap: 'wrap'
      }}>
        {/* Search Input */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <input
            type="text"
            placeholder="Search by product, customer, email, or comment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              fontSize: '0.95rem',
              border: '2px solid #E5E7EB',
              borderRadius: '0.5rem',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
          />
        </div>

        {/* Rating Filter */}
        <select
          value={filterRating}
          onChange={(e) => setFilterRating(e.target.value)}
          style={{
            padding: '0.75rem 1rem',
            fontSize: '0.95rem',
            border: '2px solid #E5E7EB',
            borderRadius: '0.5rem',
            backgroundColor: 'white',
            cursor: 'pointer',
            outline: 'none',
            minWidth: '150px'
          }}
        >
          <option value="all">All Ratings</option>
          <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
          <option value="4">⭐⭐⭐⭐ 4 Stars</option>
          <option value="3">⭐⭐⭐ 3 Stars</option>
          <option value="1-2">⭐⭐ 1-2 Stars</option>
        </select>

        {/* Clear Button */}
        {(searchTerm || filterRating !== 'all') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterRating('all');
            }}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#F3F4F6',
              color: '#6B7280',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.95rem'
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* No Results Message */}
      {filteredFeedback.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '1rem',
          color: '#6B7280'
        }}>
          <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No feedback found</p>
          <p style={{ fontSize: '0.95rem' }}>
            {searchTerm || filterRating !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'No feedback has been submitted yet'}
          </p>
        </div>
      )}

      {/* Feedback List */}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredFeedback.map(item => (
          <div 
            key={item._id} 
            style={{ 
              backgroundColor: 'white', 
              padding: '1.75rem', 
              borderRadius: '1rem', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transition: 'box-shadow 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>
                  {item.productId?.name || 'Unknown Product'}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>
                  {item.userId?.name || item.customerName} • {item.userId?.email || item.customerEmail}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{ 
                  padding: '0.5rem 1rem', 
                  backgroundColor: item.rating >= 4 ? '#ECFDF5' : item.rating === 3 ? '#FEF3C7' : '#FEE2E2', 
                  color: item.rating >= 4 ? '#059669' : item.rating === 3 ? '#D97706' : '#DC2626', 
                  borderRadius: '0.5rem', 
                  fontWeight: 'bold',
                  fontSize: '0.875rem',
                  whiteSpace: 'nowrap'
                }}>
                  {'⭐'.repeat(item.rating)} {item.rating}/5
                </span>
                <button 
                  onClick={() => onDeleteFeedback(item._id)} 
                  style={{ 
                    padding: '0.5rem 1rem', 
                    backgroundColor: '#FEE2E2', 
                    color: '#DC2626', 
                    border: 'none', 
                    borderRadius: '0.5rem', 
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#FCA5A5'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#FEE2E2'}
                >
                  Delete
                </button>
              </div>
            </div>
            <p style={{ 
              lineHeight: '1.6', 
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              {item.comment || 'No comment provided'}
            </p>
            {item.image && (
              <img 
                onClick={() => onImageClick(item.image)} 
                src={item.image} 
                alt="Review" 
                style={{ 
                  maxWidth: '200px', 
                  maxHeight: '200px', 
                  objectFit: 'cover', 
                  borderRadius: '0.5rem', 
                  cursor: 'pointer', 
                  border: '2px solid #E5E7EB', 
                  marginTop: '1rem',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            )}
            <p style={{ color: '#9CA3AF', fontSize: '0.75rem', marginTop: '0.5rem' }}>
              {new Date(item.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackTab;