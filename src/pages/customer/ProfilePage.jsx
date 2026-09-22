import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import { User, Gift, MapPin, Cake, LifeBuoy, Bell, CheckCircle2 } from 'lucide-react';

const ProfilePage = () => {
  const { userProfile, setUserProfile, submitSupportTicket, supportTickets } = useBakery();

  const [birthdayDate, setBirthdayDate] = useState(userProfile.birthday || '1998-11-10');
  const [birthdaySaved, setBirthdaySaved] = useState(false);

  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    category: 'Customization Issue',
    subject: '',
    description: ''
  });
  const [ticketCreatedMsg, setTicketCreatedMsg] = useState('');

  const handleSaveBirthday = (e) => {
    e.preventDefault();
    setUserProfile((prev) => ({ ...prev, birthday: birthdayDate }));
    setBirthdaySaved(true);
    setTimeout(() => setBirthdaySaved(false), 2000);
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    const ticket = submitSupportTicket({
      customerName: userProfile.name,
      orderId: 'BAK10245',
      ...ticketForm
    });
    setTicketCreatedMsg(`Support Ticket ${ticket.id} created! Our team will respond shortly.`);
    setTimeout(() => {
      setTicketCreatedMsg('');
      setSupportModalOpen(false);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '32px auto', padding: '0 20px' }}>
      
      <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 24px 0', fontWeight: '800' }}>
        MY ACCOUNT & PROFILE
      </h1>

      {/* Birthday Discount Banner */}
      <div style={{ backgroundColor: '#FFF3E0', borderRadius: '16px', border: '1px solid #FFE0B2', padding: '20px 24px', marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ fontSize: '2.2rem' }}>🎉</div>
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#E65100' }}>
              Your Birthday is Coming Up Soon!
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#B71C1C' }}>
              Enjoy 15% OFF on your birthday custom cake order using promo code <strong>BIRTHDAY15</strong>.
            </p>
          </div>
        </div>
        <StatusBadge type="BESTSELLER" text="15% OFF COUPON READY" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }} className="profile-grid">
        
        {/* Personal Details */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={20} color="#C85A32" /> Personal Details
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem', color: '#4A3E3B' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>NAME</span>
              <strong>{userProfile.name}</strong>
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>MOBILE NUMBER</span>
              <strong>{userProfile.mobile}</strong>
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#786C68', display: 'block', textTransform: 'uppercase' }}>EMAIL ADDRESS</span>
              <strong>{userProfile.email}</strong>
            </div>
          </div>
        </div>

        {/* Bakery Rewards Points */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gift size={20} color="#E6A15C" /> Bakery Rewards
          </h3>

          <div style={{ backgroundColor: '#FFF8E1', borderRadius: '12px', padding: '20px', textAlign: 'center', border: '1px solid #FFE0B2', marginBottom: '14px' }}>
            <div style={{ fontSize: '0.85rem', color: '#F57F17', fontWeight: '700', textTransform: 'uppercase' }}>AVAILABLE BALANCE</div>
            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#F57F17', fontFamily: 'serif' }}>
              {userProfile.rewardPoints} Pts
            </div>
            <div style={{ fontSize: '0.8rem', color: '#786C68', marginTop: '4px' }}>
              500 Points = ₹50 OFF on any bakery order!
            </div>
          </div>
        </div>

        {/* Birthday Reminder Setup */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cake size={20} color="#C85A32" /> Birthday Reminder
          </h3>

          <form onSubmit={handleSaveBirthday}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', marginBottom: '6px' }}>SET YOUR BIRTHDAY DATE:</label>
            <input
              type="date"
              value={birthdayDate}
              onChange={(e) => setBirthdayDate(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #D1C7BD', marginBottom: '12px', boxSizing: 'border-box' }}
            />

            <button
              type="submit"
              style={{ backgroundColor: '#2D1B18', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              SAVE BIRTHDAY REMINDER
            </button>

            {birthdaySaved && <div style={{ color: '#2E7D32', fontSize: '0.82rem', fontWeight: '700', marginTop: '8px' }}>✓ Birthday date updated!</div>}
          </form>
        </div>

        {/* Customer Support & Saved Addresses */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LifeBuoy size={20} color="#C85A32" /> Customer Support
          </h3>

          <p style={{ fontSize: '0.88rem', color: '#786C68', marginBottom: '16px' }}>
            Have a question regarding your order, customization, or payment refund? Raise a support ticket directly with our bakery desk.
          </p>

          <button
            onClick={() => setSupportModalOpen(true)}
            style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '10px 18px', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            RAISE SUPPORT TICKET
          </button>
        </div>

      </div>

      {/* Support Modal */}
      <Modal isOpen={supportModalOpen} onClose={() => setSupportModalOpen(false)} title="Create Customer Support Ticket">
        {ticketCreatedMsg ? (
          <div style={{ color: '#2E7D32', fontWeight: '700', padding: '20px', textAlign: 'center' }}>
            {ticketCreatedMsg}
          </div>
        ) : (
          <form onSubmit={handleSupportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>CATEGORY</label>
              <select
                value={ticketForm.category}
                onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
              >
                <option value="Wrong Product">Wrong Product</option>
                <option value="Damaged Cake">Damaged Cake</option>
                <option value="Late Delivery">Late Delivery</option>
                <option value="Missing Item">Missing Item</option>
                <option value="Customization Issue">Customization Issue</option>
                <option value="Payment">Payment / Refund</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>SUBJECT</label>
              <input
                type="text"
                placeholder="Brief subject..."
                value={ticketForm.subject}
                onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>DESCRIPTION</label>
              <textarea
                rows={3}
                placeholder="Describe your query..."
                value={ticketForm.description}
                onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                required
              />
            </div>

            <button type="submit" style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '700', cursor: 'pointer' }}>
              SUBMIT TICKET
            </button>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default ProfilePage;
