# Estado de V4.10.8 · Documento de seguimiento

5 de diciembre de 2026. Pedido de Ian: que el documento de seguimiento (el Word con el que da instrucciones) quede en el repositorio, para que cada vez que se lea el repositorio también se lea esa información. No cambia nada visible en el sitio.

## Construido

- **`docs/SEGUIMIENTO.md`**, con el contenido del documento de Ian:
  - cómo se trabaja con Claude, con una plantilla de pedido;
  - qué es el proyecto;
  - las reglas que más se olvidan;
  - lo construido;
  - las decisiones que más importan;
  - la lista fija de cada entrega;
  - lo que falta, en orden;
  - datos técnicos;
  - lecciones aprendidas.
- **`CLAUDE.md`:**
  - una sección nueva al principio, «Leer primero: seguimiento»;
  - cada entrega actualiza ahora también `docs/SEGUIMIENTO.md`;
  - Patio 12 figura como integrado (pull request #93).
- **`docs/README.md` y `docs/historial/PLAN_V4.8.md`:** el documento en el índice; Ladera pasa a V4.10.9.
- **`ESTADO_V4.10.7.md`:** desplegado (pull request #94).
- **`tests/v4108-seguimiento.test.js`** (2 pruebas):
  - `CLAUDE.md` manda leer el documento antes de la metodología, y lo pide en cada entrega;
  - el índice lo enlaza;
  - el documento conserva sus secciones;
  - el documento dice la versión de `package.json`, así que una entrega que suba la versión sin actualizarlo hace fallar las pruebas.

- **Dependencias:** CI falló en `npm audit --omit=dev --audit-level=high` por vulnerabilidades nuevas en `react-router` (7.18.4 y anteriores; una alta). `react-router-dom` y `react-router` pasan de 7.18.2 a 7.18.7, dentro de la misma versión mayor. La auditoría de producción queda sin vulnerabilidades.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.10.8.md](VALIDACION_V4.10.8.md)).
- Desplegado en producción: sí; Ian lo integró (pull request #95).

## Pendiente

- **Ian:**
  - integrar;
  - archivar o borrar `Digital-Development-Handbook-Claude`.
- **Siguiente entrega:** Ladera (V4.10.9).
