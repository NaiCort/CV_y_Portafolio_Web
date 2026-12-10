import { useState } from "react"
import { Link } from "react-router-dom"
import Nivel from "./Nivel"
import { CATEGORIAS } from "../data/clases"
import { COACHES, OBJETIVOS } from "../data/coaches"
import { PLANES } from "../data/planes"

// «¿Qué te trae a Brío?» (V4.10.17; referencias Essor, Fitonist y Fit and You): eliges un objetivo y
// la demo responde con las clases que sirven para eso, los coaches que lo trabajan, el plan que
// conviene y por qué, y un primer paso concreto. Los objetivos son los mismos del filtro de Coaches.
// No promete resultados: dice qué hay en el club para ese objetivo.
const RUTAS = {
  fuerza: {
    plan: "club",
    porque:
      "Fuerza es una clase grupal y Acceso no incluye clases. Club suma dos sesiones al mes con coach para revisar tu técnica.",
    paso: [
      "Agendar evaluación gratuita",
      "/gimnasio/coaches",
      "45 minutos con un coach; sales con un plan para cuatro semanas.",
    ],
  },
  resistencia: {
    plan: "club",
    porque:
      "Las clases de Ciclo, Ritmo y Combate vienen en Club y Total, ilimitadas y con reserva.",
    paso: [
      "Probar Ciclo gratis",
      "/gimnasio/clases?prueba=1&disciplina=ciclo",
      "Tu primera clase no cuesta y no necesitas membresía.",
    ],
  },
  combate: {
    plan: "club",
    porque: "Combate es una clase grupal: viene en Club y Total, ilimitada y con reserva.",
    paso: [
      "Probar Combate gratis",
      "/gimnasio/clases?prueba=1&disciplina=combate",
      "En tu primera clase te prestamos vendas y guantes.",
    ],
  },
  movilidad: {
    plan: "club",
    porque: "Movilidad es una clase grupal; en Club y Total la tomas las veces que quieras.",
    paso: [
      "Probar Movilidad gratis",
      "/gimnasio/clases?prueba=1&disciplina=movilidad",
      "Tapete y bloques los pone el club.",
    ],
  },
  cero: {
    plan: "acceso",
    porque:
      "No necesitas plan para empezar: la clase de prueba es gratis. Si prefieres entrenar por tu cuenta, Acceso trae un plan inicial en la app; si te gustan las clases, Club.",
    paso: [
      "Cómo es tu primera visita",
      "/gimnasio/primera-visita",
      "Qué pasa al llegar, qué traer y cuándo está tranquilo.",
    ],
  },
}
const pesos = (n) => `$${n.toLocaleString("en-US")}`

export default function QueTeTrae() {
  const [objetivo, setObjetivo] = useState(null)
  const ruta = objetivo && RUTAS[objetivo]
  const plan = ruta && PLANES.find((p) => p.id === ruta.plan)
  const clases = objetivo ? CATEGORIAS.filter((c) => c.objetivos.includes(objetivo)) : []
  const coaches = objetivo ? COACHES.filter((c) => c.objetivos.includes(objetivo)) : []
  return (
    <div className="b-wrap b-que-trae">
      <div className="b-que-trae-cabeza">
        <h2 id="que-trae-titulo" className="b-d b-media">
          ¿Qué te trae a Brío?
        </h2>
        <p className="b-lead">Elige uno y te decimos por dónde empezar.</p>
      </div>
      <fieldset className="b-chips b-que-trae-opciones" aria-labelledby="que-trae-titulo">
        {OBJETIVOS.map((o) => (
          <label key={o.id} className="b-chip">
            <input
              type="radio"
              name="que-te-trae"
              checked={objetivo === o.id}
              onChange={() => setObjetivo(o.id)}
            />
            <span>{o.nombre}</span>
          </label>
        ))}
      </fieldset>
      <div className="b-que-trae-respuesta" aria-live="polite">
        {ruta && (
          <div key={objetivo} className="b-que-trae-rejilla">
            <section aria-labelledby="que-trae-clases">
              <h3 id="que-trae-clases">Clases</h3>
              <ul>
                {clases.map((c) => (
                  <li key={c.id}>
                    <Link to={`/gimnasio/clases?disciplina=${c.id}`}>
                      <b>{c.nombre}</b>
                    </Link>
                    <span>
                      {c.desc} · {c.minutos} min
                    </span>
                    <Nivel categoria={c} />
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="que-trae-coaches">
              <h3 id="que-trae-coaches">Coaches</h3>
              <ul>
                {coaches.map((c) => (
                  <li key={c.id}>
                    <b>{c.nombre}</b>
                    <span>{c.especialidad}</span>
                  </li>
                ))}
              </ul>
              <Link to="/gimnasio/coaches">Conocer a los coaches</Link>
            </section>
            <section aria-labelledby="que-trae-plan">
              <h3 id="que-trae-plan">Plan</h3>
              <p>
                <b>
                  {plan.nombre}, <span className="b-num">{pesos(plan.precio)}</span> al mes
                </b>
              </p>
              <p>{ruta.porque}</p>
              <Link to="/gimnasio/planes">Comparar planes</Link>
            </section>
            <section aria-labelledby="que-trae-paso" className="b-que-trae-paso">
              <h3 id="que-trae-paso">Tu primer paso</h3>
              <Link className="b-btn b-btn-p" to={ruta.paso[1]}>
                {ruta.paso[0]}
              </Link>
              <p>{ruta.paso[2]}</p>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}
