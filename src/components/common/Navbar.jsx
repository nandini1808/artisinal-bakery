import React, { useState, useEffect } from 'react';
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
  Gift
} from 'lucide-react';
import StoreSelectorModal from '../customer/StoreSelectorModal';

const Navbar = ({ onOpenCart }) => {
  const { currentRole, switchRole, selectedStore, cart, favorites, userProfile, isAuthenticated } = useBakery();
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path;

  // Auto-switch role if directly navigating to /admin or /staff routes
  useEffect(() => {
    if (location.pathname.startsWith('/admin') && currentRole !== 'ADMIN') {
      switchRole('ADMIN');
    } else if (location.pathname.startsWith('/staff') && currentRole !== 'STAFF') {
      switchRole('STAFF');
    }
  }, [location.pathname, currentRole, switchRole]);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 900, backgroundColor: '#FFFFFF', borderBottom: '1px solid #EAE1D7', boxShadow: '0 2px 10px rgba(35, 22, 20, 0.04)' }}>
      {/* Top Bar: Role Switcher & Store Selector */}
      <div style={{ backgroundColor: '#211311', color: '#F5EFE6', padding: '5px 16px', fontSize: '0.74rem' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          
          {/* Store Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={13} color="#E59F54" />
            <span>
              <strong>{selectedStore.name}</strong> <span style={{ opacity: 0.8 }}>({selectedStore.distance})</span>
            </span>
            <button
              onClick={() => setIsStoreModalOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#E59F54',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '0.73rem',
                fontWeight: '700',
                padding: '0 4px'
              }}
            >
              Change Store
            </button>
          </div>

          {/* Top announcement / Staff-Admin Exit Bar (Hidden on Customer Storefront) */}
          {currentRole !== 'CUSTOMER' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '2px 8px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.72rem', color: '#E59F54', fontWeight: '700' }}>
                {currentRole === 'STAFF' ? '👨‍🍳 Staff Production Mode' : '⚙️ Admin Management Mode'}
              </span>
              <button
                onClick={() => { switchRole('CUSTOMER'); navigate('/'); }}
                style={{
                  background: '#B84A24',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '2px 8px',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                ← Return to Storefront
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.72rem', color: '#E8B67B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                ✨ Freshly Baked Daily in Pune • 100% Quality Guaranteed
              </span>
            </div>
          )}

        </div>
      </div>

      {/* Main Navbar */}
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '50%', backgroundColor: '#B84A24', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', boxShadow: '0 3px 8px rgba(184, 74, 36, 0.3)' }}>
            🥐
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: '800', color: '#231614', letterSpacing: '-0.02em', display: 'block', lineHeight: '1.1' }}>
              Sweet Crust
            </span>
            <span style={{ display: 'block', fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B84A24', fontWeight: '700' }}>
              Artisanal Bakery
            </span>
          </div>
        </Link>

        {/* Customer Nav Links */}
        {currentRole === 'CUSTOMER' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: isActive('/') ? '#B84A24' : '#231614', fontWeight: isActive('/') ? '700' : '600', fontSize: '0.84rem' }}>
              Home
            </Link>
            <Link to="/menu" style={{ textDecoration: 'none', color: isActive('/menu') ? '#B84A24' : '#231614', fontWeight: isActive('/menu') ? '700' : '600', fontSize: '0.84rem' }}>
              Bakery Menu
            </Link>
            <Link to="/custom-cake" style={{ textDecoration: 'none', color: isActive('/custom-cake') ? '#B84A24' : '#231614', fontWeight: isActive('/custom-cake') ? '700' : '600', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} color="#C98B3E" /> Custom Cake
            </Link>
            <Link to="/offers" style={{ textDecoration: 'none', color: isActive('/offers') ? '#B84A24' : '#231614', fontWeight: isActive('/offers') ? '700' : '600', fontSize: '0.84rem' }}>
              Offers
            </Link>
            <Link to="/subscription" style={{ textDecoration: 'none', color: isActive('/subscription') ? '#B84A24' : '#231614', fontWeight: isActive('/subscription') ? '700' : '600', fontSize: '0.84rem' }}>
              Subscription
            </Link>
            <Link to="/orders" style={{ textDecoration: 'none', color: isActive('/orders') ? '#B84A24' : '#231614', fontWeight: isActive('/orders') ? '700' : '600', fontSize: '0.84rem' }}>
              My Orders
            </Link>
          </nav>
        )}

        {/* Staff Nav Links */}
        {currentRole === 'STAFF' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link to="/staff/dashboard" style={{ textDecoration: 'none', color: isActive('/staff/dashboard') ? '#B84A24' : '#231614', fontWeight: '700', fontSize: '0.84rem' }}>
              📊 Dashboard
            </Link>
            <Link to="/staff/queue" style={{ textDecoration: 'none', color: isActive('/staff/queue') ? '#B84A24' : '#231614', fontWeight: '700', fontSize: '0.84rem' }}>
              🎂 Cake Queue
            </Link>
            <Link to="/staff/baking" style={{ textDecoration: 'none', color: isActive('/staff/baking') ? '#B84A24' : '#231614', fontWeight: '700', fontSize: '0.84rem' }}>
              🥖 Baking Schedule
            </Link>
          </nav>
        )}

        {/* Admin Nav Links */}
        {currentRole === 'ADMIN' && (
          <nav className="desktop-nav" style={{ display: 'flex', gap: '14px', alignItems: 'center', fontSize: '0.8rem' }}>
            <Link to="/admin/dashboard" style={{ textDecoration: 'none', color: isActive('/admin/dashboard') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Analytics
            </Link>
            <Link to="/admin/products" style={{ textDecoration: 'none', color: isActive('/admin/products') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Products
            </Link>
            <Link to="/admin/custom-options" style={{ textDecoration: 'none', color: isActive('/admin/custom-options') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Custom Options
            </Link>
            <Link to="/admin/inventory" style={{ textDecoration: 'none', color: isActive('/admin/inventory') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Inventory
            </Link>
            <Link to="/admin/orders" style={{ textDecoration: 'none', color: isActive('/admin/orders') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Orders
            </Link>
            <Link to="/admin/capacity" style={{ textDecoration: 'none', color: isActive('/admin/capacity') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Capacity
            </Link>
            <Link to="/admin/coupons" style={{ textDecoration: 'none', color: isActive('/admin/coupons') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Coupons
            </Link>
            <Link to="/admin/reviews" style={{ textDecoration: 'none', color: isActive('/admin/reviews') ? '#B84A24' : '#231614', fontWeight: '700' }}>
              Reviews
            </Link>
          </nav>
        )}

        {/* Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {currentRole === 'CUSTOMER' && (
            <>
              <Link to="/favorites" style={{ color: '#231614', position: 'relative', display: 'flex', alignItems: 'center', padding: '4px' }} title="Favorites">
                <Heart size={18} color={favorites.length > 0 ? '#B84A24' : '#574643'} fill={favorites.length > 0 ? '#B84A24' : 'none'} />
                {favorites.length > 0 && (
                  <span style={{ position: 'absolute', top: '-2px', right: '-4px', backgroundColor: '#B84A24', color: '#FFF', borderRadius: '50%', width: '15px', height: '15px', fontSize: '0.62rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {favorites.length}
                  </span>
                )}
              </Link>

              <button
                onClick={onOpenCart}
                style={{
                  background: '#231614',
                  color: '#FAF6F0',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '6px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '0.8rem',
                  boxShadow: '0 2px 8px rgba(35, 22, 20, 0.2)',
                  transition: 'transform 0.15s'
                }}
              >
                <ShoppingBag size={15} color="#E59F54" />
                <span>Cart</span>
                {totalCartCount > 0 && (
                  <span style={{ backgroundColor: '#B84A24', color: '#FFF', borderRadius: '10px', padding: '1px 6px', fontSize: '0.7rem', fontWeight: '800' }}>
                    {totalCartCount}
                  </span>
                )}
              </button>

              <Link to="/profile" style={{ textDecoration: 'none', color: '#231614', display: 'flex', alignItems: 'center', gap: '5px', background: '#F5EFE6', padding: '5px 10px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: '700' }}>
                <User size={15} color="#B84A24" />
                <span>{userProfile.name.split(' ')[0]}</span>
              </Link>
            </>
          )}

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-nav-toggle"
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', padding: '4px' }}
          >
            {mobileMenuOpen ? <X size={22} color="#231614" /> : <MenuIcon size={22} color="#231614" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #EAE1D7', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
          {currentRole === 'CUSTOMER' && (
            <>
              <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>Home</Link>
              <Link to="/menu" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>Bakery Menu</Link>
              <Link to="/custom-cake" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#B84A24', fontWeight: '700' }}>✨ Custom Cake Builder</Link>
              <Link to="/offers" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>Offers & Combos</Link>
              <Link to="/subscription" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>Bakery Subscription</Link>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>My Orders & Track</Link>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none', color: '#231614', fontWeight: '600' }}>Profile & Rewards ({userProfile.rewardPoints} pts)</Link>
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
