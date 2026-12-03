# Branded Hat Bar

Mobile-first brochure website for **Branded Hat Bar** (Cypress & Greater Houston, TX), built with **Astro** and **Tailwind CSS v4** — shipping **0 KB of client-side JavaScript** and optimized responsive images via `astro:assets`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Quick Customization Guide

### 1. Update the Business Phone Number (`src/config/site.ts`)

All **Contact Us** triggers (hero, page sections, header, footer, Contact page, and mobile sticky bottom bar) open a zero-JS Call / Text popup (`src/components/ContactDialog.astro`) whose `tel:` and `sms:` links pull from a single object in `src/config/site.ts`:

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

Email (`brandedhatbar@gmail.com`), social links (`@brandedhatbar`), navigation items, pricing tiers, founder bios, and FAQs are also centralized in `src/config/site.ts`.

### 2. Swap the Color Palette or Fonts (`src/styles/theme.css`)

All colors, semantic tokens, typography, and radii live in **`src/styles/theme.css`** and are wired into Tailwind via `@theme`. Update the Brand Core Palette hex values at the top of `src/styles/theme.css` to re-theme the entire site in one edit:

- `--brand-white` (`#ffffff`)
- `--brand-ivory` (`#f8f6f2`)
- `--brand-logo-canvas` (`#f0efed`)
- `--brand-sand` (`#dcd9d0`)
- `--brand-terracotta` (`#d4967d`)
- `--brand-sage` (`#495a58`)
- `--brand-pine` (`#3f4a49`)

### 3. Future Asset Swaps (Logo & Founder Portraits)

- **Transparent SVG Logo:** Currently uses the optimized raster logo `src/assets/images/brand-logo-square.png` inside a matching `#f0efed` frame. When a transparent SVG logo is available, drop it into `src/assets/images/` and swap the import in `src/components/Header.astro`, `src/components/Footer.astro`, and `src/pages/index.astro`.
- **Individual Founder Portraits:** Ann and Nicole's bios on `/about` are clean, accessible HTML cards (replacing the old 7–8 MB Canva PNGs). Look for the `PORTRAIT SWAP SLOT` comment in `src/pages/about.astro` to swap in clean individual portraits when ready.
- **Amazon Storefront Link:** Set `amazonStorefrontUrl` in `src/config/site.ts` to automatically link "our Amazon storefront" on `/policies`.

## Routes Included (v1)

- `/` — Home (Hero with Call/Text CTA, Welcome, Brand It, Experiences & Pricing glance)
- `/services` — Mobile Hat Bar experiences, transparent hat pricing, BYOH & leather branding
- `/events` — Private parties, pop-ups, and Online Hat Build booking guide
- `/about` — Founders story & accessible HTML bio cards for Ann and Nicole
- `/faqs` — Zero-JS native `<details>` FAQ accordion
- `/contact` — Direct Call, Text, Email & social booking hub (no contact form barrier)
- `/policies` — Affiliate disclosure, brand collaborations & deposit guidelines
