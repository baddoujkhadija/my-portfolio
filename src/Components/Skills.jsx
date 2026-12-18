import { useState } from "react"
import { useLanguage } from "../context/LanguageContext"
import { skillCategories } from "../data/skills"
import Reveal from "./Reveal"

function Tool({ tool }) {
  const Icon = tool.icon

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-[#D7D7CF] bg-white/50 px-2 py-6 text-center transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-[#527B5C] hover:shadow-md">
      <span
        className="flex h-10 items-center text-[38px]"
        style={{ color: tool.color }}
      >
        {Icon ? (
          <Icon aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-10 min-w-10 items-center justify-center rounded-lg border-2 border-current px-1 text-sm font-bold font-mono"
          >
            {tool.short}
          </span>
        )}
      </span>
      <span className="text-sm font-medium text-[#18372B]">{tool.name}</span>
      {tool.detail && (
        <span className="-mt-2 text-[11px] leading-snug text-[#626760]">
          {tool.detail}
        </span>
      )}
    </div>
  )
}

function Skills() {
  const { t, language } = useLanguage()

  // Catégorie affichée (la première à l'ouverture)
  const [selected, setSelected] = useState(0)

  return (
        <section
  id="skills"
  className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
>
  {/* Ligne de séparation */}
  <div className="border-t border-[#D7D7CF] mb-6" />
      <Reveal className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B] mb-4">
          {t.skills.title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl">
          {t.skills.description}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8 lg:gap-12 items-start">
        {/* Catégories */}
        <Reveal>
          <div className="flex flex-wrap gap-2 lg:block lg:border-b lg:border-[#D7D7CF]">
            {skillCategories.map((category, index) => {
              const isActive = selected === index
              return (
                <button
                  key={category.label.en}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelected(index)}
                  className={`group relative flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm cursor-pointer transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-t lg:border-[#D7D7CF] lg:px-0 lg:py-3 ${
                    isActive
                      ? "border-[#18372B] font-semibold text-[#18372B]"
                      : "border-[#D7D7CF] text-[#626760] hover:text-[#18372B]"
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
                  {category.label[language]}
                  <span className="text-[11px] font-mono font-normal text-[#626760]">
                    {String(category.tools.length).padStart(2, "0")}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Outils de la catégorie choisie, qui apparaissent l'un après l'autre */}
        <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
          {skillCategories[selected].tools.map((tool, index) => (
            <li key={tool.name}>
              <Reveal delay={index * 60} className="h-full">
                <Tool tool={tool} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills