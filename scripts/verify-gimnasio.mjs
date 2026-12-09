import assert from "node:assert/strict"
import { suite, audit, bounds, button, dialog, abrirTemas } from "./restaurant-browser.mjs"

const guardado = (page, clave) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), clave)
const go = async (page, base, path) => {
  await page.goto(`${base}${path}`)
  await page.locator("main h1").waitFor()
}
// Navega con el menú visible a ese ancho: la barra en escritorio o «Menú» en teléfono y tableta.
const navegar = async (page, nombre) => {
  const barra = page.locator(".b-header .b-nav")
  if (await barra.isVisible()) await barra.getByRole("link", { name: nombre, exact: true }).click()
  else {
    await page.locator(".b-btn-menu").click()
    await page.locator("#b-menu-movil").getByRole("link", { name: nombre, exact: true }).click()
  }
  await page.locator("main h1").waitFor()
  await page.locator("#b-menu-movil").waitFor({ state: "hidden" })
}

await suite("gimnasio", async ({ run, base }) => {
  for (const width of [320, 390, 768, 1024, 1440])
    await run(
      `Recorrido completo de Brío · ${width}px`,
      {
        viewport: { width, height: 900 },
        ...(width < 640 ? { isMobile: true, hasTouch: true } : {}),
        reducedMotion: width === 1440 ? "no-preference" : "reduce",
      },
      async ({ page }) => {
        // V4.10.16: cuenta las transiciones de vista en curso hasta que terminan (`finished`).
        await page.addInitScript(() => {
          window.__transiciones = 0
          const original = document.startViewTransition?.bind(document)
          if (original)
            document.startViewTransition = (callback) => {
              const transicion = original(callback)
              window.__transiciones += 1
              transicion.finished.finally(() => (window.__transiciones -= 1))
              return transicion
            }
        })
        for (const path of [
          "/gimnasio",
          "/gimnasio/clases",
          "/gimnasio/planes",
          "/gimnasio/alta",
          "/gimnasio/socio",
          "/gimnasio/coaches",
          "/gimnasio/tienda",
          "/gimnasio/tienda/guantes",
          "/gimnasio/carrito",
          "/gimnasio/primera-visita",
          "/gimnasio/creditos",
        ]) {
          await go(page, base, path)
          assert.equal(await page.locator("h1").count(), 1, `Un h1 en ${path}`)
          await bounds(page)
          await audit(page)
        }

        // Inicio: el selector de tema vive en el encabezado y no se encima con el disco ni con el
        // aforo (V4.10.10; antes flotaba sobre el disco en el teléfono y sobre «Natura»).
        await go(page, base, "/gimnasio")
        const caja = (s) => page.locator(s).first().boundingBox()
        const cruzan = (a, b) =>
          a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
        const temas = await caja(".b-temas")
        const encabezado = await caja(".b-header")
        assert(
          temas.y >= encabezado.y && temas.y + temas.height <= encabezado.y + encabezado.height,
        )
        // El disco es un círculo: su caja crece al girar, así que se mide contra el círculo.
        const disco = await page.locator(".b-disco").evaluate((d) => {
          const r = d.getBoundingClientRect()
          return { x: r.x + r.width / 2, y: r.y + r.height / 2, radio: d.offsetWidth / 2 }
        })
        const cercaX = Math.max(temas.x, Math.min(disco.x, temas.x + temas.width))
        const cercaY = Math.max(temas.y, Math.min(disco.y, temas.y + temas.height))
        assert(
          Math.hypot(cercaX - disco.x, cercaY - disco.y) > disco.radio,
          "El selector no tapa el disco",
        )
        for (const celda of await page.locator(".b-aforo > div").all())
          assert(!cruzan(temas, await celda.boundingBox()), "El selector no tapa el aforo")
        // El disco gira con el desplazamiento (CSS); con movimiento reducido queda quieto.
        const giro = () => page.locator(".b-disco").evaluate((d) => getComputedStyle(d).rotate)
        const antes = await giro()
        await page.mouse.wheel(0, 400)
        await page.waitForTimeout(300)
        const despues = await giro()
        if (width === 1440) assert.notEqual(antes, despues, "El disco gira al desplazarse")
        else assert.equal(despues, "-18deg", "Disco quieto con movimiento reducido")
        await page.mouse.wheel(0, -400)

        // Inicio: las tarjetas de clase son el enlace; el video corre solo al activarlas.
        const tarjeta = page.locator("#clases a.b-clase-tarjeta").first()
        await tarjeta.scrollIntoViewIfNeeded()
        assert.equal(await page.locator("#clases video").count(), 0, "Ningún video al cargar")
        if (width === 1440) {
          await tarjeta.hover()
          await page.waitForFunction(() => {
            const v = document.querySelector("#clases .b-clase-tarjeta.is-activa video")
            return v && !v.paused && v.currentTime > 0.3
          })
          await page.mouse.move(2, 2)
          await page.waitForFunction(() => document.querySelector("#clases video")?.paused)
        } else if (width < 640) {
          await tarjeta.tap()
          assert.match(await tarjeta.getAttribute("class"), /is-activa/, "El primer toque activa")
          assert.equal(new URL(page.url()).pathname, "/gimnasio", "El primer toque no navega")
          await tarjeta.tap()
          await page.waitForURL(/\/gimnasio\/clases/)
        }

        // Primera visita: horas tranquilas de las cinco sucursales.
        await go(page, base, "/gimnasio/primera-visita")
        assert.equal(await page.locator(".b-tabla-tranquilas tbody tr").count(), 5)

        // Clases: filtro por nivel, reservar un lugar y agregarlo al calendario.
        await go(page, base, "/gimnasio/clases")
        await page.locator(".b-chip", { hasText: "Para empezar" }).click()
        for (const s of await page.locator(".b-sesiones strong").allTextContents())
          assert(["Movilidad", "Ritmo"].includes(s), `Nivel para empezar: ${s}`)
        await page.locator(".b-chip", { hasText: "Todos" }).first().click()
        const dias = page.locator(".b-chips").first().locator("label")
        let d = 0
        while (!(await page.locator(".b-sesiones .b-btn-p").count())) await dias.nth(++d).click()
        await page.locator(".b-sesiones .b-btn-p").first().click()
        // V4.10.16: la ventana se abre con una transición de vista (250 ms); mientras corre, el
        // navegador no entrega los clics a la página. Se espera a que termine.
        await page.waitForFunction(() => !window.__transiciones)
        const libre = dialog(page).locator(".b-lugares-rejilla label:not(.is-ocupado)").first()
        if (await libre.count()) await libre.click()
        await dialog(page).locator("input[name=nombre]").fill("Luis")
        await bounds(page)
        await audit(page)
        await dialog(page).locator("button[type=submit]").click()
        await dialog(page).locator(".b-reserva-hecha").waitFor()
        assert.match(await dialog(page).textContent(), /Qué traer/)
        const [ics] = await Promise.all([
          page.waitForEvent("download"),
          button(dialog(page), "Agregar a mi calendario").click(),
        ])
        assert.match(ics.suggestedFilename(), /^brio-BR-\d+\.ics$/)
        await button(dialog(page), "Cerrar").click()
        assert.equal(
          (await guardado(page, "brio-reservas-v1")).reservas.length,
          1,
          "Reserva guardada",
        )

        // Planes y alta: errores, firma y confirmación sin guardar nada.
        await navegar(page, "Planes")
        await page.getByRole("link", { name: "Elegir Club" }).first().click()
        await page.locator('input[name="plan"]:checked').waitFor()
        // La barra se carga con el plan: dos discos por lado en Club, tres en Total.
        const discos = () =>
          page
            .locator(".b-barra-disco")
            .evaluateAll((todos) => todos.filter((d) => getComputedStyle(d).opacity === "1").length)
        await page.waitForTimeout(500)
        assert.equal(await discos(), 4, "Club: dos discos por lado")
        await page.locator(".b-alta-plan", { hasText: "Total" }).click()
        await page.waitForTimeout(600)
        assert.equal(await discos(), 6, "Total: tres discos por lado")
        await page.locator(".b-alta-plan", { hasText: "Club" }).click()
        await button(page, "Continuar").click()
        await button(page, "Continuar").click()
        assert.equal(await page.locator(".b-error").count(), 3, "Tres errores en la cuenta")
        await page.fill("#b-alta-nombre", "Ana López")
        await page.fill("#b-alta-correo", "ana@ejemplo.com")
        await page.fill("#b-alta-telefono", "2281234567")
        await button(page, "Continuar").click()
        await button(page, "Entendido, continuar").click()
        await page.check("#b-alta-acepta")
        await page.fill("#b-alta-firma", "ana lopez")
        await button(page, "Continuar").click()
        await button(page, "Confirmar alta").click()
        await page.locator(".b-alta-hecha").waitFor()
        await audit(page)

        // Área de socio: entrar, reloj y congelar.
        await go(page, base, "/gimnasio/socio")
        await button(page, "Usar el perfil de ejemplo").click()
        await button(page, "Entrar").click()
        await page.locator(".b-area-cabeza h1").waitFor()
        // El pase muestra la clase reservada en Clases y los discos de visitas del mes.
        assert.match(await page.locator(".b-pase-clase").textContent(), /Tu próxima clase/)
        assert(await page.locator(".b-mes li").count(), "Visitas del mes")
        await button(page, "Conectar reloj").click()
        await button(dialog(page), "Conectar (simulado)").click()
        await page.locator(".b-reloj-datos").waitFor()
        await button(page, "Congelar").click()
        await page.getByRole("button", { name: /Congelar 1 mes/ }).click()
        assert.match(await page.locator(".b-membresia dl").textContent(), /Congelada/)
        await bounds(page)
        await audit(page)

        // Coaches: evaluación gratuita y paquete al carrito.
        await navegar(page, "Coaches")
        await button(page, "Evaluación con Rafa").click()
        // El primer día (desde el segundo) con alguna hora libre: según la fecha, un día puede
        // no tener ninguna (el 8/12/2026 Rafa no tenía; V4.12.1).
        const libres = dialog(page).locator('input[name="eva-hora"]:not([disabled])')
        const diasEva = dialog(page).locator('input[name="eva-dia"]')
        for (let i = 1; i < (await diasEva.count()); i++) {
          await diasEva.nth(i).check({ force: true })
          if (await libres.count()) break
        }
        await libres.first().check({ force: true })
        await dialog(page).locator("#b-eva-nombre").fill("Luis")
        await button(dialog(page), "Agendar evaluación").click()
        await dialog(page).locator(".b-reserva-hecha").waitFor()
        await audit(page)
        await button(dialog(page), "Listo").click()
        assert.equal((await guardado(page, "brio-evaluacion-v1")).coach, "rafa")
        await page.getByRole("button", { name: /Paquete de 4 sesiones/ }).click()

        // Tienda: producto con variante, carrito con precio de socio y pedido apartado.
        await navegar(page, "Tienda")
        await page.locator('a[href="/gimnasio/tienda/proteina"]').click()
        await page.locator(".b-chip", { hasText: "Chocolate" }).click()
        await button(page, "Agregar al carrito").click()
        await page.locator(".b-agregado a").click()
        await page.locator(".b-lineas").waitFor()
        assert.match(await page.locator(".b-cuentas").textContent(), /Precio de socio/)
        await page.selectOption("#b-carrito-sucursal", "natura")
        await page.getByRole("button", { name: /Apartar pedido/ }).click()
        await page.locator(".b-pedido-hecho").waitFor()
        await bounds(page)
        await audit(page)
        const tienda = await guardado(page, "brio-tienda-v1")
        assert.equal(tienda.carrito.length, 0)
        assert.equal(tienda.pedidos[0].lineas.length, 2, "Paquete y proteína en el pedido")

        // Tema Distrito y aviso de privacidad: borrar todo.
        await abrirTemas(page)
        await button(page, "Tema Distrito").click()
        // La franja clara de planes no debe mover el contenido ni desbordar (error del 16/11).
        for (const ruta of ["/gimnasio/planes", "/gimnasio"]) {
          await go(page, base, ruta)
          await page.locator(".b-planes").scrollIntoViewIfNeeded()
          await bounds(page)
          const [logo, planes] = await page.evaluate(() =>
            [".b-logo", ".b-planes h1, .b-planes h2"].map(
              (s) => document.querySelector(s).getBoundingClientRect().left,
            ),
          )
          assert(Math.abs(logo - planes) < 2, `Planes alineado en Distrito (${ruta})`)
          // Cambiar de tema no debe mover nada: misma altura de página y mismo lugar del título.
          const medir = () =>
            page.evaluate(() => [
              document.documentElement.scrollHeight,
              Math.round(
                document.querySelector(".b-planes h1, .b-planes h2").getBoundingClientRect().top +
                  scrollY,
              ),
            ])
          const distrito = await medir()
          await abrirTemas(page)
          await button(page, "Tema Cobalto").click()
          // La franja nunca queda transparente: si no, en plena animación se ve la página oscura
          // detrás, con el título en blanco (error del 16/11 de Distrito a Cobalto).
          assert.doesNotMatch(
            await page.locator(".b-planes").evaluate((s) => getComputedStyle(s).backgroundColor),
            /rgba\(0, 0, 0, 0\)|transparent/,
            `Franja de planes con fondo propio en Cobalto (${ruta})`,
          )
          assert.deepEqual(await medir(), distrito, `Mismo tamaño en los dos temas (${ruta})`)
          await abrirTemas(page)
          await button(page, "Tema Distrito").click()
        }
        await go(page, base, "/gimnasio/carrito")
        await page.locator("footer").getByRole("button", { name: "Aviso de privacidad" }).click()
        await audit(page)
        await button(dialog(page), "Borrar mis datos de esta demo").click()
        await button(dialog(page), "Sí, borrar todo").click()
        assert.equal(await guardado(page, "brio-evaluacion-v1"), null)
        assert.deepEqual((await guardado(page, "brio-tienda-v1"))?.pedidos ?? [], [])

        await page.goto(`${base}/`)
        assert.equal(
          await page.locator('a[href="/gimnasio"]').count(),
          1,
          "La Bienvenida enlaza Gimnasio",
        )
        return { width }
      },
    )
})
