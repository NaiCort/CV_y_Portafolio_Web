# Herramientas nuevas aplicadas a cada demo

7 de diciembre de 2026, por la tarde. **Pedido de Ian:** revisar cómo usar las herramientas que se instalaron hoy para mejorar de forma notable cada demo, **sin cambiar nada**: solo análisis e investigación.

**Nada de esto cambió el repositorio.** Las mediciones corrieron sobre `main` (`10b79dd`, versión 4.12.4) y sobre el sitio publicado. La evidencia está en `medidas-12/`. Este documento complementa los 01 a 11 de la mañana: no repite sus propuestas, sino que dice qué cambia ahora que hay herramientas nuevas y qué encontraron al medir.

## 1. Lo nuevo y lo que de verdad hace

| Herramienta | Qué aporta a las demos | Límite comprobado hoy |
| --- | --- | --- |
| **Unlighthouse** (con `npx`) | Lighthouse en todas las rutas, no solo en las entradas | Solo sigue enlaces `<a>`: hay que darle la lista. **Contra el sitio publicado, Vercel lo frenó** (ver 2.4) |
| **Vercel Speed Insights** | Tiempos de visitantes reales, por ruta, con la puntuación RES, sin costo en Hobby | El desglose fino por métrica, país y elemento es de Speed Insights Plus, de pago. Las primeras cifras tardan horas en llegar |
| **impeccable** (`detect`, `critique`, `audit`, `polish`, `typeset`…) | 62 reglas automáticas: diseño genérico de IA, contraste, jerarquía de títulos, texto diminuto, encimados. Además, revisiones guiadas | Algunas reglas chocan con decisiones de identidad (cinta de Ladera, brillos de Prisma); «el brief manda», dice la propia skill |
| **React 19.3** | `<ViewTransition>` estable: transiciones entre rutas y entre estados con una pieza «que viaja» (la foto de un plato a su ficha). React Router 7 ya envuelve la navegación en `startTransition`, así que funciona sin piezas extra | Ya cuesta 8.4 KB, ya pagados. Las navegaciones con «atrás» pueden no animarse |
| **ComfyUI + FLUX.2 klein 4B** | Imagen nueva en 5 s y **edición con referencia** en 12 a 17 s: cambia el objeto o la luz y conserva la escena | Se prefieren fotos reales existentes porque ahorran tiempo (ver sección 3). La prueba de edición mostró defectos: café verdoso, encuadre movido |
| **Blender 5.3** | Renders propios (no IA): Celosía, la bolsa de Ladera, piezas 3D | El tiempo por cuadro de una escena grande sigue sin medirse |
| **HyperFrames + voces Kokoro** | Video desde HTML: miniaturas animadas, casos de estudio, videos para LinkedIn | La voz es sintética: se dice siempre |
| **Manim con LaTeX** | Fórmulas animadas (ISR, IVA, cuotas) | Produce video, no animación web: sirve para casos de estudio y redes, no dentro de la demo |
| **claude-drawing** (83 estilos) | Ilustraciones hechas con código (acuarela, tinta, risografía, plano técnico), sin modelo de IA | Es generativo por procedimiento; si una ficha prohíbe «ilustraciones» en general, tampoco aplica |
| **Skills de Emil Kowalski** (`animate`, `choreograph`, `review-animations`, `fix-layout-shift`, `break-ui`…) | Criterio de movimiento y pruebas de caso extremo | Son criterio, no código hecho |
| **Agentes** (accesibilidad, rendimiento, marca, interfaz, UX, revisión final) | Segundas opiniones especializadas, cuando Ian las pida | Cada uno lee todo de nuevo; son caros en contexto |

## 2. Lo que encontraron las mediciones de hoy

### 2.1 Unlighthouse en 74 rutas

**Dos fuentes, no comparables entre sí:**
- **Sitio publicado:** 34 rutas, de la A a `/privacidad`.
- **Vista previa local:** las 40 restantes, después de que Vercel frenó las mediciones.

En local los tiempos salen más altos: `/cafe` dio 87 y 4.1 s en local, contra 98 y 2.28 s publicado. Teléfono simulado con red lenta en las dos.

| Demo | Rutas | Fuente | Rendimiento | LCP más alto | Lo que más pesa |
| --- | --- | --- | --- | --- | --- |
| CV | 1 | publicado | 98 | 2.44 s | — |
| Cotizador | 1 | publicado | 100 | 1.58 s | CLS 0.037 |
| Privacidad | 1 | publicado | 98 | 1.42 s | **CLS 0.089**: la sección principal se mueve |
| Ladera | 7 | publicado | 88 a 100 | **3.99 s en Origen** | El párrafo de entrada espera 611 ms al código de Ladera |
| Cotejo | 10 | publicado | 99 a 100 | 2.18 s | CLS 0.040 en la portada (el título) |
| Brío | 10 | publicado | 88 a 100 | 2.33 s | **CLS 0.235 en Clases**: el video de la clase entra sin espacio reservado. Portada 0.064 (disco), Socio 0.056 |
| Celosía | 4 | publicado | 100 | 1.88 s | — |
| Psicólogo | 1 | local | 95 | 2.87 s | El retrato espera 504 ms al código |
| Patio 12 | 8 | local | 86 a 98 | **4.21 s en la portada** | Tres fotos de platos al inicio: 125, 143 y 70 KB |
| Rosales y Vértice | 9 | local | 89 a 98 | 3.79 s en la portada | Foto de 94 KB y Saira de 99 KB |
| Revista | 21 | local | **80 a 96** | **5.42 s en un dossier de Umbral** | Newsreader normal (130 KB) e itálica (144 KB), Archivo (89 KB) y el trozo de la Revista (62 KB, el más pesado del sitio) |

- **Accesibilidad, buenas prácticas y SEO:** 100 en 72 de 74 rutas.
- **Las dos excepciones:** `/cafe/origen` y `/gimnasio/planes` (98 y 99) saltan de `h1` a `h3`.
- **Tiempo de bloqueo:** 0 ms en las 74 rutas.

### 2.2 impeccable `detect` en 19 rutas, a 390 y 1280 px

**Sin hallazgos:** portada, cotizador, Psicólogo, Rosales y Vértice (portada y consulta), Cotejo (portada y calculadoras) y Celosía a 1280.

| Demo | Hallazgo | ¿Corregir? |
| --- | --- | --- |
| Patio 12, Carta | **31 avisos:** los nutrimentos de cada plato a 11 px y «cocina de barrio» a 10 px; espaciado de letra de 0.08em en las postales de los locales | **Sí.** Es lo más claro del día: texto que se lee mal en el teléfono |
| Rubor | Texto `#ff4259` sobre `#7a0614` con contraste de **3.3:1** (pide 4.5:1), en la portada | **Sí, verificar.** axe no lo marcó porque el fondo es un degradado |
| Umbral | Capa «Crear» con mezcla de color a 2.5:1; etiqueta pequeña encima del título | La capa es decorativa; la etiqueta es parte de la identidad. **Revisar la capa** |
| Ladera | Origen: `h1` y luego `h3` (también lo marcó Lighthouse); la cinta del día es una marquesina | **El título, sí.** La cinta ya se puede pausar y es de la ficha |
| Brío | Planes: mismo salto de títulos; el disco en SVG «parece ilustración de relleno»; la atribución del mapa, pegada al borde | **El título, sí.** El disco es identidad. La atribución se arregla con el mapa compartido |
| Prisma | Brillos de color y degradado cian sobre fondo oscuro | Es su identidad de ciencia ficción. **No tocar sin decisión de Ian** |
| Rubor | Título de 272 px en la portada | Cabecera de revista, a propósito |
| Celosía, ficha | Nota del plan de pagos de ~91 caracteres por línea | Pequeño: limitar a 65–75 caracteres |
| Varias | Última línea con una sola palabra | `text-wrap: pretty`, sin costo |

### 2.3 ComfyUI: edición con referencia

`medidas-12/comfyui-edicion-taza.jpg`: original, «cámbiala por un jarro de barro con café de olla» y «la misma escena de noche».
- **Tiempos:** 17.2 s y 12.4 s.
- **Lo que conserva:** mesa, ventana y luz en la primera; la taza en la segunda.
- **Defectos:** la superficie del café salió verdosa, y la versión de noche movió el encuadre.
- **Conclusión:** sirve para que varias imágenes compartan mesa, luz y vajilla, pero cada una se revisa a ojo.

### 2.4 Dos avisos que salieron al medir

- **Vercel frenó las mediciones.** Después de 34 rutas, el sitio publicado empezó a responder 403 a esta conexión, con un desafío anti-bots (`X-Vercel-Mitigated: challenge`).
  - Un navegador normal resuelve ese desafío solo. Las peticiones automáticas, no.
  - **Regla para lo que sigue:** medir todas las rutas en la vista previa local, o en la del pull request, pocas a la vez.
- **Speed Insights pudo contar esas 34 visitas automáticas.** No encontré que descarte el tráfico de navegadores automatizados.
  - **Arreglo propuesto:** en `beforeSend`, descartar el envío si `navigator.webdriver` es verdadero o el agente dice «Lighthouse». Son tres líneas en `src/main.jsx`.

## 3. Imágenes: primero las reales que ya existen

**Corrección de Ian (misma tarde):** las imágenes generadas con IA **no están prohibidas**. Se prefieren fotos realistas que ya existen (con licencia libre) porque ahorran trabajo y tiempo: no hay que generar, revisar defectos ni rehacer.

Las fichas de Ladera, Brío, Rosales y Vértice y Celosía lo dicen como si fuera una prohibición («sin… IA»). Hay que leerlo como esa preferencia. Cotejo ya descartó retratos generados por la misma razón.

**Dónde sí tiene sentido ComfyUI** (cuando no exista una foto real adecuada, o cuando editar salga más rápido que buscar):
- un plato, producto u objeto concreto que no aparece en los bancos de fotos;
- **igualar varias fotos reales** con la edición con referencia: misma mesa, luz o fondo;
- variantes de una foto ya elegida (de noche, otra taza, otro color de pared);
- tableros de referencia para decidir una dirección;
- imágenes para publicaciones de LinkedIn.

**Cuidado:** cada imagen se revisa a ojo (la prueba dejó el café verdoso), y nunca personas que parezcan clientes o profesionales reales de la demo.

## 4. Mejoras para todas las demos

En orden de impacto por esfuerzo.

1. **Prerenderizar las rutas internas.**
   - **El problema:** el elemento más grande de casi todas las rutas espera al JavaScript de su demo: 611 ms en Ladera Origen, 504 en Psicólogo, 476 en Patio 12, 441 en la Revista y 362 en Taller.
   - **La solución:** `scripts/prerender.mjs` ya escribe el HTML de la portada. Ampliarlo para escribir el de las rutas de entrada, y quizá de las internas, permite que el texto y la foto lleguen sin esperar al código.
   - **Ganancia esperada:** entre 0.3 y 0.6 s de LCP; es un cálculo, hay que medirlo.
   - **Verificación:** Unlighthouse en local y Speed Insights en campo.
2. **Aligerar las fuentes variables.**
   - **El problema:** Newsreader normal (130 KB) e itálica (144 KB), Source Serif (122 KB), Saira (99 KB) y Archivo (90 KB) pesan más que el código de cada demo.
   - **La solución:** fijar los ejes que no se usan (por ejemplo, el tamaño óptico de Newsreader) y quitar los glifos de más, con fontTools. Puede bajar cada archivo a la mitad o menos; está por medir.
   - **Requiere** instalar fontTools (gratis, MIT). **Pide permiso**, porque es una dependencia nueva de la PC, no del sitio.
   - **Beneficia a** Revista, Psicólogo, Ladera, CV, Taller y Celosía.
3. **`<ViewTransition>` en las navegaciones con una pieza que viaja:**
   - el plato de la Carta a su ficha (Patio 12);
   - el lote a su ficha (Ladera);
   - la unidad del plano a su departamento (Celosía);
   - la portada de un artículo a su lectura (Revista).

   **Costo:** 0 KB nuevos, porque React 19.3 ya está. Con movimiento reducido se desactiva, y donde el navegador no tenga la API cambia sin animación.
4. **Reemplazar el velo de cambio de tema** de Psicólogo y Taller (DEC-025) por una transición de vista: menos código propio y el mismo efecto. **Primero** comprobar que se vea igual con las suites.
5. **Speed Insights con filtro de navegadores automatizados** (2.4) y una revisión semanal de las cinco rutas más lentas en el panel.
6. **Antes de cerrar cada lista fija:** `impeccable detect` a 390 y 1280 px, y `break-ui` en el componente con más datos de la demo.

## 5. Por demo

### CV y portafolio
- **Lo medido:** 98, LCP 2.44 s, sin hallazgos.
- **Con las herramientas nuevas:**
  - **Miniaturas animadas del catálogo** con HyperFrames: grabar la demo en uso desde la vista previa local (no desde producción), de 4 a 6 s y de 150 a 300 KB. Ya estaba propuesto (`02`, 4.4); ahora hay herramienta probada.
  - **Casos de estudio en video** para LinkedIn: «Ladera bajó de 3.9 a 2.4 s», con la cifra animada (Manim o HyperFrames), voz Kokoro marcada como sintética o sin voz. El agente de LinkedIn ayuda con el texto.
  - **`/privacidad`:** el CLS de 0.089 es la sección principal que se mueve; `fix-layout-shift` encuentra la causa, probablemente el cambio de tipografía.

### Cotizador
- **Lo medido:** 100, CLS 0.037, sin hallazgos.
- **Para V4.11:**
  - la maqueta de los desplegables, con `impeccable shape` antes de construir, para que Ian apruebe el tono;
  - `break-ui` con negocios de nombre larguísimo, 0 páginas o todo marcado;
  - un video corto de «cómo funciona la cotización» con HyperFrames, si se quiere en LinkedIn.

### Psicólogo
- **Lo medido:** 95 en local, LCP 2.87 s; el retrato espera al código.
- **Mejoras:**
  - prerender de la ruta (4.1);
  - transición de tema con `<ViewTransition>` (4.4);
  - **opción para Ian:** cambiar las fotos de banco con personas («la persona no es Valeria») por ilustraciones de claude-drawing en tinta o acuarela. Dan calma sin el aviso incómodo. No hay regla que lo impida, pero es un cambio de identidad.
- **No aplica:** voz sintética en «Respira conmigo». En un contexto de salud mental, una voz de IA no ayuda a la confianza.

### Patio 12
- **Lo medido:** 86 en local, **LCP 4.21 s en la portada**. 31 avisos de texto diminuto en la Carta.
- **Mejoras:**
  - **subir los nutrimentos de 11 a 13–14 px y «cocina de barrio» de 10 px** (lo más concreto del día);
  - cargar al inicio solo la primera foto de plato, y las otras dos cuando se vean;
  - transición del plato a su ficha (4.3).
- **Imágenes:** primero fotos reales con licencia. ComfyUI solo para un plato que no se encuentre, o para igualar mesa, luz y vajilla entre las fotos elegidas con la edición con referencia. Nunca personas.

### Ladera
- **Lo medido:** 88 a 100 publicado; **Origen 3.99 s** porque el párrafo espera al código; salto de `h1` a `h3` en Origen.
- **Mejoras:**
  - prerender de Origen (4.1);
  - **el `h2` que falta** en las fichas de las fincas;
  - transición del lote a su ficha;
  - Source Serif y Archivo más ligeras (4.2);
  - **la bolsa en Blender**, que ya espera la decisión de Ian.
- **Imágenes:** fotos reales primero; ComfyUI solo si falta una foto concreta del producto o para igualar luz entre fotos.

### Brío
- **Lo medido:** **Clases con CLS 0.235**, más del doble del límite de 0.1. El video de la clase entra sin espacio reservado. Portada 0.064 y Socio 0.056.
- **Mejoras:**
  - **reservar el espacio del video de Clases** con `aspect-ratio`. Es un error real, nuevo en este informe y fácil de arreglar;
  - revisar Socio y el disco de la portada con `fix-layout-shift`;
  - el `h2` que falta en Planes;
  - `break-ui` en el horario de clases (clase llena, nombre de coach largo, día sin clases).
- **Imágenes:** fotos reales; aquí casi no hace falta ComfyUI.

### Rosales y Vértice
- **Lo medido:** 89 en local, portada 3.79 s; sin hallazgos de impeccable.
- **Mejoras:**
  - **la transición entre talleres** con `<ViewTransition>`. Era el pendiente que motivó subir React; ya se puede;
  - prerender de la portada y Saira más ligera, hacia la meta de 2.5 s;
  - **«Consulta tu auto» como inspección:** un auto 3D de baja poligonización con licencia CC0 (Kenney o Quaternius), con las zonas revisadas marcadas, en three.js o renderizado en Blender en vistas fijas. Es render, no IA.

### Cotejo
- **Lo medido:** 99 a 100 publicado, CLS 0.040 en la portada (el título); sin hallazgos de impeccable.
- **Mejoras:**
  - la cuadrícula tipo hoja de cálculo (idea de Ian) se hace con CSS, sin herramienta nueva;
  - `break-ui` en las calculadoras (montos enormes, cero, decimales largos);
  - **para LinkedIn**, un video Manim de «cómo se calcula el ISR de un RESICO». Sirve para el portafolio, no dentro de la demo.

### Revista
- **Lo medido:** es la demo más lenta: **80 a 96 en local, hasta 5.42 s en Umbral**. Contraste de 3.3:1 en Rubor.
- **Mejoras:**
  - **Newsreader más ligera y la itálica solo donde se usa:** son 274 KB de fuentes en un dossier;
  - prerender de las tres portadas;
  - **verificar y corregir el contraste de Rubor**;
  - transición de la portada de un artículo a su lectura;
  - el relato con desplazamiento de Prisma (`10`, 4.3), con las skills de GSAP si hace falta.
- **Opción para Ian:** ilustraciones de claude-drawing en risografía o tinta para algunos artículos de Prisma. No hay regla en contra, pero hoy la Revista usa fotos con licencia.

### Celosía
- **Lo medido:** 100 en sus cuatro rutas publicadas, LCP de 1.7 a 1.9 s; una nota de pagos con líneas largas.
- **Mejoras:**
  - la mejora grande sigue siendo **la capa 1 en Blender** (`11`, 4.1). Lo nuevo es que ya se sabe que la tarjeta aguanta FLUX y Cycles, pero **no se midió una escena de la torre**;
  - transición de la unidad a su departamento.
- **Imágenes:** la capa 1 sigue siendo Blender, porque el plano y las vistas tienen que coincidir con medidas exactas; ComfyUI solo para tableros de referencia o variantes de ambiente.

## 6. Orden sugerido

Respeta el plan vigente: Brío, Taller, Cotejo, Revista, V4.11. **Decide Ian.**

| Paso | Qué | Por qué ahí |
| --- | --- | --- |
| 1 | **Arreglos pequeños encontrados hoy:** video de Clases de Brío, textos de la Carta de Patio 12, contraste de Rubor, los dos `h2` que faltan, filtro de Speed Insights | Errores reales, de minutos cada uno. Pueden ir en una entrega común o dentro de Brío |
| 2 | **Brío** con su lista fija | Siguiente en el plan; ya incluye el arreglo de Clases |
| 3 | **Taller** con `<ViewTransition>` y prerender de la portada | Es donde la transición nueva más se nota |
| 4 | **Prerender de rutas y fuentes más ligeras** para todas | Lo que más baja los tiempos; se mide con Unlighthouse en local antes y después |
| 5 | **Cotejo** y **Revista** | Plan vigente; la Revista se beneficia del paso 4 |
| 6 | **V4.11** y, después, miniaturas animadas y casos de estudio | Plan vigente |
| 7 | **Celosía en Blender** | Aplazada por Ian |

## 7. Decisiones que necesita Ian

1. ~~¿Los arreglos pequeños del paso 1 van ahora o dentro de Brío?~~ Resuelto: ahora, como V4.12.5.
2. ~~¿Imágenes generadas en Patio 12?~~ Resuelto: no están prohibidas en ninguna demo; se prefieren fotos reales existentes porque ahorran tiempo, y ComfyUI queda para huecos o para igualar fotos.
3. ¿Instalar fontTools para aligerar las fuentes? Es gratis y vive en la PC, no en el sitio.
4. Opciones de identidad, ninguna necesaria:
   - ilustraciones en lugar de fotos de banco en Psicólogo;
   - ilustraciones en algunos artículos de Prisma.
5. ¿Casos de estudio en video para LinkedIn (HyperFrames, Manim), con o sin voz sintética?

## 8. Lo que no se comprobó

- **Las 40 rutas medidas en local:** sus tiempos no equivalen a los del sitio publicado. Para compararlas con las otras 34, falta medirlas en la vista previa de un pull request, pocas a la vez.
- **Ganancias estimadas** del prerender y de las fuentes: son cálculos; hay que medirlas.
- **Contraste de Rubor:** el detector lo midió sobre un degradado. Confirmarlo a ojo y con la suite de navegador.
- **Speed Insights:** el script carga en el sitio publicado, pero aún no se vio un envío de mediciones ni cifras en el panel.
- **`<ViewTransition>` con React Router 7.18:** la guía de React Router 8.5 lo describe. Que funcione igual en la versión instalada se comprueba al construir.
- **El desafío anti-bots de Vercel:** no sé si es temporal o si quedó una regla activa. Conviene que Ian mire el apartado Firewall del proyecto en Vercel.

## Fuentes

- [ComfyUI: FLUX.2 klein 4B y 9B, generación y edición local](https://blog.comfy.org/p/flux2-klein-4b-fast-local-image-editing)
- [Documentación de ComfyUI: FLUX.2 klein](https://docs.comfy.org/tutorials/flux/flux-2-klein)
- [React 19.3](https://react.dev/blog/2026/09/09/react-19-3)
- [React Router: View Transitions](https://reactrouter.com/how-to/view-transitions)
- [React Router: `useViewTransitionState`, en desuso](https://reactrouter.com/api/hooks/useViewTransitionState)
- [Vercel Speed Insights](https://vercel.com/docs/speed-insights)
- [Speed Insights ahora tiene plan gratuito](https://vercel.com/changelog/speed-insights-free-tier)
- [Vercel: gestión de bots](https://vercel.com/docs/bot-management.md)
- [Paquete `@vercel/speed-insights`](https://vercel.com/docs/speed-insights/package)
