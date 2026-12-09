import { useEffect, useRef, useState } from "react"
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom"
import {
  ChevronDown,
  MapPin,
  Menu as MenuIcon,
  ShoppingBag,
  UtensilsCrossed,
  X,
  CheckCircle2,
} from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import DemoBanner from "../../components/shared/DemoBanner"
import Modal from "../../components/shared/Modal"
import ComercialCTA from "../../components/shared/ComercialCTA"
import WaterMark from "../../components/WaterMark"
import WhatsAppPreview from "../../components/shared/WhatsAppPreview"
import useFavicon from "../../hooks/useFavicon"
import usePageMetadata from "../../hooks/usePageMetadata"
import { findProduct, MODES } from "./data/order"
import { availableAt, menuForPoint } from "./data/menu"
import { DEFAULT_POINT, POINTS, findPoint, localLabel, parseEntry } from "./data/locations"
import { canOrder, createVisit } from "./state/model"
import { useRestaurant } from "./state/context"
import Inicio from "./pages/Inicio"
import Carta from "./pages/Carta"
import Locales from "./pages/Locales"
import LocalDetalle from "./pages/LocalDetalle"
import Conocenos from "./pages/Conocenos"
import MenuDelDia from "./pages/MenuDelDia"
import MenuDueno from "./pages/MenuDueno"
import { borrarMenuDelDia } from "./hooks/useMenuDelDia"
import ServiceChoice from "./components/ServiceChoice"
import LocalPicker from "./components/LocalPicker"
import ItemPicker from "./components/ItemPicker"
import { abrirConFoto, cerrarConFoto, olvidarFoto } from "./components/fotoCompartida"
import { medirFoto, volarAlPedido } from "./components/vuelo"
import OrderFlow from "./components/OrderFlow"
import TrackingPanel from "./components/TrackingPanel"
import ProfilePanel from "./components/ProfilePanel"
import TableReservation from "./components/TableReservation"
import EntryPanel from "./components/EntryPanel"
import Privacidad from "./components/Privacidad"
import "./restaurante.css"

const LINKS = [
  ["/restaurante", "Inicio"],
  ["/restaurante/carta", "La carta"],
  ["/restaurante/locales", "Locales"],
  ["/restaurante/menu-del-dia", "Menú del día"],
  ["/restaurante/conocenos", "Conócenos"],
]
function RestaurantGuide() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-300">
      <p>
        Patio 12 es un restaurante ficticio. Inicio presenta la marca; La carta reúne{" "}
        {menuForPoint(DEFAULT_POINT).length} opciones por local, organizadas por categorías; Locales
        muestra el mapa y {POINTS.length} fichas en México y Estados Unidos; Conócenos presenta el
        concepto y un equipo de ejemplo.
      </p>
      <ul className="list-disc pl-5 space-y-3">
        <li>
          Una visita nueva comienza en CDMX–Chapultepec. Puedes cambiar el local simulado; el
          carrito se conserva. «Sabores de la región» ofrece una receta diferente en cada local. Si
          llevas una especialidad de otro local, debes quitarla o volver a su local antes de
          confirmar. Los parques son referencias geográficas, nunca establecimientos reales.
        </li>
        <li>
          Elige comer aquí, para llevar o a domicilio desde Inicio. También puedes explorar la carta
          antes de elegir. El QR de mesa representa a alguien ya sentado y evita la espera normal.
        </li>
        <li>
          Personaliza platos, bebidas y combos. Ingredientes, nutrientes, alérgenos, precios y
          horarios son ficticios. Los precios de ejemplo son MXN incluso en los locales de Estados
          Unidos.
        </li>
        <li>
          Pedido y Seguimiento tienen sus propias páginas. El mismo pedido, contador y perfil se
          conservan al navegar o recargar; la visita caduca a las seis horas.
        </li>
        <li>
          Menú del día es la comida corrida del local de Xalapa: un menú a precio fijo que cambia
          cada día, con «se acabó» en vivo. El modo dueño lo edita; ábrelos en dos pestañas para
          verlo. El apartado va aparte del carrito de la carta.
        </li>
        <li>
          El mapa y la ubicación son opcionales. Los QR contienen únicamente punto y mesa; no
          comparten pedidos entre dispositivos.
        </li>
      </ul>
      <p>«Contactar» y «Hablemos» abren los canales reales de Ian para consultar un proyecto.</p>
    </div>
  )
}
// Secciones que entran a la pantalla (V4.10.6, docs/FICHA_RESTAURANTE.md): se asientan desde escala
// 0.95, una sola vez. Solo esperan las que empiezan fuera de la pantalla, así nada parpadea al
// cargar; lo que aparece después (filtros de la carta) se ve de inmediato. Sin IntersectionObserver
// o con movimiento reducido (CSS), todo se ve sin animación.
function useEntradas(pathname) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined
    const nodos = [...document.querySelectorAll(".restaurant-root [data-entra]")].filter(
      (n) => n.getBoundingClientRect().top > window.innerHeight,
    )
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.remove("r-espera")
          observador.unobserve(e.target)
        }),
      { rootMargin: "0px 0px -8% 0px" },
    )
    nodos.forEach((n) => {
      n.classList.add("r-espera")
      observador.observe(n)
    })
    return () => {
      observador.disconnect()
      nodos.forEach((n) => n.classList.remove("r-espera"))
    }
  }, [pathname])
}
export default function RestauranteApp() {
  useFavicon("/favicons/restaurante.svg")
  const { state, dispatch, cartDispatch, storageAvailable } = useRestaurant()
  const { cart, visit, order } = state
  const location = useLocation(),
    navigate = useNavigate()
  const pathname = location.pathname.replace(/\/+$/, "")
  useEntradas(pathname)
  const [params] = useSearchParams()
  const reduced = useReducedMotion()
  const [panel, setPanel] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [product, setProduct] = useState(null)
  const [editing, setEditing] = useState(null)
  const [pendingItem, setPendingItem] = useState(null)
  const [localIntent, setLocalIntent] = useState(null)
  const [reservationPointId, setReservationPointId] = useState(state.pointId)
  const [notice, setNotice] = useState(null)
  const [cartFeedback, setCartFeedback] = useState(0)
  const notify = (message, kind = "info") =>
    setNotice((previous) => ({ message, kind, id: (previous?.id || 0) + 1 }))
  const cartButton = useRef(null),
    lastCarta = useRef("/restaurante/carta")
  const entry = parseEntry(params)
  const locked = !!order && order.status !== "completed"
  const count = cart.reduce((sum, row) => sum + row.quantity, 0)
  const modeText = visit
    ? `${MODES[visit.mode]}${visit.table ? ` · Mesa ${visit.table}` : visit.stage === "waiting" ? " · Esperando mesa" : ""}`
    : "Cómo pedir"
  // Título y descripción propios de cada página (V4.10.6).
  const pages = {
    "/restaurante": [
      "Inicio",
      "Patio 12, cocina de barrio: carta, locales, reservas y pedidos de ejemplo en un restaurante ficticio. Demo del portafolio de Ian Aldana Martínez.",
    ],
    "/restaurante/carta": [
      "La carta",
      `La carta de Patio 12: ${menuForPoint(DEFAULT_POINT).length} opciones por local, búsqueda, preferencias y platos que se personalizan. Restaurante ficticio con precios de ejemplo.`,
    ],
    "/restaurante/locales": [
      "Locales",
      `${POINTS.length} locales simulados de Patio 12 en México y Estados Unidos, con mapa, filtros por país y estado, reserva y pedido.`,
    ],
    "/restaurante/menu-del-dia": [
      "Menú del día",
      "Comida corrida de Patio 12 en Xalapa: menú del día a precio fijo, «se acabó» en vivo y apartado para llevar. Restaurante ficticio con precios de ejemplo.",
    ],
    "/restaurante/menu-del-dia/dueno": [
      "Modo dueño",
      "Modo dueño simulado de la comida corrida de Patio 12: el menú del día se actualiza desde el teléfono y se ve en vivo.",
    ],
    "/restaurante/conocenos": [
      "Conócenos",
      "La idea detrás de Patio 12, sus valores y un equipo de ejemplo. Restaurante ficticio, demo de Ian Aldana Martínez.",
    ],
    "/restaurante/pedido": [
      "Tu pedido",
      "Tu pedido de ejemplo en Patio 12: carrito editable, modalidad, local y confirmación simulada.",
    ],
    "/restaurante/seguimiento": [
      "Seguimiento",
      "Seguimiento de un pedido de ejemplo en Patio 12: preparación, recorrido y entrega con tiempos acelerados.",
    ],
  }
  const detail = findPoint(pathname.split("/").at(-1))
  const [title, description] =
    pages[pathname] ||
    (detail
      ? [
          localLabel(detail.id),
          `${localLabel(detail.id)}: ficha de un local simulado de Patio 12, con mapa, horario de muestra, reserva y pedido.`,
        ]
      : ["Página no encontrada", "Esta página no existe en Patio 12, el restaurante de ejemplo."])
  usePageMetadata(`${title} — Patio 12 · Demo de Ian Aldana Martínez`, description)
  useEffect(() => {
    if (pathname === "/restaurante/carta") lastCarta.current = pathname + location.search
  }, [pathname, location.search])
  useEffect(() => {
    if (!document.querySelector("dialog[open]"))
      document.querySelector("#contenido h1")?.focus({ preventScroll: true })
  }, [location.pathname])
  const follow = () => {
    setPanel(null)
    navigate("/restaurante/seguimiento")
  }
  const close = () => {
    setPanel(null)
    setPendingItem(null)
  }
  // Borra lo que la demo guarda en este navegador (perfil de ejemplo y aviso de privacidad).
  const borrarDatos = () => {
    dispatch({ type: "reset" })
    borrarMenuDelDia()
    close()
    setNotice(null)
    navigate("/restaurante")
  }
  const goToMenu = () => {
    close()
    if (visit?.stage === "seated") dispatch({ type: "acknowledge" })
    navigate(lastCarta.current)
  }
  const choose = (item, row = null) => {
    setProduct(item)
    setEditing(row)
    if (!visit && (!order || order.status === "completed")) {
      setPendingItem({ item, row })
      setPanel("mode")
    } else setPanel("product")
  }
  // V4.10.14: desde la Carta y el Inicio, la foto del plato viaja al diálogo cuando este se abre en
  // el acto; si antes hay que elegir cómo se pide, el diálogo cambia sin transición.
  const chooseFrom = (item, foto) => {
    if (visit || (order && order.status !== "completed")) abrirConFoto(foto, () => choose(item))
    else choose(item)
  }
  const afterMode = (mode) => {
    if (!mode) {
      close()
      return
    }
    if (pendingItem) {
      setProduct(pendingItem.item)
      setEditing(pendingItem.row)
      setPendingItem(null)
      setPanel("product")
    } else {
      setPanel(null)
      navigate(mode === "dine" ? "/restaurante/seguimiento" : lastCarta.current)
    }
  }
  const startMode = (mode) => {
    if (locked) {
      notify(
        `Tu pedido confirmado está en ${localLabel(order.pointId)}. Finaliza ese recorrido para empezar otro.`,
      )
      follow()
      return
    }
    if (visit?.mode !== mode)
      dispatch({
        type: "start",
        visit: createVisit(mode, visit?.people || 2, undefined, state.pointId),
      })
    navigate(mode === "dine" ? "/restaurante/seguimiento" : lastCarta.current)
  }
  const reserve = (id) => {
    setReservationPointId(typeof id === "string" ? id : state.pointId)
    setPanel("reservation")
  }
  const localAction = (id, intent = "select") => {
    if (intent === "reserve") {
      reserve(id)
      return
    }
    if (locked) {
      notify(
        `Tu pedido confirmado conserva ${localLabel(order.pointId)}. Termina ese recorrido antes de pedir en otro local.`,
      )
      follow()
      return
    }
    if (visit?.mode === "dine" && id !== state.pointId) {
      setLocalIntent({ id, intent })
      setPanel("local")
      return
    }
    dispatch({ type: "point", pointId: id })
    if (intent === "order") setPanel("mode")
    else notify(`Local seleccionado: ${localLabel(id)}.`)
  }
  const add = (action) => {
    if (!availableAt(findProduct(action.productId), state.pointId)) {
      notify("Esta especialidad pertenece a otro local. Revisa el local de tu carta.")
      return
    }
    cartDispatch(action)
    olvidarFoto()
    // V4.10.13: la foto vuela al botón «Pedido» y el contador salta al aterrizar. La foto se mide
    // antes de cerrar el diálogo y el botón después (components/vuelo.js). Con movimiento reducido
    // el contador cambia en el acto.
    const origen = reduced
      ? null
      : medirFoto(
          document.querySelector(".restaurant-modal .r-gallery-image"),
          document.activeElement,
        )
    const bump = () => setCartFeedback((value) => value + 1)
    if (!origen) bump()
    notify(`${product.name}: ${editing ? "cambios guardados" : "añadido al pedido"}.`, "success")
    close()
    requestAnimationFrame(() => {
      cartButton.current?.focus({ preventScroll: true })
      if (!origen) return
      const vuelo = volarAlPedido(origen, cartButton.current)
      if (vuelo) vuelo.then(bump)
      else bump()
    })
  }
  // V4.10.13: repetir el último pedido terminado del perfil de ejemplo. Solo entra lo que existe
  // en la carta del local actual; si no hay visita, empieza una con la misma modalidad (comer aquí
  // pasa a «para llevar», porque la mesa necesita su espera).
  const repeatLast = (last) => {
    if (locked) {
      notify(
        `Tu pedido confirmado está en ${localLabel(order.pointId)}. Finaliza ese recorrido para empezar otro.`,
      )
      follow()
      return
    }
    if (visit?.stage === "waiting") {
      notify("Cuando tengas mesa podrás repetir tu pedido.")
      follow()
      return
    }
    const rows = last.rows.filter((row) => availableAt(findProduct(row.productId), state.pointId))
    if (!rows.length) {
      notify("Los platos de tu pedido anterior no están en la carta de este local.")
      return
    }
    const mode = canOrder(state) ? visit.mode : last.mode === "delivery" ? "delivery" : "pickup"
    if (!canOrder(state))
      dispatch({
        type: "start",
        visit: createVisit(mode, visit?.people || 2, undefined, state.pointId),
      })
    rows.forEach((row) =>
      cartDispatch({
        type: "add",
        productId: row.productId,
        config: row.config,
        quantity: row.quantity,
      }),
    )
    setCartFeedback((value) => value + 1)
    const missing = last.rows.length - rows.length
    notify(
      `Tu pedido anterior está en el carrito, ${MODES[mode].toLowerCase()}${missing ? `; ${missing} ${missing === 1 ? "producto no está" : "productos no están"} en este local` : ""}. Revísalo antes de confirmar.`,
      "success",
    )
    navigate("/restaurante/pedido")
  }
  const navLinks = () =>
    LINKS.map(([to, label]) => (
      <NavLink key={to} to={to} end={to === "/restaurante"} onClick={() => setMenuOpen(false)}>
        {label}
      </NavLink>
    ))
  const legacyTracking = params.has("seguimiento") && !entry
  const isTransaction = ["/restaurante/pedido", "/restaurante/seguimiento"].includes(pathname)
  return (
    <div className="restaurant-root">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <DemoBanner guide={<RestaurantGuide />} />
      <nav className="r-nav" aria-label="Navegación de la demo">
        <Link className="r-brand" to="/restaurante" aria-label="Patio 12, inicio">
          <UtensilsCrossed size={23} aria-hidden="true" />
          <span>
            patio <strong>12</strong>
            <small>cocina de barrio</small>
          </span>
        </Link>
        <div className="r-desktop-nav">
          {navLinks()}
          <button type="button" className="r-nav-reserve" onClick={() => reserve()}>
            Reservar mesa
          </button>
        </div>
        <div className="r-nav-actions">
          <button
            type="button"
            ref={cartButton}
            className="r-cart-button"
            aria-label={`Ver pedido, ${count} productos`}
            onClick={() => navigate("/restaurante/pedido")}
          >
            <ShoppingBag size={19} aria-hidden="true" />
            <span className="r-cart-label">Pedido</span>
            <span
              key={cartFeedback}
              className={`r-cart-count${cartFeedback ? " r-cart-updated" : ""}`}
              aria-hidden="true"
            >
              {count}
            </span>
          </button>
          <button
            type="button"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            className="r-mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon size={23} aria-hidden="true" />
          </button>
        </div>
      </nav>
      {/* V4.10.13: barra de servicio compacta. Local y modalidad son dos chips en una sola línea;
          cada uno abre su diálogo. En el teléfono, «Mi perfil» y «Mi seguimiento» pasan al menú
          para que la comida aparezca antes (investigación 05, §4.1). */}
      <div className="r-service-bar">
        <div className="r-service-chips">
          <button
            type="button"
            className="r-chip"
            aria-label={`Local simulado ${localLabel(locked ? order.pointId : state.pointId)}, cambiar local`}
            onClick={() => {
              setLocalIntent(null)
              setPanel("local")
            }}
          >
            <MapPin size={16} aria-hidden="true" />
            <span className="r-chip-text">
              <small>Local simulado</small>
              <strong>{localLabel(locked ? order.pointId : state.pointId)}</strong>
            </span>
            <ChevronDown size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="r-chip"
            aria-label={`Modalidad ${modeText}, cambiar modalidad`}
            onClick={() => {
              setPendingItem(null)
              setPanel("mode")
            }}
          >
            <span className="r-chip-text">
              <small>Modalidad</small>
              <strong>{modeText}</strong>
            </span>
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="r-service-extra">
          <button type="button" className="r-text-button" onClick={() => setPanel("profile")}>
            Mi perfil · demo
          </button>
          {(visit || order) && (
            <Link className="r-text-button" to="/restaurante/seguimiento">
              Mi seguimiento
            </Link>
          )}
        </div>
      </div>
      {!storageAvailable && (
        <p className="r-storage-note" role="status">
          El navegador no permite guardar esta prueba. Funcionará durante esta página; al recargar
          comenzará otra visita.
        </p>
      )}
      {visit?.stage === "seated" &&
        !visit.acknowledged &&
        !order &&
        pathname !== "/restaurante/seguimiento" && (
          <motion.div
            className="r-table-alert"
            initial={reduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.26, ease: "easeOut" }}
            role="status"
          >
            <UtensilsCrossed size={23} aria-hidden="true" />
            <span>
              Tu mesa {visit.table} ya te espera en {localLabel(visit.pointId)}.
            </span>
            <Link className="r-text-button" to="/restaurante/seguimiento">
              Ver mi mesa
            </Link>
            <button
              type="button"
              className="r-text-button"
              onClick={() => dispatch({ type: "acknowledge" })}
            >
              Entendido
            </button>
          </motion.div>
        )}
      <main id="contenido" tabIndex={-1}>
        <div key={pathname} className="r-page-content">
          <Routes>
            <Route
              index
              element={
                legacyTracking ? (
                  <Navigate to="/restaurante/seguimiento" replace />
                ) : (
                  <Inicio
                    onChoose={chooseFrom}
                    onMode={startMode}
                    onReserve={reserve}
                    onLocalOrder={(id) => localAction(id, "order")}
                    onLocalReserve={reserve}
                    onRepeat={repeatLast}
                  />
                )
              }
            />
            <Route
              path="carta"
              element={<Carta onChoose={chooseFrom} onChangeLocal={() => setPanel("local")} />}
            />
            <Route
              path="locales"
              element={
                <Locales onLocalOrder={(id) => localAction(id, "order")} onLocalReserve={reserve} />
              }
            />
            <Route
              path="locales/:pointId"
              element={
                <LocalDetalle
                  onLocalOrder={(id) => localAction(id, "order")}
                  onLocalReserve={reserve}
                  onSelectLocal={(id) => localAction(id)}
                />
              }
            />
            <Route path="conocenos" element={<Conocenos />} />
            <Route path="menu-del-dia" element={<MenuDelDia />} />
            <Route path="menu-del-dia/dueno" element={<MenuDueno />} />
            <Route
              path="pedido"
              element={
                <OrderFlow
                  embedded
                  onMenu={goToMenu}
                  onTracking={follow}
                  onMode={() => setPanel("mode")}
                  onProfile={() => setPanel("profile")}
                  onChangeLocal={() => setPanel("local")}
                  onEdit={(row) => choose(findProduct(row.productId), row)}
                />
              }
            />
            <Route
              path="seguimiento"
              element={
                <TrackingPanel embedded onMenu={goToMenu} onProfile={() => setPanel("profile")} />
              }
            />
            <Route
              path="*"
              element={
                <section className="r-page-section">
                  <h1 tabIndex={-1}>
                    Esta página no está
                    <br />
                    en el patio.
                  </h1>
                  <p className="r-section-intro">
                    Puedes volver a Inicio o seguir explorando la carta. Tu visita se conserva.
                  </p>
                  <Link className="r-button" to="/restaurante">
                    Volver a Inicio
                  </Link>
                </section>
              }
            />
          </Routes>
        </div>
        {!isTransaction && (
          <ComercialCTA
            giro="restaurante"
            cotizar="patio-12"
            accentColor="#edd068"
            backgroundColor="#203b2e"
            textColor="#ffffff"
            fontFamily="var(--r-letra-texto)"
            headingFontFamily="var(--r-letra-titulo)"
            radius={4}
          />
        )}
        <footer className="r-footer">
          <Link to="/restaurante">
            patio <strong>12</strong>
          </Link>
          <p>Restaurante, locales y equipo ficticios · Prototipo de Ian Aldana Martínez</p>
          <div className="r-footer-links">
            <a className="r-text-button" href="/restaurante/creditos-fotos.html">
              Créditos de las fotos
            </a>
            <button type="button" className="r-text-button" onClick={() => setPanel("whatsapp")}>
              WhatsApp · demo
            </button>
            <button type="button" className="r-text-button" onClick={() => setPanel("privacy")}>
              Aviso de privacidad
            </button>
          </div>
        </footer>
      </main>
      <div className="r-announcement" role="status" aria-live="polite" aria-atomic="true">
        {notice && (
          <div key={notice.id} className={`r-notice-card r-notice-${notice.kind}`}>
            {notice.kind === "success" && <CheckCircle2 size={22} aria-hidden="true" />}
            <span>{notice.message}</span>
            <button
              type="button"
              aria-label="Ocultar aviso del pedido"
              onClick={() => setNotice(null)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <WaterMark />
      {menuOpen && (
        <Modal
          title="Menú del restaurante"
          onClose={() => setMenuOpen(false)}
          className="restaurant-modal"
          radius={4}
        >
          <div className="r-mobile-links">
            {navLinks()}
            <button
              type="button"
              className="r-text-button"
              onClick={() => {
                setMenuOpen(false)
                setPanel("profile")
              }}
            >
              Mi perfil · demo
            </button>
            {(visit || order) && (
              <Link
                className="r-text-button"
                to="/restaurante/seguimiento"
                onClick={() => setMenuOpen(false)}
              >
                Mi seguimiento
              </Link>
            )}
            <button
              type="button"
              className="r-button"
              onClick={() => {
                setMenuOpen(false)
                reserve()
              }}
            >
              Reservar mesa
            </button>
          </div>
        </Modal>
      )}
      {panel === "product" && (
        <ItemPicker
          key={editing?.key || product.id}
          product={product}
          cart={cart}
          editing={editing}
          allowed={canOrder(state) && availableAt(product, state.pointId)}
          blockedReason={
            order
              ? "Tu pedido ya está confirmado. Termina su recorrido antes de añadir otro plato."
              : !availableAt(product, state.pointId)
                ? "Esta especialidad pertenece a otro local. Puedes revisar el carrito para quitarla o volver a su local."
                : null
          }
          onWait={
            !availableAt(product, state.pointId)
              ? () => {
                  close()
                  navigate("/restaurante/pedido")
                }
              : follow
          }
          onAdd={add}
          onClose={() => cerrarConFoto(product.id, close)}
        />
      )}
      {panel === "mode" && <ServiceChoice onClose={afterMode} onReservation={() => reserve()} />}
      {panel === "profile" && <ProfilePanel onClose={close} onReset={borrarDatos} />}
      {panel === "reservation" && (
        <TableReservation
          key={reservationPointId}
          pointId={reservationPointId}
          onClose={close}
          onChangeLocal={() => {
            setLocalIntent({ id: reservationPointId, intent: "reserve" })
            setPanel("local")
          }}
        />
      )}
      {panel === "local" && (
        <LocalPicker
          initialId={localIntent?.id}
          independent={localIntent?.intent === "reserve"}
          onClose={() => {
            if (localIntent?.intent === "reserve") setPanel("reservation")
            else close()
            setLocalIntent(null)
          }}
          onSelected={(id) => {
            if (localIntent?.intent === "reserve") {
              setReservationPointId(id)
              setPanel("reservation")
            } else if (localIntent?.intent === "order") setPanel("mode")
            else {
              setPanel(null)
              notify(`Local seleccionado: ${localLabel(id)}.`)
            }
            setLocalIntent(null)
          }}
        />
      )}
      {entry && (
        <EntryPanel
          entry={entry}
          onClose={() => navigate(location.pathname, { replace: true })}
          onStart={(seated) => {
            navigate(seated ? "/restaurante/seguimiento" : "/restaurante", { replace: true })
            setPanel(seated ? null : "mode")
          }}
        />
      )}
      <WhatsAppPreview
        isOpen={panel === "whatsapp"}
        onClose={close}
        businessName="Patio 12"
        fontFamily="var(--r-letra-texto)"
        radius={4}
        messages={[
          "Hola, ¿cómo puedo reservar una mesa?",
          "Hola, ¿puedo pedir para recoger?",
          "Hola, ¿qué opciones vegetarianas tienen?",
        ]}
        autoReply="¡Hola! Explora La carta y Locales para preparar tu visita. Puedes probar una reserva o un pedido. Esta respuesta es de ejemplo."
      />
      {panel === "privacy" && <Privacidad onCerrar={close} onBorrar={borrarDatos} />}
    </div>
  )
}
