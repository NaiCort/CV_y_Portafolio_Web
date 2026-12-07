// «Comparar dos lotes» (V4.10.9).
import { metros, pesos } from "../data/lotes"

// Diferencias que se leen de los datos, sin adjetivos inventados.
export function diferencias(a, b) {
  const frases = []
  const [alto, bajo] = a.altitud >= b.altitud ? [a, b] : [b, a]
  if (alto.altitud !== bajo.altitud)
    frases.push(`${alto.nombre} crece ${metros(alto.altitud - bajo.altitud)} más arriba.`)
  frases.push(
    a.proceso === b.proceso
      ? `Los dos son de proceso ${a.proceso.toLowerCase()}.`
      : `${a.nombre} es ${a.proceso.toLowerCase()} y ${b.nombre}, ${b.proceso.toLowerCase()}.`,
  )
  const [caro, barato] = a.precio250 >= b.precio250 ? [a, b] : [b, a]
  if (caro.precio250 !== barato.precio250)
    frases.push(
      `La bolsa de ${caro.nombre} cuesta ${pesos(caro.precio250 - barato.precio250)} más.`,
    )
  return frases
}
