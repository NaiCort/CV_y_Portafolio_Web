# Validación de V4.12.6

**Entorno:** Node 26.14.0, Windows 11, Edge, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida.

## CI en local

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 495 pruebas en 57 archivos (5 nuevas; las de V4.12.4 se ajustaron al módulo nuevo) |
| `npm run build` | Código 0. La compilación local no contiene `medicionReal` ni Speed Insights |
| `npm run audit:presupuesto` | Código 0: JavaScript inicial 93.3 y 85.5 KB, igual que V4.12.5 |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades |

## De punta a punta, con el script real de Vercel

Compilación con `VERCEL=1` y la configuración que Vercel inyecta en producción (script y envíos en `/af0b798ac16dde51/`). El script se sirvió desde una copia local del que sirve el sitio publicado, y los envíos se interceptaron: no salió nada a internet. Edge con agente de teléfono y `navigator.webdriver` en falso, para que el script no se descartara.

| Paso | `data-route` del script | Envíos |
| --- | --- | --- |
| Abrir `/inmobiliaria/depa/5B?vista=plano` | `/inmobiliaria/depa/[id]` | TTFB, FCP, INP y CLS con ruta `/inmobiliaria/depa/[id]` y dirección `…/inmobiliaria/depa/5B`, sin «?vista=plano» |
| Ir a un piso desde la página | `/inmobiliaria/piso/[n]` | — |
| Abrir `/gimnasio/tienda/guantes` | `/gimnasio/tienda/[id]` | — |
| Ir a Clases | `/gimnasio/clases` | — |
| Atrás | `/gimnasio/tienda/[id]` | — |
| Adelante | `/gimnasio/clases` | — |

Un solo script de Speed Insights en la página.

## Sin comprobar

- Las mediciones de las navegaciones internas: el script de Vercel las envía cuando lo decide, y en la prueba no mandó ninguna. La ruta sí cambió con cada navegación.
- El panel de Vercel con datos nuevos: se verá después de integrar.
