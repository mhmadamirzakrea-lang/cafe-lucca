// ────────────────────────────────────────────────────────────────────────────
//  businessConfig.js  —  Café Lucca
//  SINGLE SOURCE OF TRUTH. Every editable field is marked with  // ⇐ EDIT
//
//  LANGUAGES: all user-facing copy lives under `en` and `nl` below — the same
//  shape twice. The EN/NL toggle in the navbar swaps between them instantly.
//  Drink names stay in their original form in both languages; descriptions,
//  headings, buttons and labels are translated.
//
//  MENU IMAGES: drink photos are resolved AUTOMATICALLY from the item name —
//  drop files into src/assets/menu/ (any of "menu-dirty-chai-latte.jpg",
//  "menu-dirty-chai.jpg", "dirty-chai-latte.jpg" match the "Dirty Chai Latte"
//  item). No per-item path needed; missing images get a clean placeholder and
//  a console warning naming the file it looked for.
//
//  OTHER IMAGES (hero cup, leaf/bean accents, About collage) live in
//  /public/images and are referenced by path below.
// ────────────────────────────────────────────────────────────────────────────

export const businessConfig = {
  // ── Brand (not language-specific) ────────────────────────────────────────
  brand: {
    name: 'Café Lucca', // ⇐ EDIT  (easy-to-swap placeholder brand name)
    tagline: 'Specialty Coffee House', // ⇐ EDIT
    logo: null, // ⇐ EDIT  (optional logo path, e.g. '/logo.svg'; null = text)
  },

  // ── Currency ─────────────────────────────────────────────────────────────
  currency: '$', // ⇐ EDIT  (prepended to every price, both languages)

  // ── Order email endpoint (Formspree) ─────────────────────────────────────
  // Checkout POSTs the order here as JSON. Paste your own Formspree form URL.
  formspreeEndpoint: 'https://formspree.io/f/mbdngppj', // ⇐ EDIT

  // ── Languages available in the navbar toggle ─────────────────────────────
  languages: [
    { code: 'en', label: 'EN' }, // ⇐ EDIT
    { code: 'nl', label: 'NL' }, // ⇐ EDIT
  ],

  // ── Palette ──────────────────────────────────────────────────────────────
  // Applied to CSS variables at runtime (see applyPalette in App.jsx); every
  // Tailwind color utility follows this one object.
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

  // ── Decorative / structural images (not language-specific) ───────────────
  decor: {
    leaf: '/images/leaf.png', // ⇐ EDIT  (glossy leaf accent, transparent PNG)
    beans: '/images/coffee-beans.png', // ⇐ EDIT  (bean accent, transparent PNG)
    heroCup: '/images/hero-cup-splash.png', // ⇐ EDIT  (breaking-frame hero cutout)
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  ENGLISH — all user-facing copy // ⇐ EDIT
  // ══════════════════════════════════════════════════════════════════════════
  en: {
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

    hero: {
      eyebrow: 'Rich. Smooth. Perfect.', // ⇐ EDIT  (script accent label)
      headline: 'A Warmer Way\nto Start Your Day', // ⇐ EDIT  (\n = line break; last line renders in caramel)
      subhead:
        'Sun-drenched mornings, single-origin beans, and that first unhurried sip. Café Lucca is where the city slows down.', // ⇐ EDIT
      primaryCta: { label: 'Explore the Menu', href: '#menu' }, // ⇐ EDIT
      secondaryCta: { label: 'Our Story', href: '#about' }, // ⇐ EDIT
      cupAlt: 'A cup of Café Lucca coffee with a dynamic splash bursting out', // ⇐ EDIT
      badges: [
        { icon: 'Bean', label: 'Premium Beans' }, // ⇐ EDIT
        { icon: 'Flame', label: 'Expertly Roasted' }, // ⇐ EDIT
        { icon: 'Heart', label: 'Made With Love' }, // ⇐ EDIT
      ],
      // Words looped in the infinite marquee across the hero's lower area.
      marquee: [
        'Espresso', 'Cappuccino', 'Cold Brew', 'Flat White', // ⇐ EDIT
        'Mocha', 'Latte', 'Macchiato', 'Affogato', // ⇐ EDIT
      ],
      // Count-up stats row. `value` is the target number; `prefix`/`suffix`
      // wrap it (e.g. "2,400+", "4.9★"); `label` sits beneath.
      stats: [
        { value: 2400, prefix: '', suffix: '+', label: 'Happy Regulars' }, // ⇐ EDIT
        { value: 15, prefix: '', suffix: '', label: 'Coffee Varieties' }, // ⇐ EDIT
        { value: 10, prefix: '', suffix: '+', label: 'Years of Pour' }, // ⇐ EDIT
        { value: 4.9, prefix: '', suffix: '★', label: 'Average Rating' }, // ⇐ EDIT
      ],
    },

    about: {
      eyebrow: 'About Us', // ⇐ EDIT  (script accent label)
      title: 'More Than Just Coffee', // ⇐ EDIT
      accentWord: 'Coffee', // ⇐ EDIT  (this word in the title renders in caramel)
      body: 'We source in tiny lots, roast in-house every week, and pull every shot like it matters — because it does. Pull up a chair; the good stuff takes a moment.', // ⇐ EDIT
      valueProps: [
        { icon: 'Leaf', text: 'Ethically sourced, single-origin beans' }, // ⇐ EDIT
        { icon: 'Flame', text: 'Roasted in-house, in small weekly batches' }, // ⇐ EDIT
        { icon: 'Coffee', text: 'Oat, almond & house-made syrups, always' }, // ⇐ EDIT
        { icon: 'Heart', text: 'A slow, sunlit room that welcomes you to stay' }, // ⇐ EDIT
      ],
      cta: { label: 'Learn More', href: '#menu' }, // ⇐ EDIT
      yearsBadge: { value: '10+', label: 'years of pour' }, // ⇐ EDIT
      // [0] = large frame, [1] = small top frame, [2] = beans frame.
      collage: [
        { src: '/images/about-main.jpg', alt: 'Inside Café Lucca — warm light over the espresso bar' }, // ⇐ EDIT
        { src: '/images/about-top.jpg', alt: 'A barista finishing a pour at Café Lucca' }, // ⇐ EDIT
        { src: '/images/about-beans.jpg', alt: 'Freshly roasted coffee beans' }, // ⇐ EDIT
      ],
    },

    popularPicks: {
      eyebrow: 'Our Signature', // ⇐ EDIT  (script accent label)
      title: 'Popular Picks', // ⇐ EDIT
      subtitle: 'The regulars order these on repeat.', // ⇐ EDIT
      viewAllCta: { label: 'View Full Menu', href: '#menu' }, // ⇐ EDIT
      products: [
        { name: 'Honey Oat Latte', desc: 'Double shot, steamed oat milk, a thread of raw honey.', price: 5.4, badge: 'Bestseller' }, // ⇐ EDIT
        { name: 'Velvet Mocha', desc: 'Dark cocoa, espresso, and a soft cloud of foam.', price: 5.9, badge: '' }, // ⇐ EDIT
        { name: 'Sunlit Cold Brew', desc: 'Steeped 18 hours, bright, smooth, low-acid.', price: 4.8, badge: 'New' }, // ⇐ EDIT
        { name: 'Classic Flat White', desc: 'Ristretto shots, silky microfoam, no fuss.', price: 4.6, badge: '' }, // ⇐ EDIT
        { name: 'Caramel Cortado', desc: 'Equal parts espresso and milk, house caramel.', price: 4.9, badge: '' }, // ⇐ EDIT
      ],
    },

    menuSection: {
      eyebrow: 'The Full Menu', // ⇐ EDIT
      title: 'Every Cup We Pour', // ⇐ EDIT
      subtitle: 'Pick a category and explore — from single shots to slow specialties.', // ⇐ EDIT
      expandLabel: 'View Full Menu', // ⇐ EDIT
      collapseLabel: 'Show Less', // ⇐ EDIT
    },

    // Full menu — images resolve automatically from each item's name.
    menu: [
      {
        id: 'espresso',
        title: 'Espresso Based', // ⇐ EDIT
        items: [
          { name: 'Espresso', desc: 'Strong and bold — pure coffee in its truest form.', price: 3.2 }, // ⇐ EDIT
          { name: 'Americano', desc: 'Espresso and hot water. Simple, smooth, mellow.', price: 3.6 }, // ⇐ EDIT
          { name: 'Latte', desc: 'Espresso and steamed milk. Creamy and comforting.', price: 4.4 }, // ⇐ EDIT
          { name: 'Cappuccino', desc: 'Espresso with equal steamed milk and foam. Rich and balanced.', price: 4.2 }, // ⇐ EDIT
          { name: 'Flat White', desc: 'Espresso and steamed milk. Smooth, velvety, strong.', price: 4.6 }, // ⇐ EDIT
          { name: 'Mocha', desc: 'Espresso, chocolate and steamed milk. Coffee and chocolate in love.', price: 4.8 }, // ⇐ EDIT
          { name: 'Macchiato', desc: 'Espresso with a splash of milk. Bold with a hint of soft.', price: 3.8 }, // ⇐ EDIT
        ],
      },
      {
        id: 'milk',
        title: 'Milk Based', // ⇐ EDIT
        items: [
          { name: 'Caffè Latte', desc: 'Espresso with lots of steamed milk. Mild, creamy, cozy.', price: 4.5 }, // ⇐ EDIT
          { name: 'Dirty Chai Latte', desc: 'Chai latte with a shot of espresso. Spiced, warm, energizing.', price: 4.9 }, // ⇐ EDIT
          { name: 'Matcha Latte', desc: 'Matcha and steamed milk. Earthy, calm, refreshing.', price: 4.9 }, // ⇐ EDIT
          { name: 'Golden Latte', desc: 'Turmeric, spices and steamed milk. Warm, cozy, healing.', price: 4.9 }, // ⇐ EDIT
          { name: 'Hot Chocolate', desc: 'Chocolate and steamed milk. Sweet, rich, nostalgic.', price: 4.2 }, // ⇐ EDIT
          { name: 'White Mocha', desc: 'Espresso, white chocolate and milk. Sweet, smooth, dreamy.', price: 4.8 }, // ⇐ EDIT
        ],
      },
      {
        id: 'iced',
        title: 'Iced', // ⇐ EDIT
        items: [
          { name: 'Iced Americano', desc: 'Espresso, cold water and ice. Crisp, clean, refreshing.', price: 3.9 }, // ⇐ EDIT
          { name: 'Iced Latte', desc: 'Espresso, milk and ice. Cool, smooth bliss.', price: 4.6 }, // ⇐ EDIT
          { name: 'Iced Mocha', desc: 'Espresso, chocolate, milk and ice. A treat in a cup.', price: 4.9 }, // ⇐ EDIT
          { name: 'Cold Brew', desc: 'Steeped in cold water. Smooth, less acidic, strong.', price: 4.8 }, // ⇐ EDIT
          { name: 'Nitro Cold Brew', desc: 'Cold brew infused with nitrogen. Velvety and bold.', price: 5.2 }, // ⇐ EDIT
          { name: 'Iced Caramel Macchiato', desc: 'Milk, vanilla, espresso, ice and caramel. Sweet and beautiful.', price: 5.2 }, // ⇐ EDIT
          { name: 'Iced Spanish Latte', desc: 'Espresso and sweetened condensed milk over ice. Sweet and bold.', price: 5.0 }, // ⇐ EDIT
        ],
      },
      {
        id: 'brewed',
        title: 'Brewed', // ⇐ EDIT
        items: [
          { name: 'Drip Coffee', desc: 'Classic brewed coffee. Simple, balanced, reliable.', price: 3.0 }, // ⇐ EDIT
          { name: 'Pour Over', desc: 'Hand-poured perfection. Clean, aromatic, smooth.', price: 4.2 }, // ⇐ EDIT
          { name: 'French Press', desc: 'Steeped and pressed. Full-bodied and rich.', price: 4.0 }, // ⇐ EDIT
          { name: 'Aeropress', desc: 'Smooth, rich, low acidity. Perfect balance.', price: 4.2 }, // ⇐ EDIT
        ],
      },
      {
        id: 'specialty',
        title: 'Specialty', // ⇐ EDIT
        items: [
          { name: 'Affogato', desc: 'Espresso over ice cream. Sweet, bold, indulgent.', price: 5.4 }, // ⇐ EDIT
          { name: 'Irish Coffee', desc: 'Coffee, Irish whiskey, sugar and cream. Warm and strong.', price: 6.5 }, // ⇐ EDIT
          { name: 'Vietnamese', desc: 'Strong coffee, condensed milk and ice. Sweet and bold.', price: 4.8 }, // ⇐ EDIT
          { name: 'Cloud Coffee', desc: 'Whipped coffee over milk. Light, fluffy, trendy.', price: 5.0 }, // ⇐ EDIT
        ],
      },
    ],

    features: [
      { icon: 'delivery', title: 'Free Delivery', text: 'On orders over $20, city-wide.' }, // ⇐ EDIT
      { icon: 'fast', title: 'Fresh & Fast', text: 'Roasted this week, brewed to order.' }, // ⇐ EDIT
      { icon: 'secure', title: 'Secure Payment', text: 'Encrypted checkout, every time.' }, // ⇐ EDIT
      { icon: 'loyalty', title: 'Loyalty Rewards', text: 'Every 10th cup is on the house.' }, // ⇐ EDIT
    ],

    newsletter: {
      title: 'Stay in the Loop', // ⇐ EDIT
      subtitle: 'Seasonal roasts, quiet-hour invites, and the occasional free pastry. No spam.', // ⇐ EDIT
      emailLabel: 'Email address', // ⇐ EDIT  (screen-reader label)
      placeholder: 'you@example.com', // ⇐ EDIT
      buttonLabel: 'Subscribe', // ⇐ EDIT
      successMessage: 'Welcome in — check your inbox for a little something.', // ⇐ EDIT
    },

    cart: {
      title: 'Your Cart', // ⇐ EDIT
      empty: 'Your cart is empty', // ⇐ EDIT
      emptyHint: 'Add a drink from the menu to get started.', // ⇐ EDIT
      total: 'Total', // ⇐ EDIT
      checkout: 'Checkout', // ⇐ EDIT
      demoNote: 'Demo only — no real checkout.', // ⇐ EDIT
      openLabel: 'Open cart', // ⇐ EDIT  (screen-reader label for the header icon)
      removeLabel: 'Remove', // ⇐ EDIT  (screen-reader label)
      // Details step (collected before placing the order).
      detailsTitle: 'Your details', // ⇐ EDIT
      nameLabel: 'Name', // ⇐ EDIT
      namePlaceholder: 'Your name', // ⇐ EDIT
      emailLabel: 'Email', // ⇐ EDIT
      emailPlaceholder: 'you@example.com', // ⇐ EDIT
      pickupLabel: 'Pickup time', // ⇐ EDIT
      noteLabel: 'Note (optional)', // ⇐ EDIT
      notePlaceholder: 'Any special requests?', // ⇐ EDIT
      backLabel: 'Back', // ⇐ EDIT
      placeOrder: 'Place Order', // ⇐ EDIT
      placingOrder: 'Placing order…', // ⇐ EDIT  (spinner button label)
      errorText: 'Something went wrong — please try again.', // ⇐ EDIT
      // Order-confirmation screen (shown after a successful order).
      confirmedTitle: 'Order Confirmed!', // ⇐ EDIT
      confirmedText: 'Thanks — your order is being prepared. See you at Café Lucca!', // ⇐ EDIT
      // {email} is replaced with the customer's address.
      sentToNote: 'A confirmation has been sent to {email}.', // ⇐ EDIT
      orderLabel: 'Order', // ⇐ EDIT  (prefix before the order number, e.g. "Order #4821")
      totalPaidLabel: 'Total paid', // ⇐ EDIT
      doneLabel: 'Done', // ⇐ EDIT
    },

    footer: {
      blurb: 'A warm, cozy specialty coffee house. Slow mornings encouraged.', // ⇐ EDIT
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
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  NEDERLANDS — alle zichtbare teksten // ⇐ EDIT
  // ══════════════════════════════════════════════════════════════════════════
  nl: {
    nav: {
      links: [
        { label: 'Home', href: '#home' }, // ⇐ EDIT
        { label: 'Over ons', href: '#about' }, // ⇐ EDIT
        { label: 'Menu', href: '#menu' }, // ⇐ EDIT
        { label: "Extra's", href: '#perks' }, // ⇐ EDIT
        { label: 'Contact', href: '#contact' }, // ⇐ EDIT
      ],
      cta: { label: 'Bestel nu', href: '#menu' }, // ⇐ EDIT
    },

    hero: {
      eyebrow: 'Rijk. Zacht. Perfect.', // ⇐ EDIT
      headline: 'Een warmere start\nvan je dag', // ⇐ EDIT
      subhead:
        'Zonovergoten ochtenden, single-origin bonen en die eerste rustige slok. Bij Café Lucca vertraagt de stad.', // ⇐ EDIT
      primaryCta: { label: 'Bekijk het menu', href: '#menu' }, // ⇐ EDIT
      secondaryCta: { label: 'Ons verhaal', href: '#about' }, // ⇐ EDIT
      cupAlt: 'Een kop Café Lucca-koffie met een dynamische splash', // ⇐ EDIT
      badges: [
        { icon: 'Bean', label: 'Premium bonen' }, // ⇐ EDIT
        { icon: 'Flame', label: 'Vakkundig gebrand' }, // ⇐ EDIT
        { icon: 'Heart', label: 'Met liefde gemaakt' }, // ⇐ EDIT
      ],
      marquee: [
        'Espresso', 'Cappuccino', 'Cold Brew', 'Flat White', // ⇐ EDIT
        'Mocha', 'Latte', 'Macchiato', 'Affogato', // ⇐ EDIT
      ],
      stats: [
        { value: 2400, prefix: '', suffix: '+', label: 'Vaste gasten' }, // ⇐ EDIT
        { value: 15, prefix: '', suffix: '', label: 'Koffievariaties' }, // ⇐ EDIT
        { value: 10, prefix: '', suffix: '+', label: 'Jaar vakmanschap' }, // ⇐ EDIT
        { value: 4.9, prefix: '', suffix: '★', label: 'Gemiddelde score' }, // ⇐ EDIT
      ],
    },

    about: {
      eyebrow: 'Over ons', // ⇐ EDIT
      title: 'Meer dan alleen koffie', // ⇐ EDIT
      accentWord: 'koffie', // ⇐ EDIT
      body: 'Wij kopen kleine partijen in, branden wekelijks in eigen huis en zetten iedere shot met zorg — omdat het ertoe doet. Schuif gerust aan; het goede werk vraagt om een momentje.', // ⇐ EDIT
      valueProps: [
        { icon: 'Leaf', text: 'Ethisch ingekochte single-origin bonen' }, // ⇐ EDIT
        { icon: 'Flame', text: 'In eigen huis gebrand, in kleine wekelijkse batches' }, // ⇐ EDIT
        { icon: 'Coffee', text: 'Altijd haver, amandel & huisgemaakte siropen' }, // ⇐ EDIT
        { icon: 'Heart', text: 'Een rustige, zonnige ruimte waar je mag blijven' }, // ⇐ EDIT
      ],
      cta: { label: 'Lees meer', href: '#menu' }, // ⇐ EDIT
      yearsBadge: { value: '10+', label: 'jaar vakmanschap' }, // ⇐ EDIT
      collage: [
        { src: '/images/about-main.jpg', alt: 'Binnen bij Café Lucca — warm licht boven de espressobar' }, // ⇐ EDIT
        { src: '/images/about-top.jpg', alt: 'Een barista die een pour afrondt bij Café Lucca' }, // ⇐ EDIT
        { src: '/images/about-beans.jpg', alt: 'Vers gebrande koffiebonen' }, // ⇐ EDIT
      ],
    },

    popularPicks: {
      eyebrow: 'Onze signatuur', // ⇐ EDIT
      title: 'Populaire keuzes', // ⇐ EDIT
      subtitle: 'Onze vaste gasten bestellen deze keer op keer.', // ⇐ EDIT
      viewAllCta: { label: 'Bekijk het volledige menu', href: '#menu' }, // ⇐ EDIT
      products: [
        { name: 'Honey Oat Latte', desc: 'Dubbele shot, gestoomde havermelk, een draadje rauwe honing.', price: 5.4, badge: 'Bestseller' }, // ⇐ EDIT
        { name: 'Velvet Mocha', desc: 'Pure cacao, espresso en een zachte wolk van schuim.', price: 5.9, badge: '' }, // ⇐ EDIT
        { name: 'Sunlit Cold Brew', desc: '18 uur getrokken, helder, zacht, mild van zuur.', price: 4.8, badge: 'Nieuw' }, // ⇐ EDIT
        { name: 'Classic Flat White', desc: 'Ristretto-shots, zijdezacht microschuim, zonder poespas.', price: 4.6, badge: '' }, // ⇐ EDIT
        { name: 'Caramel Cortado', desc: 'Gelijke delen espresso en melk, huisgemaakte karamel.', price: 4.9, badge: '' }, // ⇐ EDIT
      ],
    },

    menuSection: {
      eyebrow: 'Het volledige menu', // ⇐ EDIT
      title: 'Elke kop die we schenken', // ⇐ EDIT
      subtitle: 'Kies een categorie en ontdek — van enkele shots tot langzame specialiteiten.', // ⇐ EDIT
      expandLabel: 'Bekijk het volledige menu', // ⇐ EDIT
      collapseLabel: 'Toon minder', // ⇐ EDIT
    },

    menu: [
      {
        id: 'espresso',
        title: 'Espressobasis', // ⇐ EDIT
        items: [
          { name: 'Espresso', desc: 'Sterk en krachtig — pure koffie in zijn puurste vorm.', price: 3.2 }, // ⇐ EDIT
          { name: 'Americano', desc: 'Espresso met heet water. Simpel, zacht, mild.', price: 3.6 }, // ⇐ EDIT
          { name: 'Latte', desc: 'Espresso met gestoomde melk. Romig en vertrouwd.', price: 4.4 }, // ⇐ EDIT
          { name: 'Cappuccino', desc: 'Espresso met evenveel gestoomde melk en schuim. Rijk en in balans.', price: 4.2 }, // ⇐ EDIT
          { name: 'Flat White', desc: 'Espresso en gestoomde melk. Zacht, fluweelachtig, sterk.', price: 4.6 }, // ⇐ EDIT
          { name: 'Mocha', desc: 'Espresso, chocolade en gestoomde melk. Koffie en chocolade, smoorverliefd.', price: 4.8 }, // ⇐ EDIT
          { name: 'Macchiato', desc: 'Espresso met een scheutje melk. Krachtig met een zachte toets.', price: 3.8 }, // ⇐ EDIT
        ],
      },
      {
        id: 'milk',
        title: 'Met melk', // ⇐ EDIT
        items: [
          { name: 'Caffè Latte', desc: 'Espresso met veel gestoomde melk. Mild, romig, behaaglijk.', price: 4.5 }, // ⇐ EDIT
          { name: 'Dirty Chai Latte', desc: 'Chai latte met een shot espresso. Kruidig, warm, energiek.', price: 4.9 }, // ⇐ EDIT
          { name: 'Matcha Latte', desc: 'Matcha met gestoomde melk. Aards, kalm, verfrissend.', price: 4.9 }, // ⇐ EDIT
          { name: 'Golden Latte', desc: 'Kurkuma, specerijen en gestoomde melk. Warm, behaaglijk, helend.', price: 4.9 }, // ⇐ EDIT
          { name: 'Hot Chocolate', desc: 'Chocolade en gestoomde melk. Zoet, rijk, nostalgisch.', price: 4.2 }, // ⇐ EDIT
          { name: 'White Mocha', desc: 'Espresso, witte chocolade en melk. Zoet, zacht, dromerig.', price: 4.8 }, // ⇐ EDIT
        ],
      },
      {
        id: 'iced',
        title: 'IJskoffie', // ⇐ EDIT
        items: [
          { name: 'Iced Americano', desc: 'Espresso, koud water en ijs. Fris, helder, verkwikkend.', price: 3.9 }, // ⇐ EDIT
          { name: 'Iced Latte', desc: 'Espresso, melk en ijs. Koele, zachte verwennerij.', price: 4.6 }, // ⇐ EDIT
          { name: 'Iced Mocha', desc: 'Espresso, chocolade, melk en ijs. Een traktatie in een glas.', price: 4.9 }, // ⇐ EDIT
          { name: 'Cold Brew', desc: 'Getrokken in koud water. Zacht, minder zuur, sterk.', price: 4.8 }, // ⇐ EDIT
          { name: 'Nitro Cold Brew', desc: 'Cold brew met stikstof. Fluweelzacht en krachtig.', price: 5.2 }, // ⇐ EDIT
          { name: 'Iced Caramel Macchiato', desc: 'Melk, vanille, espresso, ijs en karamel. Zoet en prachtig.', price: 5.2 }, // ⇐ EDIT
          { name: 'Iced Spanish Latte', desc: 'Espresso met gezoete gecondenseerde melk op ijs. Zoet en krachtig.', price: 5.0 }, // ⇐ EDIT
        ],
      },
      {
        id: 'brewed',
        title: 'Filterkoffie', // ⇐ EDIT
        items: [
          { name: 'Drip Coffee', desc: 'Klassieke filterkoffie. Simpel, in balans, betrouwbaar.', price: 3.0 }, // ⇐ EDIT
          { name: 'Pour Over', desc: 'Met de hand opgeschonken. Zuiver, aromatisch, zacht.', price: 4.2 }, // ⇐ EDIT
          { name: 'French Press', desc: 'Getrokken en geperst. Vol van smaak en rijk.', price: 4.0 }, // ⇐ EDIT
          { name: 'Aeropress', desc: 'Zacht, rijk, weinig zuur. Perfecte balans.', price: 4.2 }, // ⇐ EDIT
        ],
      },
      {
        id: 'specialty',
        title: 'Specialiteiten', // ⇐ EDIT
        items: [
          { name: 'Affogato', desc: 'Espresso over roomijs. Zoet, krachtig, decadent.', price: 5.4 }, // ⇐ EDIT
          { name: 'Irish Coffee', desc: 'Koffie, Ierse whiskey, suiker en room. Warm en sterk.', price: 6.5 }, // ⇐ EDIT
          { name: 'Vietnamese', desc: 'Sterke koffie, gecondenseerde melk en ijs. Zoet en krachtig.', price: 4.8 }, // ⇐ EDIT
          { name: 'Cloud Coffee', desc: 'Opgeklopte koffie op melk. Licht, luchtig, trendy.', price: 5.0 }, // ⇐ EDIT
        ],
      },
    ],

    features: [
      { icon: 'delivery', title: 'Gratis bezorging', text: 'Bij bestellingen boven $20, door de hele stad.' }, // ⇐ EDIT
      { icon: 'fast', title: 'Vers & snel', text: 'Deze week gebrand, per bestelling gezet.' }, // ⇐ EDIT
      { icon: 'secure', title: 'Veilig betalen', text: 'Versleuteld afrekenen, altijd.' }, // ⇐ EDIT
      { icon: 'loyalty', title: 'Spaarprogramma', text: 'Elke tiende kop is van het huis.' }, // ⇐ EDIT
    ],

    newsletter: {
      title: 'Blijf op de hoogte', // ⇐ EDIT
      subtitle: 'Seizoensbrandingen, uitnodigingen voor rustige uren en zo nu en dan een gratis gebakje. Geen spam.', // ⇐ EDIT
      emailLabel: 'E-mailadres', // ⇐ EDIT
      placeholder: 'jij@voorbeeld.nl', // ⇐ EDIT
      buttonLabel: 'Aanmelden', // ⇐ EDIT
      successMessage: 'Welkom — check je inbox voor een kleine attentie.', // ⇐ EDIT
    },

    cart: {
      title: 'Je winkelmandje', // ⇐ EDIT
      empty: 'Je winkelmandje is leeg', // ⇐ EDIT
      emptyHint: 'Voeg een drankje uit het menu toe om te beginnen.', // ⇐ EDIT
      total: 'Totaal', // ⇐ EDIT
      checkout: 'Afrekenen', // ⇐ EDIT
      demoNote: 'Alleen demo — geen echte afrekening.', // ⇐ EDIT
      openLabel: 'Open winkelmandje', // ⇐ EDIT
      removeLabel: 'Verwijderen', // ⇐ EDIT
      detailsTitle: 'Je gegevens', // ⇐ EDIT
      nameLabel: 'Naam', // ⇐ EDIT
      namePlaceholder: 'Je naam', // ⇐ EDIT
      emailLabel: 'E-mail', // ⇐ EDIT
      emailPlaceholder: 'jij@voorbeeld.nl', // ⇐ EDIT
      pickupLabel: 'Afhaaltijd', // ⇐ EDIT
      noteLabel: 'Opmerking (optioneel)', // ⇐ EDIT
      notePlaceholder: 'Speciale wensen?', // ⇐ EDIT
      backLabel: 'Terug', // ⇐ EDIT
      placeOrder: 'Bestelling plaatsen', // ⇐ EDIT
      placingOrder: 'Bezig met plaatsen…', // ⇐ EDIT
      errorText: 'Er ging iets mis — probeer het opnieuw.', // ⇐ EDIT
      confirmedTitle: 'Bestelling bevestigd!', // ⇐ EDIT
      confirmedText: 'Bedankt — je bestelling wordt bereid. Tot bij Café Lucca!', // ⇐ EDIT
      sentToNote: 'Er is een bevestiging gestuurd naar {email}.', // ⇐ EDIT
      orderLabel: 'Bestelling', // ⇐ EDIT
      totalPaidLabel: 'Totaal betaald', // ⇐ EDIT
      doneLabel: 'Klaar', // ⇐ EDIT
    },

    footer: {
      blurb: 'Een warm, sfeervol specialty-koffiehuis. Langzame ochtenden aangemoedigd.', // ⇐ EDIT
      columns: [
        {
          heading: 'Snelle links', // ⇐ EDIT
          links: [
            { label: 'Home', href: '#home' }, // ⇐ EDIT
            { label: 'Over ons', href: '#about' }, // ⇐ EDIT
            { label: 'Menu', href: '#menu' }, // ⇐ EDIT
            { label: 'Populaire keuzes', href: '#picks' }, // ⇐ EDIT
          ],
        },
        {
          heading: 'Klantenservice', // ⇐ EDIT
          links: [
            { label: "Extra's & beloningen", href: '#perks' }, // ⇐ EDIT
            { label: 'Reserveringen', href: '#contact' }, // ⇐ EDIT
            { label: 'Openingstijden', href: '#contact' }, // ⇐ EDIT
          ],
        },
      ],
      contact: {
        heading: 'Contact', // ⇐ EDIT
        address: '18 Maple Court, Old Town', // ⇐ EDIT
        phone: '(555) 019-2043', // ⇐ EDIT
        email: 'hello@cafelucca.co', // ⇐ EDIT
        hours: 'Ma–Zo · 7:00 – 18:00', // ⇐ EDIT
      },
      socials: [
        { label: 'Instagram', href: 'https://instagram.com' }, // ⇐ EDIT
        { label: 'Facebook', href: 'https://facebook.com' }, // ⇐ EDIT
        { label: 'TikTok', href: 'https://tiktok.com' }, // ⇐ EDIT
      ],
      legal: '© 2026 Café Lucca. Alle rechten voorbehouden.', // ⇐ EDIT
    },
  },
}

export default businessConfig
