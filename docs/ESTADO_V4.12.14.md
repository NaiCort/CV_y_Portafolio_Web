# Estado de V4.12.14 · Guía para continuar

8 de diciembre de 2026. Pedido de Ian: revisar todo lo conversado del 6 al 8 de diciembre, registrar lo hecho y lo pendiente, dejar las mejoras de las demos como prioridad e investigar cómo hacerlas con lo investigado y las herramientas disponibles; poner aquí las instrucciones para continuar. No cambia nada visible en el sitio.

## Construido

- **Revisión:** los 124 mensajes de Ian de la conversación, la memoria, `SEGUIMIENTO.md`, las decisiones, los `ESTADO_*` desde V4.12.0 y los 18 documentos de investigación.
- **`docs/CONTINUAR.md`:**
  - lo hecho, con versión, paquete y pull request de cada entrega, más lo hecho fuera del repositorio;
  - la receta de cada entrega (lo que funcionó en Psicólogo, Patio 12 y Ladera);
  - las piezas que se reutilizan y los pesos de las fuentes que conviene recortar;
  - el plan de Brío (segunda vuelta), Rosales y Vértice, Cotejo, Revista, Celosía y el CV: estructura, diseño y movimiento con las técnicas por su nombre, legitimidad (DEC-045) y decisiones de Ian;
  - lo demás pendiente, en orden, y lo que no se comprobó.
- **Investigación nueva para la guía:**
  - Taller: los colores de los testigos según ISO 2575. Que todos los autos hagan una autoprueba de focos al dar contacto **no se confirmó**: la guía pide no presentarlo como regla;
  - Brío: animar el ancho de una fuente variable cambia el tamaño del texto y puede mover la página; la guía pide caja fija y medirlo;
  - pesos actuales de las fuentes de cada demo.
- **`docs/investigacion-2026-12/`:** los documentos 00 a 17, formateados con Prettier. Las capturas siguen fuera (5.3 MB).
- **DEC-046:** las demos primero; después el prerender, V4.11, el inglés y LinkedIn.
- **`SEGUIMIENTO.md`** (estado y sección 7), **`CLAUDE.md`** y **`docs/README.md`** apuntan a la guía.
- **`tests/v41214-continuar.test.js`** (4 pruebas).

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.14.md](VALIDACION_V4.12.14.md)).
- Desplegado en producción: no; espera el pull request de Ian.

## Pendiente

- **Ian:** abrir el pull request de `claude/continuar-v4.12.14` y el del Handbook 1.6.0.
- **Siguiente entrega:** Brío, segunda vuelta (V4.10.16), según `CONTINUAR.md` 2.3.
