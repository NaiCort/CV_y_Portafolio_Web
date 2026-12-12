# Validación de V4.12.20 · Investigación general al Handbook

12 de diciembre de 2026. El detalle de lo hecho está en `ESTADO_V4.12.20.md`.

## Antes de quitar

- **Quién cita cada documento:** se buscaron los 13 nombres en `src`, `tests`, `scripts` y `docs`. Dos comentarios de código y una prueba los citaban. Ahora 29 documentos, `CLAUDE.md` incluido, apuntan al Handbook.
- **DEC-045:** se comprobó qué datos de ley, salud y dinero de las demos solo tenían su fuente en los documentos trasladados. Eran los de Psicólogo y el de Profeco en Brío; sus fuentes quedan en las fichas.
- **Handbook:** el validador (`scripts/validate_handbook.py`) da 0 errores con 1712 documentos y 54 lecciones; las 16 pruebas unitarias pasan; las 29 vistas generadas no tienen diferencias.

## Después de quitar

- **Lint:** sin errores.
- **Formato:** Prettier sin diferencias (`--end-of-line auto`).
- **Pruebas:** 70 archivos, 644 pruebas aprobadas.
- **Compilación:** correcta.
- **Presupuesto:** 6 de 6. JavaScript sin cambio (93.6 y 85.8 KB). CSS de 8.9 a 9.0 KB en la portada y de 5.4 a 5.5 KB en las demás rutas, por la skill dentro de `.claude/`.
- **Impeccable:** los 63 archivos de la instalación del equipo coinciden con los de la etiqueta `skill-v4.13.1` (hash de Git, con saltos LF); los cuatro agentes descargados también. Se copiaron 58: los cinco del modo live quedaron fuera.
- **Enlaces de documentos:** 339 archivos Markdown (los de la skill incluidos), sin enlaces rotos.
- **Pruebas de navegador:** no se corrieron; solo cambian dos comentarios de código.
