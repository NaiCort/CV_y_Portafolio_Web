import { useEffect, useMemo, useRef, useState } from "react"
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import usePantallaEncendida from "../../../hooks/usePantallaEncendida"
import { clock, curvaPreparacion, estadoCorte, stepIndex } from "../state/guia"
import CortePreparacion from "./CortePreparacion"
import { encenderSonido, sonarPaso } from "./sonido"

// Temporizador de preparación: cuenta de verdad y marca cada vertido. Se monta de nuevo
// al cambiar de método o de tazas, así que su estado pertenece a una sola preparación. Mientras
// corre, la pantalla no se apaga (V4.10.9): las manos están ocupadas con el agua. V4.10.15: el
// corte del método sigue al reloj y, si la persona lo enciende, suena un tono en cada paso.
export default function BrewTimer({ guia, receta, sonido = false, onSonido }) {
  const [accumulated, setAccumulated] = useState(0)
  const [startedAt, setStartedAt] = useState(null)
  const [now, setNow] = useState(() => Date.now())
  const running = startedAt !== null
  const elapsed = Math.min(guia.fin, (accumulated + (running ? now - startedAt : 0)) / 1000)
  const done = elapsed >= guia.fin
  const index = stepIndex(receta.pasos, elapsed)
  const paso = receta.pasos[index]
  const started = running || accumulated > 0
  const resultRef = useRef(null)
  const pantalla = usePantallaEncendida(running && !done)
  const cuadros = useMemo(() => curvaPreparacion(guia, receta), [guia, receta])
  // Antes de iniciar no hay chorro ni fuego: el dibujo muestra lo que hay que tener listo.
  const corte = started
    ? estadoCorte(cuadros, elapsed)
    : { ...cuadros[0], vertiendo: false, fuego: 0 }
  const pasoAnterior = useRef({ index, done })

  useEffect(() => {
    const antes = pasoAnterior.current
    pasoAnterior.current = { index, done }
    if (!sonido || !started) return
    if (done && !antes.done) sonarPaso(true)
    else if (!done && index !== antes.index) sonarPaso()
  }, [index, done, sonido, started])

  useEffect(() => {
    if (!running || done) return undefined
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [running, done])
  useEffect(() => {
    if (done) resultRef.current?.focus({ preventScroll: true })
  }, [done])

  const start = () => {
    const at = Date.now()
    setNow(at)
    setStartedAt(at)
  }
  const pause = () => {
    setAccumulated((value) => value + (Date.now() - startedAt))
    setStartedAt(null)
  }
  const reset = () => {
    setAccumulated(0)
    setStartedAt(null)
  }

  return (
    <div className="l-timer">
      <div className="l-timer-head">
        <div className="l-timer-readout">
          <span role="timer" aria-label={`Tiempo ${clock(elapsed)} de ${clock(guia.fin)}`}>
            <strong className="l-num">{clock(elapsed)}</strong>
            <span className="l-num"> / {clock(guia.fin)}</span>
          </span>
          <span className="l-timer-water">
            {started ? (
              <>
                Agua en total: <strong className="l-num">{paso.agua} g</strong>
              </>
            ) : (
              `Ten listos ${receta.cafe} g de café y ${receta.agua} g de agua.`
            )}
          </span>
        </div>
        <CortePreparacion guia={guia} estado={corte} />
      </div>
      <div className="l-timer-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${elapsed / guia.fin})` }} />
        {receta.pasos.map((step) => (
          <i key={step.at} style={{ left: `${(step.at / guia.fin) * 100}%` }} />
        ))}
      </div>
      <ol className="l-steps">
        {receta.pasos.map((step, i) => (
          <li
            key={step.at}
            className={
              started && (done || i < index)
                ? "is-done"
                : started && i === index
                  ? "is-current"
                  : ""
            }
            aria-current={started && !done && i === index ? "step" : undefined}
          >
            <span className="l-num">{clock(step.at)}</span>
            <span>{step.texto}</span>
          </li>
        ))}
      </ol>
      <p className="l-sr-only" aria-live="polite">
        {started && !done ? `Paso ${index + 1}: ${paso.texto}` : ""}
      </p>
      {done ? (
        <div className="l-timer-done" tabIndex={-1} ref={resultRef}>
          <p>
            <strong>Listo.</strong> Prueba antes de cambiar nada: si sabe amargo o seco, muele más
            grueso; si sabe agrio o aguado, más fino.
          </p>
          <button type="button" className="l-button l-button-line" onClick={reset}>
            <RotateCcw size={17} aria-hidden="true" />
            Preparar otra vez
          </button>
        </div>
      ) : (
        <div className="l-actions">
          {running ? (
            <button type="button" className="l-button l-button-ink" onClick={pause}>
              <Pause size={17} aria-hidden="true" />
              Pausar
            </button>
          ) : (
            <button type="button" className="l-button l-button-ink" onClick={start}>
              <Play size={17} aria-hidden="true" />
              {started ? "Continuar" : "Iniciar temporizador"}
            </button>
          )}
          {started && (
            <button type="button" className="l-button l-button-line" onClick={reset}>
              <RotateCcw size={17} aria-hidden="true" />
              Reiniciar
            </button>
          )}
        </div>
      )}
      {onSonido && (
        <button
          type="button"
          className="l-timer-sound"
          aria-pressed={sonido}
          onClick={() => onSonido(!sonido && encenderSonido())}
        >
          {sonido ? (
            <Volume2 size={16} aria-hidden="true" />
          ) : (
            <VolumeX size={16} aria-hidden="true" />
          )}
          Tono en cada paso
        </button>
      )}
      {pantalla && !done && (
        <p className="l-timer-note">La pantalla se queda encendida mientras corre el tiempo.</p>
      )}
    </div>
  )
}
