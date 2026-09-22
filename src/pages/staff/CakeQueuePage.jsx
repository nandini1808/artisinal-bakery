import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { ChefHat, Check, X, ShieldCheck, Package, Clock, Filter, AlertTriangle } from 'lucide-react';

const CakeQueuePage = () => {
  const { orders, updateOrderStatus, updateQualityCheck } = useBakery();

  const [filterPriority, setFilterPriority] = useState('ALL');
  const [qcModalOrder, setQcModalOrder] = useState(null);
  const [packModalOrder, setPackModalOrder] = useState(null);

  // Quality check form
  const [qcForm, setQcForm] = useState({
    sizeMatch: true,
    decorationMatch: true,
    messageMatch: true,
    packagingCheck: true,
    photoCheck: true,
    rejectedReason: ''
  });

  // Packaging checklist form
  const [packForm, setPackForm] = useState({
    cakeBox: true,
    candle: true,
    knife: true,
    card: true,
    carryBag: true
  });

  const [readyToast, setReadyToast] = useState('');

  const productionStagesList = [
    'CONFIRMED',
    'PREPARING',
    'BAKING',
    'COOLING',
    'FROSTING',
    'DECORATING',
    'QUALITY CHECK',
    'PACKED',
    'READY'
  ];

  const handleStageChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (newStatus === 'READY') {
      setReadyToast(`YOUR CAKE IS READY! 🎂 Notification triggered for Order #${orderId}`);
      setTimeout(() => setReadyToast(''), 3000);
    }
  };

  const handleQcSubmit = (isApproved) => {
    updateQualityCheck(qcModalOrder.id, {
      ...qcForm,
      status: isApproved ? 'APPROVED' : 'REJECTED'
    });
    if (isApproved) {
      updateOrderStatus(qcModalOrder.id, 'QUALITY CHECK');
    }
    setQcModalOrder(null);
  };

  const handlePackSubmit = () => {
    updateOrderStatus(packModalOrder.id, 'PACKED');
    setPackModalOrder(null);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            🎂 Cake Production Queue
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Manage active custom cake preparation stages and quality checklists.
          </p>
        </div>

        {/* Filter Priority Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={16} color="#786C68" />
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #D1C7BD', fontSize: '0.85rem' }}
          >
            <option value="ALL">All Delivery Slots</option>
            <option value="URGENT">Urgent Slots Only</option>
          </select>
        </div>
      </div>

      {readyToast && (
        <div style={{ backgroundColor: '#E8F5E9', color: '#1B5E20', padding: '14px 20px', borderRadius: '12px', marginBottom: '20px', border: '1px solid #A5D6A7', fontWeight: '700', fontSize: '0.92rem' }}>
          {readyToast}
        </div>
      )}

      {/* Orders Queue List */}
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
            {/* Queue Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <StatusBadge type="URGENT" text="URGENT" />
                  <h3 style={{ margin: 0, fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
                    Order #{order.id}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: '#786C68', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={14} /> Pickup/Delivery: {order.deliveryTimeSlot}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#786C68', marginTop: '4px' }}>
                  Customer: <strong>{order.customerName}</strong> ({order.customerPhone})
                </div>
              </div>

              {/* Stage Selector */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#786C68', marginBottom: '4px' }}>
                  UPDATE PRODUCTION STAGE:
                </label>
                <select
                  value={order.status}
                  onChange={(e) => handleStageChange(order.id, e.target.value)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '2px solid #C85A32',
                    backgroundColor: '#FFF5F2',
                    color: '#C85A32',
                    fontWeight: '800',
                    fontSize: '0.88rem',
                    cursor: 'pointer'
                  }}
                >
                  {productionStagesList.map((stg) => (
                    <option key={stg} value={stg}>
                      {stg}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Cake Specs Box */}
            {order.items.map((it, idx) => (
              <div key={idx} style={{ backgroundColor: '#FAF6F0', borderRadius: '12px', padding: '16px', marginBottom: '14px' }}>
                <div style={{ fontWeight: '700', fontSize: '1rem', color: '#2D1B18', marginBottom: '4px' }}>
                  {it.productName} ({it.selectedWeight || '1 KG'})
                </div>

                {it.customization && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px', fontSize: '0.82rem', color: '#4A3E3B', marginTop: '8px' }}>
                    <div>Size: <strong>{it.customization.size}</strong></div>
                    <div>Flavor: <strong>{it.customization.flavor}</strong></div>
                    <div>Shape: <strong>{it.customization.shape}</strong></div>
                    <div>Frosting: <strong>{it.customization.frosting}</strong></div>
                    <div>Decoration: <strong>{it.customization.decoration}</strong></div>
                    <div>Egg Type: <strong>{it.customization.eggType}</strong></div>
                    {it.customization.message && (
                      <div style={{ gridColumn: '1 / -1', color: '#C85A32', fontWeight: '700' }}>
                        Cake Message Text: "{it.customization.message}"
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Quality & Packaging Actions */}
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px dashed #F3E8DC', paddingTop: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setQcModalOrder(order)}
                style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <ShieldCheck size={16} color="#E6A15C" /> QUALITY CHECK INSPECTION
              </button>

              <button
                onClick={() => setPackModalOrder(order)}
                style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Package size={16} /> PACKAGING CHECKLIST
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Quality Check Modal */}
      <Modal isOpen={!!qcModalOrder} onClose={() => setQcModalOrder(null)} title={`Quality Inspection — Order #${qcModalOrder?.id}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#786C68' }}>
            Verify that the custom cake specs match the customer requirement before dispatch.
          </p>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={qcForm.sizeMatch} onChange={(e) => setQcForm({ ...qcForm, sizeMatch: e.target.checked })} style={{ accentColor: '#2E7D32' }} />
            <span>Cake Size & Weight Correct ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={qcForm.decorationMatch} onChange={(e) => setQcForm({ ...qcForm, decorationMatch: e.target.checked })} style={{ accentColor: '#2E7D32' }} />
            <span>Decoration & Frosting Finished Properly ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={qcForm.messageMatch} onChange={(e) => setQcForm({ ...qcForm, messageMatch: e.target.checked })} style={{ accentColor: '#2E7D32' }} />
            <span>Spelling of Cake Message Verified ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={qcForm.photoCheck} onChange={(e) => setQcForm({ ...qcForm, photoCheck: e.target.checked })} style={{ accentColor: '#2E7D32' }} />
            <span>Edible Photo Print Quality Checked ✓</span>
          </label>

          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button
              onClick={() => handleQcSubmit(true)}
              style={{ flex: 1, backgroundColor: '#2E7D32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}
            >
              APPROVE & PASS QC
            </button>
            <button
              onClick={() => handleQcSubmit(false)}
              style={{ backgroundColor: '#C62828', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px 20px', fontWeight: '700', cursor: 'pointer' }}
            >
              REJECT
            </button>
          </div>
        </div>
      </Modal>

      {/* Packaging Checklist Modal */}
      <Modal isOpen={!!packModalOrder} onClose={() => setPackModalOrder(null)} title={`Packaging Checklist — Order #${packModalOrder?.id}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={packForm.cakeBox} onChange={(e) => setPackForm({ ...packForm, cakeBox: e.target.checked })} style={{ accentColor: '#C85A32' }} />
            <span>Heavy Premium Cake Box ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={packForm.candle} onChange={(e) => setPackForm({ ...packForm, candle: e.target.checked })} style={{ accentColor: '#C85A32' }} />
            <span>Birthday Candles Set ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={packForm.knife} onChange={(e) => setPackForm({ ...packForm, knife: e.target.checked })} style={{ accentColor: '#C85A32' }} />
            <span>Cake Cutting Knife ✓</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={packForm.card} onChange={(e) => setPackForm({ ...packForm, card: e.target.checked })} style={{ accentColor: '#C85A32' }} />
            <span>Greeting Card Included ✓</span>
          </label>

          <button
            onClick={handlePackSubmit}
            style={{ marginTop: '16px', backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}
          >
            COMPLETE PACKAGING & MARK PACKED
          </button>
        </div>
      </Modal>

    </div>
  );
};

export default CakeQueuePage;
