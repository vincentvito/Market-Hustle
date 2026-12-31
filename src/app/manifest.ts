import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Market Hustle',
    short_name: 'Market Hustle',
    description: "Buy low. Sell high. Don't go broke.",
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#030d21',
    theme_color: '#030d21',
    orientation: 'portrait',
    categories: ['games', 'finance'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
