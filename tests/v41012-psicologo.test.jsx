import { existsSync, readFileSync } from "node:fs"
import { MemoryRouter } from "react-router-dom"
import { afterEach, describe, expect, it, vi } from "vitest"
import PsicologoApp from "../src/giros/psicologo/PsicologoApp"
import Respira from "../src/giros/psicologo/components/Respira"
import { advance, button, click, enter, render } from "./helpers"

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

// Segunda parte de V4.10.12: lo que quedaba de Psicólogo sin decisión de Ian.
describe("V4.10.12: Cuaderno con dibujos y marcatexto en la palabra clave", () => {
  it("cada sección marca una sola palabra clave y lleva su dibujo al margen", async () => {
    localStorage.setItem("demo-psicologo-theme", "cuaderno")
    await render(
      <MemoryRouter>
        <PsicologoApp />
      </MemoryRouter>,
    )
    const secciones = [...document.querySelectorAll(".psi-cuaderno .p-seccion")]
    const conTitulo = secciones.filter((s) => s.querySelector("h2"))
    expect(conTitulo.length).toBeGreaterThanOrEqual(11)
    for (const s of conTitulo) {
      expect(s.querySelectorAll("h2 mark")).toHaveLength(1)
      const dibujo = s.querySelector(".p-margen .p-dibujo")
      expect(dibujo).not.toBeNull()
      expect(dibujo.getAttribute("aria-hidden")).toBe("true")
      for (const trazo of dibujo.querySelectorAll("path"))
        expect(trazo.getAttribute("pathLength")).toBe("1")
    }
    expect(document.querySelector("#honorarios-titulo mark").textContent).toBe("Honorarios")
  })

  it("el CSS traza el dibujo solo al entrar y deja todo quieto con movimiento reducido", () => {
    expect(css).toMatch(
      /\.psi-cuaderno \.p-visto \.p-dibujo path \{\s*transition: stroke-dashoffset/,
    )
    expect(css).toMatch(/\.psi-cuaderno \.p-seccion h2 mark \{[^}]*box-decoration-break: clone/)
    const reducido = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"))
    expect(reducido).toMatch(
      /\[data-entra\]:not\(\.p-visto\) \.p-dibujo path \{\s*stroke-dashoffset: 0;/,
    )
    expect(reducido).toMatch(
      /\[data-entra\]:not\(\.p-visto\) \.p-adhesiva \{\s*transform: rotate\(-1\.5deg\);/,
    )
  })
})

describe("V4.10.12: Sala, Neblina y detalles comunes", () => {
  it("Sala: grano de papel, bordes en onda y retrato 4:3 en el teléfono", () => {
    expect(css).toMatch(/--p-grano: url\("data:image\/svg\+xml,[^"]*feTurbulence/)
    expect(css).toMatch(/\.psi-sala \.p-papel:not\(#recursos\)::before \{\s*top: -47px;/)
    expect(css).toMatch(/\.psi-sala \.p-arco img \{\s*aspect-ratio: 4 \/ 3;/)
  })

  it("Neblina: la foto de cada pausa se funde arriba y el disco de Respira es bruma", () => {
    expect(css).toMatch(
      /\.psi-neblina \.p-pausa img \{[^}]*mask-image: linear-gradient\(transparent, #000 22%\)/,
    )
    expect(css).toMatch(/\.psi-neblina \.p-respira-disco \{\s*filter: blur\(14px\);/)
  })

  it("la confirmación del formulario traza una palomita y escribe WhatsApp con mayúscula", async () => {
    vi.useFakeTimers()
    localStorage.setItem("demo-psicologo-theme", "sala")
    await render(
      <MemoryRouter>
        <PsicologoApp />
      </MemoryRouter>,
    )
    const contacto = document.querySelector("#contacto")
    await enter(contacto.querySelector("input[autocomplete='given-name']"), "Ana")
    await enter(contacto.querySelector("input[type='tel'], input[inputmode='tel']"), "2281234567")
    await click(contacto.querySelector(".p-check input"))
    await click(button("Enviar", contacto))
    await advance(1000)
    expect(contacto.querySelector(".p-palomita")).not.toBeNull()
    expect(contacto.querySelector(".p-resultado").textContent).toMatch(/por WhatsApp sobre/)
  })
})

// Tercera parte de V4.10.12: lo que Ian aprobó el 8/12/2026 (arco, ilustraciones y fonttools).
describe("V4.10.12: arco que se abre, ilustraciones y fuentes recortadas", () => {
  it("el arco de Sala se abre con el desplazamiento, solo si el navegador puede y sin movimiento reducido", () => {
    expect(css).toMatch(
      /@supports \(animation-timeline: scroll\(\)\) \{\s*@media \(prefers-reduced-motion: no-preference\) \{\s*\.psi-sala \.p-arco img \{/,
    )
    expect(css).toMatch(
      /animation-timeline: auto, scroll\(root\);\s*animation-range:\s*normal,\s*0 60vh;/,
    )
    expect(css).toMatch(/@keyframes p-arco-abre \{\s*to \{\s*border-radius: 24px;\s*scale: 1\.04;/)
  })

  it("«Cómo trabajo» lleva una ilustración por paso, decorativa y dentro del término", async () => {
    for (const tema of ["sala", "neblina", "cuaderno"]) {
      localStorage.setItem("demo-psicologo-theme", tema)
      const { unmount } = await render(
        <MemoryRouter>
          <PsicologoApp />
        </MemoryRouter>,
      )
      const ilus = [...document.querySelectorAll("#como-trabajo .p-pasos dt > svg.p-ilus")]
      expect(ilus).toHaveLength(3)
      for (const svg of ilus) {
        expect(svg.getAttribute("aria-hidden")).toBe("true")
        expect(svg.querySelector(".p-ilus-fondo")).not.toBeNull()
      }
      expect(document.querySelector("#como-trabajo .p-pasos dt").textContent).toBe("En la sesión")
      await unmount()
    }
    // Sala las muestra con su mancha, Neblina sin ella y Cuaderno no las muestra.
    expect(css).toMatch(/\.p-ilus \.p-ilus-fondo,\s*\.psi-cuaderno \.p-ilus \{\s*display: none;/)
    expect(css).toMatch(/\.psi-sala \.p-ilus path\.p-ilus-fondo \{\s*display: inline;/)
    expect(css).toMatch(/\.psi-neblina \.p-ilus \{[^}]*mask-image/)
  })

  it("Literata y Caveat recortadas: más ligeras y Literata de 400 a 700", () => {
    const peso = (f) => readFileSync(`public/psicologo/fuentes/${f}.woff2`).length
    expect(peso("literata-latin")).toBeLessThan(36_000)
    expect(peso("caveat-latin-400")).toBeLessThan(28_000)
    expect(css).toMatch(
      /font-family: "Psi Literata";\s*src: url\("\/psicologo\/fuentes\/literata-latin\.woff2"\) format\("woff2-variations"\);\s*font-weight: 400 700;/,
    )
  })
})
