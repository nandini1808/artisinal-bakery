import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import RatingStars from '../../components/common/RatingStars';
import StatusBadge from '../../components/common/StatusBadge';
import { Star, MessageSquare, LifeBuoy } from 'lucide-react';

const ReviewsAdminPage = () => {
  const { reviews, supportTickets } = useBakery();

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
          Customer Reviews & Support Desk
        </h1>
        <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
          Moderate customer star ratings, taste/freshness/packaging feedback, and resolve customer support tickets.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }} className="admin-reviews-grid">
        
        {/* Customer Reviews Column */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.25rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star color="#E6A15C" size={20} /> Verified Customer Ratings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {reviews.map((rev) => (
              <div key={rev.id} style={{ backgroundColor: '#FAF6F0', borderRadius: '12px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong style={{ fontSize: '0.95rem', color: '#2D1B18' }}>{rev.customerName}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#786C68' }}>{rev.date}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <RatingStars rating={rev.overallRating} size={14} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#C85A32' }}>{rev.overallRating} / 5.0</span>
                  <span style={{ fontSize: '0.78rem', color: '#786C68' }}>({rev.productName})</span>
                </div>

                <p style={{ margin: 0, fontSize: '0.86rem', color: '#4A3E3B', fontStyle: 'italic', lineHeight: '1.4' }}>
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Support Tickets Column */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.25rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LifeBuoy color="#C85A32" size={20} /> Active Support Tickets
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {supportTickets.map((tck) => (
              <div key={tck.id} style={{ backgroundColor: '#FAF6F0', borderRadius: '12px', padding: '16px', borderLeft: '4px solid #C85A32' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong style={{ fontSize: '0.95rem', color: '#2D1B18' }}>Ticket #{tck.id}</strong>
                  <StatusBadge type={tck.status === 'OPEN' ? 'URGENT' : 'CONFIRMED'} text={tck.status} />
                </div>

                <div style={{ fontSize: '0.82rem', color: '#C85A32', fontWeight: '700', marginBottom: '4px' }}>
                  Category: {tck.category} • Order #{tck.orderId}
                </div>

                <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#2D1B18', marginBottom: '4px' }}>
                  {tck.subject}
                </div>

                <p style={{ margin: '0 0 10px 0', fontSize: '0.82rem', color: '#786C68' }}>
                  {tck.description}
                </p>

                <button
                  onClick={() => alert(`Ticket #${tck.id} marked as RESOLVED by admin.`)}
                  style={{ backgroundColor: '#2E7D32', color: '#FFF', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                >
                  RESOLVE TICKET
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default ReviewsAdminPage;
