import assert from "node:assert/strict"
import { suite } from "./restaurant-browser.mjs"

// V4.10.15: segunda vuelta de Ladera. Encabezado que acompaña e índice de la carta con scroll spy,
// vuelo al pedido, relieve real, corte del método sincronizado con el temporizador, tono opcional,
// bolsa en Blender y fuentes recortadas. Con movimiento reducido no vuela nada ni gotea nada.
await suite("cafe-v41015", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [390, "reduce"],
    [1440, "no-preference"],
  ]) {
    const mueve = reducedMotion === "no-preference"
    await run(
      `Carta, pedido y relieve · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.goto(`${base}/cafe/carta`)
        await page.waitForSelector(".l-jump a")
        // Fuentes recortadas: cargan las nuevas y no las anteriores.
        const fuentes = await page.evaluate(async () => {
          await document.fonts.ready
          return performance
            .getEntriesByType("resource")
            .map((r) => r.name)
            .filter((n) => n.endsWith(".woff2") && n.includes("/cafe/"))
        })
        assert.ok(fuentes.some((n) => n.endsWith("archivo-ladera.woff2")))
        assert.ok(!fuentes.some((n) => n.includes("-latin.woff2")))

        // Índice fijo con scroll spy: al bajar, un enlace queda marcado y el encabezado sigue a mano.
        await page.mouse.wheel(0, 1600)
        await page.waitForFunction(() =>
          document.querySelector('.l-jump a[aria-current="location"]'),
        )
        const jump = await page.locator(".l-jump").boundingBox()
        assert.ok(jump.y < 200, `el índice queda arriba (${jump.y})`)

        // Vuelo al pedido: la marca existe solo con movimiento y el número cambia.
        await page
          .getByRole("button", { name: /^Agregar / })
          .first()
          .click()
        await page.locator(".ladera-modal form button[type='submit']").click()
        const vuela = await page
          .waitForSelector(".l-vuelo", { timeout: 600 })
          .then(() => true)
          .catch(() => false)
        assert.equal(vuela, mueve)
        await page.waitForFunction(
          () => document.querySelector(".l-cart-count")?.textContent === "1",
        )

        // Relieve real en Origen: el mapa de la región y una ficha con la curva propia del lote.
        await page.goto(`${base}/cafe/origen`)
        await page.waitForSelector(".l-mapa-svg path")
        const relieve = await page.evaluate(() => ({
          pueblos: [...document.querySelectorAll(".l-mapa-pueblo")].map((n) => n.textContent),
          ficha: document.querySelector("#el-encino svg")?.getAttribute("aria-label"),
        }))
        assert.ok(relieve.pueblos.some((p) => p.includes("Coatepec")))
        assert.match(relieve.ficha ?? "", /Relieve real de la zona de Coatepec/)

        // Bolsa en Blender: la imagen sigue al lote elegido.
        await page.locator("#bolsa").scrollIntoViewIfNeeded()
        await page.getByRole("button", { name: "Suscribirme" }).click()
        await page.locator('input[name="bolsa-lote"][value="la-joya"]').check({ force: true })
        await page.waitForFunction(() =>
          document.querySelector(".l-bag-foto img")?.currentSrc.includes("bolsa-la-joya"),
        )
      },
    )

    await run(
      `El enlace de la página actual lleva a su inicio · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        const arriba = () =>
          page.waitForFunction(() => window.scrollY === 0, null, { timeout: 3000 })
        // Baja y sube un poco: en el teléfono el encabezado vuelve al subir.
        const bajar = async () => {
          await page.waitForLoadState("networkidle")
          await page.mouse.move(width / 2, 600)
          await page.mouse.wheel(0, 1800)
          await page.waitForFunction(() => window.scrollY > 600)
          await page.mouse.wheel(0, -150)
          await page.waitForTimeout(400)
        }
        const nav = page.getByRole("navigation", { name: "Navegación de la demo" })
        await page.goto(`${base}/cafe/carta`)
        await page.waitForSelector(".l-jump a")
        await bajar()
        await nav.getByRole("link", { name: "La carta" }).click()
        await arriba()
        assert.equal(await page.evaluate(() => document.activeElement?.tagName), "H1")

        // Desde un ancla de la misma página: Origen#el-encino → Origen, arriba y sin el ancla.
        await page.goto(`${base}/cafe/origen#el-encino`)
        await page.waitForFunction(() => window.scrollY > 300)
        await page.mouse.wheel(0, -150)
        await page.waitForTimeout(400)
        await nav.getByRole("link", { name: "Origen" }).click()
        await arriba()
        assert.equal(new URL(page.url()).hash, "")

        // El logotipo en Inicio.
        await page.goto(`${base}/cafe`)
        await bajar()
        await page.getByRole("link", { name: "Ladera, inicio" }).click()
        await arriba()
      },
    )

    await run(
      `Corte del método y tono · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.addInitScript(() => {
          window.__tonos = 0
          const crear = AudioContext.prototype.createOscillator
          AudioContext.prototype.createOscillator = function () {
            window.__tonos += 1
            return crear.call(this)
          }
        })
        await page.clock.install()
        await page.goto(`${base}/cafe/prepara`)
        await page.waitForSelector(".l-corte svg")
        assert.equal(
          await page.locator(".l-corte-chorro").count(),
          0,
          "sin chorro antes de iniciar",
        )
        const tono = page.getByRole("button", { name: "Tono en cada paso" })
        assert.equal(await tono.getAttribute("aria-pressed"), "false", "el tono empieza apagado")
        await tono.click()
        await page.getByRole("button", { name: "Iniciar temporizador" }).click()
        await page.clock.runFor(1000)
        assert.equal(await page.locator(".l-corte-chorro").count(), 1, "chorro al verter")
        await page.clock.runFor(59000)
        const gota = await page
          .locator(".l-corte-gota")
          .evaluate((n) => getComputedStyle(n).animationName)
        assert.equal(gota, mueve ? "l-gota" : "none")
        assert.equal(
          await page.evaluate(() => window.__tonos),
          1,
          "un tono al llegar al segundo paso",
        )
        // El dibujo no se sale de la tarjeta.
        const [corte, tarjeta] = await Promise.all([
          page.locator(".l-corte").boundingBox(),
          page.locator(".l-timer").boundingBox(),
        ])
        assert.ok(corte.x + corte.width <= tarjeta.x + tarjeta.width + 1)
      },
    )
  }
})
