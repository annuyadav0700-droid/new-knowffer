"use client";

import { usePathname } from 'next/navigation';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Don't show public nav/footer on dashboard or auth routes
  const isDashboard = pathname.startsWith('/dashboard');
  const isAuth = pathname.startsWith('/login') || pathname.startsWith('/signup') || pathname.startsWith('/onboarding');
  const showShell = !isDashboard && !isAuth;

  return (
    <>
      {showShell && (
        <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 0' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
              <img src="/icons/logo.svg" alt="Knowffers" style={{ height: '36px', width: 'auto' }} />
            </a>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <a href="#how-it-works" style={{ padding: '0.5rem 0.875rem', color: 'var(--muted)', fontWeight: 500, fontSize: '0.9rem', textDecoration: 'none' }}>How It Works</a>
              <a href="#pricing" style={{ padding: '0.5rem 0.875rem', color: 'var(--muted)', fontWeight: 500, fontSize: '0.9rem', textDecoration: 'none' }}>Pricing</a>
              <a href="/login" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Login</a>
              <a href="/onboarding" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Get Started</a>
            </div>
          </div>
        </nav>
      )}

      <main>{children}</main>

      {showShell && (
        <footer style={{ borderTop: '1px solid var(--border)', padding: '3rem 0', background: 'var(--slate)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <img src="/icons/logo.svg" alt="Knowffers" style={{ height: '32px', width: 'auto', filter: 'brightness(0) invert(1)' }} />
                </div>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
                  The smartest loyalty platform for local businesses and their customers.
                </p>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.75rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Product</div>
                {['How It Works', 'Features', 'Pricing', 'PWA App'].map(l => (
                  <a key={l} href="#" style={{ display: 'block', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.4rem', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>{l}</a>
                ))}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.75rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Business</div>
                {['Register Shop', 'Subscription Plans', 'Business Profile', 'Analytics'].map(l => (
                  <a key={l} href="#" style={{ display: 'block', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.4rem', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>{l}</a>
                ))}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.75rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Legal</div>
                {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
                  <a key={l} href="#" style={{ display: 'block', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.4rem', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>{l}</a>
                ))}
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
                &copy; {new Date().getFullYear()} Knowffers Inc. All rights reserved.
              </div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
                Made with ❤️ for local businesses across India
              </div>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}
