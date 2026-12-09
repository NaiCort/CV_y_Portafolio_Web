# Estado de V4.10.14 · Patio 12

8 de diciembre de 2026. Tercera entrega de Patio 12. Pedido de Ian, con una captura de la Carta: acomodar mejor las fotos de los platos, que «no caben» en su espacio, y revisar qué más se puede mejorar en el diseño y el movimiento con lo investigado. Rama `claude/patio12-fotos`, desde `main` (`1049692`).

**Versión:** el paquete pasa a 4.12.12.

## Construido

### Fotos que llenan su marco

- **Causa:** el marco de la foto es 4:3 (o cuadrado en la Carta ancha) y la foto usaba `object-fit: contain`: se encogía entera y el resto quedaba en gris. Las fotos van de 0.54 (vino, vertical) a 1.78 (cochinita, muy horizontal); solo 10 de 48 son 4:3.
- **Arreglo:** `object-fit: cover`, recortada por el centro. Se revisaron las 48 en hojas de contacto, recortadas en 4:3 y en 1:1: en 46 el plato queda completo o casi. El vino y el café llevan **punto de enfoque** propio (`object-position`, mapa `FOCOS` en `data/fotos.js`).
- Vale en las tarjetas de la Carta y en el diálogo del plato. Capturas antes y después a 1440 y 390 px.

### Ramas

- En GitHub solo queda `main`. Se borraron 26 ramas, todas ya fusionadas (comprobado con `git merge-base --is-ancestor`). La regla quedó en `CLAUDE.md`.

## Pendiente de la decisión de Ian

- Mejoras de diseño y movimiento propuestas el mismo día.

## Validación

En `VALIDACION_V4.10.14.md`.
