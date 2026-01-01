# ROC Build — High-Conversion Homepage

Single-page, mobile-first construction company site for **ROC Build** (Auckland).

Primary goal: phone calls + quote enquiries.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS (no component libraries)

## Quick Start

Install deps:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

## Project Structure

- `src/app/page.tsx` — Homepage sections (Hero → Footer)
- `src/app/layout.tsx` — Global SEO metadata and document shell
- `src/components/*` — Reusable UI components
- `src/images/*` — Local site images used on the homepage

## Images

The homepage uses local images imported from `src/images/` with `next/image`.

To swap imagery, replace files in `src/images/` (keep names the same) or update the imports in `src/app/page.tsx`.

## Quote Enquiries

The “Get a Free Quote” form posts to a lightweight API route:

- `src/app/api/quote/route.ts`

Right now it logs submissions to the server console (placeholder for email/CRM integration).

## Content & Branding

- Business: ROC Build (Auckland-based)
- Phone CTA: 022 676 8816 (click-to-call)
- Address: 10 Waitati Place, New Windsor, Auckland

## Notes

- Tailwind styles live in `src/app/globals.css` and component classNames.
- Only the homepage is implemented (no extra pages).
# builders-app
