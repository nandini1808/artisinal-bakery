import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import { Clock, MapPin, ChefHat, CheckCircle2, Truck, Phone } from 'lucide-react';

const OrderTrackingPage = () => {
  const { id } = useParams();
  const { orders, selectedStore } = useBakery();

  const order = orders.find((o) => o.id === id) || orders[0];

  if (!order) return null;

  return (
    <div style={{ maxWidth: '800px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Production & Delivery Tracker
          </h1>
          <span style={{ fontSize: '0.9rem', color: '#786C68' }}>Order #{order.id} • {order.storeName}</span>
        </div>
        <StatusBadge type={order.status} text={order.status} />
      </div>

      {/* ETA Banner */}
      <div style={{ backgroundColor: '#2D1B18', color: '#FAF6F0', borderRadius: '16px', padding: '24px', marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#E6A15C', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700' }}>ESTIMATED TIME TO READY</span>
          <h2 style={{ fontFamily: 'serif', fontSize: '2.2rem', margin: '4px 0 0 0', color: '#FFF' }}>
            ETA: 20–30 Mins
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.88rem', color: '#D1C7BD' }}>
            Scheduled Slot: {order.deliveryDate} ({order.deliveryTimeSlot})
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 16px', borderRadius: '12px' }}>
          <ChefHat size={28} color="#E6A15C" />
          <div style={{ fontSize: '0.85rem' }}>
            <div>Bakery Crew Active</div>
            <strong style={{ color: '#E6A15C' }}>Stage: {order.status}</strong>
          </div>
        </div>
      </div>

      {/* Visual Timeline Steps */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '20px', border: '1px solid #F3E8DC', padding: '28px', marginBottom: '28px' }}>
        <h3 style={{ fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', margin: '0 0 20px 0' }}>
          Baking & Delivery Progress
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
          {order.stages.map((stg, idx) => {
            const isDone = stg.completed;
            const isCurrent = stg.current || order.status.toUpperCase() === stg.name.toUpperCase();

            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: isDone ? '#2E7D32' : isCurrent ? '#C85A32' : '#F3E8DC',
                    color: isDone || isCurrent ? '#FFFFFF' : '#786C68',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    flexShrink: 0,
                    boxShadow: isCurrent ? '0 0 0 4px rgba(200, 90, 50, 0.25)' : 'none'
                  }}
                >
                  {isDone ? <CheckCircle2 size={18} /> : idx + 1}
                </div>

                <div style={{ flex: 1, paddingTop: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.98rem', color: isDone || isCurrent ? '#2D1B18' : '#786C68' }}>
                      {stg.name}
                    </strong>
                    {stg.time && <span style={{ fontSize: '0.78rem', color: '#786C68' }}>{stg.time}</span>}
                  </div>
                  {isCurrent && (
                    <div style={{ fontSize: '0.82rem', color: '#C85A32', fontWeight: '600', marginTop: '2px' }}>
                      ● Currently in progress in the bakery kitchen...
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Items & Address Summary */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '20px', border: '1px solid #F3E8DC', padding: '24px' }}>
        <h3 style={{ fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', margin: '0 0 16px 0' }}>
          Order Items & Details
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {order.items.map((it, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', paddingBottom: '8px', borderBottom: '1px dashed #F3E8DC' }}>
              <div>
                <strong>{it.productName} × {it.quantity}</strong>
                {it.customization && (
                  <div style={{ fontSize: '0.78rem', color: '#786C68' }}>
                    {it.customization.size} • {it.customization.flavor} • Msg: "{it.customization.message}"
                  </div>
                )}
              </div>
              <strong style={{ color: '#C85A32' }}>₹{it.unitPrice * it.quantity}</strong>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FAF6F0', padding: '14px', borderRadius: '12px' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#786C68' }}>Need help with this order?</div>
            <strong style={{ fontSize: '0.9rem', color: '#2D1B18' }}>Contact {order.storeName}</strong>
          </div>
          <a
            href={`tel:${selectedStore.phone}`}
            style={{ backgroundColor: '#2D1B18', color: '#FFF', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Phone size={14} /> Call Store
          </a>
        </div>
      </div>

    </div>
  );
};

export default OrderTrackingPage;
