import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import {
  IMAGEN_ALTO,
  IMAGEN_ANCHO,
  TARJETAS,
  imagenDe,
  reglasDeCompartir,
} from "../src/data/compartir"
import { DEMOS } from "../src/data/demos"
import { cabeceraDeTarjeta } from "../scripts/compartir.mjs"

const raiz = path.resolve(import.meta.dirname, "..")
const SITIO = "https://cv-y-portafolio-web.vercel.app"

// Ancho y alto de un JPEG: el primer marcador SOF (C0 a CF, salvo C4, C8 y CC) los trae.
function medidaJpeg(datos) {
  if (datos[0] !== 0xff || datos[1] !== 0xd8) return null
  let i = 2
  while (i < datos.length) {
    const marcador = datos[i + 1]
    const largo = datos.readUInt16BE(i + 2)
    if (marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador))
      return { alto: datos.readUInt16BE(i + 5), ancho: datos.readUInt16BE(i + 7) }
    i += 2 + largo
  }
  return null
}

const plantilla = fs.readFileSync(path.join(raiz, "index.html"), "utf8")

describe("V4.12.1: tarjetas al compartir", () => {
  it("hay una tarjeta por demo, por cabecera de la Revista, para el CV y para el cotizador", () => {
    const rutas = TARJETAS.map((t) => t.ruta)
    expect(new Set(rutas).size).toBe(rutas.length)
    expect(new Set(TARJETAS.map((t) => t.id)).size).toBe(TARJETAS.length)
    for (const d of DEMOS) {
      expect(rutas).toContain(d.ruta)
      for (const v of d.variantes) if (v.ruta) expect(rutas).toContain(v.ruta)
    }
    expect(rutas).toEqual(expect.arrayContaining(["/", "/cotizador"]))
  })

  it("cada imagen existe y es un JPEG de 1200 × 630", () => {
    for (const t of TARJETAS) {
      const archivo = path.join(raiz, "public", imagenDe(t))
      expect(fs.existsSync(archivo), archivo).toBe(true)
      const datos = fs.readFileSync(archivo)
      expect(medidaJpeg(datos), t.id).toEqual({ ancho: IMAGEN_ANCHO, alto: IMAGEN_ALTO })
      expect(datos.length, `${t.id} pesa menos de 200 KB`).toBeLessThan(200 * 1024)
    }
  })

  it("los textos caben en una vista previa y dicen que es una demo", () => {
    for (const t of TARJETAS) {
      expect(t.titulo.length, t.id).toBeLessThanOrEqual(90)
      expect(t.descripcion.length, t.id).toBeLessThanOrEqual(200)
      expect(t.alt.length, t.id).toBeGreaterThan(10)
      if (!["cv", "cotizador"].includes(t.id)) {
        expect(t.titulo).toContain("Demo de Ian Aldana Martínez")
        expect(t.descripcion).toMatch(/ficticio|ficticia|ficticias/)
      }
    }
  })

  it("vercel.json sirve cada tarjeta antes de la regla general, y las cabeceras de la Revista antes que su entrada", () => {
    const vercel = JSON.parse(fs.readFileSync(path.join(raiz, "vercel.json"), "utf8"))
    expect(vercel.rewrites).toEqual([
      ...reglasDeCompartir(),
      { source: "/(.+)", destination: "/app.html" },
    ])
    const orden = vercel.rewrites.map((r) => r.source)
    expect(orden.indexOf("/revista/rubor/(.*)")).toBeLessThan(orden.indexOf("/revista/(.*)"))
    expect(orden).not.toContain("/")
    // El psicólogo es una sola página: sus rutas internas no existen y no llevan su tarjeta.
    expect(orden).not.toContain("/psicologo/(.*)")
  })

  it("la cabecera cambia título, descripción y tarjeta, y añade la imagen", () => {
    const cafe = TARJETAS.find((t) => t.id === "cafe")
    const html = cabeceraDeTarjeta(plantilla, cafe, SITIO)
    expect(html).toContain(`<title>${cafe.titulo}</title>`)
    expect(html).not.toContain("CV y portafolio")
    for (const clave of [
      'name="description"',
      'property="og:description"',
      'name="twitter:description"',
    ])
      expect(html).toContain(`<meta ${clave} content="${cafe.descripcion}" />`)
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />')
    expect(html).toContain(`<meta property="og:image" content="${SITIO}/compartir/cafe.jpg" />`)
    expect(html).toContain('<meta property="og:image:width" content="1200" />')
    expect(html).not.toContain("canonical")
    expect(html.match(/og:title/g)).toHaveLength(1)
  })

  it("escapa comillas y falla si a la plantilla le falta una etiqueta", () => {
    const html = cabeceraDeTarjeta(
      plantilla,
      { ...TARJETAS[2], titulo: 'Un "sitio" <bueno>' },
      SITIO,
    )
    expect(html).toContain("<title>Un &quot;sitio&quot; &lt;bueno&gt;</title>")
    expect(html).toContain('content="Un &quot;sitio&quot; &lt;bueno&gt;"')
    expect(() =>
      cabeceraDeTarjeta(
        plantilla.replace(/<meta\s+property="og:title"[^>]*>/, ""),
        TARJETAS[2],
        SITIO,
      ),
    ).toThrow(/og:title/)
  })
})
