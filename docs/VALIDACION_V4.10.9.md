# Validación de V4.10.9

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Las suites y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview` en el puerto 4173, con las reglas de `vercel.json`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm run format:check` | Código 0 con `--end-of-line auto` (en Windows falla solo por CRLF; en CI no aplica) |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 478 pruebas en 54 archivos. Nuevas: 21 en `v4109-ladera` |
| `npm run build` | Código 0: portada y 12 tarjetas en `dist/compartir/`, más `cafe-inicio.html` y `cafe-visitanos.html` con la precarga de su foto |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 84.9 KB en la portada y 77.1 KB en las demás rutas. CSS inicial: 9.1 y 5.6 KB |
| `npm run test:browser:cafe` | Código 0: 5 de 5 (320, 390, 768, 1024 y 1440 px) |
| `npm run test:browser:cv` | Código 0: 5 de 5. Las tarjetas de `/cafe` y `/cafe/visitanos` siguen siendo la de Ladera |
| `npm run audit:encimados` en las siete rutas de Ladera | Sin casos (al empezar: autor y licencia de Créditos a 320 y 390 px) |
| `npm run audit:cwv` en las siete rutas | Todas dentro de la meta en la mediana; ver abajo |

## Carga (laboratorio)

| Página | Antes | Después | CLS después |
| --- | --- | --- | --- |
| `/cafe` | 3.91 s | 2.33 a 2.59 s (mediana 2.38, siete mediciones) | 0.003 |
| `/cafe/carta` | 1.88 s | 1.95 a 2.01 s | 0.001 |
| `/cafe/origen` | 1.82 s | 2.03 a 2.18 s | 0.001 |
| `/cafe/prepara` | 2.05 s | 2.08 a 2.10 s | 0.001 |
| `/cafe/visitanos` | 2.68 s | 2.26 a 2.43 s | 0.001 |
| `/cafe/creditos` | 1.79 s | 1.80 a 1.93 s | 0.001 |
| `/cafe/pedido` | 1.98 s | 1.89 a 2.08 s | 0.002 |

- **Inicio:** dos mediciones pasaron de 2.5 s (2.57 y 2.59), ambas como primera ruta de una tanda; las cuatro sueltas dieron de 2.33 a 2.39 s.
- **Origen** subió unos 0.25 s por la comparación y la bolsa; sigue dentro de la meta.

## Lo que encontraron las suites

- **axe, a 320 px:** el marco que desliza la tabla de comparación no recibía foco (`scrollable-region-focusable`). Corregido con `tabIndex={0}`, `role="region"` y el título como nombre.
- **axe:** los enlaces de licencia de Créditos medían 23.5 px de alto (`target-size`). Ahora 24 px como mínimo.
- **axe, a 1440 px con movimiento:** el número sellado se midió a medio fundido (contraste 2.33). El sello ya no cambia de opacidad.

## Revisión

- **Respaldos:** medidos con el ancho de cada texto visible, en 390 y 1280 px, con la tipografía y con cada respaldo (Arial, Arial Narrow, Roboto, Georgia y Times New Roman). Roboto se tomó de una copia local solo para medir; no se publica.
- **Precarga:** el navegador pide la foto de 1200 px en un teléfono de 390 px con DPR 3, una sola vez. Sin la etiqueta `viewport` delante, pedía la de 1280 px.
- **Sin comprobar en un dispositivo real:** la pantalla encendida (probada con la API simulada) y la bolsa en un teléfono táctil (probada con emulación a 320 y 390 px).

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 7/12/2026 («Sí, Ladera»), con la lista fija de `PLAN_V4.8.md` y la investigación de mejoras `06_Ladera.md` |
| G1 Arquitectura | Aprobado | Todo en el navegador, sin servidor. La precarga en el HTML sale del mismo dato que la página (`portada.js`) y la compilación comprueba `vercel.json`. `usePantallaEncendida` queda como utilidad común |
| G2 Diseño | Aprobado | Ficha v2 respetada: sin etiquetas sobre el título, sin tarjetas de íconos, sin carrusel automático, sin cursivas de acento ni borde de color de un lado. Capturas revisadas en los cinco anchos de la suite |
| G3 Implementación | Aprobado | Lint, formato, 478 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; 0 vulnerabilidades. La política de contenido no cambió. La bolsa y la cata se guardan solo en el navegador; el `.ics` no lleva el nombre |
| G5 Accesibilidad | Aprobado | axe sin fallos en los cinco anchos, tras las tres correcciones de arriba. La etiqueta de la foto es un botón con `aria-haspopup="dialog"`; la frase de diferencias se anuncia (`aria-live`); la tabla tiene título y encabezados por columna y fila |
| G6 Rendimiento | Aprobado | Presupuesto dentro. Siete rutas en la meta por mediana; Inicio de 3.91 a 2.38 s. Pendiente repetir Inicio en Vercel |
| G7 Publicación | No ejecutado | Ian abre el pull request después de integrar V4.12.1 |
