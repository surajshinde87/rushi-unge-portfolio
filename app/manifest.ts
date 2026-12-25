import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Rushikesh Unge — Data & Insights Portfolio',
    short_name: 'Rushikesh Unge',
    description: 'Data analytics, Power BI and business intelligence portfolio.',
    start_url: '/',
    display: 'standalone',
    background_color: '#101511',
    theme_color: '#101511',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
  };
}
