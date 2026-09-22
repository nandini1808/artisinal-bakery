import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { MapPin, Clock, Truck, CheckCircle2, AlertCircle } from 'lucide-react';

const StoreSelectorModal = ({ isOpen, onClose }) => {
  const { stores, selectedStore, changeStore } = useBakery();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Select Bakery Location" maxWidth="640px">
      <p style={{ marginTop: 0, color: '#786C68', fontSize: '0.9rem' }}>
        Select your nearest Sweet Crust Bakery outlet for live menu availability, custom cake slots, and delivery calculation.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
        {stores.map((store) => {
          const isSelected = selectedStore.id === store.id;
          const remainingCapacity = store.dailyCakeCapacity - store.scheduledOrdersCount;
          const isFullyBooked = remainingCapacity <= 0;

          return (
            <div
              key={store.id}
              style={{
                backgroundColor: isSelected ? '#FFFDF0' : '#FFFFFF',
                border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                borderRadius: '12px',
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                boxShadow: isSelected ? '0 4px 12px rgba(200, 90, 50, 0.15)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ flex: 1, minWidth: '240px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h4 style={{ margin: 0, color: '#2D1B18', fontSize: '1.05rem', fontWeight: '700' }}>
                    {store.name}
                  </h4>
                  <StatusBadge type={store.isOpen ? 'FRESH' : 'URGENT'} text={store.isOpen ? 'Open Now' : 'Closed'} />
                  {isSelected && <StatusBadge type="CONFIRMED" text="Selected" />}
                </div>

                <div style={{ fontSize: '0.85rem', color: '#786C68', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} color="#C85A32" />
                  <span>{store.address} ({store.distance})</span>
                </div>

                <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: '#4A3E3B' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} color="#E6A15C" /> {store.openingHours}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Truck size={13} color="#E6A15C" /> Delivery ₹{store.deliveryFee}
                  </span>
                </div>

                <div style={{ marginTop: '8px', fontSize: '0.78rem' }}>
                  {isFullyBooked ? (
                    <span style={{ color: '#C62828', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <AlertCircle size={13} /> Custom Cakes Fully Booked Today ({store.scheduledOrdersCount}/{store.dailyCakeCapacity})
                    </span>
                  ) : (
                    <span style={{ color: '#2E7D32', fontWeight: '600' }}>
                      ⚡ Cake Production Capacity: {remainingCapacity} slots remaining today ({store.scheduledOrdersCount}/{store.dailyCakeCapacity} booked)
                    </span>
                  )}
                </div>
              </div>

              <div>
                {isSelected ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#C85A32', fontWeight: '700', fontSize: '0.9rem' }}>
                    <CheckCircle2 size={20} /> Active Store
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      changeStore(store.id);
                      onClose();
                    }}
                    style={{
                      backgroundColor: '#2D1B18',
                      color: '#FAF6F0',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                  >
                    ORDER FROM THIS STORE
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};

export default StoreSelectorModal;
