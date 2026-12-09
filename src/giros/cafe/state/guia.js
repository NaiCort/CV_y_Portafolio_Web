// Cálculos del temporizador de preparación: funciones puras.

export function scaled(guia, tazas) {
  const factor = tazas / guia.tazas.base
  return {
    cafe: Math.round(guia.cafe * factor),
    agua: Math.round(guia.agua * factor),
    pasos: guia.pasos.map((paso) => {
      const agua = Math.round(paso.agua * factor)
      return { ...paso, agua, texto: paso.texto.replace("{agua}", agua) }
    }),
  }
}

export function stepIndex(pasos, seconds) {
  let index = 0
  pasos.forEach((paso, i) => {
    if (seconds >= paso.at) index = i
  })
  return index
}

export const clock = (seconds) => {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export const ratio = (cafe, agua) => `1:${(agua / cafe).toFixed(1).replace(/\.0$/, "")}`

// V4.10.15: lo que muestra el corte del método segundo a segundo. Modelo sencillo y a la vista,
// no una simulación de laboratorio: el agua de cada paso se vierte a 8 g/s; en los goteros el
// lecho retiene unos 2 g de agua por gramo de café y del resto cae cada segundo la fracción
// `drenado`; en la prensa la capa se rompe y el émbolo baja en sus pasos; en la moka el agua
// pasa de la base al depósito desde que empieza a salir. Fracciones de 0 a 1 sobre el agua total.
const VERTIDO_G_S = 8
const RETENCION = 2

function vertidoHasta(pasos, t) {
  let total = 0
  let previo = 0
  pasos.forEach((paso, i) => {
    if (t < paso.at) return
    const delta = paso.agua - previo
    const hueco = i + 1 < pasos.length ? pasos[i + 1].at - paso.at : Infinity
    const dura = Math.min(delta / VERTIDO_G_S, hueco)
    total = previo + (dura > 0 ? delta * Math.min(1, (t - paso.at) / dura) : 0)
    previo = paso.agua
  })
  return total
}

export function curvaPreparacion(guia, receta) {
  const { corte } = guia
  const cuadros = []
  let arriba = 0
  let abajo = 0
  let antes = 0
  for (let t = 0; t <= guia.fin; t += 1) {
    const vertido = vertidoHasta(receta.pasos, t)
    const vertiendo = t < guia.fin && vertidoHasta(receta.pasos, t + 1) > vertido
    if (corte.tipo === "gotero") {
      arriba += vertido - antes
      const libre = Math.max(0, arriba - RETENCION * receta.cafe)
      const cae = libre * corte.drenado
      arriba -= cae
      abajo += cae
      cuadros.push({
        arriba: Math.max(0, arriba - RETENCION * receta.cafe) / receta.agua,
        abajo: abajo / receta.agua,
        mojado: Math.min(1, arriba / (RETENCION * receta.cafe)),
        vertiendo,
        escurre: cae > 0.4,
      })
    } else if (corte.tipo === "prensa") {
      cuadros.push({
        arriba: vertido / receta.agua,
        oscuro: Math.min(1, t / corte.capa),
        capa: vertido > 0 && t < corte.capa,
        embolo: t < corte.presion ? 0 : (t - corte.presion) / (guia.fin - corte.presion),
        vertiendo,
      })
    } else {
      const sube = t < corte.sube ? 0 : (t - corte.sube) / (guia.fin - corte.sube)
      cuadros.push({
        abajo: 1 - 0.85 * sube,
        arriba: 0.85 * sube,
        sale: t >= corte.sube && t < guia.fin,
        fuego: t < corte.fuego[0] ? 1 : t < corte.fuego[1] ? 0.5 : 0,
      })
    }
    antes = vertido
  }
  return cuadros
}

// Interpola entre dos segundos para que el temporizador (que avanza cada 250 ms) no salte.
export function estadoCorte(cuadros, segundos) {
  const i = Math.max(0, Math.min(cuadros.length - 1, Math.floor(segundos)))
  const a = cuadros[i]
  const b = cuadros[Math.min(cuadros.length - 1, i + 1)]
  const f = Math.max(0, Math.min(1, segundos - i))
  const mezcla = {}
  for (const clave of Object.keys(a)) {
    mezcla[clave] = typeof a[clave] === "number" ? a[clave] + (b[clave] - a[clave]) * f : a[clave]
  }
  return mezcla
}
