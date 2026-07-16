# Site images

All site imagery lives here, referenced by `/images/...` paths in
`src/businessConfig.js`. If a file is missing, components show a clean neutral
placeholder (or hide decorative art) — the layout never breaks.

## Cutouts (transparent PNGs, layered over the dark background)

- `hero-cup-splash.png` — the breaking-frame hero cup + splash
- `leaf.png` — glossy coffee leaf (background foliage accents)
- `coffee-beans.png` — bean pile (section-edge accents)

> These were converted from white-background studio shots to true transparent
> cutouts with `node scripts/make-cutouts.mjs` (re-run it if you replace them
> with new white-background shots; it's idempotent).

## About collage

- `about-main.jpg` — large frame
- `about-top.jpg` — small top frame
- `about-beans.jpg` — beans frame

## Popular Picks (carousel)

- `menu-honey-oat-latte.jpg`
- `menu-velvet-mocha.jpg`
- `menu-sunlit-cold-brew.jpg`
- `menu-classic-flat-white.jpg`
- `menu-caramel-cortado.jpg`

## Full menu (`menu-<slug>.jpg`, ~800×600 4:3 JPG recommended)

### Espresso Based (all present ✓)
`menu-espresso.jpg` · `menu-americano.jpg` · `menu-latte.jpg` ·
`menu-cappuccino.jpg` · `menu-flat-white.jpg` · `menu-mocha.jpg` ·
`menu-macchiato.jpg`

### Milk Based (placeholders until added)
`menu-caffe-latte.jpg` · `menu-dirty-chai.jpg` · `menu-matcha-latte.jpg` ·
`menu-golden-latte.jpg` · `menu-hot-chocolate.jpg` · `menu-white-mocha.jpg`

### Iced (placeholders until added)
`menu-iced-americano.jpg` · `menu-iced-latte.jpg` · `menu-iced-mocha.jpg` ·
`menu-cold-brew.jpg` · `menu-nitro-cold-brew.jpg` ·
`menu-iced-caramel-macchiato.jpg` · `menu-iced-spanish-latte.jpg`

### Brewed (placeholders until added)
`menu-drip.jpg` · `menu-pour-over.jpg` · `menu-french-press.jpg` ·
`menu-aeropress.jpg`

### Specialty (placeholders until added)
`menu-affogato.jpg` · `menu-irish-coffee.jpg` · `menu-vietnamese.jpg` ·
`menu-cloud-coffee.jpg`
