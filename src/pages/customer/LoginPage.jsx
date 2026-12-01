import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useBakery } from '../../context/BakeryContext';
import { Sparkles, Phone, Mail, Lock, User, Cake, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const LoginPage = () => {
  const { login, register, isAuthenticated, logout, userProfile } = useBakery();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination after login
  const from = location.state?.from?.pathname || '/';

  // Auth Mode: 'LOGIN_OTP' | 'LOGIN_PASSWORD' | 'SIGNUP'
  const [authMode, setAuthMode] = useState('LOGIN_OTP');

  // Form states
  const [mobile, setMobile] = useState('98765 11111');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState('rahul.s@example.com');
  const [password, setPassword] = useState('••••••••');
  
  // Registration form
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regBirthday, setRegBirthday] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Send Demo OTP
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!mobile || mobile.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setErrorMessage('');
    setTimeout(() => {
      setOtpSent(true);
      setOtp('1234'); // Demo auto-fill
      setLoading(false);
      setSuccessMessage('Demo OTP sent: 1234');
    }, 600);
  };

  // Verify OTP & Login
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp !== '1234') {
      setErrorMessage('Invalid OTP. Please enter demo OTP: 1234');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login({ mobile: `+91 ${mobile}`, name: 'Rahul Sharma', email: 'rahul.s@example.com' });
      setLoading(false);
      setSuccessMessage('Welcome back, Rahul!');
      setTimeout(() => navigate(from, { replace: true }), 800);
    }, 500);
  };

  // Email/Password Login
  const handlePasswordLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setErrorMessage('');
    setTimeout(() => {
      login({ email, name: email.split('@')[0] });
      setLoading(false);
      setSuccessMessage('Login successful!');
      setTimeout(() => navigate(from, { replace: true }), 800);
    }, 500);
  };

  // Sign Up / Registration
  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName || !regPhone || !regEmail) {
      setErrorMessage('Please fill in all required registration fields.');
      return;
    }
    setLoading(true);
    setErrorMessage('');
    setTimeout(() => {
      register({
        name: regName,
        mobile: `+91 ${regPhone}`,
        email: regEmail,
        birthday: regBirthday || '1998-10-15'
      });
      setLoading(false);
      setSuccessMessage('🎉 Account created! +100 Bakery Reward Points credited.');
      setTimeout(() => navigate(from, { replace: true }), 1000);
    }, 600);
  };

  // Social Google Login
  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      login({ name: 'Rahul Sharma (Google)', email: 'rahul.google@example.com' });
      setLoading(false);
      setSuccessMessage('Signed in via Google successfully!');
      setTimeout(() => navigate(from, { replace: true }), 800);
    }, 600);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '36px 16px', backgroundColor: 'var(--color-cream-bg)' }}>
      
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          border: '1px solid #EAE1D7',
          boxShadow: '0 12px 36px rgba(35, 22, 20, 0.08)',
          padding: '28px 26px',
          boxSizing: 'border-box'
        }}
      >
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-terracotta)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              boxShadow: '0 4px 12px rgba(184, 74, 36, 0.3)',
              marginBottom: '10px'
            }}
          >
            🥐
          </div>
          <h1 style={{ fontSize: '1.45rem', margin: '0 0 4px 0', color: 'var(--color-espresso)', fontFamily: 'var(--font-serif)' }}>
            {isAuthenticated ? 'Your Account' : authMode === 'SIGNUP' ? 'Join Sweet Crust Club' : 'Welcome Back'}
          </h1>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-muted)' }}>
            {isAuthenticated
              ? `Currently logged in as ${userProfile.name}`
              : 'Unlock exclusive cake discounts, birthday perks & live order tracking.'}
          </p>
        </div>

        {/* Already Logged In Card */}
        {isAuthenticated ? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ backgroundColor: '#F8F3ED', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
              <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--color-espresso)' }}>{userProfile.name}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-muted)', marginTop: '2px' }}>{userProfile.email}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>{userProfile.mobile}</div>
              
              <div style={{ marginTop: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#FFF8E1', padding: '4px 12px', borderRadius: '12px', border: '1px solid #FFE0B2', fontSize: '0.78rem', color: '#D97706', fontWeight: '700' }}>
                <Sparkles size={14} /> {userProfile.rewardPoints} Reward Points Available
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate('/profile')}
                style={{
                  flex: 1,
                  backgroundColor: 'var(--color-terracotta)',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '10px',
                  borderRadius: '10px',
                  fontWeight: '700',
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                Go to Profile
              </button>
              <button
                onClick={logout}
                style={{
                  backgroundColor: 'transparent',
                  color: '#C62828',
                  border: '1px solid #FFCDD2',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Feedback Alerts */}
            {errorMessage && (
              <div style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '8px 12px', borderRadius: '8px', fontSize: '0.78rem', marginBottom: '16px', border: '1px solid #FFCDD2', fontWeight: '600' }}>
                ⚠️ {errorMessage}
              </div>
            )}

            {successMessage && (
              <div style={{ backgroundColor: '#E8F5E9', color: '#2E7D32', padding: '8px 12px', borderRadius: '8px', fontSize: '0.78rem', marginBottom: '16px', border: '1px solid #C8E6C9', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} /> {successMessage}
              </div>
            )}

            {/* Mode Switcher Tabs */}
            <div style={{ display: 'flex', backgroundColor: '#F5EFE6', padding: '3px', borderRadius: '10px', marginBottom: '18px' }}>
              <button
                type="button"
                onClick={() => { setAuthMode('LOGIN_OTP'); setErrorMessage(''); }}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: authMode === 'LOGIN_OTP' ? '#FFFFFF' : 'transparent',
                  color: authMode === 'LOGIN_OTP' ? 'var(--color-terracotta)' : 'var(--color-muted)',
                  fontWeight: authMode === 'LOGIN_OTP' ? '700' : '600',
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  boxShadow: authMode === 'LOGIN_OTP' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                📱 Mobile OTP
              </button>

              <button
                type="button"
                onClick={() => { setAuthMode('LOGIN_PASSWORD'); setErrorMessage(''); }}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: authMode === 'LOGIN_PASSWORD' ? '#FFFFFF' : 'transparent',
                  color: authMode === 'LOGIN_PASSWORD' ? 'var(--color-terracotta)' : 'var(--color-muted)',
                  fontWeight: authMode === 'LOGIN_PASSWORD' ? '700' : '600',
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  boxShadow: authMode === 'LOGIN_PASSWORD' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                ✉️ Password
              </button>

              <button
                type="button"
                onClick={() => { setAuthMode('SIGNUP'); setErrorMessage(''); }}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: authMode === 'SIGNUP' ? '#FFFFFF' : 'transparent',
                  color: authMode === 'SIGNUP' ? 'var(--color-terracotta)' : 'var(--color-muted)',
                  fontWeight: authMode === 'SIGNUP' ? '700' : '600',
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  boxShadow: authMode === 'SIGNUP' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                ✨ Sign Up
              </button>
            </div>

            {/* TAB 1: Mobile OTP Form */}
            {authMode === 'LOGIN_OTP' && (
              <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '4px' }}>
                    ENTER MOBILE NUMBER:
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border-subtle)', borderRadius: '8px', overflow: 'hidden' }}>
                    <span style={{ padding: '8px 12px', backgroundColor: '#F8F3ED', fontSize: '0.82rem', fontWeight: '700', color: 'var(--color-muted)', borderRight: '1px solid var(--color-border-subtle)' }}>
                      +91
                    </span>
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      value={mobile}
                      disabled={otpSent}
                      onChange={(e) => setMobile(e.target.value)}
                      style={{ flex: 1, padding: '9px 12px', border: 'none', fontSize: '0.86rem', outline: 'none' }}
                      required
                    />
                  </div>
                </div>

                {otpSent && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '4px' }}>
                      ENTER 4-DIGIT OTP (Demo: 1234):
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="1234"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-terracotta)', fontSize: '1rem', letterSpacing: '4px', textAlign: 'center', fontWeight: '800' }}
                      required
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '0.72rem' }}>
                      <span style={{ color: 'var(--color-muted)' }}>Didn't receive code?</span>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        style={{ background: 'none', border: 'none', color: 'var(--color-terracotta)', fontWeight: '700', cursor: 'pointer', padding: 0 }}
                      >
                        Resend OTP
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: 'var(--color-terracotta)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '11px',
                    fontWeight: '700',
                    fontSize: '0.86rem',
                    cursor: loading ? 'wait' : 'pointer',
                    boxShadow: '0 3px 10px rgba(184, 74, 36, 0.3)',
                    marginTop: '4px'
                  }}
                >
                  {loading ? 'Processing...' : otpSent ? 'VERIFY & SIGN IN' : 'SEND LOGIN OTP'}
                </button>
              </form>
            )}

            {/* TAB 2: Email & Password Form */}
            {authMode === 'LOGIN_PASSWORD' && (
              <form onSubmit={handlePasswordLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '4px' }}>
                    EMAIL ADDRESS:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={15} color="#8A7A75" style={{ position: 'absolute', left: '10px', top: '10px' }} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={{ width: '100%', padding: '9px 10px 9px 34px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.84rem' }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '4px' }}>
                    PASSWORD:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} color="#8A7A75" style={{ position: 'absolute', left: '10px', top: '10px' }} />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      style={{ width: '100%', padding: '9px 10px 9px 34px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.84rem' }}
                      required
                    />
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-terracotta)', fontWeight: '600', cursor: 'pointer' }}>
                    Forgot Password?
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: 'var(--color-terracotta)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '11px',
                    fontWeight: '700',
                    fontSize: '0.86rem',
                    cursor: loading ? 'wait' : 'pointer',
                    boxShadow: '0 3px 10px rgba(184, 74, 36, 0.3)',
                    marginTop: '4px'
                  }}
                >
                  {loading ? 'Signing In...' : 'SIGN IN WITH PASSWORD'}
                </button>
              </form>
            )}

            {/* TAB 3: Sign Up Registration Form */}
            {authMode === 'SIGNUP' && (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '3px' }}>
                    FULL NAME:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ananya Deshmukh"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.84rem' }}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '3px' }}>
                      MOBILE:
                    </label>
                    <input
                      type="tel"
                      placeholder="98765 00000"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.84rem' }}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '3px' }}>
                      BIRTHDAY (For 15% OFF):
                    </label>
                    <input
                      type="date"
                      value={regBirthday}
                      onChange={(e) => setRegBirthday(e.target.value)}
                      style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.8rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '700', color: 'var(--color-espresso)', marginBottom: '3px' }}>
                    EMAIL ADDRESS:
                  </label>
                  <input
                    type="email"
                    placeholder="ananya@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid var(--color-border-subtle)', fontSize: '0.84rem' }}
                    required
                  />
                </div>

                <div style={{ backgroundColor: '#FFFDF0', border: '1px solid #FFE0B2', padding: '8px 10px', borderRadius: '8px', fontSize: '0.74rem', color: '#D97706' }}>
                  🎁 <strong>Welcome Gift:</strong> 100 Reward Points (₹10 value) credited instantly!
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: 'var(--color-terracotta)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '11px',
                    fontWeight: '700',
                    fontSize: '0.86rem',
                    cursor: loading ? 'wait' : 'pointer',
                    boxShadow: '0 3px 10px rgba(184, 74, 36, 0.3)',
                    marginTop: '2px'
                  }}
                >
                  {loading ? 'Creating Account...' : 'JOIN & CLAIM 100 POINTS'}
                </button>
              </form>
            )}

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '18px 0 14px 0' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#EAE1D7' }} />
              <span style={{ fontSize: '0.7rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>OR</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#EAE1D7' }} />
            </div>

            {/* Google 1-Click Login Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                color: '#3C4043',
                border: '1px solid #DADCE0',
                borderRadius: '10px',
                padding: '9px 12px',
                fontSize: '0.82rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Continue with Google
            </button>
          </>
        )}

        {/* Security / Privacy reassurance */}
        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.7rem', color: '#9E8E89', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <ShieldCheck size={13} color="#2E7D32" /> Safe & Secure 256-Bit Encrypted Login
        </div>

      </div>

    </div>
  );
};

export default LoginPage;
