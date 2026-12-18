
import { useLanguage } from "../context/LanguageContext"
import { ArrowUpRight, Download } from "lucide-react"

function DataVisual() {
  const bars = [25, 38, 31, 48, 42, 55, 63, 58, 78, 86]

  return (
    <div className="relative bg-[#18372B] rounded-2xl p-6 md:p-8 text-white shadow-xl overflow-hidden">
      
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-mono text-[#B8CDBB]">
          FIG. 01
        </span>
        <span className="text-[9px] font-mono text-[#B8CDBB]">
          DONNÉES ILLUSTRATIVES
        </span>
      </div>

      <h3 className="text-xl font-semibold mb-8">
        Du signal à l'insight
      </h3>

      <div className="relative h-48 border-b border-[#496353]">
        
        <div className="absolute inset-0 flex flex-col justify-between">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="border-t border-[#496353]/50 w-full"
            />
          ))}
        </div>

        <div className="absolute inset-0 flex items-end justify-around gap-2 px-2">
          {bars.map((height, index) => (
            <div
              key={index}
              className="flex-1 bg-[#476858]/70 rounded-t-sm"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <svg
          viewBox="0 0 300 150"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          <polyline
            points="5,125 30,118 55,123 80,92 105,99 130,80 155,88 180,55 205,61 230,44 255,48 280,20"
            fill="none"
            stroke="#B9D99C"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="280" cy="20" r="3.5" fill="#D4EBAF" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-6 text-[9px] font-mono text-[#B8CDBB]">
        <span>01 / EXPLORER</span>
        <span className="text-center">02 / MODÉLISER</span>
        <span className="text-right">03 / RESTITUER</span>
      </div>
    </div>
  )
}

function Hero() {
  const { t, language } = useLanguage()

  return (
    <section
      id="home"
      className="min-h-0 flex items-center px-6 md:px-12 lg:px-20 py-1"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT CONTENT */}

        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#527B5C]" />
            <p className="text-[10px] tracking-[0.18em] font-mono text-[#526057] uppercase">
              {t.hero.eyebrow}
            </p>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[58px] leading-[1.08] tracking-[-0.045em] font-bold text-[#18372B] mb-6">
            {t.hero.headline}
          </h1>

          <p className="text-base md:text-lg leading-relaxed text-[#626760] max-w-xl mb-8">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#18372B] text-white px-5 py-3 rounded-md text-sm font-medium hover:bg-[#294B3B] transition"
            >
              {t.hero.projectsButton}
              <ArrowUpRight size={16} />
            </a>

        

            <a
                href={language === "fr" ? "/cv-fr.pdf" : "/cv-en.pdf"}
                download
                className="inline-flex items-center gap-2 border border-[#D7D7CF] text-[#18372B] px-5 py-3 rounded-md text-sm font-medium hover:bg-[#E9E8E1] transition"
                >
                <Download size={16} />
                {t.hero.cvButton}
            </a>
          </div>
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
