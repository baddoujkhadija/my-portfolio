import { useLanguage } from "../context/LanguageContext"
import { ArrowUpRight } from "lucide-react"
import DataVisual from "./DataVisual"
import Reveal from "./Reveal"

const EMAIL = "khadija.baddouj2@gmail.com"

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="px-6 md:px-12 lg:px-20 py-1 max-w-7xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#527B5C] animate-pulse motion-reduce:animate-none" />
              <p className="text-[11px] tracking-[0.18em] font-mono text-[#526057] uppercase">
                {t.hero.eyebrow}
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-[58px] leading-[1.08] tracking-[-0.045em] font-bold text-[#18372B] mb-6">
              {t.hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl mb-8">
              {t.hero.description}
            </p>
          </Reveal>

          <Reveal delay={300} className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-[#18372B] text-white px-5 py-3 rounded-md text-sm font-medium hover:bg-[#294B3B] transition"
            >
              {t.hero.projectsButton}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 bg-[#D9F09B] text-[#18372B] px-5 py-3 rounded-md text-sm font-medium hover:bg-[#C9E584] transition"
            >
              {EMAIL}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        {/* RIGHT VISUAL */}
        <div className="w-full max-w-xl mx-auto lg:ml-auto">
          <DataVisual />
        </div>
      </div>
    </section>
  )
}

export default Hero