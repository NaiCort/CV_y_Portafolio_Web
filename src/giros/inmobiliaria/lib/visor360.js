// Visor 360° (DEC-035): Photo Sphere Viewer y three se cargan solo desde aquí, con import()
// dinámico al abrir el recorrido, para que no pesen en la portada ni en la ruta de la demo. El
// presupuesto mide este trozo aparte (scripts/presupuesto.mjs).
import { Viewer } from "@photo-sphere-viewer/core"
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin"
import "@photo-sphere-viewer/core/index.css"
import "@photo-sphere-viewer/markers-plugin/index.css"

const LANG = {
  zoom: "Acercar o alejar",
  zoomOut: "Alejar",
  zoomIn: "Acercar",
  moveUp: "Mirar arriba",
  moveDown: "Mirar abajo",
  moveLeft: "Mirar a la izquierda",
  moveRight: "Mirar a la derecha",
  description: "Descripción",
  download: "Descargar",
  fullscreen: "Pantalla completa",
  loading: "Cargando…",
  menu: "Menú",
  close: "Cerrar",
  twoFingers: "Usa dos dedos para mover el panorama",
  ctrlZoom: "Usa Ctrl y la rueda para acercar",
  loadError: "No se pudo cargar el panorama",
  webglError: "Este navegador no puede mostrar el recorrido 360°",
  markers: "Marcadores",
  markersList: "Lista de marcadores",
}

// Crea el visor dentro de `contenedor`. `alElegir(id)` recibe el cuarto del marcador tocado.
export function crearVisor(contenedor, { panorama, marcadores, alElegir, movimientoReducido }) {
  const viewer = new Viewer({
    container: contenedor,
    panorama,
    lang: LANG,
    navbar: ["zoom", "move", "fullscreen"],
    defaultZoomLvl: 20,
    mousewheelCtrlKey: true,
    touchmoveTwoFingers: false,
    loadingTxt: LANG.loading,
    moveInertia: !movimientoReducido,
    plugins: [[MarkersPlugin, { markers: marcadores }]],
  })
  const markers = viewer.getPlugin(MarkersPlugin)
  markers.addEventListener("select-marker", ({ marker }) => alElegir(marker.data?.cuarto))
  return {
    async cambiar(nuevo, nuevosMarcadores) {
      markers.clearMarkers()
      await viewer.setPanorama(nuevo, {
        transition: movimientoReducido ? false : { speed: 300, rotation: false },
      })
      markers.setMarkers(nuevosMarcadores)
    },
    destruir: () => viewer.destroy(),
  }
}
