// ────────────────────────────────────────────────────────────────────────────
//  businessConfig.js  —  Café Lucca
//  SINGLE SOURCE OF TRUTH. Every editable field is marked with  // ⇐ EDIT
//  Swap the brand name, copy, prices, links, and image paths here and the whole
//  site updates. No need to touch component code.
//
//  IMAGES: the layout ships with lightweight SVG placeholders so it works out of
//  the box. To use your own transparent PNG cutouts, drop them in /src/assets
//  (or /public) and point the path at them below — e.g. '/src/assets/cup.png'
//  imported, or '/hero-cup.png' from /public.
// ────────────────────────────────────────────────────────────────────────────

// Asset imports — Vite resolves & fingerprints these. Replace the .svg files in
// src/assets with your real transparent PNGs (keep the same variable names) or
// change the import paths here.
import heroCup from './assets/hero-cup.svg' // ⇐ EDIT  (transparent cup + splash cutout, the star of the hero)
import leaf from './assets/leaf.svg' // ⇐ EDIT  (glossy coffee leaf)
import beanCluster from './assets/beans.svg' // ⇐ EDIT  (scattered coffee beans cluster)
import collage1 from './assets/collage-1.svg' // ⇐ EDIT  (about-section photo #1)
import collage2 from './assets/collage-2.svg' // ⇐ EDIT  (about-section photo #2)
import collage3 from './assets/collage-3.svg' // ⇐ EDIT  (about-section photo #3)
import drinkLatte from './assets/drink-latte.svg' // ⇐ EDIT
import drinkMocha from './assets/drink-mocha.svg' // ⇐ EDIT
import drinkColdBrew from './assets/drink-coldbrew.svg' // ⇐ EDIT
import drinkFlatWhite from './assets/drink-flatwhite.svg' // ⇐ EDIT
import drinkCortado from './assets/drink-cortado.svg' // ⇐ EDIT

export const businessConfig = {
  // ── Brand ────────────────────────────────────────────────────────────────
  brand: {
    name: 'Café Lucca', // ⇐ EDIT  (easy-to-swap placeholder brand name)
    tagline: 'Specialty Coffee House', // ⇐ EDIT
    // Optional logo image path; leave null to render the name as text.
    logo: null, // ⇐ EDIT  (e.g. '/logo.svg')
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  nav: {
    links: [
      { label: 'Home', href: '#home' }, // ⇐ EDIT
      { label: 'About', href: '#about' }, // ⇐ EDIT
      { label: 'Menu', href: '#menu' }, // ⇐ EDIT
      { label: 'Perks', href: '#perks' }, // ⇐ EDIT
      { label: 'Contact', href: '#contact' }, // ⇐ EDIT
    ],
    cta: { label: 'Order Now', href: '#menu' }, // ⇐ EDIT
  },

  // ── Hero ─────────────────────────────────────────────────────────────────
  hero: {
    eyebrow: 'Slow-roasted · Small batch', // ⇐ EDIT
    headline: 'A Warmer Way\nto Start Your Day', // ⇐ EDIT  (\n forces a line break)
    subhead:
      'Sun-drenched mornings, single-origin beans, and that first unhurried sip. Café Lucca is where the city slows down.', // ⇐ EDIT
    primaryCta: { label: 'Explore the Menu', href: '#menu' }, // ⇐ EDIT
    secondaryCta: { label: 'Our Story', href: '#about' }, // ⇐ EDIT
    cupImage: heroCup, // ⇐ EDIT  (the breaking-frame cup + splash)
    cupAlt: 'A cup of Café Lucca coffee with a dynamic splash bursting out', // ⇐ EDIT
    // Small trust stat shown under the buttons.
    stat: { value: '4.9★', label: 'from 2,400+ regulars' }, // ⇐ EDIT
  },

  // ── About / "More Than Just Coffee" ──────────────────────────────────────
  about: {
    eyebrow: 'Since 2014', // ⇐ EDIT
    title: 'More Than\nJust Coffee', // ⇐ EDIT
    body: 'We source in tiny lots, roast in-house every week, and pull every shot like it matters — because it does. Pull up a chair; the good stuff takes a moment.', // ⇐ EDIT
    valueProps: [
      'Ethically sourced, single-origin beans', // ⇐ EDIT
      'Roasted in-house, in small weekly batches', // ⇐ EDIT
      'Oat, almond & house-made syrups, always', // ⇐ EDIT
      'A slow, sunlit room that welcomes you to stay', // ⇐ EDIT
    ],
    collage: [
      { src: collage1, alt: 'Barista pouring latte art' }, // ⇐ EDIT
      { src: collage2, alt: 'Warm café interior in morning light' }, // ⇐ EDIT
      { src: collage3, alt: 'Fresh roasted coffee beans' }, // ⇐ EDIT
    ],
  },

  // ── Popular Picks (carousel) ─────────────────────────────────────────────
  menu: {
    eyebrow: 'Popular Picks', // ⇐ EDIT
    title: 'Signature Drinks', // ⇐ EDIT
    subtitle: 'The regulars order these on repeat.', // ⇐ EDIT
    currency: '$', // ⇐ EDIT
    products: [
      {
        name: 'Honey Oat Latte', // ⇐ EDIT
        desc: 'Double shot, steamed oat milk, a thread of raw honey.', // ⇐ EDIT
        price: '5.40', // ⇐ EDIT
        image: drinkLatte, // ⇐ EDIT
        badge: 'Bestseller', // ⇐ EDIT  (leave '' for none)
      },
      {
        name: 'Velvet Mocha', // ⇐ EDIT
        desc: 'Dark cocoa, espresso, and a soft cloud of foam.', // ⇐ EDIT
        price: '5.90', // ⇐ EDIT
        image: drinkMocha, // ⇐ EDIT
        badge: '', // ⇐ EDIT
      },
      {
        name: 'Sunlit Cold Brew', // ⇐ EDIT
        desc: 'Steeped 18 hours, bright, smooth, low-acid.', // ⇐ EDIT
        price: '4.80', // ⇐ EDIT
        image: drinkColdBrew, // ⇐ EDIT
        badge: 'New', // ⇐ EDIT
      },
      {
        name: 'Classic Flat White', // ⇐ EDIT
        desc: 'Ristretto shots, silky microfoam, no fuss.', // ⇐ EDIT
        price: '4.60', // ⇐ EDIT
        image: drinkFlatWhite, // ⇐ EDIT
        badge: '', // ⇐ EDIT
      },
      {
        name: 'Caramel Cortado', // ⇐ EDIT
        desc: 'Equal parts espresso and milk, house caramel.', // ⇐ EDIT
        price: '4.90', // ⇐ EDIT
        image: drinkCortado, // ⇐ EDIT
        badge: '', // ⇐ EDIT
      },
    ],
  },

  // ── Features strip ───────────────────────────────────────────────────────
  features: [
    { icon: 'delivery', title: 'Free Delivery', text: 'On orders over $20, city-wide.' }, // ⇐ EDIT
    { icon: 'fast', title: 'Fresh & Fast', text: 'Roasted this week, brewed to order.' }, // ⇐ EDIT
    { icon: 'secure', title: 'Secure Payment', text: 'Encrypted checkout, every time.' }, // ⇐ EDIT
    { icon: 'loyalty', title: 'Loyalty Rewards', text: 'Every 10th cup is on the house.' }, // ⇐ EDIT
  ],

  // ── Newsletter ───────────────────────────────────────────────────────────
  newsletter: {
    title: 'Join the morning list', // ⇐ EDIT
    subtitle: 'Seasonal roasts, quiet-hour invites, and the occasional free pastry. No spam.', // ⇐ EDIT
    placeholder: 'you@example.com', // ⇐ EDIT
    buttonLabel: 'Subscribe', // ⇐ EDIT
    successMessage: 'Welcome in — check your inbox for a little something.', // ⇐ EDIT
  },

  // ── Footer ───────────────────────────────────────────────────────────────
  footer: {
    blurb: 'A warm, sunlit specialty coffee house. Slow mornings encouraged.', // ⇐ EDIT
    columns: [
      {
        heading: 'Visit', // ⇐ EDIT
        links: [
          { label: 'Find Us', href: '#contact' }, // ⇐ EDIT
          { label: 'Hours', href: '#contact' }, // ⇐ EDIT
          { label: 'Reservations', href: '#contact' }, // ⇐ EDIT
        ],
      },
      {
        heading: 'Explore', // ⇐ EDIT
        links: [
          { label: 'Menu', href: '#menu' }, // ⇐ EDIT
          { label: 'Our Story', href: '#about' }, // ⇐ EDIT
          { label: 'Perks', href: '#perks' }, // ⇐ EDIT
        ],
      },
    ],
    contact: {
      address: '18 Maple Court, Old Town', // ⇐ EDIT
      phone: '(555) 019-2043', // ⇐ EDIT
      email: 'hello@cafelucca.co', // ⇐ EDIT
      hours: 'Mon–Sun · 7am – 6pm', // ⇐ EDIT
    },
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' }, // ⇐ EDIT
      { label: 'Facebook', href: 'https://facebook.com' }, // ⇐ EDIT
      { label: 'TikTok', href: 'https://tiktok.com' }, // ⇐ EDIT
    ],
    legal: '© 2026 Café Lucca. All rights reserved.', // ⇐ EDIT
  },

  // ── Decorative assets (parallax leaves & beans) ──────────────────────────
  // Shared cutouts reused across sections for framing accents.
  decor: {
    leaf, // ⇐ EDIT
    beans: beanCluster, // ⇐ EDIT
  },
}

export default businessConfig
