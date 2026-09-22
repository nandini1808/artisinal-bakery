import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import { MapPin, Clock, AlertCircle } from 'lucide-react';

const CapacityManagementPage = () => {
  const { stores } = useBakery();

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
          Store Capacity & Slot Management
        </h1>
        <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
          Manage daily maximum custom cake production limits per store. Formula: Available Capacity = Max Capacity - Scheduled Orders.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {stores.map((store) => {
          const remaining = store.dailyCakeCapacity - store.scheduledOrdersCount;
          const isFull = remaining <= 0;

          return (
            <div
              key={store.id}
              style={{
                backgroundColor: '#FFFDF9',
                borderRadius: '16px',
                border: isFull ? '2px solid #C62828' : '1px solid #F3E8DC',
                padding: '24px',
                boxShadow: '0 4px 12px rgba(45, 27, 24, 0.05)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ margin: 0, fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>{store.name}</h3>
                <StatusBadge type={isFull ? 'FULLY BOOKED' : 'CONFIRMED'} text={isFull ? 'FULLY BOOKED' : 'SLOTS OPEN'} />
              </div>

              <div style={{ fontSize: '0.85rem', color: '#786C68', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} color="#C85A32" /> {store.address}
              </div>

              <div style={{ backgroundColor: '#FAF6F0', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#4A3E3B', marginBottom: '6px' }}>
                  <span>Daily Production Limit:</span>
                  <strong>{store.dailyCakeCapacity} Cakes</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#4A3E3B', marginBottom: '6px' }}>
                  <span>Scheduled Orders:</span>
                  <strong style={{ color: '#C85A32' }}>{store.scheduledOrdersCount} Cakes</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: '800', color: isFull ? '#C62828' : '#2E7D32', borderTop: '1px dashed #D1C7BD', paddingTop: '8px', marginTop: '6px' }}>
                  <span>Available Remaining:</span>
                  <span>{remaining} Slots</span>
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', color: '#786C68' }}>
                Operational Hours: {store.openingHours}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default CapacityManagementPage;
