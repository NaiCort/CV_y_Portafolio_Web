import { useEffect } from "react"

// Mantiene la pantalla encendida mientras `activa` sea verdadero (Screen Wake Lock), por ejemplo
// mientras corre un temporizador (V4.10.9, Ladera). El navegador suelta el bloqueo al ocultar la
// pestaña, así que se vuelve a pedir al regresar. Si no hay soporte o el navegador lo niega
// (batería baja), no pasa nada. Devuelve si el navegador lo permite.
export default function usePantallaEncendida(activa) {
  const soportado = typeof navigator !== "undefined" && "wakeLock" in navigator
  useEffect(() => {
    if (!activa || !soportado) return undefined
    let bloqueo = null
    let vigente = true
    const pedir = async () => {
      try {
        const nuevo = await navigator.wakeLock.request("screen")
        if (vigente) bloqueo = nuevo
        else nuevo.release().catch(() => {})
      } catch {
        /* Sin permiso para mantenerla encendida: el temporizador sigue igual. */
      }
    }
    const alVolver = () => {
      if (document.visibilityState === "visible" && (!bloqueo || bloqueo.released)) pedir()
    }
    pedir()
    document.addEventListener("visibilitychange", alVolver)
    return () => {
      vigente = false
      document.removeEventListener("visibilitychange", alVolver)
      bloqueo?.release().catch(() => {})
    }
  }, [activa, soportado])
  return soportado
}
