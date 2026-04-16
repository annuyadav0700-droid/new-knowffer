"use client";

import { useState, useEffect } from 'react';

interface ScanRequest {
  id: string;
  customerId: string;
  customerName: string;
  timestamp: string;
  amount: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function ApprovalQueue() {
  const [requests, setRequests] = useState<ScanRequest[]>([
    { id: '1', customerId: 'CUST-98212', customerName: 'Rahul S.', timestamp: new Date().toISOString(), amount: '₹450', status: 'pending' },
    { id: '2', customerId: 'CUST-44112', customerName: 'Priya M.', timestamp: new Date(Date.now() - 120000).toISOString(), amount: '₹220', status: 'pending' },
  ]);

  // Simulate a new incoming scan request every 30 seconds
  useEffect(() => {
    const names = ['Amit K.', 'Sneha R.', 'Vikram P.', 'Anjali T.'];
    const amounts = ['₹180', '₹320', '₹650', '₹90'];

    const interval = setInterval(() => {
      const newReq: ScanRequest = {
        id: Date.now().toString(),
        customerId: `CUST-${Math.floor(10000 + Math.random() * 90000)}`,
        customerName: names[Math.floor(Math.random() * names.length)],
        timestamp: new Date().toISOString(),
        amount: amounts[Math.floor(Math.random() * amounts.length)],
        status: 'pending'
      };
      setRequests(prev => [newReq, ...prev]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
  };

  const formatTime = (iso: string) => {
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  const pending = requests.filter(r => r.status === 'pending').length;

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1.25rem', padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Scan Approvals</h2>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>Review &amp; approve customer stamp scan requests</p>
        </div>
        {pending > 0 && (
          <div style={{
            background: '#ef4444', color: 'white', borderRadius: '9999px',
            padding: '0.25rem 0.75rem', fontSize: '0.8rem', fontWeight: 700,
            animation: 'pulse 2s infinite'
          }}>
            {pending} Pending
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '320px', overflowY: 'auto' }}>
        {requests.map(req => (
          <div key={req.id} style={{
            border: `1px solid ${req.status === 'pending' ? 'rgba(59,130,246,0.3)' : 'var(--border)'}`,
            background: req.status === 'pending' ? 'rgba(59,130,246,0.04)' : 'var(--background)',
            borderRadius: '0.875rem', padding: '1rem', transition: 'all 0.3s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                  👤
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{req.customerName}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{req.customerId} · {formatTime(req.timestamp)}</div>
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent)' }}>{req.amount}</div>
            </div>

            {req.status === 'pending' ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => handleAction(req.id, 'approved')}
                  style={{ flex: 1, padding: '0.5rem', borderRadius: '0.625rem', border: 'none', background: '#10b981', color: 'white', fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' }}>
                  ✓ Approve
                </button>
                <button
                  onClick={() => handleAction(req.id, 'rejected')}
                  style={{ flex: 1, padding: '0.5rem', borderRadius: '0.625rem', border: 'none', background: '#fee2e2', color: '#ef4444', fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' }}>
                  ✕ Reject
                </button>
              </div>
            ) : (
              <div style={{
                textAlign: 'center', padding: '0.4rem', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: 600,
                background: req.status === 'approved' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                color: req.status === 'approved' ? '#10b981' : '#ef4444'
              }}>
                {req.status === 'approved' ? '✓ Stamp Approved' : '✕ Stamp Rejected'}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
