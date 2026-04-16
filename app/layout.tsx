import type { Metadata, Viewport } from 'next';
import './globals.css';
import ServiceWorkerRegistrar from './sw-register';
import PublicShell from './PublicShell';

export const metadata: Metadata = {
  title: 'Knowffers — Loyalty Rewards Platform',
  description: 'Earn stamps and unlock rewards at local shops near you. The smartest loyalty app for local businesses.',
  keywords: ['loyalty', 'rewards', 'stamps', 'local business', 'knowffers'],
  authors: [{ name: 'Knowffers Inc.' }],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icons/icon.svg',
    apple: '/icons/icon.svg',
    shortcut: '/icons/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#E9631A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegistrar />
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
