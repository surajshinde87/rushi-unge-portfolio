import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
  const base = configured ? (configured.endsWith('/') ? configured.slice(0, -1) : configured) : undefined;
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    ...(base ? { sitemap: `${base}/sitemap.xml`, host: base } : {})
  };
}
