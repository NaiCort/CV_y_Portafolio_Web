import assert from "node:assert/strict"
import { suite } from "./restaurant-browser.mjs"

// V4.10.17: tercera vuelta de Brío. El disco se gira a mano con inercia (sin inercia con movimiento
// reducido), las dos líneas del título llegan juntas a 60 %, el nombre de la sucursal viaja de la
// lista a su página, el índice de la página marca la sección en pantalla y nada se sale del ancho del
// teléfono. Cada escenario pasa además la auditoría de accesibilidad de la suite.
const contarViajes = () => {
  window.__viajes = 0
  window.__enCurso = 0
  const original = document.startViewTransition?.bind(document)
  if (original)
    document.startViewTransition = (callback) => {
      window.__viajes += 1
      window.__enCurso += 1
      const transicion = original(callback)
      transicion.finished.finally(() => (window.__enCurso -= 1))
      return transicion
    }
}
const giro = (page) =>
  page.locator(".b-disco-mano").evaluate((n) => {
    const m = /rotate\((-?[\d.]+)deg\)/.exec(n.style.transform)
    return m ? Number(m[1]) : 0
  })
const sinDesborde = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)

await suite("gimnasio-v41017", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [390, "reduce"],
    [1440, "no-preference"],
  ]) {
    const mueve = reducedMotion === "no-preference"
    await run(
      `Disco a mano y título · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion, hasTouch: width < 640 },
      async ({ page }) => {
        await page.goto(`${base}/gimnasio`)
        await page.waitForSelector(".b-disco-mano")
        await page.evaluate(() => document.fonts.ready)
        assert.equal(
          await page.locator(".b-disco").evaluate((d) => getComputedStyle(d).touchAction),
          "pan-y",
        )
        await page.locator(".b-disco").evaluate((d) => d.scrollIntoView({ block: "center" }))
        const caja = await page.locator(".b-disco").boundingBox()
        const r = Math.min(caja.width, caja.height) * 0.3
        const cx = caja.x + caja.width / 2
        const cy = caja.y + caja.height / 2
        // Un arrastre rápido por arriba del centro, de izquierda a derecha: gira a la derecha.
        await page.mouse.move(cx - r, cy - r)
        await page.mouse.down()
        for (let i = 1; i <= 8; i++) await page.mouse.move(cx - r + (i * r) / 4, cy - r)
        assert.equal(
          await page.locator(".b-disco.is-agarrado").count(),
          1,
          "El disco se ve agarrado",
        )
        const alSoltar = await giro(page)
        assert.ok(alSoltar > 45, `Giró con la mano: ${alSoltar}`)
        await page.mouse.up()
        await page.waitForTimeout(500)
        const despues = await giro(page)
        if (mueve) assert.ok(despues > alSoltar + 20, "Sigue girando con inercia")
        else assert.equal(despues, alSoltar, "Sin inercia con movimiento reducido")
        await page.waitForTimeout(2500)
        const quieto = await giro(page)
        await page.waitForTimeout(300)
        assert.equal(await giro(page), quieto, "La inercia termina")

        // Título: las dos líneas llegan a la misma anchura sin partirse ni mover lo de abajo.
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }))
        await page.waitForTimeout(150)
        const estado = () =>
          page.evaluate(() => {
            const h1 = document.querySelector(".b-hero h1")
            const [a, e] = h1.querySelectorAll("span")
            return {
              a: getComputedStyle(a).fontStretch,
              e: getComputedStyle(e).fontStretch,
              alto: h1.getBoundingClientRect().height,
              cabe: e.scrollWidth <= h1.clientWidth + 1,
            }
          })
        const reposo = await estado()
        await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }))
        await page.waitForTimeout(150)
        const abajo = await estado()
        assert.deepEqual([reposo.a, reposo.e], ["112%", "55%"])
        assert.deepEqual([abajo.a, abajo.e], mueve ? ["60%", "60%"] : ["112%", "55%"])
        assert.equal(abajo.alto, reposo.alto)
        assert.ok(abajo.cabe, "«en las cinco.» cabe en su renglón")
        assert.ok(await sinDesborde(page))
      },
    )

    await run(
      `Página de sucursal · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.addInitScript(contarViajes)
        await page.goto(`${base}/gimnasio#sucursales`)
        await page.waitForSelector("#b-suc-centro-datos .b-suc-ir")
        await page.locator("#b-suc-lagos").click()
        await page.locator("#b-suc-lagos-datos .b-suc-ir").click()
        await page.waitForSelector(".b-sucursal-cabeza h1")
        assert.equal(await page.locator("h1").textContent(), "Los Lagos")
        assert.match(page.url(), /\/gimnasio\/sucursales\/lagos$/)
        assert.equal(await page.evaluate(() => window.__viajes), mueve ? 1 : 0)
        await page.waitForFunction(() => !window.__enCurso)
        assert.equal(await page.evaluate(() => Math.round(window.scrollY)), 0)
        assert.ok(await sinDesborde(page), "Nada se sale del ancho")

        // El índice marca la sección en pantalla.
        await page.locator("#precios").evaluate((s) => s.scrollIntoView({ block: "start" }))
        await page.waitForFunction(
          () =>
            document.querySelector(".b-indice [aria-current]")?.getAttribute("href") === "#precios",
          null,
          { timeout: 3000 },
        )
        if (width >= 1000) {
          const indice = await page.locator(".b-indice").boundingBox()
          assert.ok(indice.y > 100 && indice.y < 200, "El índice se queda a la vista")
        }

        // Planea tu visita: un plan con su hora y el calendario.
        await page.locator("#visita").scrollIntoViewIfNeeded()
        await page.getByRole("radio", { name: "Solo conocer" }).check()
        await page.getByRole("button", { name: "Armar mi visita" }).click()
        await page.waitForSelector(".b-visita-plan ol")
        assert.match(await page.locator(".b-visita-plan").textContent(), /en Brío Los Lagos/)

        // Las cercanas llevan a otra sucursal, arriba de la página.
        await page.locator(".b-cercanas a").first().click()
        await page.waitForFunction(() => document.querySelector("h1")?.textContent === "Centro")
        // Arriba, con tolerancia de un píxel por el redondeo del desplazamiento en el teléfono.
        assert.ok((await page.evaluate(() => window.scrollY)) < 2)
      },
    )
  }
})
