import assert from "node:assert/strict"
import {
  suite,
  audit as auditar,
  bounds,
  button,
  dialog,
  close,
  abrirTemas,
} from "./restaurant-browser.mjs"

// Psicólogo, V4.10.2: los tres temas (Sala con luz, Neblina y Cuaderno) en cinco anchos. Recorre la
// agenda completa, «Respira conmigo», «Pedir información», el formulario, el menú del celular y el
// cambio de tema, con axe y sin desbordes horizontales.
const TEMAS = [
  ["sala", "Sala con luz"],
  ["neblina", "Neblina"],
  ["cuaderno", "Cuaderno"],
]

// axe mide colores reales: antes se marcan como vistas todas las entradas y se espera el fundido.
const audit = async (page) => {
  await page.evaluate(() =>
    document.querySelectorAll("[data-entra]").forEach((n) => n.classList.add("p-visto")),
  )
  await page.waitForFunction(() =>
    document
      .querySelector(".psi-raiz")
      .getAnimations({ subtree: true })
      // V4.10.11: las ligadas al desplazamiento (cabecera de Neblina) siempre «corren»; no se esperan.
      .every((a) => a.playState !== "running" || !(a.timeline instanceof DocumentTimeline)),
  )
  await page.waitForTimeout(320)
  await auditar(page)
}

await suite("psicologo", async ({ run, base }) => {
  for (const width of [320, 390, 768, 1024, 1440])
    for (const [tema, nombre] of TEMAS)
      await run(
        `${nombre} · ${width}px`,
        {
          viewport: { width, height: 900 },
          ...(width < 640 ? { isMobile: true, hasTouch: true } : {}),
          reducedMotion: width === 1440 ? "no-preference" : "reduce",
        },
        async ({ page }) => {
          await page.addInitScript((v) => {
            if (!sessionStorage.getItem("psi-prueba")) {
              localStorage.setItem("demo-psicologo-theme", v)
              sessionStorage.setItem("psi-prueba", "1")
            }
          }, tema)
          await page.goto(`${base}/psicologo`)
          await page.locator("main h1").waitFor()
          assert.equal(await page.locator("h1").count(), 1, "Un solo h1")
          assert.equal(await page.locator('a[href="#"]').count(), 0)
          assert(await page.locator(`.psi-${tema}`).count(), `Tema ${tema}`)
          assert.match(await page.title(), /Valeria Romero/)
          // Fotos servidas desde el sitio y cargadas.
          for (const img of await page.locator(".psi img").all()) {
            await img.scrollIntoViewIfNeeded()
            await img.evaluate((el) => el.decode())
            assert.match(await img.getAttribute("src"), /^\/psicologo\/fotos\/.+\.webp$/)
          }
          await bounds(page)
          await audit(page)

          // Agenda: portada -> llamada previa, con errores, horario, contacto y recordatorio.
          await page.evaluate(() => window.scrollTo(0, 0))
          await button(page.locator("#inicio"), "Agenda una llamada de 15 minutos").click()
          const d = dialog(page)
          await button(d, "Apartar el horario").click()
          assert.equal(await d.locator(".p-error").count(), 4, "Cuatro errores al enviar vacío")
          await d.locator(".p-dias button").first().click()
          await d.locator(".p-horas button:not([disabled])").first().click()
          await d.getByLabel("Tu nombre").fill("Ana")
          await d.getByLabel("Número de WhatsApp").fill("2281234567")
          await d.getByText("Leí el aviso de privacidad.").click()
          await audit(page)
          await button(d, "Apartar el horario").click()
          await d.locator(".p-resultado").waitFor()
          assert.match(await d.locator(".p-resultado").textContent(), /Ana/)
          // V4.12.1: la cita se descarga como .ics para el calendario.
          const [ics] = await Promise.all([
            page.waitForEvent("download"),
            button(d, "Agregar a mi calendario").click(),
          ])
          assert.match(ics.suggestedFilename(), /^cita-llamada-\d{4}-\d{2}-\d{2}\.ics$/)
          await d.getByRole("button", { name: /Recuérdamelo por WhatsApp/ }).click()
          assert.match(await d.locator(".p-wa").textContent(), /llamada de 15 minutos/)
          await audit(page)
          await button(d, "Agendar otra").click()
          await d.locator(".p-opcion", { hasText: "Primera sesión" }).click()
          await button(d, "Continuar").click()
          await button(d, "En línea").click()
          await d.getByLabel("Tu zona horaria").selectOption("madrid")
          await d.locator(".p-dias button").first().click()
          assert.match(await d.locator(".p-horas").textContent(), /16:00/)
          await close(page)

          // Respira conmigo: empieza, cambia de fase y se detiene.
          const respira = page.locator(".p-respira")
          await respira.scrollIntoViewIfNeeded()
          await button(respira, "Empezar").click()
          await page.waitForTimeout(1100)
          assert.equal(
            await respira.locator(".p-respira-figura").getAttribute("data-fase"),
            "inhala",
          )
          await button(respira, "Detener").click()

          // Instituciones lleva al contacto con el tema elegido.
          await button(page.locator("#instituciones"), "Pedir información").click()
          assert.equal(
            await page.locator("#contacto select").inputValue(),
            "Escuela, empresa o colega",
          )
          const contacto = page.locator("#contacto")
          await contacto.getByLabel("Tu nombre").fill("Luis")
          await contacto.getByLabel("Número de WhatsApp").fill("228 123 4567")
          await contacto.locator(".p-check input").check()
          await button(contacto, "Enviar").click()
          await contacto.locator(".p-resultado").waitFor()
          await audit(page)
          await button(contacto, "Escribir otro mensaje").click()

          // WhatsApp simulado y aviso de privacidad.
          await button(contacto, "Escribir por WhatsApp").click()
          await dialog(page).waitFor()
          await close(page)
          await button(page.locator(".p-pie"), "Aviso de privacidad").click()
          assert.match(await dialog(page).textContent(), /ARCO/)
          await audit(page)
          await close(page)

          // Reseñas públicas simuladas: sin opiniones inventadas.
          await button(page.locator("#sobre-mi"), "Ver opiniones en el perfil público").click()
          assert.match(await dialog(page).textContent(), /no muestra opiniones inventadas/)
          await close(page)

          // Ayuda en crisis con teléfonos reales.
          assert(await page.locator('.p-crisis a[href="tel:8009112000"]').count())

          // Menú del celular.
          if (width < 1060) {
            await page.evaluate(() => window.scrollTo(0, 0))
            await page.locator(".p-menu-boton").click()
            assert.equal(await page.locator(".p-menu-movil a").count(), 5)
            await page.locator(".p-menu-movil a", { hasText: "Honorarios" }).click()
            assert(await page.locator(".p-menu-movil").isHidden())
          }

          // Cotizador con el identificador del tema.
          assert.equal(
            await page
              .getByRole("link", { name: "Cotiza un sitio como este" })
              .getAttribute("href"),
            `/cotizador?demo=psicologo-${tema}`,
          )
          await bounds(page)
        },
      )

  await run(
    "Cambio de tema y recuerdo",
    { viewport: { width: 1280, height: 900 } },
    async ({ page }) => {
      await page.goto(`${base}/psicologo`)
      await page.locator("main h1").waitFor()
      // Empieza en Sala con luz; pulsar el tema activo no hace nada.
      let activo = "sala"
      for (const [tema, nombre] of TEMAS) {
        // V4.10.5: el cambio de tema vuelve arriba aunque se esté al final de la página.
        if (tema !== activo)
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
        // V4.10.11: el selector vive plegado en la cabecera a cualquier ancho.
        await abrirTemas(page)
        await page.getByRole("button", { name: `Tema ${nombre}` }).click()
        await page.locator(`.psi-${tema}`).waitFor()
        if (tema !== activo) await page.waitForFunction(() => window.scrollY === 0)
        activo = tema
        assert.equal(await page.evaluate(() => localStorage.getItem("demo-psicologo-theme")), tema)
      }
      await page.reload()
      await page.locator(".psi-cuaderno").waitFor()
    },
  )

  // V4.12.1: en el teléfono el selector es un solo botón que no tapa la entrada; se despliega,
  // se pliega con Escape, al tocar fuera y al elegir un tema.
  await run(
    "Selector de tema plegado en el teléfono",
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    async ({ page }) => {
      await page.goto(`${base}/psicologo`)
      await page.locator("main h1").waitFor()
      const pliegue = page.locator(".demo-tema-pliegue")
      const neblina = page.getByRole("button", { name: "Tema Neblina" })
      const abierto = async () => (await pliegue.getAttribute("aria-expanded")) === "true"
      assert(await pliegue.isVisible(), "Botón del selector plegado")
      assert.equal(await abierto(), false)
      assert.equal(await neblina.isVisible(), false, "Opciones plegadas")
      const caja = await page.locator(".demo-theme-switcher").boundingBox()
      assert(
        caja.width <= 48 && caja.height <= 48,
        `Plegado ocupa un botón (${caja.width}×${caja.height})`,
      )
      await pliegue.click()
      assert(await abierto(), "Se despliega")
      assert(await neblina.isVisible())
      await page.keyboard.press("Escape")
      assert.equal(await abierto(), false, "Escape lo pliega")
      await abrirTemas(page)
      await page.locator("main h1").click()
      assert.equal(await abierto(), false, "Tocar fuera lo pliega")
      await abrirTemas(page)
      await neblina.click()
      await page.locator(".psi-neblina").waitFor()
      assert.equal(await abierto(), false, "Elegir un tema lo pliega")
      assert.match(await pliegue.getAttribute("aria-label"), /Neblina/)
      await audit(page)
    },
  )

  // V4.10.5, con movimiento: velo al cambiar de tema, figura de «Respira conmigo» y mapa sin
  // advertencias del estilo de OpenFreeMap.
  await run(
    "Velo, respiración y mapa",
    { viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" },
    async ({ page }) => {
      const avisosMapa = []
      page.on("console", (m) => {
        if (/Expected value to be of type|could not be loaded/.test(m.text()))
          avisosMapa.push(m.text())
      })
      await page.addInitScript(() => {
        if (!sessionStorage.getItem("psi-prueba")) {
          localStorage.setItem("demo-psicologo-theme", "sala")
          sessionStorage.setItem("psi-prueba", "1")
        }
      })
      await page.goto(`${base}/psicologo`)
      await page.locator("main h1").waitFor()

      // El mapa del consultorio carga sin advertencias del estilo.
      await page.locator("#contacto").scrollIntoViewIfNeeded()
      await page.locator(".p-mapa canvas").waitFor({ timeout: 20_000 })
      await page.waitForTimeout(3000)
      assert.deepEqual(avisosMapa, [], "Advertencias del estilo del mapa")

      // Velo con el nombre del tema nuevo y vuelta arriba.
      // V4.10.12: tres tiempos (cubre, sostiene, descubre) y el círculo nace en la paleta.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await abrirTemas(page)
      await page.evaluate(() => {
        window.__fases = []
        new MutationObserver(() => {
          const velo = document.querySelector(".psi-velo")
          if (velo && window.__fases.at(-1)?.fase !== velo.dataset.fase)
            window.__fases.push({
              fase: velo.dataset.fase,
              x: velo.style.getPropertyValue("--velo-x"),
            })
        }).observe(document.body, { subtree: true, childList: true, attributes: true })
      })
      const paleta = await page.locator(".p-temas .demo-tema-pliegue").boundingBox()
      await page.getByRole("button", { name: "Tema Neblina" }).click()
      await page.locator(".psi-velo", { hasText: "Neblina" }).waitFor()
      await page.locator(".psi-velo").waitFor({ state: "detached" })
      const fases = await page.evaluate(() => window.__fases)
      assert.deepEqual(
        fases.map((f) => f.fase),
        ["cubre", "sostiene", "descubre"],
        "Fases del velo",
      )
      assert.equal(fases[0].x, `${Math.round(paleta.x + paleta.width / 2)}px`, "Origen del círculo")
      assert.equal(await page.evaluate(() => window.scrollY), 0)
      assert(await page.locator(".psi-neblina").count())
      await audit(page)

      // «Respira conmigo»: invisible antes, crece al inhalar y se apaga al detener.
      const disco = async () =>
        page.locator(".p-respira-disco").evaluate((d) => {
          const estilo = getComputedStyle(d)
          return { escala: new DOMMatrix(estilo.transform).a, opacidad: Number(estilo.opacity) }
        })
      const respira = page.locator(".p-respira")
      await respira.scrollIntoViewIfNeeded()
      assert.equal((await disco()).opacidad, 0, "Invisible antes de empezar")
      await button(respira, "Empezar").click()
      await page.waitForTimeout(2000)
      const inhalando = await disco()
      assert(inhalando.escala > 0.2 && inhalando.opacidad > 0.2, "Crece al inhalar")
      await button(respira, "Detener").click()
      await page.waitForTimeout(1200)
      assert.equal((await disco()).opacidad, 0, "Se apaga al detener")

      // V4.10.12: ritmo cuadrado; al sostener, el disco se queda lleno y el anillo se marca.
      await respira.getByLabel(/Cuadrada/).check()
      await button(respira, "Empezar").click()
      await respira.locator('.p-respira-figura[data-fase="sostiene"]').waitFor({ timeout: 6000 })
      await page.waitForTimeout(500)
      assert((await disco()).escala > 0.95, "Lleno al sostener")
      assert.match(await respira.locator(".p-respira-estado").textContent(), /^Sostén\./)
      assert(await respira.locator(".p-respira-ritmos").evaluate((f) => f.disabled))
      await button(respira, "Detener").click()
    },
  )

  // V4.10.11: la cabecera acompaña al bajar en los tres temas. En el escritorio siempre se ve; en el
  // teléfono se esconde al bajar y vuelve al subir. Las anclas quedan debajo de ella, el enlace de la
  // sección visible se marca y en Neblina pasa de transparente a sólida al terminar la portada.
  const conTema = (page, tema) =>
    page.addInitScript((v) => localStorage.setItem("demo-psicologo-theme", v), tema)
  const bajarA = (page, y) =>
    page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y)
  const cabecera = (page) =>
    page.evaluate(() => {
      const c = document.querySelector(".p-cabecera")
      const r = c.getBoundingClientRect()
      return {
        top: Math.round(r.top),
        bottom: Math.round(r.bottom),
        oculta: c.hasAttribute("data-oculto"),
        fondo: getComputedStyle(c).backgroundColor,
      }
    })
  for (const [tema, nombre] of TEMAS)
    await run(
      `Cabecera que acompaña · ${nombre} · escritorio`,
      { viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" },
      async ({ page }) => {
        await conTema(page, tema)
        await page.goto(`${base}/psicologo`)
        await page.locator(`.psi-${tema} main h1`).waitFor()
        if (tema === "neblina")
          assert.equal(
            (await cabecera(page)).fondo,
            "rgba(0, 0, 0, 0)",
            "Transparente sobre la foto",
          )
        await bajarA(page, 1400)
        await page.waitForTimeout(350)
        let c = await cabecera(page)
        assert.equal(c.top, 44, "Pegada bajo la barra de demo")
        assert.equal(c.oculta, false, "En el escritorio no se esconde")
        assert.notEqual(c.fondo, "rgba(0, 0, 0, 0)", "Fondo sólido al bajar")
        assert(await page.locator(".p-cabecera .demo-tema-pliegue").isVisible(), "Selector a mano")
        // Ancla: el título queda debajo de la cabecera y su enlace se marca.
        await page.locator(".p-nav").getByRole("link", { name: "Honorarios" }).click()
        await page.waitForFunction(
          () =>
            document.querySelector('.p-nav a[href="#honorarios"]').getAttribute("aria-current") ===
            "location",
        )
        await page.waitForTimeout(900)
        c = await cabecera(page)
        const titulo = await page.locator("#honorarios-titulo").boundingBox()
        assert(titulo.y >= c.bottom, `El título no queda tapado (${titulo.y} < ${c.bottom})`)
        assert.equal(await page.locator('.p-nav a[aria-current="location"]').count(), 1)
        await audit(page)
      },
    )

  await run(
    "Cabecera en el teléfono: se esconde al bajar y vuelve al subir",
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    async ({ page }) => {
      await page.goto(`${base}/psicologo`)
      await page.locator("main h1").waitFor()
      // La acción principal está en la primera pantalla, dentro de la cabecera.
      const agenda = page.locator(".p-cabecera-cta")
      assert(await agenda.isVisible(), "«Agenda» visible al llegar")
      assert.equal(await agenda.getAttribute("aria-label"), "Agenda una llamada")
      await bajarA(page, 1500)
      await page.waitForFunction(() => document.querySelector(".p-cabecera[data-oculto]"))
      await page.waitForTimeout(300)
      assert((await cabecera(page)).bottom <= 44, "Escondida bajo la barra de demo")
      await bajarA(page, 1450)
      await page.waitForFunction(() => !document.querySelector(".p-cabecera[data-oculto]"))
      await page.waitForTimeout(300)
      assert.equal((await cabecera(page)).top, 44, "Vuelve al subir")
      // Con el menú abierto no se esconde.
      await page.getByRole("button", { name: "Abrir el menú" }).click()
      await bajarA(page, 2200)
      await page.waitForTimeout(300)
      assert.equal((await cabecera(page)).oculta, false, "Con el menú abierto se queda")
      await page.locator(".p-menu-movil").getByRole("link", { name: "Preguntas" }).click()
      await page.waitForTimeout(1000)
      const titulo = await page.locator("#preguntas-titulo").boundingBox()
      assert(titulo.y >= 44, "El título no queda bajo la barra de demo")
      await bounds(page)
    },
  )

  // V4.10.11: movimiento al bajar. La foto de cada pausa de Neblina se despeja ligada al
  // desplazamiento; en Cuaderno el título de sección se subraya al entrar; Respira usa una curva
  // senoidal; y Honorarios dice cómo se paga. Con movimiento reducido, todo queda quieto y legible.
  for (const movimiento of ["no-preference", "reduce"])
    await run(
      `Movimiento al bajar · ${movimiento}`,
      { viewport: { width: 1280, height: 900 }, reducedMotion: movimiento },
      async ({ page }) => {
        await conTema(page, "neblina")
        await page.goto(`${base}/psicologo`)
        await page.locator(".psi-neblina main h1").waitFor()
        const foto = page.locator(".psi-neblina .p-pausa img").first()
        await foto.scrollIntoViewIfNeeded()
        await page.evaluate(() => window.scrollBy({ top: -500, behavior: "instant" }))
        await page.waitForTimeout(200)
        const filtro = () => foto.evaluate((n) => getComputedStyle(n).filter)
        if (movimiento === "reduce") assert.equal(await filtro(), "saturate(0.75)")
        else assert.match(await filtro(), /blur\((?!0px)/, "Borrosa al asomarse")
        await foto.evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }))
        await page.waitForTimeout(200)
        assert.match(await filtro(), /saturate\(0\.75\)( blur\(0px\))?$/, "Nítida en el centro")
        assert.match(
          await page
            .locator(".p-respira-disco")
            .first()
            .evaluate((n) => getComputedStyle(n).transitionTimingFunction),
          movimiento === "reduce" ? /^linear/ : /^cubic-bezier\(0\.37, 0, 0\.63, 1\)/,
        )
        await page.locator("#honorarios .p-incluye").scrollIntoViewIfNeeded()
        assert.match(await page.locator("#honorarios .p-incluye").innerText(), /sesión por sesión/)

        await audit(page)
      },
    )
  for (const movimiento of ["no-preference", "reduce"])
    await run(
      `Subrayado de Cuaderno al entrar · ${movimiento}`,
      { viewport: { width: 1280, height: 900 }, reducedMotion: movimiento },
      async ({ page }) => {
        await conTema(page, "cuaderno")
        await page.goto(`${base}/psicologo`)
        await page.locator(".psi-cuaderno main h1").waitFor()
        await page.waitForTimeout(400)
        // V4.10.12: el trazo va en la palabra clave (`mark`) y el dibujo del margen se traza.
        const h2 = page.locator("#honorarios-titulo")
        const trazo = () => h2.locator("mark").evaluate((n) => getComputedStyle(n).backgroundSize)
        const dibujo = () =>
          page
            .locator("#honorarios .p-dibujo path")
            .first()
            .evaluate((n) => parseFloat(getComputedStyle(n).strokeDashoffset))
        if (movimiento === "no-preference") {
          assert.match(await trazo(), /^0%/, "Sin trazo antes de entrar")
          assert.equal(await dibujo(), 1, "Dibujo sin trazar antes de entrar")
        }
        await h2.scrollIntoViewIfNeeded()
        await page.waitForFunction(() =>
          document
            .querySelector("#honorarios-titulo")
            .closest("[data-entra]")
            .classList.contains("p-visto"),
        )
        await page.waitForTimeout(1000)
        assert.match(await trazo(), /^100%/, "Trazo completo al entrar")
        assert.equal(await dibujo(), 0, "Dibujo trazado al entrar")
        await audit(page)
      },
    )
  for (const movimiento of ["no-preference", "reduce"])
    await run(
      `Arco e ilustraciones de Sala · ${movimiento}`,
      { viewport: { width: 1280, height: 800 }, reducedMotion: movimiento },
      async ({ page }) => {
        await conTema(page, "sala")
        await page.goto(`${base}/psicologo`)
        await page.locator(".psi-sala main h1").waitFor()
        await page.waitForTimeout(400)
        // V4.10.12: el arco se abre al bajar (animación ligada al desplazamiento) y se queda quieto
        // con movimiento reducido.
        const radio = () =>
          page
            .locator(".p-arco img")
            .evaluate((n) => parseFloat(getComputedStyle(n).borderTopLeftRadius))
        assert.equal(await radio(), 260, "Arco cerrado arriba")
        await page.mouse.wheel(0, 700)
        await page.waitForTimeout(500)
        assert.equal(
          await radio(),
          movimiento === "reduce" ? 260 : 24,
          movimiento === "reduce" ? "Arco quieto" : "Arco abierto al bajar",
        )
        // Las ilustraciones de «Cómo trabajo» se trazan al entrar, con su mancha detrás.
        const trazo = () =>
          page
            .locator("#como-trabajo .p-ilus path:not(.p-ilus-fondo)")
            .first()
            .evaluate((n) => parseFloat(getComputedStyle(n).strokeDashoffset))
        if (movimiento === "no-preference") assert.equal(await trazo(), 1, "Sin trazar antes")
        await page.locator("#como-trabajo .p-pasos").scrollIntoViewIfNeeded()
        await page.waitForTimeout(2200)
        assert.equal(await trazo(), 0, "Ilustración trazada al entrar")
        assert.equal(await page.locator("#como-trabajo .p-ilus").count(), 3)
        assert.equal(
          await page
            .locator("#como-trabajo .p-ilus-fondo")
            .first()
            .evaluate((n) => getComputedStyle(n).opacity),
          "1",
        )
        await audit(page)
      },
    )
})
