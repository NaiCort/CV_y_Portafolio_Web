import { createHash } from "node:crypto"
import { readFileSync, readdirSync } from "node:fs"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import InmobiliariaApp from "../src/giros/inmobiliaria/InmobiliariaApp"
import SILUETAS from "../src/giros/inmobiliaria/data/siluetas.json"
import {
  CUARTOS,
  NUCLEO,
  PISOS,
  TIPOS,
  UNIDADES,
  superficie,
  tiposDelPiso,
} from "../src/giros/inmobiliaria/data/torre"
import {
  APARTADOS_KEY,
  ESTADO_INICIAL,
  cargarApartados,
  estadoDe,
  resumenPiso,
} from "../src/giros/inmobiliaria/lib/inventario"
import { PLANES, calcularPlan } from "../src/giros/inmobiliaria/lib/pagos"
import { proximosDias } from "../src/giros/inmobiliaria/lib/visita"
import { DEMOS } from "../src/data/demos"
import { PUNTOS_DE_PARTIDA } from "../src/data/catalogo"
import { advance, button, click, enter, render } from "./helpers"

// V4.12.0: Celosía, showroom inmobiliario (DEC-034 a DEC-037, docs/FICHA_INMOBILIARIA.md).
const montar = (path = "/inmobiliaria") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/inmobiliaria/*" element={<InmobiliariaApp />} />
        <Route path="/cotizador" element={<p>Cotizador</p>} />
      </Routes>
    </MemoryRouter>,
  )
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]

beforeEach(() => localStorage.clear())
afterEach(() => vi.useRealTimers())

describe("V4.12.0: datos de la torre", () => {
  it("cada piso se reparte completo entre departamentos y núcleo, sin huecos", () => {
    const planta = 24 * 18
    for (const piso of PISOS) {
      const suma = tiposDelPiso(piso).reduce((s, t) => s + superficie(TIPOS[t].poligono), 0)
      expect(suma + superficie(NUCLEO), `piso ${piso}`).toBe(planta)
    }
    expect(UNIDADES).toHaveLength(44)
    expect(new Set(UNIDADES.map((u) => u.id)).size).toBe(44)
  })

  it("el precio sube con el piso para el mismo tipo", () => {
    const tipoA = UNIDADES.filter((u) => u.tipo === "A")
    for (let i = 1; i < tipoA.length; i++)
      expect(tipoA[i].precio).toBeGreaterThan(tipoA[i - 1].precio)
  })

  it("hay una silueta por piso en cada una de las 24 vistas, y su imagen existe", () => {
    expect(SILUETAS.vistas).toHaveLength(24)
    SILUETAS.vistas.forEach((v, i) => {
      for (const piso of PISOS) expect(v[piso], `vista ${i} piso ${piso}`).toMatch(/^[\d., ]+$/)
      const archivo = `public/inmobiliaria/torre/vista-${String(i).padStart(2, "0")}.webp`
      expect(readFileSync(archivo).length, archivo).toBeGreaterThan(1000)
    })
  })

  it("los marcadores del recorrido llevan a cuartos que existen y sus panoramas están", () => {
    const ids = CUARTOS.map((c) => c.id)
    for (const c of CUARTOS) {
      for (const e of c.enlaces) expect(ids).toContain(e.a)
      for (const ancho of [2048, 4096])
        expect(
          readFileSync(`public/inmobiliaria/panoramas/${c.archivo}-${ancho}.webp`).length,
        ).toBeGreaterThan(1000)
    }
  })
})

describe("V4.12.0: registro de medios", () => {
  it("cada imagen de la torre y de los recorridos está registrada con su huella", () => {
    const registro = JSON.parse(readFileSync("public/inmobiliaria/medios-origen.json", "utf8"))
    const porArchivo = new Map(registro.map((m) => [m.archivo, m]))
    for (const carpeta of ["torre", "panoramas"])
      for (const nombre of readdirSync(`public/inmobiliaria/${carpeta}`)) {
        const ruta = `/inmobiliaria/${carpeta}/${nombre}`
        const huella = createHash("sha256")
          .update(readFileSync(`public${ruta}`))
          .digest("hex")
        expect(porArchivo.get(ruta)?.sha256, ruta).toBe(huella)
      }
    const panoramas = registro.filter((m) => m.pagina?.startsWith("https://polyhaven.com/a/"))
    expect(panoramas).toHaveLength(3)
    for (const p of panoramas) expect(p.licencia).toMatch(/^CC0/)
  })
})

describe("V4.12.0: inventario simulado", () => {
  it("es estable y cada piso tiene al menos un departamento disponible", () => {
    expect(Object.keys(ESTADO_INICIAL)).toHaveLength(44)
    for (const piso of PISOS)
      expect(resumenPiso(piso).disponibles, `piso ${piso}`).toBeGreaterThan(0)
    const estados = new Set(Object.values(ESTADO_INICIAL))
    expect([...estados].sort()).toEqual(["apartado", "disponible", "vendido"])
  })

  it("lo apartado en el navegador se ve como «tuyo» y un dato dañado no rompe nada", () => {
    const libre = UNIDADES.find((u) => ESTADO_INICIAL[u.id] === "disponible")
    expect(estadoDe(libre.id, { [libre.id]: { folio: "x" } })).toBe("tuyo")
    localStorage.setItem(APARTADOS_KEY, "[1,2]")
    expect(cargarApartados(localStorage)).toEqual({})
    localStorage.setItem(APARTADOS_KEY, "{roto")
    expect(cargarApartados(localStorage)).toEqual({})
  })
})

describe("V4.12.0: plan de pagos", () => {
  it("las partes suman exacto el precio final en cada esquema", () => {
    for (const plan of PLANES) {
      const r = calcularPlan(3_873_000, plan.id)
      expect(r.enganche + r.obra + r.saldo, plan.id).toBe(r.precio)
      expect(r.precio + r.descuento).toBe(3_873_000)
      if (r.meses) expect(r.mensualidad * (r.meses - 1) + r.ultima).toBe(r.obra)
      expect(r.alFirmar).toBe(r.enganche - r.apartado)
    }
    const contado = calcularPlan(1_000_000, "contado")
    expect([contado.meses, contado.saldo, contado.precio]).toEqual([0, 0, 900_000])
  })

  it("la visita ofrece seis días a partir de mañana, sin domingos", () => {
    const dias = proximosDias(new Date(2026, 11, 5)) // sábado
    expect(dias).toHaveLength(6)
    expect(dias[0].getDate()).toBe(7) // el domingo 6 se salta
    expect(dias.some((d) => d.getDay() === 0)).toBe(false)
  })
})

describe("V4.12.0: catálogo y cotizador", () => {
  it("Celosía está en el catálogo, con miniatura, punto de partida y ruta", () => {
    const demo = DEMOS.find((d) => d.id === "celosia")
    expect(demo).toMatchObject({ ruta: "/inmobiliaria", estado: "disponible", version: "V4.12.0" })
    expect(readFileSync("public/cv/demos/celosia.webp").length).toBeGreaterThan(1000)
    expect(PUNTOS_DE_PARTIDA.celosia.categoria).toBe("varias")
    expect(readFileSync("src/rutasDemo.js", "utf8")).toContain('"/inmobiliaria"')
  })
})

describe("V4.12.0: portada", () => {
  it("abre con un solo h1, metadatos propios y la llamada comercial real", async () => {
    const { container } = await montar()
    expect(container.querySelectorAll("h1")).toHaveLength(1)
    expect($("h1").textContent).toBe("Celosía")
    expect(document.title).toMatch(/^Torre en preventa — Celosía/)
    expect(container.querySelector('a[href="#"]')).toBeNull()
    expect($('a[href="/cotizador?demo=celosia"]').textContent).toBe("Cotiza un sitio como este")
    expect($('#trabajemos-juntos a[href^="https://wa.me/"]')).toBeTruthy()
  })

  it("la torre gira con el control y un piso elegido muestra su ficha con enlace", async () => {
    await montar()
    const img = $(".cel-torre img")
    expect(img.getAttribute("src")).toBe("/inmobiliaria/torre/vista-00.webp")
    await click(button("Girar la torre a la derecha"))
    expect(img.getAttribute("src")).toBe("/inmobiliaria/torre/vista-01.webp")
    await enter($(".cel-giro input"), "12")
    expect(img.getAttribute("src")).toBe("/inmobiliaria/torre/vista-12.webp")
    const piso7 = $$(".cel-pisos button").find((b) => b.textContent.startsWith("Piso 7"))
    await click(piso7)
    expect(piso7.getAttribute("aria-pressed")).toBe("true")
    expect($('polygon[data-piso="7"]').getAttribute("class")).toBe("activa")
    expect($('.cel-ficha-piso a[href="/inmobiliaria/piso/7"]')).toBeTruthy()
  })
})

describe("V4.12.0: piso y departamento", () => {
  it("el piso lista sus departamentos con enlace y estado; un piso que no existe vuelve a la torre", async () => {
    await montar("/inmobiliaria/piso/5")
    expect($("h1").textContent).toBe("Piso 5")
    expect(document.title).toMatch(/^Piso 5 — Celosía/)
    expect($$('.cel-plano a[href^="/inmobiliaria/depa/5"]')).toHaveLength(4)
    expect($$(".cel-tabla tbody tr")).toHaveLength(4)
    await montar("/inmobiliaria/piso/99")
    expect($$("h1").map((h) => h.textContent)).toContain("Celosía")
  })

  it("apartar pasa por los cinco estados y se guarda solo en el navegador", async () => {
    vi.useFakeTimers()
    const libre = UNIDADES.find((u) => ESTADO_INICIAL[u.id] === "disponible")
    await montar(`/inmobiliaria/depa/${libre.id}`)
    expect($("h1").textContent).toBe(`Departamento ${libre.id}`)
    await click(button("Apartar este departamento"))
    expect($("#cel-apartar").parentElement.textContent).toContain("Es una simulación")
    await click(button("Confirmar el apartado simulado"))
    expect($('[role="status"]').textContent).toContain("Apartando")
    await advance(1300)
    expect($("#cel-apartar").parentElement.textContent).toMatch(/Listo: apartaste/)
    const guardado = JSON.parse(localStorage.getItem(APARTADOS_KEY))
    expect(Object.keys(guardado)).toEqual([libre.id])
    expect(guardado[libre.id].folio).toMatch(new RegExp(`^CEL-${libre.id}-\\d{4}$`))
    expect($(".cel-estado").textContent).toBe("Apartado por ti")
    await click(button("Cancelar el apartado"))
    expect($("#cel-apartar").parentElement.textContent).toContain("Cancelaste el apartado")
    expect(JSON.parse(localStorage.getItem(APARTADOS_KEY))).toEqual({})
  })

  it("un departamento vendido no se puede apartar ni muestra plan de pagos", async () => {
    const vendido = UNIDADES.find((u) => ESTADO_INICIAL[u.id] === "vendido")
    await montar(`/inmobiliaria/depa/${vendido.id}`)
    expect($(".cel-precio").textContent).toBe("Vendido")
    expect($("#cel-pagos-titulo")).toBeNull()
    expect($("#cel-apartar").parentElement.textContent).toContain("no se puede apartar")
  })

  it("el recorrido 360° avisa y ofrece la imagen plana si el navegador no tiene WebGL", async () => {
    const libre = UNIDADES.find((u) => ESTADO_INICIAL[u.id] === "disponible")
    await montar(`/inmobiliaria/depa/${libre.id}`)
    expect($(".cel-recorrido").textContent).toContain("Interior de referencia")
    await click(button("Abrir el recorrido 360°"))
    expect($('.cel-recorrido [role="alert"]').textContent).toContain("WebGL")
    expect($(".cel-recorrido [role='alert'] a").getAttribute("href")).toMatch(
      /^\/inmobiliaria\/panoramas\/cocina-\d+\.webp$/,
    )
  })

  it("la visita a la sala de ventas pide hora antes de agendar y se puede cancelar", async () => {
    vi.useFakeTimers()
    const libre = UNIDADES.find((u) => ESTADO_INICIAL[u.id] === "disponible")
    await montar(`/inmobiliaria/depa/${libre.id}`)
    const agendar = button("Elige una hora para agendar")
    expect(agendar.disabled).toBe(true)
    await click($('.cel-horas input[type="radio"]'))
    await click($$(".cel-flujo button").find((b) => b.textContent.startsWith("Agendar el")))
    await advance(1100)
    expect($("#visita").textContent).toContain("Visita agendada (simulada)")
    await click(button("Cancelar la visita"))
    expect($("#visita").textContent).toContain("Visita cancelada")
  })
})
