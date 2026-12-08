import { TEMAS } from "../lib/tema"
import BotonPliegue from "../../../components/PliegueTema"
import usePliegueTema from "../../../hooks/usePliegueTema"

// Selector propio de Brío: dos paletas sobre la misma estructura (docs/FICHA_GIMNASIO.md).
// Desde V4.10.10 vive en el encabezado, plegado en un solo botón a cualquier ancho: flotando en la
// esquina tapaba el disco en el teléfono y la barra de «Natura» en el escritorio. Las opciones se
// despliegan debajo del botón; el nombre del tema sigue anunciándose al cambiar.
export default function SelectorTema({ tema, onCambiar }) {
  const actual = TEMAS.find((t) => t.id === tema)
  const pliegue = usePliegueTema()
  return (
    <div
      className="b-temas demo-theme-switcher"
      role="group"
      aria-label="Tema de color de la demo"
      {...pliegue.raizProps}
    >
      <BotonPliegue
        {...pliegue.botonProps}
        etiqueta="Cambiar tema"
        nombre={actual.nombre}
        color={actual.color}
      />
      <div className="b-temas-panel">
        <span className="b-temas-nombre" aria-live="polite">
          Tema {actual.nombre}
        </span>
        <div
          {...pliegue.opcionesProps}
          className={`${pliegue.opcionesProps.className} b-temas-botones`}
        >
          {TEMAS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === tema}
              aria-label={`Tema ${t.nombre}`}
              onClick={() => {
                pliegue.cerrar()
                onCambiar(t.id)
              }}
            >
              <span style={{ background: t.color }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
