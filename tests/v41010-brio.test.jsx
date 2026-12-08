import fs from "node:fs"
import path from "node:path"
import { act } from "react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import GimnasioApp from "../src/giros/gimnasio/GimnasioApp"
import ReservaPanel from "../src/giros/gimnasio/components/ReservaPanel"
import { findCategoria } from "../src/giros/gimnasio/data/clases"
import { SOCIO } from "../src/giros/gimnasio/data/socio"
import { lugaresLibres, proximasClases } from "../src/giros/gimnasio/lib/horario"
import {
  DIAS_DE_RESERVA,
  POLITICA_RESERVA,
  RESERVAS_KEY,
  reservar,
} from "../src/giros/gimnasio/lib/reservas"
import { SOCIO_KEY, proximaReserva, visitasDelMes } from "../src/giros/gimnasio/lib/socio"
import { TARJETAS } from "../src/data/compartir"
import { PUNTOS_DE_PARTIDA } from "../src/data/catalogo"
import { button, click, render } from "./helpers"

// V4.10.10: lista fija de V4.10 y mejoras de Brío.
const raiz = path.resolve(import.meta.dirname, "..")
const leer = (archivo) => fs.readFileSync(path.join(raiz, archivo), "utf8")
const css = leer("src/giros/gimnasio/gimnasio.css")
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const renderBrio = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/gimnasio/*" element={<GimnasioApp />} />
      </Routes>
    </MemoryRouter>,
  )
// Lunes 7 de diciembre de 2026, 9:00: las pruebas no dependen del día en que corren.
const HOY = new Date(2026, 11, 7, 9, 0)
const sesiones = proximasClases(HOY)
const conLugar = sesiones.find((s) => lugaresLibres(s) > 0 && s.categoria === "ciclo")
const llena = sesiones.find((s) => lugaresLibres(s) === 0)

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(HOY)
})
afterEach(() => vi.useRealTimers())

describe("V4.10.10: lista fija", () => {
  it("«Cotiza un sitio como este» lleva al cotizador con el punto de partida de Brío", async () => {
    await renderBrio("/gimnasio")
    expect($('#trabajemos-juntos a[href="/cotizador?demo=brio"]')).toBeTruthy()
    expect($('#trabajemos-juntos a[href^="https://wa.me/"]')).toBeTruthy()
    expect(PUNTOS_DE_PARTIDA.brio).toBeTruthy()
  })

  it("cada página tiene su propia descripción y la de Inicio es la de la tarjeta al compartir", async () => {
    const meta = document.createElement("meta")
    meta.name = "description"
    document.head.append(meta)
    const rutas = [
      "/gimnasio",
      "/gimnasio/clases",
      "/gimnasio/planes",
      "/gimnasio/alta",
      "/gimnasio/socio",
      "/gimnasio/coaches",
      "/gimnasio/tienda",
      "/gimnasio/carrito",
      "/gimnasio/primera-visita",
      "/gimnasio/creditos",
    ]
    const descripciones = new Set()
    for (const ruta of rutas) {
      const vista = await renderBrio(ruta)
      const descripcion = $('meta[name="description"]').getAttribute("content")
      expect(descripcion, ruta).toMatch(/Portafolio de Ian Aldana Martínez\.$/)
      descripciones.add(descripcion)
      if (ruta === "/gimnasio")
        expect(descripcion).toBe(TARJETAS.find((t) => t.id === "gimnasio").descripcion)
      await vista.unmount()
    }
    expect(descripciones.size).toBe(rutas.length)
    // La ficha de un producto usa la de la tienda.
    const vista = await renderBrio("/gimnasio/tienda/guantes")
    expect($('meta[name="description"]').getAttribute("content")).toContain("Tienda de Brío")
    await vista.unmount()
    meta.remove()
  })

  it("colores y radios viven en variables compartidas con las ventanas", () => {
    const bloque = css.indexOf(".brio-root,\n.b-modal {\n  --b-blanco")
    const bloqueCrlf = css.indexOf(".brio-root,\r\n.b-modal {\r\n  --b-blanco")
    const inicio = Math.max(bloque, bloqueCrlf)
    expect(inicio).toBeGreaterThan(0)
    const fin = css.indexOf("}", inicio)
    const fuera = css.slice(0, inicio) + css.slice(fin)
    // Fuera de la paleta no queda ningún color fijo (las tipografías van antes y no tienen).
    expect(fuera).not.toMatch(/#[0-9a-f]{3,8}\b/i)
    expect(fuera).not.toMatch(/border-radius: [^;]*\d+px/)
    for (const archivo of ["Disco.jsx", "Barra.jsx"])
      expect(leer(`src/giros/gimnasio/components/${archivo}`)).not.toMatch(/#[0-9a-f]{3,6}\b/i)
  })

  it("el mapa usa el motor compartido y su estilo corregido", () => {
    const motor = leer("src/giros/gimnasio/components/mapaMotor.js")
    expect(motor).toContain('from "../../../lib/mapaBase"')
    expect(motor).toContain('estilo: "oscuro"')
    expect(motor).not.toContain("tiles.openfreemap.org")
    expect(motor).not.toMatch(/new Map\(/)
  })

  it("las rutas con productos siguen teniendo su título", async () => {
    await renderBrio("/gimnasio/tienda/guantes")
    expect(document.title).toMatch(/^Guantes de box — Brío/)
  })
})

describe("V4.10.10: selector de tema en el encabezado", () => {
  it("vive en el encabezado, plegado, y ya no flota sobre el disco", async () => {
    await renderBrio("/gimnasio")
    const selector = $(".b-header .b-temas")
    expect(selector).toBeTruthy()
    expect($$(".b-temas")).toHaveLength(1)
    const pliegue = button("Cambiar tema: Cobalto")
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")
    await click(pliegue)
    await click(button("Tema Distrito"))
    expect($(".brio-root").dataset.tema).toBe("distrito")
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")
    // CSS: posición relativa (en el encabezado) y plegado a cualquier ancho.
    expect(css).toMatch(/\.b-temas \{\s*position: relative;\s*bottom: auto;/)
    expect(css).toMatch(
      /\.b-temas:not\(\[data-abierto\]\) \.demo-tema-opciones \{\s*display: none;/,
    )
  })
})

describe("V4.10.10: movimiento", () => {
  it("el disco gira con CSS ligado al desplazamiento, sin framer-motion en Brío", () => {
    for (const archivo of fs.readdirSync(path.join(raiz, "src/giros/gimnasio/components")))
      expect(leer(`src/giros/gimnasio/components/${archivo}`), archivo).not.toMatch(
        /from "framer-motion"/,
      )
    expect(css).toMatch(
      /@supports \(animation-timeline: view\(\)\) \{\s*@media \(prefers-reduced-motion: no-preference\) \{\s*\.b-disco \{\s*animation: b-disco-giro/,
    )
    expect(css).toMatch(/\.b-disco \{\s*rotate: -18deg;/)
    // Con overflow: hidden el marco sería el contenedor de desplazamiento y el disco no giraría.
    expect(css).toMatch(/\.b-hero-marco \{\s*overflow: clip;/)
  })

  it("las barras de aforo se llenan con transform en 300 ms", async () => {
    await renderBrio("/gimnasio")
    const barras = $$(".b-aforo .b-barra i")
    expect(barras).toHaveLength(5)
    for (const i of barras) expect(i.style.getPropertyValue("--lleno")).not.toBe("")
    expect(css).toMatch(
      /\.b-barra i \{[^}]*transform: scaleX\(var\(--lleno, 0\)\);[^}]*transition: transform 300ms/,
    )
  })

  it("la barra del alta se carga con el plan: uno, dos o tres discos por lado", async () => {
    await renderBrio("/gimnasio/alta")
    const cargados = () => $$(".b-barra-carga .b-barra-disco.is-on").length
    expect(cargados()).toBe(4)
    for (const [plan, discos] of [
      ["acceso", 2],
      ["total", 6],
      ["club", 4],
    ]) {
      await click($(`input[name="plan"][value="${plan}"]`))
      expect(cargados(), plan).toBe(discos)
    }
    expect($(".b-barra-carga").getAttribute("aria-hidden")).toBe("true")
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*\.b-barra-disco \{/)
  })
})

describe("V4.10.10: reserva", () => {
  it("la política va en una línea en el horario y en la reserva", async () => {
    expect(POLITICA_RESERVA).toBe(
      `Reservas hasta ${DIAS_DE_RESERVA} días antes · cancela sin costo hasta 2 h antes.`,
    )
    await renderBrio("/gimnasio/clases")
    expect($(".b-politica").textContent).toBe(POLITICA_RESERVA)
    // El horario ofrece justo los días que dice la política.
    expect($$('input[name="dia"]')).toHaveLength(DIAS_DE_RESERVA)
  })

  it("las tarjetas de la portada dicen cuántos lugares quedan de cuántos", async () => {
    await renderBrio("/gimnasio")
    const etiquetas = $$(".b-clase-tarjeta .b-etiqueta").map((e) => e.textContent)
    expect(etiquetas.length).toBeGreaterThan(0)
    for (const t of etiquetas)
      expect(t).toMatch(/\d+ de \d+ lugares libres$|llena, con lista de espera$/)
  })

  it("una clase llena ofrece «Avísame si se libera» y dice el cupo", async () => {
    expect(llena, "Hay al menos una clase llena en la semana").toBeTruthy()
    await render(
      <ReservaPanel
        sesion={llena}
        ahora={HOY}
        nombrePrevio="Ana"
        onReservar={vi.fn()}
        onCerrar={vi.fn()}
      />,
    )
    const cupo = findCategoria(llena.categoria).cupo
    expect($(".b-aviso-lleno").textContent).toContain(`0 de ${cupo} lugares libres`)
    expect(button("Avísame si se libera")).toBeTruthy()
    expect($(".b-regla").textContent).toContain(POLITICA_RESERVA)
  })
})

describe("V4.10.10: área de socio", () => {
  it("cuenta las visitas del mes con la semana tipo y las entradas simuladas", () => {
    expect(visitasDelMes(HOY, SOCIO.semana)).toEqual([2, 4, 7])
    const entradas = [
      { fecha: new Date(2026, 11, 5, 10).toISOString() },
      { fecha: new Date(2026, 10, 30, 10).toISOString() },
    ]
    expect(visitasDelMes(HOY, SOCIO.semana, entradas)).toEqual([2, 4, 5, 7])
  })

  it("el pase muestra la próxima clase reservada, mantiene la pantalla y vibra al entrar", async () => {
    const reservas = reservar([], {
      sesion: conLugar,
      lugar: 12,
      nombre: "Andrea",
      ahora: HOY.getTime(),
    })
    expect(proximaReserva(reservas, HOY)).toBe(reservas[0])
    localStorage.setItem(RESERVAS_KEY, JSON.stringify({ reservas }))
    localStorage.setItem(SOCIO_KEY, JSON.stringify({ sesion: true }))
    const release = vi.fn(async () => {})
    const request = vi.fn(async () => ({ released: false, release }))
    const vibrate = vi.fn(() => true)
    Object.defineProperty(navigator, "wakeLock", { value: { request }, configurable: true })
    Object.defineProperty(navigator, "vibrate", { value: vibrate, configurable: true })
    try {
      const vista = await renderBrio("/gimnasio/socio")
      await act(async () => {})
      expect(request).toHaveBeenCalledWith("screen")
      const clase = $(".b-pase-clase")
      expect(clase.textContent).toContain("Tu próxima clase")
      expect(clase.textContent).toContain("Ciclo")
      expect(clase.textContent).toContain("bici 12")
      expect(clase.textContent).toContain(reservas[0].id)
      expect($(".b-socio-tarjeta").textContent).toContain(
        "La pantalla se queda encendida mientras ves tu pase.",
      )
      await click(button("Simular entrada"))
      expect(vibrate).toHaveBeenCalledWith(40)
      // Discos del mes: uno por visita.
      expect($$(".b-mes li").map((li) => li.textContent)).toEqual(["2", "4", "7"])
      expect($(".b-mes-titulo").textContent).toBe("Visitas de diciembre: 3")
      await vista.unmount()
      expect(release).toHaveBeenCalled()
    } finally {
      Reflect.deleteProperty(navigator, "wakeLock")
      Reflect.deleteProperty(navigator, "vibrate")
    }
  })

  it("sin reservas, el pase lleva a reservar una clase", async () => {
    localStorage.setItem(SOCIO_KEY, JSON.stringify({ sesion: true }))
    await renderBrio("/gimnasio/socio")
    expect($(".b-pase-clase").textContent).toContain("Sin clases reservadas")
    expect($('.b-pase-clase a[href="/gimnasio/clases"]')).toBeTruthy()
    // Sin la API, no se promete la pantalla encendida.
    expect(document.body.textContent).not.toContain("La pantalla se queda encendida")
  })
})
