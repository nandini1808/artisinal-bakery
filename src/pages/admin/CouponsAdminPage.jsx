import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { Plus, Tag, Gift, Percent, DollarSign } from 'lucide-react';

const CouponsAdminPage = () => {
  const { coupons } = useBakery();
  const [modalOpen, setModalOpen] = useState(false);
  const [couponsList, setCouponsList] = useState(coupons);

  const [formData, setFormData] = useState({
    code: '',
    discountType: 'FLAT',
    discountValue: 100,
    minOrderValue: 500,
    maxDiscount: 100,
    description: '',
    expiryDate: '2026-12-31'
  });

  const handleAddCoupon = (e) => {
    e.preventDefault();
    const newCoupon = {
      ...formData,
      code: formData.code.toUpperCase().trim(),
      discountValue: parseFloat(formData.discountValue),
      minOrderValue: parseFloat(formData.minOrderValue),
      maxDiscount: parseFloat(formData.maxDiscount),
      status: 'ACTIVE'
    };
    setCouponsList([newCoupon, ...couponsList]);
    setModalOpen(false);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Coupons & Loyalty Rules Management
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            Configure promotional discount codes, percentage caps, minimum order rules, and reward point parameters.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Plus size={18} /> CREATE NEW COUPON
        </button>
      </div>

      {/* Loyalty Rules Card */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px', marginBottom: '32px', display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ margin: '0 0 6px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gift color="#E6A15C" size={20} /> Active Bakery Rewards Formula
          </h3>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.88rem' }}>
            Spend ₹100 = 10 Reward Points • 500 Points = ₹50 Instant Checkout Discount
          </p>
        </div>
        <StatusBadge type="CONFIRMED" text="REWARDS ACTIVE" />
      </div>

      {/* Coupons Table */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#FAF6F0', borderBottom: '1px solid #F3E8DC', color: '#786C68' }}>
              <th style={{ padding: '14px 16px' }}>PROMO CODE</th>
              <th style={{ padding: '14px 16px' }}>DISCOUNT TYPE</th>
              <th style={{ padding: '14px 16px' }}>VALUE</th>
              <th style={{ padding: '14px 16px' }}>MIN ORDER</th>
              <th style={{ padding: '14px 16px' }}>EXPIRY</th>
              <th style={{ padding: '14px 16px' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {couponsList.map((c) => (
              <tr key={c.code} style={{ borderBottom: '1px solid #F3E8DC' }}>
                <td style={{ padding: '14px 16px', fontWeight: '800', color: '#C85A32', fontSize: '1rem', letterSpacing: '0.5px' }}>
                  {c.code}
                </td>
                <td style={{ padding: '14px 16px', fontWeight: '700' }}>{c.discountType}</td>
                <td style={{ padding: '14px 16px', fontWeight: '800', color: '#2D1B18' }}>
                  {c.discountType === 'FLAT' ? `₹${c.discountValue} OFF` : `${c.discountValue}% OFF`}
                </td>
                <td style={{ padding: '14px 16px' }}>₹{c.minOrderValue}</td>
                <td style={{ padding: '14px 16px', color: '#786C68' }}>{c.expiryDate}</td>
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge type="CONFIRMED" text={c.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Coupon Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Promo Coupon">
        <form onSubmit={handleAddCoupon} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>PROMO CODE (e.g. FESTIVE20)</label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', textTransform: 'uppercase', boxSizing: 'border-box' }}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>DISCOUNT TYPE</label>
              <select
                value={formData.discountType}
                onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              >
                <option value="FLAT">FLAT (₹)</option>
                <option value="PERCENTAGE">PERCENTAGE (%)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>VALUE</label>
              <input
                type="number"
                value={formData.discountValue}
                onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>MIN ORDER VALUE (₹)</label>
              <input
                type="number"
                value={formData.minOrderValue}
                onChange={(e) => setFormData({ ...formData, minOrderValue: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>EXPIRY DATE</label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>DESCRIPTION</label>
            <input
              type="text"
              placeholder="e.g. 20% OFF on weekend cakes"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
            />
          </div>

          <button type="submit" style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
            ACTIVATE COUPON
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default CouponsAdminPage;
