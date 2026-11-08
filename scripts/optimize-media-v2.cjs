// Media pipeline for the Nov 2026 "task-final" site update.
//
// - Hero photo: public/assets/hero-main/hero-main.png -> hero-main.jpg
//   (desktop) + hero-main-mobile.jpg (mobile), via sharp. Original PNG is
//   left untouched.
// - Video: every folder below may contain raw .mov clips (HEVC/QuickTime,
//   not reliably playable for muted autoplay outside Safari, and Chrome
//   /Firefox mostly can't play HEVC at all). For each .mov without a
//   same-stem .mp4 sibling, produce a web-safe h264/aac .mp4 (faststart),
//   audio kept intact (the lightbox player needs real sound). Originals are
//   never modified or deleted.
// - Poster frames: every video asset (whether it shipped as .mp4 already or
//   was just transcoded) gets a same-stem .jpg poster grabbed from the clip,
//   skipped if one already exists.
const sharp = require('sharp')
const path = require('path')
const fs = require('fs')
const { execFile } = require('child_process')
const ffmpegPath = require('ffmpeg-static')

const assetsRoot = path.join(__dirname, '..', 'public', 'assets')

function run(args) {
  return new Promise((resolve, reject) => {
    execFile(ffmpegPath, args, { maxBuffer: 1024 * 1024 * 80 }, (err, _stdout, stderr) => {
      if (err) reject(new Error(stderr?.slice(-3000) || err.message))
      else resolve(stderr)
    })
  })
}

async function optimizeHero() {
  const src = path.join(assetsRoot, 'hero-main', 'hero-main.png')
  const outDir = path.join(assetsRoot, 'hero-main')
  if (!fs.existsSync(src)) return console.log('skip hero: source not found at', src)

  await sharp(src).resize({ width: 1672, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(
    path.join(outDir, 'hero-main.jpg'),
  )
  await sharp(src).resize({ width: 900, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(
    path.join(outDir, 'hero-main-mobile.jpg'),
  )
  console.log('hero photo optimized')
}

async function transcodeToMp4(srcAbs, outAbs) {
  await run([
    '-y',
    '-i',
    srcAbs,
    '-vf',
    "scale='min(1280,iw)':-2",
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '23',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    '-pix_fmt',
    'yuv420p',
    outAbs,
  ])
}

async function extractPoster(srcAbs, posterAbs) {
  await run(['-y', '-i', srcAbs, '-ss', '00:00:00.5', '-vframes', '1', '-q:v', '4', posterAbs])
}

const VIDEO_FOLDERS = ['ai video', 'photos.miss', 'video-collection-01', 'video-collection-02', 'video-collection-03']

async function processFolder(folderName) {
  const dir = path.join(assetsRoot, folderName)
  if (!fs.existsSync(dir)) return console.log('skip folder (missing):', folderName)
  const entries = fs.readdirSync(dir)

  // group by basename (case-sensitive stem, ignoring extension)
  const byBase = new Map()
  for (const entry of entries) {
    const ext = path.extname(entry).toLowerCase()
    if (ext !== '.mov' && ext !== '.mp4') continue
    const base = entry.slice(0, -path.extname(entry).length)
    const rec = byBase.get(base) || {}
    if (ext === '.mov') rec.mov = entry
    if (ext === '.mp4') rec.mp4 = entry
    byBase.set(base, rec)
  }

  for (const [base, rec] of byBase) {
    let primaryMp4 = rec.mp4

    if (!primaryMp4 && rec.mov) {
      const outName = `${base}.mp4`
      const outAbs = path.join(dir, outName)
      if (!fs.existsSync(outAbs)) {
        console.log(`transcoding ${folderName}/${rec.mov} -> ${outName} ...`)
        await transcodeToMp4(path.join(dir, rec.mov), outAbs)
        console.log(`  done: ${folderName}/${outName}`)
      }
      primaryMp4 = outName
    }

    if (primaryMp4) {
      const posterName = `${base}.jpg`
      const posterAbs = path.join(dir, posterName)
      if (!fs.existsSync(posterAbs)) {
        await extractPoster(path.join(dir, primaryMp4), posterAbs)
        console.log(`  poster: ${folderName}/${posterName}`)
      }
    }
  }
}

async function main() {
  await optimizeHero()
  for (const folder of VIDEO_FOLDERS) {
    await processFolder(folder)
  }
  console.log('done')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
