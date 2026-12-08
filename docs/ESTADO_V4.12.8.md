# Estado de V4.12.8 · Notas para retomar Celosía

7 de diciembre de 2026. Pedido de Ian: empezar la vuelta de mejoras con Psicólogo, pero antes dejar en el repositorio notas que permitan retomar lo de Blender, y todo lo demás investigado, cuando le toque a Celosía. No cambia nada visible en el sitio.

## Construido

- **`docs/MEJORA_CELOSIA.md`:**
  - punto de partida y diagnóstico frente a Paraíso del Urubó;
  - mejoras por capas: renders nuevos en Blender, puesta en escena, carga escalonada del giro y funciones que faltan;
  - ideas de los sitios de referencia (visualizador de acabados con luz horneada, marcos anidados, comprobar la GPU);
  - herramientas de Blender 5.3: lo que ya trae (con lo comprobado en la PC), recursos CC0, extensiones con versión y tamaño, servidor MCP oficial, IA 3D y salida a la web;
  - orden sugerido y decisiones pendientes de Ian.
- **DEC-043:** el orden de la vuelta de mejoras, una demo a la vez: Psicólogo, Patio 12, Ladera, Brío, Rosales y Vértice, Cotejo, Revista, Celosía y el CV. El encabezado que sigue a la pantalla va dentro de cada entrega.
- **`SEGUIMIENTO.md`:** sección 7 con la vuelta de mejoras y dónde está la investigación de cada demo; Brío, integrado (#104).
- **`CLAUDE.md`, `PLAN_V4.8.md` y `README.md`:** apuntan a las notas y al orden.
- **`ESTADO_V4.10.10.md`:** integrado (pull request #104).
- **`tests/v4128-notas-celosia.test.js`** (3 pruebas): las notas siguen enlazadas desde el índice, `CLAUDE.md` y el seguimiento; conservan sus secciones y herramientas; DEC-043 tiene las nueve partes en orden.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.8.md](VALIDACION_V4.12.8.md)).
- Desplegado en producción: no; espera el pull request de Ian.

## Pendiente

- **Ian:**
  - abrir el pull request de `claude/notas-celosia-v4.12.8`;
  - decidir qué extensiones de Blender se instalan y si se instala el servidor MCP oficial (`MEJORA_CELOSIA.md`, 3.3 y 3.4).
- **Siguiente entrega:** Psicólogo, V4.10.11 (versión 4.12.9).
