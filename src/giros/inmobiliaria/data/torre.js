// Celosía, torre residencial ficticia en preventa (V4.12.0, docs/FICHA_INMOBILIARIA.md). La planta
// mide 24 × 18 m; los polígonos de cada departamento están en metros sobre esa planta, con el norte
// arriba, y su superficie se calcula de ellos para que el plano y la ficha nunca se contradigan.

export const TORRE = {
  nombre: "Celosía",
  zona: "Las Ánimas, Xalapa",
  entrega: "segundo semestre de 2028",
  avance: "Cimentación terminada; estructura en el piso 3",
  sala: "Sala de ventas en la planta baja, de lunes a sábado de 10:00 a 18:00",
  telefono: "228 000 0000",
}

export const PLANTA = { ancho: 24, fondo: 18 }

// Vestíbulo de elevadores y escaleras, igual en todos los pisos.
export const NUCLEO = [
  [6, 7],
  [18, 7],
  [18, 11],
  [6, 11],
]

export const TIPOS = {
  A: {
    id: "A",
    nombre: "Tipo A",
    recamaras: 1,
    banos: 1,
    balcon: 6,
    orientacion: "Norponiente",
    poligono: [
      [0, 0],
      [9, 0],
      [9, 7],
      [6, 7],
      [6, 9],
      [0, 9],
    ],
    espacios: ["Estancia y comedor", "Cocina abierta", "Recámara con clóset", "Baño completo"],
    descripcion:
      "Una recámara con la estancia hacia la esquina. Pensado para una persona o una pareja, o para rentar.",
  },
  B: {
    id: "B",
    nombre: "Tipo B",
    recamaras: 3,
    banos: 2,
    balcon: 11,
    orientacion: "Nororiente",
    poligono: [
      [9, 0],
      [24, 0],
      [24, 9],
      [18, 9],
      [18, 7],
      [9, 7],
    ],
    espacios: [
      "Estancia y comedor",
      "Cocina con barra",
      "Recámara principal con vestidor y baño",
      "Dos recámaras",
      "Baño completo",
      "Cuarto de lavado",
    ],
    descripcion:
      "Tres recámaras a lo largo de la fachada norte, con luz pareja todo el día y la estancia en la esquina.",
  },
  C: {
    id: "C",
    nombre: "Tipo C",
    recamaras: 2,
    banos: 2,
    balcon: 8,
    orientacion: "Surponiente",
    poligono: [
      [0, 9],
      [6, 9],
      [6, 11],
      [12, 11],
      [12, 18],
      [0, 18],
    ],
    espacios: [
      "Estancia y comedor",
      "Cocina abierta",
      "Recámara principal con baño",
      "Recámara secundaria",
      "Baño completo",
    ],
    descripcion:
      "Dos recámaras con el sol de la tarde filtrado por la celosía. La estancia abre al balcón poniente.",
  },
  D: {
    id: "D",
    nombre: "Tipo D",
    recamaras: 2,
    banos: 2,
    balcon: 8,
    orientacion: "Suroriente",
    poligono: [
      [12, 11],
      [18, 11],
      [18, 9],
      [24, 9],
      [24, 18],
      [12, 18],
    ],
    espacios: [
      "Estancia y comedor",
      "Cocina abierta",
      "Recámara principal con baño",
      "Recámara secundaria",
      "Baño completo",
    ],
    descripcion: "El reflejo del tipo C hacia el oriente: sol de la mañana y la tarde más fresca.",
  },
  PO: {
    id: "PO",
    nombre: "Penthouse poniente",
    recamaras: 3,
    banos: 3,
    balcon: 38,
    orientacion: "Poniente",
    poligono: [
      [0, 0],
      [12, 0],
      [12, 7],
      [6, 7],
      [6, 11],
      [12, 11],
      [12, 18],
      [0, 18],
    ],
    espacios: [
      "Estancia con doble frente",
      "Comedor y cocina",
      "Tres recámaras con baño",
      "Terraza de 38 m²",
      "Cuarto de servicio",
    ],
    descripcion:
      "Medio piso con terraza al poniente, retranqueada detrás de la celosía. Dos lugares de estacionamiento.",
  },
  PR: {
    id: "PR",
    nombre: "Penthouse oriente",
    recamaras: 3,
    banos: 3,
    balcon: 38,
    orientacion: "Oriente",
    poligono: [
      [12, 0],
      [24, 0],
      [24, 18],
      [12, 18],
      [12, 11],
      [18, 11],
      [18, 7],
      [12, 7],
    ],
    espacios: [
      "Estancia con doble frente",
      "Comedor y cocina",
      "Tres recámaras con baño",
      "Terraza de 38 m²",
      "Cuarto de servicio",
    ],
    descripcion:
      "Medio piso hacia el oriente, con la terraza a la luz de la mañana. Dos lugares de estacionamiento.",
  },
}

// Superficie de un polígono en m² (fórmula del área de Gauss).
export function superficie(poligono) {
  let doble = 0
  poligono.forEach(([x1, y1], i) => {
    const [x2, y2] = poligono[(i + 1) % poligono.length]
    doble += x1 * y2 - x2 * y1
  })
  return Math.abs(doble) / 2
}

export const PISOS_TIPICOS = 10
export const PISOS = Array.from({ length: 12 }, (_, i) => i + 1)
export const esPenthouse = (piso) => piso > PISOS_TIPICOS
export const tiposDelPiso = (piso) => (esPenthouse(piso) ? ["PO", "PR"] : ["A", "B", "C", "D"])

// Precio de lista: m² interiores por una base que sube 1.2 % por piso; los penthouses, 15 % más.
// Redondeado a miles. Precios de ejemplo, sin relación con el mercado real.
export const BASE_M2 = 38500
export function precioLista(piso, tipo) {
  const m2 = superficie(TIPOS[tipo].poligono)
  const factor = (1 + 0.012 * (piso - 1)) * (esPenthouse(piso) ? 1.15 : 1)
  return Math.round((m2 * BASE_M2 * factor) / 1000) * 1000
}

export const idUnidad = (piso, tipo) => `${piso}${tipo}`

export const UNIDADES = PISOS.flatMap((piso) =>
  tiposDelPiso(piso).map((tipo) => ({
    id: idUnidad(piso, tipo),
    piso,
    tipo,
    m2: superficie(TIPOS[tipo].poligono),
    precio: precioLista(piso, tipo),
  })),
)

export const unidadPorId = (id) => UNIDADES.find((u) => u.id === id) ?? null

// Recorrido 360°: panoramas CC0 de Poly Haven, «interior de referencia» (DEC-036). Los marcadores
// llevan de un cuarto a otro desde la puerta que se ve en cada panorama (yaw y pitch en radianes).
export const CUARTOS = [
  {
    id: "estancia",
    nombre: "Estancia y cocina",
    archivo: "cocina",
    enlaces: [
      { a: "recamara", yaw: -1.86, pitch: 0.02 },
      { a: "bano", yaw: -1.2, pitch: 0.02 },
    ],
  },
  {
    id: "recamara",
    nombre: "Recámara",
    archivo: "recamara",
    enlaces: [
      { a: "estancia", yaw: 2.86, pitch: 0.05 },
      { a: "bano", yaw: -2.75, pitch: 0.03 },
    ],
  },
  {
    id: "bano",
    nombre: "Baño",
    archivo: "bano",
    enlaces: [{ a: "recamara", yaw: 1.47, pitch: 0.07 }],
  },
]
