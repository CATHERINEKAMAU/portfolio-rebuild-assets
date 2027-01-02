/* Everything personal lives here. Facts come from the CV PDF and the brief. */

import type { MediaId } from './media'

export { default as portrait } from '../assets/portrait/portrait.webp'

export const contact = {
  email: 'catherine.kamau381@gmail.com',
  linkedin: { label: 'catherine-kamau-analyst', url: 'https://www.linkedin.com/in/catherine-kamau-analyst' },
  /** Not confirmed yet. Set e.g. { label: '@handle', url: 'https://www.instagram.com/handle' } and the row appears. */
  instagram: null as { label: string; url: string } | null,
  location: 'Nairobi, Kenya',
}

/**
 * Where the contact form posts, e.g. a Formspree address: 'https://formspree.io/f/abcdwxyz'.
 * While this is null, the form opens the visitor's own email app with the message written out.
 */
export const formEndpoint: string | null = null

/** The Court Crystals Instagram page. Set the full address and the phone in that story links to it. */
export const courtInstagram: string | null = null

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Selected Work' },
  { id: 'process', label: 'My Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const process = [
  { word: 'Understand', text: 'I get to know the brand, who it talks to and what it needs to say.' },
  { word: 'Plan', text: 'I work out the message, the format and the posting order before I open a design file.' },
  { word: 'Create', text: 'I write the copy and design the graphics, usually side by side.' },
  { word: 'Refine', text: 'I check the work against the plan, fix what is off and cut what isn’t needed.' },
  { word: 'Keep learning', text: 'I look at how posts did and what people responded to, then use it in the next round.' },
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
  },
  {
    org: 'The Court Crystals', kind: 'Netball Club and Community, Nairobi', employer: null, dates: null,
    role: 'Social media management, graphic design and community communication',
    points: [
      'Designed match-day covers, game-day announcements and Women’s Day specials in Canva.',
      'Managed the club’s social presence and built a consistent visual identity across its content.',
      'Handled audience enquiries and coordinated partners and vendors.',
    ],
  },
]

export const cvFile = './docs/Catherine-Kamau-CV.pdf'

/** All four are on the CV. Add `id` and `file` once the certificate image is in the repository. */
export const certificates: { name: string; id?: MediaId; file?: string }[] = [
  { name: 'Inbound Marketing', id: 'cert-inbound', file: './docs/Catherine-Kamau-HubSpot-Inbound-Marketing.png' },
  { name: 'Content Marketing', id: 'cert-content', file: './docs/Catherine-Kamau-HubSpot-Content-Marketing.png' },
  { name: 'Digital Marketing' },
  { name: 'Social Media Marketing' },
]
