"use client";

import { useState, lazy, Suspense } from 'react';
import StampCard from './components/StampCard';
import ShopDirectory from './components/ShopDirectory';
import NotificationTray from './components/NotificationTray';
import HowItWorks from './components/HowItWorks';
import dynamic from 'next/dynamic';

// Dynamically import scanner to avoid SSR issues with camera API
const QrScanner = dynamic(() => import('./components/QrScanner'), { ssr: false });

const STAMPS = [
  { shopName: 'Local Bean Cafe', shopEmoji: '☕', earned: 7, total: 10, reward: 'Free Coffee', deadline: 'Apr 30', color: '#f59e0b' },
  { shopName: 'Spice Garden', shopEmoji: '🍛', earned: 3, total: 8, reward: '20% Off', deadline: 'May 15', color: '#ef4444' },
  { shopName: 'FitFuel Gym', shopEmoji: '💪', earned: 5, total: 6, reward: 'Free Session', deadline: 'May 5', color: '#10b981' },
];

export default function CustomerDashboard() {
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState('');

  // Demo shop coordinates — in production these come from the scanned QR / business DB record
  const DEMO_SHOP_LAT = 12.9716;  // Replace with real shop lat
  const DEMO_SHOP_LNG = 77.5946;  // Replace with real shop lng

  const handleScanResult = (text: string, distanceMeters: number) => {
    setScanResult(text);
    setScanning(false);
    alert(`✅ Scan Verified!\nBusiness: ${text}\nYou are ${Math.round(distanceMeters)}m from the shop.\nYour stamp has been requested — awaiting owner approval.`);
  };

  return (
    <>
      {scanning && (
        <QrScanner
          onResult={handleScanResult}
          onClose={() => setScanning(false)}
          shopLat={DEMO_SHOP_LAT}
          shopLng={DEMO_SHOP_LNG}
        />
      )}

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* ─── Header ─── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>Hey, Rahul 👋</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>You have 3 active reward cards</p>
          </div>
          <NotificationTray />
        </div>

        {/* ─── Scan QR Button ─── */}
        <button
          onClick={() => setScanning(true)}
          style={{
            width: '100%', padding: '1.25rem', borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, #E9631A 0%, #c9521a 100%)',
            border: 'none', cursor: 'pointer', marginBottom: '2rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
            color: 'white', fontWeight: 700, fontSize: '1.1rem',
            boxShadow: '0 8px 25px rgba(233,99,26,0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
          <span style={{ fontSize: '1.5rem' }}>📷</span>
          Scan Shop QR Code to Earn Points
        </button>

        {/* ─── My Stamp Cards ─── */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>My Reward Cards</h2>
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
            {STAMPS.map((s, i) => (
              <StampCard key={i} {...s} />
            ))}
          </div>
        </section>

        {/* ─── How It Works ─── */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>How Knowffer Works</h2>
          <HowItWorks />
        </section>

        {/* ─── Discover Other Shops ─── */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Discover Knowffer Shops Nearby</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', cursor: 'pointer' }}>View all →</span>
          </div>
          <ShopDirectory />
        </section>

      </div>
    </>
  );
}
