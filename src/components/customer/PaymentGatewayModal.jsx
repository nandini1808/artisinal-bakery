import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  X,
  CreditCard,
  QrCode,
  Building2,
  Wallet,
  Truck,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const TOP_BANKS = [
  { id: 'HDFC', name: 'HDFC Bank', icon: '🏦' },
  { id: 'SBI', name: 'State Bank of India', icon: '🏛️' },
  { id: 'ICICI', name: 'ICICI Bank', icon: '🏢' },
  { id: 'AXIS', name: 'Axis Bank', icon: '🏦' },
  { id: 'KOTAK', name: 'Kotak Mahindra', icon: '🏛️' }
];

const OTHER_BANKS = [
  'Bank of Baroda',
  'Canara Bank',
  'Punjab National Bank',
  'IndusInd Bank',
  'Yes Bank',
  'Union Bank of India',
  'IDBI Bank',
  'Federal Bank'
];

const WALLETS = [
  { id: 'PAYTM', name: 'Paytm Wallet', balance: '₹ 1,840.00' },
  { id: 'PHONEPE', name: 'PhonePe Wallet', balance: '₹ 620.00' },
  { id: 'AMAZON', name: 'Amazon Pay Balance', balance: '₹ 2,350.00' },
  { id: 'MOBIKWIK', name: 'MobiKwik', balance: '₹ 450.00' }
];

const PaymentGatewayModal = ({ isOpen, onClose, amount, orderDetails, onPaymentSuccess }) => {
  // Active Tab: 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET' | 'COD'
  const [activeTab, setActiveTab] = useState('UPI');

  // Form states
  const [upiId, setUpiId] = useState('rahul.sharma@okaxis');
  const [upiApp, setUpiApp] = useState('gpay');
  const [cardNumber, setCardNumber] = useState('4532 8821 9044 1289');
  const [cardHolder, setCardHolder] = useState('RAHUL SHARMA');
  const [cardExpiry, setCardExpiry] = useState('11/28');
  const [cardCvv, setCardCvv] = useState('842');
  const [saveCard, setSaveCard] = useState(true);

  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('PAYTM');

  // Processing state: 'IDLE' | 'PROCESSING' | 'SUCCESS' | 'ERROR'
  const [paymentState, setPaymentState] = useState('IDLE');
  const [processStep, setProcessStep] = useState(1);
  const [txnId, setTxnId] = useState('');

  // Countdown timer for UPI QR
  const [timeLeft, setTimeLeft] = useState(299); // 5 mins

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Detect card brand
  const getCardBrand = (num) => {
    const clean = num.replace(/\s+/g, '');
    if (clean.startsWith('4')) return 'VISA';
    if (/^(5[1-5]|2[2-7])/.test(clean)) return 'MASTERCARD';
    if (/^(60|65|81|82)/.test(clean)) return 'RUPAY';
    return 'CARD';
  };

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  const handlePay = () => {
    setPaymentState('PROCESSING');
    setProcessStep(1);

    const generatedTxn = `pay_SCB_${Date.now().toString().slice(-6)}${Math.floor(1000 + Math.random() * 9000)}`;
    setTxnId(generatedTxn);

    // Simulated 3-stage bank authorization
    setTimeout(() => {
      setProcessStep(2);
      setTimeout(() => {
        setProcessStep(3);
        setTimeout(() => {
          setPaymentState('SUCCESS');
          setTimeout(() => {
            onPaymentSuccess({
              transactionId: generatedTxn,
              paymentMethod: activeTab,
              gateway: 'SweetCrust Razorpay Gateway',
              amountPaid: amount
            });
          }, 1200);
        }, 800);
      }, 900);
    }, 800);
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 10, 9, 0.72)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '760px',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '92vh',
          border: '1px solid #EAE1D7'
        }}
      >
        {/* Gateway Header */}
        <div
          style={{
            backgroundColor: '#211311',
            color: '#FAF6F0',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: '#B84A24',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 3px 8px rgba(184, 74, 36, 0.4)'
              }}
            >
              🥐
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: '800', fontSize: '1.05rem', letterSpacing: '-0.01em' }}>
                  Sweet Crust Patisserie
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(46, 125, 50, 0.25)',
                    color: '#81C784',
                    padding: '2px 7px',
                    borderRadius: '10px',
                    fontSize: '0.66rem',
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px'
                  }}
                >
                  <ShieldCheck size={11} /> Verified Merchant
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D6C8BF' }}>
                Order #{orderDetails?.id || 'BAK-NEW'} • 256-Bit SSL Encrypted Payment
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.68rem', color: '#B5A59D', display: 'block', textTransform: 'uppercase' }}>Amount to Pay</span>
              <strong style={{ fontSize: '1.25rem', color: '#E59F54', fontWeight: '800' }}>
                ₹{amount}
              </strong>
            </div>

            {paymentState === 'IDLE' && (
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FAF6F0',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* PROCESSING & SUCCESS OVERLAY */}
        {paymentState === 'PROCESSING' && (
          <div style={{ padding: '60px 24px', textAlign: 'center', minHeight: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                border: '4px solid #F5EFE6',
                borderTopColor: '#B84A24',
                animation: 'spin 1s linear infinite',
                marginBottom: '24px'
              }}
            />
            <h2 style={{ fontSize: '1.35rem', color: '#231614', margin: '0 0 10px 0', fontFamily: 'var(--font-serif)' }}>
              Contacting Payment Gateway...
            </h2>
            <div style={{ maxWidth: '360px', margin: '0 auto', fontSize: '0.86rem', color: '#73615D' }}>
              {processStep === 1 && 'Initiating handshake with Bank Authorization Server...'}
              {processStep === 2 && 'Verifying 3D-Secure credentials & OTP signature...'}
              {processStep === 3 && 'Payment authorized! Generating transaction receipt...'}
            </div>
            <div style={{ marginTop: '20px', fontSize: '0.74rem', color: '#9E8E89' }}>
              🔒 Please do not close or refresh this window.
            </div>
          </div>
        )}

        {paymentState === 'SUCCESS' && (
          <div style={{ padding: '50px 24px', textAlign: 'center', minHeight: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                backgroundColor: '#E8F5E9',
                color: '#2E7D32',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                boxShadow: '0 6px 20px rgba(46, 125, 50, 0.25)'
              }}
            >
              <CheckCircle2 size={46} />
            </div>
            <h2 style={{ fontSize: '1.5rem', color: '#2E7D32', margin: '0 0 6px 0', fontFamily: 'var(--font-serif)', fontWeight: '800' }}>
              Payment Successful!
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#555', margin: '0 0 18px 0' }}>
              ₹{amount} successfully paid to Sweet Crust Patisserie.
            </p>
            <div style={{ backgroundColor: '#F8F3ED', padding: '10px 18px', borderRadius: '10px', fontSize: '0.8rem', color: '#231614', display: 'inline-block' }}>
              Transaction Ref: <strong>{txnId}</strong>
            </div>
            <div style={{ marginTop: '20px', fontSize: '0.78rem', color: '#8A7A75' }}>
              Redirecting to order confirmation...
            </div>
          </div>
        )}

        {/* NORMAL PAYMENT CONTENT */}
        {paymentState === 'IDLE' && (
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', flex: 1, minHeight: '430px' }} className="payment-gateway-body">
            
            {/* Left Nav Tabs */}
            <div style={{ backgroundColor: '#F8F3ED', borderRight: '1px solid #EAE1D7', padding: '16px 8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[
                { id: 'UPI', label: 'UPI / QR Code', icon: <QrCode size={17} />, badge: 'Fastest' },
                { id: 'CARD', label: 'Cards (Credit / Debit)', icon: <CreditCard size={17} />, badge: null },
                { id: 'NETBANKING', label: 'Net Banking', icon: <Building2 size={17} />, badge: null },
                { id: 'WALLET', label: 'Wallets', icon: <Wallet size={17} />, badge: null },
                { id: 'COD', label: 'Cash on Delivery', icon: <Truck size={17} />, badge: null }
              ].map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '11px 12px',
                      borderRadius: '10px',
                      border: 'none',
                      backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                      color: isSelected ? '#B84A24' : '#574643',
                      fontWeight: isSelected ? '700' : '600',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      boxShadow: isSelected ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: isSelected ? '#B84A24' : '#8A7A75' }}>{tab.icon}</span>
                      <span>{tab.label}</span>
                    </div>
                    {tab.badge && (
                      <span style={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontSize: '0.62rem', fontWeight: '800', padding: '2px 5px', borderRadius: '6px' }}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div style={{ marginTop: 'auto', padding: '12px 10px', borderTop: '1px solid #EAE1D7', fontSize: '0.7rem', color: '#8A7A75' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '2px', fontWeight: '700', color: '#2E7D32' }}>
                  <ShieldCheck size={13} /> 100% Safe Payments
                </div>
                <span>PCI-DSS Level 1 Compliant</span>
              </div>
            </div>

            {/* Right Tab Content */}
            <div style={{ padding: '24px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflowY: 'auto' }}>
              
              {/* TAB 1: UPI / QR CODE */}
              {activeTab === 'UPI' && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#231614', fontWeight: '700' }}>
                        Scan UPI QR & Pay Instantly
                      </h3>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#73615D' }}>
                        Use Google Pay, PhonePe, Paytm, BHIM, or any banking app.
                      </p>
                    </div>
                    <div style={{ backgroundColor: '#FFF3E0', color: '#D97706', padding: '4px 8px', borderRadius: '8px', fontSize: '0.74rem', fontWeight: '800' }}>
                      ⏱️ {formatTimer(timeLeft)}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: '20px', alignItems: 'center', backgroundColor: '#FAF6F0', padding: '16px', borderRadius: '14px', border: '1px solid #EAE1D7', marginBottom: '18px' }}>
                    {/* Simulated Dynamic UPI QR SVG */}
                    <div style={{ backgroundColor: '#FFFFFF', padding: '10px', borderRadius: '12px', border: '1px solid #D6C8BF', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                      <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
                        {/* QR Corners */}
                        <rect x="10" y="10" width="34" height="34" rx="4" fill="#211311" />
                        <rect x="16" y="16" width="22" height="22" rx="2" fill="#FFFFFF" />
                        <rect x="22" y="22" width="10" height="10" rx="1" fill="#B84A24" />

                        <rect x="96" y="10" width="34" height="34" rx="4" fill="#211311" />
                        <rect x="102" y="16" width="22" height="22" rx="2" fill="#FFFFFF" />
                        <rect x="108" y="22" width="10" height="10" rx="1" fill="#B84A24" />

                        <rect x="10" y="96" width="34" height="34" rx="4" fill="#211311" />
                        <rect x="16" y="102" width="22" height="22" rx="2" fill="#FFFFFF" />
                        <rect x="22" y="108" width="10" height="10" rx="1" fill="#B84A24" />

                        {/* QR Pattern Blocks */}
                        <rect x="52" y="14" width="8" height="8" fill="#211311" />
                        <rect x="68" y="14" width="14" height="8" fill="#211311" />
                        <rect x="52" y="28" width="16" height="8" fill="#211311" />
                        <rect x="76" y="28" width="8" height="16" fill="#211311" />
                        <rect x="52" y="44" width="8" height="14" fill="#211311" />
                        <rect x="68" y="44" width="18" height="8" fill="#211311" />

                        <rect x="14" y="52" width="26" height="8" fill="#211311" />
                        <rect x="14" y="68" width="12" height="18" fill="#211311" />
                        <rect x="34" y="68" width="8" height="18" fill="#211311" />

                        <rect x="96" y="52" width="18" height="8" fill="#211311" />
                        <rect x="122" y="52" width="8" height="24" fill="#211311" />
                        <rect x="96" y="68" width="16" height="14" fill="#211311" />

                        {/* Center Logo */}
                        <circle cx="70" cy="70" r="16" fill="#B84A24" />
                        <text x="70" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">SCB</text>

                        {/* Bottom pattern */}
                        <rect x="52" y="96" width="12" height="12" fill="#211311" />
                        <rect x="72" y="96" width="16" height="8" fill="#211311" />
                        <rect x="52" y="116" width="20" height="14" fill="#211311" />
                        <rect x="80" y="112" width="8" height="18" fill="#211311" />
                        <rect x="96" y="96" width="14" height="14" fill="#211311" />
                        <rect x="118" y="96" width="12" height="12" fill="#211311" />
                        <rect x="100" y="118" width="30" height="12" fill="#211311" />
                      </svg>
                      <div style={{ fontSize: '0.66rem', fontWeight: '700', color: '#231614', marginTop: '4px' }}>
                        Scan & Pay ₹{amount}
                      </div>
                    </div>

                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#574643', display: 'block', marginBottom: '6px' }}>
                        POPULAR UPI APPS:
                      </span>
                      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                        {[
                          { id: 'gpay', label: 'Google Pay', bg: '#4285F4' },
                          { id: 'phonepe', label: 'PhonePe', bg: '#5F259F' },
                          { id: 'paytm', label: 'Paytm UPI', bg: '#00BAF2' },
                          { id: 'bhim', label: 'BHIM UPI', bg: '#00796B' }
                        ].map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setUpiApp(app.id)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: '8px',
                              border: upiApp === app.id ? `2px solid ${app.bg}` : '1px solid #D6C8BF',
                              backgroundColor: upiApp === app.id ? '#FFFFFF' : '#F5EFE6',
                              color: upiApp === app.id ? app.bg : '#574643',
                              fontSize: '0.74rem',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                          >
                            {app.label}
                          </button>
                        ))}
                      </div>

                      <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#574643', display: 'block', marginBottom: '4px' }}>
                        OR ENTER UPI ID:
                      </span>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="username@bank"
                          style={{
                            flex: 1,
                            padding: '8px 10px',
                            borderRadius: '8px',
                            border: '1px solid #D6C8BF',
                            fontSize: '0.82rem'
                          }}
                        />
                        <button
                          type="button"
                          onClick={handlePay}
                          style={{
                            backgroundColor: '#2E7D32',
                            color: '#FFF',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '8px 12px',
                            fontSize: '0.76rem',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          Verify & Pay
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CREDIT / DEBIT CARDS */}
              {activeTab === 'CARD' && (
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: '#231614', fontWeight: '700' }}>
                    Credit / Debit Card
                  </h3>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.78rem', color: '#73615D' }}>
                    Visa, MasterCard, RuPay and Maestro cards accepted.
                  </p>

                  {/* Card Visual Preview */}
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #241412 0%, #3D1F1A 100%)',
                      color: '#FAF6F0',
                      borderRadius: '14px',
                      padding: '16px 20px',
                      marginBottom: '16px',
                      boxShadow: '0 8px 20px rgba(35, 20, 18, 0.25)',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <span style={{ fontSize: '0.78rem', letterSpacing: '1px', fontWeight: '700', color: '#E59F54' }}>
                        SWEET CRUST SECURE CARD
                      </span>
                      <span style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>
                        {getCardBrand(cardNumber)}
                      </span>
                    </div>

                    <div style={{ fontSize: '1.15rem', letterSpacing: '2.5px', fontFamily: 'monospace', marginBottom: '14px', fontWeight: '700' }}>
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '0.72rem' }}>
                      <div>
                        <span style={{ display: 'block', color: '#B5A59D', fontSize: '0.62rem' }}>CARD HOLDER</span>
                        <strong style={{ fontSize: '0.8rem', letterSpacing: '0.5px' }}>{cardHolder || 'CARDHOLDER NAME'}</strong>
                      </div>
                      <div>
                        <span style={{ display: 'block', color: '#B5A59D', fontSize: '0.62rem' }}>EXPIRES</span>
                        <strong style={{ fontSize: '0.8rem' }}>{cardExpiry || 'MM/YY'}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Inputs */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '700', color: '#574643', marginBottom: '3px' }}>
                        CARD NUMBER:
                      </label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="4532 0000 0000 0000"
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.84rem' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '10px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '700', color: '#574643', marginBottom: '3px' }}>
                          CARDHOLDER NAME:
                        </label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                          placeholder="NAME ON CARD"
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.84rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '700', color: '#574643', marginBottom: '3px' }}>
                          EXPIRY:
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.84rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '700', color: '#574643', marginBottom: '3px' }}>
                          CVV:
                        </label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.84rem' }}
                        />
                      </div>
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#574643', cursor: 'pointer', marginTop: '2px' }}>
                      <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} style={{ accentColor: '#B84A24' }} />
                      Save this card securely as per RBI guidelines.
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 3: NET BANKING */}
              {activeTab === 'NETBANKING' && (
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: '#231614', fontWeight: '700' }}>
                    Net Banking
                  </h3>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.78rem', color: '#73615D' }}>
                    Select your bank to redirect to the secure bank login portal.
                  </p>

                  <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#574643', display: 'block', marginBottom: '8px' }}>
                    POPULAR BANKS:
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px', marginBottom: '16px' }}>
                    {TOP_BANKS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBank(b.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: selectedBank === b.id ? '2px solid #B84A24' : '1px solid #D6C8BF',
                          backgroundColor: selectedBank === b.id ? '#FFF5F2' : '#FFFFFF',
                          color: selectedBank === b.id ? '#B84A24' : '#231614',
                          fontWeight: '700',
                          fontSize: '0.78rem',
                          cursor: 'pointer'
                        }}
                      >
                        <span>{b.icon}</span>
                        <span>{b.name}</span>
                      </button>
                    ))}
                  </div>

                  <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#574643', display: 'block', marginBottom: '4px' }}>
                    ALL OTHER BANKS:
                  </span>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D6C8BF', fontSize: '0.84rem' }}
                  >
                    <option value="">Select a Bank...</option>
                    {OTHER_BANKS.map((ob) => (
                      <option key={ob} value={ob}>{ob}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* TAB 4: WALLETS */}
              {activeTab === 'WALLET' && (
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: '#231614', fontWeight: '700' }}>
                    Digital Wallets
                  </h3>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.78rem', color: '#73615D' }}>
                    Pay using your linked wallet balance for 1-click checkout.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {WALLETS.map((w) => (
                      <label
                        key={w.id}
                        onClick={() => setSelectedWallet(w.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: selectedWallet === w.id ? '2px solid #B84A24' : '1px solid #EAE1D7',
                          backgroundColor: selectedWallet === w.id ? '#FFF5F2' : '#FFFFFF',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <input
                            type="radio"
                            name="wallet"
                            checked={selectedWallet === w.id}
                            onChange={() => setSelectedWallet(w.id)}
                            style={{ accentColor: '#B84A24' }}
                          />
                          <strong style={{ fontSize: '0.84rem', color: '#231614' }}>{w.name}</strong>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: '#2E7D32', fontWeight: '700' }}>
                          Balance: {w.balance}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: CASH ON DELIVERY */}
              {activeTab === 'COD' && (
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: '#231614', fontWeight: '700' }}>
                    Cash on Delivery / Pickup
                  </h3>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.78rem', color: '#73615D' }}>
                    Pay cash or card when your fresh bakery order is delivered.
                  </p>

                  <div style={{ backgroundColor: '#FAF6F0', border: '1px solid #EAE1D7', padding: '16px', borderRadius: '12px', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <Truck size={22} color="#B84A24" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <strong style={{ fontSize: '0.88rem', color: '#231614', display: 'block', marginBottom: '4px' }}>
                          Cash Collection at Doorstep: ₹{amount}
                        </strong>
                        <p style={{ margin: 0, fontSize: '0.76rem', color: '#73615D', lineHeight: '1.4' }}>
                          Our delivery partner carries change and a portable POS machine supporting UPI QR & Cards at delivery.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.72rem', color: '#8A7A75' }}>
                    ℹ️ For custom sculpted cakes above ₹1,500, an advance token of 20% is recommended.
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div style={{ marginTop: '20px', borderTop: '1px solid #EAE1D7', paddingTop: '16px' }}>
                <button
                  type="button"
                  onClick={handlePay}
                  style={{
                    width: '100%',
                    backgroundColor: '#B84A24',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '13px',
                    fontWeight: '800',
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(184, 74, 36, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.15s'
                  }}
                >
                  <Lock size={15} />
                  <span>
                    {activeTab === 'COD' ? `CONFIRM ORDER (PAY ₹${amount} ON DELIVERY)` : `PAY SECURELY ₹${amount}`}
                  </span>
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default PaymentGatewayModal;
