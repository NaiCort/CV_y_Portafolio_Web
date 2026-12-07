import assert from "node:assert/strict"
import { suite, audit as auditar, bounds, button } from "./restaurant-browser.mjs"

// Celosía (V4.12.0): torre que gira, pisos, ficha, recorrido 360° con la política de contenido
// aplicada, plan de pagos, apartado y visita. 5B está disponible y 5C vendido en el inventario
// de la semilla fija (src/giros/inmobiliaria/lib/inventario.js).
const LIBRE = "5B"
const VENDIDO = "5C"

const go = async (page, base, path) => {
  await page.goto(`${base}${path}`)
  await page.locator("main h1").waitFor()
}
// axe mide colores reales: se espera a que terminen fundidos y transiciones.
const audit = async (page) => {
  await page.waitForFunction(() =>
    document
      .querySelector(".cel-root")
      .getAnimations({ subtree: true })
      .every((a) => a.playState !== "running"),
  )
  await auditar(page)
}
const src = (page) => page.locator(".cel-torre img").getAttribute("src")

await suite("inmobiliaria", async ({ run, base }) => {
  for (const width of [320, 390, 768, 1024, 1440])
    await run(
      `Recorrido de Celosía · ${width}px`,
      {
        viewport: { width, height: 900 },
        ...(width < 640 ? { isMobile: true, hasTouch: true } : {}),
        reducedMotion: width === 1440 ? "no-preference" : "reduce",
      },
      async ({ page }) => {
        for (const path of [
          "/inmobiliaria",
          "/inmobiliaria/piso/5",
          `/inmobiliaria/depa/${LIBRE}`,
          `/inmobiliaria/depa/${VENDIDO}`,
          "/inmobiliaria/creditos",
        ]) {
          await go(page, base, path)
          assert.equal(await page.locator("h1").count(), 1, `Un h1 en ${path}`)
          assert.equal(await page.locator('a[href="#"]').count(), 0)
          await bounds(page)
          await audit(page)
        }

        // Torre: el control deslizante y los botones cambian la vista; la lista elige el piso y
        // su silueta queda marcada sobre la imagen.
        await go(page, base, "/inmobiliaria")
        await page.waitForFunction(() => document.querySelector(".cel-torre img").complete)
        assert.equal(await src(page), "/inmobiliaria/torre/vista-00.webp")
        await page.getByRole("button", { name: "Girar la torre a la derecha" }).click()
        assert.equal(await src(page), "/inmobiliaria/torre/vista-01.webp")
        await page.locator(".cel-giro input").fill("6")
        assert.equal(await src(page), "/inmobiliaria/torre/vista-06.webp")
        await page.locator(".cel-pisos button", { hasText: "Piso 5" }).click()
        assert.equal(await page.locator('polygon[data-piso="5"]').getAttribute("class"), "activa")
        await audit(page)
        // Arrastre (ratón) en escritorio: gira; un toque sin arrastre elige el piso tocado.
        if (width >= 1024) {
          const caja = await page.locator(".cel-torre-escena").boundingBox()
          const y = caja.y + caja.height * 0.45
          await page.mouse.move(caja.x + caja.width * 0.3, y)
          await page.mouse.down()
          await page.mouse.move(caja.x + caja.width * 0.7, y, { steps: 8 })
          await page.mouse.up()
          assert.notEqual(await src(page), "/inmobiliaria/torre/vista-06.webp", "El arrastre gira")
          const piso = page.locator('polygon[data-piso="8"]')
          await piso.click({ force: true })
          await page.locator(".cel-ficha-piso", { hasText: "Piso 8" }).waitFor()
        }
        await page.locator('.cel-ficha-piso a[href^="/inmobiliaria/piso/"]').click()
        await page.waitForURL(/\/inmobiliaria\/piso\/\d+$/)

        // Ficha: recorrido 360° bajo la política de contenido real, con cambio de cuarto.
        await go(page, base, `/inmobiliaria/depa/${LIBRE}`)
        await page.getByRole("button", { name: "Abrir el recorrido 360°" }).click()
        await page.locator(".cel-visor-lienzo canvas").waitFor()
        await page.locator(".cel-marcador").first().waitFor({ state: "attached" })
        await page.locator(".cel-cuartos").getByRole("button", { name: "Baño" }).click()
        await page.waitForFunction(() =>
          [...document.querySelectorAll(".cel-marcador")].some(
            (m) => m.textContent === "Recámara →",
          ),
        )
        await audit(page)

        // Plan de pagos, apartado (cinco estados) y visita.
        await page.locator(".cel-plan", { hasText: "Contado" }).click()
        assert.match(await page.locator(".cel-cifra-total dd").textContent(), /\$4,248,900/)
        await button(page.locator(".cel-flujo"), "Apartar este departamento").click()
        await button(page.locator(".cel-flujo"), "Confirmar el apartado simulado").click()
        await page.locator(".cel-flujo-ok", { hasText: "Listo: apartaste" }).waitFor()
        assert.equal(await page.locator(".cel-estado").textContent(), "Apartado por ti")
        await audit(page)
        await go(page, base, "/inmobiliaria/piso/5")
        assert.equal(
          await page
            .locator(`.cel-plano a[href="/inmobiliaria/depa/${LIBRE}"] polygon`)
            .getAttribute("data-estado"),
          "tuyo",
        )
        await go(page, base, `/inmobiliaria/depa/${LIBRE}`)
        await button(page.locator(".cel-flujo"), "Cancelar el apartado").click()
        await page.locator(".cel-flujo", { hasText: "Cancelaste el apartado" }).waitFor()
        await page.locator(".cel-horas label").first().click()
        await page.locator("#visita button", { hasText: "Agendar el" }).click()
        await page.locator("#visita .cel-flujo-ok").waitFor()
        await audit(page)

        // Llamada comercial real con el identificador de la demo.
        assert.equal(
          await page.getByRole("link", { name: "Cotiza un sitio como este" }).getAttribute("href"),
          "/cotizador?demo=celosia",
        )
      },
    )
})
