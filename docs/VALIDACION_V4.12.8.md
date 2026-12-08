# Validación de V4.12.8

**Entorno:** Node 22, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm run format:check` | Sin diferencias de estilo. En esta copia de Windows (`core.autocrlf=true`) Prettier avisa de los finales de línea CRLF en todos los archivos, así que se comprobó con `prettier --check --end-of-line auto .`: «All matched files use Prettier code style!». Git guarda LF, como en CI |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades |
| `npm test` | Código 0: 513 pruebas en 59 archivos; las 3 de `tests/v4128-notas-celosia.test.js` son nuevas |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: JavaScript inicial de 93.3 KB en la portada y 85.5 KB en las demás rutas, sin cambios |

**Pruebas de navegador:** no se corrieron; no hay cambios de código.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 7/12/2026; DEC-043 |
| G1 Arquitectura | No aplica | Sin cambios de código |
| G2 Diseño | No aplica | Sin cambios visibles |
| G3 Implementación | Aprobado | Lint, formato, 513 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Auditoría de dependencias de producción sin vulnerabilidades; sin cambios de encabezados |
| G5 Accesibilidad | No aplica | Sin cambios visibles |
| G6 Rendimiento | Aprobado | Presupuesto sin cambios |
| G7 Publicación | No ejecutado | Ian integra |
