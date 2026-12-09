// Comida corrida de Patio 12 en Xalapa (V4.10.13, investigación 05, §5): menú del día a precio fijo
// que cambia cada día, «se acabó» en vivo y un modo dueño simulado. Todo vive en este navegador
// (localStorage) y vale solo para el día de servicio; al cambiar el día vuelve el menú base.
// Platos, porciones y precio son de ejemplo.

export const MENU_DIA_KEY = "patio12-menu-del-dia-v1"
export const MENU_DIA_EVENT = "patio12:menu-del-dia"
export const MENU_DIA_POINT = "xalapa"
export const MENU_DIA_ZONE = "America/Mexico_City"
export const PRECIO_BASE = 95
export const HORARIO = "Mar–dom · 13:00–17:00"
export const HORAS_APARTADO = ["14:00", "14:30", "15:00", "15:30", "16:00", "16:30"]
export const MAX_COMIDAS = 6
export const MAX_GUISADOS = 5
export const TIEMPOS = [
  { id: "sopa", titulo: "Sopa", elige: "Elige tu sopa" },
  { id: "segundo", titulo: "Arroz o espagueti", elige: "Elige arroz o espagueti" },
  { id: "guisado", titulo: "Guisado", elige: "Elige tu guisado" },
]

// Un menú base por día de la semana (0 domingo … 6 sábado). El lunes el patio descansa.
// Guisados: [nombre, porciones del día, vegetariano].
const ROTACION = {
  2: {
    sopa: ["Sopa de fideo", "Caldo de verduras"],
    segundo: ["Arroz rojo", "Espagueti blanco"],
    guisado: [
      ["Pollo en mole", 12],
      ["Chile relleno de queso", 3, true],
      ["Bistec a la mexicana", 10],
    ],
    agua: "Agua de jamaica",
    postre: "Gelatina de mosaico",
  },
  3: {
    sopa: ["Crema de elote", "Sopa de lentejas"],
    segundo: ["Arroz blanco", "Espagueti rojo"],
    guisado: [
      ["Albóndigas en chipotle", 12],
      ["Entomatadas de queso", 8, true],
      ["Pollo en pipián", 4],
    ],
    agua: "Agua de horchata",
    postre: "Arroz con leche",
  },
  4: {
    sopa: ["Sopa de tortilla", "Consomé de pollo"],
    segundo: ["Arroz rojo", "Arroz verde"],
    guisado: [
      ["Picadillo con papa", 12],
      ["Tortitas de papa", 8, true],
      ["Pollo encacahuatado", 3],
    ],
    agua: "Agua de limón con chía",
    postre: "Flan napolitano",
  },
  5: {
    sopa: ["Caldo de habas", "Sopa de verduras"],
    segundo: ["Arroz blanco", "Espagueti rojo"],
    guisado: [
      ["Pescado a la veracruzana", 8],
      ["Tortitas de coliflor", 8, true],
      ["Enfrijoladas", 10, true],
    ],
    agua: "Agua de tamarindo",
    postre: "Gelatina de leche",
  },
  6: {
    sopa: ["Chileatole de elote", "Sopa de fideo"],
    segundo: ["Arroz rojo", "Espagueti blanco"],
    guisado: [
      ["Tinga de pollo", 12],
      ["Rajas con crema", 8, true],
      ["Costilla en salsa verde", 3],
    ],
    agua: "Agua de piña",
    postre: "Arroz con leche",
  },
  0: {
    sopa: ["Caldo de pollo", "Crema de champiñones"],
    segundo: ["Arroz rojo", "Espagueti verde"],
    guisado: [
      ["Cochinita pibil", 10],
      ["Enchiladas verdes de queso", 8, true],
      ["Chiles rellenos de picadillo", 3],
    ],
    agua: "Agua de pepino con limón",
    postre: "Flan napolitano",
  },
}

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]

// Día de servicio según la hora de Xalapa: hoy, o el martes si hoy es lunes (lunes cerrado).
export function serviceDay(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: MENU_DIA_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  )
  const noon = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 12)
  const closed = new Date(noon).getUTCDay() === 1
  const day = new Date(noon + (closed ? 86_400_000 : 0))
  return {
    id: day.toISOString().slice(0, 10),
    weekday: day.getUTCDay(),
    today: !closed,
    label: day.toLocaleDateString("es-MX", {
      timeZone: "UTC",
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
    dayName: DIAS[day.getUTCDay()],
  }
}

const slug = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

export function baseMenu(dayId) {
  const weekday = new Date(`${dayId}T12:00:00Z`).getUTCDay()
  const base = ROTACION[weekday] || ROTACION[2]
  return {
    day: dayId,
    price: PRECIO_BASE,
    sopa: base.sopa.map((name) => ({ id: slug(name), name, out: false })),
    segundo: base.segundo.map((name) => ({ id: slug(name), name, out: false })),
    guisado: base.guisado.map(([name, left, veg = false]) => ({
      id: slug(name),
      name,
      out: false,
      left,
      veg,
    })),
    agua: base.agua,
    postre: base.postre,
    apartados: [],
    next: 101,
    edited: false,
  }
}

const isOption = (o) =>
  o &&
  typeof o.id === "string" &&
  typeof o.name === "string" &&
  typeof o.out === "boolean" &&
  (o.left === undefined || Number.isInteger(o.left))

// Lee lo guardado. Si no es válido o es de otro día, empieza el menú base del día de servicio.
export function restoreMenu(raw, now = new Date()) {
  const day = serviceDay(now).id
  try {
    const data = JSON.parse(raw)
    if (
      data?.day === day &&
      Number.isFinite(data.price) &&
      TIEMPOS.every(({ id }) => Array.isArray(data[id]) && data[id].every(isOption)) &&
      typeof data.agua === "string" &&
      typeof data.postre === "string" &&
      Array.isArray(data.apartados) &&
      Number.isInteger(data.next)
    )
      return data
  } catch {
    /* Lo guardado no se pudo leer: menú base. */
  }
  return baseMenu(day)
}

export const agotado = (option) => option.out || (option.left !== undefined && option.left <= 0)
export const visibles = (options) => options.filter((option) => option.name.trim())
export const activos = (menu) => menu.apartados.filter((apartado) => !apartado.cancelado)

const update = (menu, tiempo, id, change) => ({
  ...menu,
  edited: true,
  [tiempo]: menu[tiempo].map((option) => (option.id === id ? { ...option, ...change } : option)),
})

// Cambios del menú. Es puro: el mismo estado y la misma acción dan siempre el mismo resultado.
export function menuDiaReducer(menu, action) {
  switch (action.type) {
    case "precio": {
      const price = Math.round(Number(action.value))
      if (!Number.isFinite(price) || price < 1 || price > 999) return menu
      return { ...menu, price, edited: true }
    }
    case "nombre":
      return update(menu, action.tiempo, action.id, { name: String(action.value).slice(0, 60) })
    case "agotar": {
      const option = menu[action.tiempo].find((o) => o.id === action.id)
      if (!option) return menu
      const out = !agotado(option)
      // Volver a ofrecer un guisado sin porciones le devuelve una para que se pueda pedir.
      const left = option.left !== undefined && !out && option.left <= 0 ? 1 : option.left
      return update(menu, action.tiempo, action.id, { out, left })
    }
    case "porciones": {
      const option = menu.guisado.find((o) => o.id === action.id)
      if (!option) return menu
      const left = Math.max(0, Math.min(99, Math.round(Number(action.value))))
      if (!Number.isFinite(left)) return menu
      return update(menu, "guisado", action.id, { left, out: left === 0 ? option.out : false })
    }
    case "agregar": {
      if (menu.guisado.length >= MAX_GUISADOS) return menu
      const id = `guisado-${menu.next}`
      return {
        ...menu,
        edited: true,
        next: menu.next + 1,
        guisado: [...menu.guisado, { id, name: "", out: false, left: 8, veg: false }],
      }
    }
    case "quitar":
      if (menu[action.tiempo].length <= 1) return menu
      return {
        ...menu,
        edited: true,
        [action.tiempo]: menu[action.tiempo].filter((option) => option.id !== action.id),
      }
    case "texto":
      if (!["agua", "postre"].includes(action.campo)) return menu
      return { ...menu, edited: true, [action.campo]: String(action.value).slice(0, 60) }
    case "apartar": {
      const { qty, sopa, segundo, guisado, when } = action
      const pick = (tiempo, id) =>
        visibles(menu[tiempo]).find((option) => option.id === id && !agotado(option))
      const plato = pick("guisado", guisado)
      if (
        !Number.isInteger(qty) ||
        qty < 1 ||
        qty > MAX_COMIDAS ||
        !pick("sopa", sopa) ||
        !pick("segundo", segundo) ||
        !plato ||
        plato.left < qty ||
        !(when === "llevar" || HORAS_APARTADO.includes(when))
      )
        return menu
      const code = `CC-${menu.next}`
      return {
        ...menu,
        next: menu.next + 1,
        guisado: menu.guisado.map((o) => (o.id === guisado ? { ...o, left: o.left - qty } : o)),
        apartados: [
          ...menu.apartados,
          {
            code,
            qty,
            sopa: pick("sopa", sopa).name,
            segundo: pick("segundo", segundo).name,
            guisado: plato.name,
            guisadoId: plato.id,
            when,
            total: qty * menu.price,
            entregado: false,
            cancelado: false,
          },
        ],
        ultimo: code,
      }
    }
    case "cancelar": {
      const apartado = menu.apartados.find((a) => a.code === action.code)
      if (!apartado || apartado.cancelado || apartado.entregado) return menu
      return {
        ...menu,
        guisado: menu.guisado.map((o) =>
          o.id === apartado.guisadoId && o.left !== undefined
            ? { ...o, left: o.left + apartado.qty }
            : o,
        ),
        apartados: menu.apartados.map((a) =>
          a.code === action.code ? { ...a, cancelado: true } : a,
        ),
      }
    }
    case "entregar":
      return {
        ...menu,
        apartados: menu.apartados.map((a) =>
          a.code === action.code && !a.cancelado ? { ...a, entregado: !a.entregado } : a,
        ),
      }
    case "restablecer":
      return { ...baseMenu(menu.day), apartados: menu.apartados, next: menu.next }
    default:
      return menu
  }
}

export const horaTexto = (when) =>
  when === "llevar" ? "Para llevar, lista en unos 20 minutos" : `Apartada para las ${when}`
