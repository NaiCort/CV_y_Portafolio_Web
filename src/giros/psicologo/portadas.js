// Foto principal de la portada de cada tema (V4.10.5). La usan los temas (`Foto`) y la precarga
// que main.jsx pide al entrar directo a /psicologo, antes de que llegue el código de la demo. Las
// dos leen de aquí para pedir el mismo archivo: si no coincidieran, el navegador la bajaría dos veces.
//
// `precargar` solo en Neblina, donde la foto (95 KB) era lo que más tardaba. En Sala y Cuaderno el
// retrato pesa 43 KB: pedirlo antes le quitaba ancho de banda al código y la portada se dibujaba
// más tarde (mediciones en docs/RENDIMIENTO.md).
//
// `fuentes` solo en Cuaderno (V4.10.11): sus dos fuentes pesaban 100 KB (56 KB desde V4.10.12,
// recortadas con fonttools) y llegaban cuando la portada ya estaba dibujada; al cambiar de letra el texto saltaba (CLS 0.033) y la polaroid contaba como
// elemento principal hasta ese momento. Pedidas al entrar, llegan antes del primer dibujo: sin salto
// y unos 0.15 s antes. En Sala (38 KB) no hace falta.
import { readTheme } from "../../utils/themeStorage"

export const PORTADAS = {
  sala: { nombre: "retrato", anchos: [500, 900], sizes: "(min-width: 900px) 440px, 90vw" },
  neblina: {
    nombre: "bosque-niebla",
    anchos: [1000, 1200, 2000],
    sizes: "100vw",
    precargar: true,
  },
  cuaderno: {
    nombre: "retrato",
    anchos: [500, 900],
    sizes: "(min-width: 900px) 300px, 240px",
    fuentes: ["literata-latin", "caveat-latin-400"],
  },
}

// anchos: de menor a mayor; el primero es también el `src` de respaldo.
export const archivoFoto = (nombre, ancho) => `/psicologo/fotos/${nombre}-${ancho}.webp`
export const archivoFuente = (nombre) => `/psicologo/fuentes/${nombre}.woff2`
export const srcsetFoto = (nombre, anchos) =>
  anchos.map((ancho) => `${archivoFoto(nombre, ancho)} ${ancho}w`).join(", ")

// Sin `href`: un navegador que no entienda `imagesrcset` no baja nada en lugar de bajar la
// versión equivocada.
export function precargarPortada(documento = document) {
  const { nombre, anchos, sizes, precargar, fuentes = [] } = PORTADAS[readTheme()]
  // Las fuentes se piden siempre en modo CORS (`crossorigin`), también las del mismo sitio: sin él,
  // la precarga no coincide con la petición de @font-face y se bajarían dos veces.
  for (const fuente of fuentes) {
    const enlace = documento.createElement("link")
    enlace.setAttribute("rel", "preload")
    enlace.setAttribute("as", "font")
    enlace.setAttribute("type", "font/woff2")
    enlace.setAttribute("crossorigin", "")
    enlace.setAttribute("href", archivoFuente(fuente))
    documento.head.append(enlace)
  }
  if (!precargar) return
  const enlace = documento.createElement("link")
  enlace.setAttribute("rel", "preload")
  enlace.setAttribute("as", "image")
  enlace.setAttribute("imagesrcset", srcsetFoto(nombre, anchos))
  enlace.setAttribute("imagesizes", sizes)
  enlace.setAttribute("fetchpriority", "high")
  documento.head.append(enlace)
}
