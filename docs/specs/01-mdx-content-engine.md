# Feature Spec 01: MDX Content Engine

## 1. Objective
Build a type-safe content layer that reads `.mdx` files from `/content/case-studies` and `/content/blog`, validates their frontmatter, and exposes clean server-side functions to Next.js pages.

## 2. Data Schemas
### Case Study Frontmatter (`/content/case-studies/*.mdx`)
* `title`: string (required)
* `slug`: string (derived from filename)
* `client`: string (required)
* `category`: `"app-development" | "growth-sales"` (matches PRD US-02)
* `summary`: string (required)
* `metrics`: string[] (e.g., `["+145% Organic Traffic", "2.4x Conversion Rate"]`)
* `publishedAt`: string (ISO date `YYYY-MM-DD`)
* `featured`: boolean (default `false`)
* `featuredOrder`: positive integer (optional; lower numbers appear first among featured case studies, before entries without an order)

### Blog Post Frontmatter (`/content/blog/*.mdx`)
* `title`: string (required)
* `slug`: string (derived from filename)
* `excerpt`: string (required)
* `category`: `"engineering" | "growth" | "business"`
* `publishedAt`: string (ISO date `YYYY-MM-DD`)
* `readingTime`: string (calculated automatically based on word count)

## 3. Public API (`src/lib/content.ts`)
* `getAllCaseStudies(): Promise<CaseStudy[]>` — sorted newest first
* `getCaseStudyBySlug(slug: string): Promise<CaseStudyWithBody | null>`
* `getAllBlogPosts(): Promise<BlogPost[]>` — sorted newest first
* `getBlogPostBySlug(slug: string): Promise<BlogPostWithBody | null>`

## 4. Edge Cases & Constraints
* Must run exclusively on the server (Node `fs` and `path`).
* If a directory is empty or missing, return `[]` rather than crashing the build.
* Throw a descriptive build-time error if a required frontmatter field is missing.
