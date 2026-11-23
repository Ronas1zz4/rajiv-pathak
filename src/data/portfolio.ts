export type PortfolioKind = 'event' | 'portrait' | 'brand' | 'product' | 'wedding' | 'travel'

export const portfolioFilters: { kind: PortfolioKind | 'all'; label: string }[] = [
  { kind: 'all', label: 'All' },
  { kind: 'event', label: 'Events & launches' },
  { kind: 'portrait', label: 'Portraits' },
  { kind: 'brand', label: 'Brand campaigns' },
  { kind: 'product', label: 'Product & food' },
  { kind: 'wedding', label: 'Weddings & ceremonies' },
  { kind: 'travel', label: 'Street & travel' },
]

export interface PortfolioItem {
  slug: string
  title: string
  kind: PortfolioKind
  category: string
  /** Square crops for the contact sheet: 400px and 720px. */
  thumb: string
  thumb2x: string
  /** Full frame for the lightbox (1600px on the long edge). */
  full: string
  width: number
  height: number
  /** Average colour, shown while the photo loads. */
  color: string
}

// Generated from the shoot folder: each photo has {slug}-s (400 sq), -m (720 sq) and -l (1600) WebPs.
const files = import.meta.glob<string>('../assets/work/*.webp', { eager: true, import: 'default' })
const url = (slug: string, size: 's' | 'm' | 'l') => files[`../assets/work/${slug}-${size}.webp`]

type Row = [slug: string, kind: PortfolioKind, title: string, category: string, width: number, height: number, color: string]

/** In display order: the first sheet mixes every kind of work. */
const rows: Row[] = [
  ['bride', 'wedding', "The bride", "Wedding", 1069, 1600, '#443d35'],
  ['byd-sealion-launch', 'event', "Sealion 7 launch", "Event · BYD", 1600, 1069, '#27385e'],
  ['smoke-bw', 'portrait', "Smoke & silver", "Portrait · Black and white", 1069, 1600, '#36302d'],
  ['tara-statue', 'product', "Gilded deity", "Product · Handicraft", 1600, 1069, '#3f331f'],
  ['himalaya-rider', 'travel', "Rider below the Himalaya", "Travel", 1600, 1066, '#2c3d49'],
  ['fonepay-araniko', 'brand', "Araniko School day", "Brand campaign · Fonepay", 1600, 1069, '#504446'],
  ['hoodie-back', 'product', "Back print", "Product · Apparel", 1280, 1600, '#525050'],
  ['pasni-baby', 'wedding', "Little one in red", "Ceremony · Family", 1068, 1600, '#4b2927'],
  ['flags-crowd', 'travel', "Flags up", "Street · Documentary", 1600, 1069, '#4a4d4c'],
  ['window-light', 'portrait', "Window light", "Portrait", 1067, 1600, '#322b23'],
  ['rally-ride', 'brand', "Ride out", "Brand campaign · TVS", 1187, 1600, '#484742'],
  ['byd-reveal', 'event', "Under wraps", "Event · BYD", 1600, 1079, '#1c3449'],
  ['couple-balcony', 'wedding', "Up on the balcony", "Wedding", 1069, 1600, '#3c4d5a'],
  ['statue-gold', 'product', "Quiet gold", "Product · Handicraft", 1069, 1600, '#281d15'],
  ['burnt-facade', 'portrait', "After the fire", "Portrait", 1600, 1600, '#38464a'],
  ['fonepay-unionpay', 'event', "Fonepay × UnionPay", "Event · Fonepay", 1600, 1069, '#544b4e'],
  ['suspension-bridge', 'travel', "Across the bridge", "Travel", 1069, 1600, '#40403a'],
  ['fruit-platter', 'product', "Fruit table", "Food", 1200, 1600, '#392a1b'],
  ['street-crouch', 'portrait', "Street stripes", "Portrait", 1069, 1600, '#595d5e'],
  ['fonepay-school-talk', 'brand', "School talk", "Brand campaign · Fonepay", 1600, 1069, '#2e3b33'],
  ['couple-laugh', 'wedding', "The laugh", "Wedding", 1069, 1600, '#4f555a'],
  ['banquet-hall', 'event', "Full house", "Event", 1600, 983, '#553d26'],
  ['protest-march', 'travel', "On the march", "Street · Documentary", 1069, 1600, '#3c4448'],
  ['statue-green', 'product', "Turquoise & coral", "Product · Handicraft", 1069, 1600, '#242d2b'],
  ['red-skirt', 'portrait', "Red in the green", "Portrait", 1067, 1600, '#2a2913'],
  ['byd-summit-team', 'event', "BYD Sales Summit 2026", "Event · BYD", 1600, 1001, '#354153'],
  ['hoodie-hood', 'product', "Hood detail", "Product · Apparel", 1280, 1600, '#323435'],
  ['pasni-family', 'wedding', "Family on the throne", "Ceremony · Family", 1600, 1068, '#331a1c'],
  ['white-scarf', 'portrait', "White scarf", "Portrait", 1067, 1600, '#3a3e3c'],
  ['rally-lineup', 'brand', "Line-up", "Brand campaign · TVS", 1103, 1600, '#373b39'],
  ['curtain-speech', 'event', "Before the curtain", "Event", 1600, 1069, '#1b0f0c'],
  ['restaurant-night', 'product', "Doors open", "Hospitality", 1080, 1350, '#473722'],
  ['eye-detail', 'portrait', "Lowered gaze", "Portrait · Detail", 1600, 405, '#362d2b'],
  ['couple-arch', 'wedding', "Through the arch", "Wedding", 986, 1600, '#575453'],
  ['statue-detail', 'product', "Gold in detail", "Product · Handicraft", 1600, 1069, '#3f3725'],
  ['fonepay-workshop', 'brand', "Red shirt, grey wall", "Brand campaign · Fonepay", 1033, 1600, '#343331'],
  ['byd-summit-guest', 'event', "Welcome wall", "Event · BYD", 1600, 1074, '#3c607b'],
  ['skyline-portrait', 'portrait', "Above the valley", "Portrait", 1600, 888, '#555865'],
  ['hoodie-print', 'product', "Print close-up", "Product · Apparel", 1069, 1600, '#3e3e3f'],
  ['ribbon-cutting', 'event', "Ribbon cut", "Event · Opening", 1600, 1069, '#31373b'],
  ['fonepay-school-group', 'brand', "Class photo", "Brand campaign · Fonepay", 1600, 1069, '#57524e'],
  ['statue-base', 'product', "Jewelled base", "Product · Handicraft", 1069, 1600, '#2a2e2d'],
  ['stage-duo', 'event', "Centre stage", "Event", 1069, 1600, '#1d1710'],
  ['guest-of-honour', 'event', "Guest of honour", "Event", 1069, 1600, '#463537'],
  ['hoodie-flat', 'product', "Flat lay", "Product · Apparel", 1280, 1600, '#686868'],
  ['byd-summit-crew', 'event', "The whole crew", "Event · BYD", 1600, 1146, '#353f4a'],
]

export const portfolio: PortfolioItem[] = rows.map(([slug, kind, title, category, width, height, color]) => ({
  slug,
  kind,
  title,
  category,
  thumb: url(slug, 's'),
  thumb2x: url(slug, 'm'),
  full: url(slug, 'l'),
  width,
  height,
  color,
}))

export const workBySlug = (slug: string) => portfolio.find((p) => p.slug === slug)!
