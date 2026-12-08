# Estado de V4.12.6 · Rutas con nombre en Speed Insights

7 de diciembre de 2026, por la noche. Ian abrió el panel de Speed Insights después de integrar V4.12.5 (#102): llegaron las primeras mediciones desde teléfono (puntuación 100, 43 eventos), pero todas en la ruta «Unknown». Pidió preparar que cada página tenga su ruta. Rama `claude/rutas-speed-insights-v4.12.6`, desde `main` (`4388983`).

## Por qué salía «Unknown»

Vercel toma la ruta del atributo `data-route` de su script. Los paquetes para Next.js, Nuxt o SvelteKit lo llenan solos; la carga genérica de V4.12.3 no lo hacía. Revisado en el script que sirve Vercel (versión 0.1.3):
- **la ruta que devuelve `beforeSend` se ignora:** del resultado solo usa la dirección. Hay que cambiarla con `setRoute`, que devuelve `injectSpeedInsights`;
- el script vigila ese atributo y asocia cada ruta con la dirección del momento, así que basta con cambiarlo en cada navegación;
- **el propio script ya descarta los navegadores con `navigator.webdriver` o «Headless» en el agente.** El filtro de V4.12.5 sigue haciendo falta para Lighthouse, que no se marca así, y evita descargar el script en las suites.

## Construido

- **`src/lib/medicionReal.js`** (nuevo): carga Speed Insights con la ruta de la página y la cambia en cada navegación de React Router (`history.pushState` y `replaceState`) y con «atrás» y «adelante» (`popstate`). Las páginas con una parte variable se agrupan en una sola ruta:

  | Página | Ruta en el panel |
  | --- | --- |
  | `/inmobiliaria/depa/5B` | `/inmobiliaria/depa/[id]` |
  | `/inmobiliaria/piso/12` | `/inmobiliaria/piso/[n]` |
  | `/gimnasio/tienda/guantes` | `/gimnasio/tienda/[id]` |
  | `/restaurante/locales/chapultepec` | `/restaurante/locales/[pointId]` |
  | `/revista/prisma/articulo/…`, `autor/…`, `preimpresion/…` | `/revista/prisma/articulo/[id]`, etc. |
  | `/revista/rubor/numero/23` | `/revista/rubor/numero/[n]` |
  | `/revista/umbral/dossier/…`, `lamina/…` | `/revista/umbral/dossier/[id]`, etc. |
  | Las demás | Su dirección, sin la diagonal final |

  El filtro que quita «?» y «#» pasa a este módulo, sin cambios.
- **`src/main.jsx`**: con la misma condición de antes (solo en Vercel y sin navegadores automatizados), carga `medicionReal.js` cuando el navegador queda libre.
- **`tests/v4126-rutas-medicion.test.js`** (5 pruebas): las plantillas; las rutas fijas; que cada `<Route path="…/:param">` de `src/` tenga plantilla (falla si se agrega una ruta con parámetro sin ella); y que la ruta cambie al navegar y no al guardar el desplazamiento en la misma dirección.
- **`tests/v4124-speed-insights.test.js`**: el paquete solo se importa en `medicionReal.js`, y nadie importa ese módulo al inicio.
- `/privacidad` no cambia: la ruta agrupada dice menos que la dirección que ya se enviaba.
- Documentos: este, `VALIDACION_V4.12.6.md`, `CHANGELOG.md`, `SEGUIMIENTO.md`, `README.md`, `CLAUDE.md` y `ESTADO_V4.12.5.md`.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.6.md](VALIDACION_V4.12.6.md)), incluida una prueba de punta a punta con el script real de Vercel.
- Desplegado en producción: no; espera su pull request.

## Pendiente

- **Ian:** abrir el pull request de `claude/rutas-speed-insights-v4.12.6`. Después de integrar, las mediciones nuevas aparecen con su ruta en la pestaña Routes; las anteriores se quedan en «Unknown».
- **Sobre los 43 eventos del 7/12:** pueden incluir visitas de Lighthouse durante la revisión de ese día, antes del filtro de V4.12.5. La cifra útil saldrá con unos días de visitas reales.
- **Sin comprobar:** el envío de las mediciones de las navegaciones internas (el script de Vercel las manda cuando lo decide); sí se comprobó que la ruta cambia con cada una.
