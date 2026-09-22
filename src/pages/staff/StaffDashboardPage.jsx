import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { ChefHat, Cake, Package, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

const StaffDashboardPage = () => {
  const { orders, selectedStore } = useBakery();
  const navigate = useNavigate();

  const urgentOrders = orders.filter((o) => o.status !== 'COMPLETED' && o.status !== 'DELIVERED');

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C85A32', fontWeight: '700', fontSize: '0.9rem' }}>
            <ChefHat size={20} /> STAFF BAKERY PRODUCTION PANEL
          </div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '4px 0 0 0', fontWeight: '800' }}>
            Today's Bakery Production
          </h1>
          <span style={{ fontSize: '0.88rem', color: '#786C68' }}>Outlet: {selectedStore.name}</span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => navigate('/staff/queue')}
            style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.88rem' }}
          >
            🎂 Cake Queue ({urgentOrders.length})
          </button>
          <button
            onClick={() => navigate('/staff/baking')}
            style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.88rem' }}
          >
            🥖 Baking Schedule
          </button>
        </div>
      </div>

      {/* Production Dashboard Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>TOTAL ORDERS</span>
          <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '4px' }}>85</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#C85A32', textTransform: 'uppercase', fontWeight: '700' }}>CAKES</span>
          <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#C85A32', fontFamily: 'serif', marginTop: '4px' }}>32</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>PASTRIES</span>
          <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '4px' }}>120</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>BREADS</span>
          <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '4px' }}>180</div>
        </div>

        <div style={{ backgroundColor: '#FFF8E1', borderRadius: '16px', border: '1px solid #FFE0B2', padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#F57F17', textTransform: 'uppercase', fontWeight: '700' }}>CUSTOM CAKES</span>
          <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#F57F17', fontFamily: 'serif', marginTop: '4px' }}>14</div>
        </div>
      </div>

      {/* Urgent Tasks Quick Queue */}
      <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginBottom: '16px' }}>Active Production Priority Queue</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {urgentOrders.map((ord) => (
          <div
            key={ord.id}
            style={{
              backgroundColor: '#FFFDF9',
              borderRadius: '14px',
              border: '1px solid #F3E8DC',
              padding: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <span style={{ backgroundColor: '#FFEBEE', color: '#C62828', fontSize: '0.72rem', fontWeight: '800', padding: '2px 8px', borderRadius: '10px' }}>
                  URGENT
                </span>
                <strong style={{ fontSize: '1.1rem', color: '#2D1B18' }}>#{ord.id}</strong>
                <span style={{ fontSize: '0.85rem', color: '#786C68' }}>Delivery Slot: {ord.deliveryTimeSlot}</span>
              </div>

              <div style={{ fontSize: '0.92rem', color: '#4A3E3B', fontWeight: '600' }}>
                {ord.items.map((i) => i.productName).join(', ')}
              </div>
              {ord.specialRequest && (
                <div style={{ fontSize: '0.82rem', color: '#C85A32', marginTop: '4px' }}>
                  Note: "{ord.specialRequest}"
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => navigate('/staff/queue')}
                style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}
              >
                UPDATE STAGE ({ord.status})
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default StaffDashboardPage;
