// «Tu expediente» (perfil de ejemplo de Mariana, RESICO). Sin contraseña y sin servidor: el
// estado se guarda solo en este navegador. Cifras inventadas pero coherentes con la tabla de
// RESICO (tasa de 1.5 % para ingresos de hasta $83,333.33 al mes).
import { precioTexto } from "./formato"
import { habil } from "./calendario"

export const EXPEDIENTE_KEY = "cotejo-expediente-v1"

export const PERFIL = {
  nombre: "Mariana Solís",
  regimen: "RESICO persona física",
  actividad: "Diseño gráfico por honorarios",
}

// Fechas del expediente (V4.10.19). Antes estaban escritas a mano y eran de 2025: «lunes 17 de
// noviembre» caía en martes en 2026, y el previo «de noviembre» vencía el mismo día en que se había
// presentado octubre. Ahora todo sale del día de hoy, con el mismo cálculo del Calendario: el previo
// es el del mes anterior al próximo día 17 (o el siguiente día hábil), y lo demás se acomoda alrededor.
const MESES = new Intl.DateTimeFormat("es-MX", { month: "long" })
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
const DIA_MS = 86400000

const inicioDelDia = (f) => new Date(f.getFullYear(), f.getMonth(), f.getDate())
const vence17 = (anio, mes) => habil(anio, mes, 17)
function moverHabiles(fecha, n) {
  const d = new Date(fecha)
  const paso = Math.sign(n)
  for (let falta = Math.abs(n); falta > 0;) {
    d.setDate(d.getDate() + paso)
    if (d.getDay() !== 0 && d.getDay() !== 6) falta -= 1
  }
  return d
}
const masDias = (fecha, n) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + n)

export const mesDe = (fecha) => MESES.format(fecha)
export const fechaCorta = (f) => `${f.getDate()} de ${mesDe(f)}`
export const fechaConDia = (f) => `${DIAS[f.getDay()]} ${fechaCorta(f)}`

// Del día 1 al 17 el ejemplo va al día de hoy. Del 18 a fin de mes, el previo del mes en curso todavía
// no existe (el mes no ha cerrado): el ejemplo se muestra como se vería cinco días hábiles antes del
// siguiente 17, y lo dice («Ejemplo al…»), para no presentar una fecha inventada como si fuera hoy.
export function ciclo(ahora = new Date()) {
  const real = inicioDelDia(ahora)
  const este = vence17(real.getFullYear(), real.getMonth())
  const simulado = real > este
  const vence = simulado ? vence17(real.getFullYear(), real.getMonth() + 1) : este
  const hoy = simulado ? moverHabiles(vence, -5) : real
  const periodo = new Date(vence.getFullYear(), vence.getMonth() - 1, 1)
  const anterior = new Date(vence.getFullYear(), vence.getMonth() - 2, 1)
  const presentadoAnterior = moverHabiles(vence17(periodo.getFullYear(), periodo.getMonth()), -3)
  // La opinión de cumplimiento vale 30 días: se pidió después de presentar, y si ya venció, hace poco.
  let opinion = moverHabiles(presentadoAnterior, 1)
  if (masDias(opinion, 30) < hoy) opinion = masDias(hoy, -5)
  const limite = (n) => {
    const f = moverHabiles(vence, -n)
    return f < hoy ? hoy : f
  }
  const faltan = Math.round((vence - hoy) / DIA_MS)
  return {
    hoy,
    simulado,
    vence,
    periodo: mesDe(periodo),
    anterior: mesDe(anterior),
    presentadoAnterior,
    opinion,
    opinionVigente: masDias(opinion, 30),
    constancia: habil(anterior.getFullYear(), anterior.getMonth(), 2),
    limites: { "estado-cuenta": limite(4), renta: limite(3) },
    faltan,
    faltanTexto:
      faltan === 0 ? "Vence hoy" : `${faltan === 1 ? "Falta 1 día" : `Faltan ${faltan} días`}`,
    buzonRevisado: moverHabiles(hoy, hoy.getDay() === 1 ? 0 : -1),
  }
}

export const PREVIO = {
  isr: [
    ["Ingresos cobrados del mes (sin IVA)", 64200],
    ["ISR a la tasa de 1.5 %", 963],
    ["Menos lo que te retuvieron personas morales", -250],
  ],
  iva: [
    ["IVA que cobraste", 10272],
    ["Menos el IVA de tus gastos con factura", -9701],
  ],
}
export const totalIsr = PREVIO.isr.slice(1).reduce((n, [, v]) => n + v, 0)
export const totalIva = PREVIO.iva.reduce((n, [, v]) => n + v, 0)
export const totalPrevio = totalIsr + totalIva

const textoLimite = (f, c) => (f.getTime() === c.hoy.getTime() ? "hoy" : fechaConDia(f))

export function solicitudes(c = ciclo()) {
  return [
    {
      id: "estado-cuenta",
      nombre: `Estado de cuenta de ${c.periodo}`,
      porque: "Para cuadrar lo que cobraste con tus facturas.",
      limite: textoLimite(c.limites["estado-cuenta"], c),
    },
    {
      id: "renta",
      nombre: "Factura de la renta de tu estudio",
      porque: "Es un gasto que no aparece en el SAT; sin ella no la podemos considerar.",
      limite: textoLimite(c.limites.renta, c),
    },
  ]
}
export const SOLICITUDES = solicitudes()

export function documentos(c = ciclo()) {
  return [
    {
      id: "acuse-anterior",
      nombre: `Acuse de la declaración de ${c.anterior}`,
      fecha: fechaCorta(c.presentadoAnterior),
      detalle: `ISR $642 e IVA $418, pagados el ${fechaCorta(c.presentadoAnterior)}.`,
    },
    {
      id: "opinion",
      nombre: "Opinión de cumplimiento",
      fecha: fechaCorta(c.opinion),
      detalle: `Positiva. Vigente 30 días, hasta el ${fechaCorta(c.opinionVigente)}.`,
    },
    {
      id: "constancia",
      nombre: "Constancia de situación fiscal",
      fecha: fechaCorta(c.constancia),
      detalle: "Régimen Simplificado de Confianza; obligaciones al día.",
    },
  ]
}

export const inicial = () => ({
  sesion: false,
  previo: "pendiente", // pendiente · duda · aprobado · presentado
  duda: "",
  solicitudes: {}, // id → { estado: "recibido" | "no-tengo", archivo? }
  buzon: false,
  avisos: null, // null (apagado) o { previo: bool, fechas: bool }
})

const ESTADOS_PREVIO = ["pendiente", "duda", "aprobado", "presentado"]

const avisosValidos = (v) =>
  v && typeof v === "object" && (v.previo === true || v.fechas === true)
    ? { previo: v.previo === true, fechas: v.fechas === true }
    : null

// Mensajes que llegarían por WhatsApp con el recordatorio activo (simulados).
export function mensajesAviso(avisos, c = ciclo()) {
  if (!avisos) return []
  const nombre = PERFIL.nombre.split(" ")[0]
  const renta = solicitudes(c)[1]
  return [
    avisos.previo &&
      `Hola, ${nombre}. Tu previo de ${c.periodo} está listo para revisar: ${precioTexto(totalPrevio)} a pagar. Apruébalo antes del ${fechaConDia(c.vence)} desde tu expediente.`,
    avisos.fechas &&
      `Hola, ${nombre}. Se acerca la fecha límite de «${renta.nombre}» (${renta.limite}). Puedes subirla desde tu expediente o mandarla por aquí.`,
  ].filter(Boolean)
}

export function reducir(e, a) {
  switch (a.type) {
    case "entrar":
      return { ...e, sesion: true }
    case "salir":
      return { ...e, sesion: false }
    case "aprobar":
      return e.previo === "pendiente" || e.previo === "duda" ? { ...e, previo: "aprobado" } : e
    case "duda":
      return e.previo === "pendiente" && a.texto?.trim()
        ? { ...e, previo: "duda", duda: a.texto.trim() }
        : e
    case "presentar":
      return e.previo === "aprobado" ? { ...e, previo: "presentado" } : e
    case "subir":
      return {
        ...e,
        solicitudes: { ...e.solicitudes, [a.id]: { estado: "recibido", archivo: a.archivo } },
      }
    case "no-tengo":
      return { ...e, solicitudes: { ...e.solicitudes, [a.id]: { estado: "no-tengo" } } }
    case "deshacer-solicitud": {
      const s = { ...e.solicitudes }
      delete s[a.id]
      return { ...e, solicitudes: s }
    }
    case "buzon":
      return { ...e, buzon: true }
    case "avisos":
      return {
        ...e,
        avisos: avisosValidos(a.valor),
      }
    case "reiniciar":
      return { ...inicial(), sesion: true }
    default:
      return e
  }
}

// Semáforo del expediente: cuatro renglones derivados del estado.
export function semaforo(e, c = ciclo()) {
  const pendientes = solicitudes(c).filter((s) => !e.solicitudes[s.id]).length
  const previo = `Previo de ${c.periodo}`
  return [
    ["ok", `Declaraciones de ${c.anterior}`, `Presentadas el ${fechaCorta(c.presentadoAnterior)}`],
    ["ok", "Opinión de cumplimiento", `Positiva, vigente al ${fechaCorta(c.opinionVigente)}`],
    {
      pendiente: ["ojo", previo, `Espera tu visto bueno · ${c.faltanTexto.toLowerCase()}`],
      duda: ["ojo", previo, "Elena revisa tu duda"],
      aprobado: ["ok", previo, `Aprobado: lo presentamos antes del ${c.vence.getDate()}`],
      presentado: [
        "ok",
        `Declaración de ${c.periodo}`,
        "Presentada; el acuse está en tus documentos",
      ],
    }[e.previo],
    e.buzon
      ? ["ok", "Buzón tributario", `Correo confirmado; revisado el ${fechaCorta(c.buzonRevisado)}`]
      : ["mal", "Buzón tributario", "Confirma tu correo: el SAT lo pide"],
    pendientes
      ? [
          "ojo",
          "Lo que te pedimos",
          `${pendientes} ${pendientes === 1 ? "pendiente" : "pendientes"}`,
        ]
      : ["ok", "Lo que te pedimos", "Todo recibido"],
  ]
}

export function cargar(storage) {
  try {
    const e = JSON.parse(storage?.getItem(EXPEDIENTE_KEY) ?? "null")
    if (!e || typeof e !== "object" || !ESTADOS_PREVIO.includes(e.previo)) return inicial()
    return {
      ...inicial(),
      sesion: e.sesion === true,
      previo: e.previo,
      duda: typeof e.duda === "string" ? e.duda : "",
      solicitudes: e.solicitudes && typeof e.solicitudes === "object" ? e.solicitudes : {},
      buzon: e.buzon === true,
      avisos: avisosValidos(e.avisos),
    }
  } catch {
    return inicial()
  }
}
export function guardar(storage, e) {
  try {
    storage?.setItem(EXPEDIENTE_KEY, JSON.stringify(e))
  } catch {
    /* Sin almacenamiento, el expediente vive mientras la página esté abierta. */
  }
}
