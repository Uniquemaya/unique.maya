// One-off/regenerable asset pipeline for the raw source media in
// public/assets/**. Run with `node scripts/optimize-media.cjs` whenever the
// source .mov clips or the hero PNG are replaced.
//
// - Hero photo: public/assets/hero-main/IMG_8677.png -> compressed
//   hero-main.jpg (desktop) + hero-main-mobile.jpg, via sharp.
// - Video: every .mov (QuickTime containers aren't reliably playable for
//   muted autoplay outside Safari) -> web-safe, audio-stripped, faststart
//   .mp4 (h264/yuv420p) + a same-stem .jpg poster, via ffmpeg-static.
// - A few already-.mp4 sources were still tens of MB, so they get an
//   "-opt" compressed sibling too.
const sharp = require('sharp')
const path = require('path')
const fs = require('fs')
const { execFile } = require('child_process')
const ffmpegPath = require('ffmpeg-static')

const assetsRoot = path.join(__dirname, '..', 'public', 'assets')

async function optimizeHero() {
  const src = path.join(assetsRoot, 'hero-main', 'IMG_8677.png')
  const outDir = path.join(assetsRoot, 'hero-main')
  if (!fs.existsSync(src)) return console.log('skip hero: source not found')

  await sharp(src)
    .resize({ width: 2560, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(outDir, 'hero-main.jpg'))

  await sharp(src)
    .resize({ width: 1400, withoutEnlargement: true })
    .jpeg({ quality: 76, mozjpeg: true })
    .toFile(path.join(outDir, 'hero-main-mobile.jpg'))

  console.log('hero photo optimized')
}

function run(args) {
  return new Promise((resolve, reject) => {
    execFile(ffmpegPath, args, { maxBuffer: 1024 * 1024 * 50 }, (err, _stdout, stderr) => {
      if (err) reject(new Error(stderr?.slice(-2000) || err.message))
      else resolve()
    })
  })
}

async function transcode(srcAbs, outAbs) {
  if (!fs.existsSync(srcAbs)) return console.log('skip (missing):', srcAbs)
  await run([
    '-y', '-i', srcAbs, '-an',
    '-vf', "scale='min(1280,iw)':-2",
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '25',
    '-movflags', '+faststart', '-pix_fmt', 'yuv420p', outAbs,
  ])
  const poster = outAbs.replace(/\.mp4$/, '.jpg')
  await run(['-y', '-i', outAbs, '-ss', '00:00:00.4', '-vframes', '1', '-q:v', '4', poster])
  console.log('transcoded', path.basename(outAbs))
}

async function optimizeVideos() {
  const movJobs = [
    ['ai video/vid-accessories 2.mov', 'ai video/vid-accessories-2.mp4'],
    ['ai video/vid-brass.mov', 'ai video/vid-brass.mp4'],
    ['ai video/vid-cinamatic3.mov', 'ai video/vid-cinamatic3.mp4'],
    ['ai video/vid-cinematic.mov', 'ai video/vid-cinematic.mp4'],
    ['ai video/vid-cinematic1.mov', 'ai video/vid-cinematic1.mp4'],
    ['ai video/vid-cream2.mov', 'ai video/vid-cream2.mp4'],
    ['ai video/vid-ethnic+futurism style.mov', 'ai video/vid-ethnic-futurism-style.mp4'],
    ['ai video/vid-perfume.mov', 'ai video/vid-perfume.mp4'],
    ['ai video/vid-extra2.mov', 'ai video/vid-extra2.mp4'],
    ['real works/vid-backstage.mov', 'real works/vid-backstage.mp4'],
  ]
  const mp4CompressJobs = [
    ['ai video/vid-balenciaga.mp4', 'ai video/vid-balenciaga-opt.mp4'],
    ['ai video/vid-accesorries.mp4', 'ai video/vid-accesorries-opt.mp4'],
    ['ai video/vid-accesorries1.mp4', 'ai video/vid-accesorries1-opt.mp4'],
  ]
  for (const [srcRel, outRel] of [...movJobs, ...mp4CompressJobs]) {
    await transcode(path.join(assetsRoot, srcRel), path.join(assetsRoot, outRel))
  }
}

async function main() {
  await optimizeHero()
  await optimizeVideos()
  console.log('done')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
