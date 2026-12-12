# Validación de V4.12.19 · Limpieza del repositorio

12 de diciembre de 2026. Cómo se comprobó que la limpieza no rompió nada. El detalle de lo hecho está en `ESTADO_V4.12.19.md`.

## Antes de quitar

- **Ramas:** `git merge-base --is-ancestor` confirmó que las cuatro ramas estaban completas dentro de `origin/main` antes de borrarlas.
- **Código sin uso:** se siguieron las importaciones desde `src/main.jsx`, el prerender (`entry-server.jsx`) y `vite.config.js`, contando `import()` diferidos e `import.meta.glob`. Después de quitar, solo `entry-server.jsx` queda fuera de ese recorrido, y lo compila el prerender.
- **Archivos de `public/`:** cada archivo se cruzó con el código, también los nombres armados con plantillas (anchos, cuadros numerados, `${id}`).
- **Registro unido de Patio 12:** cada una de las cinco secciones es idéntica al archivo original. El único cambio es la nota «foto sustituida», que ahora dice «registro v4.10.13 de este archivo».

## Después de quitar

- **Lint:** sin errores.
- **Formato:** Prettier sin diferencias (`--end-of-line auto`).
- **Pruebas:** 70 archivos, 644 pruebas aprobadas. Antes eran 645; la que falta es el caso de Psicólogo del selector retirado.
- **Compilación:** correcta. `dist/` ya no trae `icons.svg` ni los registros de origen.
- **Presupuesto:** 6 de 6.
  - JavaScript inicial: 93.6 y 85.8 KB, sin cambio.
  - CSS inicial: de 9.1 a 8.9 KB en la portada y de 5.7 a 5.4 KB en las demás rutas.
  - Medido aparte: con la copia vieja de la skill todavía presente, el CSS medía 9.0 y 5.5 KB. Esa copia aportaba 0.1 KB; lo demás venía del código quitado.
- **Pruebas de navegador** (Edge, `vite preview`):
  - `verify-restaurante-v424.mjs`: 7 de 7, incluida la de huellas, que ahora lee el registro unido;
  - `verify-restaurante-v425.mjs`: 9 de 9, incluidas las huellas de V4.2.5 y V4.10.13;
  - `verify-psicologo.mjs`: 28 de 28, sin el selector retirado.
- **Créditos de Patio 12:** la página servida enlaza `docs/registros/fotos-origen-patio12.json` en GitHub. El enlace funciona cuando esta rama llega a `main`.
- **Enlaces de los documentos:** un script revisó todos los enlaces relativos de `docs/`, `README.md`, `CLAUDE.md` y `CHANGELOG.md`; ninguno apunta a un archivo inexistente. Cinco ya estaban rotos en `README_PATIO12_V4.2.5.md`, el README del repositorio anterior, y se corrigieron al archivarlo.

## Sin comprobar

- Que Vercel publique esta entrega al fusionarla: la fusión de Cotejo (#117) no se publicó.
- El renglón del aviso de 10 GB y el dominio «+1» de Vercel: se necesita la sesión de Ian.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 12/12/2026: identificar lo que sobra; luego «All of it, per report» sobre `AUDITORIA_LIMPIEZA_2026-12-12.md` |
| G1 Arquitectura | Aprobado | Sin cambios de estructura del sitio; los registros pasan a `docs/registros/` y lo viejo a `docs/historial/` |
| G2 Diseño | No aplica | Nada visible cambia, salvo el destino de un enlace de créditos |
| G3 Implementación | Aprobado | Lint, formato, 644 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; se publica menos (`icons.svg` y los registros ya no salen en el sitio) |
| G5 Accesibilidad | No aplica | Sin cambios de interfaz |
| G6 Rendimiento | Aprobado | CSS inicial 0.2 y 0.3 KB menor; JavaScript igual |
| G7 Publicación | No ejecutado | Ian abre el pull request; antes, Vercel debe publicar Cotejo |
