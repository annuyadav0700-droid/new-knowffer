import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Knowffers — Loyalty Rewards Platform',
    short_name: 'Knowffers',
    description: 'Earn stamps, unlock rewards at local shops near you.',
    start_url: '/dashboard/customer',
    display: 'standalone',
    background_color: '#EFEFEF',
    theme_color: '#E9631A',
    orientation: 'portrait',
    categories: ['lifestyle', 'shopping', 'business'],
    icons: [
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Scan QR',
        short_name: 'Scan',
        description: 'Scan a shop QR to earn stamps',
        url: '/dashboard/customer',
        icons: [{ src: '/icons/icon.svg', sizes: 'any' }],
      },
      {
        name: 'My Rewards',
        short_name: 'Rewards',
        description: 'View your reward cards',
        url: '/dashboard/customer',
        icons: [{ src: '/icons/icon.svg', sizes: 'any' }],
      },
    ],
  };
}
