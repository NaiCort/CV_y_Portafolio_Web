# Validación de V4.12.14

**Entorno:** Node 26, Windows 11, 8 de diciembre de 2026. Cada comando se comprobó con su propio código de salida.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | «All matched files use Prettier code style!». La copia de Windows tiene CRLF; Git guarda LF, como en CI |
| `npm audit --omit=dev --audit-level=high` | 0 vulnerabilidades |
| `npm test` | Código 0: 570 pruebas en 66 archivos; las 4 de `tests/v41214-continuar.test.js` son nuevas |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: JavaScript inicial de 93.4 KB en la portada y 85.6 KB en las demás rutas, sin cambios |

**Arreglo de una prueba:** la primera corrida falló en `tests/v41015-ladera.test.jsx` («con movimiento reducido los niveles cambian sin transición»). La prueba buscaba un salto de línea `\n` en `cafe.css`, y la copia de trabajo de Windows tiene CRLF después de integrar #111. En CI (LF) pasaba. Ahora la prueba normaliza los finales de línea antes de buscar; no cambia lo que comprueba.

**Pruebas de navegador:** no se corrieron; no hay cambios de código del sitio.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 8/12/2026; DEC-046 |
| G1 Arquitectura | No aplica | Sin cambios de código del sitio |
| G2 Diseño | No aplica | Sin cambios visibles |
| G3 Implementación | Aprobado | Lint, formato, 570 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; auditoría de producción sin vulnerabilidades. Los documentos copiados no tienen datos personales ni secretos (se revisó antes de copiarlos) |
| G5 Accesibilidad | No aplica | Sin cambios visibles |
| G6 Rendimiento | Aprobado | Presupuesto sin cambios |
| G7 Publicación | No ejecutado | Ian integra |
