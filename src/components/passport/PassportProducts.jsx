import ProductCollectionCard from './cards/ProductCollectionCard';
import EmptyState from './cards/EmptyState';

const PassportProducts = ({ myProducts }) => {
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
        ☕ MY COFFEE COLLECTION
      </h3>

      {myProducts && myProducts.length > 0 ? (
        <>
          {/* Stats Summary */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
            padding: '1.5rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '1rem',
            border: '2px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FF6B35', marginBottom: '0.25rem' }}>
                {myProducts.length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                Products Tried
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FCD34D', marginBottom: '0.25rem' }}>
                {myProducts.filter(p => p.rating === 5).length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                5-Star Reviews
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#10B981', marginBottom: '0.25rem' }}>
                {myProducts.length * 20}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
                Points Earned
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {myProducts.map((item, idx) => (
              <ProductCollectionCard key={idx} product={item} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          icon="☕"
          title="No Products Yet"
          description="Start reviewing products to build your coffee collection!"
          actionText="Explore Menu"
          onAction={() => window.location.href = '#menu'}
        />
      )}
    </div>
  );
};

export default PassportProducts;