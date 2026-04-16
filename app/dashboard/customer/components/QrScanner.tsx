"use client";

import { useEffect, useRef, useState } from 'react';
import { getCurrentPosition, getDistanceMeters } from '../../../../lib/geo';

interface QrScannerProps {
  onResult: (result: string, distanceMeters: number) => void;
  onClose: () => void;
  shopLat: number;
  shopLng: number;
  geofenceRadius?: number; // Custom radius set by the owner (default 100m)
}

export default function QrScanner({ onResult, onClose, shopLat, shopLng, geofenceRadius = 100 }: QrScannerProps) {
  const scannerRef = useRef<any>(null);
  const [status, setStatus] = useState<'scanning' | 'checking' | 'error'>('scanning');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let html5Qrcode: any;

    const initScanner = async () => {
      const { Html5Qrcode } = await import('html5-qrcode');
      html5Qrcode = new Html5Qrcode('qr-reader');
      scannerRef.current = html5Qrcode;

      await html5Qrcode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        async (decodedText: string) => {
          // Stop camera immediately
          await html5Qrcode.stop();
          setStatus('checking');

          try {
            // Get customer's current location
            const pos = await getCurrentPosition();
            const distance = getDistanceMeters(pos.lat, pos.lng, shopLat, shopLng);

            if (distance > geofenceRadius) {
              // Customer is too far — FRAUD BLOCKED
              setStatus('error');
              setErrorMsg(
                `You are ${Math.round(distance)}m away from this shop. You must be within ${geofenceRadius}m to earn a stamp.`
              );
            } else {
              // Valid! Within geofence radius
              onResult(decodedText, distance);
            }
          } catch {
            setStatus('error');
            setErrorMsg('Location access is required to verify you are at the shop. Please allow location access and try again.');
          }
        },
        () => {} // Ignore per-frame errors
      );
    };

    initScanner();

    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, [onResult, shopLat, shopLng]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)',
      zIndex: 1000, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', padding: '1.5rem' }}>

        {status === 'scanning' && (
          <>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.25rem' }}>
              Point at the shop QR code
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
              📍 Your location will be verified automatically
            </p>

            <div id="qr-reader" style={{ width: '100%', borderRadius: '1rem', overflow: 'hidden' }} />

            {/* Scan frame corners */}
            <div style={{ position: 'absolute', top: '80px', left: '50%', transform: 'translateX(-50%)', width: '260px', height: '260px', pointerEvents: 'none' }}>
              {['tl', 'tr', 'bl', 'br'].map((c) => (
                <div key={c} style={{
                  position: 'absolute', width: '28px', height: '28px', borderColor: '#3b82f6', borderStyle: 'solid',
                  borderWidth: c.includes('t') && c.includes('l') ? '3px 0 0 3px' : c === 'tr' ? '3px 3px 0 0' : c === 'bl' ? '0 0 3px 3px' : '0 3px 3px 0',
                  top: c.includes('t') ? 0 : 'auto', bottom: c.includes('b') ? 0 : 'auto',
                  left: c.includes('l') ? 0 : 'auto', right: c.includes('r') ? 0 : 'auto',
                }} />
              ))}
            </div>
          </>
        )}

        {status === 'checking' && (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📡</div>
            <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Verifying Location...</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
              Checking that you are physically at this shop
            </p>
          </div>
        )}

        {status === 'error' && (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚫</div>
            <h2 style={{ color: '#ef4444', marginBottom: '0.75rem' }}>Scan Blocked</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {errorMsg}
            </p>
            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '0.75rem', padding: '0.75rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>
              🛡️ Knowffer protects businesses from fake scans using real-time GPS verification.
            </div>
          </div>
        )}

        <button onClick={onClose} style={{
          marginTop: '1.5rem', width: '100%', padding: '0.875rem',
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '0.75rem', color: 'white', fontSize: '1rem', cursor: 'pointer'
        }}>
          {status === 'error' ? 'Go Back' : 'Cancel'}
        </button>
      </div>
    </div>
  );
}
