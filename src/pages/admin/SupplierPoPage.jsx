import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import Modal from '../../components/common/Modal';
import { Plus, ShoppingCart } from 'lucide-react';

const SupplierPoPage = () => {
  const { suppliers } = useBakery();
  const [poModalOpen, setPoModalOpen] = useState(false);
  const [poSuccessMsg, setPoSuccessMsg] = useState('');

  const [poForm, setPoForm] = useState({
    supplierName: 'Dairy Fresh Organics',
    item1: 'Fresh Cream (50 L)',
    item2: 'Butter (30 KG)',
    total: 28500
  });

  const handleCreatePo = (e) => {
    e.preventDefault();
    setPoSuccessMsg(`Purchase Order PO-${Math.floor(1000 + Math.random() * 9000)} created & dispatched to ${poForm.supplierName}!`);
    setTimeout(() => {
      setPoSuccessMsg('');
      setPoModalOpen(false);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Suppliers & Purchase Orders
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Manage ingredient vendors, flour mills, dairy farms, and create Purchase Orders (POs).
          </p>
        </div>

        <button
          onClick={() => setPoModalOpen(true)}
          style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          + CREATE PURCHASE ORDER
        </button>
      </div>

      {/* Suppliers Table */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#FAF6F0', borderBottom: '1px solid #F3E8DC', color: '#786C68' }}>
              <th style={{ padding: '14px 16px' }}>SUPPLIER NAME</th>
              <th style={{ padding: '14px 16px' }}>CONTACT PERSON</th>
              <th style={{ padding: '14px 16px' }}>RAW INGREDIENT CATEGORY</th>
              <th style={{ padding: '14px 16px' }}>PHONE</th>
              <th style={{ padding: '14px 16px' }}>EMAIL</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((sup) => (
              <tr key={sup.id} style={{ borderBottom: '1px solid #F3E8DC' }}>
                <td style={{ padding: '14px 16px', fontWeight: '700', color: '#2D1B18' }}>{sup.name}</td>
                <td style={{ padding: '14px 16px' }}>{sup.contactPerson}</td>
                <td style={{ padding: '14px 16px', fontWeight: '600', color: '#C85A32' }}>{sup.category}</td>
                <td style={{ padding: '14px 16px' }}>{sup.phone}</td>
                <td style={{ padding: '14px 16px', color: '#786C68' }}>{sup.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Purchase Order Modal */}
      <Modal isOpen={poModalOpen} onClose={() => setPoModalOpen(false)} title="Create New Purchase Order (PO)">
        {poSuccessMsg ? (
          <div style={{ color: '#2E7D32', fontWeight: '700', padding: '20px', textAlign: 'center' }}>
            {poSuccessMsg}
          </div>
        ) : (
          <form onSubmit={handleCreatePo} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>SELECT SUPPLIER</label>
              <select
                value={poForm.supplierName}
                onChange={(e) => setPoForm({ ...poForm, supplierName: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ backgroundColor: '#FAF6F0', padding: '12px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <strong>Order Items:</strong>
              <input type="text" value={poForm.item1} onChange={(e) => setPoForm({ ...poForm, item1: e.target.value })} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #D1C7BD' }} />
              <input type="text" value={poForm.item2} onChange={(e) => setPoForm({ ...poForm, item2: e.target.value })} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #D1C7BD' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>ESTIMATED TOTAL (₹)</label>
              <input
                type="number"
                value={poForm.total}
                onChange={(e) => setPoForm({ ...poForm, total: parseFloat(e.target.value) })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              />
            </div>

            <button type="submit" style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
              CREATE PO & SEND TO SUPPLIER
            </button>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default SupplierPoPage;
