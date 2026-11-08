import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  heroMedia,
  photoProjectsMedia,
  individualVideosMedia,
  videoCollectionsMedia,
  realWorks,
  backstageVideo,
} from '../src/lib/assets.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicRoot = path.join(__dirname, '..', 'public')

let missing = 0
let checked = 0

function check(urlPath, from) {
  if (!urlPath) return
  checked++
  const decoded = decodeURIComponent(urlPath)
  const abs = path.join(publicRoot, decoded)
  if (!fs.existsSync(abs)) {
    missing++
    console.log('MISSING:', decoded, '  (from', from + ')')
  }
}

check(heroMedia.desktop, 'heroMedia.desktop')
check(heroMedia.mobile, 'heroMedia.mobile')

for (const p of photoProjectsMedia) {
  check(p.cover, `photoProjectsMedia/${p.slug}.cover`)
  for (const g of p.gallery) {
    check(g.src, `photoProjectsMedia/${p.slug}.gallery`)
    if (g.poster) check(g.poster, `photoProjectsMedia/${p.slug}.gallery.poster`)
  }
}

for (const v of individualVideosMedia) {
  check(v.src, `individualVideosMedia/${v.slug}`)
  check(v.poster, `individualVideosMedia/${v.slug}.poster`)
}

for (const c of videoCollectionsMedia) {
  for (const [i, clip] of c.clips.entries()) {
    check(clip.src, `videoCollectionsMedia/${c.slug}.clip${i}`)
    check(clip.poster, `videoCollectionsMedia/${c.slug}.clip${i}.poster`)
  }
}

for (const r of realWorks) check(r, 'realWorks')
check(backstageVideo.src, 'backstageVideo.src')
check(backstageVideo.poster, 'backstageVideo.poster')

console.log(`\nChecked ${checked} asset paths, ${missing} missing.`)

// Catch slug mismatches between assets.js media and i18n/translations.js
// copy — a typo'd key would otherwise silently render as `undefined`.
const { getPhotoProjects, getIndividualVideos, getVideoCollections, getServices } = await import(
  '../src/lib/i18n/content.js'
)

let textGaps = 0
function checkText(items, fields, label) {
  for (const item of items) {
    for (const field of fields) {
      if (item[field] === undefined) {
        textGaps++
        console.log(`MISSING TEXT: ${label}/${item.slug}.${field}`)
      }
    }
  }
}

for (const lang of ['ru', 'en']) {
  checkText(getPhotoProjects(lang), ['title', 'caption', 'description'], `photoProjects[${lang}]`)
  checkText(getIndividualVideos(lang), ['title', 'category', 'description'], `individualVideos[${lang}]`)
  checkText(getVideoCollections(lang), ['title', 'category', 'description'], `videoCollections[${lang}]`)
  checkText(getServices(lang), ['title', 'tagline', 'items'], `services[${lang}]`)
}
console.log(`Checked i18n text merge for ru+en, ${textGaps} gaps.`)

process.exit(missing > 0 || textGaps > 0 ? 1 : 0)
