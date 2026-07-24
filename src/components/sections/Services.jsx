import SectionReveal from '../common/SectionReveal'

const services = [
  {
    n: '01',
    title: 'Creative Direction',
    text: 'Формирую визуальный язык, в котором живёт бренд — от концепции до финального кадра.',
  },
  {
    n: '02',
    title: 'AI-видео и рекламные кампании',
    text: 'Генеративные ролики и кампании, срежиссированные покадрово и готовые к масштабированию.',
  },
  {
    n: '03',
    title: 'Fashion & Beauty Visuals',
    text: 'Съёмка редакционного уровня без физической площадки — образ, стиль, свет и материал.',
  },
  {
    n: '04',
    title: 'Визуальные концепции и world-building',
    text: 'Нарративные миры и авторские вселенные, которые несут смысл бренда или собственную мифологию.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Услуги</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          Что я создаю
        </h2>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 divide-y divide-silver/15 border-t border-silver/15 px-5 sm:px-8 md:mt-16 md:px-16 lg:px-24"
      >
        {services.map((s) => (
          <div
            key={s.n}
            className="grid grid-cols-1 gap-3 py-8 md:grid-cols-[auto_1fr_1.2fr] md:items-baseline md:gap-10 md:py-10"
          >
            <span className="font-serif text-2xl font-light text-silver-dim md:text-3xl">{s.n}</span>
            <h3 className="font-serif text-2xl font-light text-platinum md:text-3xl">{s.title}</h3>
            <p className="max-w-lg font-sans text-[15px] leading-relaxed text-silver">{s.text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  )
}
