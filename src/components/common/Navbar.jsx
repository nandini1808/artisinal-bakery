import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import {
  ShoppingBag,
  MapPin,
  Sparkles,
  Heart,
  User,
  Clock,
  Menu as MenuIcon,
  X,
  ChefHat,
  ShieldAlert,
  Gift,
  Search
} from 'lucide-react';
import StoreSelectorModal from '../customer/StoreSelectorModal';

const Navbar = ({ onOpenCart, onOpenAuth }) => {
  const { currentRole, switchRole, selectedStore, cart, favorites, userProfile } = useBakery();
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 900, backgroundColor: '#FFFDF9', boxShadow: '0 2px 12px rgba(45, 27, 24, 0.08)' }}>
      {/* Top Bar: Role Switcher & Store Selector */}
      <div style={{ backgroundColor: '#2D1B18', color: '#FAF6F0', padding: '6px 16px', fontSize: '0.82rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          
          {/* Store Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={14} color="#E6A15C" />
            <span>
              <strong>{selectedStore.name}</strong> ({selectedStore.distance})
            </span>
            <button
              onClick={() => setIsStoreModalOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#E6A15C',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: '600',
                padding: '0 4px'
              }}
            >
              Change Store
            </button>
          </div>

          {/* Quick Role Switcher Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: '2px 8px', borderRadius: '16px' }}>
            <span style={{ fontSize: '0.75rem', color: '#D1C7BD', marginRight: '4px' }}>Demo View:</span>
            
            <button
              onClick={() => { switchRole('CUSTOMER'); navigate('/'); }}
              style={{
                background: currentRole === 'CUSTOMER' ? '#C85A32' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '3px 10px',
                fontSize: '0.75rem',
                fontWeight: currentRole === 'CUSTOMER' ? '700' : '400',
                cursor: 'pointer'
              }}
            >
              🛍️ Customer
            </button>

            <button
              onClick={() => { switchRole('STAFF'); navigate('/staff/dashboard'); }}
              style={{
                background: currentRole === 'STAFF' ? '#C85A32' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '3px 10px',
                fontSize: '0.75rem',
                fontWeight: currentRole === 'STAFF' ? '700' : '400',
                cursor: 'pointer'
              }}
            >
              👨‍🍳 Staff Production
            </button>

            <button
              onClick={() => { switchRole('ADMIN'); navigate('/admin/dashboard'); }}
              style={{
                background: currentRole === 'ADMIN' ? '#C85A32' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '3px 10px',
                fontSize: '0.75rem',
                fontWeight: currentRole === 'ADMIN' ? '700' : '400',
                cursor: 'pointer'
              }}
            >
              ⚙️ Admin Panel
            </button>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#C85A32', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', boxShadow: '0 4px 10px rgba(200, 90, 50, 0.3)' }}>
            🥐
          </div>
          <div>
            <span style={{ fontFamily: 'serif', fontSize: '1.5rem', fontWeight: '800', color: '#2D1B18', letterSpacing: '-0.5px' }}>
              Sweet Crust
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#C85A32', fontWeight: '700' }}>
              Artisanal Bakery
            </span>
          </div>
        </Link>

        {/* Customer Nav Links */}
        {currentRole === 'CUSTOMER' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: isActive('/') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/') ? '700' : '500', fontSize: '0.95rem' }}>
              Home
            </Link>
            <Link to="/menu" style={{ textDecoration: 'none', color: isActive('/menu') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/menu') ? '700' : '500', fontSize: '0.95rem' }}>
              Bakery Menu
            </Link>
            <Link to="/custom-cake" style={{ textDecoration: 'none', color: isActive('/custom-cake') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/custom-cake') ? '700' : '500', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={16} color="#E6A15C" /> Custom Cake
            </Link>
            <Link to="/offers" style={{ textDecoration: 'none', color: isActive('/offers') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/offers') ? '700' : '500', fontSize: '0.95rem' }}>
              Offers
            </Link>
            <Link to="/subscription" style={{ textDecoration: 'none', color: isActive('/subscription') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/subscription') ? '700' : '500', fontSize: '0.95rem' }}>
              Subscription
            </Link>
            <Link to="/orders" style={{ textDecoration: 'none', color: isActive('/orders') ? '#C85A32' : '#2D1B18', fontWeight: isActive('/orders') ? '700' : '500', fontSize: '0.95rem' }}>
              My Orders
            </Link>
          </nav>
        )}

        {/* Staff Nav Links */}
        {currentRole === 'STAFF' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/staff/dashboard" style={{ textDecoration: 'none', color: isActive('/staff/dashboard') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              📊 Dashboard
            </Link>
            <Link to="/staff/queue" style={{ textDecoration: 'none', color: isActive('/staff/queue') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              🎂 Cake Queue
            </Link>
            <Link to="/staff/baking" style={{ textDecoration: 'none', color: isActive('/staff/baking') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              🥖 Baking Schedule
            </Link>
          </nav>
        )}

        {/* Admin Nav Links */}
        {currentRole === 'ADMIN' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '0.88rem' }}>
            <Link to="/admin/dashboard" style={{ textDecoration: 'none', color: isActive('/admin/dashboard') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Dashboard
            </Link>
            <Link to="/admin/products" style={{ textDecoration: 'none', color: isActive('/admin/products') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Products
            </Link>
            <Link to="/admin/custom-options" style={{ textDecoration: 'none', color: isActive('/admin/custom-options') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Custom Options
            </Link>
            <Link to="/admin/inventory" style={{ textDecoration: 'none', color: isActive('/admin/inventory') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Inventory
            </Link>
            <Link to="/admin/orders" style={{ textDecoration: 'none', color: isActive('/admin/orders') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Orders
            </Link>
            <Link to="/admin/capacity" style={{ textDecoration: 'none', color: isActive('/admin/capacity') ? '#C85A32' : '#2D1B18', fontWeight: '600' }}>
              Capacity
            </Link>
          </nav>
        )}

        {/* Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {currentRole === 'CUSTOMER' && (
            <>
              <Link to="/favorites" style={{ color: '#2D1B18', position: 'relative', display: 'flex', alignItems: 'center' }} title="Favorites">
                <Heart size={22} color={favorites.length > 0 ? '#C85A32' : '#2D1B18'} fill={favorites.length > 0 ? '#C85A32' : 'none'} />
                {favorites.length > 0 && (
                  <span style={{ position: 'absolute', top: '-6px', right: '-8px', backgroundColor: '#C85A32', color: '#FFF', borderRadius: '50%', width: '16px', height: '16px', fontSize: '0.65rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {favorites.length}
                  </span>
                )}
              </Link>

              <button
                onClick={onOpenCart}
                style={{
                  background: '#2D1B18',
                  color: '#FAF6F0',
                  border: 'none',
                  borderRadius: '24px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  boxShadow: '0 4px 10px rgba(45, 27, 24, 0.2)',
                  transition: 'transform 0.15s'
                }}
              >
                <ShoppingBag size={18} color="#E6A15C" />
                <span>Cart</span>
                {totalCartCount > 0 && (
                  <span style={{ backgroundColor: '#C85A32', color: '#FFF', borderRadius: '12px', padding: '2px 8px', fontSize: '0.75rem', fontWeight: '700' }}>
                    {totalCartCount}
                  </span>
                )}
              </button>

              <Link to="/profile" style={{ textDecoration: 'none', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '6px', background: '#F3E8DC', padding: '6px 12px', borderRadius: '20px' }}>
                <User size={18} color="#C85A32" />
                <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{userProfile.name.split(' ')[0]}</span>
              </Link>
            </>
          )}

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-nav-toggle"
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
          >
            {mobileMenuOpen ? <X size={26} color="#2D1B18" /> : <MenuIcon size={26} color="#2D1B18" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{ backgroundColor: '#FFFDF9', borderTop: '1px solid #F3E8DC', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {currentRole === 'CUSTOMER' && (
            <>
              <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>Home</Link>
              <Link to="/menu" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>Bakery Menu</Link>
              <Link to="/custom-cake" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#C85A32', fontWeight: '700' }}>✨ Custom Cake Builder</Link>
              <Link to="/offers" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>Offers & Combos</Link>
              <Link to="/subscription" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>Bakery Subscription</Link>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>My Orders & Track</Link>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#2D1B18', fontWeight: '600' }}>Profile & Rewards ({userProfile.rewardPoints} pts)</Link>
            </>
          )}

          {currentRole === 'STAFF' && (
            <>
              <Link to="/staff/dashboard" onClick={() => setMobileMenuOpen(false)}>📊 Staff Dashboard</Link>
              <Link to="/staff/queue" onClick={() => setMobileMenuOpen(false)}>🎂 Cake Production Queue</Link>
              <Link to="/staff/baking" onClick={() => setMobileMenuOpen(false)}>🥖 Baking Schedule</Link>
            </>
          )}

          {currentRole === 'ADMIN' && (
            <>
              <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)}>Main Analytics</Link>
              <Link to="/admin/products" onClick={() => setMobileMenuOpen(false)}>Products Management</Link>
              <Link to="/admin/custom-options" onClick={() => setMobileMenuOpen(false)}>Custom Options</Link>
              <Link to="/admin/inventory" onClick={() => setMobileMenuOpen(false)}>Inventory & Recipes</Link>
              <Link to="/admin/orders" onClick={() => setMobileMenuOpen(false)}>Orders Management</Link>
              <Link to="/admin/capacity" onClick={() => setMobileMenuOpen(false)}>Store & Capacity</Link>
              <Link to="/admin/suppliers" onClick={() => setMobileMenuOpen(false)}>Suppliers & POs</Link>
              <Link to="/admin/coupons" onClick={() => setMobileMenuOpen(false)}>Coupons & Loyalty</Link>
              <Link to="/admin/reviews" onClick={() => setMobileMenuOpen(false)}>Reviews & Support</Link>
            </>
          )}
        </div>
      )}

      {/* Store Selection Modal */}
      <StoreSelectorModal isOpen={isStoreModalOpen} onClose={() => setIsStoreModalOpen(false)} />
    </header>
  );
};

export default Navbar;
