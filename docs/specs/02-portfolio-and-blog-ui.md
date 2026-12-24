# Feature Spec 02: Portfolio (/work) & Insights (/blog) Pages

## 1. Objective
Expose Perttos Digital's case studies and SEO growth articles via fast, server-rendered Next.js pages with dynamic metadata and interactive category filtering.

## 2. Routes & Rendering Strategy
* `/work` — Lists all case studies with interactive category filtering (`All`, `App Development`, `Growth & Sales`).
* `/work/[slug]` — Static-generated (`generateStaticParams`) detail page rendering full MDX body, client name, and measurable metrics.
* `/blog` — Lists all published articles sorted newest first with reading time and category badges.
* `/blog/[slug]` — Static-generated (`generateStaticParams`) article page with dynamic `generateMetadata` for Open Graph and SEO descriptions.

## 3. Component Boundaries (RSC vs. Client)
* **Server Components:** All page files (`page.tsx`) and detail views remain React Server Components.
* **Client Component (`src/components/features/CaseStudyFilter.tsx`):** Isolated `"use client"` leaf component receiving serialized `CaseStudy[]` props from `/work/page.tsx` to filter cards smoothly in the browser without extra network requests.

## 4. MDX Rendering
* Use `MDXRemote` from `next-mdx-remote/rsc` inside `[slug]/page.tsx` to compile MDX on the server with zero client-side MDX runtime overhead.
