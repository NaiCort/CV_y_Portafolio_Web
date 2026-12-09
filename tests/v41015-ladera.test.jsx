import fs from "node:fs"
import path from "node:path"
import { useState } from "react"
import { describe, expect, it, vi } from "vitest"
import BrewTimer from "../src/giros/cafe/components/BrewTimer"
import { GUIAS } from "../src/giros/cafe/data/guias"
import { LOTES } from "../src/giros/cafe/data/lotes"
import { curvaPreparacion, estadoCorte, scaled } from "../src/giros/cafe/state/guia"
import { advance, button, click, render } from "./helpers"

// V4.10.15: corte del método sincronizado con el temporizador, tono opcional y fuentes recortadas.
const raiz = path.resolve(import.meta.dirname, "..")
// Windows working copies use CRLF; normalize so the checks match on every machine.
const css = fs
  .readFileSync(path.join(raiz, "src/giros/cafe/cafe.css"), "utf8")
  .replace(/\r\n/g, "\n")
const porId = (id) => GUIAS.find((guia) => guia.id === id)

describe("V4.10.15: modelo del corte de preparación", () => {
  it("cada método tiene un cuadro por segundo y fracciones entre 0 y 1", () => {
    for (const guia of GUIAS) {
      for (let tazas = 1; tazas <= guia.tazas.max; tazas += 1) {
        const cuadros = curvaPreparacion(guia, scaled(guia, tazas))
        expect(cuadros).toHaveLength(guia.fin + 1)
        for (const cuadro of cuadros) {
          for (const valor of Object.values(cuadro)) {
            if (typeof valor === "number") {
              expect(valor).toBeGreaterThanOrEqual(0)
              expect(valor).toBeLessThanOrEqual(1)
            }
          }
        }
      }
    }
  })

  it("en los goteros no se pierde agua: lo de arriba más lo de abajo más lo retenido es lo vertido", () => {
    for (const id of ["v60", "chemex"]) {
      const guia = porId(id)
      const receta = scaled(guia, guia.tazas.base)
      const cuadros = curvaPreparacion(guia, receta)
      const final = cuadros.at(-1)
      const retenido = (2 * receta.cafe) / receta.agua
      expect(final.arriba + final.abajo + retenido).toBeCloseTo(1, 5)
      // Al terminar casi todo el café está abajo y ya no escurre.
      expect(final.abajo).toBeGreaterThan(0.8)
      expect(final.escurre).toBe(false)
      // El cono se llena durante los vertidos y nunca se desborda.
      expect(Math.max(...cuadros.map((c) => c.arriba))).toBeGreaterThan(0.15)
    }
  })

  it("los cambios del dibujo caen en los segundos de los pasos", () => {
    const prensa = porId("prensa")
    const cp = curvaPreparacion(prensa, scaled(prensa, 1))
    expect(cp[239].capa).toBe(true)
    expect(cp[240].capa).toBe(false)
    expect(cp[269].embolo).toBe(0)
    expect(cp[300].embolo).toBe(1)
    expect(cp[0].vertiendo).toBe(true)
    expect(cp[60].vertiendo).toBe(false)

    const moka = porId("moka")
    const cm = curvaPreparacion(moka, scaled(moka, 1))
    expect(cm[149]).toMatchObject({ abajo: 1, arriba: 0, sale: false, fuego: 1 })
    expect(cm[150].sale).toBe(true)
    expect(cm[180].fuego).toBe(0.5)
    expect(cm[210].fuego).toBe(0)
    expect(cm[240].arriba).toBeCloseTo(0.85)
  })

  it("interpola entre segundos y respeta los extremos", () => {
    const cuadros = [
      { arriba: 0, vertiendo: true },
      { arriba: 1, vertiendo: false },
    ]
    expect(estadoCorte(cuadros, 0.25)).toEqual({ arriba: 0.25, vertiendo: true })
    expect(estadoCorte(cuadros, 9)).toEqual({ arriba: 1, vertiendo: false })
    expect(estadoCorte(cuadros, -1)).toEqual({ arriba: 0, vertiendo: true })
  })
})

describe("V4.10.15: corte y tono en el temporizador", () => {
  it("dibuja el corte de cada método sin chorro antes de iniciar y con chorro al verter", async () => {
    vi.useFakeTimers()
    const guia = porId("v60")
    await render(<BrewTimer guia={guia} receta={scaled(guia, 1)} />)
    const figura = document.querySelector(".l-corte")
    expect(figura.querySelector("svg").getAttribute("aria-hidden")).toBe("true")
    expect(figura.textContent).toContain(guia.corte.nota)
    expect(document.querySelector(".l-corte-chorro")).toBeNull()
    await click(button("Iniciar temporizador"))
    expect(document.querySelector(".l-corte-chorro")).not.toBeNull()
    // Al minuto ya se vertió el segundo paso y el café escurre a la jarra.
    await advance(60000)
    expect(document.querySelector(".l-corte-chorro")).toBeNull()
    expect(document.querySelector(".l-corte-gota")).not.toBeNull()
  })

  it("el tono está apagado de inicio y solo suena si se enciende", async () => {
    vi.useFakeTimers()
    const tonos = []
    class Contexto {
      state = "running"
      currentTime = 0
      destination = {}
      createOscillator() {
        const oscilador = {
          frequency: { value: 0 },
          connect: (destino) => destino,
          start: () => tonos.push(oscilador.frequency.value),
          stop() {},
        }
        return oscilador
      }
      createGain() {
        const rampa = () => {}
        return {
          gain: {
            setValueAtTime: rampa,
            linearRampToValueAtTime: rampa,
            exponentialRampToValueAtTime: rampa,
          },
          connect: (destino) => destino,
        }
      }
    }
    vi.stubGlobal("AudioContext", Contexto)
    try {
      const guia = porId("v60")
      const receta = scaled(guia, 1)
      function ConTono() {
        const [sonido, setSonido] = useState(false)
        return <BrewTimer guia={guia} receta={receta} sonido={sonido} onSonido={setSonido} />
      }
      await render(<ConTono />)
      expect(button("Tono en cada paso").getAttribute("aria-pressed")).toBe("false")
      await click(button("Iniciar temporizador"))
      await advance(50000)
      expect(tonos).toEqual([])
      await click(button("Tono en cada paso"))
      expect(button("Tono en cada paso").getAttribute("aria-pressed")).toBe("true")
      await advance(30000)
      expect(tonos).toEqual([880])
      await advance(30000)
      expect(tonos).toEqual([880, 880])
      await advance(80000)
      expect(tonos).toEqual([880, 880, 660, 990])
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it("con movimiento reducido los niveles cambian sin transición y el goteo queda quieto", () => {
    const reducido = css.slice(
      css.lastIndexOf("@media (prefers-reduced-motion: reduce) {\n  .l-timer-bar"),
    )
    expect(reducido).toMatch(/\.l-corte-nivel,[\s\S]*transition: none/)
    expect(reducido).toMatch(/\.l-corte-gota \{\s*animation: none/)
  })
})

describe("V4.10.15: fuentes recortadas", () => {
  it("Ladera carga sus fuentes nuevas, más ligeras, con los ejes que usa", () => {
    const sans = path.join(raiz, "public/cafe/archivo-ladera.woff2")
    const serif = path.join(raiz, "public/cafe/source-serif-4-ladera.woff2")
    expect(fs.statSync(sans).size).toBeLessThan(60_000)
    expect(fs.statSync(serif).size).toBeLessThan(80_000)
    expect(fs.existsSync(path.join(raiz, "public/cafe/archivo-latin.woff2"))).toBe(false)
    expect(css).toContain('url("/cafe/archivo-ladera.woff2")')
    expect(css).toMatch(/font-weight: 400 800;\s*font-stretch: 62% 100%/)
    expect(css).toContain('url("/cafe/source-serif-4-ladera.woff2")')
  })
})

describe("V4.10.15: bolsa en Blender", () => {
  it("hay un render ligero por lote, en dos tamaños", () => {
    for (const lote of LOTES) {
      for (const ancho of [360, 720]) {
        const archivo = path.join(raiz, `public/cafe/bolsa/bolsa-${lote.id}-${ancho}.webp`)
        expect(fs.statSync(archivo).size).toBeLessThan(30_000)
      }
    }
    const componente = fs.readFileSync(
      path.join(raiz, "src/giros/cafe/components/BolsaRecoger.jsx"),
      "utf8",
    )
    expect(componente).toContain("no es una foto")
  })
})
