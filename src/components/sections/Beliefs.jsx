import SectionReveal from '../common/SectionReveal'

export default function Beliefs() {
  return (
    <section id="beliefs" className="relative bg-obsidian py-24 text-milk md:py-36">
      <SectionReveal className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8 md:px-16">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Философия</p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          Во что я верю
        </h2>

        <div className="mt-10 space-y-6 font-serif text-xl font-light leading-relaxed text-silver md:text-2xl">
          <p>
            Я не воспринимаю AI как кнопку «сделать красиво».
            <br />
            Для меня это новый творческий инструмент, который расширяет
            возможности режиссуры — так же, как камера когда-то расширила
            возможности художника.
          </p>
          <p>
            Хороший AI-визуал начинается не с промпта.
            <br />
            Он начинается с идеи. Именно поэтому я уделяю столько внимания
            концепции, композиции, эмоции, свету и истории — задолго до того,
            как открываю инструмент генерации.
          </p>
          <p className="text-platinum">
            Я хочу создавать работы, которые остаются в памяти не потому, что
            их сделал AI, а потому что они вызывают чувство.
          </p>
        </div>
      </SectionReveal>
    </section>
  )
}
