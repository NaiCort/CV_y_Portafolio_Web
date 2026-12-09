import { act } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import RestauranteApp from "../src/giros/restaurante/RestauranteApp"
import RestaurantProvider from "../src/giros/restaurante/state/RestaurantProvider"
import {
  MENU_DIA_KEY,
  agotado,
  baseMenu,
  menuDiaReducer,
  restoreMenu,
  serviceDay,
} from "../src/giros/restaurante/data/menuDelDia"
import { button, click, enter, render } from "./helpers"

// V4.10.13: comida corrida de Xalapa (investigación 05, §5).
const VIERNES = Date.parse("2026-10-16T18:00:00Z") // viernes 12:00 en Xalapa
const LUNES = Date.parse("2026-10-19T18:00:00Z")
const guardado = () => JSON.parse(localStorage.getItem(MENU_DIA_KEY))
const app = (url) => (
  <MemoryRouter initialEntries={[url]}>
    <RestaurantProvider>
      <Routes>
        <Route path="/restaurante/*" element={<RestauranteApp />} />
      </Routes>
    </RestaurantProvider>
  </MemoryRouter>
)
const radio = (texto) =>
  [...document.querySelectorAll(".r-pizarron-opcion")]
    .find((label) => label.querySelector(".r-pizarron-nombre").textContent === texto)
    ?.querySelector("input")
const apartar = (menu, extra = {}) =>
  menuDiaReducer(menu, {
    type: "apartar",
    qty: 1,
    sopa: menu.sopa[0].id,
    segundo: menu.segundo[0].id,
    guisado: menu.guisado[0].id,
    when: "llevar",
    ...extra,
  })

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: VIERNES })
  localStorage.clear()
})
afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
})

describe("V4.10.13 · comida corrida: datos", () => {
  it("usa el día de Xalapa y pasa el lunes al martes", () => {
    expect(serviceDay(new Date(VIERNES))).toMatchObject({ id: "2026-10-16", today: true })
    // 03:00 UTC del sábado todavía es viernes en Xalapa.
    expect(serviceDay(new Date("2026-10-17T03:00:00Z")).id).toBe("2026-10-16")
    expect(serviceDay(new Date(LUNES))).toMatchObject({
      id: "2026-10-20",
      today: false,
      dayName: "martes",
    })
  })

  it("rota el menú por día y vuelve al menú base al cambiar de día", () => {
    expect(baseMenu("2026-10-16").guisado.map((o) => o.name)).toContain("Pescado a la veracruzana")
    expect(baseMenu("2026-10-20").guisado.map((o) => o.name)).toContain("Pollo en mole")
    const ayer = { ...baseMenu("2026-10-15"), price: 120 }
    expect(restoreMenu(JSON.stringify(ayer)).day).toBe("2026-10-16")
    expect(restoreMenu(JSON.stringify(ayer)).price).toBe(95)
    expect(restoreMenu("{roto").day).toBe("2026-10-16")
    const hoy = { ...baseMenu("2026-10-16"), price: 110 }
    expect(restoreMenu(JSON.stringify(hoy)).price).toBe(110)
  })

  it("aparta, descuenta porciones y no aparta lo que se acabó", () => {
    let menu = baseMenu("2026-10-16")
    const plato = menu.guisado[0]
    menu = apartar(menu, { qty: 3 })
    expect(menu.ultimo).toBe("CC-101")
    expect(menu.guisado[0].left).toBe(plato.left - 3)
    expect(menu.apartados[0]).toMatchObject({ qty: 3, total: 285, guisado: plato.name })
    // Más comidas de las que quedan, hora inventada o guisado agotado: no cambia nada.
    expect(menu.guisado[0].left).toBe(5)
    expect(apartar(menu, { qty: 6 })).toBe(menu)
    expect(apartar(menu, { when: "23:00" })).toBe(menu)
    const sinPlato = menuDiaReducer(menu, { type: "agotar", tiempo: "guisado", id: plato.id })
    expect(agotado(sinPlato.guisado[0])).toBe(true)
    expect(apartar(sinPlato)).toBe(sinPlato)
    // Cancelar devuelve las porciones; uno entregado ya no se cancela.
    const cancelado = menuDiaReducer(menu, { type: "cancelar", code: "CC-101" })
    expect(cancelado.guisado[0].left).toBe(plato.left)
    const entregado = menuDiaReducer(menu, { type: "entregar", code: "CC-101" })
    expect(menuDiaReducer(entregado, { type: "cancelar", code: "CC-101" })).toBe(entregado)
  })

  it("el dueño reabre un guisado sin porciones y restablece sin perder apartados", () => {
    let menu = baseMenu("2026-10-16")
    const id = menu.guisado[1].id
    menu = menuDiaReducer(menu, { type: "porciones", id, value: 0 })
    expect(agotado(menu.guisado[1])).toBe(true)
    menu = menuDiaReducer(menu, { type: "agotar", tiempo: "guisado", id })
    expect(menu.guisado[1]).toMatchObject({ out: false, left: 1 })
    menu = apartar(menu)
    menu = menuDiaReducer(menu, { type: "precio", value: "0" })
    expect(menu.price).toBe(95)
    menu = menuDiaReducer(menu, { type: "agregar" })
    expect(menu.guisado).toHaveLength(4)
    const base = menuDiaReducer(menu, { type: "restablecer" })
    expect(base.guisado).toHaveLength(3)
    expect(base.apartados).toHaveLength(1)
    expect(base.edited).toBe(false)
  })
})

describe("V4.10.13 · comida corrida: páginas", () => {
  it("el cliente elige, aparta para una hora y ve su comprobante", async () => {
    await render(app("/restaurante/menu-del-dia"))
    expect(document.querySelector("h1").textContent).toBe("Menú del día")
    expect(document.body.textContent).toContain("$95")
    await click(button("Pedir para llevar"))
    expect(document.querySelector("#dia-error").textContent).toBe("Elige tu guisado.")
    await click(radio("Tortitas de coliflor"))
    await click(button("Una comida más"))
    await click(document.querySelectorAll("input[name='dia-como']")[1])
    await click(button("Apartar mi comida"))
    expect(document.querySelector("#dia-error").textContent).toBe("Elige la hora para recoger.")
    await click(button("14:30"))
    await click(button("Apartar mi comida"))
    expect(document.querySelector("#ticket-titulo").textContent).toBe("CC-101")
    expect(document.activeElement.id).toBe("ticket-titulo")
    expect(document.querySelector(".r-ticket").textContent).toContain("Apartada para las 14:30")
    expect(document.querySelector(".r-ticket").textContent).toContain("$190")
    expect(guardado().apartados[0]).toMatchObject({ qty: 2, when: "14:30" })
    await click(button("Cancelar apartado"))
    expect(document.querySelector(".r-ticket")).toBeNull()
    expect(guardado().apartados[0].cancelado).toBe(true)
  })

  it("si otra pestaña marca «se acabó», el cliente lo ve en vivo", async () => {
    await render(app("/restaurante/menu-del-dia"))
    await click(radio("Pescado a la veracruzana"))
    const menu = guardado() ?? baseMenu("2026-10-16")
    const otra = menuDiaReducer(menu, {
      type: "agotar",
      tiempo: "guisado",
      id: "pescado-a-la-veracruzana",
    })
    await act(async () => {
      localStorage.setItem(MENU_DIA_KEY, JSON.stringify(otra))
      window.dispatchEvent(new StorageEvent("storage", { key: MENU_DIA_KEY }))
    })
    expect(radio("Pescado a la veracruzana").disabled).toBe(true)
    expect(document.querySelector(".r-sello").textContent).toBe("Se acabó")
    expect(document.querySelector(".r-dia-aviso[role='status']").textContent).toBe(
      "Se acabó Pescado a la veracruzana. Elige otro guisado.",
    )
  })

  it("el modo dueño guarda cada cambio y lo anuncia", async () => {
    await render(app("/restaurante/menu-del-dia/dueno"))
    expect(document.querySelector("h1").textContent).toBe("Modo dueño")
    await click(button("Se acabó Enfrijoladas"))
    expect(guardado().guisado.find((o) => o.id === "enfrijoladas").out).toBe(true)
    expect(document.querySelector(".r-dueno-aviso").textContent).toBe("Enfrijoladas: se acabó.")
    const precio = document.querySelector("input[type='number']")
    await enter(precio, "")
    expect(precio.value).toBe("")
    expect(guardado().price).toBe(95)
    await enter(precio, "105")
    expect(guardado().price).toBe(105)
    await click(button("Volver al menú base del viernes"))
    await click(button("Sí, volver al menú base"))
    expect(guardado()).toMatchObject({ price: 95, edited: false })
  })

  it("el lunes muestra el menú del martes y «Borrar mis datos» lo borra", async () => {
    vi.setSystemTime(LUNES)
    await render(app("/restaurante/menu-del-dia"))
    expect(document.querySelector(".r-dia-aviso").textContent).toContain("menú del martes")
    expect(document.querySelector(".r-pizarron-cabeza h2").textContent).toContain("Mañana")
    await click(radio("Pollo en mole"))
    await click(button("Pedir para llevar"))
    expect(localStorage.getItem(MENU_DIA_KEY)).not.toBeNull()
    await click(button("Aviso de privacidad"))
    await click(button("Borrar mis datos de esta demo"))
    await click(button("Sí, borrar todo"))
    expect(localStorage.getItem(MENU_DIA_KEY)).toBeNull()
  })
})
