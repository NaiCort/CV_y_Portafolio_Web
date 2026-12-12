import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import {
  MEDIDAS,
  avance,
  caja,
  cercanas,
  excluidas,
  marcasIniciales,
  rejilla,
} from "../src/giros/despacho/lib/celdas"

// V4.10.20: la portada de Cotejo es una hoja de cálculo con celdas palomeadas y celdas que el cursor
// rellena (docs/investigacion-2026-12/21_Cotejo_portada_celdas.md). La lógica vive en lib/celdas.js.
const raiz = path.resolve(import.meta.dirname, "..")
const leer = (archivo) => fs.readFileSync(path.join(raiz, archivo), "utf8").replace(/\r\n/g, "\n")
const celda = MEDIDAS.escritorio

describe("V4.10.20: cuadrícula de la portada de Cotejo", () => {
  it("una línea de columna coincide con la orilla del título", () => {
    const hoja = rejilla(1440, 800, celda, 245)
    expect(hoja.desfase).toBe(245 % 72)
    const c = Math.round((245 - hoja.desfase) / 72)
    expect(caja(hoja, c, 0).x).toBe(245)
    expect(hoja.renglones).toBe(Math.ceil(800 / 24))
  })

  it("las celdas que tocan el texto (con margen) quedan fuera", () => {
    const hoja = rejilla(720, 240, celda, 0)
    const fuera = excluidas(hoja, [{ x: 150, y: 50, ancho: 100, alto: 30 }])
    expect(fuera.has("2,2")).toBe(true)
    expect(fuera.has("3,3")).toBe(true)
    // El margen de 6 px alcanza la celda de arriba (termina en y = 48).
    expect(fuera.has("2,1")).toBe(true)
    expect(fuera.has("0,0")).toBe(false)
    expect(fuera.has("6,5")).toBe(false)
  })

  it("las palomas iniciales son las mismas en cada visita y nunca tocan el texto", () => {
    const hoja = rejilla(1440, 800, celda, 245)
    const titulo = { x: 245, y: 420, ancho: 600, alto: 300 }
    const fuera = excluidas(hoja, [titulo])
    const a = marcasIniciales(hoja, fuera, titulo)
    const b = marcasIniciales(hoja, fuera, titulo)
    expect(a).toEqual(b)
    expect(a.length).toBeGreaterThan(40)
    expect(a.some((m) => m.tipo === "ojo")).toBe(true)
    for (const m of a) expect(fuera.has(`${m.c},${m.r}`)).toBe(false)
    // En orden de lectura.
    const orden = a.map((m) => m.r * 1000 + m.c)
    expect([...orden].sort((x, y) => x - y)).toEqual(orden)
  })

  it("alrededor del título hay más palomas que lejos de él", () => {
    const hoja = rejilla(1440, 900, celda, 0)
    const titulo = { x: 288, y: 360, ancho: 576, alto: 216 }
    const marcas = marcasIniciales(hoja, new Set(), titulo).filter((m) => m.tipo === "ok")
    const dentro = (m) => {
      const k = caja(hoja, m.c, m.r)
      return k.x >= 180 && k.x < 970 && k.y >= 300 && k.y < 640
    }
    const cerca = marcas.filter(dentro).length / (11 * 14)
    const lejos = marcas.filter((m) => !dentro(m)).length / (21 * 38 - 11 * 14)
    expect(cerca).toBeGreaterThan(lejos * 1.5)
  })

  it("el cursor rellena su celda y las vecinas, no las lejanas", () => {
    const hoja = rejilla(1440, 800, celda, 0)
    const lista = cercanas(hoja, 72 * 5 + 36, 24 * 5 + 12).map(({ c, r }) => `${c},${r}`)
    expect(lista).toContain("5,5")
    expect(lista).toContain("5,4")
    expect(lista).toContain("4,5")
    expect(lista).not.toContain("7,5")
    expect(lista).not.toContain("5,8")
    // En una orilla no aparecen celdas negativas.
    expect(cercanas(hoja, 4, 4).every(({ c, r }) => c >= 0 && r >= 0)).toBe(true)
  })

  it("el avance de un trazo va de 0 a 1", () => {
    expect(avance(0, 100, 240)).toBe(0)
    expect(avance(220, 100, 240)).toBe(0.5)
    expect(avance(999, 100, 240)).toBe(1)
    expect(avance(5, 10, 0)).toBe(1)
  })

  it("el lienzo cubre la portada y respeta el movimiento reducido y el teléfono", () => {
    const componente = leer("src/giros/despacho/components/LibroMayor.jsx")
    expect(componente).toContain("prefers-reduced-motion: reduce")
    expect(componente).toContain("(hover: hover) and (pointer: fine)")
    expect(componente).toContain('e.pointerType === "touch"')
    expect(componente).toContain("getClientRects")
    const css = leer("src/giros/despacho/despacho.css")
    expect(css).toMatch(/\.d-libro \{[^}]*inset: 0;[^}]*pointer-events: none;/)
  })
})
