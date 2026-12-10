import assert from "node:assert/strict"
import { audit, suite } from "./restaurant-browser.mjs"

// V4.10.18: segunda vuelta de Rosales y Vértice, en el navegador real. El encabezado sigue al
// desplazar (y se esconde al bajar en el teléfono), el cambio de taller regresa arriba, el tablero se
// enciende una vez (o queda quieto con movimiento reducido), la orden es una inspección con registro,
// el disco de freno gira con el desplazamiento solo en pantallas anchas y el mapa no deja avisos en
// la consola. Cada escenario pasa además la auditoría de accesibilidad de la suite.
const sinDesborde = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
const conTema = (context, tema) =>
  context.addInitScript((t) => localStorage.setItem("taller-tema-v1", t), tema)

await suite("taller-v41018", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [390, "reduce"],
    [1440, "no-preference"],
  ]) {
    const mueve = reducedMotion === "no-preference"
    const telefono = width < 640
    await run(
      `Encabezado, cambio de taller y tablero · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion, hasTouch: telefono },
      async ({ page }) => {
        await page.goto(`${base}/taller`)
        await page.waitForSelector(".t-tablero")
        await page.evaluate(() => document.fonts.ready)
        assert.equal(
          await page.locator(".t-tablero").getAttribute("data-fase"),
          mueve ? "apagado" : "listo",
          "El tablero espera a entrar en pantalla (o queda quieto)",
        )
        // Bajar hasta el tablero: el encabezado sigue arriba (o se esconde en el teléfono).
        await page.locator(".t-tablero").evaluate((n) => n.scrollIntoView({ block: "center" }))
        await page.mouse.wheel(0, 120)
        await page.waitForTimeout(400)
        const cab = page.locator(".t-cab-borde")
        if (telefono) assert.equal(await cab.getAttribute("data-oculto"), "", "Se esconde al bajar")
        else assert.equal(Math.round((await cab.boundingBox()).y), 44, "Sigue pegado arriba")
        await page.waitForTimeout(mueve ? 1600 : 50)
        assert.equal(await page.locator(".t-tablero").getAttribute("data-fase"), "listo")
        assert.equal(await page.locator(".t-testigo[data-urgente]").count(), 3)
        // Tras el parpadeo, los urgentes que nadie eligió quedan apagados, como los demás.
        await page.waitForTimeout(mueve ? 2200 : 50)
        const colores = await page.$$eval(".t-testigo:not([aria-pressed='true']) svg", (l) =>
          l.map((s) => getComputedStyle(s).color),
        )
        assert.equal(new Set(colores).size, 1, `Solo el elegido se enciende: ${colores}`)
        // Volver a mostrar el encabezado y cambiar de taller: la página regresa arriba.
        await page.mouse.wheel(0, -200)
        await page.waitForTimeout(400)
        await page.locator('[aria-label^="Cambiar de taller"]').click()
        await page.locator('.t-temas-botones [aria-label^="Vértice"]').click()
        await page.waitForFunction(() => window.scrollY === 0)
        await page.waitForTimeout(500)
        assert.equal(await page.locator(".taller-root").getAttribute("data-tema"), "vertice")
        assert.equal(await page.locator(".t-agujas").count(), 1, "Vértice trae agujas")
        assert.ok(await sinDesborde(page), "Nada se sale del ancho")
        await audit(page)
      },
    )
  }

  await run(
    "Inspección digital: registro, lo que está bien, imprimir",
    { viewport: { width: 390, height: 900 }, reducedMotion: "reduce" },
    async ({ page, context }) => {
      await conTema(context, "vertice")
      await page.goto(`${base}/taller/consulta?folio=VX-CEN-1182&placas=YKZ-418-B`)
      await page.waitForSelector(".t-registro li")
      assert.equal(await page.locator(".t-registro li").count(), 4)
      assert.equal(await page.locator(".t-registro li.is-pendiente").count(), 1)
      assert.equal(await page.locator(".t-bien li").count(), 5)
      await page.emulateMedia({ media: "print" })
      assert.equal(
        await page.locator(".t-consulta-salida").evaluate((n) => getComputedStyle(n).display),
        "none",
        "Al imprimir se quitan los botones",
      )
      await page.emulateMedia({ media: "screen" })
      assert.ok(await sinDesborde(page))
      await audit(page)
    },
  )

  for (const [width, esperado] of [
    [1440, 60],
    [390, 1],
  ]) {
    await run(
      `Disco de freno · ${width}px`,
      { viewport: { width, height: 900 }, reducedMotion: "no-preference" },
      async ({ page }) => {
        const pedidos = []
        page.on("request", (r) => r.url().includes("/taller/disco/") && pedidos.push(r.url()))
        await page.goto(`${base}/taller`)
        await page.waitForLoadState("networkidle")
        // La carga diferida nativa puede pedir ya la imagen fija (unos 7 KB); los otros 59 cuadros no.
        assert.ok(
          pedidos.every((u) => u.endsWith("/taller/disco/00.webp")),
          "Al cargar la página solo puede bajar la imagen fija",
        )
        await page.locator("#precios").evaluate((n) => n.scrollIntoView({ block: "start" }))
        await page.waitForLoadState("networkidle")
        await page.waitForTimeout(500)
        const antes = await page.locator(".t-disco").getAttribute("src")
        await page.mouse.wheel(0, 150)
        await page.waitForTimeout(400)
        const despues = await page.locator(".t-disco").getAttribute("src")
        assert.equal(new Set(pedidos).size, esperado)
        if (esperado > 1) assert.notEqual(despues, antes, "Gira con el desplazamiento")
        else assert.equal(despues, "/taller/disco/00.webp", "En el teléfono queda fija")
      },
    )
  }

  await run(
    "Mapa de Vértice sobre el mapa base, sin avisos",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
    async ({ page, context }) => {
      await conTema(context, "vertice")
      const avisos = []
      page.on("console", (m) => ["warning", "error"].includes(m.type()) && avisos.push(m.text()))
      await page.goto(`${base}/taller`)
      await page.locator(".t-mapa, [class*='mapa']").first().scrollIntoViewIfNeeded()
      await page.waitForSelector(".maplibregl-canvas", { timeout: 20_000 })
      await page.waitForTimeout(2500)
      assert.equal(await page.locator(".t-pin").count(), 4)
      assert.deepEqual(avisos, [], "Consola limpia")
    },
  )
})
