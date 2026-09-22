import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { CATEGORIES } from '../../data/sampleData';
import ProductCard from '../../components/customer/ProductCard';
import ProductDetailsModal from '../../components/customer/ProductDetailsModal';
import { Search, Filter, Sparkles } from 'lucide-react';

const MenuPage = () => {
  const { products, combos } = useBakery();
  const location = useLocation();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Check URL query parameters for category
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam) {
      setActiveCategory(catParam);
    }
  }, [location]);

  // Combine products & combos
  const allCatalog = [...products, ...combos];

  // Filter products
  const filteredProducts = allCatalog.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEggless = !egglessOnly || item.isEggless;

    return matchesCategory && matchesSearch && matchesEggless;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px' }}>
      
      {/* Page Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
          🥐 Bakery Menu
        </h1>
        <p style={{ color: '#786C68', fontSize: '0.95rem', margin: 0 }}>
          Explore our complete range of freshly baked cakes, pastries, savories, and artisanal breads.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
          <Search size={18} color="#786C68" style={{ position: 'absolute', left: '14px', top: '12px' }} />
          <input
            type="text"
            placeholder="Search cakes, pastries, breads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: '24px',
              border: '1px solid #D1C7BD',
              fontSize: '0.92rem',
              backgroundColor: '#FFFDF9',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Eggless Filter Toggle */}
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: egglessOnly ? '#E8F5E9' : '#FFFDF9',
            border: egglessOnly ? '2px solid #2E7D32' : '1px solid #D1C7BD',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '0.88rem',
            fontWeight: '700',
            color: egglessOnly ? '#2E7D32' : '#2D1B18'
          }}
        >
          <input
            type="checkbox"
            checked={egglessOnly}
            onChange={(e) => setEgglessOnly(e.target.checked)}
            style={{ accentColor: '#2E7D32' }}
          />
          <span>🌱 100% Eggless Only</span>
        </label>
      </div>

      {/* 15 Category Scrollable Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '32px'
        }}
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                flex: '0 0 auto',
                padding: '8px 16px',
                borderRadius: '20px',
                border: isActive ? '2px solid #C85A32' : '1px solid #F3E8DC',
                backgroundColor: isActive ? '#C85A32' : '#FFFDF9',
                color: isActive ? '#FFFFFF' : '#2D1B18',
                fontWeight: '700',
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div style={{ marginBottom: '20px', color: '#786C68', fontSize: '0.9rem', fontWeight: '600' }}>
        Showing {filteredProducts.length} items
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
          <h3 style={{ margin: '0 0 8px 0', color: '#2D1B18', fontFamily: 'serif' }}>No Products Found</h3>
          <p style={{ color: '#786C68', fontSize: '0.9rem' }}>Try adjusting your search query or category filters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
          ))}
        </div>
      )}

      {/* Product Details Modal */}
      <ProductDetailsModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default MenuPage;
