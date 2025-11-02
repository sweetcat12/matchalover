import { useState, useMemo } from 'react';

const ProductsTab = ({ products, onAddProduct, onEditProduct, onDeleteProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Get unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category))];
    return cats.sort();
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Search filter
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower);

      // Category filter
      const matchesCategory = 
        filterCategory === 'all' || 
        product.category === filterCategory;

      return matchesSearch && matchesCategory;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchTerm, filterCategory, sortBy]);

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
          Products ({filteredProducts.length} / {products.length})
        </h1>
        <button 
          onClick={onAddProduct} 
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '0.5rem', 
            cursor: 'pointer', 
            fontWeight: '600',
            fontSize: '0.95rem',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          + Add Product
        </button>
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
            placeholder="Search by name, description, or category..."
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

        {/* Category Filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          style={{
            padding: '0.75rem 1rem',
            fontSize: '0.95rem',
            border: '2px solid #E5E7EB',
            borderRadius: '0.5rem',
            backgroundColor: 'white',
            cursor: 'pointer',
            outline: 'none',
            minWidth: '180px'
          }}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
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
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="category">Sort by Category</option>
        </select>

        {/* Clear Button */}
        {(searchTerm || filterCategory !== 'all' || sortBy !== 'name') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterCategory('all');
              setSortBy('name');
            }}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#F3F4F6',
              color: '#6B7280',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.95rem',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#E5E7EB'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#F3F4F6'}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* No Results Message */}
      {filteredProducts.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '1rem',
          color: '#6B7280'
        }}>
          <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No products found</p>
          <p style={{ fontSize: '0.95rem' }}>
            {searchTerm || filterCategory !== 'all'
              ? 'Try adjusting your search or filters' 
              : 'No products have been added yet'}
          </p>
        </div>
      )}

      {/* Products Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {filteredProducts.map(p => (
          <div 
            key={p._id} 
            style={{ 
              backgroundColor: 'white', 
              padding: '1.5rem', 
              borderRadius: '1rem', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transition: 'box-shadow 0.2s, transform 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <h3 style={{ 
              fontWeight: 'bold', 
              fontSize: '1.125rem', 
              marginBottom: '0.5rem',
              color: '#111827'
            }}>
              {p.name}
            </h3>
            <p style={{ 
              color: '#6B7280', 
              fontSize: '0.875rem', 
              marginBottom: '1rem',
              lineHeight: '1.5',
              minHeight: '2.625rem'
            }}>
              {p.description}
            </p>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '1rem' 
            }}>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                backgroundColor: '#F3F4F6', 
                borderRadius: '0.375rem', 
                fontSize: '0.75rem',
                fontWeight: '600',
                color: '#4B5563'
              }}>
                {p.category}
              </span>
              <span style={{ 
                fontWeight: 'bold', 
                color: '#667eea',
                fontSize: '1.125rem'
              }}>
                ₱{p.price}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => onEditProduct(p)} 
                style={{ 
                  flex: 1, 
                  padding: '0.5rem', 
                  backgroundColor: '#EFF6FF', 
                  color: '#3B82F6', 
                  border: 'none', 
                  borderRadius: '0.5rem', 
                  cursor: 'pointer', 
                  fontWeight: '600',
                  fontSize: '0.875rem',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#DBEAFE'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#EFF6FF'}
              >
                Edit
              </button>
              <button 
                onClick={() => onDeleteProduct(p._id)} 
                style={{ 
                  flex: 1, 
                  padding: '0.5rem', 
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
        ))}
      </div>
    </div>
  );
};

export default ProductsTab;