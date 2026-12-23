# System Architecture: Perttos Digital Web Platform

## 1. High-Level System Overview
Perttos Digital is a modern, server-first web application built with Next.js (App Router). It separates static/editorial content (case studies, blog posts) from dynamic server mutations (lead capture form submissions).

## 2. Core Technical Layers
* **Presentation Layer (UI):** React Server Components (RSC) by default for zero-bundle-size static UI. Client Components (`"use client"`) isolated strictly to interactive elements (portfolio category filters, mobile nav drawer, contact form state).
* **Content & Data Layer:** File-based **MDX** stored locally in `/content/case-studies` and `/content/blog`. Parsed at build time with type-safe frontmatter validation. *(Zero external database cost or latency for v1.0)*.
* **Mutation & Integration Layer:** **Next.js Server Actions** handling lead capture submissions, validated with **Zod**, protected by rate-limiting/honeypot fields, and delivered via **Resend** (transactional email).
* **Styling & Component System:** **Tailwind CSS** + **Shadcn UI** (accessible Radix primitives owned directly in our codebase).

## 3. Directory Structure (Feature & Domain-Oriented)
```text
perttos-digital/
├── docs/                     # Engineering documentation (PRD, Architecture, ADRs)
├── content/                  # Markdown/MDX files for case studies & blog articles
│   ├── case-studies/
│   └── blog/
├── src/
│   ├── app/                  # Next.js App Router (Routes, Layouts, Metadata)
│   │   ├── (marketing)/      # Route group for public pages (home, services, work, blog)
│   │   └── api/              # Webhooks or healthcheck endpoints if needed
│   ├── components/
│   │   ├── ui/               # Reusable primitives (buttons, inputs, cards)
│   │   ├── layout/           # Navbar, Footer, Section wrappers
│   │   └── features/         # Domain components (CaseStudyFilter, ContactForm)
│   ├── lib/                  # Utilities, MDX parser, email client, Zod schemas
│   └── types/                # Shared TypeScript interfaces
└── tests/                    # Unit (Vitest) and E2E (Playwright) tests