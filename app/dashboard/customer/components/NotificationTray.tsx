"use client";

import { useState } from 'react';

const NOTIFICATIONS = [
  { id: '1', icon: '🎁', title: 'Offer Expiring Soon!', body: 'Your free coffee offer at Local Bean Cafe expires in 2 days.', time: '2h ago', unread: true },
  { id: '2', icon: '📍', title: 'Visit Reminder', body: "You haven't visited Spice Garden in 7 days. Come back and earn 50 bonus points!", time: '1d ago', unread: true },
  { id: '3', icon: '⭐', title: 'New Reward Unlocked', body: 'Congratulations! You unlocked a Free Dessert at Spice Garden.', time: '3d ago', unread: false },
  { id: '4', icon: '🏬', title: 'New Shop Joined!', body: 'Bookworm Corner just joined Knowffer. Earn stamps on every purchase!', time: '5d ago', unread: false },
];

export default function NotificationTray() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'relative', background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '0.75rem', padding: '0.6rem 0.8rem', cursor: 'pointer', fontSize: '1.25rem',
          transition: 'all 0.2s ease'
        }}>
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: '-4px', right: '-4px',
            background: '#ef4444', color: 'white', borderRadius: '9999px',
            width: '18px', height: '18px', fontSize: '0.65rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div style={{
          position: 'absolute', right: 0, top: 'calc(100% + 0.75rem)',
          width: '340px', background: 'var(--surface)', borderRadius: '1rem',
          border: '1px solid var(--border)', boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
          zIndex: 200, overflow: 'hidden', animation: 'slideUp 0.2s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontWeight: 700 }}>Notifications</h3>
            <button onClick={markAllRead} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
              Mark all read
            </button>
          </div>

          <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
            {notifications.map(n => (
              <div key={n.id} style={{
                display: 'flex', gap: '0.75rem', padding: '1rem 1.25rem',
                borderBottom: '1px solid var(--border)',
                background: n.unread ? 'rgba(59,130,246,0.05)' : 'transparent',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '1.5rem', flexShrink: 0, marginTop: '2px' }}>{n.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{n.title}</div>
                    {n.unread && <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%', flexShrink: 0, marginTop: '4px' }} />}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem', lineHeight: 1.4 }}>{n.body}</div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.35rem' }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
