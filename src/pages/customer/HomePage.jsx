import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import ProductCard from '../../components/customer/ProductCard';
import ProductDetailsModal from '../../components/customer/ProductDetailsModal';
import { Sparkles, ArrowRight, Clock, Star, Gift, ShieldCheck, Heart } from 'lucide-react';

const HomePage = () => {
  const { products, combos, selectedStore } = useBakery();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = useNavigate();

  const bestsellerProducts = products.filter((p) => p.badges?.includes('BESTSELLER'));
  const birthdayCakes = products.filter((p) => p.category === 'cakes');
  const freshBreads = products.filter((p) => p.category === 'breads' || p.category === 'croissants');
  const pastriesList = products.filter((p) => p.category === 'pastries');
  const cookiesList = products.filter((p) => p.category === 'cookies');

  return (
    <div>
      {/* Hero Banner Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2D1B18 0%, #1F1210 100%)',
          color: '#FAF6F0',
          padding: '60px 20px',
          borderRadius: '0 0 32px 32px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }} className="hero-grid">
          
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(230, 161, 92, 0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', color: '#E6A15C', fontWeight: '700', marginBottom: '16px' }}>
              <Sparkles size={16} /> ARTISANAL BAKERY AT {selectedStore.locality.toUpperCase()}
            </div>

            <h1 style={{ fontFamily: 'serif', fontSize: '3.2rem', lineHeight: '1.15', margin: '0 0 16px 0', fontWeight: '800' }}>
              FRESHLY BAKED. <br />
              <span style={{ color: '#E6A15C' }}>MADE WITH LOVE. ❤️</span>
            </h1>

            <p style={{ fontSize: '1.15rem', color: '#D1C7BD', marginBottom: '28px', fontWeight: '400' }}>
              Cakes • Pastries • Breads • Desserts • Custom Cakes
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/menu')}
                style={{
                  backgroundColor: '#C85A32',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '28px',
                  padding: '14px 28px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(200, 90, 50, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                ORDER NOW <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate('/custom-cake')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#FAF6F0',
                  border: '2px solid #E6A15C',
                  borderRadius: '28px',
                  padding: '14px 28px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🎂 CUSTOM CAKE
              </button>
            </div>
          </div>

          <div style={{ position: 'relative', textAlign: 'center' }}>
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
              alt="Chocolate Truffle Cake"
              style={{
                width: '100%',
                maxWidth: '440px',
                borderRadius: '24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                border: '4px solid rgba(255,255,255,0.1)'
              }}
            />
          </div>

        </div>
      </section>

      {/* Main Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Section 1: Birthday Cakes */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.8rem', color: '#2D1B18', margin: '0 0 4px 0' }}>
                🎂 Birthday Cakes
              </h2>
              <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>Freshly baked celebratory cakes with custom message writing.</p>
            </div>
            <Link to="/menu?category=cakes" style={{ color: '#C85A32', fontWeight: '700', textDecoration: 'none', fontSize: '0.92rem' }}>
              View All Cakes →
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {birthdayCakes.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Section 2: Best Sellers */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.8rem', color: '#2D1B18', margin: '0 0 4px 0' }}>
                ⭐ Best Sellers
              </h2>
              <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>Most loved bakery delights ordered by Pune foodies.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {bestsellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Special Offer Banner */}
        <section style={{ backgroundColor: '#FAF6F0', borderRadius: '24px', border: '1px solid #F3E8DC', padding: '32px', marginBottom: '48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ backgroundColor: '#C85A32', color: '#FFF', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '800' }}>SPECIAL OFFER</span>
            <h3 style={{ fontFamily: 'serif', fontSize: '1.6rem', color: '#2D1B18', margin: '8px 0 4px 0' }}>
              Grand Birthday Combo — Save ₹150!
            </h3>
            <p style={{ margin: 0, color: '#786C68', fontSize: '0.92rem' }}>
              Includes 500g Chocolate Truffle Cake + 4 Assorted Cupcakes + Birthday Greeting Card + Celebration Candles.
            </p>
          </div>
          <div>
            <button
              onClick={() => navigate('/menu?category=combos')}
              style={{ backgroundColor: '#2D1B18', color: '#FAF6F0', border: 'none', borderRadius: '20px', padding: '12px 24px', fontWeight: '700', cursor: 'pointer' }}
            >
              EXPLORE COMBOS — ₹999
            </button>
          </div>
        </section>

        {/* Section 3: Fresh From Oven Breads */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.8rem', color: '#2D1B18', margin: '0 0 4px 0' }}>
                🥖 Fresh From Oven
              </h2>
              <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>Artisanal sourdough, French croissants, and garlic loaves.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {freshBreads.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Section 4: Pastries & Cookies */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.8rem', color: '#2D1B18', margin: '0 0 4px 0' }}>
                🍰 Pastries & Cookies
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {[...pastriesList, ...cookiesList].map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

      </div>

      {/* Product Details Modal */}
      <ProductDetailsModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default HomePage;
