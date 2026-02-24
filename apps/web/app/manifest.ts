import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Newme Rentals',
    short_name: 'Newme',
    start_url: '/',
    display: 'standalone',
    background_color: '#020617',
    theme_color: '#020617',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }]
  };
}
