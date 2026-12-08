import { TEMAS } from "../data/consultorio"
import BotonPliegue from "../../../components/PliegueTema"
import usePliegueTema from "../../../hooks/usePliegueTema"

// Selector de los tres temas dentro del encabezado (V4.10.11, como Brío en V4.10.10, DEC-042).
// Flotando abajo a la derecha tapaba el párrafo de entrada en el teléfono; con el encabezado que
// acompaña al bajar, el selector sigue a mano sin encimarse con nada. Plegado en un botón con la
// paleta a cualquier ancho; las opciones se despliegan debajo y el nombre del tema se anuncia.
export default function SelectorTema({ tema, onCambiar }) {
  const actual = TEMAS.find((t) => t.id === tema)
  const pliegue = usePliegueTema()
  return (
    <div
      className="p-temas demo-theme-switcher"
      role="group"
      aria-label="Estilo visual de la demo"
      {...pliegue.raizProps}
    >
      <BotonPliegue
        {...pliegue.botonProps}
        etiqueta="Cambiar tema"
        nombre={actual.nombre}
        color={actual.color}
      />
      <div className="p-temas-panel">
        <span className="p-temas-nombre" aria-live="polite">
          Tema {actual.nombre}
        </span>
        <div
          {...pliegue.opcionesProps}
          className={`${pliegue.opcionesProps.className} p-temas-botones`}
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
