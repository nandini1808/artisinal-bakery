import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { X, Trash2, Plus, Minus, Tag, Gift, ShoppingBag, ArrowRight } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    getSubtotal,
    getDiscount,
    getTax,
    getTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    userProfile,
    redeemedPoints,
    toggleRedeemPoints
  } = useBakery();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);

  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCouponCode(couponInput);
    setCouponMsg(res);
    if (res.success) setCouponInput('');
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const tax = getTax();
  const total = getTotal('DELIVERY');

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(28, 25, 23, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#FFFDF9',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-8px 0 24px rgba(0, 0, 0, 0.25)',
          animation: 'slideInRight 0.25s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cart Header */}
        <div
          style={{
            padding: '18px 24px',
            backgroundColor: '#2D1B18',
            color: '#FAF6F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag color="#E6A15C" size={20} />
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'serif' }}>YOUR CART</h3>
            <span style={{ backgroundColor: '#C85A32', color: '#FFF', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>
              {cart.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#FAF6F0', cursor: 'pointer' }}>
            <X size={22} />
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#786C68' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🧁</div>
              <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#2D1B18' }}>Your Cart is Empty</h4>
              <p style={{ fontSize: '0.88rem' }}>Explore our fresh cakes and pastries to add sweet items to your bag.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    padding: '12px',
                    border: '1px solid #F3E8DC',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80';
                    }}
                    style={{ width: '70px', height: '70px', borderRadius: '8px', objectFit: 'cover' }}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ margin: '0 0 4px 0', fontSize: '0.95rem', color: '#2D1B18', fontFamily: 'serif' }}>{item.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{ background: 'none', border: 'none', color: '#C62828', cursor: 'pointer', padding: '2px' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {item.selectedWeight && (
                      <div style={{ fontSize: '0.78rem', color: '#786C68', fontWeight: '600' }}>Weight: {item.selectedWeight}</div>
                    )}

                    {item.isCustomCake && item.customization && (
                      <div style={{ fontSize: '0.75rem', color: '#C85A32', marginTop: '2px', lineHeight: '1.3' }}>
                        {item.customization.size} • {item.customization.flavor} • {item.customization.eggType}
                        {item.customization.message && <div>Msg: "{item.customization.message}"</div>}
                      </div>
                    )}

                    {item.options && item.options.length > 0 && (
                      <div style={{ fontSize: '0.75rem', color: '#786C68' }}>{item.options.join(', ')}</div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                      <span style={{ fontSize: '1rem', fontWeight: '800', color: '#2D1B18' }}>₹{item.price * item.quantity}</span>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#F3E8DC', padding: '2px 6px', borderRadius: '14px' }}>
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Minus size={14} color="#2D1B18" />
                        </button>
                        <span style={{ fontWeight: '700', fontSize: '0.85rem', minWidth: '16px', textAlign: 'center' }}>{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Plus size={14} color="#2D1B18" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Coupon & Rewards Section */}
          {cart.length > 0 && (
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Promo Coupon */}
              <div style={{ backgroundColor: '#FAF6F0', padding: '12px 14px', borderRadius: '12px', border: '1px solid #F3E8DC' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Tag size={16} color="#C85A32" /> Promo Coupon
                </div>

                {appliedCoupon ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#E8F5E9', padding: '8px 12px', borderRadius: '8px', border: '1px solid #C8E6C9' }}>
                    <span style={{ fontWeight: '700', color: '#2E7D32', fontSize: '0.85rem' }}>
                      {appliedCoupon.code} Applied (Save ₹{discount})
                    </span>
                    <button onClick={removeCoupon} style={{ background: 'none', border: 'none', color: '#C62828', cursor: 'pointer', fontWeight: '700', fontSize: '0.8rem' }}>
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      placeholder="e.g. CAKE100"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #D1C7BD', fontSize: '0.85rem', textTransform: 'uppercase' }}
                    />
                    <button type="submit" style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '6px', padding: '8px 14px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer' }}>
                      APPLY
                    </button>
                  </form>
                )}

                {couponMsg && (
                  <div style={{ marginTop: '6px', fontSize: '0.78rem', color: couponMsg.success ? '#2E7D32' : '#C62828' }}>
                    {couponMsg.message}
                  </div>
                )}
              </div>

              {/* Rewards Points Redemption */}
              <div style={{ backgroundColor: '#FFF8E1', padding: '12px 14px', borderRadius: '12px', border: '1px solid #FFE0B2' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#F57F17', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Gift size={16} /> Bakery Rewards ({userProfile.rewardPoints} Pts)
                  </div>
                  <button
                    onClick={() => toggleRedeemPoints(500)}
                    style={{
                      backgroundColor: redeemedPoints > 0 ? '#F57F17' : '#FFFFFF',
                      color: redeemedPoints > 0 ? '#FFFFFF' : '#F57F17',
                      border: '1px solid #F57F17',
                      borderRadius: '12px',
                      padding: '4px 10px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {redeemedPoints > 0 ? '500 Pts Redeemed' : 'Use 500 Pts = ₹50 OFF'}
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Footer Summary & Checkout Button */}
        {cart.length > 0 && (
          <div style={{ padding: '20px', backgroundColor: '#FAF6F0', borderTop: '1px solid #F3E8DC' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.88rem', color: '#4A3E3B', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2E7D32', fontWeight: '600' }}>
                  <span>Discount</span>
                  <span>- ₹{discount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Taxes (5% GST)</span>
                <span>₹{tax}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: '800', color: '#2D1B18', paddingTop: '8px', borderTop: '1px dashed #D1C7BD' }}>
                <span>TOTAL</span>
                <span style={{ color: '#C85A32' }}>₹{total}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              style={{
                width: '100%',
                backgroundColor: '#C85A32',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '14px',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(200, 90, 50, 0.35)'
              }}
            >
              PROCEED TO CHECKOUT <ArrowRight size={18} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartDrawer;
