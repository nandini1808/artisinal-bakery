import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { TrendingUp, ShoppingBag, DollarSign, Cake, Package, AlertCircle } from 'lucide-react';

const AdminDashboardPage = () => {
  const { inventory } = useBakery();
  const navigate = useNavigate();

  const lowStockItems = inventory.filter((item) => item.isLow || item.stock <= item.minStock);

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#C85A32', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ADMIN MANAGEMENT PANEL
          </span>
          <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '4px 0 0 0', fontWeight: '800' }}>
            Executive Bakery Analytics
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => navigate('/admin/products')}
            style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            Manage Products
          </button>
          <button
            onClick={() => navigate('/admin/inventory')}
            style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            Inventory & Wastage
          </button>
        </div>
      </div>

      {/* Low Stock Banner Alert */}
      {lowStockItems.length > 0 && (
        <div style={{ backgroundColor: '#FFEBEE', borderRadius: '14px', border: '1px solid #FFCDD2', padding: '16px 20px', marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#C62828' }}>
            <AlertCircle size={20} />
            <div>
              <strong>⚠ Low Stock Alert:</strong> {lowStockItems.map((i) => `${i.name} (${i.stock} ${i.unit})`).join(', ')}
            </div>
          </div>
          <button
            onClick={() => navigate('/admin/inventory')}
            style={{ backgroundColor: '#C62828', color: '#FFF', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
          >
            RESTOCK NOW
          </button>
        </div>
      )}

      {/* Analytics KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>TODAY'S REVENUE</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#C85A32', fontFamily: 'serif', marginTop: '6px' }}>₹2,85,400</div>
          <div style={{ fontSize: '0.78rem', color: '#2E7D32', fontWeight: '700', marginTop: '4px' }}>↑ +14.2% vs yesterday</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>TOTAL ORDERS</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '6px' }}>245</div>
          <div style={{ fontSize: '0.78rem', color: '#786C68', marginTop: '4px' }}>Avg Order Value: ₹1,164</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>CAKES SOLD</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '6px' }}>85</div>
          <div style={{ fontSize: '0.78rem', color: '#786C68', marginTop: '4px' }}>Custom Cakes: 40</div>
        </div>

        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <span style={{ fontSize: '0.78rem', color: '#786C68', textTransform: 'uppercase', fontWeight: '700' }}>PASTRIES & BREADS</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#2D1B18', fontFamily: 'serif', marginTop: '6px' }}>120</div>
          <div style={{ fontSize: '0.78rem', color: '#786C68', marginTop: '4px' }}>48 Loaves</div>
        </div>
      </div>

      {/* Top Products Table & Sales Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }} className="admin-dashboard-grid">
        
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.25rem', color: '#2D1B18' }}>
            TOP PERFORMING PRODUCTS
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { rank: 1, name: 'Chocolate Truffle Cake', units: 42, revenue: '₹48,258' },
              { rank: 2, name: 'Red Velvet Cream Cheese Cake', units: 28, revenue: '₹39,172' },
              { rank: 3, name: 'French Butter Croissant', units: 85, revenue: '₹11,050' },
              { rank: 4, name: 'Fudge Walnut Brownie', units: 64, revenue: '₹9,600' },
              { rank: 5, name: 'Red Velvet Pastry', units: 52, revenue: '₹6,240' }
            ].map((prod) => (
              <div key={prod.rank} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px dashed #F3E8DC' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#F3E8DC', color: '#2D1B18', fontWeight: '800', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    {prod.rank}
                  </span>
                  <strong style={{ fontSize: '0.9rem', color: '#2D1B18' }}>{prod.name}</strong>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '800', color: '#C85A32', fontSize: '0.92rem' }}>{prod.revenue}</div>
                  <div style={{ fontSize: '0.75rem', color: '#786C68' }}>{prod.units} units sold</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Store Performance */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.25rem', color: '#2D1B18' }}>
            STORE OUTLET PERFORMANCE
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { store: 'Baner Outlet', revenue: '₹94,500', capacity: '42 / 50 Cakes Booked (84%)' },
              { store: 'Aundh Outlet', revenue: '₹78,200', capacity: '38 / 40 Cakes Booked (95%)' },
              { store: 'Kothrud Outlet', revenue: '₹62,100', capacity: '35 / 35 Cakes (FULLY BOOKED)' },
              { store: 'Viman Nagar Outlet', revenue: '₹50,600', capacity: '24 / 60 Cakes Booked (40%)' }
            ].map((st, idx) => (
              <div key={idx} style={{ backgroundColor: '#FAF6F0', borderRadius: '12px', padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '0.92rem', color: '#2D1B18', marginBottom: '4px' }}>
                  <span>{st.store}</span>
                  <span style={{ color: '#C85A32' }}>{st.revenue}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#786C68' }}>{st.capacity}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboardPage;
