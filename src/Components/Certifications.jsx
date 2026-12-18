import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import { certifications, certificationsText } from "../data/certifications"
import Reveal from "./Reveal"

function IssuerLogo({ issuer }) {
  return (
    <span
      aria-hidden="true"
      style={{ color: issuer.color }}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#D7D7CF] bg-white"
    >
      {issuer.logo ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
          <path d={issuer.logo.path} />
        </svg>
      ) : (
        <span className="font-mono text-sm font-bold">{issuer.short}</span>
      )}
    </span>
  )
}

function Certifications() {
  const { language } = useLanguage()
  const text = certificationsText[language]

  return (
    <section
      id="certifications"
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

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((item, index) => (
          <li key={item.name}>
            <Reveal delay={(index % 3) * 100} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D7D7CF] bg-white/50 p-5 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-[#527B5C] hover:shadow-md">
                {/* Ligne verte qui se dessine au survol */}
                <span className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-[#527B5C] transition-transform duration-500 motion-reduce:transition-none group-hover:scale-x-100" />

                <div className="mb-4 flex items-center gap-3">
                  <IssuerLogo issuer={item.issuer} />
                  <div>
                    <p className="text-sm font-semibold text-[#18372B]">
                      {item.issuer.name}
                    </p>
                    {item.platform && (
                      <p className="text-xs text-[#626760]">{item.platform}</p>
                    )}
                  </div>
                </div>

                <h3 className="mb-4 text-base font-semibold leading-snug text-[#18372B]">
                  {item.name}
                </h3>

                <p className="mb-2 text-xs text-[#626760]">{text.skills}</p>
                <ul className="mb-5 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => {
                    const label =
                      typeof skill === "string" ? skill : skill[language]
                    return (
                      <li
                        key={label}
                        className="rounded-md bg-[#E4EADF] px-2 py-1 text-[11px] font-mono text-[#18372B]"
                      >
                        {label}
                      </li>
                    )
                  })}
                </ul>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${text.verify} : ${item.name}`}
                    className="mt-auto inline-flex items-center gap-1 self-start text-sm font-medium text-[#3F6A4A] hover:text-[#18372B] after:absolute after:inset-0"
                  >
                    {text.verify}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Certifications