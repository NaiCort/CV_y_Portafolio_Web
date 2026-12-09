import { describe, expect, it } from "vitest"
import { COLORES, FOCOS, fotoResponsiva, TAMANOS } from "../src/giros/restaurante/data/fotos"

const ANCHOS_PRUEBA = { "/restaurante/pasta.webp": 1, "/restaurante/carta/gorditas.webp": 1 }

// V4.10.14: las fotos llenan su marco; las que lo necesitan llevan su punto de enfoque.
describe("V4.10.14 · Patio 12: fotos que llenan su marco", () => {
  it("aplica el punto de enfoque solo a las fotos que lo tienen", () => {
    expect(fotoResponsiva("/restaurante/carta/vino.webp", TAMANOS.tarjeta).style).toMatchObject({
      objectPosition: "50% 30%",
    })
    const cafe = fotoResponsiva("/restaurante/cafe.webp", TAMANOS.tarjeta)
    expect(cafe.style.objectPosition).toBe(FOCOS["/restaurante/cafe.webp"])
    expect(cafe.srcSet).toContain("cafe-480.webp 480w")
    expect(fotoResponsiva("/restaurante/pasta.webp", TAMANOS.tarjeta).style.objectPosition).toBe(
      undefined,
    )
  })

  it("cada foto de plato tiene su color mientras carga", () => {
    for (const src of Object.keys(ANCHOS_PRUEBA)) {
      expect(COLORES[src], src).toMatch(/^#[0-9a-f]{6}$/)
      expect(fotoResponsiva(src, TAMANOS.tarjeta).style.backgroundColor).toBe(COLORES[src])
    }
    expect(Object.keys(COLORES)).toHaveLength(48)
  })
})
