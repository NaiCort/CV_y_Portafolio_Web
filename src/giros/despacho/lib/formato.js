const pesos = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 })

export const precioTexto = (precio) => `$${pesos.format(precio)}`

const miles = (t) => t.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

// Deja solo cifras, un punto y dos decimales, y agrupa los miles con coma. «1e6» (lo que pega una hoja
// de cálculo o una calculadora) se lee como un millón y no como 16.
export function formatoMiles(texto) {
  const limpio = String(texto).trim().replace(/,/g, "")
  const cientifico = /^\d+(\.\d+)?e\+?\d+$/i.test(limpio) ? Number(limpio) : NaN
  const base = Number.isFinite(cientifico) ? cientifico.toFixed(2).replace(/\.?0+$/, "") : limpio
  const [entero = "", ...resto] = base.replace(/[^\d.]/g, "").split(".")
  const parteEntera = entero.replace(/^0+(?=\d)/, "").slice(0, 10)
  const decimales = resto.length ? `.${resto.join("").slice(0, 2)}` : ""
  return (parteEntera ? miles(parteEntera) : decimales ? "0" : "") + decimales
}
