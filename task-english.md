# ЗАДАНИЕ: ПЕРЕКЛЮЧАТЕЛЬ RU / EN И ПОЛНАЯ АНГЛИЙСКАЯ ВЕРСИЯ САЙТА

Добавь на сайт переключатель языка RU / EN. При выборе EN весь сайт должен показываться на английском, при выборе RU, как сейчас, на русском. Дизайн, шрифты, цвета, анимации, звёздную змею, курсор-звезду, фото и видео НЕ меняй. Меняются только тексты и добавляется переключатель.

Ничего не удаляй. `git add`, `git commit` и `git push` не делай: отправлять на сайт буду сама.

---

## 0. СНАЧАЛА ПРОВЕРЬ

1. Есть ли уже в коде система переводов или переключатель RU/EN (i18n, словарь, контекст языка). Если есть, используй её и дополни. Если нет, создай простую: файл со словарями `ru` и `en` и контекст/хук выбранного языка. Не подключай тяжёлые библиотеки без необходимости.
2. Найди ВСЕ видимые тексты сайта: разделы, кнопки, подписи, названия и описания проектов и видео, меню, подсказки, aria-label, title страницы, meta description, alt-тексты. Всё это должно переводиться.
3. Перед правками кратко покажи мне найденную структуру и план.

---

## 1. ПЕРЕКЛЮЧАТЕЛЬ

- Компактная кнопка «RU / EN» в шапке сайта, рядом с пунктами меню. Активный язык выделен (ярче или подчёркнут), неактивный приглушён. Стиль в духе сайта (тонкий, минималистичный, тот же шрифт, что у меню).
- На телефоне переключатель тоже доступен (в шапке или в мобильном меню), зона нажатия не меньше 44px.
- Язык по умолчанию русский.
- Выбранный язык запоминай в localStorage (оборачивай чтение и запись в try/catch, сайт должен работать и без него).
- Поддержи ссылку `?lang=en`, чтобы можно было дать прямую ссылку на английскую версию (например, https://unique-maya.vercel.app/?lang=en). Не используй отдельные маршруты вроде `/en`, чтобы не требовалась настройка роутинга на Vercel.
- При смене языка обновляй `document.documentElement.lang`, `document.title` и meta description.
- Переключение не должно перезагружать страницу и сбрасывать позицию скролла, видео и звёздную змею.

---

## 2. ПРАВИЛА ПЕРЕВОДА

- Тон: уверенный, изящный, fashion/editorial; естественный английский, а не дословный перевод.
- Не переводи: Maya Isaeva, UNIQUE MAYA, названия брендов и проектов, где это имена (ALBER, Miss 38, Jeffrey Campbell, Balenciaga, Silent Caravan, Cinematic Creative, Urban Character), а также слова Mail, Telegram, Instagram, AI, Visual Direction.
- Названия разделов в меню (Works, Story, Contact, Start a project) уже английские, оставь их.
- Для тех текстов, перевод которых ниже НЕ приведён (первый абзац «Меня зовут Майя», опыт и достижения, таймлайн, «Во что я верю», «Этапы работы», «До AI» и любые другие), переведи сам в том же тоне, ничего не добавляя и не выдумывая (фактов, цифр, результатов, клиентов, годов). Числа и годы оставляй как есть.
- Проверь вёрстку: английские тексты иначе по длине. На ширине 375px и на компьютере ничего не должно вылезать, обрезаться или ломать сетку.

---

## 3. ГОТОВЫЕ ПЕРЕВОДЫ

### Первый экран
- Заголовок: «Your idea can be imagined. Or a whole world can be built around it.»
- Подзаголовок: «Advertising concepts, photoshoots and videos for brands and people. Real shoots and AI — from the first idea to finished materials.»
- Кнопки: «View projects», «Discuss a project»

### Названия разделов
- Избранные миры → «Selected Worlds»
- AI-видео → «AI Video» (маленькая надпись над ним AI FILMS остаётся)
- Видеосерии → «Video Series»
- История → «Story»
- Во что я верю → «What I Believe»
- Что я создаю → «What I Create»
- Этапы работы → «How I Work»
- До AI → «Before AI»
- Контакты (маленькая подпись над заголовком) → «CONTACT»

### Избранные миры
Если на сайте название шестого проекта отличается от приведённого, переведи то, что стоит в коде.

1. «ALBER — искусство прикосновения» → «ALBER — The Art of Touch»
   - «Визуальная история для масла для тела» → «A visual story for body oil»
   - Описание: «A story of sensuality, femininity and touch. ALBER oil becomes part of intimate, tactile scenes: light highlights the skin, the fluidity of the oil and the details of the packaging. The image of the snake ties the frames together, embodying plasticity and feminine energy.»

2. «Urban Character — характер в деталях» → «Urban Character — Character in the Details»
   - «Реальная коллекция в новой визуальной истории» → «A real collection in a new visual story»
   - Описание: «Clothing from an existing collection is transferred onto AI models and placed in urban locations. Elevator metal, stone façades and staircases become the backdrop for a fashion story with a grunge mood. The focus is on silhouettes, textures and the character of the garments, revealed through styling and poses.»

3. «Miss 38 — стиль в кадре» → «Miss 38 — Style in Frame»
   - «AI-фотосессия и стритстайл-видео с одеждой бренда» → «AI photoshoot and street-style video featuring the brand's clothing»
   - Описание: «Miss 38 pieces became the basis for a series of looks with different heroines. A minimalist backdrop, expressive angles and attention to detail emphasize the cut and the styling. The photo series continued in a street-style video, where the clothing is revealed through movement and urban atmosphere.»

4. «Хрупкое совершенство» → «Fragile Perfection»
   - «Авторская история о красоте, ставшей товаром» → «An original story about beauty turned into a commodity»
   - Описание: «Flawless images are packed into transparent boxes, labeled and ready for shipping. Beauty becomes a commodity, and the pursuit of perfection becomes the condition of its value. Behind the glass remains a human being who cannot be described by a barcode. The “Fragile” label takes on a different meaning.»

5. «Красная нить» → «The Red Thread»
   - «Авторская история, объединённая одним цветом» → «An original story united by a single color»
   - Описание: «Red fabric connects heroines, landscapes and architecture. It becomes a train, a bridge between cliffs, a movement in the wind — leading the eye from frame to frame. One color unites different scenes into a single visual world, telling a story through form, contrast and a sense of connection.»

6. «За гранью привычного» (или «За гранью приемлемого», если так на сайте) → «Beyond the Familiar» (соответственно «Beyond the Acceptable»)
   - «Мода, скульптура и сюрреализм» → «Fashion, sculpture and surrealism»
   - Описание: «A designer dress becomes the starting point for an imaginary workshop where figures come alive and the heroine herself turns into a work of art. Familiar forms assemble into unfamiliar images, evoking admiration and unease at once. Where is the line between the strange and the beautiful — and who draws it?»

### AI-видео
- Подпись под заголовком: «Product videos, fashion films and original stories. Click a video to watch it with sound.»

1. «Miss 38 — история в движении» → «Miss 38 — A Story in Motion»; «Стритстайл · AI-видео» → «Street style · AI video»; «An urban fashion story featuring Miss 38 clothing. Movement, angles and styling reveal the character of each look.»
2. «Jeffrey Campbell — акцент на деталях» → «Jeffrey Campbell — Focus on Detail»; «Предметное AI-видео · Обувь» → «Product AI video · Footwear»; «A visual study of Jeffrey Campbell feathered shoes. The focus is on the shape of the footwear, texture and expressive finishing.»
3. «Красота в деталях» → «Beauty in Detail»; «AI-видео для салона красоты · Маникюр» → «AI video for a beauty salon · Manicure»; «Manicure as part of personal style. Close-ups of hands, nail shape and coating details reveal the aesthetics of the service.»
4. «Balenciaga — fashion-концепция» → «Balenciaga — Fashion Concept»; «AI-видео · Fashion» → «AI video · Fashion»; «A visual interpretation of Balenciaga's aesthetics in a fashion video format.»
5. «Крем — готическая история» → «Cream — A Gothic Story»; «AI-видео · Beauty» → «AI video · Beauty»; «A visual story with a cream in a gothic aesthetic. The product becomes part of an artistic world united by mood and style.»
6. «Этник-футуризм» → «Ethno-Futurism»; «Авторское AI-видео» → «Original AI video»; «A story at the intersection of cultural heritage and an imagined future. Traditional motifs gain a new reading through imagery, space and movement.»
7. «Silent Caravan»; «Авторская кинематографичная история» → «Original cinematic story»; «A story told through imagery, atmosphere and the pace of the frame.»
8. «Cinematic Creative»; «Авторская визуальная история» → «Original visual story»; «A cinematic reflection on the chaos of life — through shifting images, movement and rhythm in which different states and emotions collide.»
9. «ALBER — визуальная история» → «ALBER — A Visual Story»; «AI-видео · Beauty» → «AI video · Beauty»; «A video work with ALBER body oil.»

### Видеосерии
- Заголовок: «Video Series»
- Подпись: «Personalized videos, cinematic plots and stories to be continued. Open a series to watch all the videos.»
- Надпись на карточках внутри серии «Видео» → «Video». Счётчик «8 видео», «9 видео», «5 видео» → «8 videos», «9 videos», «5 videos» (правильное число: 1 video, 2+ videos).

1. «Вы в главной роли» → «You in the Leading Role»; «Персональные AI-ролики» → «Personalized AI videos»; «Trending scenarios and fantasy images adapted to a specific person. A meeting with a panther or a lion, a birthday in the atmosphere of “Twilight”, or a striking arrival in a car — small stories in which the heroine becomes part of her own movie.»
2. «Вы внутри кино» → «You Inside the Movie»; «Интеграция человека в киносюжеты» → «Placing a person into film plots»; «Step inside a favorite film, try on a heroine's role or meet a character who previously existed only on screen. An original series featuring me shows how a person's appearance can be carried into another story while remaining recognizable.»
3. «Истории с продолжением» → «Stories to Be Continued»; «Сюжетные AI-ролики и мини-сериалы» → «Narrative AI videos and mini-series»; «Characters, atmosphere and events worth following. Small cinematic stories into which a product, a brand or a person can be organically woven — made part of the plot, their character revealed, an emotional response evoked.»

### История (три абзаца)
Если порядок или формулировки на сайте чуть отличаются, переведи текст, который стоит в коде.
1. «But over time, reality began to feel too confining. I was always interested not simply in how a person looks, but in the story they tell through their image — worlds, symbols and visual metaphors that cannot be captured with an ordinary camera.»
2. «That is how I came to artificial intelligence. AI became for me not a tool but an extension of my creative language: my experience in fashion and in directing images let me see neural networks not as technology, but as a way to create visual universes.»
3. «Experience in fashion and visual art, together with AI — it is this combination that shaped my signature style.»

### Услуги
- Заголовок: «What I Create»
- Вводный текст: «From a single look to an entire visual story. I choose the format to fit your idea, your brand's character and the project's goal.»
- Надпись «Что входит» → «What's included»

1. «AI-фотосессия для человека» → «AI photoshoot for a person»
   «You — in new looks, spaces and stories. For a personal blog, professional positioning or a special occasion.»
   — idea development and reference selection;
   — selection of looks and locations;
   — creating images that keep you recognizable;
   — selection and final retouching of frames.

2. «AI-фотосессия для продукта» → «AI photoshoot for a product»
   «A visual story around your product: from a clean product presentation to unusual scenes that reveal its character.»
   — concept and visual references;
   — choice of environment, light and composition;
   — creating frames with attention to the product's shape, packaging and details;
   — final retouching and preparation for agreed formats.

3. «AI-видео» → «AI video»
   «Videos for brands and people: product videos, personal transformations, integration into film scenes and small narrative stories.»
   — idea and script;
   — preparation of visual materials;
   — generation and animation;
   — editing, sound work and final finishing.

4. «AI-креативы» → «AI creatives»
   «Expressive visual ideas for a product launch, advertising communication or social media content.»
   — brief and positioning analysis;
   — developing the creative concept;
   — finding the visual device;
   — bringing the idea to life in images or video within the agreed scope.

5. «Visual Direction» → «Visual Direction»
   «A unified visual direction for a brand, a personal project or a shoot. From the first references to art direction of the execution.»
   — defining the project's visual character;
   — moodboard, palette and style decisions;
   — selection of looks and presentation principles;
   — art direction support and control of visual consistency.

6. «AI-кампания» → «AI campaign»
   «A series of photos and videos united by a shared idea, characters and a recognizable style. For a launch, a collection or a brand story.»
   — overall campaign concept;
   — scripts and a plan of visual materials;
   — creating a cohesive series of photos and videos;
   — editing, retouching and adaptation for the chosen platforms.

7. «Реальная съёмка + AI» → «Real shoot + AI»
   «A live shoot enhanced by AI. Real people and products become part of new spaces and invented stories.»
   — concept and shoot preparation;
   — styling and selection of looks;
   — phone shooting or working with a photographer and videographer;
   — adding AI elements;
   — final retouching and editing.

- Под списком услуг: «The scope and composition of work are defined for your project.»
- Общая кнопка: «Discuss a project»

### Контакты
- Заголовок (курсивный акцент на последнем слове, как сейчас): «Let's create something unforgettable.»
- Текст: «I take a limited number of projects each season. Tell me what world you want to build — and I'll reply personally.»
- Кнопки: Mail, Telegram, Instagram (остаются на латинице в обеих версиях). Адрес почты, ник и телефон текстом не показывать. aria-label кнопок на английском: «Write an email», «Open Telegram», «Open Instagram».

---

## 4. ПРОВЕРКА

1. Переключи язык в обе стороны: ни одного русского слова в EN-версии (проверь заголовки, кнопки, подписи, счётчики, aria-label, title страницы, всплывающие окна галерей и плееров) и ни одного английского лишнего слова в RU-версии, кроме тех, что должны остаться (названия брендов, Mail/Telegram/Instagram, пункты меню Works/Story/Contact).
2. Проверь ширину 375px и компьютер: тексты не обрезаются и не ломают сетку, переключатель удобно нажимается.
3. Проверь, что переключение не сбрасывает скролл, видео и звёздную змею.
4. `npm run lint` и `npm run build` без ошибок.

## ИТОГ

В конце кратко по-русски перечисли:
- что сделано и в каких файлах;
- **полный список английских текстов, которые ты перевёл сам** (разделы, где готового перевода не было), чтобы я могла их прочитать и поправить;
- если в видеороликах или на картинках есть русский текст, который нельзя поменять переключателем, укажи это.
