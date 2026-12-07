// Los próximos seis días hábiles de la sala (lunes a sábado), a partir de mañana.
export function proximosDias(hoy = new Date()) {
  const dias = []
  const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  while (dias.length < 6) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0) dias.push(new Date(d))
  }
  return dias
}
