import { useLanguage } from "../context/LanguageContext"
import Reveal from "./Reveal"

function Expertise() {
  const { t } = useLanguage()

  return (
    <section
      id="expertise"
      className="px-6 md:px-12 lg:px-20 py-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.expertise.items.map((item, index) => (
          <Reveal key={item.number} delay={index * 120}>
            <div className="group relative border-t border-[#D7D7CF] pt-4">
              {/* Ligne verte qui se dessine au survol */}
              <span className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-[#527B5C] transition-transform duration-500 group-hover:scale-x-100" />

              <span className="block text-[11px] font-mono text-[#626760] mb-2">
                {item.number}
              </span>
              <h3 className="text-base font-semibold text-[#18372B] mb-1 transition-transform duration-300 group-hover:translate-x-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#626760]">{item.skills}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Expertise