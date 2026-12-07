// Tarjetas al compartir (V4.12.1, DEC-038). WhatsApp, LinkedIn, Facebook y X no ejecutan
// JavaScript: leen la cabecera del HTML que reciben. Antes, todas las rutas que no eran la portada
// recibían dist/app.html, con el título del CV y sin imagen, así que un enlace a una demo se veía
// como el del CV. scripts/prerender.mjs escribe con esta lista una copia de app.html por entrada
// (dist/compartir/<id>.html) con su título, descripción e imagen, y vercel.json la sirve en su
// ruta y en las rutas internas de la demo. Al cargar, cada demo pone su propio título
// (usePageMetadata), así que estos textos solo cambian lo que ven las redes.
//
// Imágenes: public/compartir/<id>.jpg, de 1200 × 630 (la medida de og:image que recomiendan
// Facebook y LinkedIn), en JPEG porque WhatsApp no siempre muestra WebP en las vistas previas. Se
// capturan de cada demo con «npm run compartir:imagenes» (scripts/compartir-imagenes.mjs).
//
// `subrutas`: si la tarjeta también se sirve en las rutas internas (/cafe/carta…). El orden
// importa: las cabeceras de la Revista van antes que su entrada, como en vercel.json.
// `precargas` (V4.10.9): rutas exactas que reciben su propia copia, con la precarga de su foto
// principal en la cabecera (scripts/compartir.mjs), antes de la regla de las rutas internas.
import { PORTADAS } from "../giros/cafe/portada.js"

const FIRMA = "Demo de Ian Aldana Martínez"
const PORTAFOLIO = "Portafolio de Ian Aldana Martínez."

export const IMAGEN_ANCHO = 1200
export const IMAGEN_ALTO = 630

export const TARJETAS = [
  {
    id: "cv",
    ruta: "/",
    subrutas: false,
    titulo: "Ian Habid Aldana Martínez · CV y portafolio",
    descripcion:
      "Ingeniero en Sistemas Computacionales en Xalapa: SQL, PostgreSQL y backend. CV, proyectos y ocho demos interactivas por giro de negocio.",
    alt: "Portada del CV y portafolio de Ian Habid Aldana Martínez",
  },
  {
    id: "cotizador",
    ruta: "/cotizador",
    subrutas: false,
    titulo: "Cotizar un sitio · Ian Habid Aldana Martínez",
    descripcion:
      "Elige el tipo de sitio, añade o quita funciones y ve el precio y el plazo al momento.",
    alt: "Cotizador de sitios web con el precio y el plazo",
  },
  {
    id: "psicologo",
    ruta: "/psicologo",
    subrutas: false,
    titulo: `Valeria Romero, psicóloga en Xalapa · ${FIRMA}`,
    descripcion: `Landing de una psicóloga ficticia en Xalapa, en tres estilos: agenda simulada, honorarios claros, ayuda en crisis y «Respira conmigo». ${PORTAFOLIO}`,
    alt: "Portada de la demo de Valeria Romero, psicóloga",
  },
  {
    id: "restaurante",
    ruta: "/restaurante",
    subrutas: true,
    titulo: `Patio 12, cocina de barrio · ${FIRMA}`,
    descripcion: `Restaurante ficticio con carta, locales, reservas y pedidos de ejemplo. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Patio 12, cocina de barrio",
  },
  {
    id: "cafe",
    ruta: "/cafe",
    subrutas: true,
    titulo: `Ladera, café de altura · ${FIRMA}`,
    descripcion: `Café de especialidad ficticio en Xalapa: lotes de altura con productor, proceso y precio publicados. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Ladera, café de altura",
    // V4.10.9: Inicio y Visítanos llegan con la precarga de su foto principal en el HTML.
    precargas: { "/cafe": PORTADAS["/cafe"], "/cafe/visitanos": PORTADAS["/cafe/visitanos"] },
  },
  {
    id: "gimnasio",
    ruta: "/gimnasio",
    subrutas: true,
    titulo: `Brío, club de entrenamiento · ${FIRMA}`,
    descripcion: `Gimnasio ficticio con cinco sucursales: aforo en vivo, clases, tres niveles de membresía y área de socio simulada. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Brío, club de entrenamiento",
  },
  {
    id: "taller",
    ruta: "/taller",
    subrutas: true,
    titulo: `Mecánica Rosales y Vértice, talleres en Xalapa · ${FIRMA}`,
    descripcion: `Taller mecánico ficticio con dos temas: un taller familiar de colonia y un servicio multimarca. Testigos del tablero, presupuesto por partida y precios a la vista. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Mecánica Rosales",
  },
  {
    id: "despacho",
    ruta: "/despacho",
    subrutas: true,
    titulo: `Cotejo, despacho contable en Xalapa · ${FIRMA}`,
    descripcion: `Despacho contable ficticio: expediente con semáforo de cumplimiento, precios aproximados por régimen y cotización. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Cotejo, despacho contable",
  },
  {
    id: "rubor",
    ruta: "/revista/rubor",
    subrutas: true,
    titulo: `Rubor, revista de moda · ${FIRMA}`,
    descripcion: `Rubor, revista ficticia de moda y celebridades: el número del mes completo para hojear, archivo de números y marcadores. ${PORTAFOLIO}`,
    alt: "Portada de Rubor, revista de moda",
  },
  {
    id: "prisma",
    ruta: "/revista/prisma",
    subrutas: true,
    titulo: `Prisma, ciencia y tecnología · ${FIRMA}`,
    descripcion: `Prisma, revista ficticia de ciencia y tecnología en acceso abierto: investigaciones de varios autores para leer en el sitio o en PDF. ${PORTAFOLIO}`,
    alt: "Portada de Prisma, revista de ciencia y tecnología",
  },
  {
    id: "umbral",
    ruta: "/revista/umbral",
    subrutas: true,
    titulo: `Umbral, fotografía, diseño y cultura visual · ${FIRMA}`,
    descripcion: `Umbral, revista ficticia de carteles: dosieres de fotografía y diseño que se desarman capa por capa. ${PORTAFOLIO}`,
    alt: "Portada de Umbral, revista de fotografía y diseño",
  },
  {
    id: "revista",
    ruta: "/revista",
    subrutas: true,
    titulo: `Revista digital: Rubor, Prisma y Umbral · ${FIRMA}`,
    descripcion: `Tres revistas digitales ficticias: Rubor, de moda; Prisma, de ciencia en acceso abierto, y Umbral, de fotografía y diseño. ${PORTAFOLIO}`,
    alt: "Las tres portadas de la revista digital: Rubor, Prisma y Umbral",
  },
  {
    id: "inmobiliaria",
    ruta: "/inmobiliaria",
    subrutas: true,
    titulo: `Celosía, torre residencial en Xalapa · ${FIRMA}`,
    descripcion: `Showroom inmobiliario ficticio: torre que gira al arrastrar, pisos con disponibilidad simulada, recorrido 360° y plan de pagos de preventa. ${PORTAFOLIO}`,
    alt: "Portada de la demo de Celosía, torre residencial",
  },
]

export const imagenDe = (tarjeta) => `/compartir/${tarjeta.id}.jpg`

// Reglas de vercel.json que sirven cada tarjeta: la ruta exacta y, si tiene, sus rutas internas.
// La portada no lleva regla: Vercel sirve dist/index.html, que ya trae su cabecera.
// Archivo de la copia con precarga de una ruta exacta: /cafe → cafe-inicio, /cafe/visitanos →
// cafe-visitanos.
export const archivoConPrecarga = (t, ruta) =>
  ruta === t.ruta
    ? `${t.id}-inicio`
    : `${t.id}-${ruta.slice(t.ruta.length + 1).replace(/\//g, "-")}`

export function reglasDeCompartir() {
  return TARJETAS.filter((t) => t.ruta !== "/").flatMap((t) => {
    const precargas = Object.keys(t.precargas ?? {})
    return [
      ...(precargas.includes(t.ruta)
        ? []
        : [{ source: t.ruta, destination: `/compartir/${t.id}.html` }]),
      ...precargas.map((ruta) => ({
        source: ruta,
        destination: `/compartir/${archivoConPrecarga(t, ruta)}.html`,
      })),
      ...(t.subrutas ? [{ source: `${t.ruta}/(.*)`, destination: `/compartir/${t.id}.html` }] : []),
    ]
  })
}
