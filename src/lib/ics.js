// Archivo de calendario (.ics, RFC 5545) para una cita, una clase o una visita (V4.12.1, DEC-038).
// Antes, Brío y Taller tenían cada uno su copia; desde V4.12.1 las demos usan esta. Se genera en el
// navegador y se descarga: no se envía a ningún lado.

// Hora de Xalapa (centro de México, UTC−6 todo el año desde 2022) a un instante: las demos ofrecen
// horarios del negocio, y el calendario del visitante los pasa a su zona.
export function instanteXalapa(dia, hora, minutos = 0) {
  return new Date(Date.UTC(dia.getFullYear(), dia.getMonth(), dia.getDate(), hora + 6, minutos))
}

const utc = (fecha) =>
  new Date(fecha)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "")
// Comas, punto y coma y saltos de línea se escapan, como pide el formato.
const texto = (s) =>
  String(s)
    .replace(/[\\,;]/g, (c) => `\\${c}`)
    .replace(/\n/g, "\\n")

// Las líneas largas se parten (máximo 75 bytes) y siguen con un espacio, como pide el formato.
function plegar(linea) {
  const partes = []
  let actual = ""
  for (const c of linea) {
    if (new TextEncoder().encode(actual + c).length > (partes.length ? 74 : 75)) {
      partes.push(actual)
      actual = ""
    }
    actual += c
  }
  partes.push(actual)
  return partes.join("\r\n ")
}

// `marca` nombra la demo en PRODID y en el dominio del UID («Brio» → UID …@brio.demo).
export function crearIcs({
  marca,
  id,
  titulo,
  inicio,
  minutos,
  lugar,
  descripcion,
  ahora = new Date(),
}) {
  const dominio = marca
    .normalize("NFD")
    .replace(/[^A-Za-z0-9]/g, "")
    .toLowerCase()
  const fin = new Date(new Date(inicio).getTime() + minutos * 60000)
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${marca} demo//Multiples Demos//ES`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${id}@${dominio}.demo`,
    `DTSTAMP:${utc(ahora)}`,
    `DTSTART:${utc(inicio)}`,
    `DTEND:${utc(fin)}`,
    `SUMMARY:${texto(titulo)}`,
    `LOCATION:${texto(lugar)}`,
    `DESCRIPTION:${texto(descripcion)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${texto(titulo)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .map(plegar)
    .join("\r\n")
    .concat("\r\n")
}

export function descargarIcs(nombre, contenido) {
  if (typeof URL === "undefined" || !URL.createObjectURL) return false
  const url = URL.createObjectURL(new Blob([contenido], { type: "text/calendar;charset=utf-8" }))
  const enlace = document.createElement("a")
  enlace.href = url
  enlace.download = `${nombre}.ics`
  document.body.append(enlace)
  enlace.click()
  enlace.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
