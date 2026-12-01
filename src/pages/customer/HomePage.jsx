import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import ProductCard from '../../components/customer/ProductCard';
import ProductDetailsModal from '../../components/customer/ProductDetailsModal';
import { Sparkles, ArrowRight, Clock, Star, Gift, ShieldCheck, Heart, Award } from 'lucide-react';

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
    <div style={{ backgroundColor: 'var(--color-cream-bg)' }}>
      {/* Hero Banner Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #241412 0%, #170C0A 100%)',
          color: '#FAF6F0',
          padding: '40px 20px',
          borderRadius: '0 0 24px 24px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(35, 20, 18, 0.15)'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '32px', alignItems: 'center' }} className="hero-grid">
          
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(201, 139, 62, 0.15)', border: '1px solid rgba(201, 139, 62, 0.3)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.74rem', color: '#E8B67B', fontWeight: '700', letterSpacing: '0.04em', marginBottom: '14px', textTransform: 'uppercase' }}>
              <Sparkles size={13} /> Artisanal Patisserie • {selectedStore.locality}
            </div>

            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', lineHeight: '1.18', margin: '0 0 12px 0', fontWeight: '800', letterSpacing: '-0.02em' }}>
              Freshly Baked Daily. <br />
              <span style={{ color: '#E59F54', fontStyle: 'italic' }}>Crafted with Passion.</span>
            </h1>

            <p style={{ fontSize: '0.92rem', color: '#D6C8BF', marginBottom: '22px', fontWeight: '400', maxWidth: '480px', lineHeight: '1.5' }}>
              Handcrafted celebration cakes, European pastries, flaky sourdough breads & customized 3D photo cakes delivered across Pune.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/menu')}
                style={{
                  backgroundColor: 'var(--color-terracotta)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 'var(--radius-pill)',
                  padding: '10px 22px',
                  fontSize: '0.86rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(184, 74, 36, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                ORDER ONLINE <ArrowRight size={15} />
              </button>

              <button
                onClick={() => navigate('/custom-cake')}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: '#FAF6F0',
                  border: '1px solid #D49B55',
                  borderRadius: 'var(--radius-pill)',
                  padding: '10px 20px',
                  fontSize: '0.86rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                ✨ BUILD CUSTOM CAKE
              </button>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginTop: '24px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
              <div>
                <strong style={{ fontSize: '1.05rem', color: '#FFFFFF', display: 'block', fontWeight: '800' }}>100%</strong>
                <span style={{ fontSize: '0.72rem', color: '#B5A59D' }}>Eggless Options</span>
              </div>
              <div style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.1)', paddingLeft: '16px' }}>
                <strong style={{ fontSize: '1.05rem', color: '#FFFFFF', display: 'block', fontWeight: '800' }}>45 Mins</strong>
                <span style={{ fontSize: '0.72rem', color: '#B5A59D' }}>Express Delivery</span>
              </div>
              <div style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.1)', paddingLeft: '16px' }}>
                <strong style={{ fontSize: '1.05rem', color: '#FFFFFF', display: 'block', fontWeight: '800' }}>⭐ 4.9</strong>
                <span style={{ fontSize: '0.72rem', color: '#B5A59D' }}>5,000+ Reviews</span>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative', textAlign: 'center' }}>
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
              alt="Chocolate Truffle Cake"
              style={{
                width: '100%',
                maxWidth: '380px',
                borderRadius: '18px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
                border: '3px solid rgba(255,255,255,0.12)'
              }}
            />
          </div>

        </div>
      </section>

      {/* Main Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px' }}>
        
        {/* Section 1: Birthday Cakes */}
        <section style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--color-espresso)', margin: '0 0 2px 0' }}>
                🎂 Celebratory Cakes
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.82rem' }}>Freshly baked cakes with personalized messages & custom toppers.</p>
            </div>
            <Link to="/menu?category=cakes" style={{ color: 'var(--color-terracotta)', fontWeight: '700', textDecoration: 'none', fontSize: '0.82rem' }}>
              View All Cakes →
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
            {birthdayCakes.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Section 2: Best Sellers */}
        <section style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--color-espresso)', margin: '0 0 2px 0' }}>
                ⭐ Bakery Bestsellers
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.82rem' }}>Most ordered artisan delicacies by our Pune regulars.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
            {bestsellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Special Offer Compact Banner */}
        <section style={{ backgroundColor: '#F6EFE6', borderRadius: '16px', border: '1px solid #E6D8C8', padding: '24px 28px', marginBottom: '36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ backgroundColor: 'var(--color-terracotta)', color: '#FFF', padding: '2.5px 8px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.04em' }}>SPECIAL OFFER</span>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-espresso)', margin: '6px 0 2px 0' }}>
              Grand Celebration Combo — Save ₹150 Today!
            </h3>
            <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.82rem' }}>
              Includes 500g Chocolate Truffle Cake + 4 Assorted Cupcakes + Birthday Greeting Card + Celebration Candles.
            </p>
          </div>
          <div>
            <button
              onClick={() => navigate('/menu?category=combos')}
              style={{ backgroundColor: 'var(--color-espresso)', color: '#FAF6F0', border: 'none', borderRadius: 'var(--radius-pill)', padding: '10px 20px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer' }}
            >
              EXPLORE COMBOS — ₹999
            </button>
          </div>
        </section>

        {/* Section 3: Fresh From Oven Breads */}
        <section style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--color-espresso)', margin: '0 0 2px 0' }}>
                🥖 Fresh From The Oven
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.82rem' }}>Artisanal French butter croissants, sourdough loaves & garlic baguettes.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
            {freshBreads.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        </section>

        {/* Section 4: Pastries & Cookies */}
        <section style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--color-espresso)', margin: '0 0 2px 0' }}>
                🍰 Pastries & Cookies
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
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
