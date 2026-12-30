# Operations Runbook: Perttos Digital Web Platform

## 1. Architecture & Hosting Summary
* **Server:** Linux VPS (`/opt/perttos-digital`)
* **Runtime:** Docker (`ghcr.io/<your-github-username>/perttos-digital:latest`) bound to `127.0.0.1:3000`
* **Reverse Proxy & SSL:** Nginx / Caddy terminating TLS on ports 80/443
* **Health Endpoint:** `https://<your-domain>/api/health`

## 2. Routine Content Publishing (New Case Study or Blog Post)
1. Create a new `.mdx` file in `content/case-studies/` or `content/blog/` (and add images under `public/images/work/`).
2. Run local checks: `npx tsc --noEmit && npm test && npm run build`.
3. Open a Pull Request to `main`. Once CI passes and PR is merged, GitHub Actions builds and deploys the updated container automatically (~2 minutes).

## 3. Environment Variables (`/opt/perttos-digital/.env` on VPS)
* `NODE_ENV=production`
* `RESEND_API_KEY=<your_resend_key>`
* `CONTACT_RECEIVER_EMAIL=inquiry@mail.perttos.com`

## 4. Common Operational Commands (On VPS)
* **Check container status:** `docker ps`
* **View live application logs:** `docker logs -f perttos-digital-web`
* **Restart application manually:** `cd /opt/perttos-digital && docker compose up -d --force-recreate`
* **Rollback to previous image:** Update image tag in `docker-compose.yml` to previous Git SHA and run `docker compose up -d`
* **View live application logs:** `docker logs -f perttos-digital-web`
* **Restart application manually:** `cd /opt/perttos-digital && docker compose up -d --force-recreate`
* **Reload Nginx safely:** `sudo nginx -t && sudo systemctl reload nginx`
* **Rollback to previous image:** Replace `:latest` in `docker-compose.yml` with the previous Git commit SHA tag and run `docker compose up -d`

## 5. Post-Launch Verification Checklist
* [ ] Verify HTTPS certificate loads cleanly with no mixed-content warnings
* [ ] Submit a live test message on `/contact` and confirm email delivery
* [ ] Run Google Lighthouse audit (Target: 95+ Performance, 100 SEO, 95+ Accessibility)
* [ ] Verify `/sitemap.xml` and `/robots.txt` are accessible to search engines
