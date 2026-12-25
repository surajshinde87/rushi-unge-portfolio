import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { title: 'Rushikesh Unge — Data Analyst & BI Portfolio', description: 'Data analysis, Power BI, reporting and business intelligence portfolio of Rushikesh Unge.', keywords: ['Rushikesh Unge','Data Analyst','Power BI','SQL','Business Intelligence'], openGraph: { title: 'Rushikesh Unge — Data, with direction.', description: 'Data analysis and business intelligence portfolio.', type: 'website' } };
export const viewport: Viewport = { themeColor: '#101511', width: 'device-width', initialScale: 1 };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
