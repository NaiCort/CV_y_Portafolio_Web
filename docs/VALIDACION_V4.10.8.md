# Validación de V4.10.8

**Entorno:** Node 22, 5 de diciembre de 2026. Cada comando se comprobó con su propio código de salida.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm run format:check` | Código 0 |
| `npm audit --omit=dev --audit-level=high` | Código 0 después de actualizar `react-router` a 7.18.7: 0 vulnerabilidades (antes, 1 alta y 1 moderada) |
| `npm test` | Código 0: 424 pruebas en 49 archivos; las 2 de `tests/v4108-seguimiento.test.js` son nuevas |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: JavaScript inicial de 84.4 KB en la portada y 76.7 KB en las demás rutas (+0.5 KB por el enrutador nuevo) |

**Pruebas de navegador** (el enrutador está en todas las páginas): CV y cotizador, 5 de 5; Patio 12, 13 de 13; Psicólogo, 17 de 17. Las de Ladera, Brío, Taller, Cotejo y Revista no se corrieron.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 5/12/2026 |
| G1 Arquitectura | No aplica | Sin cambios de código |
| G2 Diseño | No aplica | Sin cambios visibles |
| G3 Implementación | Aprobado | Lint, formato, 424 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Auditoría de dependencias de producción sin vulnerabilidades; sin cambios de encabezados |
| G5 Accesibilidad | No aplica | Sin cambios visibles |
| G6 Rendimiento | Aprobado | Presupuesto sin cambios |
| G7 Publicación | No ejecutado | Ian integra |
