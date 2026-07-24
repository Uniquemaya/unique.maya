import SectionReveal from '../common/SectionReveal'
import AtmosphericLayers from '../common/AtmosphericLayers'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[90svh] flex-col justify-center overflow-hidden bg-obsidian py-24 text-milk"
      style={{ paddingBottom: 'max(4rem, calc(env(safe-area-inset-bottom) + 3rem))' }}
    >
      <AtmosphericLayers starCount={36} seed={91} withGlow={false} />

      <SectionReveal className="relative z-10 mx-auto w-full max-w-3xl px-5 text-center sm:px-8 md:px-16">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Контакты</p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl md:text-6xl">
          Давайте создадим
          <br />
          что-то <em className="italic text-silver">незабываемое.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md font-sans text-[15px] leading-relaxed text-silver">
          Беру ограниченное число проектов в сезон. Расскажите, какой мир вы
          хотите построить — и я отвечу лично.
        </p>

        <div className="mt-12 flex flex-col items-center gap-5 font-sans text-base md:flex-row md:justify-center md:gap-10">
          <a
            href="mailto:isaeva.bee@yandex.ru"
            data-cursor-magnet
            className="text-platinum underline decoration-silver/40 underline-offset-4 transition-colors hover:text-milk hover:decoration-silver focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            isaeva.bee@yandex.ru
          </a>
          <a
            href="https://instagram.com/unique.maya"
            target="_blank"
            rel="noreferrer"
            data-cursor-magnet
            className="text-platinum underline decoration-silver/40 underline-offset-4 transition-colors hover:text-milk hover:decoration-silver focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            @unique.maya
          </a>
          <a
            href="tel:+79882121771"
            data-cursor-magnet
            className="text-platinum underline decoration-silver/40 underline-offset-4 transition-colors hover:text-milk hover:decoration-silver focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            +7 988 212-17-71
          </a>
        </div>
      </SectionReveal>

      <p className="relative z-10 mt-20 text-center font-sans text-[11px] tracking-[0.15em] text-silver-dim">
        © {new Date().getFullYear()} Maya Isaeva
      </p>
    </section>
  )
}
