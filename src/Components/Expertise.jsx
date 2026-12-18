import { useLanguage } from "../context/LanguageContext"

function Expertise() {
  const { t } = useLanguage()

  return (
    <section
      id="expertise"
      className="px-6 md:px-12 lg:px-20 py-8 max-w-7xl mx-auto"
    >
      {/*/ En-tête compact */}
      {/*/ En-tête compact */}


      {/* Grille des 3 expertises */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.expertise.items.map((item) => (
          <div
            key={item.number}
            className="border-t border-[#D7D7CF] pt-4"
          >
            <span className="block text-[11px] font-mono text-[#626760] mb-2">
              {item.number}
            </span>
            <h3 className="text-base font-semibold text-[#18372B] mb-1">
              {item.title}
            </h3>
            <p className="text-xs text-[#626760]">
              {item.skills}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Expertise