## Core Reference Documents
Always align implementations with:
- `docs/01-PRD-PF.md` (User stories and MVP boundaries)
- `docs/02-ARCHITECTURE-PF.md` (Folder structure and data flow)
- `docs/adr/` (Accepted technical decisions)

## Tech Stack & Standards
- **Framework:** Next.js (App Router) with strict TypeScript (`no any`).
- **Rendering:** Default to **React Server Components (RSC)**. Only add `"use client"` when browser interactivity (`useState`, `useEffect`, event listeners) is strictly required, and push `"use client"` down to the smallest leaf component.
- **Styling:** Tailwind CSS + Shadcn UI components located in `src/components/ui/`. Use semantic HTML (`<main>`, `<section>`, `<article>`, `<nav>`) and WCAG AA contrast/accessibility attributes.
- **Content:** Case studies and blog posts live in `/content/case-studies` and `/content/blog` as MDX files with typed frontmatter.
- **Forms & Mutations:** Use Next.js Server Actions validated on both client and server with **Zod**.

## Code Organization Rules
- `src/components/ui/` -> Reusable generic UI primitives
- `src/components/layout/` -> Structural layout components (Header, Footer, Container)
- `src/components/features/` -> Perttos Digital domain components (CaseStudyGrid, ServiceCard, LeadForm)
- `src/lib/` -> Pure utility functions, MDX parsers, Zod schemas, external clients

## Testing & Commits
- Write unit tests for utilities and schemas in `tests/` using Vitest.
- Follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).