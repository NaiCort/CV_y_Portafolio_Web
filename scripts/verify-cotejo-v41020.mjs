import assert from "node:assert/strict"
import { audit, suite } from "./restaurant-browser.mjs"

// V4.10.20: la portada de Cotejo es una hoja de cálculo. Al cargar aparecen celdas palomeadas; con un
// mouse, las celdas cercanas al cursor se rellenan y a los 4 s se vacían. Nada de color cae sobre los
// renglones del título, la bajada o los botones. En el teléfono (sin cursor) no se rellena nada.

// Píxeles del lienzo dentro del texto que no son el gris tenue de la cuadrícula (#d3dbda).
const colorEnTexto = (page) =>
  page.evaluate(() => {
    const cv = document.querySelector(".d-portada canvas")
    const portada = cv.parentElement
    const o = cv.getBoundingClientRect()
    const ppp = cv.width / o.width
    const zonas = []
    for (const n of portada.querySelectorAll("h1, .d-bajada")) {
      const r = document.createRange()
      r.selectNodeContents(n)
      zonas.push(...r.getClientRects())
    }
    for (const b of portada.querySelectorAll(".d-acciones > *"))
      zonas.push(b.getBoundingClientRect())
    const ctx = cv.getContext("2d", { willReadFrequently: true })
    let malos = 0
    for (const z of zonas) {
      const d = ctx.getImageData(
        Math.round((z.left - o.left) * ppp),
        Math.round((z.top - o.top) * ppp),
        Math.max(1, Math.round(z.width * ppp)),
        Math.max(1, Math.round(z.height * ppp)),
      ).data
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue
        const lejos =
          Math.abs(d[i] - 0xd3) > 14 ||
          Math.abs(d[i + 1] - 0xdb) > 14 ||
          Math.abs(d[i + 2] - 0xda) > 14
        if (lejos) malos++
      }
    }
    return { zonas: zonas.length, malos }
  })
const dato = (page, clave) =>
  page.locator(".d-portada canvas").evaluate((c, k) => Number(c.dataset[k] ?? -1), clave)

await suite("cotejo-v41020", async ({ run, base }) => {
  await run(
    "Celdas que se rellenan con el cursor · 1440px",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" },
    async ({ page }) => {
      await page.clock.install()
      await page.goto(`${base}/despacho`)
      await page.waitForSelector(".d-portada canvas")
      await page.evaluate(() => document.fonts.ready)
      await page.clock.runFor(3000)
      const palomas = await dato(page, "palomas")
      assert.ok(palomas > 40, `Celdas palomeadas al cargar: ${palomas}`)
      assert.equal(await dato(page, "rellenas"), 0, "Nada rellenado sin cursor")

      // Un barrido del mouse por toda la portada, también sobre el título.
      const caja = await page.locator(".d-portada").boundingBox()
      for (let y = caja.y + 40; y < caja.y + caja.height - 20; y += 30)
        await page.mouse.move(caja.x + caja.width - 20, y, { steps: 12 })
      await page.clock.runFor(400)
      const rellenas = await dato(page, "rellenas")
      assert.ok(rellenas > 20, `Celdas rellenadas por el cursor: ${rellenas}`)
      const enTexto = await colorEnTexto(page)
      assert.ok(enTexto.zonas >= 6, `Renglones y botones medidos: ${enTexto.zonas}`)
      assert.equal(enTexto.malos, 0, "Ningún color sobre el texto")

      // A los 4 s se desvanecen (600 ms) y la portada queda limpia.
      await page.mouse.move(caja.x + 5, caja.y + caja.height + 300)
      await page.clock.runFor(4800)
      assert.equal(await dato(page, "rellenas"), 0, "Se vaciaron")
      await audit(page)
    },
  )

  await run(
    "Movimiento reducido: sin entrada escalonada · 1440px",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
    async ({ page }) => {
      await page.clock.install()
      await page.goto(`${base}/despacho`)
      await page.waitForSelector(".d-portada canvas")
      await page.evaluate(() => document.fonts.ready)
      await page.clock.runFor(50)
      const alInicio = await dato(page, "palomas")
      await page.clock.runFor(3000)
      assert.ok(alInicio > 40, "Las palomas iniciales están desde el primer cuadro")
      assert.equal(await dato(page, "palomas"), alInicio, "No hay entrada escalonada")
      const caja = await page.locator(".d-portada").boundingBox()
      await page.mouse.move(caja.x + caja.width * 0.7, caja.y + 120, { steps: 8 })
      await page.clock.runFor(100)
      assert.ok((await dato(page, "rellenas")) > 0, "El cursor rellena celdas")
      assert.equal((await colorEnTexto(page)).malos, 0, "Ningún color sobre el texto")
    },
  )

  await run(
    "Teléfono: palomas iniciales, sin relleno · 390px",
    { viewport: { width: 390, height: 844 }, reducedMotion: "no-preference", hasTouch: true },
    async ({ page }) => {
      await page.clock.install()
      await page.goto(`${base}/despacho`)
      await page.waitForSelector(".d-portada canvas")
      await page.evaluate(() => document.fonts.ready)
      await page.clock.runFor(3000)
      assert.ok((await dato(page, "palomas")) > 10, "Hay celdas palomeadas")
      await page.locator(".d-portada h1").tap()
      await page.clock.runFor(300)
      assert.equal(await dato(page, "rellenas"), 0, "Sin cursor no se rellena nada")
      assert.equal((await colorEnTexto(page)).malos, 0, "Ningún color sobre el texto")
      await audit(page)
    },
  )
})
