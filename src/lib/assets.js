// Central media registry for the "UNIQUE MAYA" site — paths only, no copy.
// All visible text lives in lib/i18n/translations.js and is merged onto
// these records by `slug` in lib/i18n/content.js, so every section stays
// fully bilingual without touching file paths.
//
// Folder/file names on disk are verified against the real filesystem (see
// scripts/optimize-media-v2.cjs for how the .mp4/.jpg siblings are derived
// from the raw .mov/.png sources — originals are never modified).

const asset = (folder, name) => encodeURI(`/assets/${folder}/${name}`)

const hero = (name) => asset('hero-main', name)
const alber = (name) => asset('photos.01.ALBER', name)
const urban = (name) => asset('photos.urban', name)
const miss = (name) => asset('photos.miss', name)
const fragile = (name) => asset('photos.fragile', name)
const red = (name) => asset('photos.red', name)
const sur = (name) => asset('photos.sur', name)
const aiVideo = (name) => asset('ai video', name)
const col1 = (name) => asset('video-collection-01', name)
const col2 = (name) => asset('video-collection-02', name)
const col3 = (name) => asset('video-collection-03', name)
const real = (name) => asset('real works', name)

export const heroMedia = {
  desktop: hero('hero-main.jpg'),
  mobile: hero('hero-main-mobile.jpg'),
}

// photoItem / videoItem helpers keep the mixed-media galleries (e.g. the
// Miss 38 project embeds a video among its photos) uniformly shaped.
const ph = (src) => ({ type: 'photo', src })
const vid = (src, poster) => ({ type: 'video', src, poster })

// Order here drives card order on the page — matching text lives at the
// same `slug` key in translations.js (portfolio.projects).
export const photoProjectsMedia = [
  {
    slug: 'fragile',
    cover: fragile('photo-fragile-1.png'),
    gallery: [2, 3, 4].map((n) => ph(fragile(`photo-fragile-${n}.png`))),
    lightCover: true,
  },
  {
    slug: 'urban',
    cover: urban('photo-urban-1.png'),
    gallery: [
      ph(urban('photo-urban-2.png')),
      ph(urban('photo-urban-3.png')),
      ph(urban('photo-urban-4.png')),
      ph(urban('photo-urban-5.png')),
      ph(urban('photo-urban-6.png')),
      ph(urban('photo-urban-7.png')),
      ph(urban('photo-urban-8.png')),
      ph(urban('photo-urban-9.png')),
      ph(urban('photo-urban-10.JPG')),
      ph(urban('photo-urban-11.JPG')),
    ],
  },
  {
    slug: 'miss-38',
    cover: miss('photo-miss-1.png'),
    gallery: [
      ph(miss('photo-miss-2.png')),
      ph(miss('photo-miss-3.png')),
      ph(miss('photo-miss-4.JPG')),
      ph(miss('photo-miss-5.png')),
      ph(miss('photo-miss-6.png')),
      ph(miss('photo-miss-7.png')),
      ph(miss('photo-miss-8.png')),
      ph(miss('photo-miss-9.png')),
      ph(miss('photo-miss-10.png')),
      vid(miss('video-miss-11.mp4'), miss('video-miss-11.jpg')),
    ],
    lightCover: true,
  },
  {
    slug: 'alber',
    cover: alber('photo-ALBER-1.png'),
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => ph(alber(`photo-ALBER-${n}.png`))),
  },
  {
    slug: 'red-thread',
    cover: red('photo-red-1.png'),
    gallery: [2, 3, 4, 5, 6, 7, 8, 9].map((n) => ph(red(`photo-red-${n}.png`))),
    lightCover: true,
  },
  {
    slug: 'beyond',
    cover: sur('photo-sur-1.png'),
    gallery: [2, 3, 4].map((n) => ph(sur(`photo-sur-${n}.png`))),
  },
]

export const individualVideosMedia = [
  { slug: 'miss38-motion', src: aiVideo('video-01-miss38.mp4'), poster: aiVideo('video-01-miss38.jpg') },
  { slug: 'campbell', src: aiVideo('video-02-campbell.mp4'), poster: aiVideo('video-02-campbell.jpg') },
  { slug: 'beauty-manicure', src: aiVideo('video-03-beauty-manicure.mp4'), poster: aiVideo('video-03-beauty-manicure.jpg') },
  { slug: 'balenciaga', src: aiVideo('video-04-balenciaga.mp4'), poster: aiVideo('video-04-balenciaga.jpg') },
  { slug: 'gothic-cream', src: aiVideo('video-05-gothic-cream.mp4'), poster: aiVideo('video-05-gothic-cream.jpg') },
  {
    slug: 'ethnic-futurism',
    src: aiVideo('video-06-ethnic-futurism-style.mp4'),
    poster: aiVideo('video-06-ethnic-futurism-style.jpg'),
  },
  { slug: 'silent-caravan', src: aiVideo('video-07-silent-caravan.mp4'), poster: aiVideo('video-07-silent-caravan.jpg') },
  { slug: 'cinematic-creative', src: aiVideo('video-08-cinematic.mp4'), poster: aiVideo('video-08-cinematic.jpg') },
  { slug: 'alber-video', src: aiVideo('video-09-alber.mp4'), poster: aiVideo('video-09-alber.jpg') },
]

export const videoCollectionsMedia = [
  {
    slug: 'you-in-the-lead',
    clips: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ src: col1(`video-role-${n}.mp4`), poster: col1(`video-role-${n}.jpg`) })),
  },
  {
    slug: 'inside-the-movie',
    clips: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ src: col2(`video-movie-${n}.mp4`), poster: col2(`video-movie-${n}.jpg`) })),
  },
  {
    slug: 'stories-to-follow',
    clips: [1, 2, 3, 4, 5].map((n) => ({ src: col3(`video-story-${n}.mp4`), poster: col3(`video-story-${n}.jpg`) })),
  },
]

export const realWorks = [
  real('real-work.JPG'),
  real('real-work-1.jpeg'),
  real('real-work-2.jpeg'),
  real('real-work-3.jpeg'),
  real('real-work-4.jpeg'),
  real('real-work-5.jpeg'),
  real('real-work-6.jpeg'),
  real('real-work-7.jpeg'),
  real('real-work-8.jpeg'),
  real('real-work-9.jpeg'),
  real('real-work-10.JPG'),
  real('real-work-11.jpeg'),
  real('real-work-12.webp'),
  real('real-work-13.JPG'),
  real('real-work-14.webp'),
  real('real-work-15.JPG'),
  real('real-work-16.jpeg'),
  real('real-work-17.jpeg'),
]

export const backstageVideo = {
  src: real('vid-backstage.mp4'),
  poster: real('vid-backstage.jpg'),
}

// slug keys match translations.js services.items
export const servicesMedia = [
  { slug: 'ai-photo-person', n: '01' },
  { slug: 'ai-photo-product', n: '02' },
  { slug: 'ai-video', n: '03' },
  { slug: 'ai-creatives', n: '04' },
  { slug: 'visual-direction', n: '05' },
  { slug: 'ai-campaign', n: '06' },
  { slug: 'real-shoot-ai', n: '07' },
]

export const contactLinks = {
  mailto: 'mailto:isaeva.bee@yandex.ru',
  telegram: 'https://t.me/uniquemaya',
  instagram: 'https://instagram.com/unique.maya',
}
