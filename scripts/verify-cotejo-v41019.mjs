import assert from "node:assert/strict"
import fs from "node:fs/promises"
import { audit, suite } from "./restaurant-browser.mjs"

// V4.10.19: segunda vuelta de Cotejo, en el navegador real. El encabezado acompaña (y se esconde al
// bajar en el teléfono), las calculadoras son una hoja de cálculo (fórmula, miles, tope de RESICO,
// celda que parpadea, borde bajo el cursor solo en escritorio), el recibo se recompone con FLIP, el
// previo se imprime solo y se lleva al calendario, cada obligación baja su .ics y las palomas de los
// encabezados se mueven con el desplazamiento. Cada escenario pasa la auditoría de accesibilidad.
const sinDesborde = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
const animando = (locator) => locator.evaluate((n) => n.getAnimations().length)

await suite("cotejo-v41019", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [1440, "reduce"],
  ]) {
    const telefono = width < 640
    await run(
      `Encabezado que acompaña y anclas · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion, hasTouch: telefono },
      async ({ page }) => {
        await page.goto(`${base}/despacho`)
        await page.waitForSelector(".d-recibo")
        await page.mouse.wheel(0, 900)
        await page.waitForTimeout(500)
        const cab = page.locator(".d-cab-borde")
        if (telefono) assert.equal(await cab.getAttribute("data-oculto"), "", "Se esconde al bajar")
        else assert.equal(Math.round((await cab.boundingBox()).y), 44, "Sigue pegado arriba")
        await page.mouse.wheel(0, -200)
        await page.waitForTimeout(500)
        assert.equal(await cab.getAttribute("data-oculto"), null, "Vuelve al subir")
        // Una sección con ancla queda debajo del encabezado, no tapada.
        await page.goto(`${base}/despacho#herramientas`)
        await page.waitForTimeout(800)
        const abajo = await cab.evaluate((n) => n.getBoundingClientRect().bottom)
        const seccion = await page
          .locator("#herramientas")
          .evaluate((n) => n.getBoundingClientRect().top)
        assert.ok(
          seccion >= abajo - 1,
          `La sección (${seccion}) empieza bajo el encabezado (${abajo})`,
        )
        assert.ok(await sinDesborde(page), "Nada se sale del ancho")
        await audit(page)
      },
    )
  }

  await run(
    "Calculadoras como hoja de cálculo · 1440px",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" },
    async ({ page }) => {
      await page.goto(`${base}/despacho/calculadoras`)
      await page.waitForSelector("#d-c-ingresos")
      const ingresos = page.locator("#d-c-ingresos")
      assert.equal(await ingresos.inputValue(), "40,000")
      await ingresos.fill("")
      await ingresos.pressSequentially("64200")
      assert.equal(await ingresos.inputValue(), "64,200", "Separador de miles al escribir")
      // Solo parpadean las celdas que cambiaron (A4).
      const celdas = page.locator(".d-celda")
      assert.ok((await animando(celdas.nth(1))) > 0, "La celda del ISR parpadea")
      await page.waitForTimeout(300)
      // Cambiar lo facturado a personas morales mueve la retención y no el ISR.
      await page.locator("#d-c-morales").fill("20000")
      assert.equal(await page.locator("#d-c-morales").inputValue(), "20,000")
      assert.ok((await animando(celdas.nth(2))) > 0, "La retención cambió: parpadea")
      assert.equal(await animando(celdas.nth(1)), 0, "El ISR no cambió: no parpadea")
      await page.waitForTimeout(300)
      await celdas.nth(1).click()
      assert.equal(await page.locator(".d-fx-formula").textContent(), "=B1 × 1.5 %")
      // Tope de RESICO.
      await ingresos.fill("300000")
      assert.match(await page.locator(".d-tope").textContent(), /\$3,600,000 al año/)
      // A5: borde bajo el cursor, en el escritorio.
      const caja = await page.locator(".d-hoja-zona").boundingBox()
      await page.mouse.move(caja.x + 600, caja.y + 200)
      await page.waitForTimeout(100)
      assert.equal(await page.locator(".d-fondo-hoja").getAttribute("data-celda"), "")
      assert.equal(await page.locator(".d-fondo-hoja [data-activa]").count(), 2)
      await audit(page)
    },
  )

  await run(
    "Calculadoras en el teléfono · 390px",
    {
      viewport: { width: 390, height: 844 },
      reducedMotion: "no-preference",
      hasTouch: true,
      isMobile: true,
    },
    async ({ page }) => {
      await page.goto(`${base}/despacho/calculadoras`)
      await page.waitForSelector(".d-tabs button")
      const arriba = await page.$$eval(".d-tabs button", (l) =>
        l.map((b) => Math.round(b.getBoundingClientRect().top)),
      )
      assert.equal(new Set(arriba).size, 1, "Las tres pestañas en un renglón")
      await page.locator("#d-c-ingresos").fill("123456789")
      assert.equal(await page.locator("#d-c-ingresos").inputValue(), "123,456,789")
      await page.locator(".d-celda").first().tap()
      assert.equal(
        await page.locator(".d-fondo-hoja").getAttribute("data-celda"),
        null,
        "Sin cursor no hay borde de selección",
      )
      assert.ok(await sinDesborde(page), "Nada se sale del ancho")
      await audit(page)
    },
  )

  for (const reducedMotion of ["no-preference", "reduce"]) {
    await run(
      `Recibo con FLIP y palomas con el desplazamiento · ${reducedMotion}`,
      { viewport: { width: 1440, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.goto(`${base}/despacho`)
        const recibo = page.locator(".d-recibo")
        await recibo.scrollIntoViewIfNeeded()
        // La portada llega prerenderizada: se espera a que React la tome antes de elegir régimen.
        await page.waitForLoadState("networkidle")
        await page.waitForTimeout(600)
        const piezas = await page.evaluate(async () => {
          const r = document.querySelector(".d-recibo")
          const antes = r.querySelector(".d-recibo-nombre").textContent
          document.querySelector(".d-regimenes label:not(.is-on)").click()
          await new Promise((listo) => requestAnimationFrame(listo))
          if (r.querySelector(".d-recibo-nombre").textContent === antes) return -1
          if (r !== document.querySelector(".d-recibo")) return -2
          return [...r.querySelectorAll("[data-flip]")].filter((p) => p.getAnimations().length)
            .length
        })
        assert.ok(piezas >= 0, `El recibo cambia en su lugar (${piezas})`)
        if (reducedMotion === "reduce") assert.equal(piezas, 0, "Con movimiento reducido, quieto")
        else assert.ok(piezas > 0, "Las piezas del recibo se acomodan")
        await page.goto(`${base}/despacho/precios`)
        const paloma = page.locator(".d-cabeza .d-paloma").first()
        const antes = await paloma.evaluate((n) => getComputedStyle(n).translate)
        await page.mouse.wheel(0, 400)
        await page.waitForTimeout(400)
        const despues = await paloma.evaluate((n) => getComputedStyle(n).translate)
        assert.ok(["none", "0px"].includes(antes), `Carga quieta (${antes})`)
        if (reducedMotion === "reduce") assert.ok(["none", "0px"].includes(despues))
        else assert.notEqual(despues, antes, "Se mueve con el desplazamiento")
        assert.equal(await page.locator(".d-fondo-hoja").count(), 1, "Precios trae la cuadrícula")
      },
    )
  }

  await run(
    "Expediente: fechas, paloma, imprimir y calendario",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" },
    async ({ page, context }) => {
      await context.addInitScript(() => {
        window.__impresiones = 0
        window.print = () => {
          window.__impresiones += 1
        }
      })
      await page.goto(`${base}/despacho/expediente`)
      await page.getByRole("button", { name: "Abrir el expediente de ejemplo" }).click()
      await page.waitForSelector(".d-previo")
      assert.match(await page.locator(".d-previo-cab").textContent(), /Vence el \w+ \d+ de \w+/)
      assert.match(await page.locator(".d-previo-cab").textContent(), /Faltan? \d+ días?|Vence hoy/)
      await page.getByRole("button", { name: "Aprobar el previo" }).click()
      const traza = page.locator(".d-semaforo-panel .d-paloma-traza path")
      assert.ok((await animando(traza)) > 0, "La paloma se traza")
      await page.waitForTimeout(400)
      assert.equal(await traza.evaluate((n) => getComputedStyle(n).strokeDashoffset), "0px")
      // Imprimir: solo el previo.
      await page.getByRole("button", { name: "Imprimir el previo" }).click()
      assert.equal(await page.evaluate(() => window.__impresiones), 1)
      await page.emulateMedia({ media: "print" })
      const visible = (s) =>
        page
          .locator(s)
          .first()
          .evaluate((n) => getComputedStyle(n).display !== "none")
      assert.ok(await visible(".d-previo"), "El previo se imprime")
      assert.ok(await visible(".d-solo-impresion"), "Con el nombre del cliente")
      for (const s of [".d-cab-borde", ".d-documentos", ".d-previo-acciones", ".d-semaforo-panel"])
        assert.ok(!(await visible(s)), `${s} no se imprime`)
      await page.emulateMedia({ media: "screen" })
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")))
      assert.equal(
        await page.evaluate(() => document.documentElement.classList.contains("d-imprime-previo")),
        false,
      )
      // Llevar el vencimiento al calendario.
      const [descarga] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button", { name: /^Agregar el día \d+ a mi calendario$/ }).click(),
      ])
      assert.match(descarga.suggestedFilename(), /^cotejo-previo-\w+\.ics$/)
      const ics = await fs.readFile(await descarga.path(), "utf8")
      assert.match(ics, /BEGIN:VEVENT[\s\S]*DTSTART[\s\S]*SUMMARY:Pago de ISR e IVA de \w+/)
      await audit(page)
    },
  )

  await run(
    "Calendario: cada obligación baja su .ics",
    { viewport: { width: 390, height: 900 }, reducedMotion: "reduce" },
    async ({ page }) => {
      await page.goto(`${base}/despacho/calendario`)
      await page.waitForSelector(".d-cal-ics")
      const [descarga] = await Promise.all([
        page.waitForEvent("download"),
        page.locator(".d-cal-ics").first().click(),
      ])
      assert.match(descarga.suggestedFilename(), /^cotejo-.+\.ics$/)
      const ics = await fs.readFile(await descarga.path(), "utf8")
      assert.match(ics, /BEGIN:VCALENDAR[\s\S]*BEGIN:VEVENT[\s\S]*END:VCALENDAR/)
      await page
        .locator("[role='status']", { hasText: /^Se descargó «.+» para tu calendario\.$/ })
        .waitFor()
      assert.ok(await sinDesborde(page))
      await audit(page)
    },
  )
})
