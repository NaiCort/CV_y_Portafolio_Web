import { existsSync, readFileSync } from "node:fs"
import { afterEach, describe, expect, it, vi } from "vitest"
import Respira from "../src/giros/psicologo/components/Respira"
import { advance, button, click, render } from "./helpers"

// V4.10.12: «Respira conmigo» con dos ritmos documentados, cambio de tema en tres tiempos y la
// lámpara de Neblina fuera del párrafo.
const css = readFileSync("src/giros/psicologo/psicologo.css", "utf8")
const app = readFileSync("src/giros/psicologo/PsicologoApp.jsx", "utf8")
const figura = () => document.querySelector(".p-respira-figura")
const estado = () => document.querySelector(".p-respira-estado").textContent
const radio = (nombre) =>
  [...document.querySelectorAll(".p-respira-ritmos label")]
    .find((l) => l.textContent.startsWith(nombre))
    .querySelector("input")

afterEach(() => vi.useRealTimers())

describe("V4.10.12: «Respira conmigo» con dos ritmos", () => {
  it("la exhalación larga es la predeterminada: 4 y 6 s, seis veces (60 s)", async () => {
    vi.useFakeTimers()
    await render(<Respira />)
    expect(radio("Exhalación larga").checked).toBe(true)
    await click(button("Empezar"))
    expect(estado()).toBe("Inhala. Respiración 1 de 6.")
    await advance(59_000)
    expect(estado()).toBe("Exhala. Respiración 6 de 6.")
    await advance(1000)
    expect(estado()).toBe("Terminaste el minuto. Puedes repetirlo cuando quieras.")
  })

  it("la cuadrada sostiene y hace pausa, 4 s cada fase, cuatro veces (64 s)", async () => {
    vi.useFakeTimers()
    await render(<Respira />)
    await click(radio("Cuadrada"))
    await click(button("Empezar"))
    expect(document.querySelector(".p-respira-ritmos").disabled).toBe(true)
    const fases = []
    for (let i = 0; i < 4; i++) {
      fases.push([figura().dataset.fase, figura().style.getPropertyValue("--p-dur")])
      await advance(4000)
    }
    expect(fases).toEqual([
      ["inhala", "4s"],
      ["sostiene", "4s"],
      ["exhala", "4s"],
      ["pausa", "4s"],
    ])
    expect(estado()).toBe("Inhala. Respiración 2 de 4.")
    await advance(47_000)
    expect(estado()).toBe("Pausa. Respiración 4 de 4.")
    await advance(1000)
    expect(estado()).toMatch(/^Terminaste el minuto/)
    expect(document.querySelector(".p-respira-ritmos").disabled).toBe(false)
  })

  it("lleva el aviso de seguridad y la figura se queda quieta al sostener", async () => {
    await render(<Respira />)
    expect(document.querySelector(".p-respira-aviso").textContent).toMatch(
      /sin forzar: si te mareas o te falta el aire/,
    )
    expect(css).toMatch(
      /\[data-fase="inhala"\] \.p-respira-disco,\s*\.p-respira-figura\[data-fase="sostiene"\] \.p-respira-disco \{\s*opacity: 1;\s*transform: scale\(1\);/,
    )
    expect(css).toMatch(
      /\[data-fase="exhala"\] \.p-respira-disco,\s*\.p-respira-figura\[data-fase="pausa"\] \.p-respira-disco \{/,
    )
  })
})

describe("V4.10.12: cambio de tema en tres tiempos", () => {
  it("cubre en 450 ms, sostiene 300 ms y descubre en 450 ms", () => {
    expect(app).toMatch(/const CUBRE = 450\s+const SOSTIENE = 300\s+const DESCUBRE = 450/)
    expect(css).toMatch(/\.psi-velo \{[^}]*animation: p-velo-cubre 450ms/)
    expect(css).toMatch(/circle\(0 at var\(--velo-x, 100%\) var\(--velo-y, 0\)\)/)
  })

  it("cada tema se despide a su manera", () => {
    expect(css).toMatch(
      /\.psi-velo-sala\[data-fase="descubre"\] \{\s*animation: p-velo-aclara 450ms/,
    )
    expect(css).toMatch(/\.psi-velo-neblina\[data-fase="descubre"\] \{[^}]*mask-image/)
    expect(css).toMatch(
      /\.psi-velo-cuaderno\[data-fase="descubre"\] \{[^}]*animation: p-velo-hoja 450ms/,
    )
  })

  it("la investigación que respalda los tiempos está en docs", () => {
    expect(existsSync("docs/INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md")).toBe(true)
  })
})

describe("V4.10.12: lámpara de Neblina fuera del párrafo", () => {
  it("amplía la foto en pantallas anchas y muestra solo muro en las angostas", () => {
    expect(css).toMatch(
      /@media \(min-width: 900px\) \{\s*\.psi-neblina \.p-respira-fondo \{\s*transform: scale\(1\.5\);/,
    )
    expect(css).toMatch(
      /@media \(max-width: 899px\) \{\s*\.psi-neblina \.p-respira-fondo \{\s*object-position: 12% 50%;/,
    )
  })
})
