import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../../components/common/StatusBadge';
import { MapPin, Calendar, Clock, CreditCard, ShieldCheck, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

const CheckoutPage = () => {
  const {
    cart,
    selectedStore,
    userProfile,
    getSubtotal,
    getDiscount,
    getTax,
    getTotal,
    appliedCoupon,
    redeemedPoints,
    placeOrder
  } = useBakery();

  const navigate = useNavigate();

  // Form States
  const [orderType, setOrderType] = useState('DELIVERY'); // DELIVERY | PICKUP | STORE
  const [selectedAddressId, setSelectedAddressId] = useState('addr-1');
  const [customAddress, setCustomAddress] = useState({
    flatNo: '',
    street: '',
    area: '',
    city: 'Pune',
    pincode: ''
  });

  const [deliveryDate, setDeliveryDate] = useState('2026-09-11');
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState('05:00 PM - 06:00 PM');
  const [occasion, setOccasion] = useState('Birthday');
  const [specialRequest, setSpecialRequest] = useState('');

  // Customer Contact Validation
  const [customerName, setCustomerName] = useState(userProfile.name);
  const [customerPhone, setCustomerPhone] = useState(userProfile.mobile);
  const [customerEmail, setCustomerEmail] = useState(userProfile.email);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI | CREDIT_CARD | DEBIT_CARD | NET_BANKING | WALLET
  const [upiId, setUpiId] = useState('rahul@upi');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const hasCustomCakeInCart = cart.some((item) => item.isCustomCake);

  // Date list simulation with capacity checking
  const dateOptions = [
    { label: 'Today (11 Sep)', value: '2026-09-11', isFull: selectedStore.scheduledOrdersCount >= selectedStore.dailyCakeCapacity && hasCustomCakeInCart },
    { label: 'Tomorrow (12 Sep)', value: '2026-09-12', isFull: false },
    { label: '13 Sep', value: '2026-09-13', isFull: false },
    { label: '14 Sep', value: '2026-09-14', isFull: false }
  ];

  const timeSlots = [
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM',
    '07:00 PM - 08:00 PM'
  ];

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const deliveryFee = orderType === 'DELIVERY' ? selectedStore.deliveryFee : 0;
  const tax = getTax();
  const total = getTotal(orderType);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!customerName || !customerPhone || !customerEmail) {
      setErrorMessage('Please fill in all customer details.');
      return;
    }

    if (orderType === 'DELIVERY' && selectedAddressId === 'new') {
      if (!customAddress.flatNo || !customAddress.street || !customAddress.area || !customAddress.pincode) {
        setErrorMessage('Please complete all delivery address fields.');
        return;
      }
    }

    setIsProcessing(true);
    setErrorMessage('');

    // Simulate payment processing delay
    setTimeout(() => {
      let finalAddress = null;
      if (orderType === 'DELIVERY') {
        if (selectedAddressId === 'new') {
          finalAddress = customAddress;
        } else {
          finalAddress = userProfile.savedAddresses.find((a) => a.id === selectedAddressId);
        }
      }

      const createdOrder = placeOrder({
        orderType,
        deliveryAddress: finalAddress,
        deliveryDate,
        deliveryTimeSlot,
        occasion,
        specialRequest,
        customerName,
        customerPhone,
        customerEmail,
        paymentMethod
      });

      setIsProcessing(false);
      navigate(`/order-confirmation/${createdOrder.id}`);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '60px auto', textAlign: 'center', padding: '40px', backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
        <h2>Your Cart is Empty</h2>
        <p>Add items to your cart before proceeding to checkout.</p>
        <button onClick={() => navigate('/menu')} style={{ backgroundColor: '#C85A32', color: '#FFF', border: 'none', padding: '12px 24px', borderRadius: '20px', fontWeight: '700', cursor: 'pointer' }}>
          Explore Menu
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px' }}>
      <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 24px 0', fontWeight: '800' }}>
        Checkout & Payment
      </h1>

      {errorMessage && (
        <div style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.9rem', fontWeight: '600' }}>
          ⚠️ {errorMessage}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px' }} className="checkout-grid">
        
        {/* Left Column: Flow Steps */}
        <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* STEP 1: ORDER TYPE */}
          <div style={{ backgroundColor: '#FFFDF9', padding: '24px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
              1. HOW DO YOU WANT YOUR ORDER?
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {['DELIVERY', 'PICKUP', 'STORE ORDER'].map((type) => {
                const isSelected = orderType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      border: isSelected ? '2px solid #C85A32' : '1px solid #D1C7BD',
                      backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                      color: isSelected ? '#C85A32' : '#2D1B18',
                      fontWeight: '700',
                      fontSize: '0.88rem',
                      cursor: 'pointer'
                    }}
                  >
                    {type === 'DELIVERY' ? '🚚 Delivery' : type === 'PICKUP' ? '🛍️ Pickup' : '🏪 Store Order'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: DELIVERY ADDRESS (if delivery) */}
          {orderType === 'DELIVERY' && (
            <div style={{ backgroundColor: '#FFFDF9', padding: '24px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
              <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
                2. DELIVERY ADDRESS
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                {userProfile.savedAddresses.map((addr) => (
                  <label
                    key={addr.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: selectedAddressId === addr.id ? '2px solid #C85A32' : '1px solid #E0E0E0',
                      backgroundColor: selectedAddressId === addr.id ? '#FFFDF0' : '#FFF',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      style={{ accentColor: '#C85A32', marginTop: '4px' }}
                    />
                    <div>
                      <strong style={{ display: 'block', color: '#2D1B18', fontSize: '0.9rem' }}>
                        {addr.label} Address
                      </strong>
                      <span style={{ fontSize: '0.85rem', color: '#786C68' }}>
                        {addr.flatNo}, {addr.street}, {addr.area}, {addr.city} - {addr.pincode}
                      </span>
                    </div>
                  </label>
                ))}

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: selectedAddressId === 'new' ? '2px solid #C85A32' : '1px solid #E0E0E0',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddressId === 'new'}
                    onChange={() => setSelectedAddressId('new')}
                    style={{ accentColor: '#C85A32' }}
                  />
                  <strong style={{ fontSize: '0.9rem', color: '#2D1B18' }}>+ Add New Address</strong>
                </label>
              </div>

              {selectedAddressId === 'new' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', backgroundColor: '#FAF6F0', padding: '16px', borderRadius: '12px' }}>
                  <input
                    type="text"
                    placeholder="Flat / House No."
                    value={customAddress.flatNo}
                    onChange={(e) => setCustomAddress({ ...customAddress, flatNo: e.target.value })}
                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }}
                  />
                  <input
                    type="text"
                    placeholder="Street / Building Name"
                    value={customAddress.street}
                    onChange={(e) => setCustomAddress({ ...customAddress, street: e.target.value })}
                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }}
                  />
                  <input
                    type="text"
                    placeholder="Area / Locality"
                    value={customAddress.area}
                    onChange={(e) => setCustomAddress({ ...customAddress, area: e.target.value })}
                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }}
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={customAddress.pincode}
                    onChange={(e) => setCustomAddress({ ...customAddress, pincode: e.target.value })}
                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }}
                  />
                </div>
              )}
            </div>
          )}

          {/* STEP 3: DATE & TIME SLOT SELECTION */}
          <div style={{ backgroundColor: '#FFFDF9', padding: '24px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
              3. SELECT {orderType === 'PICKUP' ? 'PICKUP' : 'DELIVERY'} DATE & TIME
            </h3>

            {/* Dates */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px' }}>
                AVAILABLE DATES (BASED ON STORE CAPACITY):
              </label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {dateOptions.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    disabled={d.isFull}
                    onClick={() => setDeliveryDate(d.value)}
                    style={{
                      padding: '10px 16px',
                      borderRadius: '10px',
                      border: deliveryDate === d.value ? '2px solid #C85A32' : '1px solid #D1C7BD',
                      backgroundColor: d.isFull ? '#FFEBEE' : deliveryDate === d.value ? '#FFF5F2' : '#FFFFFF',
                      color: d.isFull ? '#C62828' : deliveryDate === d.value ? '#C85A32' : '#2D1B18',
                      fontWeight: '700',
                      fontSize: '0.85rem',
                      cursor: d.isFull ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {d.label} {d.isFull && '— FULLY BOOKED'}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px' }}>
                TIME SLOT:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '8px' }}>
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setDeliveryTimeSlot(slot)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: deliveryTimeSlot === slot ? '2px solid #C85A32' : '1px solid #E0E0E0',
                      backgroundColor: deliveryTimeSlot === slot ? '#FFF5F2' : '#FFF',
                      color: deliveryTimeSlot === slot ? '#C85A32' : '#2D1B18',
                      fontWeight: '600',
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* STEP 4: CUSTOMER DETAILS */}
          <div style={{ backgroundColor: '#FFFDF9', padding: '24px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
              4. CUSTOMER DETAILS & SPECIAL REQUEST
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>FULL NAME</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>MOBILE NUMBER</label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>EMAIL ADDRESS</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>ORDER OCCASION</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                >
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Baby Shower">Baby Shower</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Festival">Festival</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>SPECIAL REQUEST / NOTE</label>
                <input
                  type="text"
                  placeholder="e.g. Please keep refrigerated..."
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                />
              </div>
            </div>
          </div>

          {/* STEP 5: PAYMENT GATEWAY SIMULATION */}
          <div style={{ backgroundColor: '#FFFDF9', padding: '24px', borderRadius: '16px', border: '1px solid #F3E8DC' }}>
            <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>
              5. SELECT PAYMENT METHOD
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '10px', marginBottom: '16px' }}>
              {[
                { id: 'UPI', label: '📱 UPI (GPay/PhonePe)' },
                { id: 'CREDIT_CARD', label: '💳 Credit Card' },
                { id: 'DEBIT_CARD', label: '💳 Debit Card' },
                { id: 'NET_BANKING', label: '🏦 Net Banking' },
                { id: 'WALLET', label: '👛 Wallet' }
              ].map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  style={{
                    padding: '12px 8px',
                    borderRadius: '8px',
                    border: paymentMethod === pm.id ? '2px solid #C85A32' : '1px solid #D1C7BD',
                    backgroundColor: paymentMethod === pm.id ? '#FFF5F2' : '#FFF',
                    color: paymentMethod === pm.id ? '#C85A32' : '#2D1B18',
                    fontWeight: '700',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {pm.label}
                </button>
              ))}
            </div>

            {/* Payment Input Demo Simulation */}
            {paymentMethod === 'UPI' && (
              <div style={{ backgroundColor: '#FAF6F0', padding: '14px', borderRadius: '8px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>ENTER VPA / UPI ID:</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD', boxSizing: 'border-box' }}
                />
              </div>
            )}

            {(paymentMethod === 'CREDIT_CARD' || paymentMethod === 'DEBIT_CARD') && (
              <div style={{ backgroundColor: '#FAF6F0', padding: '14px', borderRadius: '8px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '10px' }}>
                <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }} />
                <input type="text" placeholder="MM/YY" defaultValue="11/28" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }} />
                <input type="password" placeholder="CVV" defaultValue="•••" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #D1C7BD' }} />
              </div>
            )}

            <p style={{ fontSize: '0.78rem', color: '#786C68', marginTop: '12px' }}>
              🔒 Simulated Secure Payment Sandbox for Sweet Crust Bakery frontend demo. No actual card charge occurs.
            </p>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            style={{
              width: '100%',
              backgroundColor: '#C85A32',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '14px',
              padding: '16px',
              fontWeight: '800',
              fontSize: '1.1rem',
              cursor: isProcessing ? 'wait' : 'pointer',
              boxShadow: '0 6px 18px rgba(200, 90, 50, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            {isProcessing ? 'Simulating Payment...' : `PAY & PLACE ORDER — ₹${total}`}
          </button>

        </form>

        {/* Right Column: Order Summary Card */}
        <div>
          <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '2px solid #F3E8DC', padding: '24px', sticky: 'top', top: '100px' }}>
            <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18', borderBottom: '1px solid #F3E8DC', paddingBottom: '12px' }}>
              ORDER SUMMARY
            </h3>

            {/* Items Brief */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '240px', overflowY: 'auto' }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#4A3E3B' }}>
                  <div>
                    <strong>{item.name} × {item.quantity}</strong>
                    {item.selectedWeight && <div style={{ fontSize: '0.75rem', color: '#786C68' }}>{item.selectedWeight}</div>}
                  </div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div style={{ borderTop: '1px dashed #D1C7BD', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2E7D32', fontWeight: '700' }}>
                  <span>Discount {appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
                  <span>- ₹{discount}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{orderType === 'DELIVERY' ? 'Delivery Charge' : 'Pickup Fee'}</span>
                <span>{deliveryFee > 0 ? `₹${deliveryFee}` : 'FREE'}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Taxes (5% GST)</span>
                <span>₹{tax}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: '800', color: '#C85A32', borderTop: '2px solid #F3E8DC', paddingTop: '12px', marginTop: '6px' }}>
                <span>FINAL TOTAL</span>
                <span>₹{total}</span>
              </div>
            </div>

            <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#FAF6F0', borderRadius: '10px', fontSize: '0.78rem', color: '#786C68' }}>
              📍 <strong>Store:</strong> {selectedStore.name} ({selectedStore.distance})
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckoutPage;
