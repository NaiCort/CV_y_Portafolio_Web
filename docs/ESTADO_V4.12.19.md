# Estado de V4.12.19 · Limpieza del repositorio

12 de diciembre de 2026. Ian pidió revisar todo el portafolio y encontrar lo que ya no se necesita: duplicado, inservible o innecesario. Primero se identificó (`AUDITORIA_LIMPIEZA_2026-12-12.md`) y luego Ian aprobó aplicar todo el informe («All of it, per report»).

**Versión:** el paquete pasa a 4.12.19. No cambia nada de lo que ve un visitante, salvo un enlace de la página de créditos de Patio 12.

## Hecho

### Ramas

- Se borraron en GitHub y en la copia local las cuatro ramas ya fusionadas: `claude/brio-v4.10.16`, `claude/brio-v4.10.17`, `claude/taller-v4.10.18` y `claude/cotejo-v4.10.19`.
- En GitHub queda solo `main`, más la rama de esta entrega mientras su pull request esté abierto.
- De aquí en adelante, Claude borra su rama en cuanto Ian fusiona el pull request.

### Código sin uso

- Restos de la plantilla de Vite: `src/App.css`, `src/assets/hero.png`, `react.svg`, `vite.svg` y `public/icons.svg`.
- `src/hooks/useDemoNavigation.js`, sin uso desde V4.1.
- `src/components/ThemeSwitcher.jsx`: Psicólogo dejó de usarlo en V4.10.11. Su caso se quitó de `tests/v4121-pliegue.test.jsx`, que sigue probando los selectores de Brío y Taller. Los estilos `.demo-theme-switcher` se quedan, porque los usan esos dos.
- **Efecto medido:** Tailwind busca nombres de clase en todos los archivos del repositorio (también en `.claude/`), así que deja de generar las que solo aparecían en lo que se quitó. El CSS inicial comprimido baja de 9.1 a 8.9 KB en la portada y de 5.7 a 5.4 KB en las demás rutas.

### Registros de origen fuera de `public/`

- Los cinco registros de Patio 12 (`fotos-origen-v4.2.1`, `-v4.2.4`, `-v4.2.5`, `-v4.10.6` y `-v4.10.13`) se reunieron en `docs/registros/fotos-origen-patio12.json`, una sección por versión. El contenido es el mismo; se comprobó campo por campo.
- `public/cafe/fotos/fotos-origen.json` pasó a `docs/registros/fotos-origen-ladera.json`.
- `public/restaurante/fuentes-origen.css.txt` pasó a `docs/registros/fuentes-origen-patio12.css.txt`.
- Pruebas, scripts, comentarios y documentos apuntan a las rutas nuevas.
- La página `/restaurante/creditos-fotos.html` enlazaba el registro de V4.2.5 dentro del sitio. Ahora enlaza el registro completo en GitHub, igual que su otro enlace a `RECURSOS_RESTAURANTE.md`.

### Documentos

- **Duplicado:** se quitó `investigacion-2026-12/16_Respiracion_y_transiciones.md`, idéntico a `INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md`. Se dejó este porque lo citan `CLAUDE.md`, el código de Psicólogo y una prueba; el índice de la investigación apunta a él.
- **Archivados en `docs/historial/`** (160 archivos, sin borrar nada):
  - los `ESTADO_V*.md` y `VALIDACION_V*.md` de V4.1 a V4.9 (152);
  - `README_PATIO12_V4.2.5.md`, el README del repositorio anterior;
  - `FICHA_PSICOLOGO_ANTERIOR.md`;
  - `PLAN_V4.8.md` (el orden vigente está en `CONTINUAR.md`);
  - `INVESTIGACION_PSICOLOGO.md`, `_2`, `_DISENO` y `_DISENO_2`;
  - `INVESTIGACION_DESPACHO_2.md`.
- Todas las rutas y enlaces a esos archivos se corrigieron. Al terminar, ningún enlace relativo de los documentos apunta a un archivo inexistente.
- **Se quedó, después de revisarlo:** `LOCALES_V4.2.5.md`. Patio 12 sigue mostrando esos ocho puntos y es el único documento que cita la fuente de cada uno (DEC-045).

### Herramientas

- Se quitó `.claude/skills/impeccable/`, la copia 4.8.2 de la skill (55 archivos, 1.7 MB). Queda la 4.13.1 instalada en el equipo de Ian, así que deja de aparecer dos veces.
- Las otras ocho skills de calidad web se quedan en el repositorio.

### Corrección encontrada en el camino

- `tests/v41019-cotejo.test.jsx` (V4.10.19) comparaba el CSS con saltos de línea de Linux. En una copia de Windows los archivos llegan con CRLF y la prueba fallaba; en GitHub pasaba. Ahora quita los `\r` al leer.

## Se queda como estaba

- Todas las fotos, fuentes, videos, audios y PDF de `public/`: se usan.
- Las 27 licencias `LICENSE-*.txt`: la licencia OFL pide distribuirlas con las fuentes.
- Los 37 scripts y las dependencias, incluidos `@types/react` y `@types/react-dom`, que el editor usa para autocompletar.
- Los `ESTADO_`/`VALIDACION_` de V4.10 y V4.12 siguen en `docs/`, y cada entrega sigue creando los suyos.

## Pendiente de Ian (fuera del repositorio)

- **Vercel no publicó Cotejo.** Producción sigue en `8234d26` (Taller); la fusión `0466a06` (#117) no generó ninguna publicación. Arreglo: **Deployments → Redeploy** en el proyecto. Al fusionar esta entrega, Vercel debería publicar `main` con Cotejo y la limpieza juntos; conviene confirmarlo.
- **El dominio «+1»** de Vercel (Settings → Domains): quitarlo si es de un proyecto anterior.
- **El aviso de 10 GB:** en Usage, ver qué renglón y qué proyecto lo consume. Si es Fast Origin Transfer, este sitio estático no lo usa.
- **Opcional:** en GitHub, Settings → General → «Automatically delete head branches».
