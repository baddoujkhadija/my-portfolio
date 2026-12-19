import { useEffect, useRef, useState } from "react"
import { useLanguage } from "../context/LanguageContext"
import { art, colors } from "../data/art"
import Reveal from "./Reveal"

const SIZE = 300 // définition de l'analyse, en pixels

// Convertit une couleur RGB en Lab, plus proche de ce que l'œil perçoit
function toLab(r, g, b) {
  const [lr, lg, lb] = [r, g, b].map((value) => {
    const v = value / 255
    return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92
  })
  const f = (v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116)
  const x = f((0.4124 * lr + 0.3576 * lg + 0.1805 * lb) / 0.9505)
  const y = f(0.2126 * lr + 0.7152 * lg + 0.0722 * lb)
  const z = f((0.0193 * lr + 0.1192 * lg + 0.9505 * lb) / 1.089)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}

const palette = colors.map(({ hex }) =>
  toLab(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)))
)

// Associe chaque pixel du tableau à la couleur la plus proche
function classify(image) {
  const canvas = document.createElement("canvas")
  canvas.width = SIZE
  canvas.height = SIZE
  const context = canvas.getContext("2d", { willReadFrequently: true })
  context.drawImage(image, 0, 0, SIZE, SIZE)
  const { data } = context.getImageData(0, 0, SIZE, SIZE)

  return Uint8Array.from({ length: SIZE * SIZE }, (_, pixel) => {
    const lab = toLab(data[pixel * 4], data[pixel * 4 + 1], data[pixel * 4 + 2])
    let best = 0
    let bestDistance = Infinity
    palette.forEach((color, index) => {
      const distance =
        (lab[0] - color[0]) ** 2 +
        (lab[1] - color[1]) ** 2 +
        (lab[2] - color[2]) ** 2
      if (distance < bestDistance) {
        best = index
        bestDistance = distance
      }
    })
    return best
  })
}

function Art() {
  const { language } = useLanguage()
  const text = art[language]

  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [visible, setVisible] = useState(false)
  const imageRef = useRef(null)
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const pixelsRef = useRef(null)

  const active = hovered ?? selected

  // Les barres se dessinent quand elles entrent dans l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(chartRef.current)
    return () => observer.disconnect()
  }, [])

  // Voile clair sur tout ce qui n'est pas de la couleur choisie
  useEffect(() => {
    const image = imageRef.current
    if (active === null || !image.complete || !image.naturalWidth) return

    pixelsRef.current ??= classify(image)
    const context = canvasRef.current.getContext("2d")
    const veil = context.createImageData(SIZE, SIZE)
    pixelsRef.current.forEach((color, pixel) => {
      if (color !== active) veil.data.set([243, 241, 235, 225], pixel * 4)
    })
    context.putImageData(veil, 0, 0)
  }, [active])

  return (
    <section
      id="art"
      className="px-6 md:px-12 lg:px-20 pb-16 max-w-7xl mx-auto"
    >
      {/* Ligne de séparation */}
      <div className="border-t border-[#D7D7CF] mb-6" />

<Reveal className="mb-8">
  <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#18372B]">
    {text.section}
  </h2>
</Reveal>

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
        {/* Tableau */}
        <Reveal>
          <figure className="mx-auto max-w-[400px]">
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <img
                ref={imageRef}
                src="/tableau.jpg"
                alt={text.alt}
                className="block aspect-square w-full"
              />
              <canvas
                ref={canvasRef}
                width={SIZE}
                height={SIZE}
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${
                  active === null ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
            <figcaption className="mt-3 text-sm text-[#626760]">
              {text.caption}
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal delay={100}>
            <h2 className="mb-4 max-w-xl text-3xl font-bold leading-tight tracking-[-0.03em] text-[#18372B]">
              {text.title}
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-[#626760]">
              {text.text}
            </p>
          </Reveal>

          {/* Couleurs du tableau */}
          <div ref={chartRef} onPointerLeave={() => setHovered(null)}>
            <h3 className="text-base font-semibold text-[#18372B]">
              {text.chartTitle}
            </h3>
            <p className="mb-3 text-sm text-[#626760]">{text.hint}</p>

            {colors.map((color, index) => (
              <button
                key={color.hex}
                type="button"
                aria-pressed={selected === index}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHovered(index)
                }}
                onClick={() => {
                  setHovered(null)
                  setSelected(selected === index ? null : index)
                }}
                className={`grid w-full grid-cols-[96px_1fr_40px] items-center gap-3 rounded-md py-1.5 text-left text-sm cursor-pointer transition-opacity duration-300 ${
                  active === null || active === index
                    ? "opacity-100"
                    : "opacity-45"
                }`}
              >
                <span className="text-[#18372B]">{color[language]}</span>
                <span className="h-5">
                  <span
                    className="block h-full origin-left rounded-r transition-transform duration-1000 ease-out motion-reduce:transition-none"
                    style={{
                      backgroundColor: color.hex,
                      width: `${(color.share / colors[0].share) * 100}%`,
                      transform: `scaleX(${visible ? 1 : 0})`,
                      transitionDelay: `${index * 100}ms`,
                    }}
                  />
                </span>
                <span className="text-right font-medium tabular-nums text-[#18372B]">
                  {color.share}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Art