// Dibujos de línea de Cuaderno (V4.10.12): uno por sección, al margen, bajo la nota a mano. La
// investigación de diseño los pedía desde V4.10.2 y no se habían hecho. Son trazos simples en el
// color de la tinta del margen; cada trazo usa `pathLength="1"` para dibujarse al entrar la sección
// (ver `.p-dibujo` en psicologo.css). Decorativos: ocultos a los lectores de pantalla.
const TRAZOS = {
  // ¿Te suena esto?: dos globos de conversación.
  conversacion: [
    "M16 16c0-7 5-11 13-11h44c8 0 13 4 13 11v20c0 7-5 11-13 11H42L28 58l3-11h-2c-8 0-13-4-13-11Z",
    "M30 20h42",
    "M30 31h30",
    "M70 58h30c5 0 8 3 8 8v8c0 5-3 8-8 8h-4l3 7-11-7H70c-5 0-8-3-8-8v-8c0-5 3-8 8-8Z",
    "M76 70h.5M84 70h.5M92 70h.5",
  ],
  // Cómo trabajo: un camino con su banderín.
  camino: [
    "M8 80c30 2 24-28 52-28s28-30 46-34",
    "M106 32V4",
    "M106 4l12 5-12 5",
    "M8 80m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  ],
  // Sobre mí: un libro abierto.
  libro: [
    "M60 24c-12-8-30-10-46-6v56c16-4 34-2 46 6 12-8 30-10 46-6V18c-16-4-34-2-46 6Z",
    "M60 24v56",
    "M24 31c10-2 20-1 28 3",
    "M24 43c10-2 20-1 28 3",
    "M68 34c8-4 18-5 28-3",
    "M68 46c8-4 18-5 28-3",
  ],
  // Honorarios: un recibo con borde de corte.
  recibo: [
    "M32 6h56v72l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-8 6Z",
    "M44 22h32",
    "M44 34h24",
    "M44 46h32",
    "M44 62h14M70 62h6",
  ],
  // Primera sesión: una hoja de calendario con un día encerrado a mano.
  calendario: [
    "M20 16h80v66H20Z",
    "M20 32h80",
    "M40 8v14M80 8v14",
    "M32 46h10M32 62h10M84 46h6",
    "M56 50c2-8 18-9 22 0 4 9-6 16-14 14-7-2-9-8-5-13",
  ],
  // Terapia en línea: una computadora con un corazón en pantalla.
  pantalla: [
    "M26 12h68v50H26Z",
    "M12 62h96l-6 10H18Z",
    "M60 48c-8-6-12-12-6-16 4-2 6 1 6 3 0-2 2-5 6-3 6 4 2 10-6 16Z",
  ],
  // Respira conmigo: líneas de viento.
  viento: [
    "M8 28h66c10 0 14-10 6-14-6-2-10 4-6 8",
    "M8 48h84c12 0 14 14 4 16-6 1-10-5-6-9",
    "M20 68h40",
  ],
  // Instituciones y colegas: dos manos que se encuentran (dos curvas que se cruzan).
  encuentro: [
    "M6 60c14-2 24-10 34-20s24-12 34-4",
    "M114 60c-14-2-24-10-34-20s-24-12-34-4",
    "M46 48l8 8M58 44l8 8",
  ],
  // Recursos: una taza humeante.
  taza: [
    "M26 40h56v18c0 14-12 24-28 24S26 72 26 58Z",
    "M82 46h6c8 0 8 14 0 14h-6",
    "M44 30c-4-6 4-8 0-14M56 30c-4-6 4-8 0-14M68 30c-4-6 4-8 0-14",
  ],
  // Preguntas frecuentes: un signo de interrogación a mano.
  pregunta: ["M42 26c0-12 10-20 22-20s20 8 20 18c0 14-18 14-18 30v6", "M66 76v.5"],
  // Escríbeme: un sobre.
  sobre: ["M18 20h84v52H18Z", "M18 20l42 32 42-32", "M18 72l30-26M102 72 72 46"],
}

export default function Dibujo({ nombre }) {
  const trazos = TRAZOS[nombre]
  if (!trazos) return null
  return (
    <svg className="p-dibujo" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      {trazos.map((d, i) => (
        <path key={i} d={d} pathLength="1" style={{ "--p-orden": i }} />
      ))}
    </svg>
  )
}
