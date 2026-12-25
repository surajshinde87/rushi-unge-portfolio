import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
  if (!base) return [];
  const root = base.replace(/\\/$/, '');
  const now = new Date();
  return [
    { url: root, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${root}/resume`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 }
  ];
}
