# Site images (public/)

These images are referenced by path from `src/businessConfig.js` (`decor` and
`about.collage`). If a file is missing, the site hides it or shows a clean
neutral fallback.

- `hero-cup-splash.png` — transparent cutout of the breaking-frame hero cup
  (processed from a white-background studio shot via `scripts/make-cutouts.mjs`)
- `leaf.png` — transparent glossy coffee-leaf accent (parallax corners)
- `coffee-beans.png` — transparent bean-cluster accent (section edges)
- `about-main.jpg` / `about-top.jpg` / `about-beans.jpg` — About collage

## Menu drink photos live in `src/assets/menu/` (not here)

Drink images are resolved **automatically by item name** with fuzzy filename
matching — no config paths needed. Drop a file like `menu-dirty-chai-latte.jpg`,
`menu-dirty-chai.jpg`, or `dirty-chai-latte.jpg` into `src/assets/menu/` and it
attaches to the "Dirty Chai Latte" item. Items with no matching file show a
clean placeholder, and the browser console logs the normalized key they looked
for (open DevTools to see which files are still missing/misnamed).
