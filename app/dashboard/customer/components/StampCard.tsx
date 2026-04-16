"use client";

interface StampCardProps {
  shopName: string;
  shopEmoji: string;
  earned: number;
  total: number;
  reward: string;
  deadline: string;
  color: string;
}

export default function StampCard({ shopName, shopEmoji, earned, total, reward, deadline, color }: StampCardProps) {
  const stamps = Array.from({ length: total });

  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}22, ${color}11)`,
      border: `1px solid ${color}44`,
      borderRadius: '1.25rem',
      padding: '1.5rem',
      minWidth: '280px',
      maxWidth: '300px',
      flexShrink: 0,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
      (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 30px ${color}33`;
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '1.5rem' }}>{shopEmoji}</div>
          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--foreground)' }}>{shopName}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Expires</div>
          <div style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 600 }}>{deadline}</div>
        </div>
      </div>

      {/* Stamp grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {stamps.map((_, i) => (
          <div key={i} style={{
            width: '36px', height: '36px',
            borderRadius: '50%',
            background: i < earned ? color : 'rgba(0,0,0,0.1)',
            border: `2px solid ${i < earned ? color : 'rgba(0,0,0,0.2)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '1rem',
            transition: 'all 0.3s ease',
            transform: i < earned ? 'scale(1)' : 'scale(0.9)',
          }}>
            {i < earned ? '✓' : ''}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
          <strong style={{ color: 'var(--foreground)' }}>{earned}/{total}</strong> stamps collected
        </div>
        <div style={{
          background: color, color: 'white', fontSize: '0.75rem',
          fontWeight: 700, padding: '0.3rem 0.75rem', borderRadius: '9999px'
        }}>
          🎁 {reward}
        </div>
      </div>
    </div>
  );
}
