// El expediente se cuadra (V4.10.19, A2): cuando el previo queda aprobado, en lugar del punto verde
// del semáforo se traza una paloma, como la de un libro mayor (stroke-dashoffset, 300 ms). Con
// movimiento reducido aparece ya dibujada. Decorativa: el texto del renglón dice el estado.
export default function Paloma() {
  return (
    <svg className="d-paloma-traza" viewBox="0 0 14 12" aria-hidden="true" focusable="false">
      <path d="M1.5 6.5 5 10 12.5 1.5" pathLength="1" />
    </svg>
  )
}
