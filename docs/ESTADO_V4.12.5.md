# Estado de V4.12.5 · Arreglos pequeños de la revisión con herramientas nuevas

7 de diciembre de 2026, por la tarde. Ian pidió revisar qué aportan las herramientas instaladas ese día (Unlighthouse, impeccable, React 19.3, ComfyUI) y después preparar ya, como entrega aparte y no dentro de Brío, los arreglos pequeños que encontraron. Rama `claude/arreglos-v4.12.5`, desde `main` (`10b79dd`, V4.12.4 integrada en #101).

## Lo que se encontró y lo que se hizo

| Hallazgo | Herramienta | Qué se hizo |
| --- | --- | --- |
| **Brío, Clases: CLS 0.26.** El video de la cabecera bajaba 28 px al llegar las tipografías: el párrafo de entrada pasaba de tres a cuatro renglones | Unlighthouse (0.235 en el sitio publicado), Lighthouse en local (0.274) | Respaldos medidos para Anybody y Public Sans, como los de Ladera y Patio 12. Clases baja a 0.001 y su rendimiento sube de 80 a 94; la portada, de 0.064 a 0.005 |
| **Patio 12, Carta: 31 avisos de texto diminuto.** Nutrimentos de cada plato a 11 px y «cocina de barrio» a 10 px | impeccable `detect` | 13 px y 12 px. Quedan 2 avisos menores (última palabra sola en dos descripciones) |
| **Ladera, Origen, y Brío, Planes: de `h1` a `h3`.** Las fichas de finca y las tarjetas de plan son `h3` porque en Inicio cuelgan de un `h2` | Lighthouse (`heading-order`) e impeccable | `LoteSheet` y `TablaPlanes` reciben `nivel`: `h2` en Origen y Planes, `h3` en Inicio. Accesibilidad 100 en las dos páginas |
| **Speed Insights pudo contar visitas automáticas.** Unlighthouse pidió 34 rutas al sitio publicado antes de que Vercel lo frenara | Revisión de `src/main.jsx` | Speed Insights no se carga si `navigator.webdriver` es verdadero o el agente dice Lighthouse, HeadlessChrome o PageSpeed |
| **Rubor: contraste de 3.3:1** en las etiquetas de la portada | impeccable `detect` | **Sin cambio.** El detector comparó contra el rojo del centro del degradado. Medido sobre el fondo real detrás de cada etiqueta: 4.95:1 o más a 1280 px y 5.79:1 a 390 px |

## Respaldos de Brío

Medidos en Edge con Windows, sobre el texto de la página:
- **Anybody** (títulos) frente a Arial Black mide casi lo mismo que su `font-stretch`: 71.3 % a 70 %, 101.9 % a 100 %, 153.1 % a 150 %. Arial Black no se estrecha, así que hay un respaldo por tramo de anchura (12 tramos, de 50 % a 150 %).
- **Public Sans** (texto) mide 102.2 % de Arial en los párrafos y 99.5 % en negritas. El respaldo anterior, `system-ui` (Segoe UI), era 6 % más angosto.
- **Android** no tiene Arial Black ni Arial: cae en `sans-serif` sin ajuste, como antes. No se midió Roboto, que no está en este equipo.

## Decisión registrada

**DEC-041 (Ian, 7/12/2026):** las imágenes generadas con IA no están prohibidas. Se prefieren fotos reales que ya existen porque ahorran trabajo y tiempo. Las fichas de Ladera, Brío, Taller y Celosía, que las listaban entre los patrones prohibidos, ahora lo dicen así.

## Construido

- `src/giros/gimnasio/gimnasio.css`: respaldos medidos y variables `--b-titulo` y `--b-texto` con ellos (también en el panel de reserva); selector de las tarjetas de plan para `h2` y `h3`.
- `src/giros/restaurante/restaurante.css`: tamaños de los nutrimentos y de «cocina de barrio».
- `src/giros/cafe/components/LoteSheet.jsx`, `src/giros/cafe/pages/Origen.jsx`, `src/giros/gimnasio/components/TablaPlanes.jsx`, `src/giros/gimnasio/pages/Planes.jsx`: nivel del título.
- `src/main.jsx`: filtro de navegadores automatizados.
- `tests/v4125-arreglos.test.jsx`: 9 pruebas. `tests/v4124-speed-insights.test.js` acepta la condición nueva.
- Documentos: este, `VALIDACION_V4.12.5.md`, `CHANGELOG.md`, `SEGUIMIENTO.md`, `README.md`, `DECISIONES.md`, `CLAUDE.md`, las cuatro fichas y `ESTADO_V4.12.4.md`.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.5.md](VALIDACION_V4.12.5.md)).
- Desplegado en producción: sí, integrado en el pull request #102 (7/12/2026). En el sitio publicado, Clases de Brío se mueve 0.0007 con las tipografías retrasadas 3 s.

## Pendiente

- **Patio 12, Carta: CLS 0.056**, que ya estaba en `main`. El botón «Cambiar local de la carta» pasa de dos renglones a uno al llegar la tipografía y mueve lo de abajo. Está por debajo de 0.1; va con la próxima revisión de Patio 12.
- **Brío, Socio: CLS 0.034** (antes 0.056). «Área de socio» cabe en un renglón con el respaldo y no con Anybody: queda justo en el límite del ancho. También está por debajo de 0.1.
- **Sin comprobar:** que Speed Insights reciba mediciones de visitantes reales. Se ve en el panel de Vercel unas horas después de integrar.
