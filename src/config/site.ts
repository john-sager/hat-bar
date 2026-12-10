/**
 * ============================================================================
 * BRANDED HAT BAR — CENTRALIZED SITE & CONTACT CONFIGURATION
 * ============================================================================
 * QUICK EDIT — PHONE NUMBER:
 * Update the `phone` object below to plug in your real business number.
 * Every "Call Us" and "Text Us" button across the entire website (hero, page
 * sections, Contact page, and sticky mobile bottom bar) reads from
 * this single config file.
 * ============================================================================
 */

export const siteConfig = {
  name: 'Branded Hat Bar',
  tagline: 'Your Story, Branded. A Custom Hat Experience.',
  description:
    'Branded Hat Bar is a mobile custom hat bar based in Cypress, TX serving the Greater Houston metro and beyond — bringing custom felt, suede, wool, and straw hats, accessories, and live branding to private parties, pop-ups, and online builds.',
  location: {
    city: 'Cypress, TX',
    serviceArea: 'Greater Houston metro (travel available further for a travel fee; nationwide via Online Hat Build)',
    shortArea: 'Cypress & Greater Houston, TX',
  },

  /**
   * --------------------------------------------------------------------------
   * PHONE NUMBER CONFIGURATION
   * --------------------------------------------------------------------------
   * To change the business phone number across the entire site:
   * 1. Update `e164` in +1XXXXXXXXXX format (used for `tel:` and `sms:` links).
   * 2. Update `displayNumber` with how you want it formatted on screen.
   * 3. Toggle `showNumberInline` to show/hide the formatted number below CTAs.
   */
  phone: {
    e164: '+13465122920',
    displayNumber: '(346) 512-2920',
    showNumberInline: true,
    contactLabel: 'Contact Us',
    callLabel: 'Call Us',
    textLabel: 'Text Us',
    defaultSmsBody:
      "Hi Ann & Nicole! I'd love to chat about booking Branded Hat Bar.",
  },

  email: 'brandedhatbar@gmail.com',

  social: {
    handle: '@brandedhatbar',
    instagram: 'https://www.instagram.com/brandedhatbar/',
    facebook: 'https://www.facebook.com/brandedhatbar',
  },

  /**
   * Optional future storefront / affiliate link (kept null until provided).
   * Add your Amazon storefront URL here to automatically link it on /faqs (Policies section).
   */
  amazonStorefrontUrl: null as string | null,

  /** Top chrome is the desktop floating brand chip only — no secondary page links. */
  nav: [] as readonly { label: string; href: string }[],

  /** Footer-only destinations (brochure homepage + light utility pages). */
  footerNav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Book', href: '/#book' },
    { label: 'About', href: '/about' },
    { label: 'FAQs & Policies', href: '/faqs' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

/** Returns a ready-to-use `tel:` URI from `siteConfig.phone.e164`. */
export function getTelHref(): string {
  const cleaned = siteConfig.phone.e164.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/** Returns a ready-to-use `sms:` URI with an optional pre-filled message. */
export function getSmsHref(message?: string): string {
  const cleaned = siteConfig.phone.e164.replace(/[^\d+]/g, '');
  const body = message ?? siteConfig.phone.defaultSmsBody;
  if (!body) return `sms:${cleaned}`;
  return `sms:${cleaned}?&body=${encodeURIComponent(body)}`;
}

/** Returns a `mailto:` URI for `siteConfig.email`. */
export function getMailtoHref(subject?: string): string {
  if (!subject) return `mailto:${siteConfig.email}`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;
}

/** Transparent pricing tiers extracted from Branded Hat Bar FAQs. */
export const hatPricingTiers = [
  {
    name: 'Kids Hats',
    price: '$75',
    badge: 'For Little Ones',
    fitNote: 'Fun, custom-styled hats sized for kids',
    description:
      'Includes hat + 3 bands + 2 feathers + 1 brooch + simple brand.',
  },
  {
    name: 'Suede Hats',
    price: '$150',
    badge: 'Soft & Classic',
    fitNote: 'Includes inner elastic band for added security',
    description:
      'Includes hat + 3 bands + 2 feathers + 1 brooch + simple brand.',
  },
  {
    name: 'Wool Hats',
    price: '$200',
    badge: 'Most Popular',
    fitNote: '100% wool/felt, one size fits most with adjustable inner band',
    description:
      'Includes hat + 3 bands + 2 feathers + 1 brooch + simple brand.',
  },
  {
    name: 'Premium Hats',
    price: '$250+',
    badge: 'Tailored Fit',
    fitNote: 'Sized S, M, L (special-order fitted hats available with ~2 weeks notice)',
    description:
      'Includes hat + 3 bands + 2 feathers + 1 brooch + simple brand.',
  },
] as const;

/** Verbatim FAQ content from Branded Hat Bar's site inventory. */
export const faqItems = [
  {
    question: 'How do I book a party?',
    answer: [
      'Contact us through our website or social media (@brandedhatbar), to discuss availability. We require a minimum of 8 hats to book a party. Private parties require $200 deposit to reserve calendar date.',
    ],
  },
  {
    question: 'Do I need to make a reservation?',
    answer: [
      'Reservations are preferred. Call or text us to reserve your spot at an upcoming private party or pop-up. Walk-ins are always welcome, however we can not promise there will not be a wait.',
    ],
  },
  {
    question: 'What are your prices?',
    answer: [
      'Kids hats - $75; Suede - $150; Wool - $200; Premium - $250+',
      'Price of hats includes a hat + 3 bands + 2 feathers + 1 brooch + simple brand.',
      '*Additional charge for extra embellishments or extensive branding.',
    ],
  },
  {
    question: 'What type of hats do you carry?',
    answer: [
      'We carry several different brands of hats. We have wide brim, cowboy, and straw hats. Material of our hats range from 100% wool/felt hats, suede and straw.',
      "We also carry women's trucker hats with feather embellishments as well as men's trucker hats with blank leather patches that can be branded with anything that can fit.",
    ],
  },
  {
    question: 'How do your hats fit?',
    answer: [
      'Most of our wool hats are “one size fits most” with an adjustable inner band. Our premium hats come in S, M, L. Our suede hats are not adjustable but do have an inner elastic band for added security. We can also add foam hat band adjusters for a perfect fit. Concerned we don’t have a large enough hat for you? We can special order fitted hats! This will take about 2 weeks so please plan accordingly.',
    ],
  },
  {
    question: 'What do I need for a party?',
    answer: [
      'Just your friends and a spot to come together. We bring everything we need; hats, accessories, tables, mirror, a shelf for hats and branding tools.',
      'We do use open flame and need access to electricity for branding. Note, branding of hats does put off that burning smell, like salon during a perm, ventilation is a must!',
    ],
  },
  {
    question: 'Can I bring my own hat to be decorated?',
    answer: [
      'Yes! There is a $50 decorating fee for personal hats. Embellishments are priced $5 per item added, branding ranges from $5-$100 depending on intricacy. Only hats that are 100% wool, suede and some straw hats can be branded. Polyester blend hats will not be branded.',
    ],
  },
  {
    question: 'Can I get other items branded?',
    answer: [
      'Yes! We love getting creative! We can brand any leather items as well. We have branded boots, baseball gloves, wallets and leather purses. Bring them to your next event and we would be happy to work with them!',
    ],
  },
] as const;

/** Verbatim founder bios transcribed from the original Canva bio cards. */
export const founders = [
  {
    name: 'Ann',
    role: 'Co-Founder · Creative Vision & Styling',
    monogram: 'A',
    portraitNote:
      'Swap in a clean individual portrait of Ann in src/assets/images/ when available.',
    paragraphs: [
      "The creative vision, the artist and the dreamer behind Branded Hat Bar. Loves all things design; interior, fashion and events. She's always been the go to girl among family and friends for advice on outfits, home decor, or planning a party!",
      'Married to her high school sweetheart with two amazing boys, and two crazy lab pups!',
      'Loves her morning coffee, shopping, and traveling with her husband and boys.',
      "If you're stuck and not sure where to start with your hat, Ann will ask a few questions and have a vision for you in seconds!",
    ],
  },
  {
    name: 'Nicole',
    role: 'Co-Founder · Craft, Detail & Custom Branding',
    monogram: 'N',
    portraitNote:
      'Swap in a clean individual portrait of Nicole in src/assets/images/ when available.',
    paragraphs: [
      'The detail oriented, organized, logical side behind Branded Hat Bar. Has always loved crafting and creating things. Grew up in a family of talented artists and creators which gave her a love for all things hand made and personalized.',
      'Married to her college sweetheart with two active boys and two goldendoodles!',
      'Loves a sunny day by the pool, the lake, or the beach and watching her boys play sports.',
      "If you're looking for a specific design or logo branded on your hat, Nicole loves to bring your vision to life!",
    ],
  },
] as const;
