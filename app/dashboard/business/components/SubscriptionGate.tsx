"use client";

interface SubscriptionGateProps {
  onSubscribe: () => void;
}

const PLANS = [
  {
    name: "Starter",
    price: "₹999",
    period: "/month",
    desc: "Perfect for small shops just getting started",
    features: ["Up to 200 customers/month", "1 Shop Profile", "Static QR Code", "Basic Analytics", "Daily Offer Publishing"],
    color: "#3b82f6",
    popular: false,
  },
  {
    name: "Growth",
    price: "₹2,499",
    period: "/month",
    desc: "For growing local businesses with loyal regulars",
    features: ["Unlimited customers", "3 Shop Profiles", "Printable QR + Campaign QR", "Advanced Analytics", "Push Notifications", "Priority Support"],
    color: "#8b5cf6",
    popular: true,
  },
];

export default function SubscriptionGate({ onSubscribe }: SubscriptionGateProps) {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 0', animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          Activate Your Business on Knowffer
        </h1>
        <p style={{ color: '#64748b', maxWidth: '500px', margin: '0 auto', lineHeight: 1.6 }}>
          Choose a plan to build your shop profile, generate your unique QR code, and start retaining customers with our loyalty engine.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {PLANS.map((plan) => (
          <div key={plan.name} style={{
            position: 'relative',
            background: 'var(--surface)',
            border: `2px solid ${plan.popular ? plan.color : 'var(--border)'}`,
            borderRadius: '1.5rem',
            padding: '2rem',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)';
            (e.currentTarget as HTMLElement).style.boxShadow = `0 15px 40px ${plan.color}33`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          }}>
            {plan.popular && (
              <div style={{
                position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                background: plan.color, color: 'white', padding: '0.3rem 1rem',
                borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700
              }}>
                ⭐ Most Popular
              </div>
            )}

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{plan.name}</h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.25rem' }}>{plan.desc}</p>

            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 900, color: plan.color }}>{plan.price}</span>
              <span style={{ color: '#64748b', fontSize: '0.85rem' }}>{plan.period}</span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {plan.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <span style={{ color: plan.color, fontWeight: 700, flexShrink: 0 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={onSubscribe}
              style={{
                width: '100%', padding: '0.875rem', borderRadius: '0.75rem',
                background: plan.popular ? plan.color : 'transparent',
                color: plan.popular ? 'white' : plan.color,
                border: `2px solid ${plan.color}`, fontWeight: 700,
                fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => { if (!plan.popular) (e.currentTarget as HTMLElement).style.background = plan.color + '11'; }}
              onMouseLeave={e => { if (!plan.popular) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
              Subscribe & Activate
            </button>
          </div>
        ))}
      </div>

      <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: '#94a3b8' }}>
        🔒 Secure payment via Razorpay · Cancel anytime · 14-day free trial
      </p>
    </div>
  );
}
