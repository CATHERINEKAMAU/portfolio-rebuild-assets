/* Everything personal lives here. Facts come from the CV PDF and the brief. */

/** Drop portrait.jpg / .png / .webp into src/assets/portrait/ and it appears on the ID card and in About. */
const found = Object.values(
  import.meta.glob('../assets/portrait/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
    eager: true, query: '?url', import: 'default',
  }),
) as string[]
export const portrait: string | null = found[0] ?? null

export const contact = {
  email: 'catherine.kamau381@gmail.com',
  linkedin: { label: 'catherine-kamau-analyst', url: 'https://www.linkedin.com/in/catherine-kamau-analyst' },
  /** Not confirmed yet. Set e.g. { label: '@handle', url: 'https://www.instagram.com/handle' } and the row appears. */
  instagram: null as { label: string; url: string } | null,
  location: 'Nairobi, Kenya',
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Selected Work' },
  { id: 'process', label: 'My Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const process = [
  { word: 'Understand', text: 'I start by getting familiar with the brand, its audience and what needs to be communicated.' },
  { word: 'Plan', text: 'I think through the content, messaging and format before moving into execution.' },
  { word: 'Create', text: 'This is where the writing, design and content development come together.' },
  { word: 'Refine', text: 'I review the work, make adjustments and ensure the final output is consistent with the intended direction.' },
  { word: 'Keep learning', text: 'I pay attention to how content performs, what audiences respond to and where improvements can be made.' },
]

export const areas = [
  'Social Media Management', 'Digital Marketing', 'Graphic Design',
  'Brand Identity', 'Content Development', 'Digital Communication',
]

export const tools = [
  { group: 'Creative and design', items: [
    { name: 'Canva', logo: 'canva' }, { name: 'Adobe Illustrator', logo: 'illustrator' },
    { name: 'Figma', logo: 'figma' }, { name: 'Affinity', logo: 'affinity' } ] },
  { group: 'Digital marketing and analytics', items: [
    { name: 'Meta Business Suite', logo: 'meta' }, { name: 'Google Analytics\u00a04', logo: 'google-analytics' },
    { name: 'Looker Studio', logo: 'looker-studio' } ] },
  { group: 'Productivity and data', items: [
    { name: 'Microsoft Excel', logo: 'microsoft-excel' }, { name: 'Google Sheets', logo: 'google-sheets' } ] },
]

/* Wording follows the CV. The CV gives no dates for The Court Crystals, so none are shown. */
export const roles = [
  {
    org: 'Maestroville Estates', kind: 'Real Estate, Nairobi', employer: 'Vision One Group',
    dates: 'Mar 2025 – Nov 2026',
    role: 'Social media, content strategy and creative communication',
    points: [
      'Produced a 30-day social media audit and content strategy for Instagram and Facebook.',
      'Created property promotional graphics and video content in line with the brand identity.',
      'Balanced promotion with buyer education through first-time buyer checklists and Tip of the Day posts.',
      'Wrote an editorial article on the Nairobi property market to support brand positioning.',
      'Produced a magazine-style property portfolio and website redesign requirements.',
    ],
    link: { href: '#maestroville', label: 'See the case study' },
  },
  {
    org: 'Bluecover Insurance Brokers', kind: 'Insurance Brokerage', employer: 'Vision One Group',
    dates: 'Mar 2025 – Nov 2026',
    role: 'Social media, digital communication and marketing support',
    points: [
      'Managed and created social media content to communicate the brokerage’s services consistently.',
      'Produced a competitive digital strategy guide benchmarking against Minet Kenya.',
      'Prepared speaker notes for a digital transformation presentation.',
      'Drafted correspondence for the website implementation project.',
    ],
    link: null,
  },
  {
    org: 'The Court Crystals', kind: 'Netball Club and Community, Nairobi', employer: null, dates: null,
    role: 'Social media management, graphic design and community communication',
    points: [
      'Designed match-day covers, game-day announcements and Women’s Day specials in Canva.',
      'Managed the club’s social presence and built a consistent visual identity across its content.',
      'Handled audience enquiries and coordinated partners and vendors.',
    ],
    link: { href: '#court-crystals', label: 'See the case study' },
  },
]
