import { LngLatBounds, Marker } from "maplibre-gl"
import { crearMapaBase } from "../../../lib/mapaBase"

// Motor del mapa de Brío. Desde V4.10.10 va sobre el mapa base compartido (src/lib/mapaBase.js,
// DEC-028), como Psicólogo y Patio 12: OpenFreeMap sin clave, controles en español y el estilo
// oscuro corregido para que la consola quede sin advertencias. Se importa en diferido desde
// MapaXalapa. Aquí van solo las marcas de las sucursales.
export function crearMapa(contenedor, { sucursales, elegida, onElegir, onListo, onError }) {
  const limites = new LngLatBounds()
  sucursales.forEach((s) => limites.extend(s.coordenadas))
  // Las etiquetas van a la derecha de cada punto: se deja más margen de ese lado.
  const ancho = contenedor.clientWidth >= 560
  const { map, quitar } = crearMapaBase(contenedor, {
    estilo: "oscuro",
    etiqueta:
      "Mapa de Xalapa con las cinco sucursales ficticias de Brío junto a parques de referencia",
    atribucion: "bottom-left",
    bounds: limites,
    fitBoundsOptions: {
      padding: ancho
        ? { top: 60, bottom: 60, left: 50, right: 140 }
        : { top: 50, bottom: 50, left: 30, right: 110 },
    },
  })
  const marcas = sucursales.map((s) => {
    const boton = document.createElement("button")
    boton.type = "button"
    boton.className = "b-marca"
    boton.innerHTML = '<span class="b-marca-punto" aria-hidden="true"></span>'
    const nombre = document.createElement("span")
    nombre.className = "b-marca-nombre"
    nombre.textContent = s.nombre
    boton.append(nombre)
    boton.setAttribute("aria-label", `Mostrar la sucursal ${s.nombre}`)
    boton.addEventListener("click", () => onElegir(s.id))
    new Marker({ element: boton, anchor: "left", offset: [-9, 0] })
      .setLngLat(s.coordenadas)
      .addTo(map)
    return { id: s.id, boton }
  })
  const marcar = (id) =>
    marcas.forEach((m) => {
      m.boton.classList.toggle("is-on", m.id === id)
      m.boton.setAttribute("aria-pressed", String(m.id === id))
    })
  marcar(elegida)
  map.once("load", () => {
    // En pantallas angostas la atribución empieza plegada; el botón «i» la despliega.
    if (!ancho)
      contenedor
        .querySelector(".maplibregl-compact-show")
        ?.classList.remove("maplibregl-compact-show")
    onListo()
  })
  map.on("error", (evento) => {
    // Un mosaico suelto que falla no tumba el mapa; solo el estilo o el motor.
    if (!map.isStyleLoaded() && !evento?.tile) onError()
  })
  return {
    elegir(id) {
      marcar(id)
      const s = sucursales.find((item) => item.id === id)
      if (!s) return
      // Centra la sucursal elegida; acerca un poco si el mapa está muy alejado. Desde V4.10.16 es un
      // vuelo (flyTo: aleja, cruza y acerca) de 800 ms, para que se lea el recorrido entre dos
      // sucursales; con movimiento reducido, salto directo sin animación.
      const destino = { center: s.coordenadas, zoom: Math.max(map.getZoom(), 13.5) }
      const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      if (quieto) map.jumpTo(destino)
      else map.flyTo({ ...destino, duration: 800, essential: false })
    },
    destruir: quitar,
  }
}
