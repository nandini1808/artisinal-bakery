import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import RatingStars from '../../components/common/RatingStars';
import Modal from '../../components/common/Modal';
import { RefreshCw, Star, Clock, ArrowRight } from 'lucide-react';

const OrderHistoryPage = () => {
  const { orders, addToCart, submitReview } = useBakery();
  const navigate = useNavigate();

  const [reviewOrder, setReviewOrder] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    taste: 5,
    freshness: 5,
    design: 5,
    packaging: 5,
    delivery: 5,
    comment: ''
  });
  const [reviewSubmittedMsg, setReviewSubmittedMsg] = useState('');

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      addToCart({
        productId: item.id || 'reorder-item',
        name: item.productName,
        price: item.unitPrice,
        quantity: item.quantity,
        isCustomCake: item.isCustomCake,
        customization: item.customization,
        selectedWeight: item.selectedWeight,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
      });
    });
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const overall = (
      (reviewForm.taste + reviewForm.freshness + reviewForm.design + reviewForm.packaging + reviewForm.delivery) /
      5
    ).toFixed(1);

    submitReview({
      customerName: reviewOrder.customerName,
      productName: reviewOrder.items[0]?.productName || 'Bakery Products',
      ratings: { ...reviewForm },
      overallRating: parseFloat(overall),
      comment: reviewForm.comment
    });

    setReviewSubmittedMsg('Thank you! Your rating and review have been submitted successfully.');
    setTimeout(() => {
      setReviewSubmittedMsg('');
      setReviewOrder(null);
    }, 1500);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '32px auto', padding: '0 20px' }}>
      
      <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
        MY ORDERS & HISTORY
      </h1>
      <p style={{ color: '#786C68', fontSize: '0.95rem', margin: '0 0 28px 0' }}>
        View order details, track live production status, submit feedback, or reorder your favorite items in one click.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              backgroundColor: '#FFFDF9',
              borderRadius: '16px',
              border: '1px solid #F3E8DC',
              padding: '24px',
              boxShadow: '0 4px 12px rgba(45, 27, 24, 0.05)'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3E8DC', paddingBottom: '14px', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#786C68', textTransform: 'uppercase' }}>ORDER ID</span>
                <h3 style={{ margin: '2px 0 0 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>#{order.id}</h3>
                <span style={{ fontSize: '0.8rem', color: '#786C68' }}>{order.storeName} • {order.deliveryDate}</span>
              </div>

              <div style={{ textAlign: 'right' }}>
                <StatusBadge type={order.status} text={order.status} />
                <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#C85A32', marginTop: '4px' }}>₹{order.totalAmount}</div>
              </div>
            </div>

            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {order.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#4A3E3B' }}>
                  <div>
                    <strong>{item.productName} × {item.quantity}</strong>
                    {item.customization && (
                      <div style={{ fontSize: '0.78rem', color: '#786C68' }}>
                        {item.customization.size} • {item.customization.flavor} • Msg: "{item.customization.message}"
                      </div>
                    )}
                  </div>
                  <strong>₹{item.unitPrice * item.quantity}</strong>
                </div>
              ))}
            </div>

            {/* Action Controls */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', borderTop: '1px dashed #F3E8DC', paddingTop: '16px' }}>
              <button
                onClick={() => navigate(`/track/${order.id}`)}
                style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}
              >
                TRACK ORDER
              </button>

              <button
                onClick={() => handleReorder(order)}
                style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <RefreshCw size={14} /> REORDER AGAIN
              </button>

              <button
                onClick={() => setReviewOrder(order)}
                style={{ backgroundColor: '#FFFDF9', color: '#2D1B18', border: '1px solid #D1C7BD', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Star size={14} color="#E6A15C" /> RATE & REVIEW
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Review Modal */}
      <Modal isOpen={!!reviewOrder} onClose={() => setReviewOrder(null)} title={`Rate Order #${reviewOrder?.id}`}>
        {reviewSubmittedMsg ? (
          <div style={{ color: '#2E7D32', fontWeight: '700', textTransform: 'center', padding: '20px' }}>
            {reviewSubmittedMsg}
          </div>
        ) : (
          <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
              How was your experience with {reviewOrder?.items[0]?.productName}?
            </p>

            {['taste', 'freshness', 'design', 'packaging', 'delivery'].map((crit) => (
              <div key={crit} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'capitalize' }}>{crit}:</span>
                <RatingStars
                  rating={reviewForm[crit]}
                  readOnly={false}
                  onSelect={(val) => setReviewForm({ ...reviewForm, [crit]: val })}
                />
              </div>
            ))}

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', marginBottom: '6px' }}>WRITTEN REVIEW:</label>
              <textarea
                rows={3}
                placeholder="Tell us about the taste, texture, and delivery..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              />
            </div>

            <button
              type="submit"
              style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}
            >
              SUBMIT REVIEW
            </button>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default OrderHistoryPage;
