import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import { projects } from "../data/projects"
import Reveal from "./Reveal"

// Schéma du projet : les étapes s'allument et se relient une par une
function Pipeline({ steps }) {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <ol ref={ref} className="flex flex-col sm:flex-row">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        const lineDelay = { transitionDelay: `${index * 450 + 150}ms` }
        return (
          <li
            key={step}
            className="relative flex flex-1 gap-4 pb-5 last:pb-0 sm:flex-col sm:gap-3 sm:pb-0 sm:pr-3"
          >
            {!isLast && (
              <>
                {/* Ligne verticale (mobile) */}
                <span className="absolute left-[5px] top-2 h-full w-0.5 bg-[#496353] sm:hidden">
                  <span
                    style={lineDelay}
                    className={`block h-full w-full origin-top bg-[#B9D99C] transition-transform duration-500 motion-reduce:transition-none ${
                      drawn ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                </span>
                {/* Ligne horizontale (ordinateur) */}
                <span className="absolute left-2 top-[5px] hidden h-0.5 w-full bg-[#496353] sm:block">
                  <span
                    style={lineDelay}
                    className={`block h-full w-full origin-left bg-[#B9D99C] transition-transform duration-500 motion-reduce:transition-none ${
                      drawn ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </>
            )}
            <span
              style={{ transitionDelay: `${index * 450}ms` }}
              className={`relative mt-1 h-3 w-3 shrink-0 rounded-full transition-colors duration-300 motion-reduce:transition-none sm:mt-0 ${
                drawn ? "bg-[#D4EBAF]" : "bg-[#496353]"
              }`}
            />
            <span className="text-xs font-mono leading-snug text-[#D4EBAF]">
              {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function ProjectDetail({ project }) {
  const { t, language } = useLanguage()
  const content = project[language]

  return (
    <article className="rounded-2xl bg-[#18372B] p-5 text-white shadow-xl md:p-6">
      {content.context && (
        <p className="mb-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-[#B8CDBB]">
          {content.context}
        </p>
      )}
      <h3 className="mb-1.5 text-xl font-bold tracking-[-0.02em]">
        {content.title}
      </h3>
      <p className="mb-5 text-sm leading-relaxed text-[#D5E0D6]">
        {content.summary}
      </p>

      <Pipeline steps={content.steps} />

      {content.metrics && (
        <dl className="mt-4 grid grid-cols-3 gap-4 border-y border-[#496353] py-3">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col-reverse justify-end sm:flex-row-reverse sm:items-center sm:gap-2"
            >
              <dt className="text-xs leading-snug text-[#B8CDBB]">
                {metric.label}
              </dt>
              <dd className="whitespace-nowrap text-xl font-bold text-[#D4EBAF]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-4 space-y-1.5 text-[13px] leading-normal text-[#D5E0D6]">
        {content.points.map((point) => (
          <li key={point} className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9D99C]"
            />
            {point}
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tools.map((tool) => (
          <li
            key={tool}
            className="rounded-md border border-[#496353] px-2 py-0.5 text-[11px] font-mono text-[#D4EBAF]"
          >
            {tool}
          </li>
        ))}
      </ul>

      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#D4EBAF] px-4 py-2 text-sm font-medium text-[#18372B] transition hover:bg-white"
        >
          {t.projects.button}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  )
}

function Projects() {
  const { t, language } = useLanguage()
  const [selected, setSelected] = useState(0)
  const contentRef = useRef(null)
  const project = projects[selected]

  // Affiche le projet et le remonte juste sous la Navbar
  const selectProject = (index) => {
    setSelected(index)
    contentRef.current.scrollIntoView({ block: "start" })
  }

  return (
    <section
      id="projects"
      className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
    >
      {/* Ligne de séparation */}
      <div className="border-t border-[#D7D7CF] mb-6" />

      <Reveal className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B] mb-4">
          {t.projects.title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl">
          {t.projects.description}
        </p>
      </Reveal>

      <div
        ref={contentRef}
        className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4 lg:gap-12 items-start scroll-mt-4 lg:min-h-[500px]"
      >
        {/* Liste des projets : reste visible pendant la lecture */}
        <div className="sticky top-[72px] z-10 -mx-6 min-w-0 bg-[#F3F1EB] px-6 py-2 md:mx-0 md:px-0 lg:top-[88px] lg:py-0">
          <div className="flex gap-2 overflow-x-auto lg:block lg:overflow-visible lg:border-b lg:border-[#D7D7CF]">
            {projects.map((item, index) => {
              const isActive = selected === index
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectProject(index)}
                  className={`group relative flex shrink-0 items-baseline gap-2 rounded-md border px-3 py-2 text-left cursor-pointer transition-colors lg:w-full lg:gap-4 lg:rounded-none lg:border-0 lg:border-t lg:border-[#D7D7CF] lg:px-0 lg:py-3.5 ${
                    isActive ? "border-[#18372B]" : "border-[#D7D7CF]"
                  }`}
                >
                  {/* Ligne verte qui se dessine */}
                  <span
                    className={`absolute -top-px left-0 hidden h-0.5 w-full origin-left bg-[#527B5C] transition-transform duration-500 motion-reduce:transition-none lg:block ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                  <span className="text-[11px] font-mono text-[#626760]">
                    0{index + 1}
                  </span>
                  <span
                    className={`whitespace-nowrap text-sm font-medium leading-snug transition-colors lg:whitespace-normal lg:text-base ${
                      isActive
                        ? "text-[#18372B]"
                        : "text-[#626760] group-hover:text-[#18372B]"
                    }`}
                  >
                    {item[language].title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Détail : "key" relance l'animation à chaque changement */}
        <Reveal key={project.id} className="min-w-0">
          <ProjectDetail project={project} />
        </Reveal>
      </div>
    </section>
  )
}

export default Projects