import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

// Ordre des liens = ordre des sections dans App.jsx
const SECTIONS = [
  "about",
  "experience",
  "education",
  "skills",
  "certifications",
  "projects",
  "papers",
]

function Navbar() {
  const { language, toggleLanguage, t } = useLanguage()
  const [active, setActive] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pill, setPill] = useState(null)
  const progressRef = useRef(null)
  const listRef = useRef(null)

  // Section active + barre de progression pendant le scroll
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      progressRef.current.style.transform = `scaleX(${progress})`

      const existing = SECTIONS.filter((id) => document.getElementById(id))
      const passed = existing.filter(
        // 120 px : juste sous la Navbar fixe
        (id) => document.getElementById(id).getBoundingClientRect().top <= 120
      )
      // Tout en bas de la page, la dernière section est active
      const atBottom = max > 0 && window.scrollY >= max - 4
      setActive((atBottom ? existing.at(-1) : passed.at(-1)) ?? null)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  // La pastille se place derrière le lien actif
  useLayoutEffect(() => {
    const list = listRef.current
    const place = () => {
      const link = list.querySelector('[aria-current="true"]')
      setPill(link && { left: link.offsetLeft, width: link.offsetWidth })
    }

    place()
    const observer = new ResizeObserver(place)
    observer.observe(list)
    return () => observer.disconnect()
  }, [active, language])

  // La touche Échap ferme le menu mobile
  useEffect(() => {
    if (!menuOpen) return
    const close = (event) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [menuOpen])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-[#F3F1EB]/95 backdrop-blur">
        <nav className="flex h-[70px] items-center justify-between gap-4 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-xl font-bold tracking-[-0.02em] text-[#18372B] whitespace-nowrap"
          >
            Khadija Baddouj
          </a>

          {/* Liens ordinateur */}
          <div
            ref={listRef}
            className="relative hidden min-[1180px]:flex items-center whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              style={{
                width: pill?.width ?? 0,
                transform: `translateX(${pill?.left ?? 0}px)`,
              }}
              className={`absolute left-0 top-0 h-full rounded-full bg-[#18372B] transition-all duration-300 ease-out motion-reduce:transition-none ${
                pill ? "opacity-100" : "opacity-0"
              }`}
            />
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors duration-300 ${
                  active === id
                    ? "text-[#F3F1EB]"
                    : "text-[#565B54] hover:text-[#18372B]"
                }`}
              >
                {t.nav[id]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === "fr" ? "Switch to English" : "Passer en français"}
              className="flex h-10 items-center gap-2 rounded-full border border-[#D7D7CF] px-4 text-sm font-mono cursor-pointer hover:bg-[#E9E8E1] transition"
            >
              {["fr", "en"].map((lang) => (
                <span
                  key={lang}
                  className={
                    language === lang
                      ? "font-bold text-[#18372B]"
                      : "text-[#626760]"
                  }
                >
                  {lang.toUpperCase()}
                </span>
              ))}
            </button>

            {/* Bouton menu mobile et tablette */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#18372B] cursor-pointer hover:bg-[#E9E8E1] transition min-[1180px]:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Progression de lecture */}
        <div className="h-px bg-[#A9B5AB]">
          <div
            ref={progressRef}
            className="h-0.5 origin-left bg-[#527B5C]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Menu mobile et tablette */}
        {menuOpen && (
          <div className="absolute left-0 top-full max-h-[calc(100dvh-71px)] w-full overflow-y-auto bg-[#F3F1EB] px-6 pb-6 pt-2 shadow-xl md:px-12 min-[1180px]:hidden">
            {SECTIONS.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-baseline gap-4 border-b border-[#D7D7CF] py-3.5 text-lg ${
                  active === id
                    ? "font-bold text-[#18372B]"
                    : "text-[#565B54]"
                }`}
              >
                <span className="text-xs font-mono font-normal text-[#626760]">
                  0{index + 1}
                </span>
                {t.nav[id]}
                {active === id && (
                  <span className="ml-auto h-2 w-2 self-center rounded-full bg-[#527B5C]" />
                )}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Réserve la place de la Navbar fixe en haut de page */}
      <div className="h-24" />
    </>
  )
}

export default Navbar