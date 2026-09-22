import React, { useState } from 'react';
import { ChefHat, Clock, Play, CheckCircle2 } from 'lucide-react';
import Modal from '../../components/common/Modal';

const BakingSchedulePage = () => {
  const [bakingBatches, setBakingBatches] = useState([
    { id: 'b-1', time: '08:00 AM', title: 'Bread Batch #1', product: 'Artisanal Garlic Bread Loaves', quantity: 40, status: 'COMPLETED' },
    { id: 'b-2', time: '09:00 AM', title: 'Croissant Batch #1', product: 'French Butter Croissants', quantity: 60, status: 'COMPLETED' },
    { id: 'b-3', time: '10:00 AM', title: 'Cake Batch #1', product: 'Belgian Chocolate Sponges', quantity: 25, status: 'IN_PROGRESS' },
    { id: 'b-4', time: '12:00 PM', title: 'Cake Batch #2', product: 'Red Velvet Sponge Layers', quantity: 20, status: 'SCHEDULED' }
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [newBatch, setNewBatch] = useState({
    product: 'Milk Bread Loaf',
    quantity: 50
  });

  const handleStartBatch = (batchId) => {
    setBakingBatches((prev) =>
      prev.map((b) => (b.id === batchId ? { ...b, status: 'IN_PROGRESS' } : b))
    );
  };

  const handleCompleteBatch = (batchId) => {
    setBakingBatches((prev) =>
      prev.map((b) => (b.id === batchId ? { ...b, status: 'COMPLETED' } : b))
    );
  };

  const handleAddBatch = (e) => {
    e.preventDefault();
    setBakingBatches([
      ...bakingBatches,
      {
        id: `b-${Date.now()}`,
        time: '02:00 PM',
        title: `Bread Batch #${bakingBatches.length + 1}`,
        product: newBatch.product,
        quantity: newBatch.quantity,
        status: 'SCHEDULED'
      }
    ]);
    setModalOpen(false);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            🥖 Baking Schedule & Batches
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Daily oven timetable for fresh breads, sponges, and puff pastries.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.88rem' }}
        >
          + CREATE NEW BATCH
        </button>
      </div>

      {/* Schedule Timetable Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {bakingBatches.map((batch) => (
          <div
            key={batch.id}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: '#FAF6F0', borderRadius: '10px', padding: '10px 14px', textAlign: 'center', border: '1px solid #F3E8DC' }}>
                <Clock size={16} color="#C85A32" style={{ marginBottom: '2px' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#2D1B18' }}>{batch.time}</div>
              </div>

              <div>
                <h3 style={{ margin: '0 0 4px 0', fontFamily: 'serif', fontSize: '1.1rem', color: '#2D1B18' }}>{batch.title}</h3>
                <span style={{ fontSize: '0.88rem', color: '#786C68' }}>Product: {batch.product} (Target: {batch.quantity} Pcs)</span>
              </div>
            </div>

            <div>
              {batch.status === 'COMPLETED' && (
                <span style={{ color: '#2E7D32', fontWeight: '700', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={18} /> BAKED & READY
                </span>
              )}

              {batch.status === 'IN_PROGRESS' && (
                <button
                  onClick={() => handleCompleteBatch(batch.id)}
                  style={{ backgroundColor: '#2E7D32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer' }}
                >
                  MARK BAKED & COMPLETED
                </button>
              )}

              {batch.status === 'SCHEDULED' && (
                <button
                  onClick={() => handleStartBatch(batch.id)}
                  style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Play size={14} /> START BATCH
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Batch Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Start New Baking Batch">
        <form onSubmit={handleAddBatch} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>PRODUCT NAME</label>
            <input
              type="text"
              value={newBatch.product}
              onChange={(e) => setNewBatch({ ...newBatch, product: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>BATCH QUANTITY (PCS)</label>
            <input
              type="number"
              value={newBatch.quantity}
              onChange={(e) => setNewBatch({ ...newBatch, quantity: parseInt(e.target.value) })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              required
            />
          </div>

          <div style={{ backgroundColor: '#FFF8E1', padding: '12px', borderRadius: '8px', fontSize: '0.8rem', color: '#E65100' }}>
            📋 <strong>Recipe Auto-Check:</strong> Flour (15 KG), Milk (10 L), Yeast (500g), Sugar (2 KG) available in inventory.
          </div>

          <button type="submit" style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
            START BATCH & DEDUCT INVENTORY
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default BakingSchedulePage;
