# ILMORA Labs website

Next.js (App Router) + TypeScript + Tailwind v4 + Framer Motion + React Hook Form/Zod + Resend.

## Run
    npm install
    cp .env.example .env.local   # fill in values
    npm run dev                  # http://localhost:3000
    npm run build && npm start

## Environment variables
- `NEXT_PUBLIC_SITE_URL` production URL (canonical, sitemap, Open Graph). Update when the custom domain is connected.
- `RESEND_API_KEY` enables contact-form email. Without it the API returns 503 and the form shows a "contact us directly" message (it never claims a message was sent).
- `CONTACT_EMAIL` recipient (default ilmoralabs@gmail.com).
- `CONTACT_FROM` optional sender. Use a verified Resend domain; the default is Resend's onboarding sender, which can only deliver to the Resend account owner's email until a domain is verified.

## Deploy to Vercel
Push to GitHub, import the repo at vercel.com/new (framework: Next.js, no extra settings), add the env vars above, deploy.

## Notes
- Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit (in-memory, best effort per serverless instance).
- Dashboard previews are illustrative and labelled as sample data.
- Fonts (Sora, Manrope) are bundled locally from @fontsource; no Google Fonts request at build or runtime.
