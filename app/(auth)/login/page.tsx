"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { auth } from '../../../lib/firebase';

type LoginStep = 'phone' | 'otp';

// Module-level verifier (same pattern as onboarding)
let recaptchaVerifier: RecaptchaVerifier | null = null;

function getRecaptchaVerifier(): RecaptchaVerifier {
  if (recaptchaVerifier) return recaptchaVerifier;
  recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-login', {
    size: 'invisible',
    callback: () => {},
    'expired-callback': () => { recaptchaVerifier = null; },
  });
  return recaptchaVerifier;
}

export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const formatted = phone.startsWith('+') ? phone : `+91${phone}`;

    try {
      const verifier = getRecaptchaVerifier();
      const result = await signInWithPhoneNumber(auth, formatted, verifier);
      setConfirmation(result);
      setStep('otp');
    } catch (err: any) {
      console.error('[Login OTP]', err);
      recaptchaVerifier = null;

      let msg = 'Failed to send OTP. Please try again.';
      if (err.code === 'auth/invalid-phone-number') msg = 'Invalid phone number. Please enter a valid 10-digit number.';
      else if (err.code === 'auth/too-many-requests') msg = 'Too many attempts. Please wait a few minutes.';
      else if (err.message) msg = err.message;
      setError(msg);
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmation) return;
    setLoading(true);
    setError('');

    try {
      const result = await confirmation.confirm(otp);
      const uid = result.user.uid;

      // Fetch role from Supabase profile via API
      const res = await fetch(`/api/get-role?uid=${uid}`);
      const data = await res.json();

      if (data.newUser) {
        // First time user — send to onboarding
        router.push('/onboarding');
        return;
      }

      // Store session
      sessionStorage.setItem('knowffer_uid', uid);
      sessionStorage.setItem('knowffer_role', data.role || 'customer');
      if (data.fullName) sessionStorage.setItem('knowffer_name', data.fullName);

      // Redirect based on role
      if (data.role === 'business') router.push('/dashboard/business');
      else if (data.role === 'admin') router.push('/dashboard/admin');
      else router.push('/dashboard/customer');

    } catch (err: any) {
      console.error('[Login Verify]', err);
      let msg = 'Invalid OTP. Please try again.';
      if (err.code === 'auth/invalid-verification-code') msg = 'Wrong OTP. Please check your SMS.';
      else if (err.code === 'auth/code-expired') msg = 'OTP expired. Please request a new one.';
      else if (err.message) msg = err.message;
      setError(msg);
    }
    setLoading(false);
  };

  const inputStyle: React.CSSProperties = {
    padding: '0.75rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    width: '100%',
    fontSize: '1rem',
  };

  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

      {/* Invisible reCAPTCHA — always in DOM */}
      <div id="recaptcha-login" style={{ position: 'fixed', bottom: 0, right: 0, zIndex: -1 }} />

      <div className="glass animate-fade-in" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          {step === 'phone' ? '📱' : '🔐'}
        </div>
        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.75rem', fontWeight: 800 }}>
          {step === 'phone' ? 'Welcome Back' : 'Enter OTP'}
        </h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.9rem' }}>
          {step === 'phone' ? 'Sign in with your phone number' : `Check SMS sent to +91 ${phone}`}
        </p>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        {/* Step 1: Phone */}
        {step === 'phone' && (
          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'stretch' }}>
              <span style={{
                background: 'rgba(59,130,246,0.1)', border: '1px solid var(--border)',
                borderRight: 'none', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)',
                display: 'flex', alignItems: 'center', padding: '0 0.875rem',
                color: 'var(--secondary)', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0,
              }}>+91</span>
              <input
                type="tel"
                placeholder="9876543210"
                required
                maxLength={10}
                minLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                style={{ ...inputStyle, borderRadius: '0 var(--radius-md) var(--radius-md) 0', borderLeft: 'none' }}
              />
            </div>
            <button type="submit" disabled={loading || phone.length < 10} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              {loading ? 'Sending OTP...' : 'Send OTP →'}
            </button>
          </form>
        )}

        {/* Step 2: OTP */}
        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="text"
              inputMode="numeric"
              placeholder="• • • • • •"
              required
              maxLength={6}
              minLength={6}
              autoFocus
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              style={{ ...inputStyle, letterSpacing: '0.5rem', textAlign: 'center', fontSize: '1.5rem' }}
            />
            <button type="submit" disabled={loading || otp.length < 6} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              {loading ? 'Verifying...' : 'Verify & Sign In →'}
            </button>
            <button type="button" onClick={() => { setStep('phone'); setError(''); setOtp(''); recaptchaVerifier = null; }}
              style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.875rem' }}>
              ← Resend OTP / Change number
            </button>
          </form>
        )}

        <div style={{ marginTop: '2rem', fontSize: '0.875rem' }}>
          New to Knowffer?{' '}
          <a href="/onboarding" style={{ color: 'var(--secondary)', fontWeight: 600 }}>
            Create account
          </a>
        </div>
      </div>
    </div>
  );
}
