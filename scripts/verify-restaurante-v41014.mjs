import assert from "node:assert/strict"
import { suite, audit, bounds } from "./restaurant-browser.mjs"

// V4.10.14: diseño y movimiento de la carta de Patio 12. Color de cada foto mientras carga, grano de
// papel, aparición con recorte ligada al scroll, reacomodo FLIP al filtrar y la foto que viaja de la
// tarjeta al diálogo. Con movimiento reducido, nada de eso se mueve.
const reposo = (page) =>
  page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => a.playState !== "running" || a.timeline !== document.timeline),
  )

await suite("restaurante-v41014", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [390, "reduce"],
    [1440, "no-preference"],
  ]) {
    const mueve = reducedMotion === "no-preference"
    await run(
      `Carta con papel, recorte, reacomodo y foto compartida · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.goto(`${base}/restaurante/carta`)
        await page.waitForSelector(".r-carta-content .r-menu-item")
        const carta = await page.evaluate(() => {
          const marco = document.querySelector(".r-carta-content .r-gallery-frame")
          return {
            color: marco.querySelector("img").style.backgroundColor,
            papel: getComputedStyle(document.querySelector(".r-page-content")).backgroundImage,
            recorte: getComputedStyle(marco).animationName,
          }
        })
        assert.match(carta.color, /^rgb\(/, "cada foto lleva su color mientras carga")
        assert.match(carta.papel, /feTurbulence/, "la carta lleva grano de papel")
        assert.equal(carta.recorte, mueve ? "r-destapa" : "none")

        // Aparición con recorte: un plato que asoma por abajo sigue tapado; uno ya visible, no.
        await page.mouse.wheel(0, 1400)
        await page.waitForTimeout(300)
        const recortes = await page.$$eval(".r-carta-content .r-gallery-frame", (marcos) =>
          marcos.map((marco) => ({
            top: marco.getBoundingClientRect().top,
            clip: getComputedStyle(marco).clipPath,
          })),
        )
        const visible = recortes.find(({ top }) => top > 150 && top < 450)
        if (visible) assert.match(visible.clip, mueve ? /^inset\(0/ : /^none$/)

        // Reacomodo: al evitar el huevo se van los huevos rancheros y los platos de abajo suben.
        await page.evaluate(() => document.querySelector(".r-menu-count").scrollIntoView())
        await page.getByLabel("Evitar").selectOption("Huevo")
        const deslizan = await page
          .waitForFunction(
            () =>
              document.getAnimations().filter((a) => a.effect?.target?.matches?.(".r-menu-item"))
                .length,
            null,
            { timeout: 1500 },
          )
          .then((h) => h.jsonValue())
          .catch(() => 0)
        if (mueve) assert.ok(deslizan > 0, "algún plato se desliza o aparece")
        else assert.equal(deslizan, 0)
        await reposo(page)
        await page.getByLabel("Evitar").selectOption("")
        await reposo(page)

        // Foto compartida: la primera vez se elige cómo pedir y no hay transición.
        await page.evaluate(() => {
          window.__transiciones = 0
          const original = document.startViewTransition?.bind(document)
          if (original)
            document.startViewTransition = (cambio) => {
              window.__transiciones++
              return original(cambio)
            }
        })
        const plato = page.locator(".r-carta-content .r-menu-item").first()
        await plato.getByText("Ver y personalizar").click()
        await page
          .locator(".restaurant-modal")
          .getByRole("button", { name: /Para llevar/ })
          .click()
        await page.waitForSelector(".restaurant-modal .r-gallery-frame")
        await page.keyboard.press("Escape")
        await page.waitForSelector(".restaurant-modal", { state: "detached" })
        assert.equal(await page.evaluate(() => window.__transiciones), 0)

        await plato.getByText("Ver y personalizar").click()
        await page.waitForSelector(".restaurant-modal .r-gallery-frame")
        await page.waitForTimeout(400)
        await bounds(page)
        await audit(page)
        await page.keyboard.press("Escape")
        await page.waitForSelector(".restaurant-modal", { state: "detached" })
        await page.waitForTimeout(400)
        const cierre = await page.evaluate(() => ({
          transiciones: window.__transiciones,
          foco: document.activeElement?.getAttribute("aria-label"),
          nombres: document.querySelectorAll('[style*="view-transition-name"]').length,
        }))
        assert.equal(cierre.transiciones, mueve ? 2 : 0, "la foto viaja al abrir y al cerrar")
        assert.match(cierre.foco, /^Elegir /, "el foco vuelve al botón del plato")
        assert.equal(cierre.nombres, 0, "no quedan nombres de transición en las tarjetas")
        await audit(page)
      },
    )
  }
})
