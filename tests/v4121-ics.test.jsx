import { afterEach, describe, expect, it, vi } from "vitest"
import { crearIcs, descargarIcs, instanteXalapa } from "../src/lib/ics"
import { crearIcs as icsBrio } from "../src/giros/gimnasio/lib/calendario"
import { crearIcs as icsTaller } from "../src/giros/taller/lib/calendario"
import { diasDisponibles, eventoDeCita } from "../src/giros/psicologo/lib/agenda"
import { eventoDeVisita } from "../src/giros/inmobiliaria/lib/visita"
import Visita from "../src/giros/inmobiliaria/components/Visita"
import { advance, button, click, render } from "./helpers"

// V4.12.1: una sola utilidad .ics (src/lib/ics.js) para todas las demos.
const AHORA = new Date("2026-12-07T12:00:00Z")
const base = {
  marca: "Celosía",
  id: "prueba-1",
  titulo: "Visita; con coma, y punto y coma",
  inicio: new Date("2026-12-08T22:00:00Z"),
  minutos: 60,
  lugar: "Las Ánimas, Xalapa",
  descripcion: `Línea uno\nLínea dos con texto largo para que el renglón pase de 75 bytes y se parta en dos o más partes.`,
  ahora: AHORA,
}

afterEach(() => vi.useRealTimers())

describe("V4.12.1: utilidad .ics común", () => {
  it("la hora de Xalapa es UTC−6 todo el año", () => {
    expect(instanteXalapa(new Date(2026, 11, 8), 16).toISOString()).toBe("2026-12-08T22:00:00.000Z")
    expect(instanteXalapa(new Date(2026, 6, 1), 9, 30).toISOString()).toBe(
      "2026-07-01T15:30:00.000Z",
    )
  })

  it("arma un VEVENT válido: CRLF, escapes, renglones de 75 bytes y aviso una hora antes", () => {
    const ics = crearIcs(base)
    expect(ics.endsWith("\r\n")).toBe(true)
    const lineas = ics.split("\r\n").slice(0, -1)
    expect(lineas[0]).toBe("BEGIN:VCALENDAR")
    expect(lineas).toContain("PRODID:-//Celosía demo//Multiples Demos//ES")
    expect(lineas).toContain("UID:prueba-1@celosia.demo")
    expect(lineas).toContain("DTSTART:20261208T220000Z")
    expect(lineas).toContain("DTEND:20261208T230000Z")
    expect(lineas).toContain("DTSTAMP:20261207T120000Z")
    expect(lineas).toContain("SUMMARY:Visita\\; con coma\\, y punto y coma")
    expect(lineas).toContain("TRIGGER:-PT1H")
    for (const l of lineas) expect(new TextEncoder().encode(l).length).toBeLessThanOrEqual(75)
    expect(ics).toContain("DESCRIPTION:Línea uno\\nLínea dos")
    expect(ics).toContain("\r\n ")
  })

  it("Brío y Taller siguen dando el mismo archivo que antes", () => {
    const evento = { ...base, marca: undefined }
    expect(icsBrio(evento)).toContain("PRODID:-//Brio demo//Multiples Demos//ES")
    expect(icsBrio(evento)).toContain("UID:prueba-1@brio.demo")
    expect(icsTaller(evento)).toContain("PRODID:-//Taller demo//Multiples Demos//ES")
    expect(icsTaller(evento)).toContain("UID:prueba-1@taller.demo")
  })

  it("descarga con un enlace temporal y avisa si el navegador no puede", () => {
    const original = URL.createObjectURL
    URL.createObjectURL = undefined
    expect(descargarIcs("x", "y")).toBe(false)
    URL.createObjectURL = vi.fn(() => "blob:prueba")
    URL.revokeObjectURL = vi.fn()
    const clic = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {})
    expect(descargarIcs("cita", "contenido")).toBe(true)
    expect(clic).toHaveBeenCalledTimes(1)
    expect(document.querySelector('a[download="cita.ics"]')).toBeNull()
    clic.mockRestore()
    URL.createObjectURL = original
  })

  it("Psicólogo: la cita usa la hora del consultorio, sin datos de quien agenda", () => {
    const [dia] = diasDisponibles(new Date(2026, 11, 7))
    const llamada = eventoDeCita({ tipo: "llamada", dia, hora: 16, modalidad: "consultorio" })
    expect(llamada.minutos).toBe(15)
    expect(llamada.titulo).toBe("Llamada previa con Valeria Romero")
    expect(llamada.lugar).toBe("Por teléfono")
    expect(llamada.inicio.toISOString()).toBe("2026-12-08T22:00:00.000Z")
    const sesion = eventoDeCita({ tipo: "primera", dia, hora: 9, modalidad: "linea" })
    expect(sesion.minutos).toBe(50)
    expect(sesion.lugar).toMatch(/En línea/)
    const consultorio = eventoDeCita({ tipo: "primera", dia, hora: 9, modalidad: "consultorio" })
    expect(consultorio.lugar).toMatch(/Calle de ejemplo 12.*ficticio/)
    expect(crearIcs(consultorio)).toContain("UID:primera-2026-12-08-9@psicologo.demo")
  })

  it("Celosía: la visita dura una hora en la sala de ventas", () => {
    const visita = eventoDeVisita({ dia: new Date(2026, 11, 8), hora: "17:30", unidad: "7B" })
    expect(visita.inicio.toISOString()).toBe("2026-12-08T23:30:00.000Z")
    expect(visita.minutos).toBe(60)
    expect(visita.titulo).toBe("Visita a Celosía: departamento 7B")
    expect(visita.lugar).toMatch(/Las Ánimas.*ficticio/)
  })

  it("Celosía: después de agendar se puede agregar la visita al calendario", async () => {
    vi.useFakeTimers()
    URL.createObjectURL = vi.fn(() => "blob:prueba")
    URL.revokeObjectURL = vi.fn()
    const clic = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {})
    await render(<Visita unidad={{ id: "7B" }} />)
    await click(document.querySelector('.cel-horas input[type="radio"]'))
    await click(
      [...document.querySelectorAll(".cel-flujo button")].find((b) =>
        b.textContent.startsWith("Agendar el"),
      ),
    )
    await advance(1100)
    await click(button("Agregar a mi calendario"))
    expect(clic).toHaveBeenCalledTimes(1)
    expect(document.body.textContent).toContain("Se descargó el archivo para tu calendario.")
    clic.mockRestore()
  })
})
