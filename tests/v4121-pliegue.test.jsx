import { act } from "react"
import { describe, expect, it, vi } from "vitest"
import ThemeSwitcher from "../src/components/ThemeSwitcher"
import SelectorBrio from "../src/giros/gimnasio/components/SelectorTema"
import SelectorTaller from "../src/giros/taller/components/SelectorTema"
import { button, click, render } from "./helpers"

// V4.12.1: los tres selectores de tema se pliegan en el teléfono en un solo botón. jsdom no aplica
// la media query (la ocultación es de CSS); aquí se prueba el estado: aria-expanded, data-abierto,
// aria-controls, y que se pliegue con Escape, al tocar fuera y al elegir.
const PSICOLOGO = [
  { id: "sala", nombre: "Sala con luz", color: "#c96" },
  { id: "neblina", nombre: "Neblina", color: "#678" },
]

const casos = [
  [
    "Psicólogo",
    (onCambiar) => (
      <ThemeSwitcher themes={PSICOLOGO} activeTheme="sala" onThemeChange={onCambiar} />
    ),
    "Cambiar estilo: Sala con luz",
    "Tema Neblina",
  ],
  [
    "Brío",
    (onCambiar) => <SelectorBrio tema="cobalto" onCambiar={onCambiar} />,
    "Cambiar tema: Cobalto",
    "Tema Distrito",
  ],
  [
    "Taller",
    (onCambiar) => <SelectorTaller tema="rosales" onCambiar={onCambiar} />,
    "Cambiar de taller: Mecánica Rosales",
    "Vértice (multimarca)",
  ],
]

describe.each(casos)("Selector plegado de %s", (_, montar, etiqueta, otro) => {
  it("despliega, se pliega con Escape y al tocar fuera, y al elegir un tema", async () => {
    const onCambiar = vi.fn()
    await render(montar(onCambiar))
    const raiz = document.querySelector(".demo-theme-switcher")
    const pliegue = button(etiqueta)
    const opciones = document.getElementById(pliegue.getAttribute("aria-controls"))
    expect(opciones.classList.contains("demo-tema-opciones")).toBe(true)
    expect(opciones.contains(button(otro))).toBe(true)
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")
    expect(raiz.hasAttribute("data-abierto")).toBe(false)

    await click(pliegue)
    expect(pliegue.getAttribute("aria-expanded")).toBe("true")
    expect(raiz.hasAttribute("data-abierto")).toBe(true)
    await act(async () =>
      raiz.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })),
    )
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")
    expect(document.activeElement).toBe(pliegue)

    await click(pliegue)
    await act(async () =>
      document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })),
    )
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")

    await click(pliegue)
    await click(button(otro))
    expect(onCambiar).toHaveBeenCalledTimes(1)
    expect(pliegue.getAttribute("aria-expanded")).toBe("false")
  })
})
