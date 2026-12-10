import { TEMAS } from "../lib/tema"
import BotonPliegue from "../../../components/PliegueTema"
import usePliegueTema from "../../../hooks/usePliegueTema"

// Selector propio del taller: cada tema es otro negocio sobre la misma estructura. Desde V4.10.18
// vive en el encabezado, como el de Brío (DEC-042): un botón redondo con el color del taller que
// despliega las dos opciones debajo, a cualquier ancho.
export default function SelectorTema({ tema, onCambiar }) {
  const actual = TEMAS.find((t) => t.id === tema)
  const pliegue = usePliegueTema()
  return (
    <div
      className="t-temas demo-theme-switcher"
      role="group"
      aria-label="Taller de la demo"
      {...pliegue.raizProps}
    >
      <BotonPliegue
        {...pliegue.botonProps}
        etiqueta="Cambiar de taller"
        nombre={actual.nombre}
        color={actual.color}
      />
      <div className="t-temas-panel">
        <span className="t-temas-nombre" aria-live="polite">
          {actual.nombre}
        </span>
        <div
          {...pliegue.opcionesProps}
          className={`${pliegue.opcionesProps.className} t-temas-botones`}
        >
          {TEMAS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === tema}
              aria-label={`${t.nombre} (${t.detalle.toLowerCase()})`}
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
