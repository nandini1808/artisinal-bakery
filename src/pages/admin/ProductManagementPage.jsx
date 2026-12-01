import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { Plus, Edit3, Trash2, Power } from 'lucide-react';

const ProductManagementPage = () => {
  const { products, addProduct, updateProduct, toggleProductStatus } = useBakery();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'cakes',
    price: '',
    description: '',
    image: '',
    isEggless: true,
    isVeg: true,
    badges: 'BESTSELLER, FRESH'
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'cakes',
      price: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      isEggless: true,
      isVeg: true,
      badges: 'NEW, FRESH'
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      description: prod.description,
      image: prod.image,
      isEggless: prod.isEggless,
      isVeg: prod.isVeg,
      badges: prod.badges ? prod.badges.join(', ') : ''
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const badgesArray = formData.badges
      ? formData.badges.split(',').map((b) => b.trim().toUpperCase())
      : [];

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...formData,
        price: parseFloat(formData.price),
        badges: badgesArray
      });
    } else {
      addProduct({
        ...formData,
        price: parseFloat(formData.price),
        badges: badgesArray
      });
    }
    setModalOpen(false);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Product Catalog Management
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Add, edit, enable/disable bakery products, prices, and eggless badges.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 20px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Plus size={18} /> ADD NEW PRODUCT
        </button>
      </div>

      {/* Products Master Table */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#FAF6F0', borderBottom: '1px solid #F3E8DC', color: '#786C68' }}>
              <th style={{ padding: '14px 16px' }}>PRODUCT</th>
              <th style={{ padding: '14px 16px' }}>CATEGORY</th>
              <th style={{ padding: '14px 16px' }}>PRICE</th>
              <th style={{ padding: '14px 16px' }}>DIET BADGES</th>
              <th style={{ padding: '14px 16px' }}>STATUS</th>
              <th style={{ padding: '14px 16px', textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id} style={{ borderBottom: '1px solid #F3E8DC' }}>
                <td style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={prod.image}
                    alt={prod.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80';
                    }}
                    style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div>
                    <strong style={{ color: '#2D1B18', display: 'block' }}>{prod.name}</strong>
                    <span style={{ fontSize: '0.78rem', color: '#786C68' }}>ID: {prod.id}</span>
                  </div>
                </td>

                <td style={{ padding: '14px 16px', textTransform: 'capitalize', fontWeight: '600' }}>{prod.category}</td>

                <td style={{ padding: '14px 16px', fontWeight: '800', color: '#C85A32' }}>₹{prod.price}</td>

                <td style={{ padding: '14px 16px' }}>
                  {prod.isEggless ? <StatusBadge type="EGGLESS" text="EGGLESS" /> : <StatusBadge type="NEW" text="WITH EGG" />}
                </td>

                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge type={prod.status === 'ACTIVE' ? 'CONFIRMED' : 'URGENT'} text={prod.status} />
                </td>

                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button
                      onClick={() => handleOpenEdit(prod)}
                      style={{ background: 'none', border: 'none', color: '#2D1B18', cursor: 'pointer', padding: '4px' }}
                      title="Edit Product"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => toggleProductStatus(prod.id)}
                      style={{ background: 'none', border: 'none', color: prod.status === 'ACTIVE' ? '#C62828' : '#2E7D32', cursor: 'pointer', padding: '4px' }}
                      title="Toggle Status"
                    >
                      <Power size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingProduct ? `Edit ${editingProduct.name}` : 'Add New Product'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>PRODUCT NAME</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>CATEGORY</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              >
                <option value="cakes">Cakes</option>
                <option value="pastries">Pastries</option>
                <option value="breads">Breads</option>
                <option value="cookies">Cookies</option>
                <option value="brownies">Brownies</option>
                <option value="croissants">Croissants</option>
                <option value="savories">Savories</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>BASE PRICE (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>IMAGE URL</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>DESCRIPTION</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.isEggless}
              onChange={(e) => setFormData({ ...formData, isEggless: e.target.checked })}
              style={{ accentColor: '#2E7D32' }}
            />
            <span style={{ fontSize: '0.88rem', fontWeight: '700' }}>100% Eggless (Veg)</span>
          </label>

          <button type="submit" style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
            SAVE PRODUCT
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default ProductManagementPage;
