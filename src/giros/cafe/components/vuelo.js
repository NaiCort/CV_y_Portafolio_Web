// V4.10.15: lo que agregas vuela al pedido (técnica FLIP: First, Last, Invert, Play), como en Patio 12
// (src/giros/restaurante/components/vuelo.js). Ladera no tiene foto en el diálogo: vuela una marca
// cuadrada del color del lote, la misma que señala cada lote en el perfil de altitud. Sale del botón
// «Agregar» (medido antes de cerrar el diálogo) y aterriza en el contador de «Pedido», que late una
// vez (1 → 1.15 → 1, 200 ms). Solo se animan transform y opacity, en el compositor.
export const VUELO_MS = 480
const CEREZA = "#a3162b"

const quieto = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

export function medirCentro(elemento) {
  const caja = elemento?.getBoundingClientRect()
  if (!caja?.width) return null
  return { x: caja.left + caja.width / 2, y: caja.top + caja.height / 2 }
}

// Devuelve una promesa que se cumple al aterrizar, o null si no hay vuelo (sin origen, con
// movimiento reducido o sin Web Animations).
export function volarAlPedido(desde, color = CEREZA) {
  const boton = document.querySelector(".ladera-root .l-cart")
  if (!desde || !boton || quieto()) return null
  const marca = document.createElement("span")
  if (typeof marca.animate !== "function") return null
  // En el teléfono el encabezado se esconde al bajar: vuelve para recibir la marca. Se mide donde
  // está (aún escondido) y se suma lo que bajará.
  const barra = boton.closest(".l-header-bar")
  let bajada = 0
  if (barra?.hasAttribute("data-oculto")) {
    bajada = barra.offsetHeight
    barra.removeAttribute("data-oculto")
  }
  const contador = boton.querySelector(".l-cart-count") || boton
  const destino = medirCentro(contador)
  if (!destino) return null
  marca.className = "l-vuelo"
  marca.setAttribute("aria-hidden", "true")
  marca.style.left = `${desde.x - 8}px`
  marca.style.top = `${desde.y - 8}px`
  marca.style.background = color
  document.body.append(marca)
  const x = destino.x - desde.x
  const y = destino.y + bajada - desde.y
  // Un cuadro a medio camino, más arriba, curva la trayectoria (arco) hacia el contador.
  const vuelo = marca.animate(
    [
      { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 },
      {
        transform: `translate(${x * 0.5}px, ${y * 0.5 - 40}px) rotate(45deg) scale(1.1)`,
        opacity: 1,
        offset: 0.5,
      },
      { transform: `translate(${x}px, ${y}px) rotate(90deg) scale(0.5)`, opacity: 0.4 },
    ],
    { duration: VUELO_MS, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" },
  )
  return vuelo.finished.then(
    () => {
      marca.remove()
      contador.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }],
        { duration: 200, easing: "ease-out" },
      )
    },
    () => marca.remove(),
  )
}
