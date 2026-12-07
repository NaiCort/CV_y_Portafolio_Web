// Plan de pagos de preventa (V4.12.0). Aritmética sin intereses: enganche al firmar, mensualidades
// durante la obra y saldo contra entrega. No es una oferta ni un crédito; el aviso va junto a la
// calculadora. Cantidades en pesos, redondeadas a pesos enteros; el redondeo se carga a la última
// mensualidad para que la suma cuadre exacto con el precio final.

export const APARTADO = 20000
export const MESES_OBRA = 18

export const PLANES = [
  { id: "20-30-50", nombre: "20 / 30 / 50", enganche: 0.2, obra: 0.3, descuento: 0 },
  { id: "30-30-40", nombre: "30 / 30 / 40", enganche: 0.3, obra: 0.3, descuento: 0.03 },
  { id: "50-20-30", nombre: "50 / 20 / 30", enganche: 0.5, obra: 0.2, descuento: 0.06 },
  { id: "contado", nombre: "Contado", enganche: 1, obra: 0, descuento: 0.1 },
]

export const planPorId = (id) => PLANES.find((p) => p.id === id) ?? PLANES[0]

export function calcularPlan(precioLista, planId) {
  const plan = planPorId(planId)
  const descuento = Math.round(precioLista * plan.descuento)
  const precio = precioLista - descuento
  const enganche = Math.round(precio * plan.enganche)
  const obra = Math.round(precio * plan.obra)
  const saldo = precio - enganche - obra
  const meses = plan.obra > 0 ? MESES_OBRA : 0
  const mensualidad = meses ? Math.floor(obra / meses) : 0
  const ultima = meses ? obra - mensualidad * (meses - 1) : 0
  return {
    plan,
    precioLista,
    descuento,
    precio,
    apartado: APARTADO,
    // El apartado se descuenta del enganche al firmar.
    alFirmar: enganche - APARTADO,
    enganche,
    obra,
    meses,
    mensualidad,
    ultima,
    saldo,
  }
}

const pesos = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
})
export const mxn = (n) => pesos.format(n)

// «$3.2 millones»: para títulos y resúmenes, donde la cifra exacta estorba.
export function millones(n) {
  const m = n / 1_000_000
  return `$${m.toLocaleString("es-MX", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} millones`
}
