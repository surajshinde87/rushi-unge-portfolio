import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
  if (!configured) return [];
  const root = configured.endsWith('/') ? configured.slice(0, -1) : configured;
  const now = new Date();
  return [
    { url: root, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${root}/resume`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 }
  ];
}
