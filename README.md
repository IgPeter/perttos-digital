This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Lead form email configuration

The contact form validates submissions with Zod. If `RESEND_API_KEY` is
missing, submissions are logged to the server console. To deliver leads with
Resend, configure the API key and both email addresses in `.env.local`:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL="Perttos Digital <leads@your-verified-domain.com>"
CONTACT_RECEIVER_EMAIL=perttosdigital@gmail.com
```

The sender address must be verified with Resend before messages can be
delivered. Replace the example sender with a real, verified address in either
`email@example.com` or `Name <email@example.com>` format.

## End-to-end tests

Install the Chromium browser once with `npx playwright install chromium`, then
run `npm run test:e2e`. Playwright starts the development server on port 3100;
lead inquiries in this test server are validated and logged locally without
sending email.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
