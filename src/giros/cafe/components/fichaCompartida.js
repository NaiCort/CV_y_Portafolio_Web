import { flushSync } from "react-dom"

// V4.10.15: transiciones de elemento compartido (shared element transition) con la API de View
// Transitions. La etiqueta de la foto de Inicio crece hasta la ficha corta «Lo de hoy en la barra» y,
// al cerrarla, regresa a su lugar. Mismo método que Patio 12 (restaurante/components/fotoCompartida.js):
// el navegador toma una foto de antes, React pinta el después dentro de `flushSync` y el navegador
// anima entre las dos. El nombre `l-hoy` lo lleva un solo elemento a la vez: la etiqueta antes de abrir
// y la ficha del diálogo después (cafe.css). Sin la API, con movimiento reducido o si la etiqueta no
// se ve, el diálogo abre y cierra sin animación.
const NOMBRE = "l-hoy"

const puede = () =>
  typeof document.startViewTransition === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches

const visible = (elemento) => {
  const caja = elemento?.getBoundingClientRect()
  return Boolean(caja?.width) && caja.bottom > 0 && caja.top < window.innerHeight
}

export function abrirDesde(etiqueta, abrir) {
  if (!puede() || !visible(etiqueta)) return abrir()
  etiqueta.style.viewTransitionName = NOMBRE
  const transicion = document.startViewTransition(() => {
    etiqueta.style.viewTransitionName = ""
    flushSync(abrir)
  })
  transicion.finished.finally(() => {
    etiqueta.style.viewTransitionName = ""
  })
}

export function cerrarHacia(etiqueta, cerrar) {
  if (!etiqueta?.isConnected || !puede() || !visible(etiqueta)) return cerrar()
  const transicion = document.startViewTransition(() => {
    flushSync(cerrar)
    etiqueta.style.viewTransitionName = NOMBRE
  })
  transicion.finished.finally(() => {
    etiqueta.style.viewTransitionName = ""
  })
}

// El relieve de «Esta semana en la barra» viaja a la ficha del mismo lote en Origen (elemento
// compartido entre rutas). El navegador congela la imagen de antes mientras React Router pinta Origen
// y CafeApp salta al ancla (al venir de otra página, sin desplazamiento suave). Un MutationObserver
// avisa cuando la ficha existe (límite de 1.5 s) y, ya en pantalla, recibe el nombre; si no llega a
// verse, la página cambia sin viaje. Se usa la API del navegador y no <ViewTransition> de React para
// esperar ese salto de forma explícita.
const RELIEVE = "l-relieve"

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

export function viajarConRelieve(relieve, navegar, selectorDestino) {
  if (!puede() || !visible(relieve)) return navegar()
  let destino = null
  relieve.style.viewTransitionName = RELIEVE
  const transicion = document.startViewTransition(async () => {
    relieve.style.viewTransitionName = ""
    navegar()
    destino = await esperarA(selectorDestino)
    // La ficha aparece un momento antes de que la página salte al ancla: se espera ese salto (hasta
    // 300 ms) para que el relieve aterrice donde de verdad queda.
    for (let espera = 0; destino && !visible(destino) && espera < 300; espera += 20)
      await new Promise((listo) => setTimeout(listo, 20))
    if (destino && visible(destino)) destino.style.viewTransitionName = RELIEVE
  })
  transicion.finished.finally(() => {
    if (destino) destino.style.viewTransitionName = ""
  })
}
