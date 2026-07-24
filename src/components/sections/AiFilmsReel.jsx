import { aiFilms } from '../../lib/assets'
import FilmReelItem from './FilmReelItem'

export default function AiFilmsReel() {
  return (
    <div className="mt-16 md:mt-24">
      <h3 className="px-5 font-serif text-2xl font-light text-platinum sm:px-8 md:px-16 lg:px-24">
        AI Films
      </h3>
      <div className="mt-6 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory sm:px-8 md:px-16 lg:px-24 [scrollbar-width:thin]">
        {aiFilms.map((film, i) => (
          <FilmReelItem key={`${film.src}-${i}`} {...film} />
        ))}
      </div>
    </div>
  )
}
