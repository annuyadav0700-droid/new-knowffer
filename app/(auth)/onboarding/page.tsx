"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { auth } from '../../../lib/firebase';
import styles from './onboarding.module.css';

type Step = 'role' | 'details' | 'otp';
type Role = 'customer' | 'business';

const ROLES = [
  {
    id: 'customer' as Role,
    icon: '👤',
    title: "I'm a Customer",
    desc: 'Earn stamps and unlock rewards at local shops near you.',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #1d4ed8, #06b6d4)',
    perks: ['Stamp cards at local shops', 'Redeem rewards & offers', 'GPS-verified visits'],
  },
  {
    id: 'business' as Role,
    icon: '🏬',
    title: "I'm a Business Owner",
    desc: 'Grow loyal customers, publish offers, and track your footfall.',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #6d28d9, #ec4899)',
    perks: ['Custom loyalty stamp cards', 'Daily offer publishing', 'Real-time analytics'],
  },
];

// One global reCAPTCHA verifier (reset-safe)
let recaptchaVerifier: RecaptchaVerifier | null = null;

function getRecaptchaVerifier(): RecaptchaVerifier {
  if (recaptchaVerifier) return recaptchaVerifier;
  recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
    size: 'invisible',
    callback: () => {},
    'expired-callback': () => {
      recaptchaVerifier = null;
    },
  });
  return recaptchaVerifier;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('role');
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);

  const selectedRole = ROLES.find((r) => r.id === role);

  const handleSelectRole = (r: Role) => {
    setRole(r);
    setStep('details');
    setError('');
  };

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
      console.error('[Firebase OTP Send]', err);

      // Reset verifier on error so next attempt gets a fresh one
      recaptchaVerifier = null;

      // Show user-friendly error messages
      let msg = 'Failed to send OTP. Please try again.';
      if (err.code === 'auth/invalid-phone-number') {
        msg = 'Invalid phone number. Please enter a valid 10-digit number.';
      } else if (err.code === 'auth/too-many-requests') {
        msg = 'Too many attempts. Please wait a few minutes and try again.';
      } else if (err.code === 'auth/quota-exceeded') {
        msg = 'SMS quota exceeded. Please try again later.';
      } else if (err.code === 'auth/captcha-check-failed') {
        msg = 'reCAPTCHA check failed. Please refresh the page and try again.';
      } else if (err.message) {
        msg = err.message;
      }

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
      // 1. Verify OTP with Firebase
      const result = await confirmation.confirm(otp);
      const uid = result.user.uid;

      // 2. Create profile + wallet in Supabase via API route
      const res = await fetch('/api/create-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid,
          fullName: name,
          phone: phone.startsWith('+') ? phone : `+91${phone}`,
          role,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create profile');
      }

      // 3. Save auth info in sessionStorage for dashboard use
      sessionStorage.setItem('knowffer_uid', uid);
      sessionStorage.setItem('knowffer_role', role!);
      sessionStorage.setItem('knowffer_name', name);
      sessionStorage.setItem('knowffer_phone', phone.startsWith('+') ? phone : `+91${phone}`);

      // 4. Redirect based on role
      router.push(role === 'business' ? '/dashboard/business' : '/dashboard/customer');

    } catch (err: any) {
      console.error('[Firebase OTP Verify]', err);
      let msg = 'Invalid OTP. Please try again.';
      if (err.code === 'auth/invalid-verification-code') {
        msg = 'Wrong OTP code. Please check and try again.';
      } else if (err.code === 'auth/code-expired') {
        msg = 'OTP has expired. Please request a new one.';
      } else if (err.message) {
        msg = err.message;
      }
      setError(msg);
    }
    setLoading(false);
  };

  return (
    <div className={styles.wrapper}>

      {/* ── Invisible reCAPTCHA anchor — always in DOM ── */}
      <div id="recaptcha-container" style={{ position: 'fixed', bottom: 0, right: 0, zIndex: -1 }} />

      <div className={step === 'role' ? styles.cardWide : styles.card}>

        {/* Logo */}
        <div className={styles.logo}>Know<span>ffer</span></div>
        <p className={styles.subtitle}>
          {step === 'role' ? 'Who are you joining as today?' : `Joining as ${selectedRole?.title}`}
        </p>

        {/* ─── STEP 1: Role Selection ─── */}
        {step === 'role' && (
          <div className={styles.roleGrid}>
            {ROLES.map((r) => (
              <button
                key={r.id}
                onClick={() => handleSelectRole(r.id)}
                className={styles.roleCard}
                style={{ '--role-color': r.color, '--role-gradient': r.gradient } as any}
              >
                <div className={styles.roleCardInner}>
                  <div className={styles.roleIcon}>{r.icon}</div>
                  <h3 className={styles.roleTitle}>{r.title}</h3>
                  <p className={styles.roleDesc}>{r.desc}</p>
                  <ul className={styles.rolePerks}>
                    {r.perks.map((p, i) => (
                      <li key={i}><span style={{ color: r.color }}>✓</span> {p}</li>
                    ))}
                  </ul>
                  <div className={styles.roleCta} style={{ background: r.gradient }}>
                    Get Started →
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* ─── STEP 2: Details ─── */}
        {step === 'details' && (
          <>
            <div className={styles.roleBadge} style={{
              background: `${selectedRole?.color}22`,
              borderColor: `${selectedRole?.color}44`,
              color: selectedRole?.color,
            }}>
              {selectedRole?.icon} {selectedRole?.title}
            </div>
            <h2 className={styles.heading}>Let's get you started</h2>
            {error && <div className={styles.error}>{error}</div>}
            <form onSubmit={handleSendOtp} className={styles.form}>
              <div className={styles.field}>
                <label>{role === 'business' ? 'Owner Full Name' : 'Your Full Name'}</label>
                <input
                  type="text"
                  placeholder={role === 'business' ? 'e.g. Arjun Mehta' : 'e.g. Rahul Sharma'}
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label>Phone Number</label>
                <div className={styles.phoneRow}>
                  <span className={styles.prefix}>+91</span>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    required
                    maxLength={10}
                    minLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>
              <button
                type="submit"
                className={styles.btn}
                disabled={loading || phone.length < 10}
                style={{ background: selectedRole?.gradient }}
              >
                {loading ? 'Sending OTP...' : 'Send OTP →'}
              </button>
              <button type="button" className={styles.link} onClick={() => { setStep('role'); setError(''); }}>
                ← Change role
              </button>
            </form>
          </>
        )}

        {/* ─── STEP 3: OTP ─── */}
        {step === 'otp' && (
          <>
            <div className={styles.roleBadge} style={{
              background: `${selectedRole?.color}22`,
              borderColor: `${selectedRole?.color}44`,
              color: selectedRole?.color,
            }}>
              {selectedRole?.icon} {selectedRole?.title}
            </div>
            <h2 className={styles.heading}>Enter OTP</h2>
            <p className={styles.hint}>
              We sent a 6-digit code to <strong>+91 {phone}</strong>
            </p>
            {error && <div className={styles.error}>{error}</div>}
            <form onSubmit={handleVerifyOtp} className={styles.form}>
              <div className={styles.field}>
                <label>One-Time Password</label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="• • • • • •"
                  required
                  maxLength={6}
                  minLength={6}
                  value={otp}
                  autoFocus
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  style={{ letterSpacing: '0.5rem', textAlign: 'center', fontSize: '1.5rem' }}
                />
              </div>
              <button
                type="submit"
                className={styles.btn}
                disabled={loading || otp.length < 6}
                style={{ background: selectedRole?.gradient }}
              >
                {loading ? 'Verifying...' : 'Verify & Enter →'}
              </button>
              <button
                type="button"
                className={styles.link}
                onClick={() => { setStep('details'); setError(''); setOtp(''); recaptchaVerifier = null; }}
              >
                ← Resend OTP / Change number
              </button>
            </form>
          </>
        )}

        <p className={styles.loginHint}>
          Already have an account?{' '}
          <a href="/login" style={{ color: selectedRole?.color || '#3b82f6' }}>
            Log in
          </a>
        </p>

      </div>
    </div>
  );
}
