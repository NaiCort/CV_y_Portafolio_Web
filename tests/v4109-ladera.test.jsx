import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import { act } from "react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { describe, expect, it, vi } from "vitest"
import CafeApp from "../src/giros/cafe/CafeApp"
import BrewTimer from "../src/giros/cafe/components/BrewTimer"
import { FOTOS } from "../src/giros/cafe/data/fotos"
import { GUIAS } from "../src/giros/cafe/data/guias"
import { LOCAL } from "../src/giros/cafe/data/local"
import { LOTES, LOTE_SEMANA } from "../src/giros/cafe/data/lotes"
import { diferencias } from "../src/giros/cafe/lib/comparar"
import { PORTADAS, precargarLadera, srcsetFoto } from "../src/giros/cafe/portada"
import { BOLSA_KEY, proximasRecogidas } from "../src/giros/cafe/state/bolsa"
import { CATA_KEY, eventoDeCata } from "../src/giros/cafe/state/cata"
import { scaled } from "../src/giros/cafe/state/guia"
import { STORAGE_KEY } from "../src/giros/cafe/state/pedido"
import { TARJETAS, reglasDeCompartir } from "../src/data/compartir"
import { PUNTOS_DE_PARTIDA } from "../src/data/catalogo"
import { crearIcs } from "../src/lib/ics"
import { precargarPortada } from "../src/rutasDemo"
import { conPrecarga } from "../scripts/compartir.mjs"
import { advance, button, click, enter, render } from "./helpers"

// V4.10.9: lista fija de V4.10 y funciones nuevas de Ladera.
const raiz = path.resolve(import.meta.dirname, "..")
const css = fs.readFileSync(path.join(raiz, "src/giros/cafe/cafe.css"), "utf8")
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const renderCafe = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/cafe/*" element={<CafeApp />} />
      </Routes>
    </MemoryRouter>,
  )

describe("V4.10.9: lista fija", () => {
  it("«Cotiza un sitio como este» lleva al cotizador con el punto de partida de Ladera", async () => {
    await renderCafe("/cafe")
    expect($('#trabajemos-juntos a[href="/cotizador?demo=ladera"]')).toBeTruthy()
    expect($('#trabajemos-juntos a[href^="https://wa.me/"]')).toBeTruthy()
    expect(PUNTOS_DE_PARTIDA.ladera).toBeTruthy()
  })

  it("cada página tiene su propia descripción y la de Inicio es la de la tarjeta al compartir", async () => {
    const meta = document.createElement("meta")
    meta.name = "description"
    document.head.append(meta)
    const descripciones = new Set()
    for (const ruta of [
      "/cafe",
      "/cafe/carta",
      "/cafe/origen",
      "/cafe/prepara",
      "/cafe/visitanos",
      "/cafe/pedido",
      "/cafe/creditos",
    ]) {
      const vista = await renderCafe(ruta)
      const descripcion = $('meta[name="description"]').getAttribute("content")
      expect(descripcion, ruta).toMatch(/Portafolio de Ian Aldana Martínez\.$/)
      descripciones.add(descripcion)
      if (ruta === "/cafe")
        expect(descripcion).toBe(TARJETAS.find((t) => t.id === "cafe").descripcion)
      await vista.unmount()
    }
    expect(descripciones.size).toBe(7)
    meta.remove()
  })

  it("los respaldos de las tipografías están medidos y reemplazan a Arial Narrow sin ajustar", () => {
    for (const familia of [
      "Ladera Sans Respaldo",
      "Ladera Sans Respaldo N",
      "Ladera Serif Respaldo",
      "Ladera Serif Entrada Respaldo",
      "Ladera Serif Respaldo N",
    ])
      expect(css).toMatch(new RegExp(`font-family: "${familia}";[^}]*size-adjust: \\d+(\\.\\d)?%`))
    expect(css).toContain(
      '--l-sans: "Ladera Sans", "Ladera Sans Respaldo", "Ladera Sans Respaldo N"',
    )
    expect(css).not.toMatch(/--l-sans: [^;]*Arial Narrow/)
    // La versión condensada (la marca, la cinta) tiene su propio respaldo por font-stretch.
    expect(css).toMatch(/font-stretch: 50% 90%;\s*size-adjust: 78\.3%/)
  })

  it("colores, sombras y radios viven en variables compartidas con la ventana modal", () => {
    const fuera = css.slice(css.indexOf(".ladera-root {"))
    expect(css).toMatch(/\.ladera-root,\s*\.ladera-modal \{\s*--l-paper/)
    expect(fuera).not.toMatch(/#(?:4a362c|85101f)\b/i)
    expect(fuera).not.toMatch(/border-radius: (?:2px|999px)/)
    expect(fuera).not.toMatch(/rgba\(42, 30, 25/)
  })

  it("sin aclaraciones repetidas: el horario y «no existe» se dicen una vez por página", async () => {
    await renderCafe("/cafe")
    expect($(".l-hero-facts").textContent).not.toContain("horario de ejemplo")
    expect($(".l-hero").textContent).toContain("Ladera es un café ficticio")
    expect(LOCAL.llegar.join(" ")).not.toContain("no existe")
  })

  it("créditos: autor y licencia son piezas separadas que no se enciman al partirse", async () => {
    await renderCafe("/cafe/creditos")
    for (const meta of $$(".l-credit-meta")) {
      expect(meta.querySelector('a[href*="commons.wikimedia.org"]')).toBeTruthy()
      expect(meta.querySelector('span[aria-hidden="true"]').textContent).toBe("·")
    }
    expect(css).toMatch(/\.l-credit-meta \{\s*display: flex;\s*flex-wrap: wrap;/)
  })
})

describe("V4.10.9: carga de la foto principal", () => {
  it("la foto de Inicio tiene un tamaño intermedio de 1200 px, registrado con su huella", () => {
    // V4.10.15: la foto de Inicio es el tostador de Xalapa (antes, un café de Inglaterra).
    expect(srcsetFoto(FOTOS.portada)).toBe(
      "/cafe/fotos/portada-640.webp 640w, /cafe/fotos/portada-1200.webp 1200w, /cafe/fotos/portada.webp 1280w",
    )
    const origen = JSON.parse(
      fs.readFileSync(path.join(raiz, "docs/registros/fotos-origen-ladera.json"), "utf8"),
    )
    const registro = origen.find((o) => o.archivo === "portada-1200.webp")
    const archivo = fs.readFileSync(path.join(raiz, "public/cafe/fotos/portada-1200.webp"))
    expect(registro.sha256).toBe(createHash("sha256").update(archivo).digest("hex"))
    expect(registro.derivada_de).toBe("portada.webp")
    expect(archivo.length).toBeLessThan(130 * 1024)
  })

  it("la precarga y la página piden la misma foto, solo en Inicio y Visítanos", async () => {
    for (const ruta of ["/cafe", "/cafe/visitanos"]) {
      const id = ruta === "/cafe" ? "portada" : "cofre"
      expect(PORTADAS[ruta].src).toBe(FOTOS[id].src)
      expect(srcsetFoto(PORTADAS[ruta])).toBe(srcsetFoto(FOTOS[id]))
    }
    const precargas = () => $$('link[rel="preload"][as="image"]')
    precargarPortada("/cafe/")
    expect(precargas()).toHaveLength(1)
    expect(precargas()[0].getAttribute("imagesrcset")).toBe(srcsetFoto(PORTADAS["/cafe"]))
    // Si el HTML ya la trae (copia de Vercel), no se agrega otra.
    precargarLadera("/cafe")
    expect(precargas()).toHaveLength(1)
    precargas().forEach((l) => l.remove())
    precargarPortada("/cafe/carta")
    expect(precargas()).toHaveLength(0)
    const vista = await renderCafe("/cafe")
    const foto = $(".l-hero-photo img")
    expect(foto.getAttribute("srcset")).toBe(srcsetFoto(PORTADAS["/cafe"]))
    expect(foto.getAttribute("sizes")).toBe(PORTADAS["/cafe"].sizes)
    await vista.unmount()
  })

  it("Vercel sirve Inicio y Visítanos con la precarga en el HTML, después del viewport", () => {
    const reglas = reglasDeCompartir().filter((r) => r.source.startsWith("/cafe"))
    expect(reglas).toEqual([
      { source: "/cafe", destination: "/compartir/cafe-inicio.html" },
      { source: "/cafe/visitanos", destination: "/compartir/cafe-visitanos.html" },
      { source: "/cafe/(.*)", destination: "/compartir/cafe.html" },
    ])
    const vercel = JSON.parse(fs.readFileSync(path.join(raiz, "vercel.json"), "utf8"))
    expect(vercel.rewrites.slice(0, -1)).toEqual(reglasDeCompartir())
    const html = conPrecarga(
      fs.readFileSync(path.join(raiz, "index.html"), "utf8"),
      PORTADAS["/cafe"],
    )
    const enlace = html.indexOf('rel="preload" as="image"')
    expect(enlace).toBeGreaterThan(html.indexOf('name="viewport"'))
    expect(enlace).toBeLessThan(html.indexOf("<script"))
  })
})

describe("V4.10.9: lo de hoy en la barra", () => {
  it("la etiqueta de la foto abre la ficha corta del lote y lleva a pedirlo en V60", async () => {
    await renderCafe("/cafe")
    const etiqueta = $(".l-hero-tag-button")
    expect(etiqueta.textContent).toContain(`Lo de hoy en la barra: ${LOTE_SEMANA.nombre}`)
    await click(etiqueta)
    const ficha = $("dialog")
    expect(ficha.textContent).toContain("Lo de hoy en la barra")
    expect(ficha.textContent).toContain(LOTE_SEMANA.notas.join(", "))
    expect(ficha.querySelector(`a[href="/cafe/origen#${LOTE_SEMANA.id}"]`)).toBeTruthy()
    await click(button(`Pedir un V60 de ${LOTE_SEMANA.nombre}`))
    expect($$("dialog")).toHaveLength(1)
    expect($('dialog input[name="lote"]:checked').value).toBe(LOTE_SEMANA.id)
  })
})

describe("V4.10.9: movimiento", () => {
  it("el relieve se colorea con el desplazamiento, sin framer-motion, y con su versión reducida", async () => {
    const mapa = fs.readFileSync(
      path.join(raiz, "src/giros/cafe/components/ContourMap.jsx"),
      "utf8",
    )
    expect(mapa).not.toContain("framer-motion")
    expect(css).toMatch(/@supports \(animation-timeline: view\(\)\)/)
    expect(css).toMatch(/animation-timeline: --l-relieve/)
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\) \{\s*\.l-contour-band/)
    await renderCafe("/cafe")
    const franjas = $$(".l-relief .l-contour-band")
    expect(franjas.length).toBeGreaterThan(3)
    expect(franjas[0].style.getPropertyValue("--i")).toBe("0")
    expect(franjas.at(-1).style.getPropertyValue("--i")).toBe("1")
    // Sin IntersectionObserver (jsdom) no hay espera: el relieve está completo.
    expect($(".l-relief .l-contour").classList.contains("is-waiting")).toBe(false)
  })

  it("al quedar listo, el número del pedido se sella en tinta cereza", async () => {
    vi.useFakeTimers()
    const ahora = Date.now()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart: [],
        visitas: 0,
        order: {
          numero: "L-123",
          nombre: "Ana",
          hora: "Hoy, 9:00",
          lines: [],
          total: 0,
          confirmedAt: ahora,
          status: "activo",
        },
      }),
    )
    await renderCafe("/cafe/pedido")
    expect($(".l-ticket").classList.contains("is-sellado")).toBe(false)
    await advance(61_000)
    expect(document.body.textContent).toContain("Tu pedido está listo.")
    expect($(".l-ticket.is-sellado").textContent).toBe("L-123")
    expect(css).toMatch(/\.l-ticket\.is-sellado \{\s*animation: l-sello/)
  })
})

describe("V4.10.9: pantalla encendida en Prepara en casa", () => {
  it("pide mantener la pantalla encendida mientras corre y la suelta al pausar", async () => {
    vi.useFakeTimers()
    const release = vi.fn(() => Promise.resolve())
    const request = vi.fn(() => Promise.resolve({ released: false, release }))
    Object.defineProperty(navigator, "wakeLock", { value: { request }, configurable: true })
    try {
      const guia = GUIAS[0]
      await render(<BrewTimer guia={guia} receta={scaled(guia, guia.tazas.base)} />)
      // El aviso se ve desde antes de empezar; la pantalla solo se pide al correr.
      expect(document.body.textContent).toContain("La pantalla se queda encendida")
      expect(request).not.toHaveBeenCalled()
      await click(button("Iniciar temporizador"))
      expect(request).toHaveBeenCalledWith("screen")
      await click(button("Pausar"))
      expect(release).toHaveBeenCalledTimes(1)
    } finally {
      Reflect.deleteProperty(navigator, "wakeLock")
    }
  })

  it("sin soporte, el temporizador funciona igual y no promete nada", async () => {
    expect("wakeLock" in navigator).toBe(false)
    const guia = GUIAS[0]
    await render(<BrewTimer guia={guia} receta={scaled(guia, guia.tazas.base)} />)
    await click(button("Iniciar temporizador"))
    expect(document.body.textContent).not.toContain("La pantalla se queda encendida")
    expect(button("Pausar")).toBeTruthy()
  })
})

describe("V4.10.9: cata en el calendario", () => {
  it("la cata dura noventa minutos en la hora del local y el archivo no lleva el nombre", () => {
    const reserva = {
      codigo: "CATA-1234",
      fecha: "sábado, 12 de diciembre",
      iso: "2026-12-12",
      hora: "12:00",
      personas: 2,
      nombre: "Luis",
    }
    const evento = eventoDeCata(reserva)
    expect(evento.inicio.toISOString()).toBe("2026-12-12T18:00:00.000Z")
    expect(evento.minutos).toBe(90)
    const ics = crearIcs({ ...evento, ahora: new Date("2026-12-07T12:00:00Z") })
    expect(ics).toContain("UID:cata-CATA-1234@ladera.demo")
    expect(ics).toContain("DTEND:20261212T193000Z")
    expect(ics).not.toContain("Luis")
    // Las reservas de antes de V4.10.9 no guardaban la fecha ISO: no ofrecen calendario.
    expect(eventoDeCata({ ...reserva, iso: undefined })).toBeNull()
  })

  it("después de apartar se puede agregar al calendario", async () => {
    vi.useFakeTimers()
    URL.createObjectURL = vi.fn(() => "blob:prueba")
    URL.revokeObjectURL = vi.fn()
    const clic = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {})
    await renderCafe("/cafe/visitanos")
    await enter($("#l-cata-nombre"), "Luis")
    await click($$("button").find((b) => b.textContent.startsWith("Apartar")))
    await advance(800)
    expect(JSON.parse(localStorage.getItem(CATA_KEY)).iso).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    await click(button("Agregar a mi calendario"))
    expect(clic).toHaveBeenCalledTimes(1)
    expect(document.body.textContent).toContain("Se descargó el archivo para tu calendario.")
    clic.mockRestore()
  })
})

describe("V4.10.9: bolsa para recoger", () => {
  it("calcula las recogidas de los sábados, también para una suscripción vieja", () => {
    expect(proximasRecogidas("2026-12-12", 2, new Date(2026, 11, 7)).map((f) => f.iso)).toEqual([
      "2026-12-12",
      "2026-12-26",
      "2027-01-09",
    ])
    expect(proximasRecogidas("2026-12-12", 2, new Date(2026, 11, 20)).map((f) => f.iso)).toEqual([
      "2026-12-26",
      "2027-01-09",
      "2027-01-23",
    ])
    expect(proximasRecogidas("2026-12-12", 1, new Date(2026, 11, 12))[0].iso).toBe("2026-12-12")
  })

  it("pasa por sus cinco estados; pausar y cancelar están junto a la suscripción", async () => {
    vi.useFakeTimers()
    await renderCafe("/cafe/origen")
    expect($("#bolsa .l-bag-promise").textContent).toMatch(/Pausa o cancela cuando quieras/)
    await click(button("Suscribirme"))
    expect(document.activeElement.textContent).toBe("Arma tu bolsa")
    await click($('input[name="bolsa-lote"][value="la-joya"]'))
    await enter($("#l-bolsa-molienda"), "Prensa francesa")
    const enviar = () => $("#bolsa button[type=submit]")
    expect(enviar().textContent).toBe("Suscribirme: La Joya, cada dos semanas")
    await click(enviar())
    expect($("#l-bolsa-nombre").getAttribute("aria-invalid")).toBe("true")
    await enter($("#l-bolsa-nombre"), "Ana")
    await click(enviar())
    expect(enviar().textContent).toBe("Apartando tu bolsa…")
    await advance(800)
    expect($("#bolsa").textContent).toContain("Tu bolsa está apartada")
    expect($$(".l-bag-dates li")).toHaveLength(3)
    const guardada = JSON.parse(localStorage.getItem(BOLSA_KEY))
    expect(guardada).toMatchObject({
      lote: "la-joya",
      molienda: "Prensa francesa",
      estado: "activa",
    })
    await click(button("Pausar"))
    expect($("#bolsa").textContent).toContain("Suscripción en pausa")
    expect(JSON.parse(localStorage.getItem(BOLSA_KEY)).estado).toBe("pausada")
    await click(button("Reanudar"))
    await click(button("Cancelar la suscripción"))
    await click(button("Mantenerla"))
    expect(localStorage.getItem(BOLSA_KEY)).not.toBeNull()
    await click(button("Cancelar la suscripción"))
    await click(button("Sí, cancelar"))
    expect(localStorage.getItem(BOLSA_KEY)).toBeNull()
    expect($("#bolsa").textContent).toContain("Suscripción cancelada")
  })

  it("el aviso de privacidad la menciona y «Borrar mis datos» la quita", async () => {
    localStorage.setItem(
      BOLSA_KEY,
      JSON.stringify({ codigo: "BOLSA-1", inicio: "2026-12-12", lote: "el-encino" }),
    )
    await renderCafe("/cafe")
    await click(button("Aviso de privacidad"))
    expect($("dialog").textContent).toContain("la suscripción a la bolsa")
    await click(button("Borrar mis datos de Ladera"))
    expect(localStorage.getItem(BOLSA_KEY)).toBeNull()
  })
})

describe("V4.10.9: comparar dos lotes", () => {
  it("dice las diferencias que salen de los datos", () => {
    const [encino, joya] = LOTES
    expect(diferencias(encino, joya).join(" ")).toContain(
      `${joya.nombre} crece ${(joya.altitud - encino.altitud).toLocaleString("es-MX")}`,
    )
    expect(diferencias(encino, encino)[0]).toBe(
      `Los dos son de proceso ${encino.proceso.toLowerCase()}.`,
    )
  })

  it("muestra dos fichas lado a lado y nunca compara un lote consigo mismo", async () => {
    await renderCafe("/cafe/origen")
    const encabezados = () => $$(".l-compare-table thead th > span").map((s) => s.textContent)
    expect(encabezados()).toEqual([LOTES[0].nombre, LOTES[1].nombre])
    expect($$(".l-compare-table thead .l-contour")).toHaveLength(2)
    await enter($("#l-comparar-0"), LOTES[1].id)
    expect(encabezados()).toEqual([LOTES[1].nombre, LOTES[0].nombre])
    await act(async () => {})
    expect($(".l-compare-summary").textContent).toContain("crece")
  })
})
