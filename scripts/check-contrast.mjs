// Verifies WCAG 2.1 contrast for every text/background pairing the theme uses.
// Run: npm run check:contrast   (exits non-zero if any pair fails)

// Himalayan dusk palette — token names kept from the first theme (olive = violet,
// forest = plum night, cornsilk = snow, clay = coral, copper = deep coral).
const P = {
  olive: '#56478a',
  forest: '#1c1626',
  cornsilk: '#f2eef5',
  clay: '#f08f7f',
  copper: '#b4483e',
}

// Keep in sync with src/index.css
const light = {
  page: P.cornsilk,
  pageAlt: '#e8e1ec',
  surface: '#faf7fb',
  surface2: '#e2d9e6',
  strong: P.forest,
  muted: '#514b5c',
  accent: P.olive,
  accentUi: P.copper,
}
const dark = {
  page: P.forest,
  pageAlt: '#15101d',
  surface: '#282035',
  surface2: '#2d2440',
  strong: P.cornsilk,
  body: '#e6dfee',
  muted: '#bdb2c9',
  accent: P.clay,
  accentUi: P.clay,
}

const AA = 4.5 // normal text
const LARGE = 3 // large text (≥24px / 18.66px bold) and UI components

const checks = [
  // Light surfaces — normal text
  ...['page', 'pageAlt', 'surface', 'surface2'].flatMap((bg) => [
    [`light strong on ${bg}`, light.strong, light[bg], AA],
    [`light muted on ${bg}`, light.muted, light[bg], AA],
    [`light accent on ${bg}`, light.accent, light[bg], AA],
    [`light accent-ui (large) on ${bg}`, light.accentUi, light[bg], LARGE],
  ]),
  ['light button text', P.cornsilk, P.forest, AA],
  ['light button hover text', P.cornsilk, P.olive, AA],
  ['light input border (olive)', P.olive, light.page, LARGE],

  // Dark surfaces — normal text
  ...['page', 'pageAlt', 'surface', 'surface2'].flatMap((bg) => [
    [`dark strong on ${bg}`, dark.strong, dark[bg], AA],
    [`dark body on ${bg}`, dark.body, dark[bg], AA],
    [`dark muted on ${bg}`, dark.muted, dark[bg], AA],
    [`dark accent on ${bg}`, dark.accent, dark[bg], AA],
  ]),
  ['dark button text', P.forest, P.cornsilk, AA],
  ['dark button hover text', P.forest, P.clay, AA],
  ['badge text on Sunlit Clay', P.forest, P.clay, AA],
  ['dark accent-ui-2 (copper, large) on page', P.copper, dark.page, LARGE],
  // Contact sheet (darkest table surface)
  ['contact-sheet title on forest-deep', P.cornsilk, '#110d18', AA],
  ['contact-sheet caption (muted) on forest-deep', dark.muted, '#110d18', AA],
  ['grease note (clay) on forest-deep', P.clay, '#110d18', AA],
  // Handwriting on paper
  ['Kalam note (olive) on paper', P.olive, P.cornsilk, AA],
  ['Kalam name / years (copper, ≥24px) on paper', P.copper, P.cornsilk, LARGE],
]

const channel = (c) => {
  const v = c / 255
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}
const luminance = (hex) => {
  const n = parseInt(hex.slice(1, 7), 16)
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

let failed = 0
for (const [name, fg, bg, min] of checks) {
  const r = ratio(fg, bg)
  const ok = r >= min
  if (!ok) failed++
  console.log(`${ok ? '✓' : '✗'} ${r.toFixed(2).padStart(5)} : 1  (needs ${min})  ${name}`)
}
console.log(failed ? `\n${failed} pair(s) fail WCAG AA` : '\nAll pairs pass WCAG 2.1 AA')
process.exit(failed ? 1 : 0)
