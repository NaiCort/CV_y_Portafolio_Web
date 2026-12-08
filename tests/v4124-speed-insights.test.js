import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

// V4.12.4: Speed Insights entra una sola vez, desde src/main.jsx, solo en las compilaciones de
// Vercel y después de la carga (DEC-040). El pull request #99, que abrió el propio Vercel, agregó
// además <SpeedInsights /> en App.jsx: entraba en el código inicial de todas las rutas, rompía el
// presupuesto y mandaba la dirección completa, con sus parámetros.
// Desde V4.12.6 el paquete se importa en src/lib/medicionReal.js, que main.jsx carga diferido.
function archivos(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = path.join(carpeta, nombre)
    return statSync(ruta).isDirectory() ? archivos(ruta) : [ruta]
  })
}
const codigo = () =>
  archivos("src")
    .filter((f) => /\.(jsx?|tsx?)$/.test(f))
    .map((f) => [f.split(path.sep).join("/"), readFileSync(f, "utf8")])

describe("V4.12.4: Speed Insights, una sola vez y fuera del código inicial", () => {
  it("solo src/lib/medicionReal.js importa @vercel/speed-insights", () => {
    const usan = codigo()
      .filter(([, texto]) => texto.includes("@vercel/speed-insights"))
      .map(([f]) => f)
    expect(usan).toEqual(["src/lib/medicionReal.js"])
  })

  it("nadie importa medicionReal al inicio; main.jsx lo carga diferido y tras la bandera", () => {
    const estaticos = codigo()
      .filter(([, texto]) => /^import .*medicionReal/m.test(texto))
      .map(([f]) => f)
    expect(estaticos).toEqual([])
    const main = readFileSync("src/main.jsx", "utf8")
    expect(main).toContain('import("./lib/medicionReal.js")')
    // Desde V4.12.5 la condición sigue con el filtro de navegadores automatizados.
    expect(main).toMatch(/if \(\s*__SPEED_INSIGHTS__ &&/)
  })

  it("a Vercel va la dirección sin parámetros ni fragmento", () => {
    expect(readFileSync("src/lib/medicionReal.js", "utf8")).toContain("split(/[?#]/)[0]")
  })

  it("la bandera depende de VERCEL=1", () => {
    const config = readFileSync("vite.config.js", "utf8")
    expect(config).toContain('__SPEED_INSIGHTS__: JSON.stringify(process.env.VERCEL === "1")')
  })
})
