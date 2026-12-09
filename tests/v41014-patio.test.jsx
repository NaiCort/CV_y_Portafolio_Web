import { describe, expect, it } from "vitest"
import { FOCOS, fotoResponsiva, TAMANOS } from "../src/giros/restaurante/data/fotos"

// V4.10.14: las fotos llenan su marco; las que lo necesitan llevan su punto de enfoque.
describe("V4.10.14 · Patio 12: fotos que llenan su marco", () => {
  it("aplica el punto de enfoque solo a las fotos que lo tienen", () => {
    expect(fotoResponsiva("/restaurante/carta/vino.webp", TAMANOS.tarjeta).style).toEqual({
      objectPosition: "50% 30%",
    })
    const cafe = fotoResponsiva("/restaurante/cafe.webp", TAMANOS.tarjeta)
    expect(cafe.style).toEqual({ objectPosition: FOCOS["/restaurante/cafe.webp"] })
    expect(cafe.srcSet).toContain("cafe-480.webp 480w")
    expect(fotoResponsiva("/restaurante/pasta.webp", TAMANOS.tarjeta).style).toBeUndefined()
  })
})
