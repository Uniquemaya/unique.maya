import SectionReveal from '../common/SectionReveal'

const steps = [
  {
    n: '01',
    title: 'Открытие',
    text: 'Понимание бренда, аудитории и истории, которую стоит рассказать.',
  },
  {
    n: '02',
    title: 'Креативная концепция',
    text: 'Единая идея, проверенная на каждой точке контакта.',
  },
  {
    n: '03',
    title: 'Визуальная разработка',
    text: 'Настроение, палитра, текстура и построение мира в движении.',
  },
  {
    n: '04',
    title: 'Продакшн',
    text: 'Генерация, режиссура и доработка, кадр за кадром.',
  },
  {
    n: '05',
    title: 'Сдача проекта',
    text: 'Готовый мир, адаптированный под каждую платформу.',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative bg-obsidian py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Процесс</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          Рабочий процесс
        </h2>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 md:mt-16 md:grid-cols-5 md:gap-5 md:px-16 lg:px-24"
      >
        {steps.map((s) => (
          <div key={s.n} className="border-t border-silver/20 pt-5">
            <span className="font-serif text-xl font-light text-silver-dim">{s.n}</span>
            <h3 className="mt-3 font-serif text-xl font-light text-platinum">{s.title}</h3>
            <p className="mt-2 font-sans text-[14px] leading-relaxed text-silver">{s.text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  )
}
