import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import { CheckCircle2, Clock, MapPin, Truck, ArrowRight } from 'lucide-react';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const { orders } = useBakery();
  const navigate = useNavigate();

  const order = orders.find((o) => o.id === id) || orders[0];

  if (!order) return null;

  return (
    <div style={{ maxWidth: '720px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
      
      {/* Success Hero Header */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '24px', border: '2px solid #E8F5E9', padding: '40px 24px', boxShadow: '0 12px 30px rgba(46, 125, 50, 0.12)', marginBottom: '24px' }}>
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#E8F5E9', color: '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
          <CheckCircle2 size={44} />
        </div>

        <h1 style={{ fontFamily: 'serif', fontSize: '2.4rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
          ORDER CONFIRMED! 🎉
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#786C68', margin: '0 0 24px 0' }}>
          Thank you, {order.customerName}! Your bakery order has been received by our kitchen crew.
        </p>

        {/* Order Brief Box */}
        <div style={{ backgroundColor: '#FAF6F0', borderRadius: '16px', padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', textTransform: 'left' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>ORDER ID</span>
            <strong style={{ fontSize: '1.1rem', color: '#2D1B18' }}>{order.id}</strong>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>TRANSACTION</span>
            <strong style={{ fontSize: '0.9rem', color: '#2D1B18' }}>{order.transactionId}</strong>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>TOTAL PAID</span>
            <strong style={{ fontSize: '1.1rem', color: '#C85A32' }}>₹{order.totalAmount}</strong>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>STATUS</span>
            <StatusBadge type={order.status} text={order.status} />
          </div>
        </div>

        {/* Delivery / Pickup Slot Info */}
        <div style={{ marginTop: '20px', padding: '14px', backgroundColor: '#FFF5F2', borderRadius: '12px', border: '1px solid #FFE0B2', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.92rem', color: '#C85A32', fontWeight: '700' }}>
          <Clock size={18} />
          <span>Scheduled {order.orderType}: {order.deliveryDate} ({order.deliveryTimeSlot})</span>
        </div>

        {/* Actions */}
        <div style={{ marginTop: '32px', display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate(`/track/${order.id}`)}
            style={{
              backgroundColor: '#C85A32',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '24px',
              padding: '14px 32px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(200, 90, 50, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            TRACK PRODUCTION & DELIVERY <ArrowRight size={18} />
          </button>

          <Link
            to="/menu"
            style={{
              backgroundColor: '#F3E8DC',
              color: '#2D1B18',
              textDecoration: 'none',
              borderRadius: '24px',
              padding: '14px 28px',
              fontSize: '0.95rem',
              fontWeight: '700',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            Back to Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
