import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

// V4.12.8: the notes to resume Celosia stay linked from the places a new session reads first.
const leer = (ruta) => readFileSync(ruta, "utf8")

describe("V4.12.8: notas para retomar Celosía", () => {
  it("el índice, CLAUDE.md y el seguimiento enlazan las notas", () => {
    expect(leer("docs/README.md")).toContain("[MEJORA_CELOSIA.md](MEJORA_CELOSIA.md)")
    expect(leer("CLAUDE.md")).toContain("docs/MEJORA_CELOSIA.md")
    expect(leer("docs/SEGUIMIENTO.md")).toContain("MEJORA_CELOSIA.md")
  })

  it("las notas conservan sus secciones y las herramientas de Blender", () => {
    const notas = leer("docs/MEJORA_CELOSIA.md")
    for (const titulo of [
      "## 1. Punto de partida",
      "## 2. Qué hacer, por capas",
      "## 3. Herramientas de Blender",
      "## 4. Orden sugerido al retomarla",
    ])
      expect(notas).toContain(titulo)
    for (const herramienta of ["Gorani", "Helio", "Ichno", "Poly Haven Lite", "MCP"])
      expect(notas).toContain(herramienta)
  })

  it("el orden de la vuelta de mejoras está registrado como DEC-043", () => {
    const decision = leer("docs/DECISIONES.md")
      .split("\n")
      .find((linea) => linea.startsWith("| DEC-043 |"))
    expect(decision).toBeDefined()
    const orden = [
      "Psicólogo",
      "Patio 12",
      "Ladera",
      "Brío",
      "Rosales y Vértice",
      "Cotejo",
      "Revista",
      "Celosía",
      "CV",
    ]
    const posiciones = orden.map((demo) => decision.indexOf(demo))
    expect(posiciones.every((p) => p > -1)).toBe(true)
    expect([...posiciones].sort((a, b) => a - b)).toEqual(posiciones)
  })
})
