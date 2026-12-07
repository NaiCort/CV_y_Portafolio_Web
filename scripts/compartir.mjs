// Cabecera para compartir (V4.12.1, DEC-038): cambia en el HTML de la aplicación el título, la
// descripción y la tarjeta de redes por los de una entrada de src/data/compartir.js, y añade su
// imagen. La usa scripts/prerender.mjs para la portada, para dist/app.html y para cada
// dist/compartir/<id>.html. No lleva URL canónica ni og:url: el mismo HTML se sirve también en las
// rutas internas de cada demo, y las redes toman la dirección que se compartió.
import { IMAGEN_ALTO, IMAGEN_ANCHO, imagenDe } from "../src/data/compartir.js"
import { srcsetFoto } from "../src/giros/cafe/portada.js"

const escapar = (texto) =>
  texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export function cabeceraDeTarjeta(html, tarjeta, sitio) {
  const poner = (atributo, clave, valor) => {
    const etiqueta = new RegExp(`<meta\\s+${atributo}="${clave}"\\s+content="[^"]*"\\s*/>`)
    if (!etiqueta.test(html)) throw new Error(`La plantilla no tiene la etiqueta ${clave}`)
    html = html.replace(etiqueta, `<meta ${atributo}="${clave}" content="${escapar(valor)}" />`)
  }
  if (!/<title>[^<]*<\/title>/.test(html)) throw new Error("La plantilla no tiene <title>")
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapar(tarjeta.titulo)}</title>`)
  poner("name", "description", tarjeta.descripcion)
  poner("property", "og:title", tarjeta.titulo)
  poner("property", "og:description", tarjeta.descripcion)
  poner("name", "twitter:card", "summary_large_image")
  poner("name", "twitter:title", tarjeta.titulo)
  poner("name", "twitter:description", tarjeta.descripcion)
  const imagen = [
    ["og:site_name", "Ian Habid Aldana Martínez"],
    ["og:locale", "es_MX"],
    ["og:image", `${sitio}${imagenDe(tarjeta)}`],
    ["og:image:type", "image/jpeg"],
    ["og:image:width", String(IMAGEN_ANCHO)],
    ["og:image:height", String(IMAGEN_ALTO)],
    ["og:image:alt", tarjeta.alt],
  ].map(([clave, valor]) => `<meta property="${clave}" content="${escapar(valor)}" />`)
  return html.replace("</head>", `  ${imagen.join("\n    ")}\n  </head>`)
}

// Precarga de la foto principal (V4.10.9), antes del código para que nada la retrase. Va después de
// la etiqueta viewport: antes de leerla, el navegador supone una pantalla de 980 px y elige la
// versión más grande. Es el mismo srcset que pide la página, así que no la baja dos veces.
export function conPrecarga(html, foto) {
  const viewport = /<meta name="viewport" content="[^"]*" \/>/
  if (!viewport.test(html)) throw new Error("La plantilla no tiene <meta name=viewport>")
  const enlace = `<link rel="preload" as="image" imagesrcset="${escapar(srcsetFoto(foto))}" imagesizes="${escapar(foto.sizes)}" fetchpriority="high" />`
  return html.replace(viewport, (m) => `${m}\n    ${enlace}`)
}
