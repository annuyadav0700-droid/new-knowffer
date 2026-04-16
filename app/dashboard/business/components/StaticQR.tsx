"use client";

import { useEffect, useRef } from 'react';

interface StaticQRProps {
  businessId: string;
  shopName: string;
}

export default function StaticQR({ businessId, shopName }: StaticQRProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const qrValue = `knowffer://scan?biz=${businessId}`;

  const handlePrint = () => {
    const printContent = document.getElementById('qr-print-area');
    const win = window.open('', '_blank');
    if (!win || !printContent) return;
    win.document.write(`
      <html>
        <head>
          <title>Knowffer QR - ${shopName}</title>
          <style>
            body { font-family: sans-serif; text-align: center; padding: 40px; }
            h2 { font-size: 1.5rem; margin-bottom: 0.5rem; }
            p { color: #64748b; font-size: 0.875rem; }
            .qr-box { border: 2px solid #000; border-radius: 16px; padding: 24px; display: inline-block; margin: 20px auto; }
          </style>
        </head>
        <body>
          <h2>${shopName}</h2>
          <p>Powered by Knowffer — Scan to earn loyalty stamps!</p>
          <div class="qr-box">${printContent.innerHTML}</div>
          <p style="margin-top:12px; font-size: 0.75rem; color:#999;">knowffer.app · Scan with the Knowffer app</p>
        </body>
      </html>`);
    win.document.close();
    win.print();
  };

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '1.25rem', padding: '2rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Your Static QR Code</h2>
      <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '2rem' }}>
        Print this and place it on your counter. Customers scan it to earn stamps.
      </p>

      {/* QR Code Display using a public API */}
      <div id="qr-print-area" ref={canvasRef} style={{ display: 'inline-block', padding: '1rem', background: 'white', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrValue)}&margin=10`}
          alt="Business QR Code"
          width={200}
          height={200}
          style={{ display: 'block', borderRadius: '0.5rem' }}
        />
        <div style={{ marginTop: '0.75rem', fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{shopName}</div>
        <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.25rem' }}>knowffer.app</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <button onClick={handlePrint} className="btn btn-primary" style={{ width: '100%' }}>
          🖨️ Print QR Code
        </button>
        <a
          href={`https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(qrValue)}&margin=10`}
          download={`knowffer-qr-${businessId}.png`}
          className="btn btn-outline"
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          ⬇️ Download PNG
        </a>
      </div>

      <div style={{ marginTop: '1.5rem', padding: '0.75rem', background: 'rgba(59,130,246,0.06)', borderRadius: '0.75rem', border: '1px solid rgba(59,130,246,0.15)', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
        💡 <strong>Tip:</strong> Laminate and place this QR on your counter. A customer simply points their Knowffer app at it to record a visit.
      </div>
    </div>
  );
}
