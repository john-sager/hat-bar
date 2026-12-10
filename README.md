# Branded Hat Bar

Mobile-first brochure website for **Branded Hat Bar** (Cypress & Greater Houston, TX), built with **Astro** and **Tailwind CSS v4** — shipping **0 KB of client-side JavaScript** and a photo-first homepage.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

### Production Build & Preview

```bash
npm install
npm run build
npm run preview
```

## Quick Customization Guide

### 1. Update the Business Phone Number (`src/config/site.ts`)

All **Contact Us** triggers (hero, page sections, footer, Contact page, and mobile sticky bottom bar) open a zero-JS Call / Text popup (`src/components/ContactDialog.astro`) whose `tel:` and `sms:` links pull from a single object in `src/config/site.ts`:

```ts
phone: {
  e164: '+13465122920',            // US E.164 format for tel: and sms: links
  displayNumber: '(346) 512-2920', // Formatted display number
  showNumberInline: true,          // Set to false to hide digits below CTA buttons
  contactLabel: 'Contact Us',
  callLabel: 'Call Us',
  textLabel: 'Text Us',
  defaultSmsBody: "Hi Ann & Nicole! I'd love to chat about booking Branded Hat Bar.",
},
```

Email (`brandedhatbar@gmail.com`), social links (`@brandedhatbar`), footer navigation, pricing tiers, founder bios, and FAQs are also centralized in `src/config/site.ts`.

### 2. Swap the Color Palette or Fonts (`src/styles/theme.css`)

All colors, semantic tokens, typography, and radii live in **`src/styles/theme.css`** and are wired into Tailwind via `@theme`. Update the Brand Core Palette hex values at the top of `src/styles/theme.css` to re-theme the entire site in one edit.

### 3. Photos & Future Asset Swaps

- **Homepage / service photos:** Ann’s labeled catalog lives under `public/images/` (see `public/images/README.md`).
- **Circular logo:** Desktop chip + Contact dialog + favicons use `public/images/brand/women-only-circle-full.png` (+ `@2x`; drawing only). Legacy BRANDED circle: `logo-circle.png` (+ `@2x`). Favicons: `favicon.ico` / 16 / 32 / `apple-touch-icon.png`.
- **Individual Founder Portraits:** Look for the `PORTRAIT SWAP SLOT` comment in `src/pages/about.astro`.
- **Amazon Storefront Link:** Set `amazonStorefrontUrl` in `src/config/site.ts` to link “our Amazon storefront” on `/faqs` (Policies section).

## Routes Included

- `/` — Photo-first brochure home (hero, services modals, how-it-works, story, pricing, book strip, closing CTA)
- `/about` — Founders story & bio cards (footer-linked)
- `/faqs` — FAQs + Policies (affiliates, collaborations, booking guidelines)
- `/contact` — Direct Call, Text, Email & social hub (footer-linked)
- `/events` → 301 redirect to `/#book`
- `/policies` → 301 redirect to `/faqs`
