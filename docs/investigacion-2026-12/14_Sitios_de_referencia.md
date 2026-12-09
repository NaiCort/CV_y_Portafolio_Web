# Sitios de referencia: qué usan, cómo lo hacen y qué sirve para cada demo

7 de diciembre de 2026, noche. **Pedido de Ian:** leer las listas que pegó (Awwwards, gimnasios, revistas, portafolios, un servicio de Fiverr y un tutorial de TikTok) e investigar cada sitio para sacar el código, las tecnologías, las animaciones, qué hizo el programador y cómo lo logró.

**Nada de esto cambió los repositorios.** El arreglo del encabezado (documento 13) irá dentro de la entrega de cada demo, como pidió Ian.

## Cómo se hizo

1. **Recorrido automático de los 61 sitios** con Playwright sobre Edge, uno a la vez (para no cargar la RAM), en ventana de 1440 × 900:
   - se guardó el HTML y cada archivo de texto que el sitio descargó (JS, CSS, JSON);
   - se leyó lo que había en la página ya cargada: versión de GSAP y de three.js, Lenis, Webflow, Next, Nuxt, lienzos WebGL, videos, fuentes;
   - se contaron en las hojas de estilo las animaciones CSS, las ligadas al scroll (`animation-timeline`), las transiciones de vista, los `sticky`, `clip-path` y modos de mezcla;
   - se bajó la página con la rueda del ratón (las librerías de scroll suave solo responden a ella) y se tomaron 6 capturas.
2. **Lectura del código propio de cada sitio** (sin librerías de terceros) con un script que muestra el contexto alrededor de palabras clave. **Las firmas automáticas fallan mucho:** un paquete grande «parece» Shopify o Nuxt sin serlo. Todo lo que dice este documento sale de leer el código o de lo que la página reportó cargada, no de las firmas.
3. **Segunda pasada** en los sitios tapados por avisos de cookies o pantallas de entrada: se pulsó **rechazar** (nunca aceptar) y «entrar» cuando lo había.
4. **El tutorial de TikTok** se descargó y se transcribió con Whisper en la PC; **el servicio de Fiverr** se leyó en la página pública.
5. **Costos** de herramientas verificados hoy en sus páginas de precios.

**Límites:**

- **Gymbox** (34) muestra una verificación de Cloudflare con casilla; no se intentó pasarla. Queda sin revisar.
- **LeBron James** (64) es una plantilla de Squarespace vencida («Website Expired»). No hay nada que revisar.
- **Sundets Klinker** (86) no es una clínica: es una tienda de **azulejos** («klinker» en sueco) con un visualizador 3D de baños. Ian la anotó como «3D clínica».
- Los sitios se revisaron **tal como están hoy** y a una sola anchura; lo que dependa del ratón (hover, arrastrar) se dedujo del código, no se probó a mano.
- **Propiedad intelectual:** Sadok usa un modelo de Game Boy Color y Farhan imita Spider-Verse. Sirven para aprender la técnica, **no para copiar su tema**.

## Los diez hallazgos que más sirven

1. **Casi todos los sitios buenos comprueban la GPU antes de encender WebGL.** Si el navegador dibuja por software (SwiftShader, llvmpipe), muestran una imagen fija. Profitize lo hace en un *worker* para no frenar la página (§3.1). **Ninguna demo nuestra lo hace hoy.**
2. **El efecto pesado se enciende tarde y se apaga fuera de pantalla:**
   - al estar el navegador libre (`requestIdleCallback`);
   - 200 px antes de entrar en pantalla;
   - solo cuando el usuario abre el visualizador;
   - en pausa cuando el lienzo sale de la vista.
3. **El respaldo es el primer cuadro, no un aviso.** CarCompany apila fotos y la primera es lo que se ve sin JavaScript o con movimiento reducido. Tejas Kumar hace su carrusel 3D solo con CSS y lo mejora con JavaScript si carga.
4. **Las animaciones ligadas al scroll en CSS ya son el estándar** en sitios premiados de 2026. Konk Electrical arma un túnel 3D completo sin JavaScript; Evolveify y Tejas Kumar las usan siempre envueltas en `@supports` y en `prefers-reduced-motion: no-preference`.
5. **Las transiciones de vista nativas mantienen fijo el encabezado entre páginas** (The Contenders). Es la pieza que falta en nuestras demos con varias páginas.
6. **Las secuencias de imágenes en un lienzo** (Zirka) siguen siendo la forma más fiable de «girar un objeto con el scroll»:
   - cuadros WebP de cuatro en cuatro en escritorio;
   - una imagen fija en el teléfono.
7. **Texturas pintadas con código en un lienzo 2D** y luego puestas en 3D (Table Tales, Farhan): no hace falta Blender para las tarjetas, páginas o etiquetas.
8. **Un render, muchas copias.** Zagreb dibuja una vez en WebGL y copia a varios lienzos 2D visibles, a 18–24 cuadros por segundo. Sirve cuando el mismo efecto aparece en varias tarjetas.
9. **El visualizador de Sundets Klinker es exactamente lo que le falta al «acabados» de Celosía:** un baño en 3D con luz horneada y cambio de material por superficie, cargado solo al abrirlo (§4.6).
10. **El precio de referencia de un desarrollador creativo con three.js en Fiverr:** US$280 por una página, US$650 por cuatro y US$1,500 por seis con CMS. Sirve para el cotizador (§7).

## 1. Sitios de Awwwards (01–28)

| # | Sitio | Hecho con | Qué hace y cómo | Sirve para |
| --- | --- | --- | --- | --- |
| 01 | The Contenders | Next, React Three Fiber, three r185, Lenis | **Transiciones de vista nativas** entre páginas: el grupo `site-navbar` lleva `animation: none`, así que el menú no parpadea al cambiar de página; cortinilla roja. Escena 3D de fondo | Encabezado de todas las demos con varias páginas; Cotejo |
| 02 | Benno's Light | HTML propio | Puerta de entrada («Access to the experience») con aviso de cookies; una línea de tiempo CSS | Nada directo |
| 03 | ZZDP Architecten | Next (Turbopack), motion, Lottie, YouTube | Despacho de arquitectura con 70 años: proyectos grandes en foto, animaciones de motion aceleradas por el navegador y Lottie | Celosía (tono de despacho, no de inmobiliaria) |
| 04 | Delta Cafés | Nuxt, GSAP, Lenis, Rive (`@rive-app/webgl2` 2.52) | **Mapa del mundo en Rive** con imagen de respaldo; listas que se arrastran (GSAP Draggable); fuente variable propia con eje de serifa. Hecho por el estudio Büro | **Ladera** (origen del café, mapa) |
| 05 | CRL (Creative Reference Library) | Webflow + `main.js` propio en Vercel, Matter.js, three r180 | **Física 2D** (Matter.js): los elementos caen y chocan | CV (detalle lúdico), no demos de cliente |
| 06 | Zirka | Webflow, GSAP 3.15, Lenis | **Secuencia de imágenes en lienzo ligada al scroll:** cuadros WebP en S3, uno de cada dos en escritorio, una imagen fija en el teléfono, `snap` al cuadro. **Texto que se «revuelve»** al entrar | **Taller** (pieza que gira), Celosía (torre) |
| 07 | Extrafazant | Webflow, GSAP 3.15, Lenis | Agencia de video; reels y transición de vista | Nada nuevo |
| 08 | Oui Will | `main.js` propio de 1.1 MB, three r182 | Agencia hecha a mano («CSS Killer»); escenas 3D y transiciones de vista | Nada directo |
| 09 | Degacsid | React Three Fiber, three r186 | Mundo pixelado en 3D. **Elige el video de entrada según la pantalla:** 1080, 720 o vertical | CV (video por tamaño de pantalla) |
| 10 | EquitiFy | Framer, Lenis | Cuatro pasos como monedas 3D: «We Source / You Choose / We Close / You Own» | **Cotejo** («cómo trabajamos») |
| 11 | Tom de Koning | Webflow + Slater (JS propio): GSAP, SplitText, Locomotive Scroll, HLS, three r184 | **Lente que deforma la imagen** con un `ShaderMaterial` de three | CV |
| 12 | Loopsii | Astro 7.0.6, Lenis | **Simulación de fluidos WebGL** (vorticidad y rizo); GSAP DrawSVG y MorphSVG; aparición al bajar | Revista (portadas), CV |
| 13 | Halloween Ferayna | Next, three r170 | **Comprueba que la GPU sea real** antes de cargar; modelos GLB comprimidos con meshopt; resplandor (UnrealBloom) | Patrón de rendimiento (§3.1) |
| 14 | Zen Obasi | Next, three r186, Lenis | Fluido con grano y exposición en un shader | Revista |
| 15 | Nettie's Bees | HTML y CSS propios | **Miel que escurre con el scroll** en CSS (`view()`), con `@supports`, guardia de movimiento reducido y curva propia `--ease-honey`; sorpresas ocultas | **Ladera** (café que escurre), Psicólogo (calma) |
| 16 | Sadok | Astro, three r186, audio | Consola 3D (Game Boy Color: **propiedad de Nintendo, no copiar**) | Nada para clientes |
| 17 | Maserati Trident Stars | Nuxt, three r182, Draco | Estrellas con *sprites* de puntos en GLSL propio, estado activo e inactivo y ganancia de brillo | Celosía (mapa de puntos de interés) |
| 18 | Dra. Shabri | WordPress + Elementor Pro (tema Hello Biz) | Consultorio estético estándar; nada técnico destacable | **Psicólogo** (contenido: tratamientos, confianza, reseñas) |
| 19 | Konk Electrical | WordPress con complemento propio «konk-core» (43 KB de JS) | **Túnel 3D solo con CSS:** sección de 910 svh con escenario fijo de 100 svh, `perspective: 1150px` y planos colocados con variables `--x --y --z --ry --rx`. Paralaje con `view()`. 20 líneas de tiempo CSS | **Taller** (oficio local), Celosía |
| 20 | Rikoutaku | Vite, GSAP 3.12.5, three r165, Draco | Estudio japonés de interacción; escenas 3D comprimidas | CV |
| 21 | 1Centre | Next, motion | **Una docena de lienzos 2D con trama de puntos** (*halftone*) que se atenúan cerca de los botones y textos; 14 líneas de tiempo CSS | **Cotejo** (fondo de datos sin WebGL) |
| 22 | AW Media | Next, GSAP 3.12.5, Lenis | Clases `aw-rise` con `animation-duration: 1ms` (arreglo para Firefox en animaciones ligadas al scroll); video de portada con `preload="none"`, póster y `data-src` | Patrón (§3.4) |
| 23 | Table Tales | Next, three r180, Lenis | **Cartas con textura pintada en un lienzo 2D** (papel, tinta, oro) y luego usadas en 3D; DrawSVG | Revista, Patio 12 (menú como cartas) |
| 24 | Death by Scroll | Lenis, Rive | Animaciones de Rive controladas por el scroll | Ladera, Brío |
| 25 | Denny Pratama | Next, Lenis, WebGL2 a mano | **Shader de túnel que arranca con `requestIdleCallback`** después de cargar; revisa la GPU | CV, patrón (§3.2) |
| 26 | Zagreb Web Usluge | HTML propio | **Un render WebGL copiado con `drawImage` a varios lienzos 2D**, solo los visibles, a 18–24 cuadros por segundo; efecto holográfico | Patrón (§3.2); Cotejo |
| 27 | Ciuslabs | Next, Lenis, WebGL a mano | Máscara CSS (`mask-image`) con textura SVG de jeroglíficos; revisa el movimiento reducido en un script del `<head>`; pirámides isométricas | Revista (Umbral) |
| 28 | Nomadiic Horse | Framer, three r170 | Constructor web con escena 3D | Nada nuevo |

## 2. Gimnasios (31–43) → Brío

| # | Sitio | Hecho con | Qué hace y cómo | Sirve para Brío |
| --- | --- | --- | --- | --- |
| 31 | Fitbody | GSAP 3.12.5 | Encabezados de video `.webm` cortos | Video de portada liviano |
| 32 | SPlan | Framer + Unicorn Studio | Efecto WebGL hecho sin código (Unicorn Studio) incrustado | No: el plan gratis pone la marca de Unicorn y no da licencia comercial (§8) |
| 33 | Phive | Nuxt, GSAP, Lenis, Rive, three r171 | **Menú hamburguesa en Rive** con color por entrada; mismo estudio que Delta (Büro) | Menú animado de Distrito |
| 34 | Gymbox | — | Verificación de Cloudflare: **sin revisar** | — |
| 35 | Fitonist | Webflow, Lenis, Lottie | **La maqueta de la app crece de tarjeta a sección oscura** al bajar | **Pase / membresía de Brío** |
| 36 | Relode | Tienda propia | Ropa deportiva; una línea de tiempo CSS | Nada |
| 37 | Temple Noble Art | WordPress (tema «yagami-adveris»), SplitText y Locomotive antiguos | Club de boxeo en París; técnica vieja | No copiar la técnica |
| 38 | Studio Locomotion | Squarespace | 42 MB de imágenes y video: **ejemplo de lo que no hay que hacer** | Contraejemplo de peso |
| 39 | Buckler | Webflow | Venta de aparatos | Nada |
| 40 | ReShape | HTML con OGL | Nada notable | Nada |
| 41 | Ethos | Plantilla de Webflow | Plantilla de tienda | Nada |
| 42 | Fenriz | Webflow, GSAP 3.12.5, SplitType | **Títulos por líneas** (SplitType); **imagen divisoria que pasa de escala 1.2 a 1** ligada al scroll | Transición entre secciones de Cobalto |
| 43 | John Reed | Next + WordPress sin cabeza (ACF) | Módulos de contenido llamados **StudioCapacity** (aforo por estudio) y **CoursePlan** (plan de clases) | **Aforo en vivo y horario de Brío**: confirma que un gimnasio grande los trata como bloques propios |

## 3. Catálogo de técnicas que se repiten

### 3.1 Comprobar la GPU antes de WebGL

Profitize lo hace mejor que nadie:

- crea un `Worker` desde un texto;
- dentro abre un `OffscreenCanvas` de 1 × 1 con `failIfMajorPerformanceCaveat: true`;
- lee el nombre del renderizador y busca `swiftshader|llvmpipe|softpipe|software`;
- devuelve `hw`, `sw` o `unknown`.

Con `sw`, el efecto no se enciende y queda la imagen. **No frena la página** porque la prueba corre fuera del hilo principal. Halloween Ferayna y Denny Pratama hacen lo mismo en el hilo principal.

**Para nosotros:** una utilidad `src/lib/gpuTier.js` común (sin dependencias) que usen la torre de Celosía, la portada de Patio 12 y cualquier efecto nuevo.

### 3.2 Encender tarde y apagar fuera de pantalla

| Sitio | Cuándo enciende | Cuándo apaga |
| --- | --- | --- |
| Denny Pratama | `requestIdleCallback` después de `load` | — |
| Profitize | `IntersectionObserver` con `rootMargin: 200px` | Al salir de la vista |
| Evolveify | Al entrar | **`cancelAnimationFrame` al salir de la vista** |
| Sundets Klinker | **Solo cuando el usuario abre el visualizador** (chunk de 1.1 MB aparte) | — |
| 90snuhash | Hace `HEAD` a `/logo.glb`; si existe, **importa el cargador GLTF en ese momento** | — |
| Zagreb | Solo los lienzos visibles | 18–24 cuadros por segundo en vez de 60 |

### 3.3 Menos carga en el teléfono

Evolveify (banda de Möbius de partículas):

- 32 000 puntos en escritorio, **14 000 en teléfono**;
- densidad de píxeles limitada a 1.75 en escritorio y **1.25 en teléfono**;
- `powerPreference: "low-power"` en teléfono;
- sin antialias (los puntos no lo necesitan).

Se detecta con `matchMedia("(max-width:860px), (pointer:coarse)")`.

### 3.4 Respaldos que se ven bien

- **Primer cuadro como estado de reposo** (CarCompany): varias fotos apiladas, todas con `alt=""` y `aria-hidden`, y la primera es la que se ve sin JS o con movimiento reducido. El CSS lo dice en un comentario.
- **CSS primero, JavaScript después** (Tejas Kumar): el carrusel tipo *cover flow* de sus charlas funciona con animaciones ligadas al scroll; las reglas solo aplican a `.cf:not([data-js])`, así que cuando el JavaScript carga, toma el control sin pelear con el CSS.
- **Imagen fija en el teléfono** (Zirka) e **imagen de respaldo para Rive** (Delta).
- **Guardias dobles:** `@supports (animation-timeline: view())` y dentro `@media (prefers-reduced-motion: no-preference)`. Evolveify, Tejas Kumar y Nettie's Bees lo hacen igual.
- **El arreglo de Firefox de AW Media:** `animation-duration: 1ms` en las animaciones ligadas al scroll.

### 3.5 Animaciones ligadas al scroll en CSS

| Técnica | Sitio | Cómo |
| --- | --- | --- |
| Aparición con recorte | Evolveify | `animation-timeline: view()`, `animation-range: entry entry 70%`, de `clip-path: inset(0 0 100%)` y 28 px abajo a todo visible |
| Túnel 3D | Konk Electrical | Sección de 910 svh, escenario `sticky` de 100 svh, `perspective: 1150px`, planos con variables `--x --y --z --ry --rx` |
| Carrusel 3D | Tejas Kumar | Líneas de tiempo con nombre (`--cf-item`), `timeline-scope`, reflejo que se desvanece |
| Desenfoque progresivo en los bordes | Profitize | Capas con `backdrop-filter: blur()` y `mask-image` en degradado; la intensidad es una variable `@property --pb-s` animada con `scroll(root)` |
| Miel que escurre | Nettie's Bees | `view()` y curva propia `--ease-honey` |

### 3.6 Transiciones de vista

- **Encabezado quieto:** `::view-transition-group(site-navbar) { animation: none }` (The Contenders).
- **Marca con nombre propio:** `::view-transition-old(brand-mark)` con 0.6 s, y la raíz con 0.36 s y `cubic-bezier(.16, 1, .3, 1)` (Evolveify).

Encaja con lo del documento 13: React 19.3 ya tiene `<ViewTransition>` estable y está instalado.

### 3.7 Texto

- **Por líneas con máscara:** `new SplitText(titulo, { type: "lines, words", autoSplit: true, mask: "lines" })` (Studio REDD). `autoSplit` vuelve a partir al cambiar el ancho, que era el fallo clásico.
- **Por líneas sin GSAP:** SplitType (Fenriz, Cassandra Vale).
- **Texto que se revuelve** (*scramble*): Zirka y Mosaic.
- **Contadores que arrancan al 30 % visibles** (`threshold: .3`) y marcan `data-counting="true"` (Evolveify).

### 3.8 3D sin pesar

- **Texturas pintadas con código** en un lienzo de 1024 × 1536 (Farhan, Table Tales) en vez de imágenes.
- **Luz horneada** en dos imágenes (`floor_lm.jpg`, `walls_lm.jpg`) sobre un baño en GLB (Sundets Klinker): se ve iluminado sin calcular luces caras en tiempo real.
- **Entornos HDRI de 1k** de Poly Haven, intercambiables (noche, atardecer, estudio).
- **Modelos comprimidos:** Draco, KTX2 y meshopt (Mosaic, Bulbul, Ferayna).
- **Material físico con iridiscencia** y `onBeforeCompile` para meter código propio al shader de three (Mosaic).
- **Una escena, tres estados mezclados** (Bulbul): día, noche y estudio blanco; la niebla, las luces y la opacidad de las estrellas se interpolan entre ellos según la sección.

## 4. Lo que aporta a cada demo

Esto **amplía** las listas del documento 13 (§4); no las reemplaza.

### 4.1 Psicólogo

- **Portada en arco que se abre** (Sundets Klinker): la foto empieza recortada en forma de arco y al bajar crece a pantalla completa. Es tranquilo, no marea y encaja con el tema cálido.
- **Apariciones con recorte** de Evolveify (§3.5) en vez de deslizar: más sobrias.
- **Dra. Shabri** como guía de contenido: tratamientos, credenciales y reseñas arriba. Su técnica no aporta.
- **Nada de WebGL.** Ningún consultorio de la lista lo usa, y está bien así.

### 4.2 Ladera (café)

- **Mapa de origen del grano** como el de Delta. Rive tiene costo para quitar su pantalla de inicio (§8), así que la opción sin costo es **SVG + CSS ligado al scroll** o **MapLibre, que ya está instalado** (6.14).
- **Café que escurre** al bajar, como la miel de Nettie's Bees: CSS puro, `@supports` y guardia de movimiento reducido.
- **Video en bucle de ida y vuelta** (`garden-loop-pingpong-web.mp4` de Studio REDD): un clip corto que se reproduce hacia adelante y luego al revés no se nota que se repite. Con `preload="metadata"`.
- **Listas que se arrastran** (Delta) para el menú de bebidas, si Ian acepta GSAP (sin costo, §8).

### 4.3 Brío (gimnasio)

- **El pase crece de tarjeta a sección** (Fitonist): la tarjeta de membresía se agranda hasta ocupar una sección oscura con los beneficios.
- **Imagen divisoria de escala 1.2 a 1** entre secciones (Fenriz).
- **Aforo y horario como bloques propios** (John Reed): confirma el enfoque de Brío; el aforo merece su propio componente con datos.
- **Video corto `.webm` en la portada** (Fitbody) con póster.
- **Menú animado** (Phive) solo si se hace en CSS o SVG; en Rive tendría costo.
- **Fotos de las sedes que vuelan alrededor del nombre** y se juntan al elegir sede (Phive, §9).

### 4.4 Rosales y Vértice (taller)

- **Pieza que gira con el scroll** con secuencia de imágenes (Zirka): por ejemplo un disco de freno o un amortiguador, renderizado en Blender (ya probado en la PC) a 60–90 cuadros WebP. Imagen fija en el teléfono.
- **Antes y después «lenticular»** (CarCompany): fotos apiladas del auto dañado → en reparación → listo, que se funden con el scroll; la primera es el respaldo.
- **Túnel de CSS** (Konk Electrical) para «el recorrido del auto por el taller»: recepción, diagnóstico, reparación, entrega. **Es el ejemplo más cercano** (oficio local, sin WebGL, 43 KB de JS).
- **Estados de escena** (Bulbul) si se hace en 3D: día del taller ↔ estudio blanco para mostrar la pieza.

### 4.5 Cotejo (despacho contable)

- **Cuatro pasos** de EquitiFy para «cómo trabajamos».
- **Fondo de trama de puntos que se aparta de los textos** (1Centre): datos sin WebGL, en lienzo 2D.
- **Contadores al 30 % visibles** y **filas que aparecen con recorte** (Evolveify).
- **Cifras grandes estilo «Proof in attendance»** (Webinarist): bloque de cuatro números con unidades pequeñas.
- **Ilustración que se construye por etapas** (Ciuslabs, §9): en Cotejo, un expediente o una hoja de balance que se arma por pasos en vez de una pirámide.

### 4.6 Celosía (showroom inmobiliario)

- **Visualizador de acabados como Sundets Klinker.** Es la mejor referencia de toda la lista para Celosía:
  - un baño o cocina en GLB con **luz horneada** en dos imágenes;
  - el usuario elige el piso y el muro, y cambia la textura por superficie, con `repeat` y mapa normal y de rugosidad;
  - los pisos de tablón usan otro modelo;
  - diez entornos HDRI de 1k para cambiar la luz;
  - **se carga solo al abrirlo**.

  **Sundets lo hace con React Three Fiber, pero three 0.185 ya está instalado y basta.** Habría que modelar el espacio en Blender y hornear la luz ahí.
- **Entrada por marcos anidados** (Interiorglobe): fotos dentro de puertas que se acercan.
- **El «Entorno» de Xalapa** con el método del tutorial de TikTok (§6) o, más barato, con **MapLibre, que ya está instalado** y dibuja edificios en 3D a partir de datos abiertos.
- **Puntos de interés como estrellas** (Maserati): *sprites* con estado activo e inactivo.
- **Material iridiscente** (Mosaic) solo para un detalle, no para el edificio.

### 4.7 Revista (Rubor, Prisma y Umbral)

| Sitio | Qué aporta |
| --- | --- |
| 61 Joshua's | WordPress 7.1.5 + Lenis, cinco transiciones de vista: revista de verdad con técnica ligera |
| 62 Both Sides (the7eye) | Relato en lienzo 2D propio con un script por pliegue (`page8.js`) y `history.scrollRestoration = "manual"`: **reportaje largo tipo *scrollytelling*** |
| 63 Findra | Next; reportaje que explica cómo se hacen personajes e *influencers* con IA. Es el texto que Ian quería; sirve como modelo de artículo explicativo para Prisma |
| 65 Cassandra Vale | **Modelo hecha con IA** con sitio editorial: tipografía gigante (Monument), collage de fotos, video `.webm`, WordPress + SplitType + Lenis + anime.js. Ejemplo de persona virtual con estética de revista de moda; si se usa una así, conviene decir que es IA |
| 66 Interiorglobe | SvelteKit, GSAP, Lenis, tres transiciones de vista; **cursor con texto en modo `difference`**; serif Jannon + Neue Haas; entrada por marcos anidados. **El más cercano a Umbral** |
| 67 FWA Wire | **Cero JavaScript, 245 KB**, fuente pixelada Silkscreen. Prueba de que una revista de noticias no necesita JS |
| 68 Webinarist | Plantilla brutalista de Framer: monoespaciada, cuadrícula de cifras, cortes negros |
| 69 Evolveify | React + Vite + three r160. **Banda de Möbius de partículas** con shader propio (el puntero empuja los puntos, se disuelven, reflejo en el suelo); filas con recorte; transición de vista de la marca. Ver §3.3 |
| 70 Tejas Kumar | Astro 7.0.6, **13 líneas de tiempo CSS**, carrusel 3D solo CSS. Ver §3.4 |
| 71 The Great Apes | Webflow con su nuevo motor de interacciones (IX3, sobre GSAP 3.15): capítulos largos con `sticky` (11) y **video de polvo en suspensión encima de la foto** |
| 72 Studio REDD | WordPress + GSAP 3.13 (ScrollTrigger, SplitText, Flip) + Lenis; titulares por líneas con máscara; video de ida y vuelta; imagen que sube 15 % ligada al scroll |

**Para la Revista:** la combinación que más rinde es la de Joshua's, Interiorglobe y Studio REDD:

- transición de vista entre portada y artículo;
- titulares por líneas con máscara;
- una sola pieza de movimiento fuerte por número (fluido de Loopsii o Zen Obasi para Prisma, jeroglíficos en máscara de Ciuslabs para Umbral).

### 4.8 CV y portafolio

| Sitio | Hecho con | Qué aporta |
| --- | --- | --- |
| 81 Profitize | Astro + Lenis + WebGL2 a mano | **El mejor código de la lista.** Shader «gravura» (grabado) con lupa que sigue al ratón; prueba de GPU en *worker*; bordes con desenfoque progresivo; sistema de aparición con retraso por variable `--k`. Sus proyectos se muestran en marcos de dispositivo |
| 82 Farhan | Next, React Three Fiber, three r184, GSAP | Sección de 400 vh fija con **cámara que viaja entre cinco paneles**; **cómic 3D cuyas páginas se doblan** al girar (deforma los vértices según la rotación); texturas de página pintadas en lienzo. Tema Spider-Verse: no copiar |
| 83 devploy | Next, motion | Componente `Reveal` con `useReducedMotion`, `whileInView`, `once: true` y margen de −80 px abajo. Lo que Ian dijo que se podía rescatar: **51 diseños de portafolio** como catálogo, importación desde GitHub, dominio propio |
| 84 90snuhash (Nuhash) | Next, React Three Fiber, three r175, Lenis | Logo 3D en material físico con barniz (`clearcoat: 1`, metal 0.85) sobre ondas rojas; nombre gigante que se desplaza. Carga el modelo solo si existe |
| 85 Bulbul | Next, React Three Fiber, three r180, Draco, KTX2 | **Dron que vuela por la página** y cambia de escena: paisaje → estudio blanco → gran cruz roja en el suelo. 7 MB de modelos |
| 86 Sundets Klinker | React + Vite; visualizador aparte con React Three Fiber y drei | Portada en arco; visualizador de azulejos (§4.6) |

**Para el CV de Ian:**

- **Catálogo de demos con lupa** como Profitize (cada demo en un marco de dispositivo, la lupa muestra detalle).
- **Carrusel de demos solo en CSS** como Tejas Kumar, mejorado con JavaScript.
- **Una sola pieza 3D** en la portada, con prueba de GPU y carga tardía. La banda de partículas de Evolveify es buen modelo por lo que pesa (8.6 KB de código propio, más three).

## 5. Agencia: Mosaic y CarCompany

- **51 Mosaic** (Flabbergast): Astro + three r185 + GSAP + Lenis + motion. Una tarjeta 3D (dividir y respaldar una frase semilla de criptomonedas) con:
  - material físico **iridiscente** y texturas KTX2;
  - código inyectado al shader con `onBeforeCompile`;
  - paso de máscara con *stencil* en el posprocesado;
  - texto revuelto.
- **52 CarCompany:** GSAP 3.13 + SplitText + Lenis 1.3.1 + three r166. Fotos «lenticulares» apiladas y fundidas con el scroll (§3.4).

## 6. Tutorial de TikTok: mapas reales con Claude y Blender

«How To Build A walkable 3rd City with Claude Code and Blender», de @codevibes_1, publicado el 6 de diciembre de 2026, 139 s. **Lo que cuenta (no se pudo verificar):**

1. Latitud y longitud de la ciudad.
2. Relieve de la NASA.
3. Ríos, calles y contornos de edificios de OpenStreetMap, levantados en 3D.
4. Las alturas que faltan se estiman con las de los vecinos.
5. Foto satelital sobre el suelo; se detectan las copas de los árboles y se plantan ~30 000.
6. ~5 000 edificios detallados alrededor del Coliseo (techos de teja inclinados, ventanas, el Coliseo reconstruido).
7. En el navegador, la ciudad se corta en mosaicos (más de 6 millones de triángulos), con detalle según la distancia y resolución adaptable.
8. Dice ~96 h de Claude, 2.5 h de escribir y ~US$29. El mismo código hizo Florencia (~30 000 edificios en 6 s).

**Herramientas para repetirlo en Xalapa (Celosía, «Entorno»):**

| Herramienta | Qué hace | Costo |
| --- | --- | --- |
| Blosm (base) | Edificios de OpenStreetMap y relieve dentro de Blender | **Sin costo** (se paga «lo que quieras», desde US$0). La versión premium separa edificios en colecciones; un foro de Blender la cita a US$17.80 (dato viejo, no verificado hoy) |
| BlenderGIS | Importar OSM y relieve | Sin costo (de memoria, no verificado hoy) |
| Importador de relieve SRTM 30 m | En Blender Extensions | Sin costo (no verificado hoy) |
| GIS2BLEND | Igual, más completo | De pago; precio no verificado |
| 3DTilesRendererJS (NASA-AMMOS) | Mosaicos 3D con nivel de detalle en three.js | Sin costo, código abierto (no verificado hoy) |
| **MapLibre GL (ya instalado, 6.14)** | Edificios extruidos en 3D desde datos abiertos, sin Blender | Sin costo |

**No se confirmó** que Blosm y BlenderGIS funcionen en Blender 5. **Recomendación:** para Celosía empezar con MapLibre (ya está en el proyecto), y dejar Blender para una pieza concreta (la manzana del desarrollo).

## 7. Fiverr: Nuhash (nuhash_web)

El mismo autor de 90snuhash.com. Ofrece Three.js, React Three Fiber, WebGL, WebGPU, GSAP, Next.js y Blender.

| Paquete | Precio | Incluye |
| --- | --- | --- |
| Básico | US$280 | 1 página |
| Estándar | US$650 | 4 páginas, cámara con scroll, shaders, transiciones entre páginas |
| Premium | US$1,500 | 6 páginas, GLSL propio, CMS, presupuesto de rendimiento |

**Para el cotizador:** son precios de un mercado global con comisión de Fiverr. **No se comparan directo** con un cliente de Xalapa, pero dan el techo de lo que cobra alguien con este nivel técnico por pieza 3D.

## 8. Herramientas: costo y si hace falta

**Antes de instalar cualquiera, Ian decide** (regla de la casa). Hoy el proyecto ya tiene three 0.185.1, framer-motion 12, MapLibre 6.14 y Photo Sphere Viewer 5.15.

| Herramienta | Costo verificado hoy | ¿Hace falta? |
| --- | --- | --- |
| GSAP 3.15 con todos sus complementos (ScrollTrigger, SplitText, Flip, DrawSVG, MorphSVG) | **Sin costo** desde que Webflow lo compró; uso comercial permitido. La licencia prohíbe usarlo en una herramienta que compita con Webflow (de memoria; texto exacto no verificado hoy) | Útil para Taller (secuencias) y Revista (SplitText). framer-motion cubre casi todo lo demás |
| Lenis 1.3 | **Sin costo** (MIT) | Opcional. Lo usan 16 de los 28 sitios de Awwwards (29 de los 61 en total); suaviza la rueda del ratón; en pantallas táctiles no actúa salvo que se active `syncTouch` |
| Rive | Motor de reproducción **sin costo** (MIT). Editor gratis, pero **lo exportado gratis muestra la pantalla de inicio de Rive**. Para quitarla: plan Cadet, **US$9 por asiento al mes, pagado al año** | Solo si Ian acepta el costo. Para una demo de cliente, la pantalla de Rive no es aceptable |
| Unicorn Studio | Gratis: 8 escenas publicadas **con la marca de Unicorn** y sin licencia comercial. Legend: **US$14 al mes pagado al año (US$168)** o US$20 al mes | No. Lo mismo se hace con GLSL propio |
| React Three Fiber + drei | Sin costo (MIT) | No hace falta: three solo basta para lo propuesto |
| Blosm, BlenderGIS | Ver §6 | Solo si Celosía va por Blender |

## 9. Segunda pasada (cookies y pantallas de entrada)

Se repitió la captura de 11 sitios pulsando **rechazar** cuando había botón para eso. Delta, Ciuslabs y Phive sí lo tenían; Fitbody solo ofrece «aceptar todo» o «detalles», y Maserati esconde «continuar sin aceptar» en una esquina. En esos casos **no se aceptó nada** y se leyó lo que se veía detrás.

| # | Sitio | Lo que se vio ahora |
| --- | --- | --- |
| 01 | The Contenders | La portada no baja: todo el contenido vive en el menú y en páginas aparte. Por eso importan sus transiciones de vista |
| 02 | Benno's Light | La pantalla de entrada advierte de ruidos fuertes y escenas fuertes (testimonio de un sobreviviente del Holocausto). No se entró: el tema no aporta a las demos |
| 04 | Delta Cafés | «Since 1961» con fotos flotando alrededor; **mapa del mundo con alfileres rojos sobre amarillo** (el de Rive); granos de café en círculo alrededor de los principios de la marca. **Confirma el uso para Ladera** |
| 07 | Extrafazant | Collage de fotos y tarjetas de video con marcos de colores |
| 08 | Oui Will | **Túnel de arcos en 3D** con un anillo Oura al centro; luego video de reel. Mismo recurso que el túnel de Konk, hecho en WebGL |
| 17 | Maserati | Constelación de líneas detrás del aviso; no se pudo ver más sin aceptar |
| 22 | AW Media | «Designed properly. Built faster.»; maquetas de sitios en marcos; cinta de clientes |
| 27 | Ciuslabs | **Pirámide isométrica que se construye por etapas** (descubrir → construir → operar) junto a una línea que sube y baja. **Sirve para el «cómo trabajamos» de Cotejo** |
| 31 | Fitbody | Fotos del gimnasio en tonos dorados; reseña de Google 4.8 arriba |
| 32 | SPlan | Espejos de entrenamiento en tarjetas blancas; sección negra de alto rendimiento |
| 33 | Phive | Cinta amarilla «EVERY DAY» que corre; píldora «ACTIVATE YOUR SENSES»; **fotos de los clubes que vuelan alrededor de la palabra PHIVE gigante y se juntan** en «Choose your club». **Sirve para las sedes de Brío** |

## 10. Lo que no se comprobó

- Las interacciones de ratón (lupa de Profitize, arrastre de Delta, cursor de Interiorglobe) se leyeron en el código; no se probaron a mano.
- El rendimiento real de cada sitio en un teléfono: solo se midió el peso de lo descargado.
- Las cifras del tutorial de TikTok (horas, costo, edificios).
- La compatibilidad con Blender 5 de Blosm y BlenderGIS.
- Gymbox (verificación de Cloudflare) y LeBron James (plantilla vencida).
- Las licencias de BlenderGIS, el importador SRTM y 3DTilesRendererJS (de memoria).

## Fuentes

- Los 61 sitios de las listas de Ian, revisados hoy. Las direcciones están en la tabla de la carpeta temporal `urls.tsv` y en cada sección.
- Precios: [rive.app/pricing](https://rive.app/pricing), [blog de Rive sobre el plan de US$9](https://rive.app/blog/rive-s-new-9-mo-plan), [unicorn.studio/pricing](https://www.unicorn.studio/pricing), [Blosm en Gumroad](https://prochitecture.gumroad.com/l/blender-osm), [repositorio de Blosm](https://github.com/vvoovv/blosm), [foro de Blender sobre Blosm](https://blenderartists.org/t/blosm/1523102), [foro de GSAP](https://gsap.com/community/forums/topic/42423-morph-text-with-morph-plugin/).
- Tutorial: TikTok de @codevibes_1, 6 de diciembre de 2026, transcrito en la PC.
- Fiverr: página pública del servicio de nuhash_web.
