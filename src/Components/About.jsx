import { BrainCircuit } from "lucide-react"
import { siPandas, siPowerbi, siPython } from "simple-icons"
import { useLanguage } from "../context/LanguageContext"
import { about } from "../data/about"
import Reveal from "./Reveal"

// place : position dans la colonne de droite (sur ordinateur)
// duration et delay : chaque logo flotte à son propre rythme
const LOGOS = [
  { name: "Power BI", logo: siPowerbi, color: "#B88A00", place: "lg:left-[4%] lg:top-[20%]", duration: 7, delay: 0 },
  { name: "Python", logo: siPython, color: "#3776AB", place: "lg:left-[50%] lg:top-[50%]", duration: 6, delay: -2 },
]

function FloatingLogos() {
  return (
    <div className="flex flex-wrap justify-center gap-5 lg:relative lg:block lg:h-[410px]">
      <style>{`
        @keyframes logo-float {
          0%, 100% { transform: translate(0, 0) rotate(-3deg); }
          33% { transform: translate(5px, -9px) rotate(2deg); }
          66% { transform: translate(-5px, 5px) rotate(4deg); }
        }
      `}</style>

      {LOGOS.map(({ name, logo, Icon, color, place, duration, delay }) => (
        <div
          key={name}
          title={name}
          style={{
            color,
            animation: `logo-float ${duration}s ease-in-out ${delay}s infinite`,
          }}
          className={`motion-reduce:!animate-none lg:absolute ${place}`}
        >
          <div className="h-12 w-12 transition-transform duration-300 motion-reduce:transition-none hover:scale-125 lg:h-16 lg:w-16">
            {Icon ? (
              <Icon className="h-full w-full" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={logo.path} />
              </svg>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function About() {
  const { language } = useLanguage()
  const content = about[language]

  return (
    <section
      id="about"
      className="px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto"
    >
      {/* Ligne de séparation */}
      <div className="border-t border-[#D7D7CF] mb-8" />

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[280px_1fr_170px] xl:gap-14">
        {/* Photo */}
        <Reveal>
            <img
              src="/photo.webp"
              
              className="w-[84%]"
            />
      
        </Reveal>

        {/* Texte */}
        <div>
          <Reveal delay={100}>
            <h2 className="mb-3 text-sm font-mono text-[#526057]">
              {content.title}
            </h2>
            <p className="mb-5 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#18372B] xl:text-4xl">
              {content.headline}
            </p>
          </Reveal>

          {content.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={200 + index * 100}>
              <p className="mb-4 text-base leading-relaxed text-[#626760]">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Logos : à droite sur ordinateur, sous le texte sur mobile */}
        <Reveal delay={300} className="md:col-span-2 lg:col-span-1">
          <FloatingLogos />
        </Reveal>
      </div>
    </section>
  )
}

export default About