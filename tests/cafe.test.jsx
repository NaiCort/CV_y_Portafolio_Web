import { MemoryRouter, Route, Routes } from "react-router-dom"
import { describe, expect, it } from "vitest"
import CafeApp from "../src/giros/cafe/CafeApp"
import elEncino from "../src/giros/cafe/data/relieves/el-encino.json"
import laJoya from "../src/giros/cafe/data/relieves/la-joya.json"
import tresPasos from "../src/giros/cafe/data/relieves/tres-pasos.json"
import cerroGordo from "../src/giros/cafe/data/relieves/cerro-gordo.json"
import portada from "../src/giros/cafe/data/relieves/portada.json"
import region from "../src/giros/cafe/data/relieves/region.json"
import { TAMANOS } from "../src/giros/cafe/data/relieves"

const RELIEVES = {
  lotes: {
    "el-encino": elEncino,
    "la-joya": laJoya,
    "tres-pasos": tresPasos,
    "cerro-gordo": cerroGordo,
  },
  portada,
  region,
}
import { LOTES, LOTE_SEMANA } from "../src/giros/cafe/data/lotes"
import { button, click, render } from "./helpers"

const renderCafe = (path = "/cafe") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/cafe/*" element={<CafeApp />} />
      </Routes>
    </MemoryRouter>,
  )

describe("Curvas de nivel de Ladera (V4.10.15: relieve real)", () => {
  it("cada lote tiene el relieve real de su pueblo, una curva cada 25 metros que pasa por su altitud", () => {
    for (const lote of LOTES) {
      const relieve = RELIEVES.lotes[lote.id]
      expect(relieve.pueblo).toBe(lote.municipio)
      const niveles = relieve.lines.map((line) => line.level)
      expect(niveles.length).toBeGreaterThan(4)
      for (let i = 1; i < niveles.length; i++) expect(niveles[i] - niveles[i - 1]).toBe(25)
      expect(niveles[0]).toBeLessThanOrEqual(lote.altitud)
      expect(niveles.at(-1)).toBeGreaterThanOrEqual(lote.altitud - 25)
      // La finca ficticia está en un punto de la ladera con la altitud del lote (±25 m).
      expect(Math.abs(relieve.finca.elevacion - lote.altitud)).toBeLessThanOrEqual(25)
      for (const line of relieve.lines) expect(line.d).toMatch(/^M-?\d+ -?\d+(L-?\d+ -?\d+)+Z/)
    }
    // Las cuatro dejan de parecerse (la curva más baja cubre todo el recuadro; se compara la tercera).
    expect(new Set(LOTES.map((lote) => RELIEVES.lotes[lote.id].lines[2].d)).size).toBe(4)
  })

  it("el mapa de la región ubica los cinco pueblos, el Cofre de Perote y un cuadro por lote", () => {
    const { region } = RELIEVES
    expect(region.pueblos.map((p) => p.nombre)).toEqual([
      "Xalapa",
      "Coatepec",
      "Xico",
      "Teocelo",
      "Huatusco",
    ])
    const dentro = ({ x, y }) => x > 0 && x < region.width && y > 0 && y < region.height
    for (const punto of [...region.pueblos, region.cofre, ...Object.values(region.lotes)])
      expect(dentro(punto)).toBe(true)
    // El Cofre queda al poniente y arriba de Xalapa; Huatusco, al sur de todos.
    expect(region.cofre.x).toBeLessThan(region.pueblos[0].x)
    expect(region.pueblos[4].y).toBeGreaterThan(region.pueblos[3].y)
    expect(region.fuente).toMatch(/INEGI/)
    // Las medidas que la página reserva antes de cargar coinciden con los datos (sin saltos).
    expect({ width: region.width, height: region.height }).toEqual(TAMANOS.region)
    expect({ width: portada.width, height: portada.height }).toEqual(TAMANOS.portada)
    for (const lote of LOTES)
      expect({
        width: RELIEVES.lotes[lote.id].width,
        height: RELIEVES.lotes[lote.id].height,
      }).toEqual(TAMANOS.lote)
  })
})

describe("Datos de Ladera", () => {
  it("tiene un solo lote de la semana y lotes completos con identificador único", () => {
    expect(LOTES.filter((lote) => lote.semana)).toHaveLength(1)
    expect(new Set(LOTES.map((lote) => lote.id)).size).toBe(LOTES.length)
    for (const lote of LOTES) {
      expect(lote.altitud).toBeGreaterThan(1000)
      expect(lote.precio250).toBeGreaterThan(0)
      expect(lote.color).toMatch(/^#[0-9A-F]{6}$/)
    }
  })
})

describe("Inicio de Ladera", () => {
  it("muestra una sola página con un h1, la ficha del lote y el aviso de datos ficticios", async () => {
    await renderCafe()
    expect(document.querySelectorAll("main")).toHaveLength(1)
    expect(document.querySelectorAll("h1")).toHaveLength(1)
    expect(document.title).toContain("Ladera")
    const sheet = document.querySelector("#lote-semana")
    expect(sheet.textContent).toContain(LOTE_SEMANA.productor)
    expect(sheet.textContent).toContain("1,380 m")
    expect(document.body.textContent).toContain("Ladera es un café ficticio")
    expect(document.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it("abre WhatsApp como conversación simulada y la cierra", async () => {
    await renderCafe()
    await click(button("Escribir por WhatsApp"))
    expect(document.querySelector("dialog").textContent).toContain("Ladera")
    await click(button("Cerrar ventana"))
    expect(document.querySelector("dialog")).toBeNull()
  })

  it("redirige una ruta desconocida de la demo a Inicio", async () => {
    await renderCafe("/cafe/no-existe")
    expect(document.querySelector("h1").textContent).toContain("Café de ladera")
  })
})
