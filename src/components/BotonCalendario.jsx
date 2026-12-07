import { useState } from "react"
import { crearIcs, descargarIcs } from "../lib/ics"

// «Agregar a mi calendario» (V4.12.1): descarga un .ics con aviso una hora antes. `evento` lleva lo
// que pide crearIcs (src/lib/ics.js); `className` es el botón de cada demo.
export default function BotonCalendario({ evento, nombre, className }) {
  const [hecho, setHecho] = useState(false)
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setHecho(descargarIcs(nombre, crearIcs(evento)))}
      >
        Agregar a mi calendario
      </button>
      <span className="sr-only" role="status">
        {hecho ? "Se descargó el archivo para tu calendario." : ""}
      </span>
    </>
  )
}
