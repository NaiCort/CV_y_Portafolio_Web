import assert from "node:assert/strict"
import { suite, audit, bounds, button, nav } from "./restaurant-browser.mjs"

// V4.10.13: comida corrida de Xalapa. El dueño y el cliente abren el menú del día en dos pestañas
// del mismo navegador: el «se acabó» del dueño debe llegar en vivo a la pestaña del cliente.
const VIERNES = new Date("2026-10-16T18:00:00Z") // viernes 12:00 en Xalapa
// axe mide el contraste del momento: se espera a que terminen las transiciones de color.
const quieta = (page) =>
  page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => !(a instanceof CSSTransition) || a.playState !== "running"),
  )
const opcion = (page, nombre) =>
  page.locator(".r-pizarron-opcion").filter({ has: page.getByText(nombre, { exact: true }) })

await suite("restaurante-menu-dia", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [320, "no-preference"],
    [390, "reduce"],
    [1024, "no-preference"],
    [1280, "no-preference"],
  ]) {
    await run(
      `Menú del día y modo dueño en vivo · ${width}px · ${reducedMotion}`,
      {
        viewport: { width, height: 900 },
        reducedMotion,
        ...(width < 640 ? { isMobile: true, hasTouch: true } : {}),
      },
      async ({ page, context }) => {
        await context.clock.setFixedTime(VIERNES)
        await page.goto(`${base}/restaurante`)
        await nav(page, "Menú del día")
        assert.equal(await page.locator("main h1").textContent(), "Menú del día")
        await opcion(page, "Pescado a la veracruzana").locator("input").check()
        await bounds(page)
        await audit(page)

        const dueno = await context.newPage()
        await dueno.goto(`${base}/restaurante/menu-del-dia/dueno`)
        await button(dueno, "Se acabó Pescado a la veracruzana").click()
        await dueno.getByText("Pescado a la veracruzana: se acabó.").waitFor()
        await bounds(dueno)
        await quieta(dueno)
        await audit(dueno)

        // La pestaña del cliente se entera por el evento `storage`, sin recargar.
        const sello = opcion(page, "Pescado a la veracruzana").locator(".r-sello")
        await sello.waitFor()
        assert(await opcion(page, "Pescado a la veracruzana").locator("input").isDisabled())
        await page.getByText("Se acabó Pescado a la veracruzana. Elige otro guisado.").waitFor()
        const animacion = await sello.evaluate((el) => getComputedStyle(el).animationName)
        assert.equal(animacion, reducedMotion === "reduce" ? "none" : "r-sella")

        await opcion(page, "Enfrijoladas").locator("input").check()
        await page.getByText("Apartar para una hora").click()
        await button(page, "15:00").click()
        await button(page, "Apartar mi comida").click()
        const ticket = page.locator(".r-ticket")
        await ticket.waitFor()
        assert.equal(await page.evaluate(() => document.activeElement.id), "ticket-titulo")
        assert.match(await ticket.textContent(), /Apartada para las 15:00/)
        await page.waitForTimeout(reducedMotion === "reduce" ? 0 : 400)
        await bounds(page)
        await quieta(page)
        await audit(page)

        // El apartado aparece en la lista del dueño y «Entregado» llega al comprobante.
        const fila = dueno.locator(".r-dueno-apartados li").filter({ hasText: "CC-101" })
        await fila.waitFor()
        await button(dueno, "Entregado CC-101").click()
        await page.getByText("El dueño ya lo marcó como entregado.").waitFor()
        await dueno.close()
        return { width }
      },
    )
  }
})
