import fs from "node:fs"
import path from "node:path"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { describe, expect, it } from "vitest"
import CafeApp from "../src/giros/cafe/CafeApp"
import GimnasioApp from "../src/giros/gimnasio/GimnasioApp"
import { render } from "./helpers"

// V4.12.5: arreglos pequeños que encontraron Unlighthouse e impeccable (docs/ESTADO_V4.12.5.md).
const raiz = path.resolve(import.meta.dirname, "..")
const leer = (f) => fs.readFileSync(path.join(raiz, f), "utf8")

const renderEn = (ruta, prefijo, App) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path={`${prefijo}/*`} element={<App />} />
      </Routes>
    </MemoryRouter>,
  )

// Ningún título salta un nivel (de h1 a h3, por ejemplo), en el orden en que aparecen.
function saltos() {
  const niveles = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => ({
    nivel: Number(h.tagName[1]),
    texto: h.textContent.trim().slice(0, 40),
  }))
  return niveles.filter((h, i) => i > 0 && h.nivel > niveles[i - 1].nivel + 1)
}

describe("V4.12.5: títulos sin saltos de nivel", () => {
  it("Ladera, Origen: cada ficha de finca es h2 bajo el h1 de la página", async () => {
    await renderEn("/cafe/origen", "/cafe", CafeApp)
    expect(document.querySelector("h1").textContent.trim()).toBe("Origen")
    expect(document.querySelectorAll("h2.l-sheet-title").length).toBeGreaterThan(0)
    expect(saltos()).toEqual([])
  })

  it("Ladera, Inicio: la ficha de la semana sigue siendo h3 bajo su sección", async () => {
    await renderEn("/cafe", "/cafe", CafeApp)
    expect(document.querySelector("h3.l-sheet-title")).toBeTruthy()
    expect(saltos()).toEqual([])
  })

  it("Brío, Planes: las tarjetas de cada plan son h2 bajo el h1", async () => {
    await renderEn("/gimnasio/planes", "/gimnasio", GimnasioApp)
    expect(document.querySelectorAll(".b-plan-cabeza h2")).toHaveLength(3)
    expect(saltos()).toEqual([])
  })

  it("Brío, Inicio: las mismas tarjetas siguen siendo h3 bajo «Planes»", async () => {
    await renderEn("/gimnasio", "/gimnasio", GimnasioApp)
    expect(document.querySelectorAll(".b-plan-cabeza h3")).toHaveLength(3)
  })
})

describe("V4.12.5: Brío no salta al llegar sus tipografías", () => {
  const css = leer("src/giros/gimnasio/gimnasio.css")

  it("Anybody tiene un respaldo medido por cada tramo de font-stretch, de 50 % a 150 %", () => {
    const tramos = [
      ...css.matchAll(
        /font-family: "Brio Titulo Respaldo";[^}]*font-stretch: (\d+)% (\d+)%;\s*size-adjust: [\d.]+%;/g,
      ),
    ].map((m) => [Number(m[1]), Number(m[2])])
    expect(tramos[0][0]).toBe(50)
    expect(tramos.at(-1)[1]).toBe(150)
    // Sin huecos ni encimados entre tramos.
    for (let i = 1; i < tramos.length; i++) expect(tramos[i][0]).toBe(tramos[i - 1][1] + 1)
  })

  it("Public Sans tiene respaldo medido en Arial, normal y negritas", () => {
    expect(css).toMatch(
      /font-family: "Brio Texto Respaldo";[^}]*font-weight: 100 549;\s*size-adjust: 102\.2%;/,
    )
    expect(css).toMatch(
      /font-family: "Brio Texto Respaldo";[^}]*font-weight: 550 900;\s*size-adjust: 99\.5%;/,
    )
  })

  it("las variables de la página y del panel de reserva usan los respaldos", () => {
    const titulo = '--b-titulo: "Brio Titulo", "Brio Titulo Respaldo", "Arial Black", sans-serif;'
    const texto = '--b-texto: "Brio Texto", "Brio Texto Respaldo", system-ui, sans-serif;'
    expect(css.split(titulo)).toHaveLength(3)
    expect(css.split(texto)).toHaveLength(3)
  })
})

describe("V4.12.5: texto legible en Patio 12", () => {
  const css = leer("src/giros/restaurante/restaurante.css")

  it("los nutrimentos de la Carta van a 13 px y «cocina de barrio» a 12 px", () => {
    expect(css).toMatch(/\.r-menu-item \.r-card-nutrients \{[^}]*font-size: 13px;/)
    expect(css).toMatch(/\.r-brand small \{[^}]*font-size: 12px;/)
  })
})

describe("V4.12.5: Speed Insights no cuenta navegadores automatizados", () => {
  it("main.jsx no lo carga con webdriver ni con Lighthouse", () => {
    const main = leer("src/main.jsx")
    expect(main).toContain("!navigator.webdriver")
    expect(main).toContain("!/Lighthouse|HeadlessChrome|PageSpeed/i.test(navigator.userAgent)")
  })
})
