// Tasas y topes que cambian cada año, en un solo lugar (V4.10.19). Las calculadoras, el expediente y
// las pruebas los leen de aquí. Cuando el INEGI publique la UMA de 2027 (en enero), se actualiza este
// archivo y la vigencia; la prueba `v41019-cotejo` falla a partir del 1 de febrero de 2027 para que
// no se olvide. Fuentes en docs/INVESTIGACION_DESPACHO.md (DEC-045).

// UMA diaria de 2026: 117.31 pesos, vigente del 1 de febrero de 2026 al 31 de enero de 2027.
// https://www.inegi.org.mx/temas/uma/
export const UMA_DIARIA = 117.31

// Tabla mensual de ISR de RESICO para personas físicas (art. 113-E de la Ley del ISR): ingresos del
// mes hasta el límite de cada renglón y su tasa.
export const TABLA_RESICO = [
  [25000, 0.01],
  [50000, 0.011],
  [83333.33, 0.015],
  [208333.33, 0.02],
  [3500000, 0.025],
]
// RESICO es para personas físicas con ingresos de hasta 3.5 millones de pesos al año.
export const TOPE_RESICO_ANUAL = 3500000
// Las personas morales que te pagan retienen 1.25 % de ISR.
export const RETENCION_RESICO = 0.0125

export const VIGENCIA = {
  desde: new Date(2026, 1, 1),
  hasta: new Date(2027, 0, 31, 23, 59, 59),
  revisado: new Date(2026, 11, 10),
}

const fechaLarga = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "long",
  year: "numeric",
})
export const VIGENCIA_TEXTO = `Tasas vigentes del ${fechaLarga.format(VIGENCIA.desde)} al ${fechaLarga.format(VIGENCIA.hasta)}; revisadas el ${fechaLarga.format(VIGENCIA.revisado)}.`
