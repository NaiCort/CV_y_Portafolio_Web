# Validación de V4.10.14

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Suites de navegador sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 557 pruebas en 64 archivos. Nuevas en `v41014-patio`: el punto de enfoque y el color de cada foto mientras carga |
| `npm run build` | Código 0 |
| `npm run test:browser:restaurante:v424` | Código 0: 7 de 7. Ahora exige `object-fit: cover` en las fotos de la Carta |
| `npm run test:browser:restaurante:v41014` | Código 0: 3 de 3 (390 px con y sin movimiento, 1440 px). Nueva: color mientras carga, grano de papel, recorte al bajar, reacomodo al evitar el huevo, y la foto que viaja al abrir y al cerrar el plato (dos transiciones, ninguna con movimiento reducido ni al elegir cómo pedir), con el foco de vuelta en «Ver y personalizar» y axe sin hallazgos |
| `npm run test:browser:restaurante`, `:v423`, `:v424`, `:v425`, `:menu` | Código 0: 13, 14, 7, 9 y 4 escenarios. Una tras otra, sin el atasco intermitente de v425 |
| `npm run audit:presupuesto` | Código 0: el código inicial no cambia (93.4 y 85.6 KB) |
| `node scripts/encimados.mjs /restaurante,/restaurante/carta` | 0 casos con problemas |

## Revisión

- **Hojas de contacto** de las 48 fotos recortadas por el centro en 4:3 y 1:1: el plato queda completo o casi en 46; el vino y el café llevan enfoque propio.
- **Colores mientras carga:** hoja con las 48 fotos y su color. El color más frecuente salía casi negro; el promedio del centro sí representa cada plato.
- **Capturas del movimiento** en Edge a 1440 y 390 px: foto a medio viaje al abrir y al cerrar, recorte a medio destapar, categoría «Postres» a los 90 ms del cambio. Con framer-motion, «Postres» se veía vacía en ese momento; con el FLIP propio aparece con su fundido.
- **Capturas antes y después** de la Carta a 1440 y 390 px, y del diálogo del plato (hamburguesa, foto vertical) a 1280 y 390 px: sin franjas vacías.
