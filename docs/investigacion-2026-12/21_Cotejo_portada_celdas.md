# 21 · Cotejo, portada con celdas que se palomean

12 de diciembre de 2026. Pedido de Ian: combinar el libro mayor de la portada con la cuadrícula que respondía al cursor en el inicio del sitio en V4.8.3. Algunas celdas del título aparecen palomeadas desde el principio, y las celdas cercanas al cursor se rellenan cuando pasa por encima. Condición: que no estorbe al texto ni a los demás diseños. **Construido en V4.10.20** (versión 4.12.21).

## De dónde viene

- **V4.8.3** (commit `2eeaa87`, 22/11/2026): en el inicio del sitio, detrás de la columna central, había una cuadrícula tenue de 24 px. Una segunda cuadrícula, más marcada, se veía solo en un círculo de 170 px alrededor del cursor (`pointermove`, variables CSS y `mask-image: radial-gradient`). Solo en escritorio y con mouse. En V4.8.4 se cambió por el reflector cálido.
- **Idea de Ian** (22/11/2026, `historial/PLAN_V4.8.md`): llevar esa cuadrícula a Cotejo, «parecida a una hoja de Excel».
- **V4.10.19:** la cuadrícula llegó a Calculadoras y Precios (`FondoHoja`), con el borde de selección bajo el cursor. La portada se quedó con su libro mayor: renglones de 22 px, cinco columnas y palomas que se dibujan en orden de lectura al cargar (`LibroMayor`, un lienzo 2D).

## Qué hay hoy en la portada

- El lienzo ocupa del 12 % al 70 % de la altura de la portada (en el teléfono, del 4 % al 38 %) y se desvanece hacia abajo.
- El título (Literata, de 3.4 a 9 rem) queda abajo y se encima con los renglones: hoy hay palomas detrás de las letras.
- Debajo del título van la bajada y los dos botones.
- La portada no anima nada más al cargar; las palomas del libro tardan alrededor de 2 s en completarse.

## Plan

**Un solo lienzo, el mismo componente** (`LibroMayor.jsx`), con la lógica aparte en `lib/celdas.js` para probarla sin navegador.

1. **Cuadrícula de hoja de cálculo** en lugar de las cinco columnas: celdas de 72 × 24 px (56 × 22 en el teléfono), con el mismo gris de los renglones de hoy (`#d3dbda`). Una línea de columna coincide con la orilla izquierda del título.
2. **El lienzo cubre toda la portada,** para que el título quede dentro de la hoja. Se desvanece arriba y abajo, como ahora.
3. **El texto manda:**
   - se miden los renglones del título (con `Range.getClientRects`, no la caja entera), la bajada y los dos botones, con 6 px de margen;
   - las celdas que tocan esas zonas nunca llevan paloma, relleno ni línea marcada;
   - las líneas de la cuadrícula siguen pasando por debajo del texto con el gris tenue de hoy, que ya cumple el contraste;
   - se vuelve a medir al cambiar el tamaño y cuando carga Literata.
4. **Palomas desde el principio:** con el mismo generador fijo de hoy (el dibujo es igual en cada visita), más densas alrededor del título:
   - paloma del color de la marca, una celda ámbar «por revisar» de vez en cuando y renglones grises de importe;
   - aparecen en orden de lectura al cargar, como ahora, en poco más de 1 s.
5. **El cursor** (solo con un mouse o un panel táctil que pasa por encima):
   - la cuadrícula se marca en un círculo de 170 px alrededor del cursor, como en V4.8.3;
   - las celdas libres cercanas (la del cursor y sus vecinas) se rellenan de verde claro y se les traza una paloma verde en 240 ms;
   - a los 4 s se desvanecen en 600 ms, para que la portada vuelva a quedar limpia y el título nunca quede rodeado de marcas;
   - una celda ámbar que el cursor toca se cuadra en verde y así se queda: la misma idea del expediente que se cuadra (A2) y de las palomas de los encabezados (A3).
6. **Teléfono:** no hay cursor. Se ven la cuadrícula y las palomas iniciales, sin nada más.
7. **Movimiento reducido:** las palomas iniciales aparecen todas a la vez; al pasar el cursor, las celdas se rellenan y se vacían sin trazo ni desvanecido.
8. **Costo:** el lienzo dibuja solo mientras hay algo que mover (la entrada, una paloma que se traza o se desvanece, el cursor). Quieto, no consume nada. Va en el código diferido de Cotejo, no en el inicial.

## Qué no cambia

El título, la bajada, los botones, el panel de Xalapa y las demás animaciones de Cotejo (A1 a A5 de V4.10.19).

## Cómo se comprueba

- **Pruebas unitarias** de `lib/celdas.js`: celdas que tocan el texto, generador fijo, celdas cercanas al cursor.
- **En el navegador,** a 1440 y 390 px, con movimiento normal y reducido:
  - ningún píxel de color (paloma, relleno o línea marcada) cae dentro de los renglones del título, la bajada o los botones;
  - al pasar el cursor se rellenan celdas, y a los 4.6 s vuelven a vaciarse (reloj falso);
  - en el teléfono no se rellena nada;
  - sin errores en la consola y sin saltos de diseño (CLS).
