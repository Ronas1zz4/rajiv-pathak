// Verifies WCAG 2.1 contrast for every text/background pairing the theme uses.
// Run: npm run check:contrast   (exits non-zero if any pair fails)

const P = {
  olive: '#606c38',
  forest: '#283618',
  cornsilk: '#fefae0',
  clay: '#dda15e',
  copper: '#bc6c25',
}

// Keep in sync with src/index.css
const light = {
  page: P.cornsilk,
  pageAlt: '#f6efcf',
  surface: '#fffdf0',
  surface2: '#f1e9c3',
  strong: P.forest,
  muted: '#4f5a35',
  accent: P.olive,
  accentUi: P.copper,
}
const dark = {
  page: P.forest,
  pageAlt: '#202c13',
  surface: '#31421f',
  surface2: '#33451f',
  strong: P.cornsilk,
  body: '#efe9c9',
  muted: '#c9c6a5',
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
  ['contact-sheet title on forest-deep', P.cornsilk, '#182110', AA],
  ['contact-sheet caption (muted) on forest-deep', dark.muted, '#182110', AA],
  ['grease note (clay) on forest-deep', P.clay, '#182110', AA],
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
