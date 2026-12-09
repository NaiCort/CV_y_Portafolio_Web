import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react"
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { ShoppingBag } from "lucide-react"
import DemoBanner from "../../components/shared/DemoBanner"
import ComercialCTA from "../../components/shared/ComercialCTA"
import WhatsAppPreview from "../../components/shared/WhatsAppPreview"
import WaterMark from "../../components/WaterMark"
import useFavicon from "../../hooks/useFavicon"
import usePageMetadata from "../../hooks/usePageMetadata"
import useEncabezadoAlBajar from "../../hooks/useEncabezadoAlBajar"
import Inicio from "./pages/Inicio"
import Carta from "./pages/Carta"
import Pedido from "./pages/Pedido"
import Origen from "./pages/Origen"
import Prepara from "./pages/Prepara"
import Visitanos from "./pages/Visitanos"
import Creditos from "./pages/Creditos"
import ItemPanel from "./components/ItemPanel"
import Privacidad from "./components/Privacidad"
import { BOLSA_KEY } from "./state/bolsa"
import { CATA_KEY } from "./state/cata"
import { findItem } from "./data/carta"
import { LOTES } from "./data/lotes"
import { medirCentro, volarAlPedido } from "./components/vuelo"
import { cartCount, load, reducer, save } from "./state/pedido"
import "./cafe.css"

const PAGES = [
  ["/cafe", "Inicio"],
  ["/cafe/carta", "La carta"],
  ["/cafe/origen", "Origen"],
  ["/cafe/prepara", "En casa"],
  ["/cafe/visitanos", "Visítanos"],
]
const TITLES = Object.fromEntries([
  ...PAGES.slice(0, 3),
  ["/cafe/prepara", "Prepara en casa"],
  ["/cafe/visitanos", "Visítanos"],
  ["/cafe/pedido", "Tu pedido"],
  ["/cafe/creditos", "Créditos"],
])
// Una descripción por página (V4.10.9): la de Inicio es también la de la tarjeta al compartir
// (src/data/compartir.js).
const PORTAFOLIO = "Portafolio de Ian Aldana Martínez."
const DESCRIPTIONS = {
  "/cafe": `Café de especialidad ficticio en Xalapa: lotes de altura con productor, proceso y precio publicados. ${PORTAFOLIO}`,
  "/cafe/carta": `La carta de Ladera: espresso, filtrados y bolsas de café, con leche, shots y molienda a tu gusto, para recoger en barra. ${PORTAFOLIO}`,
  "/cafe/origen": `Cuatro lotes de fincas alrededor de Xalapa: quién los cultivó, a qué altura y cuánto se pagó por kilo. Compara dos y aparta tu bolsa. ${PORTAFOLIO}`,
  "/cafe/prepara": `Recetas de gotero V60, Chemex, prensa francesa y moka, con un temporizador que marca cada vertido. ${PORTAFOLIO}`,
  "/cafe/visitanos": `Horario, cómo llegar, tarjeta de visitas y cata de los sábados de Ladera, café ficticio en Xalapa centro. ${PORTAFOLIO}`,
  "/cafe/pedido": `Pedido para recoger en Ladera: elige la hora y sigue su paso por la barra. Simulado, sin cobro. ${PORTAFOLIO}`,
  "/cafe/creditos": `Fotografías de Wikimedia Commons y tipografías libres de Ladera, con su autor y licencia. ${PORTAFOLIO}`,
}
const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function CafeGuide() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-300">
      <p>
        Ladera es un café de especialidad ficticio con un solo local en Xalapa. Cada lote se
        presenta como una ficha: productor, finca, altitud, proceso, notas de taza y lo que se pagó
        por él.
      </p>
      <ul className="list-disc pl-5 space-y-3">
        <li>
          Productores, fincas, puntajes, precios y horarios son de ejemplo. Los municipios son
          reales y el parque es una referencia geográfica, no un establecimiento.
        </li>
        <li>
          Las curvas de nivel son reales: salen de un modelo de elevación abierto (INEGI y USGS)
          alrededor del pueblo de cada lote, una línea cada 25 metros. La finca es ficticia: el
          cuadro marca un punto de esa ladera a la altitud del lote. Los colores son un guiño al
          tueste.
        </li>
        <li>
          La carta permite armar un pedido para recoger: leche, shots, azúcar y lote del filtrado.
          El pedido no se cobra ni se envía; pasa por la barra en un minuto para mostrar el
          seguimiento, y se conserva en este navegador al recargar.
        </li>
        <li>
          Origen compara dos lotes lado a lado y tiene una suscripción simulada: una bolsa para
          recoger cada una, dos o cuatro semanas, que se pausa o se cancela con un botón.
        </li>
        <li>
          Prepara en casa tiene un temporizador real: cuenta el tiempo, marca cada vertido de la
          receta elegida y, si el navegador lo permite, deja la pantalla encendida. Las recetas son
          orientativas.
        </li>
        <li>
          Visítanos incluye una tarjeta de visitas (cada pedido recogido suma un sello) y la reserva
          de una cata los sábados, que se puede agregar al calendario. Ambas son simuladas y se
          guardan en este navegador.
        </li>
        <li>WhatsApp abre una conversación simulada; no se envía ningún mensaje.</li>
      </ul>
      <p>“Contactar” y “Hablemos” abren los canales reales de Ian para consultar un proyecto.</p>
    </div>
  )
}

export default function CafeApp() {
  useFavicon("/favicons/cafe.svg")
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const [whatsapp, setWhatsapp] = useState(false)
  const [state, dispatch] = useReducer(reducer, undefined, () => load(storage()))
  const [choosing, setChoosing] = useState(null)
  const [notice, setNotice] = useState(null)
  const [privacy, setPrivacy] = useState(false)
  // V4.10.15: el encabezado acompaña al bajar (DEC-044); en el teléfono se esconde al bajar.
  const encabezado = useEncabezadoAlBajar()
  const openPrivacy = () => setPrivacy(true)
  const borrar = () => {
    try {
      window.localStorage.removeItem(CATA_KEY)
      window.localStorage.removeItem(BOLSA_KEY)
    } catch {
      /* Sin almacenamiento no hay nada que borrar. */
    }
    dispatch({ type: "borrar" })
    setPrivacy(false)
    navigate("/cafe")
    setNotice({
      id: Date.now(),
      text: "Se borraron el pedido, la tarjeta de visitas, la reserva y la bolsa de esta demo.",
    })
  }
  useEffect(() => {
    save(storage(), state)
  }, [state])
  // La altura del encabezado (cambia en el teléfono, donde la navegación baja a su propio renglón)
  // la usa el índice de la carta para quedar justo debajo.
  useEffect(() => {
    const barra = encabezado.current
    if (!barra || typeof ResizeObserver === "undefined") return undefined
    const medir = () =>
      barra.parentElement.style.setProperty("--l-encabezado", `${barra.offsetHeight}px`)
    const observador = new ResizeObserver(medir)
    observador.observe(barra)
    return () => observador.disconnect()
  }, [encabezado])
  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(null), 6000)
    return () => clearTimeout(timer)
  }, [notice])
  const active = state.order && state.order.status !== "recogido"
  const count = cartCount(state.cart)
  const choose = (item, initialConfig) => {
    if (active) {
      setNotice({
        id: Date.now(),
        text: "Ya tienes un pedido en la barra. Recógelo antes de empezar otro.",
      })
      return
    }
    setChoosing({ item, initialConfig })
  }
  const add = (line) => {
    // V4.10.15: el botón «Agregar» se mide antes de cerrar el diálogo; la marca vuela al contador
    // cuando la página ya recuperó su lugar (vuelo.js).
    const desde = medirCentro(document.querySelector(".ladera-modal form button[type='submit']"))
    const item = findItem(line.itemId)
    const color = LOTES.find((lote) => lote.id === (line.config?.lote || item.lote))?.color
    dispatch({ type: "add", ...line })
    setChoosing(null)
    requestAnimationFrame(() => volarAlPedido(desde, color))
    setNotice({
      id: Date.now(),
      text: `${item.nombre} agregado a tu pedido.`,
      link: true,
    })
  }
  const ruta = pathname.replace(/\/+$/, "")
  const title = TITLES[ruta]
  usePageMetadata(
    `${title || "Página no encontrada"} — Ladera, café de altura · Demo de Ian Aldana Martínez`,
    DESCRIPTIONS[ruta] || DESCRIPTIONS["/cafe"],
  )
  // V4.10.15: useLayoutEffect y no useEffect, para que la página ya esté en su lugar cuando React
  // toma la foto de «después» de una transición de vista (el relieve que viaja entre Inicio y Origen).
  // Al llegar de otra página el salto al ancla es instantáneo (la transición de vista ya hace el
  // viaje); dentro de la misma página conserva el desplazamiento suave.
  const rutaAnterior = useRef(pathname)
  // V4.10.15: el enlace de la página en la que ya estás la lleva a su inicio, como en cualquier
  // sitio. React Router no lo trata como cambio de ruta, así que aquí se sube a mano: suave, o
  // instantáneo con movimiento reducido, y el foco vuelve al título de la página.
  const alInicio = (destino) => {
    if (pathname.replace(/\/$/, "") !== destino) return
    const reducido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, left: 0, behavior: reducido ? "instant" : "smooth" })
    document.querySelector("#contenido h1")?.focus({ preventScroll: true })
  }
  useLayoutEffect(() => {
    const otraPagina = rutaAnterior.current !== pathname
    rutaAnterior.current = pathname
    if (document.querySelector("dialog[open]")) return
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView({ block: "start", behavior: otraPagina ? "instant" : "auto" })
      const heading = target.querySelector("h2, h3")
      heading?.setAttribute("tabindex", "-1")
      heading?.focus({ preventScroll: true })
    } else document.querySelector("#contenido h1")?.focus({ preventScroll: true })
  }, [pathname, hash])
  return (
    <div className="ladera-root">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <DemoBanner guide={<CafeGuide />} />
      <div ref={encabezado} className="l-header-bar">
        <header className="l-header">
          <Link
            className="l-brand"
            to="/cafe"
            aria-label="Ladera, inicio"
            onClick={() => alInicio("/cafe")}
          >
            <svg viewBox="0 0 32 20" aria-hidden="true">
              <path d="M1 19 C8 15 11 6 16 4 C21 6 24 15 31 19" />
              <path d="M8 19 C12 16 14 11 16 10 C18 11 20 16 24 19" />
            </svg>
            <span>ladera</span>
          </Link>
          <nav aria-label="Navegación de la demo">
            {PAGES.map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={() => alInicio(to)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="l-cart"
            aria-label={active ? "Ver el estado de tu pedido" : `Ver pedido, ${count} productos`}
            onClick={() => {
              alInicio("/cafe/pedido")
              navigate("/cafe/pedido")
            }}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span className="l-cart-label">{active ? "En barra" : "Pedido"}</span>
            {!active && <span className="l-cart-count l-num">{count}</span>}
          </button>
        </header>
      </div>
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route
            index
            element={<Inicio onWhatsApp={() => setWhatsapp(true)} onChoose={choose} />}
          />
          <Route path="carta" element={<Carta onChoose={choose} />} />
          <Route
            path="pedido"
            element={<Pedido state={state} dispatch={dispatch} onPrivacy={openPrivacy} />}
          />
          <Route path="origen" element={<Origen onChoose={choose} onPrivacy={openPrivacy} />} />
          <Route path="prepara" element={<Prepara onChoose={choose} />} />
          <Route path="creditos" element={<Creditos />} />
          <Route
            path="visitanos"
            element={
              <Visitanos
                visitas={state.visitas || 0}
                onWhatsApp={() => setWhatsapp(true)}
                onPrivacy={openPrivacy}
                onCanjear={() => {
                  dispatch({ type: "canjear" })
                  setNotice({
                    id: Date.now(),
                    text: "Bebida de cortesía canjeada. Es una simulación: no hay bebida real.",
                  })
                }}
              />
            }
          />
          <Route path="*" element={<Navigate to="/cafe" replace />} />
        </Routes>
      </main>
      <ComercialCTA
        giro="cafetería"
        cotizar="ladera"
        accentColor="#F7F1E8"
        backgroundColor="#2A1E19"
        textColor="#F7F1E8"
        fontFamily='"Ladera Serif", "Ladera Serif Respaldo", "Ladera Serif Respaldo N", serif'
        headingFontFamily='"Ladera Sans", "Ladera Sans Respaldo", "Ladera Sans Respaldo N", sans-serif'
        radius={2}
      />
      <footer className="l-footer">
        <p>Ladera · café de altura. Negocio ficticio creado para una demostración de portafolio.</p>
        <div className="l-footer-links">
          <Link to="/cafe/creditos">Créditos de fotografías y tipografías</Link>
          <button type="button" className="l-inline-link" onClick={openPrivacy}>
            Aviso de privacidad
          </button>
        </div>
      </footer>
      <div className="l-toast-region" role="status" aria-live="polite">
        {notice && (
          <div key={notice.id} className="l-toast">
            <span>{notice.text}</span>
            {notice.link && pathname !== "/cafe/pedido" && (
              <Link to="/cafe/pedido" onClick={() => setNotice(null)}>
                Ver pedido
              </Link>
            )}
            <button type="button" onClick={() => setNotice(null)}>
              Cerrar aviso
            </button>
          </div>
        )}
      </div>
      {choosing && (
        <ItemPanel
          item={choosing.item}
          initialConfig={choosing.initialConfig}
          onAdd={add}
          onClose={() => setChoosing(null)}
        />
      )}
      <WaterMark />
      {privacy && <Privacidad onClose={() => setPrivacy(false)} onBorrar={borrar} />}
      <WhatsAppPreview
        isOpen={whatsapp}
        onClose={() => setWhatsapp(false)}
        businessName="Ladera"
        fontFamily="Ladera Serif, Georgia, serif"
        radius={2}
        messages={[
          "Hola, ¿qué lote tienen hoy en filtrado?",
          "Hola, ¿venden el café en grano molido para prensa francesa?",
          "Hola, ¿a qué hora abren el domingo?",
        ]}
        autoReply="¡Hola! Hoy tenemos El Encino de Coatepec en espresso y filtrado. Esta respuesta es de ejemplo; no se envió ningún mensaje."
      />
    </div>
  )
}
