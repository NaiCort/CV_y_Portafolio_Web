import fs from "node:fs"
import path from "node:path"
import { act } from "react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import GimnasioApp from "../src/giros/gimnasio/GimnasioApp"
import Odometro from "../src/giros/gimnasio/components/Odometro"
import useAlInicio from "../src/hooks/useAlInicio"
import { render } from "./helpers"

// V4.10.16: segunda vuelta de Brío. Lo que depende del navegador real (desplazamiento, View
// Transitions, animaciones ligadas al desplazamiento) se prueba en scripts/verify-gimnasio-v41016.mjs.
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

describe("V4.10.16: encabezado que acompaña", () => {
  it("el encabezado y el menú del teléfono viven en una franja fija a todo lo ancho", async () => {
    await renderBrio("/gimnasio")
    const barra = $(".brio-root > .b-header-bar")
    expect(barra).toBeTruthy()
    expect(barra.querySelector("header.b-header")).toBeTruthy()
    expect(barra.querySelector("#b-menu-movil")).toBeTruthy()
    expect(barra.querySelector(".b-temas")).toBeTruthy()
    expect(css).toMatch(/\.b-header-bar \{\s+position: sticky;\s+top: 44px;/)
    expect(css).toMatch(/\.b-header-bar\[data-oculto\] \{\s+translate: 0 -100%;/)
    // Las anclas quedan bajo el encabezado, y ya no suman un margen propio por sección.
    expect(css).toContain("scroll-padding-top: 132px;")
    expect(css).toMatch(/\.brio-root section\[id\] \{\s+scroll-margin-top: 0;/)
  })

  it("con una ventana abierta, el bloqueo pasa a <html> para que el encabezado no se vaya", () => {
    expect(css).toMatch(/:root:has\(dialog\.b-modal\[open\]\) \{\s+overflow: hidden;/)
    expect(css).toMatch(
      /:root:has\(dialog\.b-modal\[open\]\) body \{\s+overflow: visible !important;/,
    )
  })

  it("Ladera y Brío usan el mismo hook para volver arriba", () => {
    for (const archivo of ["src/giros/cafe/CafeApp.jsx", "src/giros/gimnasio/GimnasioApp.jsx"])
      expect(leer(archivo)).toContain('import useAlInicio from "../../hooks/useAlInicio"')
    expect(leer("src/giros/cafe/CafeApp.jsx")).not.toMatch(/const alInicio = \(destino\)/)
  })
})

describe("V4.10.16: useAlInicio", () => {
  function Prueba({ destino, onListo }) {
    const alInicio = useAlInicio()
    onListo(() => alInicio(destino))
    return (
      <main id="contenido">
        <h1 tabIndex={-1}>Título</h1>
        <section id="sucursales">
          <h2>Sucursales</h2>
        </section>
      </main>
    )
  }
  const montar = async (ruta, destino) => {
    let llamar
    await render(
      <MemoryRouter initialEntries={[ruta]}>
        <Prueba destino={destino} onListo={(f) => (llamar = f)} />
      </MemoryRouter>,
    )
    return () => act(async () => llamar())
  }

  it("en la misma página sube al inicio y enfoca el título", async () => {
    const subir = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
    const llamar = await montar("/gimnasio/clases", "/gimnasio/clases")
    await llamar()
    // La configuración de pruebas simula movimiento reducido: el salto es instantáneo.
    expect(subir).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" })
    expect(document.activeElement?.textContent).toBe("Título")
  })

  it("en otra página no hace nada: navega React Router", async () => {
    const subir = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
    const llamar = await montar("/gimnasio", "/gimnasio/clases")
    await llamar()
    expect(subir).not.toHaveBeenCalled()
  })

  it("con ancla, vuelve a la sección solo si ya estás en ella", async () => {
    const ir = vi.fn()
    Element.prototype.scrollIntoView = ir
    const enAncla = await montar("/gimnasio#sucursales", "/gimnasio#sucursales")
    await enAncla()
    expect(ir).toHaveBeenCalledWith({ block: "start", behavior: "instant" })
    expect(document.activeElement?.textContent).toBe("Sucursales")
    ir.mockClear()
    const sinAncla = await montar("/gimnasio", "/gimnasio#sucursales")
    await sinAncla()
    expect(ir).not.toHaveBeenCalled()
    delete Element.prototype.scrollIntoView
  })
})

describe("V4.10.16: aforo tipo odómetro", () => {
  it("el texto es la cifra entera y cada tira lleva su dígito, contando desde la derecha", async () => {
    const { container, rerender } = await render(<Odometro valor={47} />)
    expect(container.textContent).toBe("47")
    const tiras = () =>
      [...container.querySelectorAll(".b-odometro-tira")].map((t) =>
        t.style.getPropertyValue("--b-digito"),
      )
    expect(tiras()).toEqual(["4", "7"])
    const unidades = container.querySelectorAll(".b-odometro-tira")[1]
    await rerender(<Odometro valor={108} />)
    expect(container.textContent).toBe("108")
    expect(tiras()).toEqual(["1", "0", "8"])
    // Las unidades siguen siendo la misma tira: se desliza, no se vuelve a crear.
    expect(container.querySelectorAll(".b-odometro-tira")[2]).toBe(unidades)
    expect(container.querySelector(".b-odometro-cifras").getAttribute("aria-hidden")).toBe("true")
  })

  it("la portada lo usa en «Ahora mismo» y en la lista de sucursales", async () => {
    await renderBrio("/gimnasio")
    expect($$(".b-aforo .b-odometro").length).toBeGreaterThan(0)
    expect($$(".b-acordeon .b-odometro").length).toBeGreaterThan(0)
    // El texto que leen los lectores de pantalla no cambia de forma.
    expect($$(".b-aforo small").some((s) => /^\d{1,3} % · /.test(s.textContent))).toBe(true)
    expect(css).toContain("transition: translate 200ms var(--b-ease-expo);")
  })
})

describe("V4.10.16: diseño y movimiento", () => {
  it("tipografía cinética solo con CSS, ligada al desplazamiento y quieta con movimiento reducido", () => {
    const bloque = css.slice(css.indexOf("@supports (animation-timeline: scroll())"))
    expect(bloque).toMatch(/@media \(prefers-reduced-motion: no-preference\)/)
    expect(bloque).toMatch(/animation-timeline: scroll\(root block\);/)
    expect(css).toMatch(/@keyframes b-comprime \{\s+from \{\s+font-stretch: 112%;/)
    // V4.10.17: las dos líneas llegan juntas a la misma anchura (60 %, 57 % en 360 px o menos).
    expect(css).toMatch(/@keyframes b-abre \{\s+from \{\s+font-stretch: 55%;/)
    expect(css).toMatch(/to \{\s+font-stretch: var\(--b-encuentro, 60%\);/)
    expect(bloque).toContain("contain: layout;")
  })

  it("el pase crece de tarjeta a sección con clip-path, sin mover la página", async () => {
    await renderBrio("/gimnasio")
    const banda = $("section#socio.b-socio-banda")
    expect(banda).toBeTruthy()
    expect(banda.querySelector(".b-wrap.b-socio .b-telefono")).toBeTruthy()
    expect(css).toMatch(/@keyframes b-pase-crece \{\s+from \{\s+clip-path: inset\(/)
    expect(css).toMatch(/animation-range: entry 0% cover 40%;/)
  })

  it("la reserva tiene su nombre de transición y cada fila del horario su sesión", async () => {
    expect(css).toMatch(/\.b-modal-reserva \{\s+view-transition-name: b-reserva;/)
    expect(leer("src/giros/gimnasio/components/ReservaPanel.jsx")).toContain(
      'className="b-modal b-modal-reserva"',
    )
    await renderBrio("/gimnasio/clases")
    const filas = $$(".b-sesiones li[data-sesion]")
    expect(filas.length).toBeGreaterThan(0)
    expect(filas[0].dataset.sesion).toMatch(/@\d{4}-\d{2}-\d{2}T/)
  })

  it("el mapa vuela 800 ms entre sucursales y salta sin animación con movimiento reducido", () => {
    const motor = leer("src/giros/gimnasio/components/mapaMotor.js")
    expect(motor).toContain("map.flyTo({ ...destino, duration: 800")
    expect(motor).toContain("if (quieto) map.jumpTo(destino)")
  })
})

describe("V4.10.16: imagen divisoria", () => {
  it("decorativa, diferida, con cuatro anchos y antes de los planes", async () => {
    await renderBrio("/gimnasio")
    const img = $(".b-divisoria img")
    expect(img.getAttribute("alt")).toBe("")
    expect(img.getAttribute("loading")).toBe("lazy")
    expect(img.getAttribute("srcset").split(", ")).toHaveLength(4)
    expect($(".b-divisoria + .b-wrap #planes")).toBeTruthy()
    for (const w of [640, 1280, 1920, 2880]) {
      const tam = fs.statSync(path.join(raiz, `public/gimnasio/fotos/mancuernas-${w}.webp`)).size
      expect(tam, `${w} px`).toBeLessThan(100 * 1024)
    }
  })

  it("pasa de escala 1.2 a 1 con una línea de tiempo de vista y queda quieta con movimiento reducido", () => {
    expect(css).toMatch(/\.b-divisoria \{[^}]*view-timeline: --b-divisoria block;/)
    expect(css).toMatch(/@keyframes b-acerca \{\s+from \{\s+scale: 1\.2;/)
    const bloque = css.slice(css.lastIndexOf("@supports (animation-timeline: view())"))
    expect(bloque).toMatch(/prefers-reduced-motion: no-preference/)
    expect(bloque).toContain("animation-timeline: --b-divisoria;")
  })

  it("tiene registro de origen y crédito, en dominio público", async () => {
    const origen = JSON.parse(leer("public/gimnasio/medios-origen.json"))
    const foto = origen.find((m) => m.id === "mancuernas")
    expect(foto.licencia).toBe("Dominio público")
    expect(foto.pagina).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    expect(foto.sha256).toMatch(/^[0-9a-f]{64}$/)
    await renderBrio("/gimnasio/creditos")
    expect(document.body.textContent).toContain("Imagen divisoria de Inicio")
  })
})

describe("V4.10.16: Anybody recortada", () => {
  it("se sirve con nombre nuevo, conserva el eje de anchura y la anterior ya no existe", () => {
    expect(css).toContain('src: url("/gimnasio/anybody-es.woff2") format("woff2-variations");')
    expect(css).toMatch(/font-weight: 400 900;\s+font-stretch: 50% 150%;/)
    const nueva = fs.statSync(path.join(raiz, "public/gimnasio/anybody-es.woff2")).size
    expect(nueva).toBeLessThan(40 * 1024)
    expect(fs.existsSync(path.join(raiz, "public/gimnasio/anybody-latin.woff2"))).toBe(false)
  })
})
