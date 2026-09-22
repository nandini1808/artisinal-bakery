import React from 'react';
import { Sparkles, Check, Package, Gift, HeartHandshake } from 'lucide-react';

const SubscriptionPage = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ backgroundColor: '#FFF3E0', color: '#E65100', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '800', display: 'inline-block', marginBottom: '12px' }}>
          SWEET CRUST CLUB
        </span>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.6rem', color: '#2D1B18', margin: '0 0 12px 0', fontWeight: '800' }}>
          🥐 BAKERY MONTHLY SUBSCRIPTION
        </h1>
        <p style={{ color: '#786C68', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Fresh artisanal breads, pastries, and cookies delivered to your doorstep every week.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="subscription-grid">
        
        {/* Tier Card */}
        <div
          style={{
            backgroundColor: '#FFFDF9',
            borderRadius: '24px',
            border: '2px solid #C85A32',
            padding: '36px 28px',
            boxShadow: '0 12px 30px rgba(200, 90, 50, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.6rem', color: '#2D1B18', margin: 0 }}>Gourmet Box</h2>
              <span style={{ backgroundColor: '#E8F5E9', color: '#2E7D32', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '800' }}>
                POPULAR
              </span>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '2.8rem', fontWeight: '800', color: '#C85A32', fontFamily: 'serif' }}>₹999</span>
              <span style={{ fontSize: '1rem', color: '#786C68' }}> / MONTH</span>
            </div>

            <h4 style={{ margin: '0 0 12px 0', color: '#2D1B18', fontSize: '0.95rem' }}>Monthly Box Includes:</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem', color: '#4A3E3B', marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={18} color="#2E7D32" /> 4 Fresh French Pastries
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={18} color="#2E7D32" /> 4 Chunky Choco Chip Cookies
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={18} color="#2E7D32" /> 2 Artisanal Sourdough Breads
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={18} color="#2E7D32" /> Flat 10% OFF on all custom cake orders
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={18} color="#2E7D32" /> Free Delivery on all weekend orders
              </div>
            </div>
          </div>

          <button
            onClick={() => alert('Subscription registered successfully! Welcome to Sweet Crust Gourmet Club.')}
            style={{
              width: '100%',
              backgroundColor: '#C85A32',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '14px',
              fontWeight: '800',
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(200, 90, 50, 0.3)'
            }}
          >
            SUBSCRIBE FOR ₹999 / MONTH
          </button>
        </div>

        {/* Benefits Info Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#FAF6F0', padding: '20px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'serif', fontSize: '1.15rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Package color="#C85A32" size={20} /> Fresh Weekly Deliveries
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#786C68', lineHeight: '1.5' }}>
              Select your preferred delivery day every week. All breads are baked fresh 2 hours before dispatch.
            </p>
          </div>

          <div style={{ backgroundColor: '#FAF6F0', padding: '20px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'serif', fontSize: '1.15rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gift color="#E6A15C" size={20} /> Birthday Bonus Treat
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#786C68', lineHeight: '1.5' }}>
              Subscribers get a complimentary 500g birthday cake during their birthday month!
            </p>
          </div>

          <div style={{ backgroundColor: '#FAF6F0', padding: '20px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'serif', fontSize: '1.15rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HeartHandshake color="#2E7D32" size={20} /> Pause or Cancel Anytime
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#786C68', lineHeight: '1.5' }}>
              No long commitments. Pause your subscription whenever you travel or cancel in one click.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SubscriptionPage;
