import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart, Sparkles, Lock, ArrowRight, X } from 'lucide-react';

const Footer = () => {
  const { switchRole } = useBakery();
  const navigate = useNavigate();

  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStaffLogin = (targetRole, targetPath) => {
    if (passcode.trim() === '1234' || passcode.trim() === 'admin' || passcode.trim() === '') {
      switchRole(targetRole);
      setStaffModalOpen(false);
      setPasscode('');
      setErrorMsg('');
      navigate(targetPath);
    } else {
      setErrorMsg('Invalid authorization code. (Demo passcode: 1234)');
    }
  };

  return (
    <footer style={{ backgroundColor: '#211311', color: '#FAF6F0', borderTop: '1px solid #362220', paddingTop: '48px', marginTop: 'auto' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Main Footer Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '36px', marginBottom: '40px' }}>
          
          {/* Col 1: Brand & Bio */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#B84A24', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', boxShadow: '0 3px 8px rgba(184, 74, 36, 0.4)' }}>
                🥐
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#FAF6F0' }}>
                Sweet Crust
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#B5A59D', lineHeight: '1.6', margin: '0 0 16px 0' }}>
              Handcrafting Europe-inspired artisan breads, celebratory custom cakes, flaky croissants, and delicate pastries baked fresh daily in Pune.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E59F54', fontSize: '0.76rem', fontWeight: '700' }}>
              <ShieldCheck size={16} /> 100% Eggless & Pure Veg Options Available
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: '#E59F54', fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px 0', fontWeight: '800' }}>
              Explore Menu
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
              <Link to="/menu?category=cakes" style={{ color: '#D6C8BF', textDecoration: 'none' }}>Celebration Cakes</Link>
              <Link to="/custom-cake" style={{ color: '#D6C8BF', textDecoration: 'none' }}>✨ Custom Cake 3D Builder</Link>
              <Link to="/menu?category=pastries" style={{ color: '#D6C8BF', textDecoration: 'none' }}>Pastries & Cheesecakes</Link>
              <Link to="/menu?category=breads" style={{ color: '#D6C8BF', textDecoration: 'none' }}>Artisanal Sourdough Breads</Link>
              <Link to="/offers" style={{ color: '#D6C8BF', textDecoration: 'none' }}>Combo Offers & Hampers</Link>
              <Link to="/subscription" style={{ color: '#D6C8BF', textDecoration: 'none' }}>Weekly Bread & Pastry Box</Link>
            </div>
          </div>

          {/* Col 3: Bakery Stores */}
          <div>
            <h4 style={{ color: '#E59F54', fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px 0', fontWeight: '800' }}>
              Store Locations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', color: '#D6C8BF' }}>
              <div>
                <strong style={{ color: '#FAF6F0', display: 'block' }}>Baner Flagship</strong>
                <span style={{ fontSize: '0.74rem', color: '#9E8E89' }}>High Street, Near Balewadi Phata</span>
              </div>
              <div>
                <strong style={{ color: '#FAF6F0', display: 'block' }}>Aundh Patisserie</strong>
                <span style={{ fontSize: '0.74rem', color: '#9E8E89' }}>DP Road, Next to Westend Mall</span>
              </div>
              <div>
                <strong style={{ color: '#FAF6F0', display: 'block' }}>Kothrud Kitchen</strong>
                <span style={{ fontSize: '0.74rem', color: '#9E8E89' }}>Ideal Colony, Paud Road</span>
              </div>
              <div>
                <strong style={{ color: '#FAF6F0', display: 'block' }}>Viman Nagar Hub</strong>
                <span style={{ fontSize: '0.74rem', color: '#9E8E89' }}>Datta Mandir Chowk, Viman Nagar</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Hours */}
          <div>
            <h4 style={{ color: '#E59F54', fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px 0', fontWeight: '800' }}>
              Customer Support
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', color: '#D6C8BF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={15} color="#E59F54" />
                <span>Open Everyday: 08:00 AM – 11:00 PM</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="#E59F54" />
                <span>Order Helpline: +91 98765 43210</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="#E59F54" />
                <span>support@sweetcrustbakery.com</span>
              </div>
              <div style={{ marginTop: '8px', padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px', fontSize: '0.74rem', color: '#B5A59D' }}>
                💳 <strong>Secure Gateway:</strong> UPI (GPay/PhonePe/Paytm), Cards & Net Banking.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Discreet Staff Access Strip */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', padding: '18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '0.74rem', color: '#8A7A75' }}>
          <div>
            © 2026 Sweet Crust Artisanal Bakery & Patisserie. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link to="/orders" style={{ color: '#8A7A75', textDecoration: 'none' }}>Track Order</Link>
            <Link to="/profile" style={{ color: '#8A7A75', textDecoration: 'none' }}>My Account</Link>
            
            {/* Discreet Staff & Admin Access Trigger */}
            <button
              onClick={() => setStaffModalOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#6E5C58',
                fontSize: '0.72rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 6px',
                borderRadius: '6px',
                transition: 'color 0.2s'
              }}
              title="Restricted Staff & Admin Login"
            >
              <Lock size={11} /> Internal Portal
            </button>
          </div>
        </div>

      </div>

      {/* Discreet Staff / Admin Modal */}
      {staffModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#FFFFFF', color: '#231614', borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '380px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '800', fontSize: '1rem', color: '#211311' }}>
                <Lock size={16} color="#B84A24" /> Sweet Crust Internal Portal
              </div>
              <button onClick={() => setStaffModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8A7A75' }}>
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '0.78rem', color: '#73615D', margin: '0 0 14px 0' }}>
              Authorized bakery staff and store managers only. Enter passcode (Demo: <code>1234</code>):
            </p>

            {errorMsg && (
              <div style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '6px 10px', borderRadius: '8px', fontSize: '0.74rem', marginBottom: '12px' }}>
                ⚠️ {errorMsg}
              </div>
            )}

            <input
              type="password"
              placeholder="Passcode (or leave blank for demo)"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.86rem', boxSizing: 'border-box', marginBottom: '14px' }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                onClick={() => handleStaffLogin('STAFF', '/staff/dashboard')}
                style={{ backgroundColor: '#F8F3ED', color: '#231614', border: '1px solid #D6C8BF', borderRadius: '8px', padding: '10px', fontWeight: '700', fontSize: '0.8rem', cursor: 'pointer' }}
              >
                👨‍🍳 Kitchen Staff
              </button>

              <button
                onClick={() => handleStaffLogin('ADMIN', '/admin/dashboard')}
                style={{ backgroundColor: '#B84A24', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: '700', fontSize: '0.8rem', cursor: 'pointer' }}
              >
                ⚙️ Store Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
