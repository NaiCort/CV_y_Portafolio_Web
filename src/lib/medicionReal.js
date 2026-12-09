import { injectSpeedInsights } from "@vercel/speed-insights"

// Vercel Speed Insights (DEC-040). src/main.jsx carga este módulo solo en las compilaciones de
// Vercel, después de la página y fuera de los navegadores automatizados.
//
// Desde V4.12.6 cada medición lleva su ruta con nombre: sin ella, el panel juntaba todo en
// «Unknown». Las rutas con una parte variable se agrupan (todos los departamentos de Celosía
// cuentan como /inmobiliaria/depa/[id]). Vercel toma la ruta del atributo data-route de su script,
// que cambia setRoute; la que devuelve beforeSend la ignora.

// Una por cada <Route path="…/:param"> de src/. tests/v4126-rutas-medicion.test.js falla si se
// agrega una ruta con parámetro que no esté aquí.
export const PLANTILLAS = [
  [/^\/gimnasio\/tienda\/[^/]+$/, "/gimnasio/tienda/[id]"],
  [/^\/gimnasio\/sucursales\/[^/]+$/, "/gimnasio/sucursales/[id]"],
  [/^\/inmobiliaria\/piso\/[^/]+$/, "/inmobiliaria/piso/[n]"],
  [/^\/inmobiliaria\/depa\/[^/]+$/, "/inmobiliaria/depa/[id]"],
  [/^\/restaurante\/locales\/[^/]+$/, "/restaurante/locales/[pointId]"],
  [/^\/revista\/prisma\/preimpresion\/[^/]+$/, "/revista/prisma/preimpresion/[id]"],
  [/^\/revista\/prisma\/articulo\/[^/]+$/, "/revista/prisma/articulo/[id]"],
  [/^\/revista\/prisma\/autor\/[^/]+$/, "/revista/prisma/autor/[id]"],
  [/^\/revista\/rubor\/numero\/[^/]+$/, "/revista/rubor/numero/[n]"],
  [/^\/revista\/umbral\/dossier\/[^/]+$/, "/revista/umbral/dossier/[id]"],
  [/^\/revista\/umbral\/lamina\/[^/]+$/, "/revista/umbral/lamina/[id]"],
]

export function rutaDe(pathname) {
  const limpia = pathname.replace(/\/+$/, "") || "/"
  for (const [patron, ruta] of PLANTILLAS) if (patron.test(limpia)) return ruta
  return limpia
}

export function iniciarMediciones(configuracion) {
  const medicion = injectSpeedInsights(
    {
      route: rutaDe(location.pathname),
      // A Vercel solo va la ruta, sin parámetros ni fragmento (V4.12.3).
      beforeSend: (evento) => ({ ...evento, url: evento.url.split(/[?#]/)[0] }),
    },
    configuracion,
  )
  if (!medicion) return
  let actual = location.pathname
  const alNavegar = () => {
    if (location.pathname === actual) return
    actual = location.pathname
    medicion.setRoute(rutaDe(actual))
  }
  // React Router cambia la dirección con history.pushState y replaceState; «atrás» y «adelante»
  // llegan por popstate.
  for (const metodo of ["pushState", "replaceState"]) {
    const original = history[metodo]
    history[metodo] = function (...argumentos) {
      const resultado = original.apply(this, argumentos)
      alNavegar()
      return resultado
    }
  }
  window.addEventListener("popstate", alNavegar)
}
