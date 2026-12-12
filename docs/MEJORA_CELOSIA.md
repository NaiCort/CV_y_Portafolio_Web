# Mejora visual de Celosía: notas para retomarla

7 de diciembre de 2026 (V4.12.8). **Pedido de Ian:** dejar en el repositorio lo investigado sobre Celosía (Blender y todo lo demás), para retomarlo cuando le toque en el orden de mejoras (DEC-043). Celosía es la penúltima: va después de Revista y antes del CV.

**Nada de esto está construido.** Son notas: qué hacer, con qué herramientas y en qué orden. Antes de empezar, leer también `FICHA_INMOBILIARIA.md`, `ESTADO_V4.12.0.md` y la cabecera de `scripts/inmobiliaria/torre-blender.py`.

## 1. Punto de partida

- **Lo que ya hay (V4.12.0):**
  - torre de 24 vistas en Blender, una cada 15°, con la silueta de cada piso proyectada desde la cámara (`siluetas.json`); gira al arrastrar y **nunca gira sola**;
  - 12 pisos y 44 departamentos, con planos SVG generados desde los datos;
  - recorrido 360° con Photo Sphere Viewer y tres panoramas CC0 de Poly Haven («interior de referencia»);
  - plan de pagos, apartado simulado y visita;
  - LCP de 1.79 a 2.06 s y CLS de 0.001 o menos.
- **Lo que falla:**
  - a 1440 px el disco de la maqueta queda cortado abajo;
  - en el teléfono se ve ordenada, pero como un documento;
  - los interiores no corresponden al edificio;
  - el encabezado es `static` y desaparece al bajar.
- **Diagnóstico frente a Paraíso del Urubó** (el video de referencia de Ian):
  - el 70 % de la diferencia está en las **imágenes**: render fotorrealista con entorno, giro suave de muchos cuadros, entrada en video, plano del piso amueblado en 3D e interiores del mismo edificio;
  - el resto es **puesta en escena**: pantalla completa, paneles sobre la imagen e inercia.
- **¿Empezar de cero?** Solo la parte visual. La lógica (datos, siluetas, inventario, pagos, apartado y recorrido) es buena y se queda.

## 2. Qué hacer, por capas

### 2.1 Imágenes nuevas en Blender (lo que más cambia)

| Pieza | Qué | Cómo |
| --- | --- | --- |
| **Torre** | Vidrio con reflejos y dispersión, barandales, lamas con volumen real, cielo HDRI, vegetación y luz de atardecer | Ampliar `torre-blender.py`, que sigue siendo reproducible |
| **Giro** | 72 cuadros (cada 5°) como mínimo; 120 (cada 3°) como ideal | El script ya proyecta las siluetas para cualquier número de vistas |
| **Noche** | Segunda serie con ventanas encendidas | Misma cámara, otra luz |
| **Interiores** | 2 o 3 departamentos modelados con los polígonos de los tipos, con muebles CC0, de día y de noche | Panorama equirectangular. **Cycles** si hay vidrio o espejos; EEVEE solo sin ellos (ver 3.1) |
| **Planos** | Render ortográfico del piso desde arriba, amueblado y con cada departamento coloreado por estado | Cámara ortográfica; las siluetas SVG siguen encima para tocar |
| **Entrada** | Video de 8 a 10 s volando hacia la torre | Cámara animada con temblor real (Camera Shakify) y ffmpeg a WebM o MP4; solo sin ahorro de datos |
| **Estudio de sol** | 13 cuadros, de 7:00 a 19:00, de la fachada poniente con la luz y la sombra de la celosía | Sol real de Xalapa por fecha y hora (Helio o Sun Position) |
| **Entorno** | La manzana real alrededor de la torre: edificios, calles, relieve y vegetación | Gorani (OpenStreetMap) o, más barato, MapLibre, que ya está instalado |
| **Amenidades** | Roof garden, gimnasio y estacionamiento | Renders o panoramas |

**Primero, una prueba de render:** un cuadro de la torre nueva y un panorama interior, midiendo tiempo y memoria en la RTX 4060 de 8 GB. No prometer tiempos antes. Si 120 cuadros a 1600 px tardan demasiado: EEVEE para el giro y Cycles solo para los cuadros clave.

**Límite honesto:** sin el modelo de un arquitecto, el resultado se acerca a Urubó, pero no será el de un estudio de visualización.

### 2.2 Puesta en escena

- **Encabezado fijo** con Torre, Tipos y Avance, con `top: 44px` bajo la barra de demo. Ya tiene fondo propio. **Nunca** vidrio esmerilado sobre la torre: lo prohíbe la ficha. En el teléfono, se oculta al bajar y vuelve al subir (la misma solución que las demás demos).
- **Torre a pantalla completa** (hoy ocupa un tercio del ancho a 1440 px), con paneles encima:
  - riel de pisos a un lado: al pasar el cursor por un piso se ilumina su silueta;
  - ficha del piso al otro lado;
  - cifras grandes (disponibles, desde, entrega).

  Esto también arregla el disco cortado.
- **De la torre al plano del piso:** la silueta del piso elegido se expande hasta el plano, con `<ViewTransition>` de React 19.3 (0 KB nuevos).
- **Giro con inercia** al soltar el arrastre:
  - sin biblioteca, unas 30 líneas con `requestAnimationFrame`;
  - con GSAP (Draggable e Inertia, sin costo), solo si además se usa para la entrada.

  La torre **sigue sin girar sola**.
- **Entrada cinematográfica (experimento, decide Ian):** una secuencia corta de cuadros que acerca la cámara desde el aire hasta la fachada, ligada al desplazamiento.
  - Debe avanzar con la página y nunca bloquearla.
  - Se carga después del primer cuadro de la torre.
- **Día y noche:** fundido de 600 ms entre series de renders.
- **Tiempos de movimiento de la ficha:** de 400 a 900 ms en escenas y de 200 a 300 ms en la interfaz, con `cubic-bezier(0.4, 0, 0.2, 1)`. Con movimiento reducido, todo quieto.

### 2.3 Carga (la meta sigue siendo 2.5 s)

- **Peso del giro:** 120 cuadros WebP de unos 40 a 80 KB suman de 5 a 10 MB. Por eso se cargan por etapas:
  1. el primer cuadro con prioridad, como hoy;
  2. luego uno de cada 8, para tener pronto un giro «a saltos»;
  3. después los intermedios, en segundo plano;
  4. con ahorro de datos, solo los 24 actuales.
- **Experimento:** un video con todos los cuadros clave (*all-intra*) recorrido con `currentTime`. Pesa menos que 120 WebP, pero la búsqueda de cuadros no es exacta en todos los teléfonos.
- Los panoramas, el video de entrada y la serie de noche se piden solo al usarlos.
- **Prueba nueva:** «KB antes del primer giro», además de `audit:presupuesto`.

### 2.4 Funciones que faltan

| Función | Notas | Tamaño |
| --- | --- | --- |
| Día y noche | Interruptor en la torre y en los interiores | Pequeño, con los renders hechos |
| Comparar | Dos departamentos lado a lado; si se puede, dos recorridos 360° sincronizados (Photo Sphere Viewer emite eventos de posición) | Medio |
| Entorno | Mapa con el motor compartido y tiempos aproximados a pie o en auto a lugares reales (escuelas, Plaza Ánimas, hospitales), dichos como aproximados | Pequeño o medio |
| Amenidades | Renders o panoramas | Medio |
| Avance de obra | Línea de tiempo con renders de la estructura por etapas | Pequeño o medio |
| `.ics` de la visita | `src/lib/ics.js` ya existe | Mínimo |
| **Visualizador de acabados** (como Sundets Klinker) | Un baño o cocina en GLB con **luz horneada**: la persona elige piso y muro y cambia la textura por superficie. Se carga solo al abrirlo. three 0.185 ya está instalado y basta, sin React Three Fiber | Medio o grande |

**Prohibido por la ficha:** consejos de inversión («plusvalía garantizada», rendimientos). Las cifras de pago son de ejemplo.

### 2.5 Ideas de los sitios de referencia

- **Entrada por marcos anidados** (Interiorglobe): fotos dentro de puertas que se acercan.
- **Puntos de interés como estrellas** (Maserati): *sprites* con estado activo e inactivo, para el mapa del entorno.
- **Material iridiscente** (Mosaic): solo para un detalle, nunca para el edificio.
- **Comprobar la GPU antes de encender WebGL** (Profitize, en un *worker*): si el navegador dibuja por software, se muestra una imagen fija. Hoy ninguna demo lo hace; aplica al visualizador de acabados y a cualquier 3D en vivo.

### 2.6 Experimentos que no se comprometen

- **3D en tiempo real** de toda la torre: pide mucho JavaScript y un Android de gama baja sufre; el render previo se ve mejor.
- **Gaussian splats** (Spark 2.x, MIT; Blender 5.3 los importa como PLY o SPZ): solo cuando haya un departamento muestra real que capturar, con permiso.
- **Video generado por IA del recorrido:** descartado; no corresponde a un edificio real.

## 3. Herramientas de Blender

Investigación completa del 7/12/2026 sobre Blender 5.3 en esta PC. **Nada está instalado todavía:** Ian instala las extensiones desde Blender (Editar → Preferencias → Obtener extensiones), porque instaladas desde la terminal de Claude dentro de `AppData` podrían quedar en una copia virtual que su Blender no ve (MSIX).

### 3.1 Lo que Blender 5.3 ya trae (sin instalar nada)

| Función | Para Celosía | Comprobado |
| --- | --- | --- |
| Cámara panorámica en **EEVEE** (equirectangular, cubo, ojo de pez) | Panoramas rápidos de amenidades | **Sí:** 1024 × 512 en unos 8 s. Pero EEVEE panorámico **no traza rayos**, y el vidrio sale negro. Con vidrio, usar Cycles panorámico |
| **Dispersión** en el Principled BSDF | Vidrio de fachada y barandales con arcoíris en los bordes | **Sí.** Las entradas son `Transmission Dispersion Scale` y `Transmission Dispersion Abbe Number`; un script con `Dispersion` falla sin avisar |
| **Khronos PBR Neutral** (transformación de vista) | Colores fieles a la paleta Cal, Basalto, Toba y Ocre | **Sí existe** (se asignó por script); no se comparó el resultado con AgX |
| Pila de efectos del compositor (`scene.compositor_effects.new(name, effect)`) | Bloom, viñeta y grano sin armar nodos | API sí; el resultado no se probó |
| Eliminación de ruido en el compositor y OIDN en la GPU | Menos muestras por cuadro en los 120 del giro | API sí |
| Horneado mejorado (triángulos delgados y márgenes) | Luz horneada para el visualizador de acabados | Por las notas de 5.3 |
| Cielo con disco solar | Atardecer sin HDRI | Por las notas. **Cambio incompatible:** el cielo de `torre-blender.py` puede verse distinto que en V4.12.0 |
| Nodos de Geometry Nodes para volúmenes y listas | Lamas y celosía paramétricas | Por las notas. La API del modificador de Geometry Nodes cambió en 5.2: revisar el script |
| `blender -c extension install -s -e <id>` | Instalar extensiones por línea de comandos | La orden existe. Pide «Permitir acceso en línea» |

### 3.2 Recursos sin costo (CC0)

| Recurso | Qué trae |
| --- | --- |
| **Poly Haven Lite** (`poly_haven`, biblioteca oficial, Blender 5.3) | HDRI, texturas y modelos |
| **ambientCG** (biblioteca oficial, Blender 5.3) | Materiales PBR: concreto, madera, piedra, metal |
| **rileyb3d** (biblioteca oficial, Blender 5.3) | 136 modelos de interiores, exteriores y objetos cotidianos |
| APIs de Poly Haven y ambientCG | Bajar por script el HDRI o la textura exacta, sin abrir la interfaz |
| Quaternius y Kenney | Vegetación de baja poligonización |

El complemento completo de Poly Haven es de pago (unos US$5 en Patreon). **No hace falta:** la versión Lite y la API cubren lo mismo.

### 3.3 Extensiones para Celosía

Todas sin costo, del sitio oficial, GPL-3.0 salvo que se indique, y compatibles con Blender 5.3 en Windows según su índice. **Solo se leyeron sus fichas;** probarlas antes de depender de ellas.

| Extensión | Versión · Blender mínimo · tamaño | Para qué |
| --- | --- | --- |
| **Gorani** | 0.4.0 · 4.2 · 532 KB (GPL y BSD-2) | Entorno real: eliges el terreno en un mapa y trae edificios, calles, relieve (Mapterhorn), agua y parques de OpenStreetMap. Los edificios traen los atributos `height` y `floors`. También da planos de figura-fondo, alturas y pendientes en SVG. Pide «Permitir acceso en línea» y guarda en `C:\Users\inqui\Gorani` |
| **Helio** | 1.1.1 · 5.0 · 421 KB | Sol real por coordenadas, fecha y hora (algoritmo de la NOAA). Ajusta cielo, temperatura de color e intensidad, y hornea un día en fotogramas clave. Sin internet. Para el estudio de sol |
| **Sun Position** | 4.4.0 · 4.2 · 26 KB | Respaldo de Helio (el clásico, antes de fábrica) |
| **Ichno** | 1.2.0 · 4.3 · 226 KB | Plantas, cortes y alzados en PDF o SVG desde el modelo |
| **Bagapie** | 11.0.12 · 5.0 · 10.5 MB | Vegetación, hiedra, barandales y arreglos para la azotea y la calle |
| **Camera Shakify** | 0.5.1 · 4.4 · 76 KB | Temblor de cámara real para el vuelo de entrada |
| **Batch Camera Render** | — | Renderizar todas las cámaras de una vez (24 a 120 vistas, 13 horas) |
| **The Better Baker** | 5.1.1 · 5.1 · 22 KB | Hornear la luz para el visualizador de acabados |
| **GLB External Textures** | 1.3.0 · 4.2 · 17 KB | GLB con las texturas aparte, para comprimirlas |
| **MeasureIt** | 1.8.4 · 5.0 · 28 KB | Cotas visibles en los planos |
| LoopTools, Bool Tool y Node Arrange | Pequeñas | Ventanas y huecos en la fachada; ordenar los nodos que generan los scripts |

**Descartadas:**

- **Sapling Tree Gen:** reseñas de que está rota en 5.0.1, 5.1 y 5.2.1. Usar árboles CC0.
- **Blosm y BlenderGIS:** sin confirmar en Blender 5; Gorani hace lo mismo.
- **Bonsai (BIM):** 141 MB, demasiado para una demo.
- **Home Builder 5:** solo si se piden interiores con muebles de cocina.

**Obligación de licencia:** los datos de OpenStreetMap son ODbL. Créditos debe decir «© colaboradores de OpenStreetMap».

### 3.4 Servidor MCP oficial de Blender (propuesto, sin instalar)

- **Qué es:** Blender Lab (`projects.blender.org/lab/blender_mcp`), GPL-3.0, v1.0.3, para Blender 5.1 o posterior.
- **Qué permitiría:**
  - ejecutar bpy en el Blender abierto;
  - tomar capturas del visor y miniaturas rápidas;
  - leer la escena y encontrar archivos que faltan;
  - consultar la documentación de la API 5.2 y el manual sin internet.
- **Instalación:**
  1. Clonar fuera de `AppData`.
  2. Crear un entorno virtual y ejecutar `pip install -e mcp`.
  3. Ejecutar `claude mcp add blender -- <entorno>\Scripts\blender-mcp`.
  4. Ian instala el complemento en Blender.
- **Costo:** sin costo. **Requiere la aprobación de Ian.**

### 3.5 IA 3D (solo para piezas de relleno)

| Herramienta | Veredicto |
| --- | --- |
| **StableGen** (GPL-3.0) | Texturiza modelos con el ComfyUI de la PC. Probar si falta una textura que no exista en CC0 |
| **Hunyuan3D-2mini** | Unos 5 GB de VRAM para la forma. Licencia de Tencent con exclusiones regionales: leerla antes de publicar algo hecho con él |
| TRELLIS 2 | Oficialmente pide 24 GB; las guías de terceros que dicen que corre en 8 GB no se verificaron. No por ahora |
| Infinigen | Su tabla dice que en Windows no genera escenas completas. Descartado |

Lo generado con IA se marca «imagen generada» en Créditos (DEC-041).

### 3.6 Del modelo a la web

- **Luz horneada en three.js** (visualizador de acabados):
  1. segundo mapa UV;
  2. hornear en Cycles;
  3. exportar GLB sin esas luces y el mapa de luz aparte;
  4. en el código: `lightMap.channel = 1`, `lightMap.flipY = false` y `material.lightMapIntensity = Math.PI`;
  5. **quitar de la escena web las luces ya horneadas**, o la luz se duplica.
- **Compresión:**
  - `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 512`;
  - KTX2 con `gltfpack -tc`;
  - three 0.185 ya trae `KTX2Loader` y el decodificador meshopt;
  - las dos herramientas son sin costo (MIT) y corren con `npx`. Preguntar a Ian antes de usarlas (dependencias nuevas).
- **Secuencias de cuadros** (giro, sol, entrada): ffmpeg a WebP o AVIF.
- **Panoramas** para el visor 360°: cámara panorámica, Cycles si hay vidrio.

## 4. Orden sugerido al retomarla

| # | Trabajo | Tamaño |
| --- | --- | --- |
| 1 | Ian aprueba e instala las extensiones (3.3) y decide sobre el MCP (3.4) | Pequeño |
| 2 | Prueba de render: un cuadro de la torre nueva y un panorama interior, midiendo tiempo y memoria | Pequeño |
| 3 | Encabezado fijo (2.2) | Pequeño |
| 4 | Torre nueva: 72 a 120 cuadros, día y noche, con siluetas | Grande |
| 5 | Entorno real con Gorani o MapLibre, y estudio de sol | Medio |
| 6 | Interiores propios, planos renderizados y amenidades | Grande |
| 7 | Puesta en escena: pantalla completa, riel, ficha lateral, inercia y transición al plano | Medio o grande |
| 8 | Carga escalonada del giro y la prueba de KB | Medio |
| 9 | Entrada, comparar, avance de obra, `.ics` y visualizador de acabados | Medio cada uno |
| 10 | Precio de «Recorrido 360°» en el cotizador con el tiempo real medido (DEC-037) | Pequeño |

**Decisiones que Ian aún debe tomar:**

1. ¿Se prueba la entrada cinematográfica?
2. ¿Se instala GSAP solo para Celosía? Es sin costo, pero es una dependencia nueva.
3. ¿Qué extensiones se instalan, y se instala el MCP?

## 5. De dónde sale esto

La investigación completa del 7/12/2026 está fuera del repositorio, en la carpeta de Ian `_analisis/Investigacion-mejoras-2026-12-07/`:

- `11_Celosia.md`: diagnóstico y capas;
- `13_Encabezado_y_movimiento.md`, §1 y §4.6: el encabezado y el movimiento;
- `14_Sitios_de_referencia.md`, §4.6 y §6: los sitios de referencia y el tutorial de mapas reales con Blender;
- `Handbook: modelado-y-animacion-3d/herramientas-blender.md`: las herramientas de Blender, con fuentes.

Las demás demos tienen su documento en la misma carpeta (`04` a `10` y `02` para el CV). El orden de trabajo está en DEC-043.
