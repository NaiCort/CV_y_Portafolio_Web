import { useCallback, useEffect, useState } from "react"
import {
  MENU_DIA_EVENT,
  MENU_DIA_KEY,
  menuDiaReducer,
  restoreMenu,
  serviceDay,
} from "../data/menuDelDia"

// Si el navegador no deja guardar, el menú vive solo en esta página.
let enMemoria = null
function leer() {
  try {
    return restoreMenu(localStorage.getItem(MENU_DIA_KEY))
  } catch {
    return enMemoria && enMemoria.day === serviceDay().id ? enMemoria : restoreMenu(null)
  }
}
function guardar(menu) {
  enMemoria = menu
  try {
    localStorage.setItem(MENU_DIA_KEY, JSON.stringify(menu))
  } catch {
    /* Sin almacenamiento: queda en memoria. */
  }
}
// Borra el menú del día y los apartados (aviso de privacidad, «Borrar mis datos»).
export function borrarMenuDelDia() {
  enMemoria = null
  try {
    localStorage.removeItem(MENU_DIA_KEY)
  } catch {
    /* Nada que borrar. */
  }
  window.dispatchEvent(new Event(MENU_DIA_EVENT))
}

// Fuente única del menú del día. Cada cambio parte de lo último guardado (otra pestaña pudo
// cambiarlo) y se guarda en el acto. El evento `storage` trae los cambios de otras pestañas: así el
// «se acabó» del modo dueño aparece en vivo en la página del cliente.
export default function useMenuDelDia() {
  const [menu, setMenu] = useState(leer)
  useEffect(() => {
    const recargar = () => setMenu(leer())
    const alGuardar = (event) => {
      if (event.key === null || event.key === MENU_DIA_KEY) recargar()
    }
    window.addEventListener("storage", alGuardar)
    window.addEventListener(MENU_DIA_EVENT, recargar)
    window.addEventListener("focus", recargar)
    return () => {
      window.removeEventListener("storage", alGuardar)
      window.removeEventListener(MENU_DIA_EVENT, recargar)
      window.removeEventListener("focus", recargar)
    }
  }, [])
  const cambiar = useCallback((action) => {
    const actual = leer()
    const siguiente = menuDiaReducer(actual, action)
    if (siguiente !== actual) guardar(siguiente)
    setMenu(siguiente)
    return siguiente
  }, [])
  return [menu, cambiar]
}
