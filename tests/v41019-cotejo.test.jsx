import fs from "node:fs"
import path from "node:path"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, describe, expect, it, vi } from "vitest"
import DespachoApp from "../src/giros/despacho/DespachoApp"
import { TABLA_RESICO as TABLA_CALCULOS } from "../src/giros/despacho/lib/calculos"
import {
  TABLA_RESICO,
  TOPE_RESICO_ANUAL,
  UMA_DIARIA,
  VIGENCIA,
  VIGENCIA_TEXTO,
} from "../src/giros/despacho/data/tasas"
import {
  EXPEDIENTE_KEY,
  ciclo,
  documentos,
  semaforo,
  inicial,
  solicitudes,
} from "../src/giros/despacho/lib/expediente"
import { formatoMiles } from "../src/giros/despacho/lib/formato"
import { advance, button, click, enter, render } from "./helpers"

// V4.10.19: segunda vuelta de Cotejo. Lo que depende del navegador real (encabezado que acompaña,
// FLIP del recibo, parpadeo de celdas, borde bajo el cursor, impresión) se prueba en
// scripts/verify-cotejo-v41019.mjs.
const raiz = path.resolve(import.meta.dirname, "..")
// Sin \r: en una copia de Windows los archivos llegan con CRLF y las comparaciones de varias líneas fallaban.
const leer = (archivo) => fs.readFileSync(path.join(raiz, archivo), "utf8").replace(/\r\n/g, "\n")
const css = leer("src/giros/despacho/despacho.css")
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const renderDespacho = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/despacho/*" element={<DespachoApp />} />
      </Routes>
    </MemoryRouter>,
  )
const fijarHoy = (...fecha) => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] })
  vi.setSystemTime(new Date(...fecha))
}
const dia = (f) => f.toISOString().slice(0, 10)
afterEach(() => {
  localStorage.clear()
  vi.useRealTimers()
})

describe("E3. Tasas con vigencia", () => {
  it("viven en un solo archivo y lo dicen en la página", () => {
    expect(UMA_DIARIA).toBe(117.31)
    expect(TOPE_RESICO_ANUAL).toBe(3500000)
    expect(TABLA_CALCULOS).toBe(TABLA_RESICO)
    expect(VIGENCIA_TEXTO).toContain(
      "Tasas vigentes del 1 de febrero de 2026 al 31 de enero de 2027",
    )
  })

  it("siguen vigentes hoy (falla desde el 1 de febrero de 2027: toca actualizar data/tasas.js)", () => {
    expect(new Date() <= VIGENCIA.hasta).toBe(true)
  })
})

describe("E2. Fechas del expediente", () => {
  it("salen del día de hoy: el 10 de diciembre de 2026, previo de noviembre al jueves 17", () => {
    const c = ciclo(new Date(2026, 11, 10))
    expect(c.simulado).toBe(false)
    expect(c.periodo).toBe("noviembre")
    expect(dia(c.vence)).toBe(dia(new Date(2026, 11, 17)))
    expect(c.faltanTexto).toBe("Faltan 7 días")
    expect(solicitudes(c).map((s) => s.limite)).toEqual([
      "viernes 11 de diciembre",
      "lunes 14 de diciembre",
    ])
    expect(semaforo(inicial(), c)[0][1]).toBe("Declaraciones de octubre")
  })

  it("si el 17 cae en fin de semana, vence el lunes", () => {
    const c = ciclo(new Date(2026, 9, 18))
    expect(dia(c.vence)).toBe(dia(new Date(2026, 9, 19)))
    expect(c.faltanTexto).toBe("Falta 1 día")
  })

  it("después del 17 enseña el ejemplo con su fecha y lo dice", () => {
    const c = ciclo(new Date(2026, 11, 18))
    expect(c.simulado).toBe(true)
    expect(c.periodo).toBe("diciembre")
    expect(dia(c.vence)).toBe(dia(new Date(2027, 0, 18)))
    expect(dia(c.hoy)).toBe(dia(new Date(2027, 0, 11)))
  })

  it("nunca se contradice en dos años de días", () => {
    for (let n = 0; n < 730; n += 1) {
      const c = ciclo(new Date(2026, 0, 1 + n))
      expect([0, 6]).not.toContain(c.vence.getDay())
      expect(c.vence >= c.hoy).toBe(true)
      expect(c.presentadoAnterior < c.hoy).toBe(true)
      expect(c.opinionVigente >= c.hoy).toBe(true)
      expect(c.faltan).toBeGreaterThanOrEqual(0)
      expect((c.vence.getMonth() + 11) % 12).toBe(
        new Date(c.vence.getFullYear(), c.vence.getMonth() - 1, 1).getMonth(),
      )
      for (const s of solicitudes(c)) expect(s.limite).not.toMatch(/undefined|NaN/)
      for (const d of documentos(c)) expect(d.fecha).not.toMatch(/undefined|NaN/)
    }
  })

  it("la portada usa las mismas fechas", async () => {
    fijarHoy(2026, 11, 10, 10)
    await renderDespacho("/despacho")
    const exp = $(".d-exp").textContent
    expect(exp).toContain("Previo de noviembre")
    expect(exp).toContain("Presentadas el 12 de noviembre")
    expect(exp).toContain("antes del viernes 11 de diciembre")
    await click(button("Aprobar el previo de ejemplo"))
    expect($(".d-exp .d-paloma-traza")).toBeTruthy()
  })
})

describe("E5 y A2. Tu expediente", () => {
  const entrar = async () => {
    await renderDespacho("/despacho/expediente")
    await click(button("Abrir el expediente de ejemplo"))
    await advance(600)
  }

  it("cuenta los días, explica el 32-D y el buzón, imprime y agenda", async () => {
    fijarHoy(2026, 11, 10, 10)
    await entrar()
    expect($(".d-previo-cab").textContent).toContain("Vence el jueves 17 de diciembre")
    expect($(".d-previo-cab").textContent).toContain("Faltan 7 días")
    expect($(".d-buzon").textContent).toContain("lo revisamos el 9 de diciembre")
    const resumenes = $$(".d-que-es summary").map((s) => s.textContent)
    expect(resumenes).toEqual([
      "¿Qué es la opinión de cumplimiento (32-D)?",
      "¿Por qué importa el buzón tributario?",
    ])
    expect($(".d-que-es").textContent).toContain("Vale 30 días")
    expect(button("Imprimir el previo")).toBeTruthy()
    expect(button("Agregar el día 17 a mi calendario")).toBeTruthy()
    expect($(".d-ejemplo-al")).toBeNull()
  })

  it("al aprobar, el renglón del previo se cuadra con una paloma trazada", async () => {
    fijarHoy(2026, 11, 10, 10)
    await entrar()
    expect($(".d-semaforo-panel .d-paloma-traza")).toBeNull()
    await click(button("Aprobar el previo"))
    const renglon = $$(".d-semaforo-panel li")[2]
    expect(renglon.className).toContain("d-nivel-ok")
    expect(renglon.querySelector(".d-paloma-traza path").getAttribute("pathLength")).toBe("1")
    expect(css).toMatch(/@keyframes d-traza[\s\S]*?stroke-dashoffset: 1/)
    expect(css).toMatch(/\.d-paloma-traza path \{[\s\S]*?animation: d-traza 300ms/)
  })

  it("después del 17 avisa que es un ejemplo con fecha", async () => {
    fijarHoy(2026, 11, 18, 10)
    await entrar()
    expect($(".d-ejemplo-al").textContent).toContain("Ejemplo al lunes 11 de enero")
  })

  it("la hoja de impresión deja ver solo el previo", () => {
    expect(css).toMatch(
      /@media print \{[\s\S]*?html\.d-imprime-previo body \*:not\(:has\(\.d-previo\), \.d-previo, \.d-previo \*\)/,
    )
  })
})

describe("E6. Calendario", () => {
  it("cada obligación se puede llevar al calendario", async () => {
    fijarHoy(2026, 11, 10, 10)
    await renderDespacho("/despacho/calendario")
    const renglones = $$(".d-cal-lista li")
    expect(renglones.length).toBeGreaterThan(0)
    for (const li of renglones) {
      const b = li.querySelector(".d-cal-ics")
      expect(b.textContent).toBe("Agregar a mi calendario")
      expect(b.getAttribute("aria-label")).toMatch(/^Agregar «.+» del \d+ de \w+ a mi calendario$/)
    }
  })
})

describe("E4, D1 y A5. Calculadoras como hoja de cálculo", () => {
  it("pone separador de miles y lee «1e6» como un millón", () => {
    expect(formatoMiles("40000")).toBe("40,000")
    expect(formatoMiles("1234567.891")).toBe("1,234,567.89")
    expect(formatoMiles("1e6")).toBe("1,000,000")
    expect(formatoMiles("00012")).toBe("12")
    expect(formatoMiles(".5")).toBe("0.5")
    expect(formatoMiles("abc")).toBe("")
    expect(formatoMiles("123456789012345")).toBe("1,234,567,890")
  })

  it("cada cifra es una celda y la barra enseña su fórmula", async () => {
    await renderDespacho("/despacho/calculadoras")
    expect($("#d-c-ingresos").value).toBe("40,000")
    expect($$(".d-calc .d-celda-ref").map((r) => r.textContent)).toEqual([
      "B1",
      "B2",
      "B3",
      "B4",
      "B5",
      "B6",
    ])
    expect($(".d-fx-formula").textContent).toBe("=MAX(0, B4 − B5)")
    await click($$(".d-celda")[1])
    expect($(".d-fx-ref").textContent).toBe("B4")
    expect($(".d-fx-formula").textContent).toBe("=B1 × 1.1 %")
    expect($$(".d-celda")[1].getAttribute("aria-pressed")).toBe("true")
    expect($$(".d-celda")[1].textContent).toContain("fórmula =B1 × 1.1 %")
    await enter($("#d-c-ingresos"), "64200")
    expect($("#d-c-ingresos").value).toBe("64,200")
    expect($(".d-fx-formula").textContent).toBe("=B1 × 1.5 %")
    expect($(".d-vigencia").textContent).toBe(VIGENCIA_TEXTO)
  })

  it("avisa cuando a ese ritmo se pasa del tope de RESICO", async () => {
    await renderDespacho("/despacho/calculadoras")
    await enter($("#d-c-ingresos"), "291666")
    expect($(".d-tope")).toBeNull()
    await enter($("#d-c-ingresos"), "300000")
    expect($(".d-tope").textContent).toContain("son $3,600,000 al año")
    expect($(".d-tope").textContent).toContain("hasta $3,500,000 al año")
  })

  it("la cuadrícula va en Calculadoras y Precios; el borde bajo el cursor, solo en Calculadoras", async () => {
    const calc = await renderDespacho("/despacho/calculadoras")
    expect($(".d-fondo-hoja .d-fondo-celda")).toBeTruthy()
    expect($$(".d-fondo-cols i")[0].textContent).toBe("A")
    await calc.unmount()
    const precios = await renderDespacho("/despacho/precios")
    expect($(".d-fondo-hoja")).toBeTruthy()
    expect($(".d-fondo-celda")).toBeNull()
    await precios.unmount()
    await renderDespacho("/despacho")
    expect($(".d-fondo-hoja")).toBeNull()
  })

  it("las pestañas caben en un renglón en el teléfono", () => {
    expect(css).toMatch(/@media \(max-width: 640px\) \{\s*\.d-tabs \{\s*flex-wrap: nowrap;/)
  })
})

describe("E1, E7, A1 y A3", () => {
  it("el encabezado acompaña y las anclas quedan debajo", async () => {
    expect(css).toMatch(/\.d-cab-borde \{\s*position: sticky;\s*top: 44px;/)
    expect(css).toContain(":root:has(.despacho-root) {\n  scroll-padding-top: 127px;")
    expect(css).not.toContain("scroll-margin-top")
    expect(css).toContain(".d-cab-borde[data-oculto]")
    await renderDespacho("/despacho")
    expect($(".d-cab-borde")).toBeTruthy()
  })

  it("el título se mide en em y Literata va recortada", () => {
    expect(css).toMatch(/\.d-portada h1 \{[^}]*max-width: 6\.5em;/)
    // La causa del CLS de 0.040: con Times, «cuadre antes» cabía en un renglón.
    expect(css).toMatch(/\.d-portada h1 span \{\s*display: block;/)
    expect(css).toMatch(/\.d-pagina \.d-cabeza h1 \{[^}]*max-width: 7\.68em;/)
    expect(css).toContain('url("/despacho/literata-cotejo.woff2")')
    const peso = fs.statSync(path.join(raiz, "public/despacho/literata-cotejo.woff2")).size
    expect(peso).toBeLessThan(36 * 1024)
    expect(fs.existsSync(path.join(raiz, "public/despacho/literata-latin.woff2"))).toBe(false)
  })

  it("el recibo se recompone en su lugar, sin volver a montarse", async () => {
    await renderDespacho("/despacho")
    const recibo = $(".d-recibo")
    const opciones = $$(".d-regimenes input")
    await click(opciones[1])
    expect($(".d-recibo")).toBe(recibo)
    expect(recibo.querySelectorAll("[data-flip]").length).toBeGreaterThan(4)
  })

  it("las palomas del encabezado se mueven con el desplazamiento, no al cargar", () => {
    expect(css).toContain("view-timeline: --d-cabeza block;")
    expect(css).toMatch(
      /@supports \(animation-timeline: view\(\)\) \{\s*@media \(prefers-reduced-motion: no-preference\) \{\s*\.d-cabeza \.d-paloma \{/,
    )
  })
})

it("guarda el expediente con la misma llave", () => {
  expect(EXPEDIENTE_KEY).toBe("cotejo-expediente-v1")
})
