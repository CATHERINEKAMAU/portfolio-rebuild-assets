// Turns the original artwork into web-ready WebP files.
// Originals are only read, never changed. Proportions are always preserved.
//   npm run media
import { mkdir, writeFile, copyFile } from 'node:fs/promises'
import sharp from 'sharp'

const M = 'maestroville/', C = 'court-crystals/', K = C + 'carousels/', S = 'solform/', G = 'graphic-media/'
const finger = (n) => `${K}WhatsApp Image 2026-11-26 at 14.18.14${n ? ` (${n})` : ''}.jpeg`

const sources = {
  'maestro-logo': M + 'maestro_logo.png',
  'maestro-sale': M + 'maestro_sale.jpg',
  'maestro-tip': M + 'MAESTROVILLE TIP OF THE DAY.jpeg',
  'maestro-madaraka': M + 'maestro_madaraka.jpeg',
  'maestro-valentines': M + 'maestro_valentines.jpg',
  'maestro-checklist': M + 'maestroville_g1_checklist.png',

  'cc-logo': C + 'court_crystals_logo.png',
  'cc-gameday': C + 'Gameday.jpg',
  'cc-gameday2': C + 'gameday2.jpg',
  'cc-santa': C + 'WhatsApp Image 2026-12-18 at 20.09.01.jpeg',
  'cc-christmas': C + 'merry_christmas.jpg',
  'cc-seasons': C + "season's greetings.jpg",
  'cc-culture': C + 'team_gallery.jpg',
  'cc-unstoppable': C + 'teamplayer.jpg',
  'cc-swipe-1': K + 'SLIDE1.jpeg',
  'cc-swipe-2': K + 'SLIDE2.jpg',
  'cc-swipe-3': K + 'SLIDE3.jpeg',
  'cc-swipe-4': K + 'SLIDE4.jpeg',
  'cc-swipe-5': K + 'SLIDE5.jpg',
  ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => [`cc-finger-${n}`, finger(n)])),

  'sol-identity': S + 'Solform Brand Identity Palette and Logos.png',
  'sol-styleboard': S + 'Solform Brand Styleboard.png',
  'sol-palette': S + 'Solform Wellness Brand Palette Poster.png',
  'sol-calendar': S + 'Solform January 2027 Content Calendar.png',
  'sol-planner': S + 'Solform January Content Planner.png',
  'sol-community': S + 'solform community hoodie.png',
  'sol-mens': S + "solform men's hoodie.png",
  'sol-unisex': S + 'solform unisex hoodie.png',
  'sol-showup': S + 'solform_image.jpeg',
  'sol-checklist': S + 'checklist.jpeg',

  'gs-iconic': G + 'TAN Buster.png',
  'gs-urban': G + 'TRENDY.png',
  'gs-jermaine': G + 'The Beginning (2).png',
  'gs-vogue': G + 'VOGUE.png',
  'gs-weeknd': G + 'WhatsApp Image 2026-12-22 at 00.26.27.jpeg',
  'gs-cole': G + 'WhatsApp Image 2026-12-22 at 00.30.22.jpeg',
  'gs-empower': G + 'empower.jpg',
  'gs-headphones': G + 'headphones.jpg',
  'gs-ikigai': G + 'ikigai.jpg',
  'gs-joyride': G + 'joyride.jpg',
  'gs-nike': G + 'nike.jpg',
  'gs-spidey': G + 'spidey.jpg',

  'cert-inbound': 'certifications/HUBSPOT INBOUND MARKETING',
  'cert-content': 'certifications/HUBSPOT_CONTENT_MARKETING.png',
}

await mkdir('public/media', { recursive: true })
const manifest = {}
for (const [id, file] of Object.entries(sources)) {
  let img = sharp(file)
  // The logo file has a stray hairline in its top margin: trim the empty margin only.
  if (id === 'maestro-logo') img = sharp(await img.extract({ left: 0, top: 6, width: 720, height: 468 }).toBuffer())
  const { width, height } = await img.metadata()
  await img.clone().webp({ quality: 90 }).toFile(`public/media/${id}.webp`)
  await img.clone().resize({ width: Math.min(640, width) }).webp({ quality: 84 }).toFile(`public/media/${id}-sm.webp`)
  manifest[id] = { w: width, h: height }
}
// Article pages are rendered once from the PDF with: pdftoppm -r 130 -png
for (const n of [1, 2, 3]) {
  const src = `public/media/maestro-article-${n}.webp`
  const { width, height } = await sharp(src).metadata()
  manifest[`maestro-article-${n}`] = { w: width, h: height }
}
await copyFile(C + 'WhatsApp Video 2026-12-24 at 13.22.08.mp4', 'public/media/cc-meet-the-team.mp4')
await writeFile('src/content/media.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(Object.keys(manifest).length, 'images ready')
