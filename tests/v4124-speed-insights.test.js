import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

// V4.12.4: Speed Insights entra una sola vez, desde src/main.jsx, solo en las compilaciones de
// Vercel y después de la carga (DEC-040). El pull request #99, que abrió el propio Vercel, agregó
// además <SpeedInsights /> en App.jsx: entraba en el código inicial de todas las rutas, rompía el
// presupuesto y mandaba la dirección completa, con sus parámetros.
function archivos(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = path.join(carpeta, nombre)
    return statSync(ruta).isDirectory() ? archivos(ruta) : [ruta]
  })
}

describe("V4.12.4: Speed Insights, una sola vez y fuera del código inicial", () => {
  it("solo src/main.jsx menciona @vercel/speed-insights", () => {
    const usan = archivos("src")
      .filter((f) => /\.(jsx?|tsx?)$/.test(f))
      .filter((f) => readFileSync(f, "utf8").includes("@vercel/speed-insights"))
      .map((f) => f.split(path.sep).join("/"))
    expect(usan).toEqual(["src/main.jsx"])
  })

  it("main.jsx lo importa de forma diferida, tras la bandera de Vercel, y quita parámetros", () => {
    const main = readFileSync("src/main.jsx", "utf8")
    expect(main).not.toMatch(/^import .*@vercel\/speed-insights/m)
    expect(main).toContain('import("@vercel/speed-insights")')
    // Desde V4.12.5 la condición sigue con el filtro de navegadores automatizados.
    expect(main).toMatch(/if \(\s*__SPEED_INSIGHTS__ &&/)
    expect(main).toContain("split(/[?#]/)[0]")
  })

  it("la bandera depende de VERCEL=1", () => {
    const config = readFileSync("vite.config.js", "utf8")
    expect(config).toContain('__SPEED_INSIGHTS__: JSON.stringify(process.env.VERCEL === "1")')
  })
})
