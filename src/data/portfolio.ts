export type PortfolioKind = 'portrait' | 'landscape' | 'film' | 'street' | 'aerial' | 'edit' | 'editorial' | 'event'

export const portfolioFilters: { kind: PortfolioKind | 'all'; label: string }[] = [
  { kind: 'all', label: 'All' },
  { kind: 'portrait', label: 'Portrait' },
  { kind: 'landscape', label: 'Landscape' },
  { kind: 'film', label: 'Film' },
  { kind: 'aerial', label: 'Aerial' },
  { kind: 'street', label: 'Street' },
  { kind: 'editorial', label: 'Editorial' },
  { kind: 'event', label: 'Event' },
  { kind: 'edit', label: 'Edit & Color' },
]

export interface PortfolioItem {
  title: string
  kind: PortfolioKind
  category: string
  /** CSS aspect-ratio, e.g. "4/5" */
  aspect: string
  /** Placeholder artwork (CSS background) until real photos are added. */
  background: string
}

export const portfolio: PortfolioItem[] = [
  {
    title: 'Faces of Kathmandu',
    kind: 'portrait',
    category: 'Portrait · Editorial',
    aspect: '4/5',
    background:
      'radial-gradient(ellipse 65% 90% at 44% 26%, #d4a86a 0%, #a07038 16%, #5c3418 36%, #2c1608 55%, #110805 75%, #060402 100%)',
  },
  {
    title: 'Annapurna at Dawn',
    kind: 'landscape',
    category: 'Landscape',
    aspect: '3/4',
    background:
      'linear-gradient(175deg, #0c1a2e 0%, #193560 18%, #2b5f90 36%, #4a8ab5 46%, #bcd6e8 52%, #8db8a0 57%, #3a7248 72%, #14281c 90%, #080e0c 100%)',
  },
  {
    title: 'Shadows of the Himalayas',
    kind: 'film',
    category: 'Short Film · DOP',
    aspect: '16/9',
    background: 'linear-gradient(160deg,#0e0e0a,#1a1a0e,#0a0a08)',
  },
  {
    title: 'Thamel After Rain',
    kind: 'street',
    category: 'Street',
    aspect: '1/1',
    background: 'radial-gradient(ellipse at 48% 82%, #4a3618 0%, #261a0a 24%, #100e08 52%, #060606 76%, #020202 100%)',
  },
  {
    title: 'Asha — Studio',
    kind: 'portrait',
    category: 'Portrait',
    aspect: '4/5',
    background:
      'radial-gradient(ellipse 50% 72% at 58% 22%, #e2bc80 0%, #ac7c3c 18%, #5e3618 40%, #280e06 62%, #0e0804 82%, #050302 100%)',
  },
  {
    title: 'Peaks Above the Clouds',
    kind: 'aerial',
    category: 'Aerial Cinematography',
    aspect: '16/10',
    background: 'linear-gradient(155deg,#080c1c,#0a1026,#060818)',
  },
  {
    title: 'Golden Hour Nagarkot',
    kind: 'landscape',
    category: 'Landscape',
    aspect: '3/4',
    background:
      'linear-gradient(180deg, #0a0e1c 0%, #1c2848 16%, #7a3c18 40%, #e88224 54%, #c86018 66%, #5e2c10 80%, #1c0c06 93%, #080603 100%)',
  },
  {
    title: 'Echo — Music Video',
    kind: 'edit',
    category: 'Edit & Color Grade',
    aspect: '1/1',
    background: 'linear-gradient(155deg,#080a1c,#0c1022,#060816)',
  },
  {
    title: 'Sacred Spaces',
    kind: 'editorial',
    category: 'Editorial',
    aspect: '4/5',
    background:
      'radial-gradient(ellipse at 50% 55%, #4a3810 0%, #2c2008 28%, #120e06 56%, #070605 80%, #030302 100%), linear-gradient(160deg, transparent 40%, rgba(201,168,76,.06) 100%)',
  },
  {
    title: 'Monsoon Nights',
    kind: 'film',
    category: 'Narrative Film',
    aspect: '16/9',
    background: 'linear-gradient(155deg,#0a0e1c,#0e1224,#080c18)',
  },
  {
    title: 'Maya — Low Light',
    kind: 'portrait',
    category: 'Portrait',
    aspect: '3/4',
    background:
      'radial-gradient(ellipse 38% 58% at 68% 32%, #cc9050 0%, #8a5c28 20%, #422010 44%, #180a05 67%, #070402 87%, #030201 100%)',
  },
  {
    title: 'Terai Lowlands',
    kind: 'aerial',
    category: 'Aerial · Tourism',
    aspect: '1/1',
    background: 'linear-gradient(155deg,#0a1208,#0e1c0c,#08120a)',
  },
  {
    title: 'Indra Jatra',
    kind: 'event',
    category: 'Event',
    aspect: '4/5',
    background: 'radial-gradient(ellipse at 52% 65%, #924818 0%, #4e2810 28%, #201208 55%, #0c0806 78%, #040403 100%)',
  },
  {
    title: 'CG Corp Brand Story',
    kind: 'edit',
    category: 'Commercial Edit',
    aspect: '16/9',
    background: 'linear-gradient(145deg,#0e0e0a,#1c1812,#0e0e0a)',
  },
  {
    title: 'Milky Way Pokhara',
    kind: 'landscape',
    category: 'Landscape · Night',
    aspect: '16/10',
    background:
      'radial-gradient(ellipse at 38% 36%, #2e2058 0%, #1c1240 22%, #0e0a28 46%, #060618 68%, #020210 86%, #010108 100%)',
  },
  {
    title: 'Himalayan Tea',
    kind: 'film',
    category: 'Commercial · DOP',
    aspect: '16/9',
    background: 'linear-gradient(145deg,#100a08,#1a1210,#0c0a08)',
  },
  {
    title: 'Riya — Rooftop',
    kind: 'portrait',
    category: 'Portrait',
    aspect: '4/5',
    background:
      'radial-gradient(ellipse 60% 82% at 46% 24%, #d0a460 0%, #9a6a30 20%, #503010 43%, #221008 66%, #0c0805 85%, #050403 100%)',
  },
  {
    title: 'Kathmandu Valley',
    kind: 'aerial',
    category: 'Aerial · Overview',
    aspect: '3/4',
    background: 'linear-gradient(145deg,#0e0c08,#181408,#0c0a06)',
  },
  {
    title: 'Gold & Shadow',
    kind: 'editorial',
    category: 'Editorial',
    aspect: '1/1',
    background:
      'radial-gradient(ellipse 44% 62% at 38% 20%, #ecc060 0%, #bc9030 18%, #705018 41%, #301e08 62%, #100c04 82%, #060502 100%)',
  },
  {
    title: 'The Last Shepherd',
    kind: 'film',
    category: 'Documentary',
    aspect: '16/9',
    background: 'linear-gradient(155deg,#0a1010,#0c1a1a,#081010)',
  },
  {
    title: 'Old Patan Alleys',
    kind: 'street',
    category: 'Street',
    aspect: '4/5',
    background:
      'radial-gradient(ellipse 28% 55% at 44% 28%, #6a4e28 0%, #3c2a14 26%, #181006 52%, #080806 76%, #030303 100%)',
  },
  {
    title: 'Ncell Product Launch',
    kind: 'edit',
    category: 'Motion Graphics',
    aspect: '16/9',
    background: 'linear-gradient(140deg,#100808,#181010,#0e0808)',
  },
  {
    title: 'Nepal Startup Summit',
    kind: 'aerial',
    category: 'Aerial · Event',
    aspect: '16/10',
    background: 'linear-gradient(155deg,#100808,#1a0e0e,#0e0808)',
  },
]
