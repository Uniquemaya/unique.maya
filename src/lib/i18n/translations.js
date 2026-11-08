// RU/EN copy dictionaries. Media paths live in lib/assets.js — this file is
// text only. Entries keyed by `slug` are merged onto the matching media
// record in lib/i18n/content.js, so the keys below must match the slugs in
// assets.js exactly.
//
// A few short labels (Portfolio, AI Films, Collections, Backstage, Scroll)
// are deliberately left as literal English strings directly in the
// components — they're stylised editorial labels the design already shows
// in both languages, not sentences that need translating.

export const ru = {
  meta: {
    title: 'Maya Isaeva — Visual Director & AI Creator',
    description:
      'Maya Isaeva — Visual Director & AI Creator. Кинематографичные AI-вселенные, рекламные концепции и визуальные истории на пересечении fashion, мифологии и технологий.',
  },

  nav: {
    brand: 'MAYA ISAEVA',
    works: 'Works',
    story: 'Story',
    contact: 'Contact',
    startProject: 'Start a project',
    mainNavAria: 'Основная навигация',
    openMenuAria: 'Открыть меню',
    closeMenuAria: 'Закрыть меню',
    langSwitchAria: (lang) => `Переключить язык сайта на ${lang === 'ru' ? 'русский' : 'английский'}`,
  },

  hero: {
    headlinePlain: 'Вашу идею можно представить.',
    headlineEm: 'А можно создать вокруг неё целый мир.',
    subheadline:
      'Рекламные концепции, фотосессии и видеоролики для брендов и людей. Реальные съёмки и AI — от первой идеи до готовых материалов.',
    ctaPrimary: 'Смотреть проекты',
    ctaPrimaryAria: 'Смотреть проекты — перейти к портфолио',
    ctaSecondary: 'Обсудить проект',
    ctaSecondaryAria: 'Обсудить проект — перейти к контактам',
  },

  portfolio: {
    title: 'Избранные миры',
    subtitle:
      'Подборка AI-работ, где изображение не автоматизировано, а срежиссировано — каждый кадр создан как кинематографичный стоп-кадр.',
    openAria: (title) => `Открыть проект: ${title}`,
    closeAria: 'Закрыть проект',
    coverAria: (title) => `Открыть обложку проекта ${title}`,
    photoAria: (title, i) => `Открыть фото ${i} из проекта ${title}`,
    videoAria: (title) => `${title} — видео`,
    projects: {
      fragile: {
        title: 'Хрупкое совершенство',
        caption: 'Авторская история о красоте, ставшей товаром',
        description:
          'Безупречные образы упакованы в прозрачные боксы, промаркированы и готовы к отправке. Красота становится товаром, а стремление к совершенству — условием его ценности. За стеклом остаётся человек, которого невозможно описать штрихкодом. Пометка «Хрупкое» приобретает другой смысл.',
      },
      urban: {
        title: 'Urban Character — характер в деталях',
        caption: 'Реальная коллекция в новой визуальной истории',
        description:
          'Одежда из существующей коллекции перенесена на AI-моделей и помещена в городские локации. Металл лифта, каменные фасады и лестницы становятся фоном для fashion-истории с настроением гранжа. В центре внимания — силуэты, фактуры и характер вещей, раскрытый через стилизацию и позы.',
      },
      'miss-38': {
        title: 'Miss 38 — стиль в кадре',
        caption: 'AI-фотосессия и стритстайл-видео с одеждой бренда',
        description:
          'Вещи Miss 38 стали основой серии образов с разными героинями. Минималистичный фон, выразительные ракурсы и внимание к деталям подчёркивают крой и стилизацию. Фотосерия получила продолжение в стритстайл-видео, где одежда раскрывается через движение и городскую атмосферу.',
      },
      alber: {
        title: 'ALBER — искусство прикосновения',
        caption: 'Визуальная история для масла для тела',
        description:
          'История о чувственности, женственности и прикосновении. Масло ALBER становится частью близких, тактильных сцен: свет подчёркивает кожу, текучесть масла и детали упаковки. Образ змеи связывает кадры, воплощая пластичность и женскую энергию.',
      },
      'red-thread': {
        title: 'Красная нить',
        caption: 'Авторская история, объединённая одним цветом',
        description:
          'Красная ткань связывает героинь, пейзажи и архитектуру. Она становится шлейфом, мостом между скалами, движением на ветру — ведёт взгляд из кадра в кадр. Один цвет объединяет разные сцены в целый визуальный мир, рассказывая историю через форму, контраст и ощущение связи.',
      },
      beyond: {
        title: 'За гранью привычного',
        caption: 'Мода, скульптура и сюрреализм',
        description:
          'Дизайнерское платье становится отправной точкой для воображаемой мастерской, где фигуры оживают, а героиня сама превращается в произведение искусства. Знакомые формы складываются в непривычные образы, вызывая одновременно восхищение и тревогу. Где проходит граница между странным и прекрасным — и кто её определяет?',
      },
    },
  },

  individualVideos: {
    title: 'AI-видео',
    subtitle: 'Предметные ролики, fashion-видео и авторские истории. Нажмите на ролик, чтобы посмотреть его со звуком.',
    openAria: (title) => `${title} — открыть плеер со звуком`,
    items: {
      'miss38-motion': {
        title: 'Miss 38 — история в движении',
        category: 'Стритстайл · AI-видео',
        description: 'Городская fashion-история с одеждой Miss 38. Движение, ракурсы и стилизация раскрывают характер образов.',
      },
      campbell: {
        title: 'Jeffrey Campbell — акцент на деталях',
        category: 'Предметное AI-видео · Обувь',
        description:
          'Визуальный этюд с туфлями Jeffrey Campbell с перьями. В центре внимания — форма обуви, фактура и выразительная отделка.',
      },
      'beauty-manicure': {
        title: 'Красота в деталях',
        category: 'AI-видео для салона красоты · Маникюр',
        description: 'Маникюр как часть индивидуального стиля. Крупные планы рук, форма ногтей и детали покрытия раскрывают эстетику услуги.',
      },
      balenciaga: {
        title: 'Balenciaga — fashion-концепция',
        category: 'AI-видео · Fashion',
        description: 'Визуальная интерпретация эстетики Balenciaga в формате fashion-видео.',
      },
      'gothic-cream': {
        title: 'Крем — готическая история',
        category: 'AI-видео · Beauty',
        description:
          'Визуальная история с кремом в готической эстетике. Продукт становится частью художественного мира, объединённого настроением и стилем.',
      },
      'ethnic-futurism': {
        title: 'Этник-футуризм',
        category: 'Авторское AI-видео',
        description:
          'История на пересечении культурного наследия и воображаемого будущего. Традиционные мотивы получают новое прочтение через образы, пространство и движение.',
      },
      'silent-caravan': {
        title: 'Silent Caravan',
        category: 'Авторская кинематографичная история',
        description: 'История, рассказанная через образы, атмосферу и темп кадра.',
      },
      'cinematic-creative': {
        title: 'Cinematic Creative',
        category: 'Авторская визуальная история',
        description:
          'Кинематографичное размышление о хаосе жизни — через смену образов, движение и ритм, в которых сталкиваются разные состояния и эмоции.',
      },
      'alber-video': {
        title: 'ALBER — визуальная история',
        category: 'AI-видео · Beauty',
        description: 'Видеоработа с маслом для тела ALBER.',
      },
    },
  },

  videoCollections: {
    title: 'Видеосерии',
    subtitle: 'Персональные ролики, киносюжеты и истории с продолжением. Откройте подборку, чтобы посмотреть все видео.',
    videoLabel: 'Видео',
    countLabel: (n) => `${n} видео`,
    openAria: (title) => `Открыть подборку: ${title}`,
    closeAria: 'Закрыть подборку',
    clipAria: (title, i) => `${title} — ролик ${i}, открыть плеер со звуком`,
    collections: {
      'you-in-the-lead': {
        title: 'Вы в главной роли',
        category: 'Персональные AI-ролики',
        description:
          'Трендовые сюжеты и фантазийные образы, адаптированные под конкретного человека. Встреча с пантерой или львом, день рождения в атмосфере «Сумерек» или эффектное появление на автомобиле — небольшие истории, в которых героиня становится частью собственного кино.',
      },
      'inside-the-movie': {
        title: 'Вы внутри кино',
        category: 'Интеграция человека в киносюжеты',
        description:
          'Оказаться внутри любимого фильма, примерить роль героини или встретиться с персонажем, который раньше существовал только на экране. Авторская серия с моим участием показывает, как можно перенести внешность человека в другую историю, сохранив его узнаваемость.',
      },
      'stories-to-follow': {
        title: 'Истории с продолжением',
        category: 'Сюжетные AI-ролики и мини-сериалы',
        description:
          'Персонажи, атмосфера и события, за которыми хочется следить. Небольшие киноистории, в которые можно органично вписать продукт, бренд или человека — сделать их частью сюжета, раскрыть характер и вызвать эмоциональный отклик.',
      },
    },
  },

  story: {
    eyebrow: 'История',
    heading: 'Мода. Технологии. Единый взгляд.',
    paragraphs: [
      'Меня зовут Майя. Мой путь в креатив начался не с искусственного интеллекта — за годы работы фэшн-стилистом я создала более 2000 образов, стилизовала свыше 300 съёмок и помогла 240 людям найти свой уникальный стиль. Организовала стилистические показы для 12 брендов и выпустила собственную коллекцию из 50 авторских предметов.',
      'Но со временем мне стало тесно в рамках реальности. Меня всегда интересовало не просто то, как выглядит человек, а какую историю он рассказывает своим образом — миры, символы и визуальные метафоры, которые невозможно снять привычной камерой.',
      'Так я пришла к искусственному интеллекту. AI стал для меня не инструментом, а продолжением творческого языка: опыт в моде и режиссуре образов позволил взглянуть на нейросети не как на технологию, а как на способ создавать визуальные вселенные.',
      'Опыт в моде и визуальном искусстве вместе с AI — именно это сочетание сформировало мой авторский стиль.',
    ],
    stats: [
      { value: '2000+', label: 'образов создано' },
      { value: '300+', label: 'съёмок стилизовано' },
      { value: '240', label: 'человек нашли свой стиль' },
      { value: '12', label: 'брендов — стилистические показы' },
    ],
    timeline: [
      { period: '2019–2022', title: 'Fashion & Styling', text: 'Работа со стилем, коммерческими съёмками, визуальными концепциями и брендингом.' },
      {
        period: '2022–2024',
        title: 'Creative Direction',
        text: 'Изучение психологии визуального восприятия, брендинга и построения сильной визуальной идентичности.',
      },
      { period: '2025', title: 'Первые AI-проекты', text: 'Погружение в генеративные технологии и создание первых коммерческих AI-визуалов.' },
      {
        period: 'Сегодня',
        title: 'AI Visual Director',
        text: 'Рекламные кампании, кинематографичные AI-видео, авторские миры и визуальные концепции для брендов.',
      },
    ],
  },

  beliefs: {
    eyebrow: 'Философия',
    title: 'Во что я верю',
    paragraphs: [
      [
        'Я не воспринимаю AI как кнопку «сделать красиво».',
        'Для меня это новый творческий инструмент, который расширяет возможности режиссуры — так же, как камера когда-то расширила возможности художника.',
      ],
      [
        'Хороший AI-визуал начинается не с промпта.',
        'Он начинается с идеи. Именно поэтому я уделяю столько внимания концепции, композиции, эмоции, свету и истории — задолго до того, как открываю инструмент генерации.',
      ],
      'Я хочу создавать работы, которые остаются в памяти не потому, что их сделал AI, а потому что они вызывают чувство.',
    ],
  },

  services: {
    eyebrow: 'Услуги',
    title: 'Что я создаю',
    subtitle: 'От отдельного образа до целой визуальной истории. Подбираю формат под вашу идею, характер бренда и задачу проекта.',
    includesLabel: 'Что входит',
    footerNote: 'Состав и объём работы определяем под ваш проект.',
    cta: 'Обсудить проект',
    ctaAria: 'Обсудить проект — перейти к контактам',
    items: {
      'ai-photo-person': {
        title: 'AI-фотосессия для человека',
        tagline: 'Вы — в новых образах, пространствах и историях. Для личного блога, профессионального позиционирования или особенного повода.',
        items: [
          'разработка идеи и подбор референсов',
          'подбор образов и локаций',
          'создание изображений с сохранением узнаваемости',
          'отбор и финальная обработка кадров',
        ],
      },
      'ai-photo-product': {
        title: 'AI-фотосессия для продукта',
        tagline: 'Визуальная история вокруг вашего продукта: от лаконичной предметной подачи до необычных сцен, раскрывающих его характер.',
        items: [
          'концепция и визуальные референсы',
          'подбор окружения, света и композиции',
          'создание кадров с вниманием к форме, упаковке и деталям продукта',
          'финальная обработка и подготовка под согласованные форматы',
        ],
      },
      'ai-video': {
        title: 'AI-видео',
        tagline: 'Ролики для брендов и людей: предметные видео, персональные перевоплощения, интеграция в киносцены и небольшие сюжетные истории.',
        items: ['идея и сценарий', 'подготовка визуальных материалов', 'генерация и анимация', 'монтаж, работа со звуком и финальная обработка'],
      },
      'ai-creatives': {
        title: 'AI-креативы',
        tagline: 'Выразительные визуальные идеи для запуска продукта, рекламной коммуникации или контента в социальных сетях.',
        items: [
          'разбор задачи и позиционирования',
          'разработка творческой концепции',
          'поиск визуального приёма',
          'воплощение идеи в изображениях или видео в согласованном объёме',
        ],
      },
      'visual-direction': {
        title: 'Visual Direction',
        tagline: 'Единое визуальное направление для бренда, личного проекта или съёмки. От первых референсов до художественного руководства реализацией.',
        items: [
          'определение визуального характера проекта',
          'мудборд, палитра и стилистические решения',
          'подбор образов и принципов подачи',
          'художественное сопровождение и контроль визуальной целостности',
        ],
      },
      'ai-campaign': {
        title: 'AI-кампания',
        tagline: 'Серия фотографий и видеороликов, объединённых общей идеей, героями и узнаваемым стилем. Для запуска, коллекции или истории бренда.',
        items: [
          'общая концепция кампании',
          'сценарии и план визуальных материалов',
          'создание согласованной серии фото и видео',
          'монтаж, обработка и адаптация под выбранные площадки',
        ],
      },
      'real-shoot-ai': {
        title: 'Реальная съёмка + AI',
        tagline: 'Живая съёмка, дополненная возможностями AI. Реальные герои и продукты становятся частью новых пространств и придуманных историй.',
        items: [
          'концепция и подготовка съёмки',
          'стилизация и подбор образов',
          'съёмка на телефон или организация работы с фотографом и видеографом',
          'добавление AI-элементов',
          'финальная обработка и монтаж',
        ],
      },
    },
  },

  process: {
    eyebrow: 'Процесс',
    title: 'Рабочий процесс',
    steps: [
      { n: '01', title: 'Открытие', text: 'Понимание бренда, аудитории и истории, которую стоит рассказать.' },
      { n: '02', title: 'Креативная концепция', text: 'Единая идея, проверенная на каждой точке контакта.' },
      { n: '03', title: 'Визуальная разработка', text: 'Настроение, палитра, текстура и построение мира в движении.' },
      { n: '04', title: 'Продакшн', text: 'Генерация, режиссура и доработка, кадр за кадром.' },
      { n: '05', title: 'Сдача проекта', text: 'Готовый мир, адаптированный под каждую платформу.' },
    ],
  },

  beforeAI: {
    eyebrow: 'Фундамент',
    title: 'До AI',
    subtitle: 'Пять лет реальных съёмок, стилизации и работы с людьми — фундамент, на котором строится всё остальное.',
    photoAria: (i) => `Открыть фото со съёмки ${i}`,
    backstageLabel: 'Backstage',
    backstageAria: 'Закулисное видео со съёмок — открыть плеер со звуком',
  },

  contact: {
    eyebrow: 'Контакты',
    headingLine1: 'Давайте создадим',
    headingLine2Plain: 'что-то ',
    headingLine2Em: 'незабываемое.',
    text: 'Беру ограниченное число проектов в сезон. Расскажите, какой мир вы хотите построить — и я отвечу лично.',
    mailAria: 'Написать письмо на почту',
    telegramAria: 'Открыть Telegram',
    instagramAria: 'Открыть профиль в Instagram',
    copyright: (year) => `© ${year} Maya Isaeva`,
  },

  common: {
    closeAria: 'Закрыть',
    viewerAria: 'Просмотр материала',
    openVideoAria: 'Открыть видео со звуком',
  },
}

export const en = {
  meta: {
    title: 'Maya Isaeva — Visual Director & AI Creator',
    description:
      'Maya Isaeva — Visual Director & AI Creator. Cinematic AI universes, advertising concepts and visual stories at the intersection of fashion, mythology and technology.',
  },

  nav: {
    brand: 'MAYA ISAEVA',
    works: 'Works',
    story: 'Story',
    contact: 'Contact',
    startProject: 'Start a project',
    mainNavAria: 'Main navigation',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
    langSwitchAria: (lang) => `Switch site language to ${lang === 'ru' ? 'Russian' : 'English'}`,
  },

  hero: {
    headlinePlain: 'Your idea can be imagined.',
    headlineEm: 'Or a whole world can be built around it.',
    subheadline:
      'Advertising concepts, photoshoots and videos for brands and people. Real shoots and AI — from the first idea to finished materials.',
    ctaPrimary: 'View projects',
    ctaPrimaryAria: 'View projects — scroll to the portfolio',
    ctaSecondary: 'Discuss a project',
    ctaSecondaryAria: 'Discuss a project — scroll to contact',
  },

  portfolio: {
    title: 'Selected Worlds',
    subtitle:
      "A curated selection of AI work where the image isn't automated but directed — every frame crafted like a cinematic still.",
    openAria: (title) => `Open project: ${title}`,
    closeAria: 'Close project',
    coverAria: (title) => `Open the cover of ${title}`,
    photoAria: (title, i) => `Open photo ${i} from ${title}`,
    videoAria: (title) => `${title} — video`,
    projects: {
      fragile: {
        title: 'Fragile Perfection',
        caption: 'An original story about beauty turned into a commodity',
        description:
          'Flawless images are packed into transparent boxes, labeled and ready for shipping. Beauty becomes a commodity, and the pursuit of perfection becomes the condition of its value. Behind the glass remains a human being who cannot be described by a barcode. The “Fragile” label takes on a different meaning.',
      },
      urban: {
        title: 'Urban Character — Character in the Details',
        caption: 'A real collection in a new visual story',
        description:
          "Clothing from an existing collection is transferred onto AI models and placed in urban locations. Elevator metal, stone façades and staircases become the backdrop for a fashion story with a grunge mood. The focus is on silhouettes, textures and the character of the garments, revealed through styling and poses.",
      },
      'miss-38': {
        title: 'Miss 38 — Style in Frame',
        caption: "AI photoshoot and street-style video featuring the brand's clothing",
        description:
          'Miss 38 pieces became the basis for a series of looks with different heroines. A minimalist backdrop, expressive angles and attention to detail emphasize the cut and the styling. The photo series continued in a street-style video, where the clothing is revealed through movement and urban atmosphere.',
      },
      alber: {
        title: 'ALBER — The Art of Touch',
        caption: 'A visual story for body oil',
        description:
          'A story of sensuality, femininity and touch. ALBER oil becomes part of intimate, tactile scenes: light highlights the skin, the fluidity of the oil and the details of the packaging. The image of the snake ties the frames together, embodying plasticity and feminine energy.',
      },
      'red-thread': {
        title: 'The Red Thread',
        caption: 'An original story united by a single color',
        description:
          'Red fabric connects heroines, landscapes and architecture. It becomes a train, a bridge between cliffs, a movement in the wind — leading the eye from frame to frame. One color unites different scenes into a single visual world, telling a story through form, contrast and a sense of connection.',
      },
      beyond: {
        title: 'Beyond the Familiar',
        caption: 'Fashion, sculpture and surrealism',
        description:
          'A designer dress becomes the starting point for an imaginary workshop where figures come alive and the heroine herself turns into a work of art. Familiar forms assemble into unfamiliar images, evoking admiration and unease at once. Where is the line between the strange and the beautiful — and who draws it?',
      },
    },
  },

  individualVideos: {
    title: 'AI Video',
    subtitle: 'Product videos, fashion films and original stories. Click a video to watch it with sound.',
    openAria: (title) => `${title} — open player with sound`,
    items: {
      'miss38-motion': {
        title: 'Miss 38 — A Story in Motion',
        category: 'Street style · AI video',
        description: 'An urban fashion story featuring Miss 38 clothing. Movement, angles and styling reveal the character of each look.',
      },
      campbell: {
        title: 'Jeffrey Campbell — Focus on Detail',
        category: 'Product AI video · Footwear',
        description: 'A visual study of Jeffrey Campbell feathered shoes. The focus is on the shape of the footwear, texture and expressive finishing.',
      },
      'beauty-manicure': {
        title: 'Beauty in Detail',
        category: 'AI video for a beauty salon · Manicure',
        description: 'Manicure as part of personal style. Close-ups of hands, nail shape and coating details reveal the aesthetics of the service.',
      },
      balenciaga: {
        title: 'Balenciaga — Fashion Concept',
        category: 'AI video · Fashion',
        description: "A visual interpretation of Balenciaga's aesthetics in a fashion video format.",
      },
      'gothic-cream': {
        title: 'Cream — A Gothic Story',
        category: 'AI video · Beauty',
        description: 'A visual story with a cream in a gothic aesthetic. The product becomes part of an artistic world united by mood and style.',
      },
      'ethnic-futurism': {
        title: 'Ethno-Futurism',
        category: 'Original AI video',
        description: 'A story at the intersection of cultural heritage and an imagined future. Traditional motifs gain a new reading through imagery, space and movement.',
      },
      'silent-caravan': {
        title: 'Silent Caravan',
        category: 'Original cinematic story',
        description: 'A story told through imagery, atmosphere and the pace of the frame.',
      },
      'cinematic-creative': {
        title: 'Cinematic Creative',
        category: 'Original visual story',
        description:
          'A cinematic reflection on the chaos of life — through shifting images, movement and rhythm in which different states and emotions collide.',
      },
      'alber-video': {
        title: 'ALBER — A Visual Story',
        category: 'AI video · Beauty',
        description: 'A video work with ALBER body oil.',
      },
    },
  },

  videoCollections: {
    title: 'Video Series',
    subtitle: 'Personalized videos, cinematic plots and stories to be continued. Open a series to watch all the videos.',
    videoLabel: 'Video',
    countLabel: (n) => `${n} ${n === 1 ? 'video' : 'videos'}`,
    openAria: (title) => `Open series: ${title}`,
    closeAria: 'Close series',
    clipAria: (title, i) => `${title} — video ${i}, open player with sound`,
    collections: {
      'you-in-the-lead': {
        title: 'You in the Leading Role',
        category: 'Personalized AI videos',
        description:
          'Trending scenarios and fantasy images adapted to a specific person. A meeting with a panther or a lion, a birthday in the atmosphere of “Twilight”, or a striking arrival in a car — small stories in which the heroine becomes part of her own movie.',
      },
      'inside-the-movie': {
        title: 'You Inside the Movie',
        category: 'Placing a person into film plots',
        description:
          "Step inside a favorite film, try on a heroine's role or meet a character who previously existed only on screen. An original series featuring me shows how a person's appearance can be carried into another story while remaining recognizable.",
      },
      'stories-to-follow': {
        title: 'Stories to Be Continued',
        category: 'Narrative AI videos and mini-series',
        description:
          'Characters, atmosphere and events worth following. Small cinematic stories into which a product, a brand or a person can be organically woven — made part of the plot, their character revealed, an emotional response evoked.',
      },
    },
  },

  story: {
    eyebrow: 'Story',
    heading: 'Fashion. Technology. One Vision.',
    paragraphs: [
      "My name is Maya. My path into creative work didn't start with artificial intelligence — over years of working as a fashion stylist, I created more than 2000 looks, styled over 300 shoots and helped 240 people find their own unique style. I organized styling shows for 12 brands and released my own collection of 50 original pieces.",
      "But over time, reality began to feel too confining. I was always interested not simply in how a person looks, but in the story they tell through their image — worlds, symbols and visual metaphors that cannot be captured with an ordinary camera.",
      'That is how I came to artificial intelligence. AI became for me not a tool but an extension of my creative language: my experience in fashion and in directing images let me see neural networks not as technology, but as a way to create visual universes.',
      'Experience in fashion and visual art, together with AI — it is this combination that shaped my signature style.',
    ],
    stats: [
      { value: '2000+', label: 'images created' },
      { value: '300+', label: 'shoots styled' },
      { value: '240', label: 'people found their style' },
      { value: '12', label: 'brands — styling shows' },
    ],
    timeline: [
      { period: '2019–2022', title: 'Fashion & Styling', text: 'Work in styling, commercial shoots, visual concepts and branding.' },
      {
        period: '2022–2024',
        title: 'Creative Direction',
        text: 'Studying the psychology of visual perception, branding and building a strong visual identity.',
      },
      { period: '2025', title: 'First AI Projects', text: 'Immersion in generative technology and creating the first commercial AI visuals.' },
      {
        period: 'Today',
        title: 'AI Visual Director',
        text: 'Advertising campaigns, cinematic AI videos, original worlds and visual concepts for brands.',
      },
    ],
  },

  beliefs: {
    eyebrow: 'Philosophy',
    title: 'What I Believe',
    paragraphs: [
      [
        'I don’t see AI as a "make it beautiful" button.',
        'For me, it’s a new creative instrument that expands the possibilities of direction — the way the camera once expanded the possibilities of the artist.',
      ],
      [
        "A good AI visual doesn't start with a prompt.",
        "It starts with an idea. That's why I pay so much attention to concept, composition, emotion, light and story — long before I ever open a generation tool.",
      ],
      "I want to create work that stays with people — not because AI made it, but because it makes them feel something.",
    ],
  },

  services: {
    eyebrow: 'Services',
    title: 'What I Create',
    subtitle: "From a single look to an entire visual story. I choose the format to fit your idea, your brand's character and the project's goal.",
    includesLabel: "What's included",
    footerNote: 'The scope and composition of work are defined for your project.',
    cta: 'Discuss a project',
    ctaAria: 'Discuss a project — scroll to contact',
    items: {
      'ai-photo-person': {
        title: 'AI photoshoot for a person',
        tagline: 'You — in new looks, spaces and stories. For a personal blog, professional positioning or a special occasion.',
        items: [
          'idea development and reference selection',
          'selection of looks and locations',
          'creating images that keep you recognizable',
          'selection and final retouching of frames',
        ],
      },
      'ai-photo-product': {
        title: 'AI photoshoot for a product',
        tagline: "A visual story around your product: from a clean product presentation to unusual scenes that reveal its character.",
        items: [
          'concept and visual references',
          'choice of environment, light and composition',
          "creating frames with attention to the product's shape, packaging and details",
          'final retouching and preparation for agreed formats',
        ],
      },
      'ai-video': {
        title: 'AI video',
        tagline: 'Videos for brands and people: product videos, personal transformations, integration into film scenes and small narrative stories.',
        items: ['idea and script', 'preparation of visual materials', 'generation and animation', 'editing, sound work and final finishing'],
      },
      'ai-creatives': {
        title: 'AI creatives',
        tagline: 'Expressive visual ideas for a product launch, advertising communication or social media content.',
        items: [
          'brief and positioning analysis',
          'developing the creative concept',
          'finding the visual device',
          'bringing the idea to life in images or video within the agreed scope',
        ],
      },
      'visual-direction': {
        title: 'Visual Direction',
        tagline: 'A unified visual direction for a brand, a personal project or a shoot. From the first references to art direction of the execution.',
        items: [
          "defining the project's visual character",
          'moodboard, palette and style decisions',
          'selection of looks and presentation principles',
          'art direction support and control of visual consistency',
        ],
      },
      'ai-campaign': {
        title: 'AI campaign',
        tagline: 'A series of photos and videos united by a shared idea, characters and a recognizable style. For a launch, a collection or a brand story.',
        items: [
          'overall campaign concept',
          'scripts and a plan of visual materials',
          'creating a cohesive series of photos and videos',
          'editing, retouching and adaptation for the chosen platforms',
        ],
      },
      'real-shoot-ai': {
        title: 'Real shoot + AI',
        tagline: 'A live shoot enhanced by AI. Real people and products become part of new spaces and invented stories.',
        items: [
          'concept and shoot preparation',
          'styling and selection of looks',
          'phone shooting or working with a photographer and videographer',
          'adding AI elements',
          'final retouching and editing',
        ],
      },
    },
  },

  process: {
    eyebrow: 'Process',
    title: 'How I Work',
    steps: [
      { n: '01', title: 'Discovery', text: 'Understanding the brand, the audience and the story worth telling.' },
      { n: '02', title: 'Creative Concept', text: 'A single idea, tested across every touchpoint.' },
      { n: '03', title: 'Visual Development', text: 'Mood, palette, texture and world-building in motion.' },
      { n: '04', title: 'Production', text: 'Generation, direction and refinement, frame by frame.' },
      { n: '05', title: 'Delivery', text: 'A finished world, adapted for every platform.' },
    ],
  },

  beforeAI: {
    eyebrow: 'Foundation',
    title: 'Before AI',
    subtitle: 'Five years of real shoots, styling and working with people — the foundation everything else is built on.',
    photoAria: (i) => `Open photo from the shoot ${i}`,
    backstageLabel: 'Backstage',
    backstageAria: 'Backstage video from the shoots — open player with sound',
  },

  contact: {
    eyebrow: 'Contact',
    headingLine1: "Let's create",
    headingLine2Plain: 'something ',
    headingLine2Em: 'unforgettable.',
    text: "I take a limited number of projects each season. Tell me what world you want to build — and I'll reply personally.",
    mailAria: 'Write an email',
    telegramAria: 'Open Telegram',
    instagramAria: 'Open Instagram',
    copyright: (year) => `© ${year} Maya Isaeva`,
  },

  common: {
    closeAria: 'Close',
    viewerAria: 'Media viewer',
    openVideoAria: 'Open video with sound',
  },
}

export const dictionaries = { ru, en }
