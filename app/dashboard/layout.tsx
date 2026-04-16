"use client";

import { useState } from 'react';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/dashboard/customer', label: 'Customer Portal', icon: '👤' },
  { href: '/dashboard/business', label: 'Business POS', icon: '🏬' },
  { href: '/dashboard/admin', label: 'Admin Panel', icon: '⚙️' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>

      {/* ─── Sidebar ─── */}
      <aside style={{
        width: collapsed ? '64px' : '240px', flexShrink: 0,
        borderRight: '1px solid var(--border)', background: 'var(--surface)',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.3s ease', overflow: 'hidden'
      }}>
        {/* Sidebar Logo */}
        <div style={{ padding: '1.25rem 1rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {!collapsed && (
            <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
              <img src="/icons/logo.svg" alt="Knowffers" style={{ height: '28px', width: 'auto' }} />
            </a>
          )}
          <button onClick={() => setCollapsed(!collapsed)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', color: 'var(--muted)', padding: '0.25rem', flexShrink: 0 }}>
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Nav Links */}
        <nav style={{ padding: '0.75rem 0.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {NAV_LINKS.map(link => {
            const active = pathname.startsWith(link.href);
            return (
              <a key={link.href} href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: collapsed ? '0.75rem' : '0.75rem 1rem',
                borderRadius: '0.75rem', textDecoration: 'none',
                fontWeight: active ? 700 : 500, fontSize: '0.9rem',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: active ? 'rgba(233,99,26,0.1)' : 'transparent',
                color: active ? 'var(--orange)' : 'var(--muted)',
                border: active ? '1px solid rgba(233,99,26,0.25)' : '1px solid transparent',
                transition: 'all 0.2s ease', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--background)'; }}
              onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{link.icon}</span>
                {!collapsed && link.label}
              </a>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        {!collapsed && (
          <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--muted)' }}>
            <a href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>← Back to Website</a>
          </div>
        )}
      </aside>

      {/* ─── Main Content ─── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ fontWeight: 700, color: 'var(--muted)', fontSize: '0.875rem' }}>
            {NAV_LINKS.find(l => pathname.startsWith(l.href))?.icon}{' '}
            {NAV_LINKS.find(l => pathname.startsWith(l.href))?.label}
          </div>
          <a href="/onboarding" className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
            + Upgrade Plan
          </a>
        </header>

        <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
