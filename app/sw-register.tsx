"use client";

import { useEffect } from 'react';
import { getToken, onMessage } from 'firebase/messaging';
import { getMessagingInstance } from '../lib/firebase';

export default function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setup = async () => {
      // 1. Register the main PWA service worker
      if ('serviceWorker' in navigator) {
        try {
          await navigator.serviceWorker.register('/sw.js');
          console.log('[Knowffer PWA] Service Worker registered');
        } catch (err) {
          console.error('[Knowffer PWA] SW registration failed:', err);
        }
      }

      // 2. Register Firebase messaging service worker separately
      let firebaseSWReg: ServiceWorkerRegistration | undefined;
      if ('serviceWorker' in navigator) {
        try {
          firebaseSWReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
          console.log('[Knowffer FCM] Firebase SW registered');
        } catch (err) {
          console.error('[Knowffer FCM] Firebase SW failed:', err);
        }
      }

      // 3. Request notification permission
      if (!('Notification' in window)) return;
      
      let permission = Notification.permission;
      if (permission === 'default') {
        permission = await Notification.requestPermission();
      }
      if (permission !== 'granted') {
        console.log('[Knowffer FCM] Notification permission denied');
        return;
      }

      // 4. Get FCM token
      try {
        const messaging = await getMessagingInstance();
        if (!messaging) return;

        const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
        const token = await getToken(messaging, {
          vapidKey,
          serviceWorkerRegistration: firebaseSWReg,
        });

        if (!token) {
          console.warn('[Knowffer FCM] No FCM token received');
          return;
        }

        console.log('[Knowffer FCM] Token obtained:', token.substring(0, 20) + '...');

        // 5. Save token to Supabase if user is logged in + associated with a business
        const userId = sessionStorage.getItem('knowffer_uid');
        // businessId is set when customer scans a QR — for now we store against all visited businesses
        const businessId = sessionStorage.getItem('knowffer_last_business');

        if (userId && businessId) {
          await fetch('/api/save-fcm-token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, userId, businessId }),
          });
          console.log('[Knowffer FCM] Token saved to Supabase');
        }

        // 6. Handle foreground push notifications (app is open)
        onMessage(messaging, (payload) => {
          console.log('[Knowffer FCM] Foreground message:', payload);
          const { title, body } = payload.notification || {};

          // Show in-app toast if Notification API can't show while foregrounded
          if (Notification.permission === 'granted') {
            new Notification(title || '🎉 New Offer!', {
              body: body || 'Check out the latest offer.',
              icon: '/icons/icon-192x192.png',
              tag: 'knowffer-offer',
            });
          }
        });

      } catch (err) {
        console.error('[Knowffer FCM] Error getting token:', err);
      }
    };

    setup();
  }, []);

  return null;
}
