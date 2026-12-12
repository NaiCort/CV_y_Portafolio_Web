# 02 · CV y Portafolio Web (portada, catálogo de demos y lo común)

7 de diciembre de 2026. Basado en:
- el sitio publicado (`e4658a7`), visto hoy a 1440 y 390 px;
- `FICHA_CV.md`, `IDEAS_CV.md` y `RENDIMIENTO.md`;
- el código de `src/pages/Bienvenida.jsx` y `scripts/prerender.mjs`.

Herramientas citadas: ver `Handbook: research/medios/herramientas-demos-web.md`.

## 1. Estado actual

- **Dirección «Brasa»** (V4.8.4):
  - oscuro, con acento naranja;
  - Bricolage Grotesque en títulos y Source Serif 4 en el texto;
  - tres columnas con desplazamiento propio en escritorio (identidad, CV, demos y cotizador);
  - en el teléfono, cabecera fija con «Demos» y «Cotizar».
  - Referencia principal: Brittany Chiang.
- **Ya hecho de `IDEAS_CV.md`:**
  - índice con la sección activa;
  - transición de la demo con View Transitions;
  - cuadrícula que responde al cursor.
  - La línea de tiempo se quitó a pedido de Ian.
- **Carga:**
  - LCP de 1.19 a 1.27 s (la foto), CLS 0.000;
  - es la ruta más rápida del sitio;
  - la portada se prerenderiza con datos estructurados de persona (schema.org) y su `og:image`.
- **Decisión vigente de Ian:** esta es la **v1**. Una v2 sería un repositorio nuevo, y la v1 se publicaría tal cual en otro sitio cuando exista la v2.

### Lo que vi hoy en vivo

| Punto | Escritorio 1440 | Teléfono 390 |
| --- | --- | --- |
| Primera pantalla | Foto, nombre, título y etiquetas; tres columnas legibles | La foto ocupa casi media pantalla; nombre y botones caben en la primera pantalla |
| Botón «CV visual · pronto» | Visible junto a «CV en texto (PDF)» | Igual |
| Miniaturas de demos | Cargan bien. En capturas reducidas se ven apagadas; a tamaño real están bien (verificado) | Lista única de demos |
| Consola | Sin errores (revisión del turno anterior) | |

## 2. Diagnóstico

### Fortalezas

1. **Rápido y sobrio.** La portada no compite con las demos: es la sala desde donde se entra a ellas.
2. **Pruebas reales del oficio:**
   - 441 pruebas automáticas;
   - CSP aplicada;
   - presupuesto de carga en CI;
   - axe sin fallos;
   - Handbook propio.

   Casi ningún portafolio junior tiene esto, y hoy **casi no se ve en la portada**.
3. **Las ocho demos dan variedad de giros y de técnicas:** mapas, 360°, temas, flujos de cinco estados, WebGL.

### Debilidades, en orden de importancia

1. **Las demos no se pueden compartir bien.**
   - Todas las rutas que no son la portada reciben `dist/app.html`, que solo trae `og:title` = «Ian Habid Aldana Martínez · CV y portafolio», sin descripción ni imagen.
   - Los títulos propios de cada demo se ponen con JavaScript, y WhatsApp, LinkedIn y Facebook no lo ejecutan.
   - Consecuencia: si Ian manda `…/cafe` a un posible cliente, la vista previa dice «CV y portafolio», sin foto de Ladera. Para un portafolio que vende sitios a negocios, ese enlace compartido es el canal principal.
2. **«CV visual · pronto».** Un botón deshabilitado que promete algo en la primera pantalla resta. Para quien recluta, «pronto» suena a sin terminar. Opciones:
   - quitarlo hasta que exista;
   - hacerlo (ver la sección 4.3).
3. **Los proyectos no cuentan su historia.** Cada demo se presenta con miniatura y descripción, pero no dice:
   - qué problema resolvía;
   - qué se decidió y por qué;
   - qué se midió.

   Las cifras existen (LCP, pruebas, axe, KB) y están en `VALIDACION_*`. En una entrevista, eso es lo que distingue a un ingeniero de un maquetador.
4. **Sin versión en inglés.** Ya está en el plan, después de V4.11. Limita LinkedIn y el trabajo remoto.
5. **Sin datos de campo.** Todo el rendimiento es de laboratorio. Sin analítica no se sabe qué demo abre la gente ni cómo carga en teléfonos reales. Es una decisión de privacidad que tomó Ian (`/privacidad`) y se respeta; ver la sección 4.6.
6. **Miniaturas estáticas.** Las demos son interactivas, pero el catálogo las muestra como imágenes fijas.

## 3. Qué hacen los referentes

- **Brittany Chiang** (referencia de Ian):
  - lista de proyectos con tecnologías y enlace;
  - archivo de todos los proyectos;
  - versiones anteriores del sitio publicadas aparte. Esa idea ya está en `IDEAS_CV.md` para cuando exista la v2.
- **Portafolios de ingeniería con casos de estudio** (patrón común en 2026, por ejemplo los que Awwwards etiqueta «Portfolio Honors»):
  - cada proyecto abre una página con contexto, decisiones, imágenes del proceso y resultados;
  - el sitio en sí es casi siempre secundario frente a los casos.
- **Premios de Awwwards en 2026:** abundan 3D, navegación poco usual y transiciones. Para un CV de ingeniero de datos y backend, la ficha de Ian ya decidió no ir por ahí (`IDEAS_CV.md`: «Escena 3D» solo si Ian decide aprender 3D).

**Lo que todos tienen en común:**
- un enlace compartible por proyecto;
- un caso legible en 2 minutos;
- contacto en un clic.

## 4. Mejoras propuestas

### 4.1 Tarjetas al compartir: metadatos por demo, en el servidor

**Qué:** que cada ruta de entrada de una demo entregue su propio HTML mínimo con:
- `<title>` y `description`;
- `og:image` de 1200 × 630 propia;
- `og:url` y `twitter:card`.

**Cómo:**
- `scripts/prerender.mjs` ya prerenderiza la portada;
- se amplía para escribir `dist/<ruta>/index.html` de las páginas de entrada (`/cafe`, `/gimnasio`, `/revista/rubor`…) a partir de `app.html`, cambiando solo la cabecera;
- el contenido sigue cargándose como hoy.

**Verificar antes:**
- que Vercel sirva `dist/cafe/index.html` para `/cafe` con la regla actual (`/(.+)` → `/app.html`). Vercel revisa primero los archivos, pero hay que probarlo en una vista previa;
- que no choque con las carpetas de recursos que ya existen (`dist/cafe/` tiene fotos).

**Imágenes:**
- se pueden hacer con las miniaturas existentes a 1200 × 630 con ffmpeg, o una composición por demo en Blender o claude-drawing;
- sin dependencias nuevas.

**Costo:** sin costo.

**Pruebas:**
- `verify-cv.mjs` ya revisa los datos estructurados; se añade una prueba que lea cada HTML y compruebe que su `og:image` exista;
- prueba manual: mandarse el enlace por WhatsApp.

**Tamaño:** pequeño o medio. **Prioridad: la más alta del portafolio**, porque arregla los enlaces de las ocho demos a la vez.

### 4.2 Casos de estudio por demo

**Qué:** una página `/casos/<demo>` (o una sección desplegable) por demo, con:
1. el encargo en una frase (el negocio ficticio y qué necesitaba);
2. tres decisiones con su razón. Salen de `DECISIONES.md` y de la ficha: «el expediente con semáforo», «la torre nunca gira sola», «el pedido tiene cinco estados»;
3. lo que se midió:
   - LCP y CLS;
   - KB de JavaScript;
   - número de pruebas;
   - axe en cinco anchos;
   - la tabla G0 a G7 resumida;
4. un antes y después cuando lo haya: por ejemplo, la portada de Neblina de 3.9 a 2.2 s, o el CLS de Celosía de 0.168 a 0.001;
5. enlaces a la demo y al código.

**Por qué:**
- convierte el trabajo invisible (pruebas, rendimiento, seguridad) en argumento de venta para clientes y para empleos;
- encaja con la idea de «Ver como consulta» de `IDEAS_CV.md` sin necesitar un proyecto de datos.

**Riesgo:** volver a contar lo que ya dicen los documentos. Hay que escribirlo para un reclutador o un dueño de negocio, no para quien programa.

**Tamaño:** medio (texto más una plantilla de página). **Costo:** sin costo.

### 4.3 «CV visual»: hacerlo o quitarlo

**Opción A, quitar el botón hasta que exista.** Cambio de 5 minutos.

**Opción B, hacerlo:**
- una versión de una página, imprimible, con la paleta de Brasa, generada desde `cv.js`;
- con `window.print()` y una hoja de estilos de impresión, el visitante obtiene el PDF con su navegador;
- no hace falta biblioteca ni un PDF fijo que se desactualice;
- el «CV en texto (PDF)» se queda para los sistemas de reclutamiento que leen texto plano.

**Recomendación:** A ahora y B junto con la versión en inglés, porque las dos tocan el mismo contenido.

### 4.4 Miniaturas animadas en el catálogo

**Qué:** al pasar el cursor (escritorio) o al entrar en pantalla (teléfono, solo sin ahorro de datos), la miniatura se vuelve un video de 4 a 6 s de la demo en uso:
- la torre girando;
- el pedido avanzando;
- el disco de Brío.

**Cómo:**
- grabar con Playwright (`recordVideo`) sobre la vista previa;
- recortar y comprimir con ffmpeg a WebM VP9 o AV1 de 150 a 300 KB;
- el póster sigue siendo la miniatura actual;
- con movimiento reducido no se reproduce.

**Carga:** el video baja solo al pedirlo (`preload="none"`), así que el LCP de 1.2 s no cambia.

**Costo:** sin costo. **Tamaño:** medio.

### 4.5 Versión en inglés

Ya está planeada para después de V4.11. Notas para cuando llegue:
- rutas `/en/...`;
- `hreflang` en la cabecera prerenderizada (aprovechando 4.1);
- el CV en inglés primero, las demos después o nunca. Las demos son de negocios mexicanos: traducirlas tiene poco sentido; basta con una nota en inglés en cada tarjeta del catálogo;
- el PDF en inglés aparte.

### 4.6 Datos de campo, respetando la privacidad

**Opción mínima:**
- Vercel Speed Insights mide solo carga y estabilidad (LCP, CLS, INP) de visitantes reales, sin cookies;
- es gratis desde agosto de 2026: 10,000 eventos cada 30 días;
- su script se sirve desde el mismo dominio (`/_vercel/insights/...`), compatible con la CSP actual (`script-src 'self'`). Hay que confirmarlo al probar.

**Opción completa:** Web Analytics (visitas por página, sin cookies, 50,000 eventos al mes gratis en Hobby).

Las dos requieren:
1. que Ian decida;
2. actualizar `/privacidad`;
3. decirlo en el aviso de demo.

### 4.7 Señales de confianza que hoy faltan

| Señal | Estado | Propuesta |
| --- | --- | --- |
| Dominio propio | `cv-y-portafolio-web.vercel.app` | El dominio propio tiene costo anual. Lo confirmaría con el registrador antes de decidir; `IDEAS_CV.md` ya lo pide para varias ideas |
| Enlace al código | Revisar si cada demo enlaza su carpeta en GitHub | Enlace «ver el código» por demo en los casos (4.2) |
| Handbook | Existe, público | Mencionarlo en el CV como proyecto propio: es un método de trabajo documentado |
| Testimonios | No hay clientes reales | **No inventar.** Cuando haya un cliente real, una cita con permiso |
| Disponibilidad | Revisar | Una línea clara: «acepto proyectos desde…» o «disponible para empleo» |

### 4.8 Pequeños ajustes vistos hoy

- **Teléfono:**
  - la foto ocupa casi media pantalla antes del nombre;
  - probar una foto algo más baja (proporción 4:3 en lugar de casi cuadrada) para que el resumen asome en la primera pantalla;
  - medir el LCP, porque la foto es el elemento principal.
- **Catálogo:** el orden de las demos podría ir de la más vistosa a la más sencilla, o por giro. Hoy sigue el orden de construcción. Decide Ian.

## 5. ¿Empezar de cero? La v2

Ian ya decidió que esta es la v1 y que una v2 sería un repositorio nuevo. Como el pedido incluye la opción de empezar de cero, este sería el planteamiento.

**Qué cambiaría en una v2:**
- **Astro** (parte del stack de Ian):
  - el CV sería HTML estático sin JavaScript;
  - las demos seguirían en este repositorio como «islas» o como sitio aparte;
  - el CV ya carga en 1.2 s, así que la ganancia sería de mantenimiento, no de velocidad.
- **Casos de estudio** como contenido principal (4.2), con colecciones de contenido de Astro.
- **Inglés y español** desde el inicio.
- **Un objeto de firma propio.** Hoy el CV se parece a la referencia de Brittany Chiang. Ideas que no son 3D:
  - el CV como consulta SQL (`IDEAS_CV.md`);
  - un registro de cambios del propio Ian (versiones de su carrera como versiones de software).

**Cuándo:**
- no antes de terminar V4.11 y la versión en inglés de la v1;
- la v2 tiene sentido cuando haya proyectos reales que contar.

**Recomendación:** no empezar de cero ahora. Las mejoras 4.1 a 4.4 dan casi todo el beneficio con poco trabajo.

## 6. Orden sugerido

| # | Mejora | Tamaño | Costo | Depende de |
| --- | --- | --- | --- | --- |
| 1 | Metadatos y `og:image` por demo (4.1) | Pequeño o medio | Sin costo | Probar la regla de Vercel en la vista previa |
| 2 | Quitar «CV visual · pronto» (4.3 A) | Mínimo | Sin costo | Ian |
| 3 | Casos de estudio (4.2) | Medio | Sin costo | Textos aprobados por Ian |
| 4 | Miniaturas animadas (4.4) | Medio | Sin costo | Las demos mejoradas primero, para no grabar dos veces |
| 5 | Speed Insights (4.6) | Pequeño | Sin costo | Decisión de privacidad de Ian |
| 6 | Inglés y CV imprimible (4.5 y 4.3 B) | Grande | Sin costo | Después de V4.11 (plan vigente) |

## Fuentes

- Documentos del repositorio:
  - `docs/FICHA_CV.md`;
  - `docs/IDEAS_CV.md`;
  - `docs/RENDIMIENTO.md`;
  - `docs/SEGUIMIENTO.md`;
  - `dist/app.html` (cabecera de las rutas de demo);
  - `vercel.json`.
- Referencias externas:
  - [Awwwards, categoría desarrollador](https://www.awwwards.com/inspiration_search/developer/)
  - [Awwwards, portafolios](https://www.awwwards.com/websites/website_category_portfolio/?page=3)
  - [Vercel Speed Insights, plan gratuito](https://vercel.com/changelog/speed-insights-free-tier)
  - [Plan Hobby de Vercel](https://vercel.com/docs/plans/hobby)
