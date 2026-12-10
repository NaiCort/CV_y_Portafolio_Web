// Foto principal del Taller y su precarga (V4.10.18). La foto es el elemento principal de la portada
// en los dos talleres y se pedía hasta que llegaba el código de la demo. main.jsx la pide al entrar
// directo a /taller, con el taller guardado en el navegador, e Inicio arma el mismo srcset desde
// aquí para que no se baje dos veces. Va en el paquete común: debe quedarse chico.
export const fotoPortada = (id) => `/taller/fotos/${id}-1280.webp`
export const srcsetPortada = (id) =>
  `/taller/fotos/${id}-640.webp 640w, /taller/fotos/${id}-1280.webp 1280w`
export const SIZES_PORTADA = "(max-width: 900px) 100vw, 50vw"

// Sin `href`: un navegador que no entienda `imagesrcset` no baja nada.
export function precargarTaller(documento = document) {
  let id = "rosales"
  try {
    if (window.localStorage.getItem("taller-tema-v1") === "vertice") id = "vertice"
  } catch {
    /* Sin almacenamiento: Rosales, el predeterminado. */
  }
  const enlace = documento.createElement("link")
  enlace.setAttribute("rel", "preload")
  enlace.setAttribute("as", "image")
  enlace.setAttribute("imagesrcset", srcsetPortada(id))
  enlace.setAttribute("imagesizes", SIZES_PORTADA)
  enlace.setAttribute("fetchpriority", "high")
  documento.head.append(enlace)
}
