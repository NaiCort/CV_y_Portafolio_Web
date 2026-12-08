import { readFileSync } from "node:fs"
import { act } from "react"
import { MemoryRouter } from "react-router-dom"
import { afterEach, describe, expect, it, vi } from "vitest"
import PsicologoApp from "../src/giros/psicologo/PsicologoApp"
import { HONORARIOS } from "../src/giros/psicologo/data/consultorio"
import { PORTADAS, archivoFuente } from "../src/giros/psicologo/portadas"
import { precargarPortada } from "../src/rutasDemo"
import useEncabezadoAlBajar from "../src/hooks/useEncabezadoAlBajar"
import { button, click, render } from "./helpers"

// V4.10.11: encabezado que acompaña al bajar (DEC-044), selector de tema dentro de él, «Agenda»
// en la primera pantalla del teléfono y la línea de cómo se paga en Honorarios.
const css = readFileSync("src/giros/psicologo/psicologo.css", "utf8")

function Encabezado({ menuAbierto = false }) {
  const ref = useEncabezadoAlBajar({ menuAbierto })
  return <header ref={ref}>Encabezado</header>
}

const conAncho = (telefono) => {
  const original = window.matchMedia
  window.matchMedia = vi.fn((query) => ({
    matches: query === "(max-width: 640px)" ? telefono : false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
  return () => (window.matchMedia = original)
}

const bajarA = async (y) => {
  window.scrollY = y
  await act(async () => {
    window.dispatchEvent(new Event("scroll"))
    await new Promise((listo) => requestAnimationFrame(listo))
  })
}

const encabezado = () => document.querySelector("header")

describe("V4.10.11: useEncabezadoAlBajar", () => {
  let restaurar
  afterEach(() => {
    restaurar?.()
    window.scrollY = 0
  })

  it("en el teléfono se esconde al bajar y vuelve al subir 8 px", async () => {
    restaurar = conAncho(true)
    await render(<Encabezado />)
    await bajarA(600)
    expect(encabezado().hasAttribute("data-oculto")).toBe(true)
    expect(encabezado().hasAttribute("data-despegado")).toBe(true)
    await bajarA(595)
    expect(encabezado().hasAttribute("data-oculto")).toBe(true)
    await bajarA(587)
    expect(encabezado().hasAttribute("data-oculto")).toBe(false)
    await bajarA(0)
    expect(encabezado().hasAttribute("data-despegado")).toBe(false)
  })

  it("con el menú abierto no se esconde", async () => {
    restaurar = conAncho(true)
    await render(<Encabezado menuAbierto />)
    await bajarA(900)
    expect(encabezado().hasAttribute("data-oculto")).toBe(false)
  })

  it("en pantallas anchas siempre se ve", async () => {
    restaurar = conAncho(false)
    await render(<Encabezado />)
    await bajarA(1200)
    expect(encabezado().hasAttribute("data-oculto")).toBe(false)
  })
})

describe("V4.10.11: encabezado de Psicólogo", () => {
  it("lleva el selector de tema, «Agenda» corta y el CSS pegado bajo la barra de demo", async () => {
    localStorage.setItem("demo-psicologo-theme", "sala")
    await render(
      <MemoryRouter>
        <PsicologoApp />
      </MemoryRouter>,
    )
    const cabecera = document.querySelector(".p-cabecera")
    expect(cabecera.querySelector(".p-temas")).not.toBeNull()
    expect(document.querySelectorAll(".demo-theme-switcher")).toHaveLength(1)
    const cta = cabecera.querySelector(".p-cabecera-cta")
    expect(cta.getAttribute("aria-label")).toBe("Agenda una llamada")
    expect(cta.querySelector(".p-cta-corta").textContent).toBe("Agenda")
    await click(button("Tema Neblina"))
    expect(document.querySelector(".psi-neblina .p-cabecera .p-temas")).not.toBeNull()
    expect(css).toMatch(/\.p-cabecera \{\s*position: sticky;\s*top: 44px;/)
    expect(css).toMatch(/:root:has\(\.psi-raiz\) \{\s*scroll-padding-top: 120px;/)
  })

  it("Honorarios dice cómo se paga", async () => {
    localStorage.setItem("demo-psicologo-theme", "cuaderno")
    await render(
      <MemoryRouter>
        <PsicologoApp />
      </MemoryRouter>,
    )
    expect(document.querySelector("#honorarios .p-incluye").textContent).toBe(HONORARIOS.incluye)
    expect(HONORARIOS.incluye).toMatch(/sin paquetes|no hay paquetes/)
  })
})

describe("V4.10.11: fuentes de Cuaderno precargadas", () => {
  const fuentes = () => [...document.head.querySelectorAll('link[rel="preload"][as="font"]')]
  afterEach(() => fuentes().forEach((l) => l.remove()))

  it("al entrar a /psicologo con Cuaderno pide sus dos fuentes, las mismas de @font-face", () => {
    localStorage.setItem("demo-psicologo-theme", "cuaderno")
    precargarPortada("/psicologo")
    const enlaces = fuentes()
    expect(enlaces.map((l) => l.getAttribute("href"))).toEqual(
      PORTADAS.cuaderno.fuentes.map(archivoFuente),
    )
    for (const enlace of enlaces) {
      expect(enlace.getAttribute("crossorigin")).toBe("")
      expect(enlace.getAttribute("type")).toBe("font/woff2")
      expect(css).toContain(`url("${enlace.getAttribute("href")}")`)
    }
  })

  it("no pide fuentes con Sala ni con Neblina", () => {
    for (const tema of ["sala", "neblina"]) {
      localStorage.setItem("demo-psicologo-theme", tema)
      precargarPortada("/psicologo")
    }
    expect(fuentes()).toHaveLength(0)
    document.head.querySelectorAll('link[rel="preload"]').forEach((l) => l.remove())
  })
})
