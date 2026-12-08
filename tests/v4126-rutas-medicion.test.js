import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

// V4.12.6: Speed Insights recibe la ruta con nombre de cada página (src/lib/medicionReal.js). Sin
// ella, el panel de Vercel juntaba todas las mediciones en «Unknown».
const setRoute = vi.fn()
const inject = vi.fn(() => ({ setRoute }))
vi.mock("@vercel/speed-insights", () => ({ injectSpeedInsights: (...a) => inject(...a) }))
const { PLANTILLAS, iniciarMediciones, rutaDe } = await import("../src/lib/medicionReal.js")

function archivos(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = path.join(carpeta, nombre)
    return statSync(ruta).isDirectory() ? archivos(ruta) : [ruta]
  })
}

describe("V4.12.6: rutas con nombre para Speed Insights", () => {
  it("agrupa las páginas con una parte variable", () => {
    expect(rutaDe("/inmobiliaria/depa/5B")).toBe("/inmobiliaria/depa/[id]")
    expect(rutaDe("/inmobiliaria/piso/12")).toBe("/inmobiliaria/piso/[n]")
    expect(rutaDe("/gimnasio/tienda/guantes")).toBe("/gimnasio/tienda/[id]")
    expect(rutaDe("/restaurante/locales/chapultepec")).toBe("/restaurante/locales/[pointId]")
    expect(rutaDe("/revista/prisma/articulo/marea")).toBe("/revista/prisma/articulo/[id]")
    expect(rutaDe("/revista/rubor/numero/23")).toBe("/revista/rubor/numero/[n]")
    expect(rutaDe("/revista/umbral/dossier/papel")).toBe("/revista/umbral/dossier/[id]")
  })

  it("deja igual las fijas y quita la diagonal final", () => {
    expect(rutaDe("/")).toBe("/")
    expect(rutaDe("/gimnasio/clases")).toBe("/gimnasio/clases")
    expect(rutaDe("/gimnasio/clases/")).toBe("/gimnasio/clases")
    expect(rutaDe("/inmobiliaria/depa")).toBe("/inmobiliaria/depa")
    expect(rutaDe("/inmobiliaria/depa/5B/otra")).toBe("/inmobiliaria/depa/5B/otra")
  })

  it('cada <Route path="…/:param"> de src/ tiene su plantilla', () => {
    const conParametro = archivos("src")
      .filter((f) => f.endsWith(".jsx"))
      .flatMap((f) => [...readFileSync(f, "utf8").matchAll(/path="([a-z-]+)\/:([A-Za-z]+)"/g)])
      .map((m) => `/${m[1]}/[${m[2]}]`)
    expect(conParametro.length).toBeGreaterThanOrEqual(10)
    const rutas = PLANTILLAS.map(([, ruta]) => ruta)
    for (const final of conParametro)
      expect(
        rutas.some((r) => r.endsWith(final)),
        final,
      ).toBe(true)
    expect(PLANTILLAS).toHaveLength(conParametro.length)
  })

  describe("al navegar", () => {
    const original = { push: history.pushState, replace: history.replaceState }
    beforeEach(() => {
      setRoute.mockClear()
      inject.mockClear()
      window.history.replaceState(null, "", "/inmobiliaria/depa/3A?vista=plano")
    })
    afterEach(() => {
      history.pushState = original.push
      history.replaceState = original.replace
    })

    it("empieza con la ruta de la página y la cambia en cada navegación, no en cada estado", () => {
      iniciarMediciones('{"speedInsights":{}}')
      const [props, conf] = inject.mock.calls[0]
      expect(props.route).toBe("/inmobiliaria/depa/[id]")
      expect(conf).toBe('{"speedInsights":{}}')
      expect(props.beforeSend({ type: "vital", url: "https://x.test/a?b=1#c" }).url).toBe(
        "https://x.test/a",
      )

      history.pushState(null, "", "/inmobiliaria/depa/7C")
      expect(setRoute).toHaveBeenLastCalledWith("/inmobiliaria/depa/[id]")
      history.pushState(null, "", "/inmobiliaria/piso/4")
      expect(setRoute).toHaveBeenLastCalledWith("/inmobiliaria/piso/[n]")
      const llamadas = setRoute.mock.calls.length
      // React Router guarda el desplazamiento con replaceState en la misma dirección.
      history.replaceState({ scroll: 10 }, "", "/inmobiliaria/piso/4")
      expect(setRoute.mock.calls.length).toBe(llamadas)

      history.pushState(null, "", "/gimnasio/clases")
      window.history.replaceState(null, "", "/inmobiliaria")
      window.dispatchEvent(new PopStateEvent("popstate"))
      expect(setRoute).toHaveBeenLastCalledWith("/inmobiliaria")
    })
  })
})
