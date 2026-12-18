import { useEffect, useRef, useState } from "react"
import { useLanguage } from "../context/LanguageContext"
import { education } from "../data/education"
import Reveal from "./Reveal"

function SchoolLogo({ step }) {
  // Si le logo n'existe pas encore, on affiche les initiales
  const [missing, setMissing] = useState(!step.logo)

  return (
    <span
      aria-hidden="true"
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#D7D7CF] bg-white p-2"
    >
      {missing ? (
        <span className="text-xs font-bold font-mono text-[#18372B]">
          {step.short}
        </span>
      ) : (
        <img
          src={step.logo}
          alt=""
          onError={() => setMissing(true)}
          className="max-h-full max-w-full object-contain"
        />
      )}
    </span>
  )
}

function Education() {
  const { language } = useLanguage()
  const content = education[language]
  const listRef = useRef(null)
  const [drawn, setDrawn] = useState(false)

  // La frise se dessine quand elle entre dans l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="education"
      className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
    >
      {/* Ligne de séparation */}
      <div className="border-t border-[#D7D7CF] mb-6" />

      <Reveal className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B] mb-4">
          {content.title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl">
          {content.description}
        </p>
      </Reveal>

      <ol ref={listRef} className="relative grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
        {/* Frise : verticale sur mobile, horizontale sur ordinateur */}
        <li aria-hidden="true" className="absolute left-[5px] top-2 bottom-0 w-0.5 bg-[#D7D7CF] lg:hidden">
          <span
            className={`block h-full w-full origin-top bg-[#527B5C] transition-transform duration-[1800ms] ease-in-out motion-reduce:transition-none ${
              drawn ? "scale-y-100" : "scale-y-0"
            }`}
          />
        </li>
        <li aria-hidden="true" className="absolute inset-x-0 top-[5px] hidden h-0.5 bg-[#D7D7CF] lg:block">
          <span
            className={`block h-full w-full origin-left bg-[#527B5C] transition-transform duration-[1800ms] ease-in-out motion-reduce:transition-none ${
              drawn ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </li>

        {content.steps.map((step, index) => (
          <li key={step.period} className="relative flex flex-col pl-8 lg:pl-0">
            <span
              style={{ transitionDelay: `${index * 600}ms` }}
              className={`absolute left-0 top-1.5 h-3 w-3 rounded-full transition-colors duration-300 motion-reduce:transition-none lg:top-0 ${
                drawn ? "bg-[#18372B]" : "bg-[#D7D7CF]"
              }`}
            />
            <p className="mb-3 text-sm font-mono text-[#526057] lg:mt-7">
              {step.period}
            </p>

            <Reveal delay={index * 300} className="flex-1">
              <div className="h-full rounded-xl border border-[#D7D7CF] bg-white/50 p-5 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-[#527B5C] hover:shadow-md">
                <SchoolLogo step={step} />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#18372B]">
                  {step.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#3F6A4A]">
                  {step.school}
                </p>
                {step.text && (
                  <p className="mt-3 text-sm leading-relaxed text-[#626760]">
                    {step.text}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Education