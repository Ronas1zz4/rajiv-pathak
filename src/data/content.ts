import batuwaHomes from '../assets/logos/batuwa-homes.webp'
import brewbari from '../assets/logos/brewbari.webp'
import byd from '../assets/logos/byd.webp'
import fonepay from '../assets/logos/fonepay.webp'
import mahabirPalace from '../assets/logos/mahabir-palace.webp'
import metabuzz from '../assets/logos/metabuzz-production.webp'
import milestoneGym from '../assets/logos/milestone-gym.webp'
import qjmotor from '../assets/logos/qjmotor.webp'
import tvs from '../assets/logos/tvs.webp'
import voxzWear from '../assets/logos/voxz-wear.webp'
import yangden from '../assets/logos/yangden-thakali.webp'
import yugaClo from '../assets/logos/yuga-clo.webp'

export type NavSection = 'hero' | 'about' | 'portfolio' | 'services' | 'experience' | 'contact'

export const navLinks: { id: NavSection; label: string; nepali: string }[] = [
  { id: 'about', label: 'About', nepali: 'परिचय' },
  { id: 'portfolio', label: 'Work', nepali: 'काम' },
  { id: 'services', label: 'Services', nepali: 'सेवा' },
  { id: 'experience', label: 'Experience', nepali: 'अनुभव' },
  { id: 'contact', label: 'Contact', nepali: 'सम्पर्क' },
]

export const hero = {
  firstName: 'Rajiv',
  lastName: 'Pathak',
  statement:
    'Films, documentaries and photographs for brands, NGOs and storytellers — shot, lit and cut by the same pair of hands.',
  since: 2016,
}

export const stats: { target: number; label: string }[] = [
  { target: 8, label: 'Years of Experience' },
  { target: 150, label: 'Projects Completed' },
  { target: 60, label: 'Satisfied Clients' },
]

export const aboutParagraphs = [
  "I'm Rajiv Pathak — a visual storyteller based in Nepal with a deep passion for the art of cinema, photography, and post-production. I believe every frame is a canvas, and every story deserves to be told with intention and beauty.",
  "My journey began with a camera and an unyielding curiosity about the world. Over the years, I've had the privilege of working across documentaries, commercial productions, narrative films, and editorial photography — always chasing light, emotion, and authenticity.",
  "Whether I'm behind the lens or in the edit suite, my goal is the same: to create imagery that resonates, lingers, and moves people.",
]

/** What Rajiv works on — read as a sentence in About. */
export const aboutTags = [
  'documentaries',
  'narrative films',
  'commercials',
  'portraits',
  'landscapes',
  'color grading',
  'motion graphics',
]

export interface SkillGroup {
  title: string
  /** The discipline's name in Nepali (Devanagari), used as a watermark. */
  nepali: string
  /** One line on what this craft means in practice. */
  line: string
  /** A few short tags — keep them to one or two words. */
  tags: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Photography',
    nepali: 'फोटोग्राफी',
    line: 'People, places and products, lit with intent.',
    tags: ['Portraits', 'Events', 'Product', 'Travel'],
  },
  {
    title: 'Cinematography',
    nepali: 'सिनेमाटोग्राफी',
    line: 'Camera, light and movement for films and brands.',
    tags: ['Lighting', 'Drone', 'Gimbal', 'Documentary'],
  },
  {
    title: 'Editing',
    nepali: 'सम्पादन',
    line: 'From the first assembly to the final colour pass.',
    tags: ['Premiere Pro', 'DaVinci', 'Sound', 'Motion'],
  },
]

export interface Service {
  title: string
  body: string
  /** What the service covers — written to read inside a sentence. */
  includes: string[]
  /** Pre-selects this option in the contact form when "Enquire" is clicked. */
  projectType: string
}

export const services: Service[] = [
  {
    title: 'Film & Commercial Production',
    body: 'Full-scale cinematography for films, ads, music videos, and branded content. I work as DOP or full production lead, bringing stories to life with cinematic precision.',
    includes: ['films and shorts', 'ads and branded content', 'music videos', 'working as DOP or production lead'],
    projectType: 'Film / Commercial',
  },
  {
    title: 'Documentary Filmmaking',
    body: 'Authentic, immersive documentary production from concept to final cut. Specializing in human stories, social issues, culture, and travel documentaries.',
    includes: ['concept to final cut', 'human and social stories', 'culture and travel films'],
    projectType: 'Documentary',
  },
  {
    title: 'Portrait & Event Photography',
    body: 'Professional photography for individuals, brands, weddings, and events. Every image crafted with care for light, emotion, and narrative depth.',
    includes: ['portraits and personal branding', 'weddings', 'events'],
    projectType: 'Photography Session',
  },
  {
    title: 'Post-Production & Color',
    body: 'End-to-end editing, color grading, VFX, and sound design. Polished, broadcast-ready content that stands out on every screen.',
    includes: ['editing', 'color grading', 'VFX', 'sound design'],
    projectType: 'Post-Production / Editing',
  },
  {
    title: 'Aerial / Drone Coverage',
    body: 'Licensed drone operator providing cinematic aerial footage for films, tourism boards, real estate, and large-scale events.',
    includes: ['licensed drone operation', 'film and tourism work', 'real estate', 'large events'],
    projectType: 'Aerial / Drone',
  },
  {
    title: 'Photography Workshops',
    body: 'One-on-one or group mentorship sessions covering composition, lighting, camera craft, and storytelling — from beginner to advanced.',
    includes: ['one-on-one or group sessions', 'composition and lighting', 'beginner to advanced levels'],
    projectType: 'Workshop / Mentorship',
  },
]

export const showreel = {
  title: 'Rajiv Pathak — 2024 Showreel',
  duration: '04:32 · 4K',
  /** YouTube, Vimeo or .mp4 link. Leave empty to show "coming soon" on play. */
  videoUrl: '',
}

export const experience: { years: string; role: string; company: string; body: string }[] = [
  {
    years: '2023 – Present',
    role: 'Senior Cinematographer & Editor',
    company: 'Freelance — Nepal & International',
    body: 'Leading production of feature documentaries, commercial content, and editorial photography for global clients.',
  },
  {
    years: '2020 – 2023',
    role: 'Director of Photography',
    company: 'Himalayan Films Production, Kathmandu',
    body: 'Served as DOP on multiple award-winning short films and documentaries. Managed camera department and post-production pipelines.',
  },
  {
    years: '2018 – 2020',
    role: 'Videographer & Photographer',
    company: 'Pixel Studio, Kathmandu',
    body: 'Covered events, weddings, and corporate productions. Developed skills in studio portraiture and fast-turnaround editing.',
  },
  {
    years: '2016 – 2018',
    role: 'Camera Assistant & Editor Trainee',
    company: 'Nepal Television / Independent',
    body: 'Began professional career assisting on broadcast productions and learning the craft of editing under deadline pressure.',
  },
]

/** Who the work has been for, grouped by industry — every brand here is in `clients`. */
export const industries: { sector: string; brands: string[] }[] = [
  { sector: 'Automotive', brands: ['BYD', 'TVS Motor', 'QJMotor'] },
  { sector: 'Hospitality & food', brands: ['YangDen Thakali', 'Brewbari', 'BaTuwa Homes', 'Mahabir Palace'] },
  { sector: 'Fashion', brands: ['VOXZ Wear', 'Yuga.clo'] },
  { sector: 'Fintech', brands: ['Fonepay'] },
  { sector: 'Fitness', brands: ['Milestone Gym'] },
  { sector: 'Production', brands: ['Metabuzz Production'] },
]

/**
 * Clients shown in the scrolling logo strip. Logos are cornsilk on transparent
 * PNGs (src/assets/logos) so they sit quietly on the dark table — to use an
 * official file, export it in a single light colour and keep the same filename.
 */
export const clients: { name: string; logo: string }[] = [
  { name: 'BYD', logo: byd },
  { name: 'TVS Motor', logo: tvs },
  { name: 'Fonepay', logo: fonepay },
  { name: 'QJMotor', logo: qjmotor },
  { name: 'VOXZ Wear', logo: voxzWear },
  { name: 'Yuga.clo', logo: yugaClo },
  { name: 'Brewbari', logo: brewbari },
  { name: 'YangDen Thakali', logo: yangden },
  { name: 'BaTuwa Homes', logo: batuwaHomes },
  { name: 'Milestone Gym', logo: milestoneGym },
  { name: 'Metabuzz Production', logo: metabuzz },
  { name: 'Mahabir Palace', logo: mahabirPalace },
]

/**
 * DRAFT QUOTES — the names and companies are real, but the wording is a
 * placeholder. Replace each quote with the client's own words (or get their OK)
 * before publishing.
 */
export const testimonials: { quote: string; name: string; company: string; logo: string }[] = [
  {
    quote:
      'Rajiv is the DOP you want on a tight production — calm on set, quick with light, and his footage makes the edit easy.',
    name: 'Binay Wagle',
    company: 'Metabuzz Production',
    logo: metabuzz,
  },
  {
    quote:
      'He captured the energy of our gym exactly the way we wanted. Those photos and reels are now the face of Milestone online.',
    name: 'Sudeep Saru Magar',
    company: 'Milestone Gym',
    logo: milestoneGym,
  },
  {
    quote:
      'The photos show BaTuwa just as it feels to stay here — warm and welcoming, without overdoing it. Exactly what we needed.',
    name: 'Yan Itani',
    company: 'BaTuwa Homes',
    logo: batuwaHomes,
  },
]

export const contact = {
  email: 'prajiv95@gmail.com',
  /** Shown as-is; becomes a tap-to-call link once it's a real number. */
  phone: '+977 9865052200',
  location: 'Kathmandu, Nepal',
  availability: 'Global Projects',
}

export type SocialIcon = 'instagram' | 'whatsapp' | 'linkedin'

/** Profiles shown as icon links in Contact. */
export const socials: { icon: SocialIcon; name: string; handle: string; href: string }[] = [
  { icon: 'instagram', name: 'Instagram', handle: '@photographstoheal', href: 'https://www.instagram.com/photographstoheal/' },
  { icon: 'whatsapp', name: 'WhatsApp', handle: '+977 9865052200', href: 'https://wa.me/9779865052200' },
  { icon: 'linkedin', name: 'LinkedIn', handle: 'Rajiv Pathak', href: 'https://np.linkedin.com/in/rajiv-pathak-3a4ab0382' },
]

export const projectTypes = [
  'Film / Commercial',
  'Documentary',
  'Photography Session',
  'Post-Production / Editing',
  'Aerial / Drone',
  'Workshop / Mentorship',
  'Other',
]
