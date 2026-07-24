import SectionReveal from '../common/SectionReveal'

const stats = [
  { value: '2000+', label: 'образов создано' },
  { value: '300+', label: 'съёмок стилизовано' },
  { value: '240', label: 'человек нашли свой стиль' },
  { value: '12', label: 'брендов — стилистические показы' },
]

const tools = [
  'Midjourney',
  'Krea',
  'Kling',
  'Runway',
  'Nano Banana',
  'ChatGPT',
  'Photoshop',
  'Illustrator',
  'Figma',
  'Canva',
  'CapCut',
]

const timeline = [
  {
    period: '2019–2022',
    title: 'Fashion & Styling',
    text: 'Работа со стилем, коммерческими съёмками, визуальными концепциями и брендингом.',
  },
  {
    period: '2022–2024',
    title: 'Creative Direction',
    text: 'Изучение психологии визуального восприятия, брендинга и построения сильной визуальной идентичности.',
  },
  {
    period: '2025',
    title: 'Первые AI-проекты',
    text: 'Погружение в генеративные технологии и создание первых коммерческих AI-визуалов.',
  },
  {
    period: 'Сегодня',
    title: 'AI Visual Director',
    text: 'Рекламные кампании, кинематографичные AI-видео, авторские миры и визуальные концепции для брендов.',
  },
]

export default function Story() {
  return (
    <section id="story" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">История</p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          Мода. Технологии. Единый взгляд.
        </h2>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-12 grid grid-cols-1 gap-12 px-5 sm:px-8 md:mt-16 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-16 lg:px-24"
      >
        <div className="space-y-5 font-sans text-[15px] leading-relaxed text-silver md:text-base">
          <p>
            Меня зовут Майя. Мой путь в креатив начался не с искусственного
            интеллекта — за годы работы фэшн-стилистом я создала более 2000
            образов, стилизовала свыше 300 съёмок и помогла 240 людям найти
            свой уникальный стиль. Организовала стилистические показы для 12
            брендов и выпустила собственную коллекцию из 50 авторских
            предметов.
          </p>
          <p>
            Но со временем мне стало тесно в рамках реальности. Меня всегда
            интересовало не просто то, как выглядит человек, а какую историю
            он рассказывает своим образом — миры, символы и визуальные
            метафоры, которые невозможно снять привычной камерой.
          </p>
          <p>
            Так я пришла к искусственному интеллекту. Всего за один год AI
            стал для меня не инструментом, а продолжением творческого языка:
            опыт в моде и режиссуре образов позволил взглянуть на нейросети не
            как на технологию, а как на способ создавать визуальные
            вселенные.
          </p>
          <p className="text-platinum">
            Более пяти лет опыта в моде и визуальном искусстве. Один год — в
            AI. Именно сочетание этих двух миров сформировало мой авторский
            стиль.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 self-start">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-3xl font-light text-platinum sm:text-4xl">{s.value}</p>
              <p className="mt-1 font-sans text-[13px] leading-snug text-silver-dim">{s.label}</p>
            </div>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal as="div" className="relative z-10 mt-14 px-5 sm:px-8 md:mt-20 md:px-16 lg:px-24">
        <ul className="flex flex-wrap gap-2.5" aria-label="Инструменты">
          {tools.map((t) => (
            <li
              key={t}
              className="rounded-[2px] border border-silver/25 px-3.5 py-1.5 font-sans text-[12px] tracking-[0.03em] text-silver"
            >
              {t}
            </li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-16 px-5 sm:px-8 md:mt-24 md:px-16 lg:px-24"
      >
        <ol className="space-y-10 border-l border-silver/20 pl-6 md:space-y-12 md:pl-10">
          {timeline.map((item) => (
            <li key={item.period} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-silver md:-left-[43px]" />
              <p className="font-sans text-[12px] uppercase tracking-[0.22em] text-silver-dim">
                {item.period}
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-light text-platinum md:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </section>
  )
}
