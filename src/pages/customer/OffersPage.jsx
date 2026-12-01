import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import { Tag, Gift, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const OffersPage = () => {
  const { coupons, combos } = useBakery();
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '32px auto', padding: '0 20px' }}>
      <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
        🏷️ TODAY'S SPECIAL OFFERS & COUPONS
      </h1>
      <p style={{ color: '#786C68', fontSize: '0.95rem', margin: '0 0 28px 0' }}>
        Apply active promo codes at checkout to unlock instant discounts.
      </p>

      {/* Coupons Section */}
      <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginBottom: '16px' }}>Active Promo Coupons</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', marginBottom: '40px' }}>
        {coupons.map((c) => (
          <div
            key={c.code}
            style={{
              backgroundColor: '#FFFDF9',
              borderRadius: '16px',
              border: '2px dashed #E6A15C',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#C85A32', letterSpacing: '1px' }}>{c.code}</span>
                <button
                  onClick={() => handleCopy(c.code)}
                  style={{
                    backgroundColor: '#F3E8DC',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '4px 10px',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: '#2D1B18'
                  }}
                >
                  {copiedCode === c.code ? <Check size={14} color="#2E7D32" /> : <Copy size={14} />}
                  {copiedCode === c.code ? 'COPIED' : 'COPY'}
                </button>
              </div>

              <p style={{ margin: '0 0 8px 0', fontWeight: '700', fontSize: '0.95rem', color: '#2D1B18' }}>{c.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#786C68' }}>Min Order: ₹{c.minOrderValue} • Max Discount: ₹{c.maxDiscount}</div>
            </div>

            <div style={{ marginTop: '16px', fontSize: '0.75rem', color: '#786C68', borderTop: '1px solid #F3E8DC', paddingTop: '8px' }}>
              Valid till: {c.expiryDate}
            </div>
          </div>
        ))}
      </div>

      {/* Special Combos Section */}
      <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginBottom: '16px' }}>Celebration Combos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {combos.map((cb) => (
          <div key={cb.id} style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px', display: 'flex', gap: '16px' }}>
            <img
              src={cb.image}
              alt={cb.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80';
              }}
              style={{ width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover' }}
            />
            <div>
              <h3 style={{ margin: '0 0 4px 0', fontFamily: 'serif', fontSize: '1.1rem', color: '#2D1B18' }}>{cb.name}</h3>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.82rem', color: '#786C68' }}>{cb.description}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#C85A32' }}>₹{cb.price}</span>
                <span style={{ fontSize: '0.9rem', color: '#786C68', textDecoration: 'line-through' }}>₹{cb.originalPrice}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersPage;
