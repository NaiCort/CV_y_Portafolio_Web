# Validación de V4.10.15

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Suites de navegador sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 566 pruebas en 65 archivos. Nuevas en `v41015-ladera`: modelo del corte (un cuadro por segundo, fracciones de 0 a 1, el agua no se pierde en los goteros, los cambios caen en los segundos de los pasos), chorro y goteo en el temporizador, tono apagado de inicio que suena una vez por paso y dos al terminar, reglas de movimiento reducido, fuentes recortadas y bolsas por lote. En `cafe.test.jsx`, los relieves reales: curvas cada 25 m, pueblo, finca a la altitud del lote (±25 m), relieves distintos y fuente INEGI |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: 93.4 de 94 KB en la portada y 85.6 de 86 KB en las demás rutas; la ruta más pesada, 61.0 de 70 KB |
| `npm run test:browser:cafe` | Código 0: 5 de 5 (recorrido completo de 320 a 1440 px) |
| `npm run test:browser:cafe:v41015` | Código 0: 9 de 9 (390 px con y sin movimiento, 1440 px). Nueva: el enlace de la página actual sube a su inicio (La carta, Origen desde un ancla y el logotipo en Inicio) con el foco en el título; fuentes recortadas cargadas y las anteriores no, índice de la carta pegado y con sección marcada, vuelo al pedido solo con movimiento, mapa de la región y ficha con relieve real, bolsa que cambia con el lote, corte sin chorro antes de iniciar y con chorro al verter, goteo quieto con movimiento reducido, tono apagado de inicio y uno al cambiar de paso |
| `node scripts/encimados.mjs /cafe,/cafe/carta,/cafe/origen,/cafe/prepara,/cafe/visitanos,/cafe/creditos` | 0 casos con problemas |

## Revisión

- **Capturas** en Edge a 1440 y 390 px: encabezado e índice pegados, borde desvanecido del teléfono, fotos nuevas, vuelo a medio camino, etiqueta que crece hasta la ficha y regresa, relieve que viaja de Inicio a Origen (las dos capturas del grupo `l-relieve` animan), relieves de las cuatro fichas y mapa de la región.
- **Fuentes:** Inicio antes y después del recorte, superpuestas: iguales. Ningún carácter del texto de Ladera queda fuera del recorte (la flecha → solo aparece en un comentario, y la fuente anterior tampoco la tenía).
- **Corte del método:** hoja de contacto de los cuatro métodos a los 0, 20, 60, 100, 160 y 280 s con el reloj simulado de Playwright. Se corrigieron el chorro y el fuego antes de iniciar, la perilla de la prensa que se metía en la jarra y el poso que no se distinguía del café.
- **Bolsa:** hoja de las cuatro etiquetas y de los cuatro renders; la sombra del capturador de Cycles formaba una caja gris en la página y se recorta con una elipse en la base.
- **Sonido:** en Edge, con el AudioContext instrumentado: ningún tono con el botón apagado; al encenderlo, 880 Hz en cada paso y 660 y 990 Hz al terminar.
