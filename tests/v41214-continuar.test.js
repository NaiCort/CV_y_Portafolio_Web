import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

// V4.12.14: the continuation guide stays linked from the places a new session reads first,
// keeps a plan for every demo left in the improvement round, and the research lives in the repo.
const leer = (ruta) => readFileSync(ruta, "utf8")

describe("V4.12.14: guía para continuar", () => {
  it("CLAUDE.md, el seguimiento y el índice enlazan la guía", () => {
    expect(leer("CLAUDE.md")).toContain("docs/CONTINUAR.md")
    expect(leer("docs/SEGUIMIENTO.md")).toContain("[CONTINUAR.md](CONTINUAR.md)")
    expect(leer("docs/README.md")).toContain("[CONTINUAR.md](CONTINUAR.md)")
  })

  it("la guía tiene el plan de cada demo que falta, en el orden de DEC-043", () => {
    const guia = leer("docs/CONTINUAR.md")
    const demos = [
      "#### Brío, segunda vuelta",
      "#### Rosales y Vértice",
      "#### Cotejo",
      "#### Revista",
      "#### Celosía",
      "#### CV y portafolio",
    ]
    const posiciones = demos.map((titulo) => guia.indexOf(titulo))
    expect(posiciones.every((p) => p > -1)).toBe(true)
    expect([...posiciones].sort((a, b) => a - b)).toEqual(posiciones)
    expect(guia.indexOf("## 2. Prioridad 1")).toBeLessThan(guia.indexOf("## 3. Prioridad 2"))
  })

  // V4.12.20: el documento 15 (herramientas de Blender) pasó al Handbook; es general, no de una demo.
  it("la investigación de mejoras está dentro del repositorio", () => {
    for (const doc of [
      "00_INDICE.md",
      "07_Brio.md",
      "08_Rosales_Vertice.md",
      "09_Cotejo.md",
      "10_Revista.md",
      "11_Celosia.md",
      "13_Encabezado_y_movimiento.md",
      "14_Sitios_de_referencia.md",
      "17_Ladera_segunda_vuelta.md",
    ])
      expect(existsSync(`docs/investigacion-2026-12/${doc}`)).toBe(true)
  })

  it("DEC-046 pone las demos antes que lo demás pendiente", () => {
    const decision = leer("docs/DECISIONES.md")
      .split("\n")
      .find((linea) => linea.startsWith("| DEC-046 |"))
    expect(decision).toBeDefined()
    expect(decision.indexOf("Brío")).toBeLessThan(decision.indexOf("V4.11"))
  })
})
