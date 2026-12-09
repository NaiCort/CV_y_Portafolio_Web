# Estado de V4.10.14 · Patio 12

8 de diciembre de 2026. Tercera entrega de Patio 12. Pedido de Ian, con una captura de la Carta: acomodar mejor las fotos de los platos, que «no caben» en su espacio, y revisar qué más se puede mejorar en el diseño y el movimiento con lo investigado. Ian aprobó las cinco mejoras propuestas. Rama `claude/patio12-fotos`, desde `main` (`1049692`).

**Versión:** el paquete pasa a 4.12.12.

## Construido

### Fotos que llenan su marco

- **Causa:** el marco de la foto es 4:3 (o cuadrado en la Carta ancha) y la foto usaba `object-fit: contain`: se encogía entera y el resto quedaba en gris. Las fotos van de 0.54 (vino, vertical) a 1.78 (cochinita, muy horizontal); solo 10 de 48 son 4:3.
- **Arreglo:** `object-fit: cover`, recortada por el centro. Se revisaron las 48 en hojas de contacto, recortadas en 4:3 y en 1:1: en 46 el plato queda completo o casi. El vino y el café llevan **punto de enfoque** propio (`object-position`, mapa `FOCOS` en `data/fotos.js`).
- Vale en las tarjetas de la Carta y en el diálogo del plato. Capturas antes y después a 1440 y 390 px.

### Diseño y movimiento (aprobado por Ian: «Sí, las cinco»)

Cinco técnicas de lo investigado el 7/12/2026 (investigaciones 12, 13 y 14). Sin dependencias nuevas; con movimiento reducido, nada se mueve.

1. **Color de la foto mientras carga** (*dominant color placeholder*): el color promedio del centro de cada una de las 48 fotos, calculado una vez con Pillow (`COLORES` en `data/fotos.js`), es el fondo de la foto hasta que llega. Antes era gris. Primero se probó el color más frecuente, pero salía casi negro por las sombras.
2. **Grano de papel en la carta** (idea de Table Tales): ruido fractal de SVG (`feTurbulence`) en un mosaico de 240 px y 7 % de opacidad, sin archivos de imagen. Acompaña a las líneas de puntos entre el plato y su precio.
3. **Aparición con recorte ligada al scroll** (*clip-path reveal*, patrón de Evolveify): al bajar por la carta, cada foto se destapa de abajo hacia arriba, como cuando se levanta la tapa de un plato (`animation-timeline: view()`). Solo CSS. Doble guardia: `@supports` y `prefers-reduced-motion`; donde no se admite, la foto está quieta.
4. **Reacomodo FLIP al filtrar** (*First, Last, Invert, Play*, `hooks/useReacomodo.js`): al buscar o filtrar, los platos que se veían se deslizan a su nuevo lugar (280 ms) y los que llegan de lejos aparecen con un fundido.
   - Primero se hizo con `layout` de framer-motion. Al cambiar de categoría, la sección venía deslizándose desde miles de píxeles más abajo y la carta se veía vacía un instante.
   - Se cambió por un FLIP propio con la Web Animations API, como el vuelo al carrito. Solo se desliza lo que estaba a la vista y queda a menos de una pantalla de distancia.
   - La lista ya no se vuelve a montar con cada filtro: cada tarjeta conserva la foto que se estaba viendo.
5. **La foto viaja de la tarjeta al diálogo** (*shared element transition*, API de View Transitions, `components/fotoCompartida.js`): al abrir un plato desde la Carta o desde los destacados del Inicio, su foto crece hasta el diálogo (300 ms), y al cerrarlo regresa a su tarjeta.
   - Si antes hay que elegir cómo se pide, si la tarjeta no está en pantalla, si el navegador no tiene la API o con movimiento reducido, el diálogo cambia como antes.
   - Al agregar al pedido, el diálogo se cierra con el vuelo al carrito y no con esta transición.
   - Se probó `<ViewTransition>` de React 19.3, pero el diálogo es nativo (`showModal`) y se abre fuera de una transición de React. Por eso se usa la API del navegador con `flushSync`.

### Ramas

- En GitHub solo queda `main`. Se borraron 26 ramas, todas ya fusionadas (comprobado con `git merge-base --is-ancestor`). La regla quedó en `CLAUDE.md`.

## Validación

En `VALIDACION_V4.10.14.md`.
