# Validación de V4.12.3

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Las suites y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview` en el puerto 4173, con las reglas de `vercel.json`, una tras otra.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0, también después de `npm audit fix` (ESLint 10.16) |
| `npm run format:check` | Código 0 con `--end-of-line auto` (en Windows falla solo por CRLF; en CI no aplica) |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades |
| `npm audit` (completo) | 0 vulnerabilidades después de `npm audit fix`. Antes: `cross-spawn` (crítica, solo en Windows al lanzar procesos) y `minimatch` (moderada), ambas dentro de ESLint, solo de desarrollo |
| `npm test` | Código 0: 478 pruebas en 54 archivos, con React 19.3.1. La de `/privacidad` comprueba que nombra Vercel Speed Insights |
| `npm run build` | Código 0. La compilación local no contiene Speed Insights |
| `VERCEL=1 npx vite build` (a una carpeta aparte) | Speed Insights queda en un trozo aparte; `main` lo pide después de `load`, con `requestIdleCallback` |
| Esa compilación en Edge, en `/cafe/origen?prueba=1#x` | Agrega `/_vercel/speed-insights/script.js` (mismo sitio), con `data-sdkn` y `data-sdkv` 2.1.1. Ningún error de la política de contenido. El script responde 404 en local, como se espera |
| `npm run audit:presupuesto` | Código 0, pero con poco margen: ver «React 19.3 y el presupuesto» |
| `npm run test:browser` (Psicólogo) | Código 0 |
| Las cinco suites de Restaurante | Código 0 |
| `test:browser:cafe`, `gimnasio`, `taller`, `despacho`, `revista`, `cv` e `inmobiliaria` | Código 0: 5 de 5 anchos cada una |
| `npm run audit:encimados` en `/`, `/privacidad`, `/cotizador`, `/cafe`, `/cafe/origen`, `/inmobiliaria`, `/gimnasio` y `/psicologo` | Sin casos, salvo `/gimnasio`: los avisos ya conocidos de Brío, idénticos a los del sitio publicado (`VALIDACION_V4.12.1.md`) |

## React 19.3 y el presupuesto

Medido con la misma compilación, cambiando solo React:

| Medida | React 19.2.7 | React 19.3.1 | Límite |
| --- | --- | --- | --- |
| JavaScript inicial, portada | 84.9 KB | 93.3 KB | 94 KB |
| JavaScript inicial, demás rutas | 77.1 KB | 85.5 KB | 86 KB |
| CSS inicial | 9.1 y 5.6 KB | 9.1 y 5.6 KB | 12 y 8 KB |

React 19.3.1 suma unos 8.4 KB a cada ruta. El presupuesto pasa, pero quedan 0.7 KB de margen en la portada y 0.5 KB en las demás rutas: casi cualquier cosa que se agregue al código inicial lo hará fallar. Ningún código usa todavía lo nuevo de 19.3 (`<ViewTransition>`). Ian decide si se queda ahora o si se sube cuando Taller lo use.

## Unlighthouse

11 rutas sobre la vista previa de Ladera (antes de esta entrega). Resultados en `RENDIMIENTO.md`.

## Sin comprobar

- El envío real a Vercel: hace falta activar Speed Insights y verlo en la vista previa del pull request.
- La carga de las rutas con React 19.3 (`audit:cwv`) no se volvió a medir.
