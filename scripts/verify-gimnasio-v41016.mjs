import assert from "node:assert/strict"
import { audit, suite } from "./restaurant-browser.mjs"

// V4.10.16: segunda vuelta de Brío. Encabezado que acompaña, enlaces que vuelven arriba, tipografía
// cinética, el pase que crece de tarjeta a sección, aforo tipo odómetro, de la clase a la reserva con
// elemento compartido y Anybody recortada. Con movimiento reducido nada se comprime, nada se recorta y
// no hay transición de vista.
const viajes = () => window.__viajes
// Mientras corre una transición de vista el navegador no entrega los clics a la página: se cuentan
// las que siguen en curso hasta que terminan (`finished`).
const sinTransicion = () => !window.__enCurso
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

await suite("gimnasio-v41016", async ({ run, base }) => {
  for (const [width, reducedMotion] of [
    [390, "no-preference"],
    [390, "reduce"],
    [1440, "no-preference"],
  ]) {
    const mueve = reducedMotion === "no-preference"
    const telefono = width <= 640
    await run(
      `Encabezado, portada y socio · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.goto(`${base}/gimnasio`)
        await page.waitForSelector(".b-header-bar")
        // Anybody recortada: carga la nueva y no la anterior.
        const fuentes = await page.evaluate(async () => {
          await document.fonts.ready
          return performance
            .getEntriesByType("resource")
            .map((r) => r.name)
            .filter((n) => n.endsWith(".woff2") && n.includes("/gimnasio/"))
        })
        assert.ok(
          fuentes.some((n) => n.endsWith("anybody-es.woff2")),
          fuentes.join(),
        )
        assert.ok(!fuentes.some((n) => n.endsWith("anybody-latin.woff2")))

        // Tipografía cinética: en reposo 112 % y 55 %; al bajar las dos líneas llegan a 60 % (V4.10.17)
        // sin mover nada.
        const estado = () =>
          page.evaluate(() => {
            const h1 = document.querySelector(".b-hero h1")
            const aforo = document.querySelector(".b-aforo")
            return {
              ancha: getComputedStyle(h1.querySelector(".b-ancha")).fontStretch,
              estrecha: getComputedStyle(h1.querySelector(".b-estrecha")).fontStretch,
              alto: h1.getBoundingClientRect().height,
              aforo: aforo.getBoundingClientRect().top + window.scrollY,
            }
          })
        const reposo = await estado()
        assert.equal(reposo.ancha, "112%")
        assert.equal(reposo.estrecha, "55%")
        await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }))
        await page.waitForTimeout(150)
        const abajo = await estado()
        assert.equal(abajo.ancha, mueve ? "60%" : "112%")
        assert.equal(abajo.estrecha, mueve ? "60%" : "55%")
        assert.equal(abajo.alto, reposo.alto, "el título no cambia de alto")
        assert.equal(abajo.aforo, reposo.aforo, "lo de abajo no se mueve")

        // Encabezado que acompaña: fijo bajo la barra de demo; en el teléfono se va al bajar y vuelve
        // al subir.
        await page.mouse.move(width / 2, 600)
        await page.mouse.wheel(0, 900)
        await page.waitForFunction(() => window.scrollY > 900)
        await page.waitForTimeout(300)
        const barra = page.locator(".b-header-bar")
        assert.equal(await barra.getAttribute("data-oculto"), telefono ? "" : null)
        if (!telefono) assert.equal(Math.round((await barra.boundingBox()).y), 44)
        await page.mouse.wheel(0, -120)
        await page.waitForTimeout(400)
        assert.equal(await barra.getAttribute("data-oculto"), null, "vuelve al subir")
        assert.equal(Math.round((await barra.boundingBox()).y), 44)

        // El pase crece de tarjeta a sección: al asomar, la franja está recortada; abierta, no.
        const recorte = (desde) =>
          page.evaluate((desde) => {
            const banda = document.querySelector(".b-socio-banda")
            const top = banda.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: top - innerHeight + desde, behavior: "instant" })
            return new Promise((listo) =>
              requestAnimationFrame(() => listo(getComputedStyle(banda).clipPath)),
            )
          }, desde)
        const asomando = await recorte(40)
        if (mueve) assert.match(asomando, /^inset\(0px \d/, asomando)
        else assert.equal(asomando, "none")
        const abierta = await recorte(1500)
        assert.match(abierta, mueve ? /^inset\(0px( 0px)*( round 0px)?\)$/ : /^none$/, abierta)

        // Imagen divisoria: a todo lo ancho, cargada, de escala 1.2 al asomar a 1 ya dentro (sin
        // escala con movimiento reducido).
        const divisoria = (desde) =>
          page.evaluate(async (desde) => {
            const marco = document.querySelector(".b-divisoria")
            const img = marco.querySelector("img")
            const top = marco.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: top - innerHeight + desde, behavior: "instant" })
            await img.decode()
            await new Promise((listo) => requestAnimationFrame(listo))
            return {
              escala: getComputedStyle(img).scale,
              ancho: marco.getBoundingClientRect().width,
              pagina: document.documentElement.clientWidth,
            }
          }, desde)
        const asoma = await divisoria(10)
        assert.equal(asoma.ancho, asoma.pagina, "la foto va de orilla a orilla")
        assert.equal(asoma.escala, mueve ? "1.2" : "none")
        assert.equal((await divisoria(2000)).escala, mueve ? "1" : "none")

        if (width === 1440 && mueve) {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }))
          await page.waitForTimeout(400)
          await audit(page)
        }
      },
    )

    await run(
      `Aforo tipo odómetro · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.clock.install({ time: new Date(2026, 11, 7, 9, 0) })
        await page.goto(`${base}/gimnasio`)
        await page.waitForSelector(".b-aforo .b-odometro")
        const texto = () =>
          page.evaluate(() =>
            [...document.querySelectorAll(".b-aforo small")].map((s) => s.textContent),
          )
        const antes = await texto()
        // El texto de la página sigue siendo la cifra entera, sin los dígitos de las tiras.
        assert.ok(
          antes.some((t) => /^\d{1,3} % · /.test(t)),
          antes.join(" | "),
        )
        const tira = page.locator(".b-aforo .b-odometro-tira").first()
        const duracion = await tira.evaluate((n) => getComputedStyle(n).transitionDuration)
        assert.equal(duracion, mueve ? "0.2s" : "0s")
        await page.clock.runFor(60 * 60 * 1000)
        await page.waitForFunction(
          (previo) =>
            [...document.querySelectorAll(".b-aforo small")].map((s) => s.textContent).join() !==
            previo,
          antes.join(),
        )
        // La tira muestra el dígito del texto: su desplazamiento es -dígito × alto de línea.
        const cuadra = await page.evaluate(() =>
          [...document.querySelectorAll(".b-aforo .b-odometro-ventana")].every((ventana) => {
            const tira = ventana.querySelector(".b-odometro-tira")
            return (
              Number(getComputedStyle(tira).getPropertyValue("--b-digito")) ===
              Number(ventana.dataset.d)
            )
          }),
        )
        assert.ok(cuadra)
      },
    )

    await run(
      `De la clase a la reserva · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        await page.addInitScript(contarViajes)
        await page.clock.install({ time: new Date(2026, 11, 7, 9, 0) })
        await page.goto(`${base}/gimnasio/clases`)
        const reservar = page.locator(".b-sesiones li button.b-btn-p").first()
        await reservar.scrollIntoViewIfNeeded()
        await reservar.click()
        const ventana = page.locator("dialog.b-modal-reserva[open]")
        await ventana.waitFor()
        await page.waitForFunction(sinTransicion)
        assert.equal(await page.evaluate(viajes), mueve ? 1 : 0)
        // Con la ventana abierta el encabezado se queda en su lugar (no se va con el body).
        if (!telefono)
          assert.equal(Math.round((await page.locator(".b-header-bar").boundingBox()).y), 44)
        await page.getByRole("button", { name: "Cerrar ventana" }).click()
        await ventana.waitFor({ state: "detached" })
        assert.equal(await page.evaluate(viajes), mueve ? 2 : 0)

        // De la tarjeta de Inicio a la reserva, entre rutas (con el ratón).
        if (!telefono) {
          await page.goto(`${base}/gimnasio`)
          const tarjeta = page.locator(".b-clase-tarjeta").first()
          await tarjeta.scrollIntoViewIfNeeded()
          await tarjeta.click()
          await page.waitForURL(/\/gimnasio\/clases$/)
          await ventana.waitFor()
          assert.equal(await page.evaluate(viajes), mueve ? 1 : 0)
        }
      },
    )

    await run(
      `El enlace de la página actual lleva a su inicio · ${width}px · ${reducedMotion}`,
      { viewport: { width, height: 900 }, reducedMotion },
      async ({ page }) => {
        const arriba = () =>
          page.waitForFunction(() => window.scrollY === 0, null, { timeout: 3000 })
        const bajar = async () => {
          await page.waitForLoadState("networkidle")
          await page.mouse.move(width / 2, 600)
          await page.mouse.wheel(0, 1800)
          await page.waitForFunction(() => window.scrollY > 600)
          await page.mouse.wheel(0, -150)
          await page.waitForTimeout(400)
        }
        await page.goto(`${base}/gimnasio/clases`)
        await page.waitForSelector(".b-sesiones")
        await bajar()
        if (telefono) {
          await page.getByRole("button", { name: "Menú" }).click()
          await page
            .getByRole("navigation", { name: "Menú de la demo" })
            .getByRole("link", { name: "Clases" })
            .click()
        } else
          await page
            .getByRole("navigation", { name: "Navegación de la demo" })
            .getByRole("link", { name: "Clases" })
            .click()
        await arriba()
        assert.equal(await page.evaluate(() => document.activeElement?.tagName), "H1")

        // El logotipo en Inicio.
        await page.goto(`${base}/gimnasio`)
        await bajar()
        await page.getByRole("link", { name: "Brío, inicio" }).click()
        await arriba()

        // «Sucursales» estando ya en /gimnasio#sucursales vuelve a la sección, bajo el encabezado.
        if (!telefono) {
          await page.goto(`${base}/gimnasio#sucursales`)
          await page.waitForFunction(() => window.scrollY > 300)
          await page.mouse.wheel(0, 1200)
          await page.waitForTimeout(500)
          await page
            .getByRole("navigation", { name: "Navegación de la demo" })
            .getByRole("link", { name: "Sucursales" })
            .click()
          await page.waitForFunction(
            () => {
              const top = document.querySelector("#sucursales").getBoundingClientRect().top
              return top > 110 && top < 150
            },
            null,
            { timeout: 3000 },
          )
        }
      },
    )
  }
})
