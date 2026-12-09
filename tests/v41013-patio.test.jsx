import { afterEach, describe, expect, it, vi } from "vitest"
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom"

// V4.10.13: el archivo de calendario se captura en vez de descargarse (jsdom no descarga).
const ics = vi.hoisted(() => ({ ultimo: null }))
vi.mock("../src/lib/ics", async (original) => ({
  ...(await original()),
  descargarIcs: (nombre, contenido) => {
    ics.ultimo = { nombre, contenido }
    return true
  },
}))

import RestauranteApp from "../src/giros/restaurante/RestauranteApp"
import RestaurantProvider from "../src/giros/restaurante/state/RestaurantProvider"
import TrackingPanel from "../src/giros/restaurante/components/TrackingPanel"
import { medirFoto, volarAlPedido } from "../src/giros/restaurante/components/vuelo"
import { menuForPoint } from "../src/giros/restaurante/data/menu"
import { allergens, findProduct } from "../src/giros/restaurante/data/order"
import { instantInZone, OCCASIONS } from "../src/giros/restaurante/data/reservation"
import {
  createVisit,
  initialState,
  restaurantReducer,
  restoreState,
  serializeState,
  STORAGE_KEY,
} from "../src/giros/restaurante/state/model"
import { advance, button, click, enter, render } from "./helpers"

const NOW = Date.parse("2026-10-16T18:00:00Z")
const stored = () => restoreState(localStorage.getItem(STORAGE_KEY), Date.now())
function Ruta() {
  const location = useLocation()
  return <output data-testid="ruta">{location.pathname + location.search}</output>
}
const app = (url) => (
  <MemoryRouter initialEntries={[url]}>
    <RestaurantProvider>
      <Ruta />
      <Routes>
        <Route path="/restaurante/*" element={<RestauranteApp />} />
      </Routes>
    </RestaurantProvider>
  </MemoryRouter>
)
const ruta = () => document.querySelector('[data-testid="ruta"]').textContent
// Un pedido terminado en el perfil de ejemplo: dos pastas y una limonada.
function conHistorial() {
  let state = restaurantReducer(initialState(), { type: "member", member: true })
  state = restaurantReducer(state, { type: "start", visit: createVisit("pickup", 2, NOW) })
  for (const [productId, quantity] of [
    ["pasta", 2],
    ["limonada", 1],
  ])
    state = restaurantReducer(state, { type: "cart", action: { type: "add", productId, quantity } })
  state = restaurantReducer(state, {
    type: "confirm-order",
    id: "P12-V41013-A",
    now: NOW,
    name: "Alex Demo",
    payment: "cash",
  })
  state = restaurantReducer(state, { type: "tick", now: NOW + 30_000 })
  return restaurantReducer(state, { type: "complete", now: NOW + 31_000 })
}

afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
  ics.ultimo = null
})

describe("V4.10.13 · Patio 12: barra de servicio y carta", () => {
  it("la barra de servicio son dos chips con nombre fijo que contiene su texto visible", async () => {
    await render(app("/restaurante"))
    const chips = [...document.querySelectorAll(".r-service-chips .r-chip")]
    expect(chips.map((chip) => chip.getAttribute("aria-label"))).toEqual([
      "Local simulado CDMX · Chapultepec, cambiar local",
      "Modalidad Cómo pedir, cambiar modalidad",
    ])
    for (const chip of chips) {
      const visible = chip.querySelector("strong").textContent
      expect(chip.getAttribute("aria-label")).toContain(visible)
    }
    await click(chips[1])
    expect(document.querySelector("dialog")).toBeTruthy()
  })
  it("las categorías son chips de un grupo: marcan la elegida y filtran la carta", async () => {
    await render(app("/restaurante/carta"))
    const grupo = document.querySelector('.r-category-chips[role="group"]')
    expect(grupo.getAttribute("aria-label")).toBe("Categoría de la carta")
    expect(document.querySelector('select[aria-label="Categoría de la carta"]')).toBeNull()
    await click(button("Postres", grupo))
    expect(button("Postres", grupo).getAttribute("aria-pressed")).toBe("true")
    expect(button("Todo", grupo).getAttribute("aria-pressed")).toBe("false")
    const postres = menuForPoint("chapultepec").filter((item) => item.category === "Postres")
    expect(document.querySelectorAll(".r-menu-item")).toHaveLength(postres.length)
    expect(ruta()).toContain("Postres")
  })
  it("«Evitar» quita los platos con ese alérgeno, lo guarda en la dirección y avisa del contacto cruzado", async () => {
    await render(app("/restaurante/carta"))
    const evitar = document.querySelector('select[aria-label="Evitar"]')
    expect([...evitar.options].map((option) => option.textContent)).toEqual([
      "Nada en particular",
      "Leche",
      "Huevo",
      "Trigo",
    ])
    expect(document.querySelector(".r-avoid-note")).toBeNull()
    await enter(evitar, "Leche")
    expect(ruta()).toContain("evitar=Leche")
    const nombres = [...document.querySelectorAll(".r-menu-item h3, .r-menu-item h2")].map((node) =>
      node.textContent.trim(),
    )
    const esperados = menuForPoint("chapultepec").filter(
      (item) => !allergens(item).split(", ").includes("Leche"),
    )
    expect(document.querySelectorAll(".r-menu-item")).toHaveLength(esperados.length)
    expect(nombres.some((nombre) => nombre.includes("Queso al horno"))).toBe(false)
    expect(document.querySelector(".r-avoid-note").textContent).toContain(
      "confirma con el local antes de pedir",
    )
  })
  it("una dirección con un alérgeno que no está en la lista se ignora", async () => {
    await render(app("/restaurante/carta?evitar=Cacahuate"))
    expect(document.querySelector('select[aria-label="Evitar"]').value).toBe("")
    expect(document.querySelector(".r-avoid-note")).toBeNull()
  })
})

describe("V4.10.13 · Patio 12: «Pedir lo mismo»", () => {
  it("un invitado sin historial no ve la tarjeta", async () => {
    await render(app("/restaurante"))
    expect(document.querySelector(".r-repeat")).toBeNull()
  })
  it("el perfil con un pedido terminado lo resume y lo vuelve a poner en el pedido", async () => {
    vi.useFakeTimers()
    vi.setSystemTime(NOW + 40_000)
    localStorage.setItem(STORAGE_KEY, serializeState(conHistorial()))
    await render(app("/restaurante"))
    const tarjeta = document.querySelector(".r-repeat")
    expect(tarjeta.textContent).toContain("¿Lo de la vez pasada?")
    expect(tarjeta.textContent).toContain(`${findProduct("pasta").name} × 2`)
    expect(tarjeta.textContent).toContain(`${findProduct("limonada").name} × 1`)
    await click(button("Pedir lo mismo", tarjeta))
    const state = stored()
    expect(state.visit.mode).toBe("pickup")
    expect(state.cart.map((row) => [row.productId, row.quantity])).toEqual([
      ["pasta", 2],
      ["limonada", 1],
    ])
    expect(ruta()).toBe("/restaurante/pedido")
  })
})

describe("V4.10.13 · Patio 12: reserva", () => {
  it("convierte la hora del local a UTC según su zona, con horario de verano", () => {
    expect(instantInZone("2026-12-10", "19:00", "America/Mexico_City").toISOString()).toBe(
      "2026-12-11T01:00:00.000Z",
    )
    expect(instantInZone("2026-07-10", "19:00", "America/Los_Angeles").toISOString()).toBe(
      "2026-07-11T02:00:00.000Z",
    )
    expect(instantInZone("2026-12-10", "13:30", "America/Tijuana").toISOString()).toBe(
      "2026-12-10T21:30:00.000Z",
    )
  })
  it("la ocasión es opcional, aparece en la confirmación y el .ics lleva la hora del local", async () => {
    vi.useFakeTimers()
    vi.setSystemTime(NOW)
    await render(app("/restaurante"))
    await click(button("Reservar mesa"))
    const dialogo = () => document.querySelector("dialog")
    const fecha = dialogo().querySelector('select[aria-label="Fecha de ejemplo"]')
    await enter(fecha, fecha.options[1].value)
    await click(button("Ver horarios", dialogo()))
    const hora = [...dialogo().querySelectorAll(".r-time")].find((node) => !node.disabled)
    await click(hora)
    await enter(dialogo().querySelector(".r-field input"), "Alex Demo")
    const ocasion = [...dialogo().querySelectorAll("select")].find((node) =>
      node.closest("label").textContent.includes("Ocasión (opcional)"),
    )
    expect([...ocasion.options].map((option) => option.textContent)).toEqual([
      "Ninguna en especial",
      ...OCCASIONS,
    ])
    await enter(ocasion, "Aniversario")
    await click(button("Simular reserva", dialogo()))
    await advance(800)
    expect(dialogo().textContent).toContain("Aniversario")
    await click(button("Agregar a mi calendario", dialogo()))
    expect(ics.ultimo.nombre).toBe("reserva-patio-12")
    const [horas, minutos] = hora.firstChild.textContent.trim().split(":")
    const esperado = instantInZone(fecha.value, `${horas}:${minutos}`, "America/Mexico_City")
    const utc = esperado.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"
    // RFC 5545 dobla las líneas de más de 75 octetos; se desdoblan para leerlas.
    const texto = ics.ultimo.contenido.replace(/\r\n /g, "")
    expect(texto).toContain(`DTSTART:${utc}`)
    expect(texto).toContain("No es una reserva real")
    expect(texto).toContain("aniversario")
  })
})

describe("V4.10.13 · Patio 12: movimiento", () => {
  const caja = (left, top, width, height) => ({
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
  })
  it("sin foto, con movimiento reducido o sin Web Animations no hay vuelo", () => {
    expect(medirFoto(null)).toBeNull()
    expect(volarAlPedido(null, document.body)).toBeNull()
    const foto = document.createElement("img")
    // jsdom no mide: la foto y el botón miden cero, así que no hay de dónde salir.
    expect(medirFoto(foto, document.createElement("button"))).toBeNull()
  })
  it("si la foto quedó fuera de la vista, el plato sale del botón pulsado como miniatura 4:3", () => {
    const foto = document.createElement("img"),
      boton = document.createElement("button")
    foto.src = "/restaurante/pasta.webp"
    foto.getBoundingClientRect = () => caja(20, -900, 320, 240)
    boton.getBoundingClientRect = () => caja(20, 700, 300, 48)
    expect(medirFoto(foto, boton)).toMatchObject({ left: 122, top: 688, width: 96, height: 72 })
    foto.getBoundingClientRect = () => caja(20, 100, 320, 240)
    expect(medirFoto(foto, boton)).toMatchObject({ left: 20, top: 100, width: 320 })
  })
  it("la copia vuela solo con transform y opacity, oculta a lectores, y se retira al aterrizar", async () => {
    let terminar
    const animate = vi.fn(function () {
      return { finished: new Promise((resolve) => (terminar = resolve)) }
    })
    const original = HTMLElement.prototype.animate
    HTMLElement.prototype.animate = animate
    try {
      const destino = document.createElement("button")
      destino.getBoundingClientRect = () => caja(300, 20, 80, 44)
      const vuelo = volarAlPedido(
        { src: "/restaurante/pasta.webp", left: 20, top: 400, width: 320, height: 240 },
        destino,
      )
      const copia = document.querySelector(".r-vuelo")
      expect(copia.getAttribute("aria-hidden")).toBe("true")
      expect(copia.alt).toBe("")
      const [cuadros, opciones] = animate.mock.calls[0]
      for (const cuadro of cuadros)
        expect(
          Object.keys(cuadro)
            .filter((key) => key !== "offset")
            .sort(),
        ).toEqual(["opacity", "transform"])
      expect(opciones.duration).toBeLessThanOrEqual(600)
      terminar()
      await vuelo
      expect(document.querySelector(".r-vuelo")).toBeNull()
    } finally {
      HTMLElement.prototype.animate = original
    }
  })
  it("en el seguimiento, solo estrena palomita la etapa que se cumple con el panel abierto", async () => {
    vi.useFakeTimers()
    vi.setSystemTime(NOW)
    let state = restaurantReducer(initialState(), {
      type: "start",
      visit: createVisit("pickup", 2, NOW),
    })
    state = restaurantReducer(state, {
      type: "cart",
      action: { type: "add", productId: "pasta", quantity: 1 },
    })
    state = restaurantReducer(state, {
      type: "confirm-order",
      id: "P12-V41013-B",
      now: NOW,
      name: "Alex Demo",
      payment: "cash",
    })
    localStorage.setItem(STORAGE_KEY, serializeState(state))
    await render(
      <MemoryRouter initialEntries={["/restaurante/seguimiento"]}>
        <RestaurantProvider>
          <TrackingPanel embedded onClose={() => {}} onMenu={() => {}} onProfile={() => {}} />
        </RestaurantProvider>
      </MemoryRouter>,
    )
    const pasos = () => [...document.querySelectorAll(".r-tracking-steps li")]
    expect(pasos().map((li) => li.className)).toEqual(["is-done", "", ""])
    await advance(31_000)
    expect(pasos().map((li) => li.className)).toEqual(["is-done is-new", "is-done", ""])
  })
})
