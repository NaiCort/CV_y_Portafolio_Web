import { useEffect, useId, useRef, useState } from "react"

// Estado del selector de tema plegado en el teléfono (V4.12.1, src/components/PliegueTema.jsx).
export default function usePliegueTema() {
  const [abierto, setAbierto] = useState(false)
  const raiz = useRef(null)
  const boton = useRef(null)
  const id = useId()

  useEffect(() => {
    if (!abierto) return
    const fuera = (evento) => {
      if (!raiz.current?.contains(evento.target)) setAbierto(false)
    }
    document.addEventListener("pointerdown", fuera)
    return () => document.removeEventListener("pointerdown", fuera)
  }, [abierto])

  return {
    abierto,
    cerrar: () => setAbierto(false),
    raizProps: {
      ref: raiz,
      "data-abierto": abierto ? "" : undefined,
      onKeyDown: (evento) => {
        if (evento.key !== "Escape" || !abierto) return
        setAbierto(false)
        boton.current?.focus()
      },
    },
    opcionesProps: { id: `${id}-opciones`, className: "demo-tema-opciones" },
    botonProps: {
      ref: boton,
      abierto,
      controla: `${id}-opciones`,
      onAlternar: () => setAbierto((a) => !a),
    },
  }
}
