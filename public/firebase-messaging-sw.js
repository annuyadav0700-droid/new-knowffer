// Firebase Messaging Service Worker
// IMPORTANT: This file MUST be named exactly firebase-messaging-sw.js
// and placed in the /public directory.

importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAHRBWACpAVN-Uc54hpA1VSNiyasNdMke0',
  authDomain: 'knowffers.firebaseapp.com',
  projectId: 'knowffers',
  storageBucket: 'knowffers.firebasestorage.app',
  messagingSenderId: '55801157823',
  appId: '1:55801157823:web:4152d6a5a601fed1a48e0a',
});

const messaging = firebase.messaging();

// Handle background push notifications (when app is closed / in background)
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Background push received:', payload);

  const { title, body, icon } = payload.notification || {};

  const notificationTitle = title || '🎉 New Offer on Knowffer!';
  const notificationOptions = {
    body: body || 'A shop you visited has a new offer for you.',
    icon: icon || '/icons/icon-192x192.png',
    badge: '/icons/icon-192x192.png',
    tag: 'knowffer-offer',          // replaces previous notification instead of stacking
    renotify: true,
    vibrate: [200, 100, 200],
    data: payload.data || {},
    actions: [
      { action: 'view', title: '👀 View Offer' },
      { action: 'dismiss', title: 'Dismiss' },
    ],
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click — open/focus the app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'dismiss') return;

  // Navigate to customer dashboard when notification is clicked
  const targetUrl = '/dashboard/customer';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If app is already open, focus it
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      // Otherwise open a new window
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
