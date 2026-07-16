// One-off asset tool: converts studio shots on WHITE into true transparent
// PNG cutouts (hero cup splash, leaf, coffee beans).
//
//   node scripts/make-cutouts.mjs
//
// Method:
//   0) flatten over white first (idempotent — safe to re-run on its own output)
//   1) flood fill from the borders through near-white + neutral-gray-shadow
//      pixels, BUT only across visually flat areas (a local-contrast "barrier"
//      keeps the flood out of shaded subject areas like milk streaks even when
//      their color is near-white)
//   2) erode the transparent region ~2px into color-qualifying pixels to eat
//      the anti-aliased halo ring the barrier leaves behind
//   3) feather the alpha edge, then de-fringe semi-transparent pixels
//
// Per-image `excludeSeeds` masks off border segments where the subject itself
// crosses the frame edge (e.g. the milk streak exiting the hero shot at left).

import { Jimp } from 'jimp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const IMAGES = [
  {
    file: 'hero-cup-splash.png',
    // the milk streak exits the LEFT edge in this band — don't seed there
    excludeSeeds: ({ x, y }) => x === 0 && y >= 540 && y <= 880,
  },
  { file: 'leaf.png' },
  { file: 'coffee-beans.png' },
]

const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b
const isWhite = (r, g, b) => {
  const mn = Math.min(r, g, b)
  return mn >= 190 && Math.max(r, g, b) - mn <= 9
}
const isShadow = (r, g, b) => {
  const mn = Math.min(r, g, b)
  return mn >= 150 && Math.max(r, g, b) - mn <= 10
}
const qualifies = (r, g, b) => isWhite(r, g, b) || isShadow(r, g, b)

async function cutout({ file, excludeSeeds }) {
  const full = path.join(here, '..', 'public', 'images', file)
  const img = await Jimp.read(full)
  const { width: w, height: h, data } = img.bitmap

  // 0) flatten over white (recovers the original if a previous run added alpha)
  for (let p = 0; p < w * h; p++) {
    const i = p * 4
    const a = data[i + 3] / 255
    if (a < 1) {
      for (let c = 0; c < 3; c++) {
        data[i + c] = Math.round(data[i + c] * a + 255 * (1 - a))
      }
      data[i + 3] = 255
    }
  }

  // local 3x3 luminance range — the "flatness" barrier
  const L = new Float32Array(w * h)
  for (let p = 0; p < w * h; p++) {
    const i = p * 4
    L[p] = lum(data[i], data[i + 1], data[i + 2])
  }
  const range = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let mn = Infinity
      let mx = -Infinity
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy
        if (yy < 0 || yy >= h) continue
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx
          if (xx < 0 || xx >= w) continue
          const v = L[yy * w + xx]
          if (v < mn) mn = v
          if (v > mx) mx = v
        }
      }
      range[y * w + x] = mx - mn
    }
  }
  const BARRIER = 12

  // 1) flood fill from borders (color test + flatness barrier)
  const flooded = new Uint8Array(w * h)
  const stack = []
  const test = (p) => {
    if (flooded[p]) return
    const i = p * 4
    if (qualifies(data[i], data[i + 1], data[i + 2]) && range[p] <= BARRIER) {
      flooded[p] = 1
      stack.push(p)
    }
  }
  const seed = (x, y) => {
    if (excludeSeeds && excludeSeeds({ x, y })) return
    test(y * w + x)
  }
  for (let x = 0; x < w; x++) {
    seed(x, 0)
    seed(x, h - 1)
  }
  for (let y = 0; y < h; y++) {
    seed(0, y)
    seed(w - 1, y)
  }
  while (stack.length) {
    const p = stack.pop()
    const x = p % w
    const y = (p / w) | 0
    if (x > 0) test(p - 1)
    if (x < w - 1) test(p + 1)
    if (y > 0) test(p - w)
    if (y < h - 1) test(p + w)
  }

  // 1b) enclosed holes (e.g. the cup-handle opening): connected components of
  //     qualifying pixels that never got flooded. Genuine background holes are
  //     LARGE and DEAD FLAT (studio white); bright spots inside milk/cream are
  //     small or shaded, so they stay.
  {
    const seen = new Uint8Array(w * h)
    for (let start = 0; start < w * h; start++) {
      if (flooded[start] || seen[start]) continue
      const si = start * 4
      if (!qualifies(data[si], data[si + 1], data[si + 2])) continue
      // BFS this component
      const comp = [start]
      seen[start] = 1
      let rangeSum = range[start]
      for (let k = 0; k < comp.length; k++) {
        const p = comp[k]
        const x = p % w
        const y = (p / w) | 0
        for (const q of [x > 0 && p - 1, x < w - 1 && p + 1, y > 0 && p - w, y < h - 1 && p + w]) {
          if (q === false || seen[q] || flooded[q]) continue
          const qi = q * 4
          if (!qualifies(data[qi], data[qi + 1], data[qi + 2])) continue
          seen[q] = 1
          rangeSum += range[q]
          comp.push(q)
        }
      }
      if (comp.length > 1500 && rangeSum / comp.length < 5) {
        for (const p of comp) flooded[p] = 1
      }
    }
  }

  // 2) erode transparent region 2px into color-qualifying pixels (kills the
  //    anti-aliased white halo ring; ignores the barrier on purpose)
  for (let step = 0; step < 2; step++) {
    const grow = []
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = y * w + x
        if (flooded[p]) continue
        const i = p * 4
        if (!qualifies(data[i], data[i + 1], data[i + 2])) continue
        const near =
          (x > 0 && flooded[p - 1]) ||
          (x < w - 1 && flooded[p + 1]) ||
          (y > 0 && flooded[p - w]) ||
          (y < h - 1 && flooded[p + w])
        if (near) grow.push(p)
      }
    }
    for (const p of grow) flooded[p] = 1
  }

  // 3) feather: two 3x3 mean-blur passes over the alpha channel
  const alpha = new Float32Array(w * h)
  for (let p = 0; p < w * h; p++) alpha[p] = flooded[p] ? 0 : 255
  for (let pass = 0; pass < 2; pass++) {
    const src = Float32Array.from(alpha)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0
        let n = 0
        for (let dy = -1; dy <= 1; dy++) {
          const yy = y + dy
          if (yy < 0 || yy >= h) continue
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx
            if (xx < 0 || xx >= w) continue
            sum += src[yy * w + xx]
            n++
          }
        }
        alpha[y * w + x] = sum / n
      }
    }
  }

  // 4) write alpha + de-fringe
  for (let p = 0; p < w * h; p++) {
    const a = Math.round(alpha[p])
    const i = p * 4
    if (a === 0) {
      data[i + 3] = 0
      continue
    }
    if (a < 255) {
      const af = a / 255
      for (let c = 0; c < 3; c++) {
        const v = (data[i + c] - 255 * (1 - af)) / af
        data[i + c] = Math.max(0, Math.min(255, Math.round(v)))
      }
    }
    data[i + 3] = a
  }

  await img.write(full)
  const pct = ((flooded.reduce((s, v) => s + v, 0) / (w * h)) * 100).toFixed(1)
  console.log(`${file}: ${w}x${h}, ${pct}% background removed`)
}

for (const item of IMAGES) await cutout(item)
console.log('done')
