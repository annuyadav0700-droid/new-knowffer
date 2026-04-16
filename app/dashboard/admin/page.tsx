"use client";

import { useState } from 'react';

// ─────────────────────────────────────────────
// Mock Data
// ─────────────────────────────────────────────

const CATEGORIES = ['All', '☕ Cafe', '🍛 Restaurant', '💪 Fitness', '📚 Bookstore', '💈 Salon', '🛍️ Retail'];

const BUSINESSES = [
  {
    id: 'biz-1', name: 'Local Bean Cafe', category: '☕ Cafe', owner: 'Arjun Mehta',
    phone: '+91 98765 43210', location: '12 MG Road, Bangalore',
    plan: 'Growth', planExpiry: '2026-07-01', revenue: '₹2,499/mo', status: 'active',
    customers: [
      {
        id: 'c1', name: 'Rahul S.', phone: '+91 91234 56789', joined: '2026-01-15',
        visits: [
          { date: '2026-04-10', amount: '₹320', points: 320 },
          { date: '2026-04-05', amount: '₹180', points: 180 },
          { date: '2026-03-28', amount: '₹450', points: 450 },
        ],
        redeemedStamps: [
          { date: '2026-03-10', reward: 'Free Coffee', status: 'Redeemed' },
        ],
        totalPoints: 950, totalVisits: 3,
      },
      {
        id: 'c2', name: 'Priya M.', phone: '+91 90987 65432', joined: '2026-02-20',
        visits: [
          { date: '2026-04-11', amount: '₹220', points: 220 },
          { date: '2026-04-01', amount: '₹600', points: 600 },
        ],
        redeemedStamps: [],
        totalPoints: 820, totalVisits: 2,
      },
    ],
  },
  {
    id: 'biz-2', name: 'Spice Garden', category: '🍛 Restaurant', owner: 'Priya Nair',
    phone: '+91 87654 32109', location: '34 Brigade Road, Bangalore',
    plan: 'Starter', planExpiry: '2026-05-15', revenue: '₹999/mo', status: 'active',
    customers: [
      {
        id: 'c3', name: 'Vikram P.', phone: '+91 99012 34567', joined: '2026-03-01',
        visits: [
          { date: '2026-04-09', amount: '₹780', points: 780 },
        ],
        redeemedStamps: [
          { date: '2026-04-01', reward: '20% Off Combo', status: 'Redeemed' },
        ],
        totalPoints: 780, totalVisits: 1,
      },
    ],
  },
  {
    id: 'biz-3', name: 'FitFuel Gym', category: '💪 Fitness', owner: 'Vikram Singh',
    phone: '+91 76543 21098', location: '7 Koramangala, Bangalore',
    plan: 'Growth', planExpiry: '2026-06-20', revenue: '₹2,499/mo', status: 'pending',
    customers: [],
  },
];

// ─────────────────────────────────────────────
// Customer Visit Modal
// ─────────────────────────────────────────────

function CustomerModal({ customer, bizName, onClose }: any) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'var(--surface)', borderRadius: '1.5rem', padding: '2rem', maxWidth: '500px', width: '100%', maxHeight: '80vh', overflowY: 'auto', border: '1px solid var(--border)', animation: 'fadeIn 0.3s ease-out' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{customer.name}</h2>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{customer.phone} · Customer at {bizName}</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#64748b' }}>✕</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Total Visits', value: customer.totalVisits, icon: '📅' },
            { label: 'Total Points', value: customer.totalPoints, icon: '⭐' },
            { label: 'Redeemed', value: customer.redeemedStamps.length, icon: '🎁' },
          ].map((s, i) => (
            <div key={i} style={{ background: 'var(--background)', borderRadius: '0.875rem', padding: '0.875rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem' }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>{s.value}</div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Visit History */}
        <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Visit History</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {customer.visits.length === 0 && <div style={{ color: '#64748b', fontSize: '0.875rem' }}>No visits yet.</div>}
          {customer.visits.map((v: any, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'var(--background)', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{v.date}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Purchase: {v.amount}</div>
              </div>
              <div style={{ fontWeight: 700, color: '#10b981' }}>+{v.points} pts</div>
            </div>
          ))}
        </div>

        {/* Redeemed Stamps */}
        <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Redeemed Rewards</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {customer.redeemedStamps.length === 0 && <div style={{ color: '#64748b', fontSize: '0.875rem' }}>No rewards redeemed yet.</div>}
          {customer.redeemedStamps.map((r: any, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(16,185,129,0.06)', borderRadius: '0.75rem', border: '1px solid rgba(16,185,129,0.2)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>🎁 {r.reward}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{r.date}</div>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '0.2rem 0.6rem', borderRadius: '9999px', alignSelf: 'center' }}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Business Card (drill-down)
// ─────────────────────────────────────────────

function BusinessCard({ biz }: any) {
  const [expanded, setExpanded] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  return (
    <>
      {selectedCustomer && <CustomerModal customer={selectedCustomer} bizName={biz.name} onClose={() => setSelectedCustomer(null)} />}

      <div style={{ background: 'var(--surface)', border: `1px solid ${biz.status === 'pending' ? '#f59e0b' : 'var(--border)'}`, borderRadius: '1.25rem', overflow: 'hidden', transition: 'box-shadow 0.2s ease' }}>
        {/* Header */}
        <div
          onClick={() => setExpanded(!expanded)}
          style={{ padding: '1.25rem 1.5rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
              {biz.category.split(' ')[0]}
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{biz.name}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>👤 {biz.owner} · {biz.category}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontWeight: 700, background: biz.status === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: biz.status === 'active' ? '#10b981' : '#f59e0b' }}>
              {biz.status === 'active' ? '● Active' : '⏳ Pending'}
            </span>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', background: 'var(--background)', padding: '0.25rem 0.6rem', borderRadius: '9999px', border: '1px solid var(--border)' }}>
              {biz.customers.length} customers
            </span>
            <span style={{ color: '#64748b', fontSize: '1.1rem' }}>{expanded ? '▲' : '▼'}</span>
          </div>
        </div>

        {/* Details + Customers */}
        {expanded && (
          <div style={{ borderTop: '1px solid var(--border)', padding: '1.25rem 1.5rem', background: 'var(--background)', animation: 'fadeIn 0.2s ease-out' }}>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.25rem', fontSize: '0.85rem', color: '#64748b' }}>
              <span>📍 {biz.location}</span>
              <span>📞 {biz.phone}</span>
              <span>💳 Plan: <strong style={{ color: 'var(--foreground)' }}>{biz.plan}</strong></span>
              <span>📅 Expires: <strong style={{ color: 'var(--foreground)' }}>{biz.planExpiry}</strong></span>
            </div>

            <div style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Customers ({biz.customers.length})
            </div>

            {biz.customers.length === 0
              ? <div style={{ color: '#64748b', fontSize: '0.875rem', padding: '1rem 0' }}>No customers yet.</div>
              : <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {biz.customers.map((c: any) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedCustomer(c)}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 1rem', background: 'var(--surface)', borderRadius: '0.75rem', border: '1px solid var(--border)', cursor: 'pointer', transition: 'all 0.2s ease' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#3b82f6'; (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = 'translateX(0)'; }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{c.name}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{c.phone} · Joined {c.joined}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 700 }}>⭐ {c.totalPoints} pts</span>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{c.totalVisits} visits</span>
                        <span style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: 600 }}>→ View</span>
                      </div>
                    </div>
                  ))}
                </div>
            }
          </div>
        )}
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// Subscriptions Tab
// ─────────────────────────────────────────────

function SubscriptionsTable() {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1.25rem', overflow: 'hidden' }}>
      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: '1rem' }}>
        All Owner Subscriptions
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', background: 'var(--background)' }}>
              {['Owner', 'Business', 'Plan', 'Revenue', 'Start Date', 'Expiry', 'Status'].map(h => (
                <th key={h} style={{ padding: '0.875rem 1rem', textAlign: 'left', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BUSINESSES.map(biz => (
              <tr key={biz.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--background)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <td style={{ padding: '0.875rem 1rem', fontWeight: 600 }}>{biz.owner}</td>
                <td style={{ padding: '0.875rem 1rem', fontSize: '0.875rem' }}>{biz.name}</td>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <span style={{ padding: '0.2rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: biz.plan === 'Growth' ? 'rgba(139,92,246,0.1)' : 'rgba(59,130,246,0.1)', color: biz.plan === 'Growth' ? '#8b5cf6' : '#3b82f6' }}>
                    {biz.plan}
                  </span>
                </td>
                <td style={{ padding: '0.875rem 1rem', fontWeight: 700, color: '#10b981' }}>{biz.revenue}</td>
                <td style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: '#64748b' }}>2026-04-01</td>
                <td style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: '#64748b' }}>{biz.planExpiry}</td>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <span style={{ padding: '0.2rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: biz.status === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: biz.status === 'active' ? '#10b981' : '#f59e0b' }}>
                    {biz.status === 'active' ? '● Active' : '⏳ Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Summary row */}
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
        <span style={{ color: '#64748b' }}>Total Businesses: <strong style={{ color: 'var(--foreground)' }}>{BUSINESSES.length}</strong></span>
        <span style={{ color: '#64748b' }}>Monthly Revenue: <strong style={{ color: '#10b981' }}>₹5,997</strong></span>
        <span style={{ color: '#64748b' }}>Active Subscriptions: <strong style={{ color: 'var(--foreground)' }}>{BUSINESSES.filter(b => b.status === 'active').length}</strong></span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main Admin Dashboard
// ─────────────────────────────────────────────

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'businesses' | 'subscriptions'>('businesses');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filtered = BUSINESSES.filter(b => categoryFilter === 'All' || b.category === categoryFilter);

  const STATS = [
    { label: 'Total Businesses', value: BUSINESSES.length, icon: '🏬', color: '#3b82f6' },
    { label: 'Total Customers', value: BUSINESSES.reduce((a, b) => a + b.customers.length, 0), icon: '👥', color: '#10b981' },
    { label: 'Monthly Revenue', value: '₹5,997', icon: '💰', color: '#f59e0b' },
    { label: 'Pending Approvals', value: BUSINESSES.filter(b => b.status === 'pending').length, icon: '⏳', color: '#ef4444' },
  ];

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', animation: 'fadeIn 0.4s ease-out' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Super Admin Panel</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>Manage all businesses, customers, and subscriptions on the Knowffer platform.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1rem', padding: '1.25rem', borderTop: `3px solid ${s.color}` }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{s.icon}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
        {([['businesses', '🏬 Businesses'], ['subscriptions', '💳 Subscriptions']] as const).map(([tab, label]) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '0.75rem 1.25rem', border: 'none', cursor: 'pointer', fontWeight: 700,
            background: 'none', fontSize: '0.9rem',
            color: activeTab === tab ? '#3b82f6' : '#64748b',
            borderBottom: activeTab === tab ? '2px solid #3b82f6' : '2px solid transparent',
            marginBottom: '-1px', transition: 'all 0.2s ease'
          }}>{label}</button>
        ))}
      </div>

      {/* Businesses Tab */}
      {activeTab === 'businesses' && (
        <>
          {/* Category filter */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategoryFilter(cat)} style={{
                padding: '0.4rem 0.875rem', borderRadius: '9999px', border: '1px solid', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.2s ease',
                borderColor: categoryFilter === cat ? '#3b82f6' : 'var(--border)',
                background: categoryFilter === cat ? 'rgba(59,130,246,0.1)' : 'var(--background)',
                color: categoryFilter === cat ? '#3b82f6' : '#64748b'
              }}>{cat}</button>
            ))}
          </div>

          {/* Business cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {filtered.map(biz => <BusinessCard key={biz.id} biz={biz} />)}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                No businesses in this category yet.
              </div>
            )}
          </div>
        </>
      )}

      {/* Subscriptions Tab */}
      {activeTab === 'subscriptions' && <SubscriptionsTable />}
    </div>
  );
}
