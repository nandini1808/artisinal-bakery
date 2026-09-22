import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { Filter, Eye, RefreshCw } from 'lucide-react';

const OrderManagementPage = () => {
  const { orders, updateOrderStatus } = useBakery();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter((o) => filterStatus === 'ALL' || o.status === filterStatus);

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
            Master Order Management
          </h1>
          <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
            View, track, and update all customer bakery orders across outlets.
          </p>
        </div>

        {/* Filter Dropdown */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #D1C7BD', fontSize: '0.88rem' }}
        >
          <option value="ALL">All Order Statuses</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="BAKING">BAKING</option>
          <option value="QUALITY CHECK">QUALITY CHECK</option>
          <option value="READY">READY</option>
          <option value="OUT FOR DELIVERY">OUT FOR DELIVERY</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>
      </div>

      {/* Orders Table */}
      <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#FAF6F0', borderBottom: '1px solid #F3E8DC', color: '#786C68' }}>
              <th style={{ padding: '14px 16px' }}>ORDER ID</th>
              <th style={{ padding: '14px 16px' }}>CUSTOMER</th>
              <th style={{ padding: '14px 16px' }}>STORE</th>
              <th style={{ padding: '14px 16px' }}>TOTAL</th>
              <th style={{ padding: '14px 16px' }}>SLOT</th>
              <th style={{ padding: '14px 16px' }}>STATUS</th>
              <th style={{ padding: '14px 16px', textAlign: 'right' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((ord) => (
              <tr key={ord.id} style={{ borderBottom: '1px solid #F3E8DC' }}>
                <td style={{ padding: '14px 16px', fontWeight: '800', color: '#2D1B18' }}>#{ord.id}</td>
                <td style={{ padding: '14px 16px' }}>
                  <strong style={{ color: '#2D1B18', display: 'block' }}>{ord.customerName}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#786C68' }}>{ord.customerPhone}</span>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '0.85rem' }}>{ord.storeName}</td>
                <td style={{ padding: '14px 16px', fontWeight: '800', color: '#C85A32' }}>₹{ord.totalAmount}</td>
                <td style={{ padding: '14px 16px', fontSize: '0.8rem' }}>{ord.deliveryDate} ({ord.deliveryTimeSlot})</td>
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge type={ord.status} text={ord.status} />
                </td>
                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  <button
                    onClick={() => setSelectedOrder(ord)}
                    style={{ backgroundColor: '#F3E8DC', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
                  >
                    VIEW DETAILS
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      <Modal isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} title={`Order Details — #${selectedOrder?.id}`}>
        {selectedOrder && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', borderBottom: '1px solid #F3E8DC', paddingBottom: '10px' }}>
              <div>
                <strong>Customer: {selectedOrder.customerName}</strong>
                <div>Phone: {selectedOrder.customerPhone}</div>
                <div>Email: {selectedOrder.customerEmail}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <StatusBadge type={selectedOrder.status} text={selectedOrder.status} />
                <div style={{ fontWeight: '800', color: '#C85A32', marginTop: '4px' }}>₹{selectedOrder.totalAmount}</div>
              </div>
            </div>

            <div>
              <strong>Items Ordered:</strong>
              <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedOrder.items.map((it, i) => (
                  <div key={i} style={{ backgroundColor: '#FAF6F0', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                    <strong>{it.productName} × {it.quantity}</strong> — ₹{it.unitPrice * it.quantity}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>UPDATE ORDER STATUS:</label>
              <select
                value={selectedOrder.status}
                onChange={(e) => {
                  updateOrderStatus(selectedOrder.id, e.target.value);
                  setSelectedOrder({ ...selectedOrder, status: e.target.value });
                }}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #C85A32', fontWeight: '700', color: '#C85A32' }}
              >
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="PREPARING">PREPARING</option>
                <option value="BAKING">BAKING</option>
                <option value="QUALITY CHECK">QUALITY CHECK</option>
                <option value="READY">READY</option>
                <option value="OUT FOR DELIVERY">OUT FOR DELIVERY</option>
                <option value="DELIVERED">DELIVERED</option>
              </select>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default OrderManagementPage;
