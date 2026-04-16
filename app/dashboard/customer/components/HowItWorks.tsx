"use client";

import { useState } from 'react';

const STEPS = [
  {
    step: '01',
    emoji: '🏬',
    title: 'Walk into a Knowffer shop',
    desc: 'Find any local business with the Knowffer sticker at the entrance or on the counter.',
    bg: '#3b82f6',
  },
  {
    step: '02',
    emoji: '📷',
    title: 'Scan the cashier QR code',
    desc: 'Use the camera scanner in this app to scan the shop\'s physical QR code that sits on their counter.',
    bg: '#8b5cf6',
  },
  {
    step: '03',
    emoji: '💰',
    title: 'Cashier verifies your purchase',
    desc: 'The cashier enters your verified purchase amount — no fake visits, no fraud. 100% secure.',
    bg: '#10b981',
  },
  {
    step: '04',
    emoji: '🎁',
    title: 'Collect stamps & redeem rewards',
    desc: 'Every visit adds a stamp. Fill your card to unlock free rewards — coffees, discounts, desserts and more!',
    bg: '#f59e0b',
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <div style={{ background: 'var(--surface)', borderRadius: '1.25rem', border: '1px solid var(--border)', overflow: 'hidden' }}>
      {/* Step tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            flex: 1, padding: '0.75rem', border: 'none', cursor: 'pointer', background: 'none',
            borderBottom: active === i ? `3px solid ${s.bg}` : '3px solid transparent',
            transition: 'all 0.2s', fontWeight: active === i ? 700 : 400,
            color: active === i ? s.bg : '#64748b', fontSize: '0.8rem'
          }}>
            Step {s.step}
          </button>
        ))}
      </div>

      {/* Active step content */}
      <div style={{ padding: '2rem', textAlign: 'center', animation: 'fadeIn 0.3s ease-out' }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: `${STEPS[active].bg}22`, border: `2px solid ${STEPS[active].bg}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', margin: '0 auto 1.25rem'
        }}>
          {STEPS[active].emoji}
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{STEPS[active].title}</h3>
        <p style={{ color: '#64748b', lineHeight: 1.6, maxWidth: '400px', margin: '0 auto' }}>{STEPS[active].desc}</p>

        {/* Navigation dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          {STEPS.map((s, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: i === active ? '24px' : '8px', height: '8px', borderRadius: '9999px',
              background: i === active ? STEPS[active].bg : 'var(--border)', border: 'none',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}
