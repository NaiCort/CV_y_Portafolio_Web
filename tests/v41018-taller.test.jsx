import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, describe, expect, it, vi } from "vitest"
import TallerApp from "../src/giros/taller/TallerApp"
import { TALLERES } from "../src/giros/taller/data/talleres"
import { TESTIGOS } from "../src/giros/taller/data/testigos"
import { FOTOS_INSPECCION } from "../src/giros/taller/data/medios"
import {
  ORDEN_KEY,
  enviarVistoBueno,
  estadoInicial,
  horaRegistro,
  registroDe,
} from "../src/giros/taller/lib/orden"
import { TEMA_KEY } from "../src/giros/taller/lib/tema"
import { corregirEstilo } from "../src/lib/estiloMapa"
import { precargarPortada } from "../src/rutasDemo"
import { button, click, render } from "./helpers"

// V4.10.18: segunda vuelta de Rosales y Vértice. Lo que depende del navegador real (encabezado que
// se esconde, View Transition, encendido del tablero, disco que gira) se prueba en
// scripts/verify-taller-v41018.mjs.
const raiz = path.resolve(import.meta.dirname, "..")
const leer = (archivo) => fs.readFileSync(path.join(raiz, archivo), "utf8")
const css = leer("src/giros/taller/taller.css")
const { rosales, vertice } = TALLERES
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const renderTaller = (ruta = "/taller") =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/taller/*" element={<TallerApp />} />
      </Routes>
    </MemoryRouter>,
  )
const consulta = (t) =>
  `/taller/consulta?${new URLSearchParams({ folio: t.orden.folio, placas: t.orden.placas })}`

afterEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

describe("Contacto real (RF-002 y RF-003)", () => {
  it("«Cotiza un sitio como este» lleva al cotizador con el punto de partida del Taller", async () => {
    await renderTaller()
    expect($('#trabajemos-juntos a[href="/cotizador?demo=taller"]')).toBeTruthy()
    expect($('#trabajemos-juntos a[href^="https://wa.me/"]')).toBeTruthy()
  })
})

describe("E1 a E3: encabezado y cambio de taller", () => {
  it("el selector de taller va dentro del encabezado, que sigue al desplazar", async () => {
    await renderTaller()
    const cab = $(".t-cab")
    expect(cab.querySelector('[aria-label^="Cambiar de taller"]')).toBeTruthy()
    expect(css).toMatch(/\.t-cab-borde \{[^}]*position: sticky;/)
    expect(css).toMatch(/:root:has\(\.taller-root\) \{\s+scroll-padding-top: 125px;/)
  })

  it("cambiar de taller regresa al inicio de la página", async () => {
    const subir = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
    await renderTaller()
    await click($('[aria-label^="Cambiar de taller"]'))
    await click($('.t-temas-botones [aria-label^="Vértice"]'))
    expect($(".taller-root").dataset.tema).toBe("vertice")
    expect(subir).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  })
})

describe("E4: carga de la portada", () => {
  const precargas = () => [...document.head.querySelectorAll('link[rel="preload"][as="image"]')]
  afterEach(() => precargas().forEach((l) => l.remove()))

  it("pide la foto del taller guardado con el mismo srcset que usa la portada", () => {
    for (const [tema, id] of [
      ["vertice", "vertice"],
      ["rosales", "rosales"],
    ]) {
      localStorage.setItem(TEMA_KEY, tema)
      precargarPortada("/taller")
      const enlace = precargas().at(-1)
      expect(enlace.getAttribute("imagesrcset")).toContain(`/taller/fotos/${id}-640.webp 640w`)
      expect(enlace.getAttribute("fetchpriority")).toBe("high")
      expect(enlace.hasAttribute("href")).toBe(false)
    }
  })

  it("la tipografía de títulos es un recorte propio con respaldo medido", () => {
    expect(css).toContain('url("/taller/saira-taller.woff2")')
    expect(css).not.toContain("saira-latin")
    expect(fs.existsSync(path.join(raiz, "public/taller/saira-taller.woff2"))).toBe(true)
    expect(css).toMatch(/--t-titulo: "Taller Titulo", "Taller Titulo Respaldo", sans-serif/)
    expect(css.match(/font-family: "Taller Titulo Respaldo"/g)).toHaveLength(5)
  })
})

describe("E5: la consulta como inspección digital", () => {
  it("el registro termina en espera hasta que envías tu visto bueno, y luego lo anota con hora", () => {
    const orden = rosales.orden
    const pendiente = registroDe(orden, estadoInicial(), rosales)
    expect(pendiente.at(-1)).toEqual({ hora: null, texto: "Rosales espera tu visto bueno" })
    const decisiones = Object.fromEntries(
      orden.partidas.filter((p) => p.precio).map((p) => [p.id, "si"]),
    )
    const enviado = enviarVistoBueno(
      orden,
      { ...estadoInicial(), decisiones, firma: "Ana López" },
      new Date(2026, 11, 10, 10, 45),
    )
    expect(enviado.aprobadoA).toBe("10:45")
    expect(registroDe(orden, enviado, rosales).at(-1)).toEqual({
      hora: "10:45",
      texto: "Visto bueno firmado por Ana López",
    })
  })

  it("si no autorizas nada, el registro lo dice", () => {
    const orden = vertice.orden
    const decisiones = Object.fromEntries(
      orden.partidas.filter((p) => p.precio).map((p) => [p.id, "no"]),
    )
    const enviado = enviarVistoBueno(orden, { ...estadoInicial(), decisiones, firma: "Luis" })
    expect(registroDe(orden, enviado, vertice).at(-1).texto).toBe(
      "Respuesta firmada por Luis: no autorizaste reparaciones",
    )
  })

  it("la hora del registro va sin cero a la izquierda", () => {
    expect(horaRegistro(new Date(2026, 0, 1, 9, 5))).toBe("9:05")
    expect(horaRegistro(new Date(2026, 0, 1, 17, 40))).toBe("17:40")
  })

  it("la orden muestra el registro, lo que está bien y el botón para imprimir", async () => {
    const imprimir = vi.spyOn(window, "print").mockImplementation(() => {})
    for (const t of [rosales, vertice]) {
      localStorage.setItem(TEMA_KEY, t.id)
      const vista = await renderTaller(consulta(t))
      const pasos = $$(".t-registro li")
      expect(pasos).toHaveLength(t.orden.registro.length + 1)
      expect(pasos.at(-1).classList.contains("is-pendiente")).toBe(true)
      expect(pasos[0].style.getPropertyValue("--i")).toBe("0")
      const bien = $$(".t-bien li").map((li) => li.textContent)
      expect(bien).toHaveLength(t.orden.revisadoBien.length)
      expect(bien[0]).toBe(`${t.orden.revisadoBien[0][0]}. ${t.orden.revisadoBien[0][1]}`)
      await click(button("Imprimir la orden"))
      await vista.unmount()
    }
    expect(imprimir).toHaveBeenCalledTimes(2)
    expect(css).toMatch(/@media print \{/)
  })

  it("el registro se marca paso a paso solo sin movimiento reducido", () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: no-preference\) \{\s+\.t-registro li \{[^}]*animation-delay: calc\(var\(--i, 0\) \* 120ms\);/,
    )
  })

  it("Mi garaje de Vértice abre la inspección con fotos", () => {
    const garaje = leer("src/giros/taller/pages/Garaje.jsx")
    expect(garaje).toMatch(/folio: "VX-CEN-1182"[\s\S]{0,120}Ver la inspección con fotos/)
  })
})

describe("E5: fotos de los hallazgos", () => {
  const conFoto = (t) => [...t.orden.partidas, t.orden.hallazgo].filter((p) => p.foto)
  const origen = JSON.parse(leer("public/taller/medios-origen.json"))

  it("cada foto tiene sus archivos, su crédito y su huella", () => {
    const fotos = [...conFoto(rosales), ...conFoto(vertice)].map((p) => p.foto)
    expect(fotos).toHaveLength(7)
    for (const foto of fotos) {
      const credito = FOTOS_INSPECCION[foto.id]
      expect(credito?.pagina, foto.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(foto.alt.length).toBeGreaterThan(20)
      const anchos = foto.soloChica ? [480] : [480, 960]
      for (const w of anchos)
        expect(
          fs.existsSync(path.join(raiz, `public/taller/inspeccion/${foto.id}-${w}.webp`)),
        ).toBe(true)
      const registro = origen.find((e) => e.id === foto.id)
      const archivo = fs.readFileSync(path.join(raiz, "public", registro.archivo))
      expect(crypto.createHash("sha256").update(archivo).digest("hex")).toBe(registro.sha256)
    }
  })

  it("la orden muestra la foto de cada partida, con su nota de ejemplo", async () => {
    for (const t of [rosales, vertice]) {
      localStorage.setItem(TEMA_KEY, t.id)
      const vista = await renderTaller(consulta(t))
      const imagenes = $$(".t-presu-partida .t-presu-foto img")
      expect(imagenes).toHaveLength(t.orden.partidas.filter((p) => p.foto).length)
      for (const img of imagenes) {
        expect(img.getAttribute("loading")).toBe("lazy")
        expect(img.closest("figure").textContent).toBe("Foto de ejemplo")
      }
      await vista.unmount()
    }
  })

  it("el hallazgo de Rosales aparece con su foto durante la reparación", async () => {
    localStorage.setItem(
      ORDEN_KEY,
      JSON.stringify({
        rosales: {
          etapa: "reparacion",
          avance: 1,
          decisiones: { balatas: "si", amortiguador: "si" },
          firma: "Ana",
        },
      }),
    )
    await renderTaller(consulta(rosales))
    const foto = $(".t-hallazgo .t-presu-foto img")
    expect(foto.getAttribute("src")).toBe("/taller/inspeccion/rosales-disco-480.webp")
    expect(foto.getAttribute("alt")).toBe(rosales.orden.hallazgo.foto.alt)
  })

  it("Créditos nombra las siete fotos", async () => {
    await renderTaller("/taller/creditos")
    const textos = $$(".t-creditos-lista li").map((li) => li.textContent)
    for (const credito of Object.values(FOTOS_INSPECCION))
      expect(textos.some((t) => t.includes(credito.nombre) && t.includes(credito.autor))).toBe(true)
  })
})

describe("E6: el mapa usa el mapa base compartido", () => {
  it("el motor del taller ya no arma MapLibre por su cuenta", () => {
    const motor = leer("src/giros/taller/components/mapaMotor.js")
    expect(motor).toContain('from "../../../lib/mapaBase"')
    expect(motor).not.toContain("setWorkerUrl")
    expect(motor).toContain("easeTo")
  })

  it("el estilo oscuro ya no pide la textura que falta y se ve igual (capa invisible)", () => {
    const estilo = corregirEstilo({
      layers: [
        {
          id: "bosque",
          type: "fill",
          paint: { "fill-color": "#111", "fill-pattern": "wood-pattern" },
        },
        { id: "agua", type: "fill", paint: { "fill-color": "#000" } },
      ],
    })
    expect(estilo.layers[0].paint).toEqual({ "fill-color": "#111", "fill-opacity": 0 })
    expect(estilo.layers[1].paint).toEqual({ "fill-color": "#000" })
  })
})

describe("A1 y A2: el tablero se enciende", () => {
  it("con movimiento reducido queda directo en su estado final", async () => {
    await renderTaller()
    expect($(".t-tablero").dataset.fase).toBe("listo")
  })

  it("solo los testigos que dicen «Detente» se quedan en rojo", async () => {
    await renderTaller()
    const urgentes = $$(".t-testigo[data-urgente]").map((b) => b.textContent)
    expect(urgentes).toEqual(TESTIGOS.filter((t) => t.urgencia === "ya").map((t) => t.nombre))
    expect(urgentes).toEqual(["Aceite", "Frenos", "Temperatura"])
  })

  it("ningún testigo de falla se enciende en verde (ISO 2575)", async () => {
    await renderTaller()
    for (const b of $$(".t-testigo"))
      expect(b.style.getPropertyValue("--foco")).toMatch(/var\(--t-(urgente|espera)\)/)
  })

  it("el parpadeo es a 1 Hz y dos veces, y nada se mueve con movimiento reducido", () => {
    expect(css).toContain("animation: t-parpadeo 1000ms step-end 2;")
    const bloque = css.slice(css.indexOf("/* Encendido del tablero (A1)"))
    expect(bloque.indexOf("@media (prefers-reduced-motion: no-preference)")).toBeLessThan(
      bloque.indexOf("animation: t-foco-apaga"),
    )
  })

  it("solo Vértice tiene agujas", async () => {
    const vista = await renderTaller()
    expect($(".t-agujas")).toBeNull()
    await vista.unmount()
    localStorage.setItem(TEMA_KEY, "vertice")
    await renderTaller()
    expect($(".t-agujas")?.getAttribute("aria-hidden")).toBe("true")
  })
})

describe("A4: disco de freno", () => {
  it("sin movimiento queda la imagen fija, decorativa y con su tamaño", async () => {
    await renderTaller()
    const disco = $(".t-disco")
    expect(disco.getAttribute("src")).toBe("/taller/disco/00.webp")
    expect(disco.getAttribute("alt")).toBe("")
    expect(disco.getAttribute("width")).toBe("389")
    expect(disco.getAttribute("loading")).toBe("lazy")
  })

  it("los 60 cuadros existen", () => {
    const carpeta = path.join(raiz, "public/taller/disco")
    const archivos = fs.readdirSync(carpeta).filter((f) => f.endsWith(".webp"))
    expect(archivos).toHaveLength(60)
    const peso = archivos.reduce((n, f) => n + fs.statSync(path.join(carpeta, f)).size, 0)
    expect(peso).toBeLessThan(450 * 1024)
  })
})
