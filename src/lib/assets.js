// Central asset registry.
//
// task2.md references files with idealized names (e.g. `mask-quenn-1.jpg`),
// but the real files shipped in `public/assets/**` use different extensions
// (.jpeg/.png instead of .jpg, .mov instead of .mp4) and one has stray
// spacing (`transfer - 13.png`). This module is the single place that maps
// the brief's logical names to what is actually on disk, so every section
// component can stay written against clean, task2-matching identifiers.
//
// Video note: source .mov files were transcoded to web-safe, audio-stripped
// .mp4 (h264/yuv420p, faststart) via scripts/transcode-videos.cjs, with a
// same-stem .jpg poster generated per clip — see task notes for why (muted
// autoplay across browsers needs mp4, not mov).

const photo = (name) => encodeURI(`/assets/ai photo/${name}`)
const video = (name) => encodeURI(`/assets/ai video/${name}`)
const real = (name) => encodeURI(`/assets/real works/${name}`)
const hero = (name) => encodeURI(`/assets/hero-main/${name}`)

export const heroMedia = {
  desktop: hero('hero-main.jpg'),
  mobile: hero('hero-main-mobile.jpg'),
}

export const portfolioWorks = [
  {
    slug: 'blade-veil',
    title: 'Blade & Veil',
    tag: 'AI Portrait Series',
    summary:
      'Триптих о героине на пути от воительницы к невесте смерти: бронзовые доспехи, архитектурная белизна и ритуальное венчание с оружием.',
    role: 'Креативная концепция, AI-генерация',
    tools: 'Midjourney, Runway',
    year: '2025',
    concept:
      'Трансформация героини через материю и оружие: бронзовый воинский образ из слоистых металлизированных тканей, лаконичный белый костюм-платье архитектурного кроя и невеста-воительница в белых драпировках с кинжалом в руке. Каждый образ — своя стадия одного ритуала, от земной брони до ритуальной чистоты.',
    process:
      'Каждый кадр выстраивался вокруг единого силуэта героини. Общая работа с драпировкой, слоями и контрастом фактур (металл, шёлк, тюль) держит серию как одну историю, а не разрозненные генерации.',
    result:
      'Кейс показывает работу с оружием и тканью как повествовательными элементами — кинжал и веерные складки становятся частью характера героини, а не просто деталью стиля.',
    cover: photo('diamond-veil-new-1.png'),
    gallery: [photo('diamond-veil-new-2.png'), photo('diamond-veil-new-3.png'), photo('diamond-veil-new-4.png')],
  },
  {
    slug: 'the-mask-queen',
    title: 'The Mask Queen',
    tag: 'AI Portrait',
    summary:
      'Одиночный, почти иконописный кадр — золотой ритуальный убор и жест молитвы, переосмысленные как высокая мода.',
    role: 'Концепция и AI-генерация',
    tools: 'Midjourney, Photoshop',
    year: '2025',
    concept:
      'Работа обращается к языку религиозной иконографии, но переводит его в материал и силуэт: бархат, жемчуг и позолота вместо канонической живописи.',
    process:
      'Особое внимание уделялось симметрии композиции и свету, идущему из-за головы героини — чтобы кадр держался на одном чётком, почти скульптурном жесте.',
    result:
      'Один из самых узнаваемых кадров портфолио — часто используется как визитная карточка стиля.',
    cover: photo('mask-quenn-1.png'),
    gallery: [
      photo('mask-quenn-2.png'),
      photo('mask-queen-3.png'),
      photo('mask-queen-4.png'),
      photo('mask-queen-5.jpeg'),
    ],
  },
  {
    slug: 'cathedral-shadows',
    title: 'Cathedral Shadows',
    tag: 'AI Fashion Editorial',
    summary:
      'Портретная серия в свете свечей — там, где готическая архитектура встречается с современной кутюрной эстетикой.',
    role: 'AI-режиссура, пост-обработка',
    tools: 'Midjourney, Photoshop',
    year: '2025',
    concept:
      'Идея строилась на контрасте — холодный блеск ткани и тёплое, почти церковное свечение свечей. Хотелось, чтобы кадр ощущался как остановленный момент внутри старинного пространства.',
    process:
      'Каждый образ прорабатывался через несколько генеративных проходов с акцентом на точность света и фактуру металлизированной ткани.',
    result:
      'Серия стала одной из ключевых в портфолио — использована как референс атмосферы для последующих fashion-проектов.',
    cover: photo('gothic-balletcore-style.png'),
    gallery: [
      photo('sacred-world.png'),
      photo('sacred-world-1.png'),
      photo('sacred-world-2.png'),
      photo('sacred-world-3.png'),
      photo('cathedral-shadows-2.jpeg'),
      photo('cathedral-shadows-3.jpeg'),
      photo('cathedral-shadows-4.jpeg'),
    ],
  },
  {
    slug: 'mirror-transfer',
    title: 'Mirror Transfer',
    tag: 'Fashion Interpretation',
    summary:
      'Эксперимент с переносом образа на новый силуэт: искажённое зеркальное повторение, чистый студийный кадр и закрытый вуалью портрет.',
    role: 'AI-стилизация, арт-дирекшн',
    tools: 'Midjourney, Photoshop',
    year: '2025',
    concept:
      'Цель — показать один и тот же гардероб через три разных визуальных языка: гипнотическое повторение, строгую студийную съёмку и почти тревожную закрытость.',
    process:
      'Базовый образ переносился между разными постановками и средами с сохранением кроя и текстуры ткани.',
    result:
      'Кейс показывает гибкость AI-стилизации при работе с одним и тем же гардеробом для разных настроений кампании.',
    cover: photo('transfer-1.png'),
    gallery: [
      photo('transfer-2.png'),
      photo('transfer-4.png'),
      photo('transfer-5.png'),
      photo('transfer-7.png'),
      photo('transfer-9.png'),
      photo('transfer-11.png'),
      photo('transfer - 13.png'),
    ],
  },
  {
    slug: 'metal-mythology',
    title: 'Metal Mythology',
    tag: 'AI Fashion Editorial',
    summary:
      'Исследование жидкого металла в костюме и церемониального золотого убора — материал как главный герой кадра.',
    role: 'AI-генерация, работа с материалом',
    tools: 'Midjourney, Photoshop',
    year: '2024',
    concept:
      'Проект отталкивался от идеи одежды как доспеха — вышивка и металл создают ощущение силы и церемониальности одновременно.',
    process:
      'Ключевая сложность — сохранить достоверность отражений металла и вышивки при сохранении мягкости черт модели.',
    result:
      'Серия легла в основу визуального языка для последующих проектов на тему «мода как ритуал».',
    cover: photo('mystery-portrait.jpeg'),
    gallery: [
      photo('metal-mythology-2.png'),
      photo('metal-mythology-3.png'),
      photo('metal-mythology-4.png'),
    ],
  },
  {
    slug: 'silent-caravan',
    title: 'Silent Caravan',
    tag: 'AI World-Building',
    summary:
      'Процессия фигур в зеркальных шлемах посреди пустыни — на стыке научной фантастики и церемониального костюма.',
    role: 'Концепция, AI-генерация',
    tools: 'Midjourney, Runway',
    year: '2024',
    concept:
      'Мир строился вокруг идеи безмолвного ритуального шествия — фигуры без лиц, но с характером, читаемым через силуэт и материал.',
    process:
      'Каждая сцена — отдельная генеративная композиция, объединённая общей палитрой пустыни и одинаковой геометрией шлемов.',
    result:
      'Проект стал основой авторской линии world-building кадров, не привязанных к конкретному бренду.',
    cover: photo('ethnic&futurism style 1.jpeg'),
    gallery: [
      photo('ethnic&futurism style 3.png'),
      photo('ethnic&futurism style 4.jpeg'),
      photo('ethnic&futurism style 5.jpeg'),
      photo('ethnic&futurism style 6.png'),
      photo('silent-caravan-2.jpeg'),
      photo('silent-caravan-3.png'),
      photo('silent-caravan-4.jpeg'),
      photo('silent-caravan-5.jpeg'),
    ],
  },
]

// Transcoded, audio-stripped, faststart mp4s (see scripts/transcode-videos.cjs).
// Files that already shipped as .mp4 are used as-is.
export const aiFilms = [
  { src: video('vid-balenciaga-opt.mp4'), poster: video('vid-balenciaga-opt.jpg'), caption: 'Campaign Balenciaga' },
  { src: video('vid-perfume.mp4'), poster: video('vid-perfume.jpg'), caption: 'Parfum' },
  { src: video('vid-cream1.mp4'), poster: null, caption: 'Крем' },
  { src: video('vid-cream2.mp4'), poster: video('vid-cream2.jpg'), caption: 'Крем' },
  { src: video('vid-accesorries-opt.mp4'), poster: video('vid-accesorries-opt.jpg'), caption: 'Аксессуары' },
  { src: video('vid-accesorries1-opt.mp4'), poster: video('vid-accesorries1-opt.jpg'), caption: 'Аксессуары' },
  { src: video('vid-accessories-2.mp4'), poster: video('vid-accessories-2.jpg'), caption: 'Аксессуары' },
  { src: video('vid-brass.mp4'), poster: video('vid-brass.jpg'), caption: 'Латунные изделия' },
  {
    src: video('vid-ethnic-futurism-style.mp4'),
    poster: video('vid-ethnic-futurism-style.jpg'),
    caption: 'Ethnic & Futurism',
  },
  { src: video('vid-cinematic.mp4'), poster: video('vid-cinematic.jpg'), caption: 'Cinematic Fashion' },
  { src: video('vid-cinematic1.mp4'), poster: video('vid-cinematic1.jpg'), caption: 'Cinematic Fashion' },
  { src: video('vid-cinamatic3.mp4'), poster: video('vid-cinamatic3.jpg'), caption: 'Cinematic Fashion' },
  { src: video('vid-extra2.mp4'), poster: video('vid-extra2.jpg'), caption: 'Cinematic Fashion' },
]

export const realWorks = Array.from({ length: 12 }, (_, i) =>
  real(i === 0 ? 'real-work.jpeg' : `real-work-${i}.jpeg`),
)

export const backstageVideo = {
  src: real('vid-backstage.mp4'),
  poster: real('vid-backstage.jpg'),
}

export const decorativePhotos = {
  randomA: photo('random-ai.jpeg'),
  randomB: photo('random-ai-1.jpeg'),
}
