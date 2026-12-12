# Estado de V4.10.20 · Cotejo

12 de diciembre de 2026. Tercera vuelta de Cotejo (`/despacho`), a pedido de Ian: la portada combina su libro mayor con la cuadrícula que respondía al cursor en el inicio del sitio en V4.8.3. El plan está en `docs/investigacion-2026-12/21_Cotejo_portada_celdas.md`. Las demás animaciones de Cotejo (A1 a A5 de V4.10.19) no cambian.

**Versión:** el paquete pasa a 4.12.21.

## Construido

### P1. La portada es una hoja de cálculo

- **Cuadrícula** de celdas de 72 × 24 px (56 × 22 en el teléfono), con el gris de los renglones de antes (`#d3dbda`). Una línea de columna coincide con la orilla izquierda del título.
- **El lienzo cubre toda la portada** (antes, del 12 % al 70 % de su altura), así que el título queda dentro de la hoja. Se desvanece arriba y abajo.
- **Celdas palomeadas desde el principio,** con un generador fijo (el mismo dibujo en cada visita), más densas alrededor del título:
  - paloma del color de la marca, alguna celda ámbar «por revisar» y renglones grises de importe;
  - entran en orden de lectura, en poco más de 1 s (antes, alrededor de 2 s).

### P2. Las celdas cercanas al cursor se rellenan

- **Solo con mouse o panel táctil que pasa por encima** (`(hover: hover) and (pointer: fine)`; un toque no cuenta).
- La cuadrícula se marca en un círculo de 170 px alrededor del cursor, como en V4.8.3.
- La celda del cursor y sus vecinas se rellenan de verde claro con una paloma verde que se traza en 240 ms.
- **A los 4 s se desvanecen** en 600 ms, para que la portada vuelva a quedar limpia.
- Una celda ámbar que el cursor toca se cuadra en verde y así se queda, como el expediente (A2) y las palomas de los encabezados (A3).

### P3. El texto manda

- Se miden los renglones del título y de la bajada (`Range.getClientRects`, no la caja entera) y los dos botones, con 6 px de margen.
- Las celdas que tocan esas zonas nunca llevan paloma, relleno ni línea marcada. Además, el lienzo recorta esas zonas antes de dibujar el color.
- Por debajo del texto solo pasan las líneas tenues de la cuadrícula, como antes.
- Se vuelve a medir al cambiar el tamaño y cuando carga Literata.

### P4. Teléfono, movimiento reducido y costo

- **Teléfono:** la cuadrícula y las palomas iniciales, sin nada más.
- **Movimiento reducido:** las palomas iniciales aparecen a la vez; al pasar el cursor, las celdas se rellenan y se vacían sin trazo ni desvanecido.
- **Costo:** el lienzo solo dibuja mientras algo se mueve; quieto, no consume nada. La lógica va en `lib/celdas.js`, dentro del trozo diferido de Cotejo. El JavaScript inicial no cambia.

## Archivos

- `src/giros/despacho/components/LibroMayor.jsx`: el dibujo y los eventos del cursor.
- `src/giros/despacho/lib/celdas.js` (nuevo): cuadrícula, celdas excluidas, palomas iniciales y celdas cercanas.
- `src/giros/despacho/despacho.css`: `.d-libro` cubre la portada.
- `src/giros/despacho/DespachoApp.jsx`: la nota de la demo describe la hoja.
- `tests/v41020-cotejo.test.jsx` y `scripts/verify-cotejo-v41020.mjs` (nuevos); `npm run test:browser:despacho:v41020`.

## Decisión que conviene revisar

- **El desvanecido dura 600 ms,** más que el rango de 200 a 300 ms del arquetipo corporativo. El rango es para lo que responde a un clic; este es un rastro que se borra solo, y con 300 ms varias celdas se apagaban de golpe. Si Ian lo prefiere en 300 ms, es la constante `DESVANECE`.

## Queda

- Probar en un teléfono real y en Safari.
- Las mismas pendientes de V4.10.19: actualizar `data/tasas.js` en febrero de 2027.
