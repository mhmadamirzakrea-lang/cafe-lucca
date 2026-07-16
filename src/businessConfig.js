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

  // ── Currency ─────────────────────────────────────────────────────────────
  // Single symbol prepended to EVERY price across the site (Popular Picks +
  // full Menu). Change it once here.
  currency: '$', // ⇐ EDIT

  // ── Palette ──────────────────────────────────────────────────────────────
  // Rich, immersive "inside a cup of coffee" colors. Edit here — these are
  // applied to CSS variables at runtime (see applyPalette in App.jsx), so every
  // Tailwind color utility across the site updates from this one object.
  // Keys map 1:1 to tokens: `espresso` -> bg-espresso / text-espresso, etc.
  palette: {
    espresso: '#201009', // ⇐ EDIT  darkest — page base, hero, footer
    mocha: '#2A150C', // ⇐ EDIT  mid section layer
    'coffee-brown': '#33200F', // ⇐ EDIT  cards + deeper feature band
    cream: '#F3E7D6', // ⇐ EDIT  warm cream — headings / strong text
    'cream-muted': '#C9B79F', // ⇐ EDIT  muted cream — body copy
    caramel: '#C6873F', // ⇐ EDIT  primary accent / buttons / highlights
    terracotta: '#B15A34', // ⇐ EDIT  secondary accent
    sage: '#4E6B52', // ⇐ EDIT  glossy dark-green leaf tint only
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
    eyebrow: 'Rich. Smooth. Perfect.', // ⇐ EDIT  (script accent label)
    headline: 'A Warmer Way\nto Start Your Day', // ⇐ EDIT  (\n = line break; last line renders in caramel)
    subhead:
      'Sun-drenched mornings, single-origin beans, and that first unhurried sip. Café Lucca is where the city slows down.', // ⇐ EDIT
    primaryCta: { label: 'Explore the Menu', href: '#menu' }, // ⇐ EDIT
    secondaryCta: { label: 'Our Story', href: '#about' }, // ⇐ EDIT
    // Real breaking-frame cup: drop a transparent PNG at the path below.
    // Until it exists, the bundled SVG cutout (cupFallback) is shown.
    cupImage: '/images/hero-cup-splash.png', // ⇐ EDIT
    cupFallback: heroCup, // ⇐ EDIT  (placeholder shown if the PNG is missing)
    cupAlt: 'A cup of Café Lucca coffee with a dynamic splash bursting out', // ⇐ EDIT
    // Row of small trust badges (lucide icon names + labels).
    badges: [
      { icon: 'Bean', label: 'Premium Beans' }, // ⇐ EDIT
      { icon: 'Flame', label: 'Expertly Roasted' }, // ⇐ EDIT
      { icon: 'Heart', label: 'Made With Love' }, // ⇐ EDIT
    ],
  },

  // ── About / "More Than Just Coffee" ──────────────────────────────────────
  about: {
    eyebrow: 'About Us', // ⇐ EDIT  (script accent label)
    title: 'More Than Just Coffee', // ⇐ EDIT
    accentWord: 'Coffee', // ⇐ EDIT  (this word in the title renders in caramel)
    body: 'We source in tiny lots, roast in-house every week, and pull every shot like it matters — because it does. Pull up a chair; the good stuff takes a moment.', // ⇐ EDIT
    // Each value point pairs a lucide-react icon name with its label.
    // icon options: any lucide-react icon (e.g. Leaf, Flame, Coffee, Heart).
    valueProps: [
      { icon: 'Leaf', text: 'Ethically sourced, single-origin beans' }, // ⇐ EDIT
      { icon: 'Flame', text: 'Roasted in-house, in small weekly batches' }, // ⇐ EDIT
      { icon: 'Coffee', text: 'Oat, almond & house-made syrups, always' }, // ⇐ EDIT
      { icon: 'Heart', text: 'A slow, sunlit room that welcomes you to stay' }, // ⇐ EDIT
    ],
    cta: { label: 'Learn More', href: '#menu' }, // ⇐ EDIT
    // (Optional) photo collage — not used by the current About design, kept
    // here in case you want to reintroduce imagery later.
    collage: [
      { src: collage1, alt: 'Barista pouring latte art' }, // ⇐ EDIT
      { src: collage2, alt: 'Warm café interior in morning light' }, // ⇐ EDIT
      { src: collage3, alt: 'Fresh roasted coffee beans' }, // ⇐ EDIT
    ],
  },

  // ── Popular Picks (carousel) ─────────────────────────────────────────────
  // Prices use the top-level `currency` above.
  popularPicks: {
    eyebrow: 'Our Signature', // ⇐ EDIT  (script accent label)
    title: 'Popular Picks', // ⇐ EDIT
    subtitle: 'The regulars order these on repeat.', // ⇐ EDIT
    viewAllCta: { label: 'View Full Menu', href: '#menu' }, // ⇐ EDIT  (button below the carousel)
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

  // ── Full Menu (tabbed / filterable) ──────────────────────────────────────
  // The entire menu lives here — categories + items. Edit freely: names, descs,
  // prices (numbers; the top-level `currency` is prepended automatically), and
  // image paths. Images are plain public-folder paths (/images/...): drop the
  // matching .jpg files into `public/images/` and they appear automatically —
  // until then a clean placeholder is shown so the layout always works.
  // Every field below is editable. // ⇐ EDIT
  menu: [
    {
      id: 'espresso',
      title: 'Espresso Based',
      items: [
        { name: 'Espresso', desc: 'Strong and bold — pure coffee in its truest form.', price: 3.2, img: '/images/menu-espresso.jpg' },
        { name: 'Americano', desc: 'Espresso and hot water. Simple, smooth, mellow.', price: 3.6, img: '/images/menu-americano.jpg' },
        { name: 'Latte', desc: 'Espresso and steamed milk. Creamy and comforting.', price: 4.4, img: '/images/menu-latte.jpg' },
        { name: 'Cappuccino', desc: 'Espresso with equal steamed milk and foam. Rich and balanced.', price: 4.2, img: '/images/menu-cappuccino.jpg' },
        { name: 'Flat White', desc: 'Espresso and steamed milk. Smooth, velvety, strong.', price: 4.6, img: '/images/menu-flat-white.jpg' },
        { name: 'Mocha', desc: 'Espresso, chocolate and steamed milk. Coffee and chocolate in love.', price: 4.8, img: '/images/menu-mocha.jpg' },
        { name: 'Macchiato', desc: 'Espresso with a splash of milk. Bold with a hint of soft.', price: 3.8, img: '/images/menu-macchiato.jpg' },
      ],
    },
    {
      id: 'milk',
      title: 'Milk Based',
      items: [
        { name: 'Caffè Latte', desc: 'Espresso with lots of steamed milk. Mild, creamy, cozy.', price: 4.5, img: '/images/menu-caffe-latte.jpg' },
        { name: 'Dirty Chai Latte', desc: 'Chai latte with a shot of espresso. Spiced, warm, energizing.', price: 4.9, img: '/images/menu-dirty-chai.jpg' },
        { name: 'Matcha Latte', desc: 'Matcha and steamed milk. Earthy, calm, refreshing.', price: 4.9, img: '/images/menu-matcha-latte.jpg' },
        { name: 'Golden Latte', desc: 'Turmeric, spices and steamed milk. Warm, cozy, healing.', price: 4.9, img: '/images/menu-golden-latte.jpg' },
        { name: 'Hot Chocolate', desc: 'Chocolate and steamed milk. Sweet, rich, nostalgic.', price: 4.2, img: '/images/menu-hot-chocolate.jpg' },
        { name: 'White Mocha', desc: 'Espresso, white chocolate and milk. Sweet, smooth, dreamy.', price: 4.8, img: '/images/menu-white-mocha.jpg' },
      ],
    },
    {
      id: 'iced',
      title: 'Iced',
      items: [
        { name: 'Iced Americano', desc: 'Espresso, cold water and ice. Crisp, clean, refreshing.', price: 3.9, img: '/images/menu-iced-americano.jpg' },
        { name: 'Iced Latte', desc: 'Espresso, milk and ice. Cool, smooth bliss.', price: 4.6, img: '/images/menu-iced-latte.jpg' },
        { name: 'Iced Mocha', desc: 'Espresso, chocolate, milk and ice. A treat in a cup.', price: 4.9, img: '/images/menu-iced-mocha.jpg' },
        { name: 'Cold Brew', desc: 'Steeped in cold water. Smooth, less acidic, strong.', price: 4.8, img: '/images/menu-cold-brew.jpg' },
        { name: 'Nitro Cold Brew', desc: 'Cold brew infused with nitrogen. Velvety and bold.', price: 5.2, img: '/images/menu-nitro-cold-brew.jpg' },
        { name: 'Iced Caramel Macchiato', desc: 'Milk, vanilla, espresso, ice and caramel. Sweet and beautiful.', price: 5.2, img: '/images/menu-iced-caramel-macchiato.jpg' },
        { name: 'Iced Spanish Latte', desc: 'Espresso and sweetened condensed milk over ice. Sweet and bold.', price: 5.0, img: '/images/menu-iced-spanish-latte.jpg' },
      ],
    },
    {
      id: 'brewed',
      title: 'Brewed',
      items: [
        { name: 'Drip Coffee', desc: 'Classic brewed coffee. Simple, balanced, reliable.', price: 3.0, img: '/images/menu-drip.jpg' },
        { name: 'Pour Over', desc: 'Hand-poured perfection. Clean, aromatic, smooth.', price: 4.2, img: '/images/menu-pour-over.jpg' },
        { name: 'French Press', desc: 'Steeped and pressed. Full-bodied and rich.', price: 4.0, img: '/images/menu-french-press.jpg' },
        { name: 'Aeropress', desc: 'Smooth, rich, low acidity. Perfect balance.', price: 4.2, img: '/images/menu-aeropress.jpg' },
      ],
    },
    {
      id: 'specialty',
      title: 'Specialty',
      items: [
        { name: 'Affogato', desc: 'Espresso over ice cream. Sweet, bold, indulgent.', price: 5.4, img: '/images/menu-affogato.jpg' },
        { name: 'Irish Coffee', desc: 'Coffee, Irish whiskey, sugar and cream. Warm and strong.', price: 6.5, img: '/images/menu-irish-coffee.jpg' },
        { name: 'Vietnamese', desc: 'Strong coffee, condensed milk and ice. Sweet and bold.', price: 4.8, img: '/images/menu-vietnamese.jpg' },
        { name: 'Cloud Coffee', desc: 'Whipped coffee over milk. Light, fluffy, trendy.', price: 5.0, img: '/images/menu-cloud-coffee.jpg' },
      ],
    },
  ],

  // Optional heading copy for the full-menu section.
  menuSection: {
    eyebrow: 'The Full Menu', // ⇐ EDIT
    title: 'Every Cup We Pour', // ⇐ EDIT
    subtitle: 'Pick a category and explore — from single shots to slow specialties.', // ⇐ EDIT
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
    title: 'Stay in the Loop', // ⇐ EDIT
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
        heading: 'Quick Links', // ⇐ EDIT
        links: [
          { label: 'Home', href: '#home' }, // ⇐ EDIT
          { label: 'About', href: '#about' }, // ⇐ EDIT
          { label: 'Menu', href: '#menu' }, // ⇐ EDIT
          { label: 'Popular Picks', href: '#picks' }, // ⇐ EDIT
        ],
      },
      {
        heading: 'Customer Care', // ⇐ EDIT
        links: [
          { label: 'Perks & Rewards', href: '#perks' }, // ⇐ EDIT
          { label: 'Reservations', href: '#contact' }, // ⇐ EDIT
          { label: 'Hours', href: '#contact' }, // ⇐ EDIT
        ],
      },
    ],
    // Rendered under the "Contact Us" heading.
    contact: {
      heading: 'Contact Us', // ⇐ EDIT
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
