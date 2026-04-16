"use client";

import { useState } from 'react';
import SubscriptionGate from './components/SubscriptionGate';
import ProfileSetup from './components/ProfileSetup';
import StaticQR from './components/StaticQR';
import OfferPublisher from './components/OfferPublisher';
import ApprovalQueue from './components/ApprovalQueue';

type Step = 'subscribe' | 'profile' | 'dashboard';

interface ProfileData {
  shopName: string; ownerName: string; phone: string; location: string;
  category: string; openTime: string; closeTime: string; bio: string;
  coverImage: string; profileImage: string;
}

const IMPACT_STATS = [
  { icon: '👥', label: 'Total Customers', value: '248', sub: 'All time' },
  { icon: '📅', label: "Today's Visitors", value: '34', sub: 'Last 24h' },
  { icon: '⭐', label: 'Stamps Issued', value: '1,840', sub: 'This month' },
  { icon: '🎁', label: 'Rewards Redeemed', value: '62', sub: 'This month' },
];

const HOW_IT_HELPS = [
  { icon: '🔁', title: 'Brings Customers Back', desc: 'Customers with a stamp card return 40% more often than walk-ins.' },
  { icon: '📣', title: 'Free Word-of-Mouth', desc: 'Customers who earn rewards tell friends. Your Knowffer listing is shareable.' },
  { icon: '📊', title: 'You Own the Data', desc: 'See exactly who visits, when, and how often — no guessing.' },
  { icon: '🚫', title: 'Zero Fake Stamps', desc: 'Our cashier-verified system means every stamp is a real visit.' },
];

export default function BusinessDashboard() {
  const [step, setStep] = useState<Step>('subscribe');
  const [profile, setProfile] = useState<ProfileData | null>(null);

  if (step === 'subscribe') {
    return <SubscriptionGate onSubscribe={() => setStep('profile')} />;
  }

  if (step === 'profile') {
    return <ProfileSetup onComplete={(p) => { setProfile(p); setStep('dashboard'); }} />;
  }

  // ─── Main Dashboard ───
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', animation: 'fadeIn 0.4s ease-out' }}>

      {/* ─── Business Profile Header (Instagram-style) ─── */}
      <div style={{ borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '2rem' }}>
        {/* Cover */}
        <div style={{
          height: '180px', background: profile?.coverImage
            ? `url(${profile.coverImage}) center/cover`
            : 'linear-gradient(135deg, #1e3a5f 0%, #3b82f6 100%)'
        }} />
        {/* Profile info row */}
        <div style={{ padding: '0 1.5rem 1.5rem', background: 'var(--surface)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '-45px', marginBottom: '1rem' }}>
            <div style={{
              width: '90px', height: '90px', borderRadius: '50%', border: '4px solid var(--surface)',
              background: profile?.profileImage ? `url(${profile.profileImage}) center/cover` : '#1e293b',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', overflow: 'hidden'
            }}>
              {!profile?.profileImage && '🏬'}
            </div>
            <button onClick={() => setStep('profile')} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}>
              Edit Profile
            </button>
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.4rem' }}>{profile?.shopName || 'My Shop'}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '0.2rem' }}>{profile?.category}</div>
          <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <span>👤 {profile?.ownerName}</span>
            <span>📞 {profile?.phone}</span>
            <span>📍 {profile?.location}</span>
            <span>🕐 {profile?.openTime} – {profile?.closeTime}</span>
          </div>
          {profile?.bio && <p style={{ marginTop: '0.75rem', fontSize: '0.9rem', lineHeight: 1.5 }}>{profile.bio}</p>}
        </div>
      </div>

      {/* ─── Impact Analytics ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {IMPACT_STATS.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1rem', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{s.icon}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{s.value}</div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.label}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ─── Main Grid: QR + Approvals ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <StaticQR businessId="biz-12345" shopName={profile?.shopName || 'My Shop'} />
        <ApprovalQueue />
      </div>

      {/* ─── Offer Publisher ─── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1.25rem', padding: '1.5rem', marginBottom: '2rem' }}>
        <OfferPublisher />
      </div>

      {/* ─── How Knowffer Helps ─── */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Why Knowffer Works for You</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {HOW_IT_HELPS.map((h, i) => (
            <div key={i} style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '1rem', padding: '1.25rem',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{h.icon}</div>
              <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>{h.title}</div>
              <div style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.5 }}>{h.desc}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
