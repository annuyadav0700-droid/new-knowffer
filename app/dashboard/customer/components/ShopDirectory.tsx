"use client";

import { useState } from 'react';

interface Shop {
  id: string;
  name: string;
  emoji: string;
  category: string;
  rating: number;
  reviewCount: number;
  location: string;
  ownerName: string;
  ownerPhone: string;
  mapsUrl: string;
  googlePlaceId: string; // Used to build the direct Google review URL
  active: boolean;
}

const SHOPS: Shop[] = [
  { id: '1', name: 'Local Bean Cafe', emoji: '☕', category: 'Coffee & Beverages', rating: 4.8, reviewCount: 142, location: '12 MG Road, Bangalore', ownerName: 'Arjun Mehta', ownerPhone: '+91 98765 43210', mapsUrl: 'https://maps.google.com/?q=Local+Bean+Cafe+MG+Road+Bangalore', googlePlaceId: 'ChIJrTLr-GyuEmsRBfy61i59si0', active: true },
  { id: '2', name: 'Spice Garden', emoji: '🍛', category: 'Restaurant', rating: 4.5, reviewCount: 89, location: '34 Brigade Road, Bangalore', ownerName: 'Priya Nair', ownerPhone: '+91 87654 32109', mapsUrl: 'https://maps.google.com/?q=Spice+Garden+Brigade+Road+Bangalore', googlePlaceId: 'ChIJ2fzZiscWrjsRpKfSCmEZnYE', active: true },
  { id: '3', name: 'FitFuel Gym', emoji: '💪', category: 'Fitness', rating: 4.7, reviewCount: 61, location: '7 Koramangala, Bangalore', ownerName: 'Vikram Singh', ownerPhone: '+91 76543 21098', mapsUrl: 'https://maps.google.com/?q=FitFuel+Gym+Koramangala+Bangalore', googlePlaceId: 'ChIJVXealLU_qjsRpAlEiXTJ8rE', active: true },
  { id: '4', name: 'Bookworm Corner', emoji: '📚', category: 'Bookstore', rating: 4.9, reviewCount: 204, location: '3 Indiranagar, Bangalore', ownerName: 'Sneha Rao', ownerPhone: '+91 65432 10987', mapsUrl: 'https://maps.google.com/?q=Bookworm+Corner+Indiranagar+Bangalore', googlePlaceId: 'ChIJbRLXAv8WrjsRZRkJbKwEArQ', active: false },
];

interface BusinessModalProps {
  shop: Shop;
  onClose: () => void;
}

function BusinessModal({ shop, onClose }: BusinessModalProps) {
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--surface)', borderRadius: '1.5rem', padding: '2rem',
          maxWidth: '420px', width: '100%', border: '1px solid var(--border)',
          animation: 'slideUp 0.3s ease-out'
        }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ fontSize: '2.5rem' }}>{shop.emoji}</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0' }}>{shop.name}</h2>
            <span style={{ fontSize: '0.8rem', color: '#64748b', background: 'var(--background)', padding: '0.2rem 0.6rem', borderRadius: '9999px', border: '1px solid var(--border)' }}>
              {shop.category}
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#64748b' }}>✕</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* ─── Google Rating Row ─── */}
          <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.875rem' }}>
              <span style={{ fontSize: '1.5rem' }}>⭐</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>{shop.rating} / 5.0</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{shop.reviewCount} Google Reviews</div>
              </div>
              <a
                href={`https://search.google.com/local/writereview?placeid=${shop.googlePlaceId}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.35rem',
                  background: 'linear-gradient(135deg,#4285F4,#34A853)', color: 'white',
                  padding: '0.4rem 0.875rem', borderRadius: '9999px',
                  fontWeight: 700, fontSize: '0.78rem', textDecoration: 'none',
                  boxShadow: '0 3px 10px rgba(66,133,244,0.35)', whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/></svg>
                Write a Review
              </a>
            </div>

            {/* Star breakdown bars */}
            {[5,4,3,2,1].map(star => {
              const pct = star === 5 ? 68 : star === 4 ? 22 : star === 3 ? 6 : star === 2 ? 2 : 2;
              return (
                <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b', width: '8px' }}>{star}</span>
                  <span style={{ fontSize: '0.7rem' }}>★</span>
                  <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: '#f59e0b', borderRadius: '9999px' }} />
                  </div>
                  <span style={{ fontSize: '0.7rem', color: '#64748b', width: '24px' }}>{pct}%</span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'var(--background)', borderRadius: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>📍</span>
            <div>
              <div style={{ fontWeight: 600 }}>{shop.location}</div>
              <a href={shop.mapsUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>Open in Maps →</a>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'var(--background)', borderRadius: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>👤</span>
            <div>
              <div style={{ fontWeight: 600 }}>{shop.ownerName}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Business Owner</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'var(--background)', borderRadius: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>📞</span>
            <div>
              <a href={`tel:${shop.ownerPhone}`} style={{ fontWeight: 600, color: 'var(--secondary)' }}>{shop.ownerPhone}</a>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Contact Number</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
          <a
            href={shop.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ flex: 1, textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
            Get Directions 📍
          </a>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ShopDirectory() {
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);

  return (
    <>
      {selectedShop && <BusinessModal shop={selectedShop} onClose={() => setSelectedShop(null)} />}

      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }}>
        {SHOPS.map(shop => (
          <div
            key={shop.id}
            onClick={() => setSelectedShop(shop)}
            style={{
              minWidth: '160px', background: 'var(--surface)',
              border: '1px solid var(--border)', borderRadius: '1.25rem',
              padding: '1.25rem', cursor: 'pointer', textAlign: 'center',
              transition: 'all 0.3s ease', flexShrink: 0
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--secondary)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{shop.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{shop.name}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.5rem' }}>{shop.category}</div>
            <div style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 600 }}>⭐ {shop.rating}</div>
            {!shop.active && (
              <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: '#64748b', background: 'var(--background)', padding: '0.2rem 0.5rem', borderRadius: '9999px' }}>
                Coming Soon
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
