import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Coffee, Trophy } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import { journey } from "../data/journey"

// Dimensions du graphique (unités du viewBox SVG)
const WIDTH = 400
const BASE = 170
const BAR_WIDTH = 46
const HEIGHTS = [28, 48, 70, 90, 112, 132]
const COLUMN = WIDTH / HEIGHTS.length
const LAST = HEIGHTS.length - 1

const points = HEIGHTS.map((height, index) => ({
  x: COLUMN * index + COLUMN / 2,
  y: BASE - height,
}))

const linePath = points
  .map((p, index) => `${index === 0 ? "M" : "L"}${p.x},${p.y}`)
  .join(" ")

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

function DataVisual() {
  const { language } = useLanguage()
  const content = journey[language]
  const { title, hint, previous, next, groups, steps } = content

  // reached : dernière étape dessinée (-1 = rien)
  const [reached, setReached] = useState(() =>
    prefersReducedMotion() ? LAST : -1
  )
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)

  // Les étapes apparaissent une par une à l'ouverture
  useEffect(() => {
    if (reached >= LAST) return
    const timer = setTimeout(
      () => setReached(reached + 1),
      reached === -1 ? 300 : 800
    )
    return () => clearTimeout(timer)
  }, [reached])

  const active = hovered ?? selected ?? Math.max(reached, 0)
  const step = steps[active]
  const finished = reached === LAST

  // Un clic sur une catégorie montre sa dernière étape
  const selectGroup = (group) => {
    setReached(LAST)
    setHovered(null)
    setSelected(steps.findLastIndex((item) => item.group === group))
  }

  // Les flèches passent à l'étape précédente ou suivante
  const move = (direction) => {
    setReached(LAST)
    setHovered(null)
    setSelected((active + direction + steps.length) % steps.length)
  }

  const arrowClass =
    "flex h-8 w-8 items-center justify-center rounded-full bg-[#D4EBAF] text-[#18372B] cursor-pointer transition hover:bg-white"

  return (
    <div className="relative bg-[#18372B] rounded-2xl p-6 md:px-8 text-white shadow-xl">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>

      {/* Étape affichée */}
      <div className="flex items-center gap-4 rounded-xl bg-[#21463A] px-4 py-3">
        <span className="text-2xl font-bold text-[#D4EBAF]">{step.year}</span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{step.name}</span>
          <span className="block text-xs text-[#B8CDBB]">{step.detail}</span>
        </span>
      </div>

      <div className="relative mt-4">
        {/* Aide et flèches, dans l'espace libre au-dessus des barres */}
        <div className="absolute left-0 top-0 z-10 flex items-center gap-2">
          <button
            type="button"
            aria-label={previous}
            onClick={() => move(-1)}
            className={arrowClass}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={next}
            onClick={() => move(1)}
            className={arrowClass}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <span className="ml-1 text-xs text-[#D5E0D6]">{hint}</span>
        </div>

        <svg
          viewBox={`0 0 ${WIDTH} 192`}
          className="block w-full h-auto overflow-visible"
          role="img"
          aria-label={steps
            .map((item) => `${item.year} : ${item.name}, ${item.detail}`)
            .join(". ")}
          onPointerLeave={() => setHovered(null)}
        >
          <line x1="0" x2={WIDTH} y1={BASE} y2={BASE} stroke="#496353" />

          {/* Barres */}
          {points.map((p, index) => (
            <rect
              key={index}
              x={p.x - BAR_WIDTH / 2}
              y={p.y}
              width={BAR_WIDTH}
              height={BASE - p.y}
              rx="4"
              fill={
                index === active
                  ? "#7FAE8F"
                  : steps[index].group === step.group
                    ? "#4C7560"
                    : "#335445"
              }
              className="motion-reduce:transition-none"
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transform: `scaleY(${index <= reached ? 1 : 0})`,
                transition: "transform 700ms ease-out, fill 300ms",
              }}
            />
          ))}

          {/* Courbe qui avance d'étape en étape */}
          <path
            d={linePath}
            pathLength="1"
            fill="none"
            stroke="#B9D99C"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="motion-reduce:transition-none"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: 1 - Math.max(reached, 0) / LAST,
              opacity: reached >= 1 ? 1 : 0,
              transition: "stroke-dashoffset 800ms linear, opacity 100ms",
            }}
          />

          {points.map((p, index) => (
            <circle
              key={index}
              cx={p.x}
              cy={p.y}
              r={index === active ? 6 : 4}
              fill="#D4EBAF"
              className="motion-reduce:transition-none"
              style={{
                opacity: index <= reached ? 1 : 0,
                transition: "opacity 300ms 500ms",
              }}
            />
          ))}

          {/* Trophée au sommet */}
          <g
            className="motion-reduce:transition-none"
            style={{
              opacity: finished ? 1 : 0,
              transform: finished ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 400ms 800ms, transform 400ms 800ms",
            }}
          >
            <Trophy
              x={points[LAST].x - 11}
              y={points[LAST].y - 34}
              width="22"
              height="22"
              color="#D4EBAF"
            />
          </g>

          {/* Années */}
          {points.map((p, index) => (
            <text
              key={index}
              x={p.x}
              y={BASE + 18}
              textAnchor="middle"
              fontSize="11"
              fontWeight={index === active ? 700 : 400}
              fill={index === active ? "#D4EBAF" : "#B8CDBB"}
            >
              {steps[index].year}
            </text>
          ))}

          {/* Zones de survol : toute la hauteur de chaque colonne */}
          {points.map((p, index) => (
            <rect
              key={index}
              x={COLUMN * index}
              y="0"
              width={COLUMN}
              height="192"
              fill="transparent"
              className="cursor-pointer"
              onPointerEnter={() => setHovered(index)}
              onPointerDown={() => {
                setReached(LAST)
                setSelected(index)
              }}
            />
          ))}
        </svg>
      </div>

      {/* Catégories cliquables */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {groups.map((label, group) => {
          const isActive = step.group === group
          return (
            <button
              key={label}
              type="button"
              aria-pressed={isActive}
              onClick={() => selectGroup(group)}
              className={`border-t-2 pt-3 text-left text-xs sm:text-sm font-medium cursor-pointer transition-colors duration-300 hover:text-white ${
                isActive
                  ? "border-[#B9D99C] text-[#D4EBAF]"
                  : "border-[#496353] text-[#B8CDBB]"
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Conclusion, une fois la courbe terminée */}
      <a
        href="mailto:khadija.baddouj2@gmail.com"
        className="group mt-4 flex items-center gap-4 rounded-xl bg-[#D4EBAF] px-4 py-2.5 text-[#18372B] hover:bg-white motion-reduce:transition-none"
        style={{
          opacity: finished ? 1 : 0,
          transform: finished ? "translateY(0)" : "translateY(12px)",
          visibility: finished ? "visible" : "hidden",
          transition: finished
            ? "opacity 500ms 1300ms, transform 500ms 1300ms, background-color 200ms"
            : "none",
        }}
      >
        <Coffee
          size={24}
          aria-hidden="true"
          className="shrink-0 transition-transform motion-reduce:transition-none group-hover:-rotate-12"
        />
        <span>
          <span className="block text-sm font-bold leading-snug">
            {content.verdict}
          </span>
          <span className="block text-xs">{content.verdictNote}</span>
        </span>
      </a>
    </div>
  )
}

export default DataVisual