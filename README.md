# MXV Clothing Store Template

A reusable, brand-configurable clothing-store mockup built with Next.js, TypeScript, Tailwind CSS, Framer Motion and Zustand.

## Per-client rebrand

Each prospect gets a separate repository and Vercel project generated from this template. ThriftWithIzzy's original repository and production deployment are not used as client workspaces.

For a normal mockup, update `lib/brand-config.ts` only:
- `name`, `slug`, `wordmark` and optional `logoSrc` (put supplied logo files under `public/`).
- `orderPrefix` for generated order/checkout references (for example `ABC-...`).
- `storageNamespace`, which must be unique per brand to isolate cart, product edits and currency preferences in browser storage.
- `tagline`, SEO values and editable `copy` strings.
- `colors`: `primary`, `background`, `accent`, `text`, `muted`.
- `fonts` and `googleFontsUrl` if the prospect needs a different Google Fonts pairing.
- WhatsApp, email and optional Instagram details under `contact`.

The order prefix is configurable and automatically applied at checkout. Keep it short and unique.

## Demo scope

The wardrobe navigation, sample catalogue, product demo, Garment Passport, Lookbook, Build a Fit, bag, demo checkout, currency conversion and Owner Studio remain supplied. For an unsolicited preview, change brand identity only; do not add products or alter navigation.

## Deploying a client edition

1. Generate a fresh repository from the GitHub template.
2. Edit `lib/brand-config.ts` and add the supplied logo asset under `public/` if required.
3. Confirm `orderPrefix` and `storageNamespace` are unique.
4. Create a separate Vercel project linked to that repository.
5. Use the client's preferred `*.vercel.app` project slug if available; connect a custom domain after purchase if requested.

Never copy live `.env` secrets into prospect demos or commit them to GitHub.
