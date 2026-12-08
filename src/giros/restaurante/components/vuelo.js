// V4.10.13: el plato vuela al pedido (técnica FLIP: First, Last, Invert, Play).
// Se mide la foto del diálogo (First) antes de cerrarlo y el botón «Pedido» (Last) después: con el
// diálogo abierto, el cuerpo de la página no se desplaza y la barra fija pierde su lugar. Una copia
// fija de la foto parte del primer rectángulo y se lleva al segundo solo con transform y opacity,
// que el navegador anima en el compositor.
export const VUELO_MS = 520

// Si la foto quedó fuera de la vista (en el teléfono, al bajar hasta «Añadir»), el plato sale del
// botón pulsado como una miniatura 4:3.
export function medirFoto(foto, respaldo) {
  if (!foto) return null
  const src = foto.currentSrc || foto.src
  let rect = foto.getBoundingClientRect()
  const visible = rect.width && rect.bottom > 40 && rect.top < window.innerHeight - 40
  if (!visible) {
    const boton = respaldo?.getBoundingClientRect()
    if (!boton?.width) return null
    rect = {
      left: boton.left + boton.width / 2 - 48,
      top: boton.top + boton.height / 2 - 36,
      width: 96,
      height: 72,
    }
  }
  return { src, left: rect.left, top: rect.top, width: rect.width, height: rect.height }
}

// Devuelve una promesa que se cumple al aterrizar, o null si no hay vuelo (sin origen, botón oculto
// o navegador sin Web Animations).
export function volarAlPedido(desde, destino) {
  if (!desde || !destino) return null
  const hasta = destino.getBoundingClientRect()
  if (!desde.width || !desde.height || !hasta.width || !hasta.height) return null
  const copia = document.createElement("img")
  if (typeof copia.animate !== "function") return null
  copia.src = desde.src
  copia.alt = ""
  copia.setAttribute("aria-hidden", "true")
  copia.className = "r-vuelo"
  Object.assign(copia.style, {
    left: `${desde.left}px`,
    top: `${desde.top}px`,
    width: `${desde.width}px`,
    height: `${desde.height}px`,
  })
  document.body.append(copia)
  // Aterriza como una miniatura de 28 px de alto centrada en el botón.
  const escala = 28 / Math.min(desde.width, desde.height),
    x = hasta.left + hasta.width / 2 - (desde.left + (desde.width * escala) / 2),
    y = hasta.top + hasta.height / 2 - (desde.top + (desde.height * escala) / 2)
  // Un cuadro a medio camino, un poco más arriba, curva la trayectoria hacia el botón.
  const animacion = copia.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      {
        transform: `translate(${x * 0.55}px, ${y * 0.55 - 24}px) scale(${0.5 + escala / 2})`,
        opacity: 1,
        offset: 0.55,
      },
      { transform: `translate(${x}px, ${y}px) scale(${escala})`, opacity: 0.5 },
    ],
    { duration: VUELO_MS, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" },
  )
  return animacion.finished.then(
    () => copia.remove(),
    () => copia.remove(),
  )
}
