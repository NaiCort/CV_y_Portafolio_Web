import { flushSync } from "react-dom"

// V4.10.14: transición de elemento compartido (shared element transition) con la API de View
// Transitions del navegador. Al abrir un plato, su foto crece desde la tarjeta hasta el diálogo; al
// cerrarlo, regresa a su tarjeta. Es la recomendación 3 de la investigación 12 («el plato de la Carta
// a su ficha»), sin bibliotecas.
//
// Cómo funciona: el navegador toma una foto del estado de antes, React pinta el de después dentro de
// `flushSync`, y el navegador anima entre las dos. El nombre `r-plato` lo lleva un solo elemento en
// cada estado: la tarjeta antes de abrir y el marco del diálogo después (restaurante.css). Donde no
// hay API, con movimiento reducido o si la tarjeta no se ve, el diálogo cambia sin animación.
const NOMBRE = "r-plato"
let origen = null

const puede = () =>
  typeof document.startViewTransition === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches

const visible = (elemento) => {
  const caja = elemento.getBoundingClientRect()
  return caja.width > 0 && caja.bottom > 0 && caja.top < window.innerHeight
}

export function abrirConFoto(foto, abrir) {
  origen = null
  if (!foto || !puede() || !visible(foto)) return abrir()
  origen = foto
  foto.style.viewTransitionName = NOMBRE
  const transicion = document.startViewTransition(() => {
    foto.style.viewTransitionName = ""
    flushSync(abrir)
  })
  transicion.finished.finally(() => {
    foto.style.viewTransitionName = ""
  })
}

// Cierra el diálogo del plato `id`. La foto regresa solo a la tarjeta desde la que se abrió ese mismo
// plato, si sigue en pantalla.
export function cerrarConFoto(id, cerrar) {
  const foto = origen
  origen = null
  const marco = document.querySelector(".restaurant-modal .r-gallery-frame")
  if (
    !foto?.isConnected ||
    foto.closest("[data-product]")?.dataset.product !== id ||
    !marco ||
    !puede() ||
    !visible(foto)
  )
    return cerrar()
  const transicion = document.startViewTransition(() => {
    flushSync(cerrar)
    foto.style.viewTransitionName = NOMBRE
  })
  transicion.finished.finally(() => {
    foto.style.viewTransitionName = ""
  })
}

// Al añadir al pedido, el diálogo se cierra con el vuelo al carrito (vuelo.js), no con esta
// transición.
export function olvidarFoto() {
  origen = null
}
