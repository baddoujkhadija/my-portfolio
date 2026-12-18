import { useEffect, useRef, useState } from "react"
import { Plus } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import Reveal from "./Reveal"

function Job({ job }) {
  // Mission ouverte (la première par défaut, null = toutes fermées)
  const [open, setOpen] = useState(0)

  // Les missions et les outils sont optionnels
  const missions = job.missions ?? []
  const tools = job.tools ?? []

  return (
    <div
      className={`grid grid-cols-1 gap-8 lg:gap-16 ${
        missions.length > 0 ? "lg:grid-cols-[2fr_3fr]" : ""
      }`}
    >
      {/* Poste */}
      <div>
        {job.period && (
          <p className="text-[11px] font-mono tracking-[0.1em] uppercase text-[#526057] mb-3">
            {job.period}
          </p>
        )}
        <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#18372B] mb-1">
          {job.role}
        </h3>
        <p className="text-base text-[#626760] mb-6">
          {job.company}
          {job.location && ` · ${job.location}`}
        </p>

        {/* Un clic sur une compétence ouvre la mission correspondante */}
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-[#D7D7CF] px-3 py-1.5 text-xs font-mono text-[#526057]"
            >
              {tool}
            </span>
          ))}
          {missions.flatMap((mission, index) =>
            mission.tags.map((tag) => (
              <button
                key={`${index}-${tag}`}
                type="button"
                aria-pressed={open === index}
                onClick={() => setOpen(index)}
                className={`rounded-md border px-3 py-1.5 text-xs font-mono cursor-pointer transition-colors duration-300 ${
                  open === index
                    ? "border-[#18372B] bg-[#18372B] text-[#D4EBAF]"
                    : "border-[#D7D7CF] text-[#526057] hover:bg-[#E9E8E1]"
                }`}
              >
                {tag}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Missions */}
      {missions.length > 0 && (
        <div className="border-b border-[#D7D7CF]">
          {missions.map((mission, index) => {
            const isOpen = open === index
            return (
              <div
                key={mission.title}
                className="group relative border-t border-[#D7D7CF]"
              >
                {/* Ligne verte qui se dessine */}
                <span
                  className={`absolute -top-px left-0 h-0.5 w-full origin-left bg-[#527B5C] transition-transform duration-500 motion-reduce:transition-none ${
                    isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                <h4>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="text-[11px] font-mono text-[#626760]">
                      0{index + 1}
                    </span>
                    <span className="flex-1 text-base font-semibold text-[#18372B]">
                      {mission.title}
                    </span>
                    <Plus
                      size={18}
                      className={`shrink-0 text-[#527B5C] transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h4>

                <div
                  className={`grid transition-all duration-500 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "visible grid-rows-[1fr] opacity-100"
                      : "invisible grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-8 text-sm leading-relaxed text-[#626760]">
                      {mission.text}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Experience() {
  const { t } = useLanguage()
  const timelineRef = useRef(null)
  const lineRef = useRef(null)

  // La ligne de la timeline se dessine pendant le scroll
  useEffect(() => {
    const update = () => {
      const { top, height } = timelineRef.current.getBoundingClientRect()
      const progress = (window.innerHeight * 0.7 - top) / height
      const clamped = Math.min(Math.max(progress, 0), 1)
      lineRef.current.style.transform = `scaleY(${clamped})`
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
  <section
  id="experience"
  className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
>
  {/* Ligne de séparation */}
  <div className="border-t border-[#D7D7CF] mb-8" />
      <Reveal className="mb-14">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B] mb-4">
          {t.experience.title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl">
          {t.experience.description}
        </p>
      </Reveal>

      <div ref={timelineRef} className="relative pl-8 md:pl-12">
        {/* Timeline : ligne grise + ligne verte animée */}
        <span className="absolute left-[5px] top-1 bottom-0 w-px bg-[#D7D7CF]" />
        <span
          ref={lineRef}
          className="absolute left-1 top-1 bottom-0 w-[3px] origin-top rounded-full bg-[#527B5C]"
          style={{ transform: "scaleY(0)" }}
        />

        <div className="space-y-5">
          {t.experience.items.map((job, index) => (
            <div key={index} className="relative">
              <span className="absolute -left-8 md:-left-12 top-1 flex h-[11px] w-[11px]">
                {job.current && (
                  <span className="absolute inset-0 rounded-full bg-[#527B5C] animate-ping motion-reduce:animate-none" />
                )}
                <span className="relative h-full w-full rounded-full bg-[#18372B]" />
              </span>

              <Reveal>
                <Job job={job} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience