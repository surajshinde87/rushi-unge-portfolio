# Rushikesh Unge — Data & Insights Portfolio

A premium, responsive portfolio built with **Next.js App Router, TypeScript, React, Framer Motion and custom CSS**.

## Design
- Editorial dark-green visual system with acid-lime highlights and modern Manrope / DM Sans / DM Mono typography
- Responsive fixed rail, sticky navigation, mobile menu and considered spacing
- Animated data-story hero graphic, reveal transitions and interactive project case studies
- Dedicated profile, experience, projects, toolkit, certifications, education and contact sections
- Original CSS project illustrations (not fabricated screenshots or performance claims)

## SEO
- Search-focused title, description and relevant keywords
- Canonical URL, Open Graph and Twitter metadata
- Generated social preview image at `/opengraph-image`
- Person and WebSite JSON-LD structured data
- Robots policy, XML sitemap and web app manifest
- Semantic headings, mobile viewport and theme metadata

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
Import this repository and use the Next.js preset. Add the environment variable below in Vercel Project Settings → Environment Variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-live-domain.com
```

Use the final production domain (not a preview URL). This value is used for canonical URLs, structured data, sitemap and robots sitemap references.

## Content
Content is based on the résumé supplied for Rushikesh Unge. Project links point to his public GitHub repositories. The résumé route at `/resume` is designed for browser printing / Save as PDF.
