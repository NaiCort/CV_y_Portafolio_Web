import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

// V4.10.8: el documento de seguimiento vive en el repositorio y se lee antes de cualquier pedido.
const leer = (ruta) => readFileSync(ruta, "utf8")

describe("V4.10.8: documento de seguimiento", () => {
  it("CLAUDE.md manda leer docs/SEGUIMIENTO.md antes de todo y lo pide en cada entrega", () => {
    const claude = leer("CLAUDE.md")
    const aviso = claude.indexOf("docs/SEGUIMIENTO.md")
    expect(aviso).toBeGreaterThan(-1)
    expect(aviso).toBeLessThan(claude.indexOf("## Metodología"))
    expect(claude).toMatch(/Cada entrega actualiza[\s\S]{0,200}docs\/SEGUIMIENTO\.md/)
    expect(leer("docs/README.md")).toContain("[SEGUIMIENTO.md](SEGUIMIENTO.md)")
  })

  it("tiene sus secciones y dice la versión actual del sitio", () => {
    const seguimiento = leer("docs/SEGUIMIENTO.md")
    for (const titulo of [
      "## 1. Cómo se trabaja con Claude",
      "## 4. Lo construido",
      "## 7. Lo que falta, en orden",
      "## 9. Lecciones que no hay que repetir",
    ])
      expect(seguimiento).toContain(titulo)
    const { version } = JSON.parse(leer("package.json"))
    expect(seguimiento).toContain(`versión ${version}`)
  })
})
