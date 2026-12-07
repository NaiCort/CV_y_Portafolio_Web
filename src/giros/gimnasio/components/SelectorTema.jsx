import { TEMAS } from "../lib/tema"
import BotonPliegue from "../../../components/PliegueTema"
import usePliegueTema from "../../../hooks/usePliegueTema"

// Selector propio de Brío: dos paletas sobre la misma estructura (docs/FICHA_GIMNASIO.md).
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
      <BotonPliegue
        {...pliegue.botonProps}
        etiqueta="Cambiar tema"
        nombre={actual.nombre}
        color={actual.color}
      />
    </div>
  )
}
