// Runtime drink-image resolver — no exact paths needed in businessConfig.
//
// Every image in src/assets/menu/ is eagerly imported via Vite's
// import.meta.glob, then matched to menu items by NAME with flexible rules, so
// "menu-dirty-chai-latte.jpg", "menu-dirty-chai.jpg" and "dirty-chai-latte.jpg"
// all resolve to the "Dirty Chai Latte" item. Items with no matching file fall
// back to the DrinkPlaceholder, and a console warning lists the item name and
// the normalized key it looked for.

const modules = import.meta.glob('../assets/menu/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

// lowercase, strip accents, non-alphanumerics -> "-", drop extension and any
// "menu-" prefix. "Caffè Latte" -> "caffe-latte"; "menu-Iced_Mocha.jpg" -> "iced-mocha"
export function normalizeKey(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\.(jpe?g|png|webp|avif)$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^menu-/, '')
    .replace(/^-+|-+$/g, '')
}

// { normalizedFilename -> imageUrl }
const imageMap = {}
for (const [path, url] of Object.entries(modules)) {
  imageMap[normalizeKey(path.split('/').pop())] = url
}

const warned = new Set()

/**
 * Resolve a drink image URL from an item name (fuzzy).
 * Tiers: exact > mutual prefix > filename-contains-key. The closest-length
 * candidate wins within a tier, so "White Mocha" prefers "white-mocha.jpg"
 * over "white-mocha-2.jpg".
 * @returns {string|undefined} image URL, or undefined -> show placeholder
 */
export function resolveDrinkImage(name) {
  const key = normalizeKey(name)
  if (imageMap[key]) return imageMap[key]

  let best
  let bestScore = 0
  let bestLenDiff = Infinity
  for (const [fname, url] of Object.entries(imageMap)) {
    let score = 0
    if (fname.startsWith(key) || key.startsWith(fname)) score = 2
    else if (fname.includes(key)) score = 1
    if (!score) continue
    const lenDiff = Math.abs(fname.length - key.length)
    if (score > bestScore || (score === bestScore && lenDiff < bestLenDiff)) {
      best = url
      bestScore = score
      bestLenDiff = lenDiff
    }
  }

  if (!best && !warned.has(key)) {
    warned.add(key)
    console.warn(
      `[menu-images] No image found for "${name}" — looked for a file matching "${key}" in src/assets/menu/`,
    )
  }
  return best
}
