import { Palette, X } from "lucide-react"

// Selector de tema plegado en el teléfono (V4.12.1, DEC-038). En 640 px o menos, los selectores de
// Psicólogo, Brío y Taller tapaban el párrafo de entrada o el disco: ahí quedan como un solo botón
// redondo que despliega las opciones (src/index.css, .demo-tema-pliegue). En pantallas más anchas
// el botón no se muestra y el selector se ve como siempre. Elegir un tema, tocar fuera o pulsar
// Escape lo vuelve a plegar. El estado vive en src/hooks/usePliegueTema.js.

// Botón que pliega y despliega; solo se ve en el teléfono. `nombre` es el tema elegido.
const BotonPliegue = ({ ref, abierto, controla, onAlternar, color, etiqueta, nombre }) => (
  <button
    ref={ref}
    type="button"
    className="demo-tema-pliegue"
    aria-expanded={abierto}
    aria-controls={controla}
    aria-label={`${etiqueta}: ${nombre}`}
    onClick={onAlternar}
  >
    {abierto ? (
      <X size={20} aria-hidden="true" />
    ) : (
      <>
        <Palette size={20} aria-hidden="true" />
        <span
          className="demo-tema-pliegue-color"
          style={{ background: color }}
          aria-hidden="true"
        />
      </>
    )}
  </button>
)
export default BotonPliegue
