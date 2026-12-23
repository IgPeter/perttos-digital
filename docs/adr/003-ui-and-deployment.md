# ADR-003: Self-Hosted VPS Deployment with Docker and Next.js Standalone Output

* **Status:** Accepted
* **Date:** December 2026
* **Supersedes:** ADR-002 (Deployment section only; Tailwind CSS & Shadcn UI remain unchanged)
* **Deciders:** Perttos Digital Engineering

## 1. Context
Perttos Digital already has an active Virtual Private Server (VPS) available for production hosting. Utilizing existing infrastructure avoids additional SaaS hosting fees and keeps all agency services consolidated under one server environment.

## 2. Decision
We will deploy the Next.js application to our existing VPS using:
1. **Next.js `output: 'standalone'`** in `next.config.ts` to produce a minimal, self-contained Node.js production server.
2. **Docker (Multi-Stage Build)** to package the application cleanly and guarantee parity between local development, CI, and the VPS.
3. **GitHub Actions CI/CD** to build the production container/bundle on merges to `main` and deploy automatically via SSH to the VPS.
4. **Reverse Proxy (Nginx or Caddy)** on the VPS to handle SSL termination (Let's Encrypt HTTPS), gzip/brotli compression, and static asset caching.

## 3. Alternatives Considered
* **Vercel (from ADR-002):** Superseded because paying for separate serverless hosting is unnecessary when VPS compute capacity is already paid for and available.
* **Bare-Metal PM2 Deployment (without Docker):** Viable, but Docker prevents Node.js version mismatches on the VPS and makes rollbacks instantaneous.

## 4. Consequences
### Positive
* **Zero Incremental Hosting Cost:** Leverages existing VPS infrastructure.
* **Full Infrastructure Control:** Easy to run background workers, databases, or internal agency tools alongside the portfolio later.
* **Predictable Performance:** Dedicated server resources with zero cold-start latency.

### Negative (Trade-offs)
* **Operational Responsibility:** We are responsible for VPS security updates, reverse proxy SSL configuration, and container uptime monitoring (which we will document in `docs/03-RUNBOOK.md`).
