"use client";

import { useState, useRef } from 'react';
import { getCurrentPosition } from '../../../../lib/geo';

interface ProfileData {
  shopName: string;
  ownerName: string;
  phone: string;
  location: string;
  category: string;
  openTime: string;
  closeTime: string;
  bio: string;
  coverImage: string;
  profileImage: string;
  lat: number | null;
  lng: number | null;
  geofenceRadius: number;
}

interface ProfileSetupProps {
  onComplete: (profile: ProfileData) => void;
}

export default function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [profile, setProfile] = useState<ProfileData>({
    shopName: '', ownerName: '', phone: '', location: '',
    category: '', openTime: '09:00', closeTime: '21:00',
    bio: '', coverImage: '', profileImage: '',
    lat: null, lng: null, geofenceRadius: 100,
  });
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [saving, setSaving] = useState(false);
  const coverRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (type: 'cover' | 'profile', file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile(prev => ({
        ...prev,
        [type === 'cover' ? 'coverImage' : 'profileImage']: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handlePinLocation = async () => {
    setGeoLoading(true);
    setGeoError('');
    try {
      const pos = await getCurrentPosition();
      setProfile(prev => ({ ...prev, lat: pos.lat, lng: pos.lng }));
    } catch (err: any) {
      setGeoError('Could not get location. Please allow location access.');
    }
    setGeoLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.lat || !profile.lng) {
      setGeoError('Please pin your shop location before saving.');
      return;
    }
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    onComplete(profile);
    setSaving(false);
  };

  const field = (label: string, key: keyof ProfileData, type = 'text', placeholder = '') => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={profile[key] as string}
        onChange={e => setProfile(prev => ({ ...prev, [key]: e.target.value }))}
        style={{
          padding: '0.75rem 1rem', borderRadius: '0.75rem',
          border: '1px solid var(--border)', background: 'var(--background)',
          color: 'var(--foreground)', fontSize: '0.95rem', outline: 'none',
          transition: 'border 0.2s ease'
        }}
        onFocus={e => (e.target.style.borderColor = '#3b82f6')}
        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
      />
    </div>
  );

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Build Your Shop Profile</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>This is how customers will discover your business on Knowffer.</p>

      <form onSubmit={handleSave}>
        {/* ─── Cover Photo ─── */}
        <div style={{
          position: 'relative', height: '200px', borderRadius: '1.25rem', overflow: 'hidden',
          background: profile.coverImage ? 'transparent' : 'linear-gradient(135deg, #1e3a5f, #3b82f6)',
          marginBottom: '1rem', cursor: 'pointer', border: '2px dashed var(--border)'
        }}
        onClick={() => coverRef.current?.click()}>
          {profile.coverImage
            ? <img src={profile.coverImage} alt="cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', gap: '0.5rem' }}>
                <span style={{ fontSize: '2.5rem' }}>📷</span>
                <span style={{ fontWeight: 600 }}>Upload Cover Photo</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Click to browse</span>
              </div>
          }
          <input ref={coverRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => e.target.files?.[0] && handleImageUpload('cover', e.target.files[0])} />
        </div>

        {/* ─── Profile Picture ─── */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2rem' }}>
          <div
            onClick={() => profileRef.current?.click()}
            style={{
              width: '90px', height: '90px', borderRadius: '50%', flexShrink: 0,
              background: profile.profileImage ? 'transparent' : '#1e293b',
              border: '3px solid var(--background)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
            }}>
            {profile.profileImage
              ? <img src={profile.profileImage} alt="profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <span style={{ fontSize: '2rem' }}>🏬</span>
            }
            <input ref={profileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => e.target.files?.[0] && handleImageUpload('profile', e.target.files[0])} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{profile.shopName || 'Your Shop Name'}</div>
            <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{profile.category || 'Category'}</div>
          </div>
        </div>

        {/* ─── Form Fields ─── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          {field('Shop Name', 'shopName', 'text', 'e.g. Local Bean Cafe')}
          {field('Owner Name', 'ownerName', 'text', 'e.g. Arjun Mehta')}
          {field('Phone Number', 'phone', 'tel', '+91 98765 43210')}
          {field('Location / Address', 'location', 'text', 'e.g. 12, MG Road, Bangalore')}
        </div>

        {/* Category */}
        <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category</label>
          <select
            value={profile.category}
            onChange={e => setProfile(prev => ({ ...prev, category: e.target.value }))}
            style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)', fontSize: '0.95rem' }}>
            <option value="">Select a category</option>
            <option>☕ Cafe & Beverages</option>
            <option>🍛 Restaurant</option>
            <option>💪 Fitness & Gym</option>
            <option>📚 Bookstore</option>
            <option>💈 Salon & Beauty</option>
            <option>🛍️ Retail & Fashion</option>
            <option>💊 Pharmacy</option>
            <option>🍕 Fast Food</option>
          </select>
        </div>

        {/* Timings */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          {field('Opening Time', 'openTime', 'time')}
          {field('Closing Time', 'closeTime', 'time')}
        </div>

        {/* Bio */}
        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Shop Bio</label>
          <textarea
            placeholder="Tell customers what makes your shop special..."
            value={profile.bio}
            onChange={e => setProfile(prev => ({ ...prev, bio: e.target.value }))}
            rows={3}
            style={{
              padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--border)',
              background: 'var(--background)', color: 'var(--foreground)', fontSize: '0.95rem',
              resize: 'vertical', outline: 'none', fontFamily: 'inherit'
            }}
          />
        </div>

        {/* ─── Pin Shop Location ─── */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            type="button"
            onClick={handlePinLocation}
            disabled={geoLoading}
            style={{
              width: '100%', padding: '0.875rem', borderRadius: '0.75rem',
              border: `2px solid ${profile.lat ? '#10b981' : 'var(--border)'}`,
              background: profile.lat ? 'rgba(16,185,129,0.08)' : 'var(--background)',
              color: profile.lat ? '#10b981' : 'var(--foreground)',
              fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', transition: 'all 0.3s ease'
            }}>
            {geoLoading ? '📡 Detecting Location...' : profile.lat ? `✅ Location Pinned (${profile.lat.toFixed(4)}, ${profile.lng?.toFixed(4)})` : '📍 Pin My Shop Location'}
          </button>
          {geoError && (
            <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#ef4444', padding: '0.6rem', background: 'rgba(239,68,68,0.08)', borderRadius: '0.5rem' }}>
              ⚠️ {geoError}
            </div>
          )}
          {profile.lat && (
            <div style={{ marginTop: '1.25rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                Scan Radius Limit
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input
                  type="range"
                  min={25}
                  max={500}
                  step={25}
                  value={profile.geofenceRadius}
                  onChange={e => setProfile(prev => ({ ...prev, geofenceRadius: Number(e.target.value) }))}
                  style={{ flex: 1, accentColor: '#3b82f6' }}
                />
                <span style={{
                  minWidth: '70px', textAlign: 'center', fontWeight: 700,
                  padding: '0.35rem 0.75rem', borderRadius: '9999px',
                  background: 'rgba(59,130,246,0.1)', color: '#3b82f6', fontSize: '0.875rem'
                }}>
                  {profile.geofenceRadius}m
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.3rem' }}>
                <span>25m (Small shop)</span>
                <span>200m (Mall / large)</span>
                <span>500m (Max)</span>
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#64748b' }}>
                🛡️ Customers must be within <strong>{profile.geofenceRadius}m</strong> of your pinned location to earn a stamp.
              </p>
            </div>
          )}
        </div>

        <button type="submit" disabled={saving} className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}>
          {saving ? 'Saving Profile...' : 'Save Profile & Generate QR Code →'}
        </button>
      </form>
    </div>
  );
}
