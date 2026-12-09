// Cifra que rueda como un odómetro (rolling digits, V4.10.16). Cada dígito es una tira del 0 al 9
// dentro de una ventana de una línea; al cambiar la cifra, la tira se desliza en 200 ms con la curva de
// Brío en vez de saltar. Las columnas se cuentan desde la derecha, para que las unidades sigan siendo
// la misma tira cuando la cifra gana o pierde un dígito. Al montarse no anima: la tira ya nace en su
// lugar. Los dígitos de la tira los dibuja el CSS (::before), así que el texto de la página sigue
// siendo la cifra entera: la oyen los lectores de pantalla y la leen las pruebas. Con movimiento
// reducido, la regla global de Brío deja la transición en 0 ms: la cifra cambia de golpe.
export default function Odometro({ valor }) {
  const texto = String(valor)
  const columnas = [...texto].reverse()
  return (
    <span className="b-odometro">
      <span className="b-oculto">{texto}</span>
      <span className="b-odometro-cifras" aria-hidden="true">
        {columnas
          .map((caracter, i) =>
            /\d/.test(caracter) ? (
              <span key={`d${i}`} className="b-odometro-ventana" data-d={caracter}>
                <span className="b-odometro-tira" style={{ "--b-digito": caracter }} />
              </span>
            ) : (
              <span key={`s${i}`} className="b-odometro-signo" data-signo={caracter} />
            ),
          )
          .reverse()}
      </span>
    </span>
  )
}
