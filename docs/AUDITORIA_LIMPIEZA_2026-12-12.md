# Auditoría de limpieza del portafolio

12 de diciembre de 2026. Revisión completa de `main` en `0466a06` (V4.10.19). Cada punto lleva una propuesta para que Ian decida.

**Aplicada en V4.12.19:** Ian aprobó aplicar todo el informe («All of it, per report»). Lo hecho, y lo que cambió al revisarlo de cerca, está en `ESTADO_V4.12.19.md`. Dos ajustes:
- `LOCALES_V4.2.5.md` se quedó, porque sigue vigente y cita sus fuentes;
- del duplicado se quitó la copia de `investigacion-2026-12/`, porque la otra la citan `CLAUDE.md`, el código y una prueba.

Para la bitácora se eligió la opción A.

Propuestas posibles: **Borrar**, **Archivar** (mover a una carpeta de historial), **Mover** (fuera de `public/`, para que no se publique) o **Conservar**.

## 0. Antes de limpiar: Cotejo no llegó a producción

- Producción sigue en `8234d26` (Taller, V4.10.18).
- La fusión de Cotejo (`0466a06`, PR #117) no tiene publicación en Vercel: ni de producción ni en cola.
- Se comprobó en el sitio: `/despacho/literata-cotejo.woff2` no existe y todavía se sirve la fuente anterior.
- Arreglo: en Vercel, abrir **Deployments** y usar **Redeploy** sobre la última publicación de producción, o publicar `main` desde ahí.

## 1. Ramas

Las cuatro ramas de trabajo ya están fusionadas en `main`. No queda nada en ellas que no esté en `main`. Existen en GitHub y en la copia local.

| Rama | Fusionada en | Propuesta |
|---|---|---|
| `claude/brio-v4.10.16` | PR #113 | Borrar |
| `claude/brio-v4.10.17` | PR #114 | Borrar |
| `claude/taller-v4.10.18` | PR #115 y #116 | Borrar |
| `claude/cotejo-v4.10.19` | PR #117 | Borrar |

Para que no se vuelvan a juntar, hay dos opciones:
- activar en GitHub **Settings → General → Automatically delete head branches**, que borra la rama al fusionar el PR;
- o que Claude la borre después de cada fusión.

No hay etiquetas (tags).

## 2. Vercel

### Los tres dominios

Vercel crea solos los tres primeros por cada publicación de producción. No son despliegues aparte ni ocupan espacio:

1. `cv-y-portafolio-web.vercel.app`: el dominio del sitio.
2. `cv-y-portafolio-web-git-main-…vercel.app`: el alias de la rama `main`.
3. `cv-y-portafolio-9p3gd13mq-…vercel.app`: la dirección fija de esa publicación.

El «+1» es un dominio más que no se ve desde aquí. Conviene revisarlo en **Settings → Domains**: si es un dominio viejo (por ejemplo, de Multiples_Demos), se puede quitar.

### El límite de 10 GB

- En el plan Hobby, el único límite de 10 GB es la **Fast Origin Transfer**: 10 GB al mes.
- Fuentes: vercel.com/docs/plans/hobby y vercel.com/docs/manage-cdn-usage.
- Según Vercel, ese consumo viene de Functions, Middleware, Blob e ISR.
- Este sitio no usa ninguna de esas cuatro: es estático, con reescrituras en `vercel.json`. Por eso no debería consumir de ese límite. El peso del repositorio tampoco cuenta ahí.
- Si el aviso es de ese renglón, lo más probable es que venga de otro proyecto de la misma cuenta. En **Usage → Fast Origin Transfer** hay un desglose por proyecto.
- Si el aviso es de otro renglón (por ejemplo, Fast Data Transfer, que en Hobby es de 100 GB), hay que ver cuál es antes de decidir.

Si el consumo resulta ser de este sitio, los archivos más pesados que se sirven son:

| Archivo | Peso |
|---|---|
| `public/revista/audio/prisma-clean-soul.mp3` | 4.1 MB |
| `public/revista/audio/umbral-gymnopedie-1.mp3` | 2.5 MB |
| `public/revista/audio/rubor-night-on-the-docks.mp3` | 2.5 MB |
| `public/cv/certificados/curador-de-datos.pdf` | 1.8 MB |
| `public/cv/certificados/finder.pdf` | 1.8 MB |

Hay otro detalle: `vercel.json` solo da caché larga a `/assets/`. Fotos, fuentes y audio de `public/` se vuelven a pedir en cada visita (respuesta 304). Eso cuenta en solicitudes, no en gigas.

## 3. Código que la app ya no usa

Se siguieron todas las importaciones desde `src/main.jsx`, el prerender y `vite.config.js`. Estos archivos no los carga ninguna página:

| Archivo | Qué es | Propuesta |
|---|---|---|
| `src/App.css` | Resto de la plantilla de Vite | Borrar |
| `src/assets/hero.png`, `react.svg`, `vite.svg` | Resto de la plantilla de Vite (24 KB) | Borrar |
| `public/icons.svg` | Íconos de la plantilla de Vite (Bluesky y otros); se publica sin uso | Borrar |
| `src/hooks/useDemoNavigation.js` | Gancho viejo, sin uso desde V4.1 | Borrar |
| `src/components/ThemeSwitcher.jsx` | Selector de temas que Psicólogo dejó de usar en V4.10.11; solo lo carga una prueba | Borrar, junto con su parte de `tests/v4121-pliegue.test.jsx` |
| `@types/react` y `@types/react-dom` (en `package.json`) | Tipos de TypeScript; el proyecto no usa TypeScript | Conservar, o quitar si prefieres menos dependencias (el editor los usa para autocompletar) |

## 4. Archivos de `public/` (se publican)

Se cruzó cada archivo de `public/` con el código, contando también los nombres armados con plantillas (anchos `-640`, cuadros `00.webp` a `59.webp`, `${id}.webp`). **Todas las fotos, fuentes, videos, audios y PDF se usan.** Las excepciones:

| Archivo | Qué es | Propuesta |
|---|---|---|
| `public/icons.svg` | Ver sección 3 | Borrar |
| `public/restaurante/fotos-origen-v4.2.1.json`, `-v4.2.4.json`, `-v4.2.5.json`, `-v4.10.6.json`, `-v4.10.13.json` | Registro de origen de las fotos de Unsplash: cinco archivos que se fueron sumando por versión. Se publican, pero no los lee ninguna página | Mover a `docs/` y unir en uno solo; hay que actualizar `LICENCIAS.md` y `FICHA_RESTAURANTE.md` |
| `public/restaurante/fuentes-origen.css.txt` | CSS de Google Fonts del que salieron las fuentes de Patio 12 | Mover a `docs/` |
| `public/cafe/fotos/fotos-origen.json` | Registro de origen de las fotos de Ladera | Mover a `docs/` |
| `public/**/LICENSE-*.txt` (27 archivos) | Licencias de las fuentes y bibliotecas | **Conservar**: la licencia OFL pide distribuirlas junto con las fuentes |

## 5. Documentos

### Duplicados exactos

| Archivo | Duplica a | Propuesta |
|---|---|---|
| `docs/INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md` | `docs/investigacion-2026-12/16_Respiracion_y_transiciones.md` (idéntico, 7,641 caracteres) | Borrar uno y corregir las referencias al otro |

### Obsoletos

| Archivo | Por qué | Propuesta |
|---|---|---|
| `docs/README_PATIO12_V4.2.5.md` | README del repositorio anterior (Multiples_Demos) | Archivar o borrar |
| `docs/FICHA_PSICOLOGO_ANTERIOR.md` | Ficha del diseño de cuatro temas, sustituido en V4.10.1 | Archivar |
| `docs/LOCALES_V4.2.5.md` | Referencias de los locales de Patio 12 en V4.2.5; revisar si `MAPA_RESTAURANTE.md` ya lo cubre | Revisar y archivar |
| `docs/PLAN_V4.8.md` | Plan de V4.8 a V4.11; el orden vigente está en `CONTINUAR.md` (26 referencias apuntan a él) | Archivar, dejando una línea en `CONTINUAR.md` |

### Investigaciones viejas cubiertas por `investigacion-2026-12/`

Siguen valiendo como fuente de los datos citados (DEC-045), así que no conviene borrarlas.

| Archivo | Lo cubre ahora | Propuesta |
|---|---|---|
| `INVESTIGACION_PSICOLOGO.md`, `_2`, `_DISENO`, `_DISENO_2` | `04_Psicologo.md` | Archivar |
| `INVESTIGACION_DESPACHO_2.md` | `09_Cotejo.md` y `INVESTIGACION_DESPACHO.md` | Archivar |
| `INVESTIGACION_CV.md` e `IDEAS_CV.md` | `02_CV_y_Portafolio.md` | Conservar hasta la ronda del CV |

### Bitácora por versión

- `ESTADO_V*.md` (102) y `VALIDACION_V*.md` (102) suman 204 archivos y unos 990 KB: tres cuartas partes de `docs/`.
- Gran parte repite el `CHANGELOG.md` y la historia de git.
- `CLAUDE.md` pide crearlos en cada entrega, así que cambiar esto también cambia esa regla.

Hay tres opciones:
- **A. Archivar** todo lo anterior a V4.10 (unos 150 archivos) en `docs/historial/`, sin borrar nada.
- **B. Uno por demo:** juntar el estado y la validación de cada demo en su ficha, y dejar de crear dos archivos por versión.
- **C. Conservar** como está.

## 6. Herramientas de Claude dentro del repositorio

| Carpeta | Qué es | Propuesta |
|---|---|---|
| `.claude/skills/impeccable/` (55 archivos, 1.7 MB) | Copia vieja de la skill (versión 4.8.2). En tu equipo ya está la 4.13.1 global, y por tener las dos aparece duplicada en la lista de skills | Borrar la copia del repositorio |
| `.claude/skills/` (otras 8 skills de calidad web, unos 200 KB) | Solo existen en este repositorio | Conservar, o moverlas a tus skills globales si las quieres en otros proyectos |

## 7. Scripts

- Los 37 scripts se usan: los llama `package.json`, otro script o una ficha, o generan un recurso del sitio (Blender, WebP, relieves).
- Para Patio 12 hay seis suites de navegador distintas (`verify-restaurante*.mjs`). Se podrían unir en una, pero sirven y no estorban.
- Propuesta: **Conservar**.

## 8. Lo que no es problema

- El repositorio pesa unos 48 MB, más 46 MB de historia de git. No cuenta para ningún límite de Vercel; el de subida por línea de comandos es de 100 MB y aquí no se usa.
- En la copia local, `dist/` y `test-results/` ya están en `.gitignore` y no se suben.
- Todas las dependencias de `package.json` se usan, salvo los tipos de la sección 3.
