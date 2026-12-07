// Archivo de calendario (.ics) de una cita del taller: desde V4.12.1 lo arma la utilidad común
// (src/lib/ics.js), con el mismo resultado que la copia que había aquí.
import { crearIcs as crearIcsComun } from "../../../lib/ics"

export { descargarIcs } from "../../../lib/ics"
export const crearIcs = (evento) => crearIcsComun({ ...evento, marca: "Taller" })
