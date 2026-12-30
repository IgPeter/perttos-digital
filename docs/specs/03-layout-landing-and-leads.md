# Feature Spec 03: Global Layout, Landing Page, Services & Lead Capture

## 1. Objective
Establish Perttos Digital's visual brand shell (`Navbar`, `Footer`, centered `Container`), build a high-converting Home Page (`/`), Services overview (`/services`), and implement a secure Lead Capture Form (`/contact`) using Next.js Server Actions and Zod.

## 2. Layout & Visual Design System
* **Centered Container:** Every section and page wrapper must use `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` so content sits centered with balanced whitespace on wide screens.
* **Global Navigation (`src/components/layout/Navbar.tsx`):** Sticky top bar with Perttos Digital brand logo/wordmark, navigation links (`Work`, `Services`, `Insights`), and a primary CTA button (`Start a Project` -> `/contact`). Mobile-responsive menu drawer.
* **Global Footer (`src/components/layout/Footer.tsx`):** Agency summary, quick links, contact email, and copyright.
* **Fix `/work` & `/blog` alignment:** Ensure both pages use the centered `max-w-6xl mx-auto` layout wrapper.

## 3. Core Pages & Features
* **Home Page (`src/app/page.tsx`):**
  * **Hero Section:** Bold agency value proposition (Web & Mobile App Engineering + Digital Growth & Sales), primary CTA (`Book a Consultation`), and secondary CTA (`View Selected Work`).
  * **Services Overview Grid:** Two core pillars—1) *Web & Mobile Application Development* and 2) *Traffic Growth & Conversion Optimization*—with clear deliverables.
  * **Featured Work Preview:** Pulls featured case studies dynamically from `getAllCaseStudies()`.
  * **Bottom Conversion Banner:** Direct prompt to start a project.
* **Lead Capture Form (`src/components/features/LeadForm.tsx` & `src/app/contact/page.tsx`):**
  * Fields: Full Name, Work Email, Company/Website (optional), Service Needed (`Web/Mobile App`, `Traffic & Sales Growth`, `Both`), Estimated Budget Range, and Project Brief.
  * Includes a hidden honeypot field (`website_url`) for basic bot spam protection.

## 4. Server Action Contract (`src/app/actions/submit-lead.ts`)
* Validate input using a shared Zod schema (`src/lib/schemas/lead.ts`).
* If `RESEND_API_KEY` is configured in `.env.local`, send an email via Resend; otherwise, log the validated payload cleanly in development mode so local testing works without external API keys.
* Return typed state `{ success: boolean; message: string; errors?: Record<string, string[]> }`.
