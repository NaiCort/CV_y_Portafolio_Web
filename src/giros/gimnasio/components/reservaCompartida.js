import { flushSync } from "react-dom"

// De la clase a la reserva con elemento compartido (shared element transition, V4.10.16). Mismo
// método que Ladera (cafe/components/fichaCompartida.js) y Patio 12 (fotoCompartida.js): el navegador
// toma una foto de antes, React pinta el después dentro de `flushSync` y el navegador anima entre las
// dos con la API de View Transitions. El nombre `b-reserva` lo lleva un solo elemento a la vez: la fila
// o la tarjeta de la clase antes de abrir, y la ventana de reserva después (gimnasio.css). Sin la API,
// con movimiento reducido o si el origen no se ve, la ventana abre y cierra sin animación.
const NOMBRE = "b-reserva"

const puede = () =>
  typeof document.startViewTransition === "function" &&
  !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

export const visible = (elemento) => {
  const caja = elemento?.getBoundingClientRect()
  return Boolean(caja?.width) && caja.bottom > 0 && caja.top < window.innerHeight
}

// La fila del horario de una sesión: `data-sesion` lleva su id y su fecha.
export const filaDe = (sesion) =>
  document.querySelector(`[data-sesion="${sesion.id}@${sesion.fecha.toISOString()}"]`)

export function abrirDesde(origen, abrir) {
  if (!puede() || !visible(origen)) return abrir()
  origen.style.viewTransitionName = NOMBRE
  const transicion = document.startViewTransition(() => {
    origen.style.viewTransitionName = ""
    flushSync(abrir)
  })
  transicion.finished.finally(() => {
    origen.style.viewTransitionName = ""
  })
}

export function cerrarHacia(origen, cerrar) {
  if (!origen?.isConnected || !puede() || !visible(origen)) return cerrar()
  const transicion = document.startViewTransition(() => {
    flushSync(cerrar)
    origen.style.viewTransitionName = NOMBRE
  })
  transicion.finished.finally(() => {
    origen.style.viewTransitionName = ""
  })
}

// De la tarjeta de Inicio a la reserva en Clases (entre rutas). React Router pinta Clases, que abre
// la ventana de esa sesión al montarse; un MutationObserver avisa cuando la ventana existe (límite de
// 1.5 s). Si no llega, la página cambia sin viaje.
function esperarA(selector, limite = 1500) {
  const ya = document.querySelector(selector)
  if (ya) return Promise.resolve(ya)
  return new Promise((resolver) => {
    const observador = new MutationObserver(() => {
      const nodo = document.querySelector(selector)
      if (!nodo) return
      observador.disconnect()
      clearTimeout(reloj)
      resolver(nodo)
    })
    const reloj = setTimeout(() => {
      observador.disconnect()
      resolver(null)
    }, limite)
    observador.observe(document.body, { childList: true, subtree: true })
  })
}

// Viaje entre rutas con un elemento compartido: `origen` lleva `nombre` en la foto de antes y el
// elemento de `destino` (que lo lleva en gimnasio.css) en la de después. Desde V4.10.17 lo usan la
// tarjeta de clase hacia la reserva y el nombre de la sucursal hacia su página.
export function viajarCon(origen, nombre, navegar, destino) {
  if (!puede() || !visible(origen)) return navegar()
  origen.style.viewTransitionName = nombre
  const transicion = document.startViewTransition(async () => {
    origen.style.viewTransitionName = ""
    flushSync(navegar)
    await esperarA(destino)
  })
  transicion.finished.finally(() => {
    origen.style.viewTransitionName = ""
  })
}

export const viajarALaReserva = (tarjeta, navegar) =>
  viajarCon(tarjeta, NOMBRE, navegar, ".b-modal-reserva[open]")
