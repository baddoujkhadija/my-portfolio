import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import { conferences, papers, papersText } from "../data/papers"
import Reveal from "./Reveal"

// Photo en grand, avec les flèches pour passer à la suivante
function PhotoViewer({ photos, index, onChange, onClose }) {
  const { language } = useLanguage()
  const text = papersText[language]
  const dialogRef = useRef(null)
  const photo = photos[index]

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const move = (step) =>
    onChange((index + step + photos.length) % photos.length)

  const buttonClass =
    "flex h-11 w-11 items-center justify-center rounded-full bg-[#18372B] text-white cursor-pointer transition hover:bg-[#294B3B]"

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo[language]}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1)
        if (event.key === "ArrowRight") move(1)
      }}
      className="m-auto max-w-[94vw] overflow-hidden rounded-2xl bg-[#F3F1EB] p-3 backdrop:bg-black/75"
    >
      <img
        src={photo.src}
        alt={photo[language]}
        className="mx-auto block max-h-[74vh] max-w-full rounded-lg"
      />
      <div className="mt-3 flex items-center gap-2">
        <p className="flex-1 pl-1 text-sm text-[#18372B]">{photo[language]}</p>
        <button
          type="button"
          aria-label={text.previous}
          onClick={() => move(-1)}
          className={buttonClass}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label={text.next}
          onClick={() => move(1)}
          className={buttonClass}
        >
          <ChevronRight size={20} />
        </button>
        <button
          type="button"
          aria-label={text.close}
          onClick={onClose}
          className={buttonClass}
        >
          <X size={20} />
        </button>
      </div>
    </dialog>
  )
}

function Papers() {
  const { language } = useLanguage()
  const text = papersText[language]

  // Photo ouverte : { photos, index } ou null
  const [viewer, setViewer] = useState(null)

  return (
    <section
      id="papers"
      className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
    >
      {/* Ligne de séparation */}
      <div className="border-t border-[#D7D7CF] mb-6" />

      <Reveal className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B] mb-4">
          {text.title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl">
          {text.description}
        </p>
      </Reveal>

      {/* Articles */}
      {papers.map((paper) => (
        <Reveal key={paper.url} className="mb-12">
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl bg-[#18372B] p-6 text-white shadow-xl transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 md:p-8"
          >
            <span className="mb-5 flex flex-wrap items-center gap-3 text-[11px] font-mono">
              <span className="rounded-md bg-[#D4EBAF] px-2.5 py-1 font-bold text-[#18372B]">
                {text.firstAuthor}
              </span>
              <span className="text-[#B8CDBB]">{paper.venue}</span>
            </span>
            <span className="block max-w-3xl text-xl font-bold leading-snug tracking-[-0.02em] md:text-2xl">
              {paper.title}
            </span>
            <span className="mt-3 block text-sm leading-relaxed text-[#D5E0D6]">
              <strong className="text-white">{paper.authors[0]}</strong>
              {`, ${paper.authors.slice(1).join(", ")}`}
            </span>
            <span className="mt-1 block text-sm text-[#B8CDBB]">
              {paper.publisher}
            </span>

            {/* Ligne claire qui se dessine au survol */}
            <span className="mt-6 block h-0.5 bg-[#496353]">
              <span className="block h-full w-full origin-left scale-x-[0.15] bg-[#B9D99C] transition-transform duration-700 motion-reduce:transition-none group-hover:scale-x-100" />
            </span>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#D4EBAF]">
              {text.read}
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </Reveal>
      ))}

      {/* Conférences */}
      <h3 className="mb-5 text-xl font-bold tracking-[-0.02em] text-[#18372B]">
        {text.conferences}
      </h3>
      <ul className="border-b border-[#D7D7CF]">
        {conferences.map((item) => {
          const content = item[language]
          return (
            <li key={item.name}>
              <Reveal>
                <div className="group relative grid grid-cols-1 gap-3 border-t border-[#D7D7CF] py-6 md:grid-cols-[150px_1fr] md:gap-8">
                  {/* Ligne verte qui se dessine au survol */}
                  <span className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-[#527B5C] transition-transform duration-500 motion-reduce:transition-none group-hover:scale-x-100" />

                  <div className="text-xs font-mono leading-6 text-[#626760]">
                    <p>{content.date}</p>
                    <p>{content.place}</p>
                  </div>

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    <div>
                      <h4 className="text-lg font-bold text-[#18372B]">
                        {item.name}
                      </h4>
                      <p className="mb-3 text-sm text-[#626760]">
                        {content.fullName}
                      </p>
                      <p className="mb-4 max-w-xl text-base leading-relaxed text-[#18372B]">
                        {content.brief}
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {content.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-md bg-[#E4EADF] px-2 py-1 text-[11px] font-mono text-[#18372B]"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.photos.length > 0 && (
                      <div className="flex shrink-0 gap-2">
                        {item.photos.map((photo, index) => (
                          <button
                            key={photo.src}
                            type="button"
                            aria-label={`${text.photos} : ${photo[language]}`}
                            onClick={() =>
                              setViewer({ photos: item.photos, index })
                            }
                            className="h-28 w-24 overflow-hidden rounded-lg cursor-pointer lg:h-36 lg:w-28"
                          >
                            <img
                              src={photo.src}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none hover:scale-110"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>

      {viewer && (
        <PhotoViewer
          photos={viewer.photos}
          index={viewer.index}
          onChange={(index) => setViewer({ ...viewer, index })}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  )
}

export default Papers