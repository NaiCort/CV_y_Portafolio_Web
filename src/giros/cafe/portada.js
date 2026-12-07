// Fotos principales de Ladera y su precarga (V4.10.9). En el teléfono, la foto de Inicio tardaba
// 3.9 s y la de Visítanos 2.7 s: se pedían hasta que llegaba el código del café
// (docs/RENDIMIENTO.md). main.jsx pide la precarga al entrar directo a esas dos páginas, y `Foto`
// arma el mismo srcset desde aquí, para que el navegador no la baje dos veces. Este módulo va en el
// paquete común: debe quedarse chico.
// `intermedios`: anchos extra entre la versión de 640 y la completa. La foto de Inicio tiene una de
// 1200 px: un teléfono de 390 px con pantalla 3x necesita unos 1170 y antes bajaba la de 1280
// (187 KB en lugar de 124).
export const srcsetFoto = ({ src, w, h, intermedios = [] }) => {
  const chica = Math.round(w * Math.min(1, 640 / Math.max(w, h)))
  return [
    `${src.replace(".webp", "-640.webp")} ${chica}w`,
    ...intermedios.map((ancho) => `${src.replace(".webp", `-${ancho}.webp`)} ${ancho}w`),
    `${src} ${w}w`,
  ].join(", ")
}

export const PORTADAS = {
  "/cafe": {
    src: "/cafe/fotos/interior.webp",
    w: 1280,
    h: 853,
    intermedios: [1200],
    sizes: "(min-width: 960px) 55vw, 100vw",
  },
  "/cafe/visitanos": { src: "/cafe/fotos/ventana.webp", w: 1042, h: 1280, sizes: "100vw" },
}

// Sin `href`: un navegador que no entienda `imagesrcset` no baja nada en lugar de bajar la versión
// equivocada.
// Al entrar directo, la copia de la página para Vercel ya trae la precarga en su cabecera
// (src/data/compartir.js, `precargas`); entonces no se agrega otra.
export function precargarLadera(ruta, documento = document) {
  const foto = PORTADAS[ruta]
  if (!foto) return
  const srcset = srcsetFoto(foto)
  for (const l of documento.querySelectorAll('link[rel="preload"][as="image"]'))
    if (l.getAttribute("imagesrcset") === srcset) return
  const enlace = documento.createElement("link")
  enlace.setAttribute("rel", "preload")
  enlace.setAttribute("as", "image")
  enlace.setAttribute("imagesrcset", srcset)
  enlace.setAttribute("imagesizes", foto.sizes)
  enlace.setAttribute("fetchpriority", "high")
  documento.head.append(enlace)
}
