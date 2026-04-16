"use client";

import { useState, useEffect } from 'react';

interface Offer {
  id: string;
  title: string;
  description: string;
  valid_till: string;
  emoji: string;
  active: boolean;
  created_at?: string;
}

export default function OfferPublisher() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [form, setForm] = useState({ title: '', description: '', valid_till: '', emoji: '🎁' });
  const [adding, setAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const businessId = typeof window !== 'undefined' ? sessionStorage.getItem('knowffer_uid') : null;

  const EMOJIS = ['🎁', '☕', '🍔', '🍕', '💈', '🛍️', '💊', '🍛', '💪', '📚'];

  // ── Show toast ──
  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ── Load existing offers ──
  useEffect(() => {
    if (!businessId) return;
    const load = async () => {
      const res = await fetch(`/api/get-offers?businessId=${businessId}`);
      if (res.ok) {
        const data = await res.json();
        setOffers(data.offers || []);
      }
    };
    load();
  }, [businessId]);

  // ── Publish new offer + notify customers ──
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessId) {
      showToast('You must be logged in as a business owner.', 'error');
      return;
    }
    setLoading(true);

    const offerId = crypto.randomUUID();

    const res = await fetch('/api/notify-offer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        offerId,
        businessId,
        title: form.title,
        description: form.description,
        emoji: form.emoji,
        validTill: form.valid_till,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      showToast(data.error || 'Failed to publish offer.', 'error');
      return;
    }

    // Add to local state for instant UI feedback
    const newOffer: Offer = {
      id: offerId,
      title: form.title,
      description: form.description,
      valid_till: form.valid_till,
      emoji: form.emoji,
      active: true,
    };
    setOffers((prev) => [newOffer, ...prev]);
    setForm({ title: '', description: '', valid_till: '', emoji: '🎁' });
    setAdding(false);

    const sent = data.sent ?? 0;
    showToast(
      sent > 0
        ? `✅ Offer published! Notified ${sent} customer${sent > 1 ? 's' : ''} 🔔`
        : '✅ Offer published! No subscribers yet.',
      'success'
    );
  };

  // ── Toggle active / paused ──
  const toggleOffer = async (id: string, currentActive: boolean) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, active: !currentActive } : o))
    );
    // Optionally persist to Supabase here via a PATCH API route
  };

  // ── Delete offer ──
  const deleteOffer = async (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    // Optionally persist delete to Supabase here
  };

  const inputStyle = {
    padding: '0.75rem',
    borderRadius: '0.75rem',
    border: '1px solid var(--border)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    width: '100%',
    fontSize: '0.95rem',
  } as const;

  return (
    <div style={{ position: 'relative' }}>

      {/* ── Toast Notification ── */}
      {toast && (
        <div style={{
          position: 'fixed', top: '1.5rem', right: '1.5rem', zIndex: 9999,
          padding: '1rem 1.5rem', borderRadius: '0.875rem',
          background: toast.type === 'success' ? 'rgba(16,185,129,0.95)' : 'rgba(239,68,68,0.95)',
          color: 'white', fontWeight: 600, fontSize: '0.9rem',
          boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
          animation: 'fadeIn 0.3s ease-out',
          backdropFilter: 'blur(10px)',
          maxWidth: '360px',
        }}>
          {toast.msg}
        </div>
      )}

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Daily Offers</h2>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
            Published offers notify all your past customers automatically 🔔
          </p>
        </div>
        <button onClick={() => setAdding(!adding)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
          {adding ? '✕ Cancel' : '+ Publish Offer'}
        </button>
      </div>

      {/* ── Add Offer Form ── */}
      {adding && (
        <form onSubmit={handleAdd} style={{
          background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)',
          borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem',
          display: 'flex', flexDirection: 'column', gap: '0.875rem',
          animation: 'fadeIn 0.3s ease-out',
        }}>
          <h3 style={{ marginBottom: '0.25rem', fontWeight: 700 }}>New Offer</h3>

          {/* Emoji Picker */}
          <div>
            <label style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', marginBottom: '0.4rem' }}>Pick an icon</label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {EMOJIS.map((e) => (
                <button key={e} type="button" onClick={() => setForm((p) => ({ ...p, emoji: e }))} style={{
                  width: '36px', height: '36px', borderRadius: '0.5rem', border: '2px solid',
                  borderColor: form.emoji === e ? '#3b82f6' : 'var(--border)',
                  background: form.emoji === e ? 'rgba(59,130,246,0.1)' : 'var(--background)',
                  cursor: 'pointer', fontSize: '1.2rem',
                }}>{e}</button>
              ))}
            </div>
          </div>

          <input required placeholder="Offer Title (e.g. Buy 1 Get 1 Coffee)" value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            style={inputStyle} />

          <input placeholder="Short description (optional)" value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            style={inputStyle} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <label style={{ fontSize: '0.8rem', color: '#64748b' }}>Valid Till</label>
            <input required type="date" value={form.valid_till}
              onChange={(e) => setForm((p) => ({ ...p, valid_till: e.target.value }))}
              style={inputStyle} />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '0.6rem 1.5rem' }}>
            {loading ? 'Publishing & Notifying...' : 'Publish Offer 🚀'}
          </button>
        </form>
      )}

      {/* ── Offers List ── */}
      {offers.length === 0 && !adding && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>📢</div>
          <p style={{ fontWeight: 600 }}>No offers published yet</p>
          <p style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>Publish your first offer to notify your customers!</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {offers.map((offer) => (
          <div key={offer.id} style={{
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem',
            background: 'var(--surface)', border: `1px solid ${offer.active ? 'var(--border)' : 'rgba(0,0,0,0.05)'}`,
            borderRadius: '0.875rem', opacity: offer.active ? 1 : 0.5, transition: 'all 0.3s ease',
          }}>
            <div style={{ fontSize: '2rem', flexShrink: 0 }}>{offer.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{offer.title}</div>
              {offer.description && (
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{offer.description}</div>
              )}
              {offer.valid_till && (
                <div style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.2rem' }}>
                  Expires: {new Date(offer.valid_till).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
              <button onClick={() => toggleOffer(offer.id, offer.active)} style={{
                padding: '0.35rem 0.75rem', borderRadius: '9999px', border: 'none',
                background: offer.active ? 'rgba(16,185,129,0.1)' : 'rgba(100,116,139,0.1)',
                color: offer.active ? '#10b981' : '#64748b', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600,
              }}>
                {offer.active ? '● Live' : '○ Paused'}
              </button>
              <button onClick={() => deleteOffer(offer.id)} style={{
                padding: '0.35rem 0.5rem', borderRadius: '0.5rem', border: 'none',
                background: 'rgba(239,68,68,0.1)', color: '#ef4444', cursor: 'pointer', fontSize: '0.85rem',
              }}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
