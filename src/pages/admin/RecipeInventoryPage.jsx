import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { AlertCircle, Plus, Trash, Layers } from 'lucide-react';

const RecipeInventoryPage = () => {
  const { inventory, updateInventoryStock, logWastage, recipes } = useBakery();

  const [wastageModalOpen, setWastageModalOpen] = useState(false);
  const [wastageForm, setWastageForm] = useState({
    invId: inventory[0]?.id || '',
    quantity: 1,
    reason: 'Production Error'
  });

  const [editStockId, setEditStockId] = useState(null);
  const [newStockVal, setNewStockVal] = useState('');

  const lowStockItems = inventory.filter((i) => i.isLow || i.stock <= i.minStock);

  const handleWastageSubmit = (e) => {
    e.preventDefault();
    logWastage(wastageForm.invId, parseFloat(wastageForm.quantity), wastageForm.reason);
    setWastageModalOpen(false);
  };

  const handleSaveStock = (id) => {
    updateInventoryStock(id, parseFloat(newStockVal));
    setEditStockId(null);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Inventory & Recipe Management
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Track raw ingredient stock levels, low-stock warnings, recipes, and log daily wastage.
          </p>
        </div>

        <button
          onClick={() => setWastageModalOpen(true)}
          style={{ backgroundColor: '#C62828', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.88rem' }}
        >
          🗑️ LOG TODAY'S WASTAGE
        </button>
      </div>

      {/* Low Stock Warning Banner */}
      {lowStockItems.length > 0 && (
        <div style={{ backgroundColor: '#FFEBEE', borderRadius: '14px', border: '1px solid #FFCDD2', padding: '16px 20px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#C62828', fontWeight: '700', fontSize: '1rem', marginBottom: '6px' }}>
            <AlertCircle size={20} /> ⚠ LOW STOCK WARNING:
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {lowStockItems.map((item) => (
              <span key={item.id} style={{ backgroundColor: '#FFF', padding: '4px 10px', borderRadius: '8px', border: '1px solid #FFCDD2', fontSize: '0.85rem', color: '#C62828', fontWeight: '700' }}>
                {item.name}: {item.stock} {item.unit} (Min: {item.minStock} {item.unit})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Stock Table */}
      <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginBottom: '16px' }}>Raw Ingredient Stock Levels</h2>
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', overflow: 'hidden', marginBottom: '40px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#FAF6F0', borderBottom: '1px solid #F3E8DC', color: '#786C68' }}>
              <th style={{ padding: '14px 16px' }}>INGREDIENT</th>
              <th style={{ padding: '14px 16px' }}>CATEGORY</th>
              <th style={{ padding: '14px 16px' }}>CURRENT STOCK</th>
              <th style={{ padding: '14px 16px' }}>MIN THRESHOLD</th>
              <th style={{ padding: '14px 16px' }}>STATUS</th>
              <th style={{ padding: '14px 16px', textAlign: 'right' }}>UPDATE STOCK</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((inv) => (
              <tr key={inv.id} style={{ borderBottom: '1px solid #F3E8DC' }}>
                <td style={{ padding: '14px 16px', fontWeight: '700', color: '#2D1B18' }}>{inv.name}</td>
                <td style={{ padding: '14px 16px' }}>{inv.category}</td>
                <td style={{ padding: '14px 16px', fontWeight: '800', fontSize: '1rem', color: inv.isLow ? '#C62828' : '#2D1B18' }}>
                  {inv.stock} {inv.unit}
                </td>
                <td style={{ padding: '14px 16px', color: '#786C68' }}>{inv.minStock} {inv.unit}</td>
                <td style={{ padding: '14px 16px' }}>
                  {inv.isLow || inv.stock <= inv.minStock ? (
                    <StatusBadge type="URGENT" text="LOW STOCK" />
                  ) : (
                    <StatusBadge type="CONFIRMED" text="IN STOCK" />
                  )}
                </td>
                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  {editStockId === inv.id ? (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                      <input
                        type="number"
                        defaultValue={inv.stock}
                        onChange={(e) => setNewStockVal(e.target.value)}
                        style={{ width: '70px', padding: '4px', borderRadius: '4px', border: '1px solid #C85A32' }}
                      />
                      <button onClick={() => handleSaveStock(inv.id)} style={{ backgroundColor: '#2E7D32', color: '#FFF', border: 'none', borderRadius: '4px', padding: '4px 8px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>
                        SAVE
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setEditStockId(inv.id); setNewStockVal(inv.stock); }}
                      style={{ backgroundColor: '#F3E8DC', color: '#2D1B18', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
                    >
                      EDIT STOCK
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recipes Breakdown Section */}
      <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginBottom: '16px' }}>Standard Product Recipes</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
        {recipes.map((rc, idx) => (
          <div key={idx} style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '20px' }}>
            <h3 style={{ margin: '0 0 12px 0', fontFamily: 'serif', fontSize: '1.1rem', color: '#2D1B18' }}>{rc.productName}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: '#4A3E3B' }}>
              {rc.ingredients.map((ing, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px', borderBottom: '1px dashed #F3E8DC' }}>
                  <span>{ing.name}</span>
                  <strong>{ing.quantity}</strong>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Wastage Logger Modal */}
      <Modal isOpen={wastageModalOpen} onClose={() => setWastageModalOpen(false)} title="Log Today's Wastage">
        <form onSubmit={handleWastageSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>SELECT INGREDIENT / ITEM</label>
            <select
              value={wastageForm.invId}
              onChange={(e) => setWastageForm({ ...wastageForm, invId: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
            >
              {inventory.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (Current Stock: {i.stock} {i.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>WASTAGE QUANTITY</label>
            <input
              type="number"
              step="0.1"
              value={wastageForm.quantity}
              onChange={(e) => setWastageForm({ ...wastageForm, quantity: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>REASON FOR WASTAGE</label>
            <select
              value={wastageForm.reason}
              onChange={(e) => setWastageForm({ ...wastageForm, reason: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
            >
              <option value="Production Error">Production Error</option>
              <option value="Expired">Expired Ingredient</option>
              <option value="Damaged">Damaged in Transit / Handling</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" style={{ backgroundColor: '#C62828', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
            DEDUCT WASTAGE FROM INVENTORY
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default RecipeInventoryPage;
