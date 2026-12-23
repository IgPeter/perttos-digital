# ADR-002: Tailwind CSS, Shadcn UI, and Vercel Deployment

* **Status:** Accepted
* **Date:** December 2026
* **Deciders:** Perttos Digital Engineering

## 1. Context
Perttos Digital needs a distinctive, high-converting, accessible UI that loads rapidly across desktop and mobile devices (including variable mobile connections). We also need a deployment pipeline that supports automated preview builds for every Pull Request and zero-downtime production releases.

## 2. Decision
We will use:
1. **Tailwind CSS** for utility-first styling with custom design tokens (brand colors, typography scale).
2. **Shadcn UI (Radix Primitives)** for accessible interactive components (dialogs, form inputs, tabs) copied directly into `src/components/ui/`.
3. **Vercel** for hosting, automatic CI/CD preview deployments, and global Edge CDN caching.

## 3. Alternatives Considered
* **Material UI / Chakra UI:** Rejected due to heavier runtime JavaScript bundles and more rigid styling overrides.
* **Self-Hosted VPS (Docker/Nginx):** Rejected for v1.0 to avoid server maintenance overhead when static/edge hosting handles our traffic profile effortlessly.

## 4. Consequences
### Positive
* **Zero Runtime CSS Overhead:** Tailwind compiles to minimal static CSS at build time.
* **Full Code Ownership:** Shadcn UI components live inside our repository, allowing GitHub Copilot to inspect and customize them directly without black-box library abstractions.
* **Instant Preview Environments:** Every Git branch automatically gets a live preview URL for testing before merging.

### Negative (Trade-offs)
* **Manual Component Updates:** Because Shadcn components are copied into our repo rather than installed via `npm`, upstream accessibility fixes require manually updating the component file.
