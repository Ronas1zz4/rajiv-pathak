export type NavSection = 'hero' | 'about' | 'skills' | 'portfolio' | 'showreel' | 'experience' | 'contact'

export const navLinks: { id: NavSection; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Work' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const disciplines = ['Cinematography', 'Photography', 'Editing']

export const stats: { target: number; label: string }[] = [
  { target: 8, label: 'Years of Experience' },
  { target: 150, label: 'Projects Completed' },
  { target: 60, label: 'Satisfied Clients' },
  { target: 12, label: 'Awards & Recognition' },
]

export const aboutParagraphs = [
  "I'm Rajiv Pathak — a visual storyteller based in Nepal with a deep passion for the art of cinema, photography, and post-production. I believe every frame is a canvas, and every story deserves to be told with intention and beauty.",
  "My journey began with a camera and an unyielding curiosity about the world. Over the years, I've had the privilege of working across documentaries, commercial productions, narrative films, and editorial photography — always chasing light, emotion, and authenticity.",
  "Whether I'm behind the lens or in the edit suite, my goal is the same: to create imagery that resonates, lingers, and moves people.",
]

export const aboutTags = [
  'Documentary',
  'Narrative Film',
  'Commercial',
  'Portrait',
  'Landscape',
  'Color Grading',
  'Motion Graphics',
]

export interface SkillGroup {
  title: string
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Photography',
    skills: [
      { name: 'Portrait & editorial photography', level: 95 },
      { name: 'Landscape & travel photography', level: 92 },
      { name: 'Event & wedding photography', level: 86 },
      { name: 'Studio & product photography', level: 88 },
      { name: 'Street & documentary photography', level: 90 },
      { name: 'Lightroom photo editing', level: 95 },
      { name: 'Photo retouching & compositing', level: 84 },
    ],
  },
  {
    title: 'Cinematography',
    skills: [
      { name: 'Camera operation & framing', level: 96 },
      { name: 'Lighting design & setup', level: 90 },
      { name: 'Drone / aerial cinematography', level: 86 },
      { name: 'Handheld & Gimbal work', level: 92 },
      { name: 'Narrative & documentary DOP', level: 90 },
      { name: 'Commercial video production', level: 88 },
      { name: 'Scene blocking & composition', level: 86 },
    ],
  },
  {
    title: 'Editing',
    skills: [
      { name: 'Non-linear video editing', level: 95 },
      { name: 'Color grading & DaVinci Resolve', level: 93 },
      { name: 'Adobe Premiere Pro', level: 95 },
      { name: 'After Effects & motion graphics', level: 86 },
      { name: 'Sound design & mixing', level: 80 },
      { name: 'Visual effects (VFX)', level: 78 },
      { name: 'Delivery & DCP packaging', level: 88 },
    ],
  },
]

export const services: { title: string; body: string }[] = [
  {
    title: 'Film & Commercial Production',
    body: 'Full-scale cinematography for films, ads, music videos, and branded content. I work as DOP or full production lead, bringing stories to life with cinematic precision.',
  },
  {
    title: 'Documentary Filmmaking',
    body: 'Authentic, immersive documentary production from concept to final cut. Specializing in human stories, social issues, culture, and travel documentaries.',
  },
  {
    title: 'Portrait & Event Photography',
    body: 'Professional photography for individuals, brands, weddings, and events. Every image crafted with care for light, emotion, and narrative depth.',
  },
  {
    title: 'Post-Production & Color',
    body: 'End-to-end editing, color grading, VFX, and sound design. Polished, broadcast-ready content that stands out on every screen.',
  },
  {
    title: 'Aerial / Drone Coverage',
    body: 'Licensed drone operator providing cinematic aerial footage for films, tourism boards, real estate, and large-scale events.',
  },
  {
    title: 'Photography Workshops',
    body: 'One-on-one or group mentorship sessions covering composition, lighting, camera craft, and storytelling — from beginner to advanced.',
  },
]

export interface GearGroup {
  index: string
  title: string
  items: { name: string; spec: string }[]
}

export const gear: GearGroup[] = [
  {
    index: '01 — Body',
    title: 'Camera',
    items: [
      { name: 'Sony FX6', spec: 'Full-Frame Cinema' },
      { name: 'Sony FX3', spec: 'Compact Cinema' },
      { name: 'Canon EOS R5', spec: '8K Stills / Video' },
      { name: 'Blackmagic Pocket 6K', spec: 'RAW Cinema' },
    ],
  },
  {
    index: '02 — Glass',
    title: 'Lens',
    items: [
      { name: 'Sony G Master', spec: '24–70mm ƒ/2.8' },
      { name: 'Sigma Art', spec: '35mm ƒ/1.4' },
      { name: 'Canon RF', spec: '85mm ƒ/1.2L' },
      { name: 'Laowa Ultra Wide', spec: '12mm ƒ/2.8' },
    ],
  },
]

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

export const awards: { title: string; org: string; year: string }[] = [
  { title: 'Best Cinematography', org: 'Nepal International Film Festival — Short Film Category', year: '2023' },
  { title: 'Excellence in Documentary Photography', org: 'South Asian Photography Awards', year: '2022' },
  { title: "Editor's Choice — Commercial Film", org: 'Kathmandu Ad Film Awards', year: '2021' },
  { title: 'Featured Artist', org: 'National Geographic Traveler — Nepal Edition', year: '2020' },
]

export const clients = [
  'Nepal Tourism Board',
  'Himalayan Bank',
  'Yak & Yeti Hotels',
  'CG Corp',
  'UNICEF Nepal',
  'WWF Nepal',
  'Ncell',
  'Nepal Airlines',
]

export const testimonials: { quote: string; initials: string; name: string; role: string }[] = [
  {
    quote:
      "Rajiv has an extraordinary eye for storytelling. His cinematography on our documentary brought out emotions we didn't even expect. Truly world-class talent.",
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'Film Director, Kathmandu',
  },
  {
    quote:
      'Working with Rajiv was seamless. His ability to light a scene perfectly and capture genuine moments is unmatched. Our campaign photos exceeded every expectation.',
    initials: 'AJ',
    name: 'Ankit Joshi',
    role: 'Creative Director, CG Corp',
  },
  {
    quote:
      "Rajiv's editing turned our raw footage into something cinematic and powerful. His color grading alone elevated the entire film. We'll definitely work together again.",
    initials: 'SR',
    name: 'Sita Rana',
    role: 'Producer, Himalayan Films',
  },
]

export const processSteps: { title: string; body: string }[] = [
  { title: 'Discovery', body: 'Understanding your vision, goals, and story before anything else.' },
  { title: 'Pre-Production', body: 'Planning, storyboarding, location scouting, and crew assembly.' },
  { title: 'Production', body: 'Capturing with precision, creativity, and technical mastery.' },
  { title: 'Post & Delivery', body: 'Editing, color, sound, and a polished final deliverable.' },
]

export const contactDetails: { label: string; value: string }[] = [
  { label: 'Location', value: 'Kathmandu, Nepal' },
  { label: 'Email', value: 'rajiv@rajivpathak.com' },
  { label: 'Phone', value: '+977 98XX XXX XXX' },
  { label: 'Available For', value: 'Worldwide Projects' },
]

export const socials = ['IG', 'YT', 'VM', 'IN', 'BE']

export const projectTypes = [
  'Film / Commercial',
  'Documentary',
  'Photography Session',
  'Post-Production / Editing',
  'Aerial / Drone',
  'Workshop / Mentorship',
  'Other',
]
