// Cuadrícula de la portada de Cotejo (V4.10.20): lógica sin navegador, para probarla aparte.
// El dibujo vive en components/LibroMayor.jsx.

export const MEDIDAS = {
  escritorio: { ancho: 72, alto: 24 },
  telefono: { ancho: 56, alto: 22 },
}
export const MARGEN_TEXTO = 6

// Celdas de la hoja: columnas y renglones que caben, con la primera línea de columna en `x0`.
export function rejilla(ancho, alto, celda, x0 = 0) {
  const desfase = ((x0 % celda.ancho) + celda.ancho) % celda.ancho
  const columnas = Math.ceil((ancho - desfase) / celda.ancho) + 1
  const renglones = Math.ceil(alto / celda.alto)
  return { desfase, columnas, renglones, celda }
}

// Caja de la celda (c, r), con c = -1 para la tira que queda antes de la primera línea.
export function caja(hoja, c, r) {
  const { desfase, celda } = hoja
  return {
    x: desfase + c * celda.ancho,
    y: r * celda.alto,
    ancho: celda.ancho,
    alto: celda.alto,
  }
}

const tocan = (a, b) =>
  a.x < b.x + b.ancho && a.x + a.ancho > b.x && a.y < b.y + b.alto && a.y + a.alto > b.y

// Celdas que tocan el texto (con margen): nunca llevan paloma, relleno ni línea marcada.
export function excluidas(hoja, zonas, margen = MARGEN_TEXTO) {
  const fuera = new Set()
  const conMargen = zonas.map((z) => ({
    x: z.x - margen,
    y: z.y - margen,
    ancho: z.ancho + 2 * margen,
    alto: z.alto + 2 * margen,
  }))
  for (let r = 0; r < hoja.renglones; r++)
    for (let c = -1; c < hoja.columnas; c++) {
      const k = caja(hoja, c, r)
      if (conMargen.some((z) => tocan(k, z))) fuera.add(`${c},${r}`)
    }
  return fuera
}

// Generador fijo: el dibujo es el mismo en cada visita. Alrededor del título hay más palomas.
export function marcasIniciales(hoja, fuera, cercaDe = null) {
  let s = 7
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647
  const lista = []
  const { celda } = hoja
  for (let r = 0; r < hoja.renglones; r++)
    for (let c = -1; c < hoja.columnas; c++) {
      const tirada = azar()
      const extra = azar()
      if (c < 0 || fuera.has(`${c},${r}`)) continue
      const k = caja(hoja, c, r)
      const cerca =
        cercaDe &&
        tocan(k, {
          x: cercaDe.x - celda.ancho * 1.5,
          y: cercaDe.y - celda.alto * 2,
          ancho: cercaDe.ancho + celda.ancho * 3,
          alto: cercaDe.alto + celda.alto * 4,
        })
      const ok = cerca ? 0.2 : 0.07
      const ojo = cerca ? 0.04 : 0.015
      const linea = cerca ? 0.1 : 0.12
      if (tirada < ok) lista.push({ c, r, tipo: "ok" })
      else if (tirada < ok + ojo) lista.push({ c, r, tipo: "ojo" })
      else if (tirada < ok + ojo + linea) lista.push({ c, r, tipo: "linea", largo: extra })
    }
  // En orden de lectura, como quien revisa.
  return lista.sort((a, b) => a.r - b.r || a.c - b.c)
}

// Celdas que el cursor rellena: la suya y las vecinas dentro de una elipse de 1.2 celdas.
export function cercanas(hoja, x, y, alcance = 1.2) {
  const { desfase, celda } = hoja
  const c0 = Math.floor((x - desfase) / celda.ancho)
  const r0 = Math.floor(y / celda.alto)
  const lista = []
  for (let r = r0 - 2; r <= r0 + 2; r++)
    for (let c = c0 - 2; c <= c0 + 2; c++) {
      if (c < 0 || r < 0 || c >= hoja.columnas || r >= hoja.renglones) continue
      const k = caja(hoja, c, r)
      const dx = (k.x + k.ancho / 2 - x) / celda.ancho
      const dy = (k.y + k.alto / 2 - y) / celda.alto
      if (Math.hypot(dx, dy) <= alcance) lista.push({ c, r })
    }
  return lista
}

// Avance de un trazo o un desvanecido entre 0 y 1.
export const avance = (t, inicio, duracion) =>
  duracion <= 0 ? 1 : Math.min(1, Math.max(0, (t - inicio) / duracion))
