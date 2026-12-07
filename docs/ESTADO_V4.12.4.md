# Estado de V4.12.4 · Speed Insights una sola vez

7 de diciembre de 2026. Ian pidió revisar el repositorio después de integrar V4.12.1 (#97), V4.10.9 (#98) y V4.12.3 (#100). Rama `claude/speed-insights-v4.12.4`, desde `main` (`e973809`).

## Lo que se encontró

Al activar Speed Insights, Vercel abrió por su cuenta el pull request #99, «Install and configure Vercel Speed Insights», y se integró después del #100. Agregaba `<SpeedInsights />` de `@vercel/speed-insights/react` en `src/App.jsx`. Junto con la carga diferida de V4.12.3:

- **Presupuesto roto en `main`:** el componente entra en el código inicial de todas las rutas. JavaScript inicial: 94.1 KB de 94 en la portada y 86.3 de 86 en las demás. El CI del #99 pasó porque se probó sobre el `main` anterior, con React 19.2.7; el de `main` corre el mismo paso de presupuesto.
- **La dirección completa iba a Vercel:** el componente se registra al montar la aplicación, antes que la carga de `main.jsx`. Como el script no se inserta dos veces, el filtro `beforeSend` de V4.12.3, que quita «?» y «#», nunca se registraba, contra lo que dice `/privacidad`.
- **También en local:** el componente agregaba el script en cualquier compilación de producción, incluida la vista previa local.

## Construido

- `src/App.jsx` sin el componente ni su importación. Queda solo la carga de `src/main.jsx` (V4.12.3).
- `tests/v4124-speed-insights.test.js`: tres pruebas. Fallan si otro archivo de `src/` importa Speed Insights, si `main.jsx` lo importa al inicio o sin la bandera `__SPEED_INSIGHTS__`, si deja de quitar los parámetros, o si la bandera deja de depender de `VERCEL=1`. Se comprobó que fallan con el `App.jsx` de `main`.
- `CLAUDE.md`, `CHANGELOG.md`, `SEGUIMIENTO.md`, `docs/README.md` y `ESTADO_V4.12.3.md`.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.4.md](VALIDACION_V4.12.4.md)).
- Desplegado en producción: no; espera su pull request.

## Pendiente

- **Ian:** abrir el pull request de `claude/speed-insights-v4.12.4` pronto, porque `main` no pasa el presupuesto mientras tanto. El sitio publicado funciona; solo falla esa revisión.
- **Sin comprobar:** el envío de las mediciones. En el sitio publicado el script carga (`/_vercel/speed-insights/script.js` responde 200) y la consola no muestra errores, pero Edge automatizado no registró ningún envío. Después de integrar, conviene abrir el sitio en un teléfono y revisar en unas horas la pestaña Speed Insights del panel de Vercel.
