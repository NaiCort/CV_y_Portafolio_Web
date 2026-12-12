# Validación de V4.10.20 · Cotejo

12 de diciembre de 2026. Node 26.14.0, Windows 11. Las suites de navegador corren sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`. El detalle de lo hecho está en `ESTADO_V4.10.20.md`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check --end-of-line auto .` | Sin diferencias |
| `npm test` | Código 0: 651 pruebas en 71 archivos. Las 7 nuevas de `v41020-cotejo` cubren la columna alineada con el título, las celdas excluidas con margen, el dibujo fijo que nunca toca el texto, la mayor densidad junto al título, las celdas cercanas al cursor y el avance de un trazo |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | 6 de 6, sin cambios: JavaScript inicial de 93.6 de 94 KB en la portada y 85.8 de 86 KB en las demás rutas |
| `npm run test:browser:despacho:v41020` | 3 de 3. Ver el detalle abajo |
| `npm run test:browser:despacho:v41019` | 8 de 8 |
| `npm run test:browser:despacho` | 5 de 5, de 320 a 1440 px |
| `node scripts/encimados.mjs /despacho` | Sin casos |
| `node scripts/cwv.mjs /despacho` (teléfono de 390 px, CPU 4× más lenta, 4G lenta) | Portada: LCP de 2.25, 2.26 y 2.30 s, CLS 0.001 (en V4.10.19, de 2.04 a 2.15 s). Calculadoras y Precios, que no cambiaron, subieron lo mismo hoy (de 1.94 a 2.10 s y de 1.98 a 2.18 s): la diferencia es del equipo, no del lienzo. El LCP sigue siendo la bajada |

**Qué revisa `test:browser:despacho:v41020`:**

- **Escritorio, 1440 px, con movimiento:**
  - más de 40 celdas palomeadas al cargar y ninguna rellenada sin cursor;
  - un barrido del mouse por toda la portada rellena más de 20 celdas;
  - ningún píxel del lienzo dentro de los renglones del título, la bajada o los botones es distinto del gris de la cuadrícula;
  - a los 4.8 s (reloj falso) no queda ninguna celda rellenada;
  - auditoría de accesibilidad con axe.
- **Escritorio, movimiento reducido:** las palomas iniciales están desde el primer cuadro y no cambian después; el cursor rellena celdas; ningún color sobre el texto.
- **Teléfono, 390 px, táctil:** hay palomas iniciales; tocar el título no rellena nada; ningún color sobre el texto; axe.

## Revisado a ojo

- En Edge, a 1440 px: el rastro del cursor rellena celdas en diagonal y deja el título limpio; a 375 px, las palomas quedan a los lados y sobre el título, sin tocar el texto.
- Consola sin errores.
