# ADR-001: Next.js App Router, TypeScript, and Local MDX for v1.0

* **Status:** Accepted
* **Date:** December 2026
* **Deciders:** Perttos Digital Engineering

## 1. Context
Perttos Digital needs a high-performance, SEO-optimized agency portfolio that showcases web/mobile development and digital growth case studies. As a business focused on online traffic and sales, search engine visibility and fast load speeds on mobile networks are critical. We also want rapid development velocity without maintaining complex backend infrastructure for v1.0.

## 2. Decision
We will build the platform using:
1. **Next.js (App Router) with TypeScript** using Static Site Generation (SSG) for marketing pages, case studies, and blog posts.
2. **Local MDX files** for managing case studies and blog content instead of a third-party Headless CMS or database.
3. **Next.js Server Actions** with Zod validation for handling contact/lead forms.

## 3. Alternatives Considered
* **Standard React SPA (Vite):** Rejected because client-side rendering hurts initial SEO indexing and requires extra setup for meta tags and sitemaps.
* **Headless CMS (Sanity / Contentful):** Rejected for v1.0 to avoid third-party vendor setup, API rate limits, and extra complexity while the team is small. We can migrate MDX to a CMS in v2.0 if non-technical editors need access.

## 4. Consequences
### Positive
* **Maximum Speed & SEO:** Pages compile to static HTML/CSS at build time, serving instantly from a CDN with full search engine crawlability.
* **Git-Based Content Workflow:** Case studies and blog posts are version-controlled alongside code, allowing Copilot to help draft and format MDX files.
* **Zero Infrastructure Cost:** No database hosting fees required at launch.

### Negative (Trade-offs)
* **Requires Rebuild for Content Updates:** Publishing a new blog post or case study requires a Git commit and automated redeploy (takes ~60 seconds on Vercel/Cloudflare).
* **No Non-Technical Admin UI:** Content updates must be done in Markdown/MDX rather than a web dashboard.
