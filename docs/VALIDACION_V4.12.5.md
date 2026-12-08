# Validación de V4.12.5

**Entorno:** Node 26.14.0, Windows 11, Edge, 7 de diciembre de 2026. Vista previa local (`npm run preview`, puerto 4173). Cada comando se comprobó con su propio código de salida.

## CI en local

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 490 pruebas en 56 archivos (9 nuevas) |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: JavaScript inicial 93.3 y 85.5 KB, igual que V4.12.4. CSS inicial 9.1 y 5.6 KB. El filtro de Speed Insights desaparece de la compilación local con el resto del bloque |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades |

## Suites de navegador (`DEMO_BROWSER_CHANNEL=msedge`)

| Suite | Resultado |
| --- | --- |
| `npm run test:browser:gimnasio` | Código 0: 5 escenarios |
| `npm run test:browser:cafe` | Código 0: 5 escenarios |
| `npm run test:browser:restaurante` | Código 0: 13 escenarios |

## Lighthouse (teléfono simulado, sobre la vista previa)

| Ruta | Antes (`main`) | Con V4.12.5 |
| --- | --- | --- |
| `/gimnasio/clases` | CLS 0.274, rendimiento 80 | CLS 0.001 (0.000 en la segunda medida), rendimiento 94, accesibilidad 100 |
| `/gimnasio` | CLS 0.064 (sitio publicado) | CLS 0.005, rendimiento 93 |
| `/gimnasio/socio` | CLS 0.056 (sitio publicado) | CLS 0.034 |
| `/gimnasio/planes` | Accesibilidad 98 (sitio publicado), `heading-order` falla | Accesibilidad 100, `heading-order` pasa |
| `/cafe/origen` | Accesibilidad 99 (sitio publicado), `heading-order` falla | Accesibilidad 100, `heading-order` pasa |
| `/restaurante/carta` | CLS 0.056 | CLS 0.056: viene de `main`, no de esta entrega (ver «Pendiente» en el estado) |

**Desplazamientos con las tipografías retrasadas 3 s** (Playwright, red 4G lenta, CPU 4× más lenta), `/gimnasio/clases`: de 0.258 a 0.0005–0.0007 a 360, 390, 412 y 430 px.

## impeccable `detect` a 390 px

`/restaurante/carta`: de 31 avisos a 2, los dos de última palabra sola, solo de aviso.

## Contraste de Rubor

Fondo fotografiado detrás de cada etiqueta, con el texto invisible:

| Etiqueta (`#FF4259`) | Contraste mínimo |
| --- | --- |
| «Portada», 1280 px | 4.98:1 |
| Etiquetas de la derecha, 1280 px | 4.95:1 |
| «Portada», 390 px | 5.79:1 |

Calculado contra el color oscuro del degradado (`fondo2`), que es lo que hay detrás de las etiquetas, las otras cinco paletas de Rubor dan de 6.1:1 a 14.6:1; esta, 5.2:1.

## Sin comprobar

- Los números de Lighthouse son de la vista previa local; en el sitio publicado salen más bajos los tiempos de carga, no el CLS.
- Android: los respaldos de Brío usan Arial Black y Arial, que Android no tiene.
- Que Speed Insights reciba mediciones de visitantes reales.
