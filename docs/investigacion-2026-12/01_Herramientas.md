# 01 · Herramientas: las que ya tenemos, las investigadas y las nuevas

7 de diciembre de 2026. Este documento es común a todas las demos, al CV y al cotizador. Los documentos por demo citan estas herramientas por su nombre y no repiten la explicación.

**Regla que se mantiene:** nada de esto se instala sin preguntar a Ian (CLAUDE.md global: «Antes de instalar dependencias nuevas, pregunta»). Cada herramienta tiene costo en dinero (aquí: sin costo, o el monto exacto) y costo en carga (KB que llegan al teléfono), y ambas cuentan.

## 1. Lo que hay hoy

### 1.1 En el repositorio (`package.json`, `main` en `e4658a7`)

| Paquete | Versión | Para qué se usa | Nota de esta investigación |
| --- | --- | --- | --- |
| react / react-dom | 19.2.7 | Todo | React 19.3 (9/9/2026) hizo estable `<ViewTransition>`; subir es una versión menor sin cambios incompatibles, según el blog oficial |
| react-router-dom | 7.18.7 | Rutas | En React Router 8 las props `viewTransition` quedan obsoletas a favor del componente de React; en 7 siguen funcionando |
| framer-motion | 12.42.2 | Animación de interfaz | La biblioteca se renombró a `motion` (`motion/react`); `framer-motion` sigue publicándose. `LazyMotion` + `m` baja la carga inicial a unos 5 KB, según su documentación |
| maplibre-gl | 6.14.0 | Mapas con OpenFreeMap | Ya compartido en `src/lib/mapaBase.js` |
| @photo-sphere-viewer/* | 5.15.1 | Recorrido 360° de Celosía | Se carga aparte (trozo `visor360`, 170.5 de 185 KB) |
| three | 0.185.1 | Motor del visor 360° | Cumple el mínimo de Spark (r180 o mayor), por si se prueban splats |
| qrcode | 1.5.4 | Códigos QR | Útil para el pase de Brío y la cita de Taller |
| lucide-react | 1.24.0 | Iconos | |
| playwright | 1.63.0 | Suites de navegador | En esta PC corre sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) |
| axe-core | 4.13.0 | Accesibilidad automática | La revisión manual con TalkBack sigue pendiente en todas las demos |
| vitest / jsdom | 5.1.2 / 30.0.1 | 441 pruebas en 50 archivos | |
| tailwindcss | 4.3.5 | Estilos | |

### 1.2 En esta PC (comprobado en sesiones anteriores o hoy)

| Herramienta | Estado | Uso en las demos |
| --- | --- | --- |
| Blender 5.3 (skill `blender-headless`) | Probado: renderizó las 24 vistas de Celosía con Cycles | Torre, interiores, discos de Brío, piezas de Taller, objetos de producto |
| GPU NVIDIA GeForce RTX 4060 Laptop, 8 GB | Medido hoy con `nvidia-smi` | Render de Blender y, si se aprueba, generación local de imágenes |
| ffmpeg 9.1 | Medido hoy | Videos cortos de portada, miniaturas animadas del catálogo, WebM/MP4 ligeros |
| HyperFrames y Remotion (skills) | Instalados | Videos de presentación de cada demo (para LinkedIn o el CV), no para dentro de las demos |
| claude-drawing (83 estilos) | Instalado | Ilustraciones propias: Cuaderno de Psicólogo, Prisma, guías de Ladera |
| manim | Instalado | Animaciones explicativas (por ejemplo, cómo se calcula un impuesto en Cotejo) para video, no para la web |
| whisper-ctranslate2, tesseract, scenedetect | Instalados | Analizar videos de referencia como el de Urubó |
| Firecrawl, agent-browser, playwright-cli | Disponibles | Investigar sitios de referencia |
| Skills gsap-* y threejs-* | Instalados como guías | La biblioteca GSAP **no** está en el repositorio |

### 1.3 Ya evaluadas en sesiones anteriores (de `Evaluacion de herramientas.md`)

- **Refero Styles:** útil para buscar referencias.
- **UI UX Pro Max:** opcional.
- **Agency Agents:** evaluado.
- **Kenney y Quaternius:** modelos CC0.
- **21st.dev:** de pago, descartado.

## 2. Animación y movimiento

### 2.1 CSS sin bibliotecas (primera opción siempre)

**Animaciones ligadas al desplazamiento (`animation-timeline: scroll()` / `view()`)**
- **Soporte:**
  - Chrome y Edge desde la 115;
  - Safari desde la 26 (septiembre de 2025);
  - Firefox: InfoQ reporta que la versión 159 lo trae activado. No lo confirmé en las notas de Mozilla; conviene verificarlo antes de prometerlo.
- **Por qué importa aquí:**
  - Ian revisa en Chrome o Edge para Android y en Edge de escritorio, y los tres lo soportan;
  - corre en el hilo del compositor, sin JavaScript y sin KB extra;
  - Cotejo ya hace algo parecido con la foto de Xalapa. Revisar si usa esta técnica o JavaScript.
- **Usos propuestos:**
  - el disco de Brío girando al bajar;
  - la regla de tueste de Ladera llenándose;
  - la torre de Celosía girando con el desplazamiento en el teléfono;
  - la barra de lectura de la Revista.
- **Siempre:** `@supports (animation-timeline: view())` con la versión estática de respaldo, y `prefers-reduced-motion`.
- **Costo:** sin costo.

**View Transitions en el mismo documento**
- **Soporte:** Baseline desde octubre de 2025, cuando Firefox 144 las añadió (sin los tipos de transición).
- **Uso hoy:** la Revista y la transición de demo del CV ya las usan.
- **Con React 19.3:** `<ViewTransition>` es estable y es el camino recomendado; React Router 8 marca como obsoletas sus props propias.
- **Advertencia de la documentación de React Router:** activar las dos implementaciones a la vez puede interrumpir las animaciones. Además, React salta las transiciones al ir atrás o adelante con el navegador.
- **Usos:**
  - cambio entre Rosales y Vértice (pendiente del plan);
  - entrar a un plato en Patio 12;
  - de piso a departamento en Celosía;
  - de la lista de demos a la demo, en el CV.
- **Costo:** sin costo. Pide subir React de 19.2.7 a 19.3: es una dependencia existente, pero igual se pregunta.

### 2.2 Motion (antes framer-motion), ya instalado

- **Versión:** el repositorio usa 12.42.2. La documentación ya habla de una versión 14 sin cambios incompatibles para React (no confirmé el número exacto de la última versión).
- **Mejora barata:** `LazyMotion` con `domAnimation` y el componente `m`, para que las demos que solo hacen entradas y fundidos no carguen todo el paquete. El presupuesto (`audit:presupuesto`) mide si de verdad baja.
- **Cambio de nombre:** `framer-motion` → `motion`. Es el mismo código, se importa de `motion/react`. No es urgente, y es un paquete «nuevo» en `package.json`, así que se pregunta.

### 2.3 GSAP 3.15 (investigado, no instalado)

- **Licencia:** desde la compra de Webflow, GSAP y **todos** sus plugins (SplitText, ScrollTrigger, ScrollSmoother, MorphSVG, Flip, Draggable con Inertia) son gratuitos para cualquiera. La única restricción de la licencia estándar es para quien construya un editor visual de animación que compita con Webflow, y no es nuestro caso.
- **Qué da que Motion no da tan fácil:**
  - líneas de tiempo largas con muchos pasos;
  - SplitText (letras o palabras que entran por separado, con accesibilidad incluida);
  - Draggable con inercia, para el giro de la torre de Celosía;
  - MorphSVG, para los testigos del tablero de Taller;
  - ScrollTrigger con fijado (*pin*), para relatos largos de la Revista.
- **Costo en carga:** no lo medí; se mide con `audit:presupuesto` antes de decidir. Se cargaría solo en la ruta que lo use, nunca en el paquete común.
- **Recomendación:**
  - instalarlo solo si una demo concreta lo necesita: Celosía (inercia y secuencias de cámara) o la Revista (relatos con fijado);
  - para entradas, fundidos y cambios de estado alcanzan CSS y Motion.

### 2.4 Lenis o desplazamiento suavizado

Descartado:
- `IDEAS_CV.md` lo descartó para el CV: choca con las columnas de desplazamiento propio y con la accesibilidad;
- la ficha de Umbral dice «sin scroll intervenido».

Se mantiene descartado en todo el portafolio.

### 2.5 Rive, Lottie, Spline y Unicorn Studio

| Herramienta | Plan gratuito | Problema | Veredicto |
| --- | --- | --- | --- |
| Rive | 0 USD | Lo exportado con el plan gratuito muestra una pantalla de presentación de Rive. Quitarla cuesta 9 USD por persona al mes en el plan Cadet, con cobro anual | No sirve para sitios de clientes sin pagar. Descartado por ahora |
| Lottie (`lottie-web`, MIT) | El reproductor es gratis | Para crear las animaciones hace falta After Effects (de pago) o el editor de LottieFiles, cuyo plan gratuito tiene límites (un sitio de terceros dice 10 archivos al mes; sin confirmar) | Solo si llega un archivo Lottie hecho. Lo propio, mejor en SVG con CSS o GSAP |
| Spline | Gratis | Lo exportado a la web con el plan gratuito lleva el logotipo de Spline | Descartado: Blender lo sustituye |
| Unicorn Studio | Gratis, con todos sus efectos | No pude confirmar si lo exportado lleva marca de agua | Probar una vez antes de considerarlo; con los shaders propios no hace falta |

### 2.6 Shaders propios

- **`@paper-design/shaders-react`:**
  - degradados de malla, granos, ondas;
  - versión 0.0.x, que cambia de API sin aviso, así que habría que fijar la versión exacta;
  - las fuentes no coinciden sobre la licencia (MIT en npm; una cláusula prohíbe usarlo para una herramienta que compita con Paper). Hay que leer el `LICENSE` antes.
  - Uso posible: el fondo de Neblina en Psicólogo y el cielo de Prisma.
  - Costo: sin costo.
- **Shader propio en GLSL:** Umbral ya tiene agua en WebGL. Para uno o dos efectos, uno propio pesa menos que una biblioteca. Las skills `threejs-shaders` sirven de guía.

## 3. 3D

| Opción | Estado | Para qué | Costo en carga |
| --- | --- | --- | --- |
| **Render previo en Blender** (cuadros o video) | Probado en Celosía | Torre, objetos de firma (disco de Brío, motor de Taller), interiores | Solo imágenes, que se cargan cuando hacen falta |
| **React Three Fiber 9 + drei 10** | Investigado | 3D en tiempo real dentro de React 19 | Grande. three ya está en el repositorio, pero hoy solo dentro del trozo del visor. Fiber 10 sigue en alfa («WebGPU primero»): no usarlo |
| **three.js directo** | Ya instalado | Escena sencilla sin capa de React | Comparte el trozo del visor |
| **Spark 2.x (World Labs, MIT)** | Investigado | Gaussian splats: escenas reales capturadas con fotos o video, con nivel de detalle por streaming desde la 2.0 (abril de 2026). three r186 trae ya su propio renderizador de splats | Archivos de varios MB; se cargan al pedirlos |
| **`<model-viewer>` de Google** | No investigado a fondo | Un objeto 3D con rotación y RA en el teléfono | Medio; útil solo para «ver el producto» (tienda de Brío) |

**Recomendación general:**
- render previo en Blender para todo lo que deba verse fotorrealista;
- tiempo real solo donde la interacción lo exija (girar libremente, cambiar de material);
- los splats, como experimento de Celosía si algún día hay una maqueta real o un departamento muestra para capturar.

## 4. Imágenes, video y tipografía

### 4.1 Fotografía de stock

**Lo de hoy:**
- Unsplash y Poly Haven, con página de créditos y registro de huellas en cada demo;
- funciona, pero hay fotos que se repiten entre demos y retratos que «no son la persona».

**Problema medido en Celosía:** las fotos de stock no coinciden con lo que se vende (interiores de otra casa). Lo mismo puede pasar en:
- Patio 12, si un plato de la carta no corresponde a su foto;
- Brío, con coaches de stock.

### 4.2 Generación local de imágenes (nueva, no instalada)

- **Equipo:** RTX 4060 de 8 GB. Alcanza para modelos cuantizados, no para los más grandes a precisión completa (una guía de 2026 pone 16 GB con cuantización como mínimo cómodo para la mayoría).
- **Licencias según fuentes de 2026 (secundarias; confirmar en la página de cada modelo antes de usarlo):**

| Modelo | Licencia | Uso comercial |
| --- | --- | --- |
| FLUX.1 schnell | Apache 2.0 | Sí |
| FLUX.2 klein 4B | Apache 2.0 | Sí |
| FLUX.1/2 dev, Kontext y klein 9B | No comercial | Requiere licencia de pago de Black Forest Labs |
| Qwen-Image | Apache 2.0 | Sí, pero es grande: en 8 GB necesitaría cuantización fuerte, sin probar |
| Stable Diffusion 3.5 | Comunitaria | Gratis por debajo de 1 millón de USD de ingresos al año |
| Krea 2 | Propia | Gratis por debajo de 1 millón de USD de ingresos; un límite de 50 puestos sin confirmar |

- **Herramienta:** ComfyUI (gratuito). Es una instalación nueva: se pregunta, y por la virtualización de AppData de esta app conviene instalarlo fuera de las carpetas nuevas de AppData (memoria del proyecto).
- **Reglas que propongo si se adopta:**
  - toda imagen generada se marca «imagen generada» en su página de créditos y en `medios-origen.json`;
  - nunca se generan personas que parezcan reales para testimonios, coaches o la psicóloga. Una persona inventada con rostro realista engaña más que una foto de stock con aviso;
  - sirve para platos, productos, texturas, ambientes y fondos.
- **Costo:** sin costo en dinero. El tiempo de cada imagen lo mediría con una primera prueba.

### 4.3 Video

- **Grabación propia de cada demo, para miniaturas animadas del catálogo:** Playwright puede grabar video de la página y ffmpeg lo convierte a WebM de unos segundos. Es sin costo y ya está instalado.
- **Video de portada (Brío ya tiene uno en blanco y negro):**
  - WebM AV1 o VP9 con póster;
  - nunca en reproducción automática con sonido;
  - pausa visible;
  - con ahorro de datos, solo el póster.
- **Videos de presentación** para LinkedIn o el CV: HyperFrames (es el predeterminado de la skill) o Remotion.

### 4.4 Tipografía

**Fuentes gratuitas de tipografías:**
- Google Fonts (OFL);
- Fontshare de Indian Type Foundry (licencia propia gratuita, que también permite uso comercial; leerla antes);
- Velvetyne (OFL).

**Regla aprendida en V4.12.0:**
- medir el respaldo sobre la página real, no copiarlo de otra demo;
- Archivo resultó 14 % más ancha de lo que decía la medida heredada.

## 5. Medición y calidad

| Herramienta | Qué añade | Costo | Recomendación |
| --- | --- | --- | --- |
| `audit:cwv` y `audit:encimados` (propias) | LCP, CLS y textos encimados por ruta y tema | Sin costo | Seguir; correr por tema |
| **Unlighthouse** (MIT) | Lighthouse en **todas** las rutas, descubiertas solas, con un informe único; versión para CI con presupuesto | Sin costo | Probar una vez sobre la vista previa: las demos tienen más de 60 rutas y hoy se miden unas cuantas |
| **Lighthouse CI 0.16** (noviembre de 2026) | Historial de puntajes por pull request; pide Node 22.19 o mayor (aquí hay Node 26) | Sin costo | Opcional; ya hay presupuesto en CI |
| **Vercel Speed Insights** | Core Web Vitals de **visitantes reales**: lo que el laboratorio no ve | Sin costo: desde el 25/8/2026, 10,000 eventos por equipo cada 30 días, en cualquier plan | Recomendado. Hay que actualizar `/privacidad`, porque hoy el sitio no tiene analítica a propósito. Decide Ian |
| **Vercel Web Analytics** | Visitas sin cookies | Sin costo en Hobby: 50,000 eventos al mes. Al pasarse, se pausa (la documentación se contradice sobre si son 7 o 30 días) | Útil para saber qué demo se visita más; misma decisión de privacidad |
| TalkBack (manual) | Lo que axe no ve | Sin costo | Pendiente en todas las demos: hacerlo una vez por demo en el teléfono de Ian |

**Lección de hoy:** el panel del navegador de esta app estaba oculto, así que la página corría en segundo plano y las animaciones se retrasaban (los botones de Patio 12 parecían tardar más de 7 s). Toda medición de movimiento o carga se hace con las suites de Playwright, nunca con capturas del panel.

## 6. Funciones de plataforma sin bibliotecas

Todas son sin costo y sin dependencias:

| Función | Para qué | Demos |
| --- | --- | --- |
| Archivo `.ics` generado en el navegador | Añadir la cita al calendario | Psicólogo, Taller, Brío, Cotejo, Celosía (visita) |
| Web Share API | Compartir el pedido, la cita o el departamento | Todas |
| `navigator.vibrate` | Vibración corta al confirmar, solo en Android | Brío (pase) |
| `window.print()` con hoja de estilos de impresión | Imprimir sin biblioteca de PDF | Cotizador (cotización), Cotejo (previo), Taller (presupuesto) |
| Wake Lock API | Que la pantalla no se apague | Brío (pase en el torniquete), Ladera (guía de preparación con temporizador) |
| Popover API y `<dialog>` | Menús y diálogos accesibles nativos | Todas |
| `content-visibility: auto` | Páginas largas más rápidas | Revista, Carta de Patio 12 |

### PWA con `vite-plugin-pwa` (MIT, nuevo, se pregunta)

- **Qué da:** instalar la demo como app, y que el pase de Brío o la cita de Taller abran sin conexión.
- **Riesgo:**
  - un *service worker* mal hecho deja versiones viejas en caché;
  - en un portafolio con muchas demos, solo valdría para una (Brío).
- **Costo:** sin costo.

## 7. Lo que no conviene

- **Carteras digitales** (Apple Wallet o Google Wallet) para el pase de Brío: Apple pide una cuenta de desarrollador de pago. Un QR en pantalla hace lo mismo para una demo.
- **IA dentro de las demos** (chat que responde): costo por uso, y un chat que inventa respuestas en una demo de psicóloga o de despacho contable es un riesgo. Si algún día se quiere, primero como respuestas guiadas sin modelo.
- **Bibliotecas de componentes de pago** (21st.dev de pago y similares): ya descartadas.
- **Plantillas o kits de Awwwards:** el valor del portafolio es que cada demo tiene identidad propia.

## 8. Instalaciones que requerirían el «sí» de Ian

| Pedido | Dónde | Costo en dinero | Prioridad sugerida |
| --- | --- | --- | --- |
| Subir React a 19.3 (componente `<ViewTransition>` estable) | Repositorio | Sin costo | Media; antes de Taller (transición Rosales/Vértice) |
| `motion` en lugar de `framer-motion`, con `LazyMotion` | Repositorio | Sin costo | Baja; se hace junto con una medición de presupuesto |
| GSAP 3.15 | Repositorio, solo en las rutas que lo usen | Sin costo | Solo para la mejora de Celosía o un relato de la Revista |
| Unlighthouse (sin instalar en el repositorio, con `npx`) | Local | Sin costo | Alta y barata: una corrida sobre la vista previa |
| Vercel Speed Insights | Repositorio y `/privacidad` | Sin costo | Media; decisión de privacidad de Ian |
| ComfyUI y un modelo Apache 2.0 | PC | Sin costo | Media; antes de rehacer las fotos de Patio 12 o Celosía |
| `vite-plugin-pwa` | Repositorio | Sin costo | Baja; solo si Brío se rehace con el pase |

## Fuentes

- **GSAP:**
  - [Webflow hace GSAP 100 % gratis](https://webflow.com/blog/gsap-becomes-free)
  - [Precios de GSAP](https://gsap.com/pricing/)
  - [Licencia estándar de GSAP](https://gsap.com/community/standard-license/)
- **Motion:**
  - [Motion: reducir el paquete](https://motion.dev/docs/react-reduce-bundle-size)
  - [LazyMotion](https://motion.dev/docs/react-lazy-motion)
  - [Guía de actualización de Motion](https://motion.dev/docs/react-upgrade-guide)
- **Animaciones ligadas al desplazamiento:**
  - [InfoQ: Firefox 159 y las animaciones con desplazamiento](https://infoq.com/news/2026/12/firefox-159-scroll-animations)
  - [WebKit: guía de animaciones ligadas al desplazamiento](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
  - [caniuse: animation-timeline scroll()](https://caniuse.com/mdn-css_properties_animation-timeline_scroll)
- **View Transitions:**
  - [web.dev: View Transitions en el mismo documento, Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
  - [Chrome: novedades de View Transitions 2025](https://developer.chrome.com/blog/view-transitions-in-2025)
  - [React Router: View Transitions](https://app.unpkg.com/react-router@8.5.3/files/docs/how-to/view-transitions.md)
  - [React 19.3](https://react.dev/blog/2026/09/09/react-19-3)
- **3D:**
  - [React Three Fiber: guía de migración a v9](https://r3f.docs.pmnd.rs/tutorials/v9-migration-guide)
  - [Fiber 10 alpha 6](https://newreleases.io/project/npm/@react-three/fiber/release/10.0.0-alpha.6)
  - [Spark (GitHub)](https://github.com/sparkjsdev/spark)
  - [Spark 2.0](https://worldlabs.ai/blog/spark-2.0)
  - [three.js: splats nativos en WebGPU](https://discourse.threejs.org/t/native-gaussian-splatting-in-three-js-for-webgpu-renderer/93509)
- **Medición:**
  - [Vercel Speed Insights: límites y precios](https://vercel.com/docs/speed-insights/limits-and-pricing)
  - [Speed Insights ahora tiene plan gratuito](https://vercel.com/changelog/speed-insights-free-tier)
  - [Plan Hobby de Vercel](https://vercel.com/docs/plans/hobby)
  - [Unlighthouse](https://unlighthouse.dev/)
  - [LHCI frente a Unlighthouse](https://unlighthouse.dev/learn-lighthouse/lhci-vs-unlighthouse)
- **Animación con editores visuales:**
  - [Precios de Rive](https://rive.app/pricing)
  - [Precios de Spline](https://www.spline.design/pricing)
  - [Precios de Unicorn Studio](https://www.unicorn.studio/docs/pricing/)
  - [Paper Shaders (npm)](https://www.npmjs.com/package/@paper-design/shaders-react)
- **Generación de imágenes:**
  - [Matriz de licencias de modelos de imagen (agosto de 2026)](https://invideo.io/blog/open-source-image-models-licenses/)
  - [Licencias de modelos locales para uso comercial](https://localaimaster.com/blog/local-image-model-licenses-commercial-use)
  - [Modelos locales en 2026 según la VRAM](https://botmonster.com/ai/best-local-image-generation-models-2026/)
