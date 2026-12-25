import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined;
const title = 'Rushikesh Unge | Data Analyst & Power BI Portfolio';
const description = 'Explore the data analytics portfolio of Rushikesh Unge: Power BI dashboards, SQL, Excel reporting, Python, business intelligence projects and enterprise operations experience.';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: '%s | Rushikesh Unge' },
  description,
  applicationName: 'Rushikesh Unge Portfolio',
  keywords: [
    'Rushikesh Unge', 'Data Analyst', 'Power BI Developer', 'Power BI Portfolio',
    'Business Intelligence Analyst', 'SQL Analyst', 'Excel Reporting', 'Data Visualization',
    'Python Data Analysis', 'Microsoft PL-300', 'Azure DP-900', 'Pune Data Analyst',
    'Data Analytics Projects', 'Spotify Data Analysis', 'Pizza Sales Dashboard'
  ],
  authors: [{ name: 'Rushikesh Unge', url: 'https://www.linkedin.com/in/rushi-unge/' }],
  creator: 'Rushikesh Unge',
  publisher: 'Rushikesh Unge',
  category: 'technology',
  alternates: siteUrl ? { canonical: '/' } : undefined,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Rushikesh Unge — Data & Insights',
    title,
    description,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Rushikesh Unge — Data Analyst and Business Intelligence Portfolio' }]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image']
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg' }
};

export const viewport: Viewport = { themeColor: '#101511', width: 'device-width', initialScale: 1, colorScheme: 'dark' };

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rushikesh Unge',
  jobTitle: 'Data Analyst | Business Intelligence',
  description,
  email: 'mailto:rushikeshunge@gmail.com',
  telephone: '+91 96659 24486',
  address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Deogiri College' },
  worksFor: { '@type': 'Organization', name: 'Tata Consultancy Services' },
  sameAs: ['https://www.linkedin.com/in/rushi-unge/', 'https://github.com/Rushi-Unge']
};
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Rushikesh Unge — Data & Insights',
  description,
  inLanguage: 'en-IN',
  ...(siteUrl ? { url: siteUrl.toString() } : {})
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-IN"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, websiteSchema]).replace(/</g, '\\u003c') }} />
    {children}
  </body></html>;
}
