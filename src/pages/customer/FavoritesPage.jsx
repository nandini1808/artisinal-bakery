import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import ProductCard from '../../components/customer/ProductCard';
import ProductDetailsModal from '../../components/customer/ProductDetailsModal';

const FavoritesPage = () => {
  const { products, favorites } = useBakery();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div style={{ maxWidth: '1200px', margin: '32px auto', padding: '0 20px' }}>
      <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
        ❤️ MY FAVORITES
      </h1>
      <p style={{ color: '#786C68', fontSize: '0.95rem', margin: '0 0 28px 0' }}>
        Quick access to your saved favorite bakery treats.
      </p>

      {favoriteProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🤍</div>
          <h3 style={{ margin: '0 0 8px 0', color: '#2D1B18', fontFamily: 'serif' }}>No Favorites Yet</h3>
          <p style={{ color: '#786C68', fontSize: '0.9rem' }}>Click the heart icon on any product to add it to your favorites list.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
          ))}
        </div>
      )}

      <ProductDetailsModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default FavoritesPage;
