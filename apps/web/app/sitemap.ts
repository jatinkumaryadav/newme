import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://newme.vercel.app';
  return ['/', '/search', '/dashboard', '/admin'].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'daily',
    priority: 0.8
  }));
}
