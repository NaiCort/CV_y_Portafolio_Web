import fs from "node:fs"
import path from "node:path"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import GimnasioApp from "../src/giros/gimnasio/GimnasioApp"
import {
  SUCURSALES,
  cercanas,
  distanciaKm,
  findSucursal,
} from "../src/giros/gimnasio/data/sucursales"
import { ESPACIOS } from "../src/giros/gimnasio/data/espacios"
import { CATEGORIAS } from "../src/giros/gimnasio/data/clases"
import { OBJETIVOS } from "../src/giros/gimnasio/data/coaches"
import { PASE_DIA, PLANES } from "../src/giros/gimnasio/data/planes"
import { EVENTO, proximoEvento } from "../src/giros/gimnasio/data/eventos"
import { estadoAhora } from "../src/giros/gimnasio/lib/aforo"
import {
  VELOCIDAD_MAXIMA,
  anguloDe,
  diferencia,
  frenar,
  velocidadAlSoltar,
} from "../src/giros/gimnasio/lib/giro"
import { rutaDe } from "../src/lib/medicionReal"
import { click, render } from "./helpers"

// V4.10.17: tercera vuelta de Brío, a partir del análisis de 20 sitios de gimnasios. El arrastre del
// disco, el título y el viaje a la página de sucursal se prueban en el navegador
// (scripts/verify-gimnasio-v41017.mjs).
const raiz = path.resolve(import.meta.dirname, "..")
const css = fs.readFileSync(path.join(raiz, "src/giros/gimnasio/gimnasio.css"), "utf8")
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
// Lunes 7 de diciembre de 2026, 9:00.
const HOY = new Date(2026, 11, 7, 9, 0)

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(HOY)
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("V4.10.17: disco que se gira a mano", () => {
  it("el giro toma el camino corto y la velocidad sale de los últimos 100 ms", () => {
    expect(anguloDe(10, 0, 0, 0)).toBe(0)
    expect(anguloDe(0, 10, 0, 0)).toBe(90)
    expect(diferencia(170, -170)).toBe(20)
    expect(diferencia(-170, 170)).toBe(-20)
    expect(diferencia(10, 30)).toBe(20)
    // 90° en 60 ms: 1.5°/ms, el tope.
    expect(
      velocidadAlSoltar(
        [
          [0, 0],
          [30, 45],
          [60, 90],
        ],
        60,
      ),
    ).toBe(VELOCIDAD_MAXIMA)
    expect(
      velocidadAlSoltar(
        [
          [0, 0],
          [50, 10],
        ],
        50,
      ),
    ).toBeCloseTo(0.2)
    // Si el dedo se detuvo antes de soltar, no hay inercia.
    expect(
      velocidadAlSoltar(
        [
          [0, 0],
          [20, 30],
        ],
        400,
      ),
    ).toBe(0)
    expect(frenar(1, 650)).toBeCloseTo(Math.exp(-1))
  })

  it("dos capas: el marco gira con la página y la interior con la mano; decorativo", async () => {
    await renderBrio("/gimnasio")
    const disco = $(".b-disco")
    expect(disco.getAttribute("aria-hidden")).toBe("true")
    expect(disco.hasAttribute("tabindex")).toBe(false)
    expect(disco.querySelector(".b-disco-mano > svg")).toBeTruthy()
    expect(css).toMatch(/\.b-disco \{\s*cursor: grab;\s*touch-action: pan-y;/)
    expect(css).toMatch(/\.b-disco\.is-agarrado \.b-disco-mano \{\s*scale: 0\.97;/)
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.b-disco-mano \{\s*transition: none;/,
    )
  })
})

describe("V4.10.17: título en dos líneas que se encuentran", () => {
  it("las dos líneas llegan a 60 % (57 % en 360 px) sin partirse", () => {
    expect(css).toMatch(/@keyframes b-abre \{\s+from \{\s+font-stretch: 55%;/)
    expect(css).toMatch(/\.b-hero h1 span \{\s*white-space: nowrap;/)
    expect(css).toMatch(/--b-encuentro: 57%;/)
    // Propiedades por separado: el minificador perdía «linear both» en la forma corta.
    expect(css).toMatch(/animation-timing-function: linear;\s*animation-fill-mode: both;/)
  })
})

describe("V4.10.17: página de cada sucursal", () => {
  it("datos: espacios de cada una, distancias en línea recta y estado de ahora", () => {
    for (const s of SUCURSALES) expect(ESPACIOS[s.id]?.length, s.id).toBeGreaterThanOrEqual(3)
    const centro = findSucursal("centro")
    const lagos = findSucursal("lagos")
    expect(distanciaKm(centro, lagos)).toBeGreaterThan(0.5)
    expect(distanciaKm(centro, lagos)).toBeLessThan(0.9)
    const lista = cercanas(centro)
    expect(lista).toHaveLength(4)
    expect(lista.map((x) => x.km)).toEqual([...lista.map((x) => x.km)].sort((a, b) => a - b))
    expect(estadoAhora(centro, HOY)).toEqual({
      abierta: true,
      texto: "Abierta · cierra a las 23:00",
    })
    expect(estadoAhora(centro, new Date(2026, 11, 7, 4, 0)).texto).toBe("Cerrada · abre a las 5:30")
    expect(estadoAhora(findSucursal("macuiltepetl"), HOY).texto).toBe("Abierta las 24 horas")
    expect(rutaDe("/gimnasio/sucursales/centro")).toBe("/gimnasio/sucursales/[id]")
  })

  it("muestra horario, espacios, clases y coaches de esa sucursal, precios y cercanas", async () => {
    await renderBrio("/gimnasio/sucursales/natura")
    expect($("h1").textContent).toBe("Natura")
    expect(document.title).toContain("Sucursal Natura")
    expect($(".b-migas [aria-current='page']").textContent).toBe("Natura")
    expect($$(".b-indice a").map((a) => a.getAttribute("href"))).toEqual([
      "#horario",
      "#espacios",
      "#clases-aqui",
      "#coaches-aqui",
      "#precios",
      "#visita",
      "#llegar",
    ])
    expect($(".b-suc-estado").textContent).toContain("Abierta · cierra a las 23:00")
    const semana = $$(".b-semana-horario tr")
    expect(semana).toHaveLength(7)
    expect(semana[0].className).toBe("is-hoy")
    expect(semana[0].textContent).toContain("Hoy, lunes")
    expect($$(".b-espacios li")).toHaveLength(ESPACIOS.natura.length)
    const clases = $$(".b-clases-aqui a")
    expect(clases.length).toBe(5)
    for (const a of clases) expect(a.getAttribute("href")).toMatch(/sesion=natura-/)
    expect($$(".b-coaches-aqui b").map((b) => b.textContent)).toEqual(["Mara", "Rafa", "Iván"])
    expect($("#precios").textContent).toContain(`$${PASE_DIA.precio} MXN`)
    expect($$(".b-cercanas a")).toHaveLength(4)
    // El evento de la comunidad es en Natura: su tarjeta sale aquí.
    expect(EVENTO.sucursal).toBe("natura")
    expect($(".b-sucursal .b-evento")).toBeTruthy()
  })

  it("una sucursal que no existe vuelve a la lista de Inicio", async () => {
    await renderBrio("/gimnasio/sucursales/no-existe")
    expect($("#b-titulo").textContent).toContain("Entrena")
  })

  it("Inicio lleva a cada página desde la ficha de la lista", async () => {
    await renderBrio("/gimnasio")
    const enlace = $("#b-suc-centro-datos a.b-suc-ir")
    expect(enlace.getAttribute("href")).toBe("/gimnasio/sucursales/centro")
    expect(css).toMatch(/\.b-sucursal-cabeza h1 \{\s*view-transition-name: b-sucursal;/)
  })
})

describe("V4.10.17: planea tu visita", () => {
  it("arma un plan sin pedir datos y lo lleva al calendario", async () => {
    await renderBrio("/gimnasio/sucursales/centro")
    const visita = $("#visita")
    expect(
      visita.querySelectorAll("input[type=text], input[type=email], input[type=tel]"),
    ).toHaveLength(0)
    const horas = [...visita.querySelectorAll("select option")].map((o) => o.textContent)
    // Hoy, desde la siguiente hora en punto, cada una con su aforo simulado.
    expect(horas[0]).toMatch(/^10:00 · suele estar /)
    await click(visita.querySelector("label:nth-of-type(2) input"))
    await click(visita.querySelector("button[type=submit]"))
    const plan = visita.querySelector(".b-visita-plan")
    expect(plan.textContent).toContain("lunes 7 a las 10:00 en Brío Centro")
    expect(plan.textContent).toContain("sin inscripción ni anualidad")
    expect(plan.textContent).toContain("no se envía ni se guarda")
    expect([...plan.querySelectorAll("button")].map((b) => b.textContent)).toContain(
      "Agregar a mi calendario",
    )
  })
})

describe("V4.10.17: ¿qué te trae a Brío?", () => {
  it("cada objetivo tiene clases, coaches, plan y un primer paso", async () => {
    for (const o of OBJETIVOS)
      expect(
        CATEGORIAS.some((c) => c.objetivos.includes(o.id)),
        o.id,
      ).toBe(true)
    await renderBrio("/gimnasio")
    expect($("#que-te-trae .b-que-trae-rejilla")).toBeNull()
    const opciones = $$("#que-te-trae input[type=radio]")
    expect(opciones).toHaveLength(OBJETIVOS.length)
    await click(opciones[0])
    const respuesta = $("#que-te-trae .b-que-trae-rejilla")
    expect(respuesta.querySelector("a[href='/gimnasio/clases?disciplina=fuerza']")).toBeTruthy()
    expect(respuesta.textContent).toContain("Mara")
    expect(respuesta.textContent).toContain("Club, $949 al mes")
    expect(respuesta.querySelector(".b-que-trae-paso a").getAttribute("href")).toBe(
      "/gimnasio/coaches",
    )
  })

  it("Clases llega con la disciplina o la sucursal puesta", async () => {
    await renderBrio("/gimnasio/clases?disciplina=combate")
    const marcada = $$("input[name=categoria]").find((i) => i.checked)
    expect(marcada.parentElement.textContent).toBe("Combate")
  })
})

describe("V4.10.17: planes, primera visita y evento", () => {
  it("precio para dos personas y la letra chica en ceros", async () => {
    await renderBrio("/gimnasio")
    expect($("#planes .b-letra-chica").textContent).toContain("Inscripción$0")
    await click($$("#planes .b-personas input")[1])
    const club = PLANES.find((p) => p.id === "club")
    expect($("#planes .b-precio.is-on").textContent).toContain(`$${club.pareja}`)
    expect($("#planes .b-precio.is-on").textContent).toContain("$1,618 entre los dos")
    for (const p of PLANES) expect(p.pareja / p.precio).toBeCloseTo(0.85, 1)
  })

  it("quién es quién: cuatro papeles y su playera", async () => {
    await renderBrio("/gimnasio/primera-visita")
    expect($$(".b-quien li")).toHaveLength(4)
    expect($$(".b-quien svg[aria-hidden='true']")).toHaveLength(4)
  })

  it("el evento siempre es el próximo sábado y se lleva al calendario", async () => {
    expect(proximoEvento(HOY)).toEqual(new Date(2026, 11, 12, 10, 0))
    expect(proximoEvento(new Date(2026, 11, 12, 9, 0))).toEqual(new Date(2026, 11, 12, 10, 0))
    expect(proximoEvento(new Date(2026, 11, 12, 11, 0))).toEqual(new Date(2026, 11, 19, 10, 0))
    await renderBrio("/gimnasio")
    expect($("#evento").textContent).toContain("sábado, 12 de diciembre")
    expect($("#evento button").textContent).toBe("Agregar a mi calendario")
  })
})
