import { useCallback, useEffect, useState } from "react"
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom"
import DemoBanner from "../../components/shared/DemoBanner"
import ComercialCTA from "../../components/shared/ComercialCTA"
import WaterMark from "../../components/WaterMark"
import useFavicon from "../../hooks/useFavicon"
import usePageMetadata from "../../hooks/usePageMetadata"
import Inicio from "./pages/Inicio"
import Piso from "./pages/Piso"
import Departamento from "./pages/Departamento"
import Creditos from "./pages/Creditos"
import { TORRE, unidadPorId } from "./data/torre"
import { cargarApartados, guardarApartados } from "./lib/inventario"
import "./inmobiliaria.css"

// Celosía, showroom inmobiliario (V4.12.0, DEC-034). Ficha: docs/FICHA_INMOBILIARIA.md.

const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function titulo(ruta) {
  if (ruta === "/inmobiliaria") return "Torre en preventa"
  if (ruta === "/inmobiliaria/creditos") return "Créditos"
  const piso = ruta.match(/^\/inmobiliaria\/piso\/(\d+)$/)
  if (piso && Number(piso[1]) >= 1 && Number(piso[1]) <= 12) return `Piso ${piso[1]}`
  const depa = ruta.match(/^\/inmobiliaria\/depa\/([^/]+)$/)
  if (depa && unidadPorId(depa[1])) return `Departamento ${depa[1]}`
  return null
}

export function Logo() {
  return (
    <svg viewBox="0 0 30 24" width="30" height="24" aria-hidden="true" className="cel-logo">
      {[0, 6, 12, 18, 24].map((x) => (
        <rect key={x} x={x} y="0" width="3.2" height="24" rx="0.6" />
      ))}
    </svg>
  )
}

function Guia() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-300">
      <p>
        Celosía es una torre residencial ficticia en preventa en Xalapa. La torre, los precios, el
        avance de obra y el inventario son de ejemplo.
      </p>
      <ul className="list-disc pl-5 space-y-3">
        <li>
          La torre es un render propio hecho con Blender: 24 vistas alrededor de una maqueta. Se
          gira arrastrando, con las flechas o con el control deslizante, y cada piso se puede tocar
          sobre la imagen.
        </li>
        <li>
          El estado de cada departamento (disponible, apartado o vendido) sale de una semilla fija:
          es igual en cada visita y no refleja ventas reales.
        </li>
        <li>
          Los planos se dibujan desde los datos; la superficie de cada departamento se calcula de su
          plano.
        </li>
        <li>
          El recorrido 360° usa panoramas de Poly Haven (CC0) como interior de referencia: no son
          fotos de Celosía. El visor se descarga solo al abrirlo.
        </li>
        <li>
          El plan de pagos es aritmética sin intereses: enganche, mensualidades durante la obra y
          saldo contra entrega. No es una oferta ni un crédito.
        </li>
        <li>
          Apartar y agendar una visita son simulaciones: no piden datos personales y no cobran ni
          envían nada. El apartado se guarda solo en este navegador.
        </li>
      </ul>
      <p>“Contactar” y “Hablemos” abren los canales reales de Ian para consultar un proyecto.</p>
    </div>
  )
}

export default function InmobiliariaApp() {
  useFavicon("/favicons/inmobiliaria.svg")
  const { pathname, hash } = useLocation()
  const ruta = pathname.replace(/\/+$/, "") || "/inmobiliaria"
  usePageMetadata(
    `${titulo(ruta) || "Página no encontrada"} — Celosía, torre residencial en Xalapa · Demo de Ian Aldana Martínez`,
    "Showroom inmobiliario ficticio: torre que gira al arrastrar, pisos y departamentos con disponibilidad simulada, recorrido 360° y plan de pagos de preventa. Portafolio de Ian Aldana Martínez.",
  )

  const [apartados, setApartados] = useState(() => cargarApartados(storage()))
  useEffect(() => guardarApartados(storage(), apartados), [apartados])
  const apartar = useCallback((id, datos) => setApartados((a) => ({ ...a, [id]: datos })), [])
  const cancelar = useCallback(
    (id) =>
      setApartados((a) => {
        const resto = { ...a }
        delete resto[id]
        return resto
      }),
    [],
  )

  useEffect(() => {
    const destino = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (destino) {
      destino.scrollIntoView({ block: "start" })
      const h = destino.querySelector("h2")
      h?.setAttribute("tabindex", "-1")
      h?.focus({ preventScroll: true })
    } else document.querySelector("#contenido h1")?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="cel-root">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <DemoBanner guide={<Guia />} />
      <header className="cel-cab">
        <div className="cel-wrap cel-cab-fila">
          <Link className="cel-marca" to="/inmobiliaria" aria-label="Celosía, inicio">
            <Logo />
            <span>Celosía</span>
          </Link>
          <nav className="cel-nav" aria-label="Secciones de Celosía">
            <Link to="/inmobiliaria" aria-current={ruta === "/inmobiliaria" ? "page" : undefined}>
              Torre
            </Link>
            <Link to="/inmobiliaria#tipos">Tipos</Link>
            <Link to="/inmobiliaria#obra">Avance</Link>
          </nav>
        </div>
      </header>
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route index element={<Inicio apartados={apartados} />} />
          <Route path="piso/:n" element={<Piso apartados={apartados} />} />
          <Route
            path="depa/:id"
            element={
              <Departamento apartados={apartados} onApartar={apartar} onCancelar={cancelar} />
            }
          />
          <Route path="creditos" element={<Creditos />} />
          <Route path="*" element={<Navigate to="/inmobiliaria" replace />} />
        </Routes>
      </main>
      <ComercialCTA
        giro="desarrollo inmobiliario"
        cotizar="celosia"
        accentColor="#E0A458"
        backgroundColor="#15181B"
        textColor="#EEEAE3"
        fontFamily="Celosia Sans, system-ui, sans-serif"
        headingFontFamily="Celosia Sans, system-ui, sans-serif"
        radius={4}
      />
      <footer className="cel-pie">
        <div className="cel-wrap cel-pie-fila">
          <p>
            <b>Celosía</b> · {TORRE.zona} · {TORRE.sala}. Torre ficticia creada para una
            demostración; el apartado de ejemplo se guarda solo en tu navegador.
          </p>
          <Link to="/inmobiliaria/creditos">Créditos</Link>
        </div>
      </footer>
      <WaterMark />
    </div>
  )
}
