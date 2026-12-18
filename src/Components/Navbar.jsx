
import { useLanguage } from "../context/LanguageContext"

function Navbar() {
  const { language, toggleLanguage, t } = useLanguage()

  return (
    <nav className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-6 max-w-7xl mx-auto">
      <a href="#home" className="text-2xl font-bold text-[#18372B]">
        Khadija baddouj
      </a>

      <div className="hidden md:flex items-center gap-7">
        {Object.entries(t.nav).map(([key, label]) => (
          <a
            key={key}
            href={`#${key}`}
            className="text-sm text-[#626760] hover:text-[#18372B] transition"
          >
            {label}
          </a>
        ))}
      </div>

      <button
        onClick={toggleLanguage}
        className="text-sm font-mono text-[#18372B] border border-[#D7D7CF] rounded-md px-4 py-2 hover:bg-[#E9E8E1] transition"
      >
        {language.toUpperCase()} ↔
      </button>
    </nav>
  )
}

export default Navbar
