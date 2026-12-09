# Herramientas para Blender: qué añadir para subir la calidad de todo lo que se haga con él

7 de diciembre de 2026, noche. **Pedido de Ian:** antes de empezar las demos (Psicólogo primero), investigar a fondo qué herramientas para Blender convendría añadir para mejorar la calidad de **todos** los resultados, aprovechando también lo encontrado en los documentos 13 y 14.

**No se instaló nada ni se cambió ningún repositorio.** Solo se hicieron pruebas con lo que ya había (Blender 5.3 sin interfaz, en la carpeta temporal).

## Lo más importante

1. **Blender 5.3 ya trae casi todo lo que hace falta.** Ninguna extensión mejora tanto como usar bien lo que ya viene. Por ejemplo:
   - el panorama 360° en EEVEE, que **ya se probó en esta PC**;
   - la pila de efectos del compositor;
   - la transformación de color *Khronos PBR Neutral* para productos;
   - el eliminador de ruido OIDN en la GPU.
2. **La mayor ganancia en calidad son los recursos, no los programas.** Las bibliotecas **Poly Haven Lite** y **ambientCG** son CC0, sin costo, oficiales del sitio de extensiones, y sirven para Blender 5.3. Dan cielos HDRI, texturas y modelos reales. Hoy no hay ninguna instalada.
3. **Para Celosía hay tres extensiones que resuelven justo lo pendiente:**
   - **Gorani:** trae el entorno de la manzana de Xalapa desde OpenStreetMap, con relieve;
   - **Helio** o **Sun Position:** ponen el sol real de Xalapa por fecha y hora, para el estudio de sol;
   - **Ichno:** dibuja plantas y alzados técnicos en SVG o PDF desde el modelo.
4. **El servidor MCP oficial de Blender** (Blender Lab, GPL-3.0) me dejaría ver la escena, leer la documentación de la API 5.2 y tomar capturas del visor. Hoy trabajo a ciegas con scripts y reviso los PNG. Es lo que más mejora **mi** trabajo, pero requiere instalar un entorno de Python y un complemento, así que **va a tu aprobación**.
5. **Del modelo a la web:**
   - luz horneada en un segundo mapa UV;
   - compresión con `gltf-transform` (meshopt + WebP o KTX2);
   - animación por texturas de vértices (VAT);
   - Grease Pencil a Lottie para animaciones 2D vectoriales: es la alternativa sin costo a Rive, que en su plan gratuito pone su pantalla de presentación.
6. **IA 3D en 8 GB de VRAM:**
   - **Hunyuan3D-2mini** (unos 5 GB para la forma) y **StableGen** (texturiza con el ComfyUI que ya tienes) son viables;
   - **TRELLIS 2** oficialmente pide 24 GB;
   - **Infinigen** no genera escenas completas en Windows.
7. **Por demo, siendo honestos:** Blender aporta poco o nada a Psicólogo, Patio 12, Brío, Cotejo y el CV.
   - En esas demos sirve, como mucho, para las imágenes para compartir (1200 × 630).
   - Donde sí cambia el resultado: **Celosía** (mucho), **Ladera** (la bolsa), **Taller** (el auto de «Consulta tu auto») y **Revista** (grabado y Lottie para Umbral).
8. **Costo de todo lo recomendado: sin costo.**
   - Lo único de pago que apareció es el complemento completo de Poly Haven, unos US$5. La versión Lite gratuita basta.
   - Los precios exactos de Superhive no se verificaron hoy.

## Cómo se hizo

1. **Lo instalado:** carpetas de Blender 5.3 y 4.5, complementos de fábrica, bibliotecas de recursos incluidas, versión de controlador de la GPU.
2. **El índice oficial de extensiones** (`extensions.blender.org/api/v1/extensions/?blender_version=5.3.0&platform=windows-x64`): **1509 elementos compatibles con 5.3 en Windows**, de ellos 1254 complementos, 247 temas y 8 bibliotecas de recursos.
   - Se filtraron por palabras clave (649 coincidencias) y se leyeron a mano las fichas de las que tenían que ver con nuestras demos.
   - Licencia, versión, Blender mínimo, tamaño y permisos salen del índice.
3. **Páginas completas** de Gorani, Helio y Lottie Export, del servidor MCP oficial y de las notas de Blender 5.3.
4. **IA 3D:** repositorios y guías de Hunyuan3D, TRELLIS 2, StableGen e Infinigen.
5. **Pruebas en la PC** con Blender 5.3 sin interfaz (`-b --factory-startup`): render panorámico en EEVEE, lectura de la API del compositor y de los materiales, y la orden `blender -c extension`.

**Límite principal:** de casi todas las extensiones solo se leyó su ficha. **No se instaló ni se probó ninguna**, porque instalar requiere tu permiso. Las fichas las escriben sus autores; donde hay reseñas, se citan.

## 1. Lo que ya hay en la PC (comprobado hoy)

| Pieza | Estado |
| --- | --- |
| Blender 5.3.0 | `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`, compilado el 10 de noviembre de 2026. También está 4.5 LTS |
| GPU | RTX 4060 Laptop, 8 GB, controlador 621.24 (sirve para DLSS 4.5 en el visor, que pide ≥ 620) |
| Complementos de fábrica | Cycles, Hydra Storm, FBX, glTF 2.0, SVG, BVH, UV Layout, **Node Wrangler**, Pose Library, **Rigify**, VR, traducción de interfaz |
| Recursos incluidos | Nodos esenciales de composición, de geometría (con dinámicas), de pelo procedural y de sombreado |
| **Extensiones del usuario** | **Ninguna** (la carpeta `…\Roaming\Blender Foundation\Blender\5.3\extensions` está vacía) |
| Skill `blender-headless` | Ya verificada: scripts bpy sin interfaz, MP4 y PNG. En 5.x hay que poner `media_type = "VIDEO"` antes de FFMPEG |
| ComfyUI | Instalado con FLUX.2 klein 4B (documento 12). Sirve para StableGen (§6) |

## 2. Lo de Blender 5.3 que ya se puede usar sin instalar nada

| Función | Para qué sirve aquí | Comprobado |
| --- | --- | --- |
| **Cámara panorámica en EEVEE** (equirectangular, cubo, ojo de pez, bola espejo) | Panoramas 360° de amenidades o departamentos para el visor Photo Sphere Viewer, que **ya está en el repositorio** | **Sí.** 1024 × 512 en unos 8 s, arranque incluido. **Pero** en modo panorámico EEVEE **no traza rayos**, y el cubo de vidrio salió negro. Para vistas 360° con vidrio o espejos, usar Cycles panorámico |
| **Pila de efectos del compositor** (`scene.compositor_effects`) | Bloom, aberración cromática, grano y viñeta sin armar nodos a mano | **API sí:** la colección existe con `new(name, effect)`, y el efecto es un grupo de nodos. No se probó el resultado visual |
| **Eliminación de ruido en el compositor** (dispositivo, calidad de vista previa y final) | Renders limpios con menos muestras; menos tiempo por cuadro en secuencias | API comprobada |
| **Dispersión en el Principled BSDF** | Vidrio con arcoíris en los bordes (canceles, barandales de Celosía, frascos) | **Sí.** Las entradas se llaman ahora `Transmission Dispersion Scale` y `Transmission Dispersion Abbe Number` (los scripts viejos que usen `Dispersion` fallan sin avisar) |
| **Khronos PBR Neutral** (transformación de vista) | Colores de producto fieles a los de la web. Mejor que AgX para la bolsa de Ladera o un auto, donde el color tiene que coincidir con la marca | **Sí existe en 5.3** (se pudo asignar por script; viene desde 4.2). No se comparó el resultado |
| **DLSS 4.5 Ray Reconstruction** | Visor más limpio mientras se trabaja. **Solo visor**, no render final | Por las notas, no por prueba |
| **Horneado mejorado** (triángulos delgados y márgenes) | Mapas de luz para three.js con menos manchas en las uniones | Por las notas |
| **Nodos de iluminación por material en EEVEE** | Estilos de dibujo o *toon* e iridiscencia, para Revista | Por las notas |
| **Cielo con disco solar** (cambia cómo se ve el Sky Texture) | Atardecer creíble sin HDRI | Por las notas. **Cambio incompatible:** escenas viejas con Sky Texture pueden verse distintas |
| **Gaussian splats** (PLY y SPZ nativos, nodo Import SPZ) | Traer una captura real (una fachada o un local) como nube de puntos | Por las notas |
| **Nodos de volumen y listas** en Geometry Nodes | Lamas, celosías y barandales paramétricos | Por las notas. La API del modificador de Geometry Nodes **cambió en 5.2**: revisar scripts viejos |

**Instalar extensiones desde la línea de comandos sí se puede:**

```
blender -c extension install -s -e <id>
```

- `-s` sincroniza el repositorio remoto antes de instalar; `-e` activa la extensión al instalarla.
- Con `--factory-startup` solo aparecen los repositorios `user_default` y `system`. El repositorio en línea requiere «Permitir acceso en línea» en Preferencias.
- **Ojo (memoria de MSIX):** si yo instalo desde la terminal de Claude dentro de `AppData`, la extensión podría quedar en una copia virtual que tu Blender no ve. **Es más seguro que tú las instales desde Blender** (Editar → Preferencias → Obtener extensiones), con la lista de §9.

## 3. El servidor MCP oficial de Blender

- **Qué es:** proyecto de Blender Lab (`projects.blender.org/lab/blender_mcp`), GPL-3.0, versión 1.0.3 del 11 de septiembre de 2026, para Blender 5.1 o posterior.
- **Cómo funciona:** son dos piezas, un complemento dentro de Blender y un servidor `blender-mcp` en Python, que se hablan por un socket TCP.

**Qué me daría que hoy no tengo:**

| Herramienta | Para qué |
| --- | --- |
| `execute_blender_code` y su versión `_for_cli` (Blender en segundo plano) | Ejecutar bpy en el Blender que tienes abierto, o en uno sin interfaz |
| `get_screenshot_of_window_as_image`, `…_of_area_as_image` | **Ver** el visor mientras armo la escena, sin esperar un render |
| `render_thumbnail_to_path`, `render_viewport_to_path` | Miniatura rápida para revisar encuadre y luz |
| `get_objects_summary`, `get_object_detail_summary` | Leer la escena: colecciones, objetos, materiales |
| `get_blendfile_summary_missing_files` (y otras de resumen) | Encontrar texturas perdidas antes de renderizar |
| `get_python_api_docs`, `search_api_docs`, `search_manual_docs` | Documentación de la API 5.2 y del manual, **incluida y sin internet**. Evita errores como el de `Dispersion` |
| `jump_to_…` | Llevar tu visor al objeto del que hablamos |

**Instalación (si la apruebas):**

1. Clonar el repositorio en una carpeta fuera de `AppData` (por ejemplo `C:\Users\inqui\tools\blender_mcp`).
2. Crear un entorno virtual y ejecutar `pip install -e mcp`.
3. Ejecutar `claude mcp add blender -- <entorno>\Scripts\blender-mcp`.
4. **Tú** instalas el complemento en Blender desde disco.

- **Costo:** sin costo.
- **Límite:** en modo sin interfaz rechaza resultados diferidos.
- **Alternativa de terceros:** «mcp-for-blender», con `uvx`. Prefiero la oficial.

## 4. Recursos sin costo (lo que más sube la calidad)

| Recurso | Qué trae | Licencia | Cómo |
| --- | --- | --- | --- |
| **Poly Haven Lite** (`poly_haven`) | HDRI, texturas y modelos de Poly Haven en el navegador de recursos | **CC0** | Biblioteca de recursos oficial, v1.0.0, **pide Blender 5.3** |
| **ambientCG** (`ambientCG`) | Materiales PBR (concreto, madera, piedra, metal) | **CC0** | Biblioteca de recursos, v1.0.0, Blender 5.3 |
| **rileyb3d** | 136 modelos de interiores, exteriores y objetos cotidianos | **CC0** | Biblioteca de recursos, v1.0.1, Blender 5.3 |
| Otras bibliotecas del índice | Cube Diorama, Charge (película abierta), Bradley Node Presets, Everyday Nodes, Digital Paleontology | Varias | Solo si un caso lo pide |
| APIs de Poly Haven y ambientCG | Descargar por script el HDRI o la textura exacta, sin abrir la interfaz | CC0 | Útil con `blender-headless`: el script baja y aplica |
| Quaternius y Kenney (ya citados en `11` y `12`) | Vegetación y autos de baja poligonización | CC0 | Descarga directa |

- El **complemento completo de Poly Haven** (descargas desde Blender sin límite) es de pago: unos **US$5** en Patreon. El precio en Superhive no se verificó hoy.
- Ese complemento pasará a ser gratuito cuando Poly Haven llegue a 5000 mecenas; hoy tiene 4140.
- **No hace falta:** Lite y la API cubren lo mismo.

## 5. Extensiones, agrupadas por necesidad

Todas son **sin costo**, del sitio oficial y compatibles con Blender 5.3 en Windows según el índice. Licencia GPL-3.0 salvo que se indique.

- **Prioridad A:** recomendada para instalar ya.
- **Prioridad B:** cuando llegue la demo que la usa.
- **Prioridad C:** solo si hace falta.

### 5.1 Sol, cielo, luz y cámara

| Extensión | Versión · mínimo · tamaño | Qué hace | Prioridad |
| --- | --- | --- | --- |
| **Helio** | 1.1.1 · 5.0 · 421 KB | Calcula el sol con el algoritmo de la NOAA a partir de coordenadas GPS, fecha y hora, y ajusta el Sky Texture y la luz solar. Incluye temperatura de color, intensidad por masa de aire, refracción y horneado de un día completo en fotogramas clave. Sin internet ni permisos. Una reseña de 5/5 | **A** (Celosía: estudio de sol de 13 cuadros, `13`) |
| **Sun Position** | 4.4.0 · 4.2 · 26 KB | El clásico, antes de fábrica. Sol por lugar, fecha y hora, con trayectoria | A (alternativa o respaldo de Helio) |
| **Camera Shakify** | 0.5.1 · 4.4 · 76 KB | Temblor de cámara real (grabado de cámaras de mano) | **A** (el vuelo hacia la torre, sin que parezca de computadora) |
| Dynamic Sky | 1.1.0 · 5.0 · 189 KB | Cielos procedurales con nubes | C |
| HDRI Rotator, HDRI Lightbrush, Light It Up, Tri-Lighting, Quick Lighting Environment | Varios | Girar el HDRI con el ratón, pintar luz sobre el HDRI, esquemas de tres luces | C (se hace a mano) |
| Turntable Camera | 0.1.2 · 4.2 · 17 KB | Giro de 360° alrededor de un objeto | B (la bolsa de Ladera) |
| Isometric Scene Setup | 1.0.1 · 4.2 · 5 KB (GPL y MIT) | Cámara isométrica exacta | B (diagramas para Cotejo o Taller, si se piden) |

### 5.2 Mapas, terreno y entorno real

| Extensión | Versión · mínimo · tamaño | Qué hace | Prioridad |
| --- | --- | --- | --- |
| **Gorani** | 0.4.0 · 4.2 · 532 KB (GPL y BSD-2) | Eliges el terreno en un mapa y trae edificios, calles, relieve, agua, parques y vías como colecciones `CTX::…`. Datos de **OpenStreetMap** y, desde la 0.4.0 (27 de noviembre de 2026), relieve más detallado (**Mapterhorn**). Los edificios llevan los atributos `height` y `floors`. Puede generar planos de figura-fondo, alturas y pendientes en SVG o AI, y tablas CSV. El panel está en español y no manda estadísticas | **A** (Celosía, «Entorno»: la manzana alrededor de la torre) |
| SRTM Terrain Importer | 1.0.5 · 6 KB | Relieve SRTM de 30 m | C (Gorani ya trae relieve) |
| PTerrain | 1.0.6 · 13.8 MB | Relieve real con texturas; pide red | C |
| City Pro, Erosion Terrain, TerrainMixer | Varios | Ciudades y relieves inventados | C (Celosía es un lugar real) |
| Bonsai (BIM/IFC) | 0.9.0 · 5.1 · **141 MB** | Arquitectura BIM completa | No: demasiado para una demo |

**Gorani necesita:**

- **Permisos:** red para mosaicos y OpenStreetMap, y archivos en `C:\Users\inqui\Gorani`, fuera de `AppData`, así que no hay problema de MSIX.
- **«Permitir acceso en línea»** en Preferencias.
- El panel se abre en tu navegador, servido desde tu propia PC (`127.0.0.1`).

**Obligación de licencia:** los datos de OpenStreetMap son **ODbL**. En la página de Créditos de Celosía debe decir «© colaboradores de OpenStreetMap».

### 5.3 Arquitectura, interiores y planos

| Extensión | Versión · mínimo · tamaño | Qué hace | Prioridad |
| --- | --- | --- | --- |
| **Ichno** | 1.2.0 · 4.3 · 226 KB | Planos técnicos en un clic (plantas, cortes, alzados) en **PDF o SVG** | **A** (Celosía: plantas de departamento en SVG que coinciden con el modelo, con siluetas exactas como las de `siluetas.json`) |
| STB Section Toolbox | 0.0.2 | Caja de sección, salida SVG y DXF | C (versión 0.0.2: muy temprana) |
| MeasureIt | 1.8.4 · 5.0 · 28 KB | Cotas visibles en el render | B (planos con medidas) |
| **Bagapie** | 11.0.12 · 5.0 · 10.5 MB | Dispersión de vegetación, hiedra, arreglos, muros, barandales, ventanas | **B** (Celosía: jardín de azotea y vegetación de calle con recursos CC0) |
| Home Builder 5 | 5.2.4 · 5.1 · **43 MB** | Muebles de cocina y clósets paramétricos | C (solo si se piden interiores de departamento) |
| Archimesh | 1.2.5 | Muros, puertas, ventanas y escaleras rápidas | C |
| Procedural Tiles, Tessera Mosaic | Varios | Azulejos y mosaicos procedurales | C |
| CAD Sketcher, PDT | Varios | Dibujo con restricciones y precisión | C |

### 5.4 Modelado y nodos (calidad del trabajo, no de la imagen)

| Extensión | Versión · mínimo · tamaño | Prioridad |
| --- | --- | --- |
| **LoopTools** | 4.7.7 · 4.2 · 30 KB (GPL-2.0) | A (antes de fábrica; casi todos los tutoriales la suponen) |
| **Bool Tool** | 2.1.0 · 4.5 · 169 KB | A (ventanas y huecos en fachadas) |
| **Node Arrange** | 1.12.1 · 4.2 · 1.7 MB | A (ordena los árboles de nodos que generan mis scripts; tú los lees mejor) |
| Extra Mesh Objects, Edit Mesh Tools, F2, Curve Tools, Align Tools, Snap Utilities Line, Tissue, Copy Attributes | Varios | C |
| Amaranth | Blender mínimo 5.3 | C |

### 5.5 Horneado y salida a la web

| Extensión | Versión · mínimo · tamaño | Qué hace | Prioridad |
| --- | --- | --- | --- |
| **The Better Baker** | 5.1.1 · 5.1 · 22 KB | Hornea texturas y luz a disco | **B** (la torre en three.js con luz horneada, §7.1) |
| Bake to Single Material, NK Combine Bake, PAWS Bakery, Mat Baker, Bake Preflight, Attribute Baker | Varios | Atlas, revisión previa al horneado | C (alternativas) |
| **GLB External Textures** | 1.3.0 · 4.2 · 17 KB | Exporta GLB con las texturas aparte (para comprimirlas por separado) | B |
| **VAT** | 1.0.12 · 4.2 · 13 KB | Animación por textura de vértices: una animación compleja que en three.js cuesta casi nada | C (solo si un efecto lo pide) |
| BR3F | 0.2.0 · 4.2 · 23 KB | GLB más un componente JSX de React Three Fiber | No: el repositorio no usa R3F, usa three.js directo |
| LODify Optimizer | 3.0.0 · 4.2 · 13.8 MB | Niveles de detalle y reducción de texturas | C (`gltf-transform` lo cubre) |
| Polygraph, LOD Gen, expLODe, Model Decompressor | Varios | Presupuestos de polígonos, LOD, abrir GLB con meshopt | C |
| Sequenced Bake, Sprite Sheet Maker | Varios | Hojas de sprites | C |
| AR Preview | — | USDZ para realidad aumentada en iPhone | C (idea para Celosía, no pedida) |

### 5.6 Movimiento, 2D e ilustración

| Extensión | Versión · mínimo · tamaño | Qué hace | Prioridad |
| --- | --- | --- | --- |
| **Lottie Export** (`io_lottie_export`) | 0.1.3 · 5.1 · 31 KB | Grease Pencil a Lottie JSON, dotLottie o TGS. Cada trazo pasa a trazado vectorial, con color, opacidad, grosor, transformaciones animadas y máscaras | **B** (Revista y animaciones pequeñas de interfaz) |
| **Crosshatch** | 0.1.1 · 5.1 · 37 KB | Sombreado en grabado (líneas cruzadas) desde los pases de render | **B** (Revista, Umbral: el «grabado» que se vio en Profitize, `14`) |
| **JB3D Labeler** | 2.4.0 · 4.3 · 99 KB | Etiquetas y calcomanías sobre productos curvos | **B** (la bolsa de Ladera) |
| Commotion | 2.5.0 · 4.4 · 27 KB | Desfases y efectos en grupo para gráficos en movimiento | C |
| Enhanced SVG, Toothpaste | Varios | Importar SVG mejor, o pasarlo a Grease Pencil | C (Toothpaste junto con Lottie Export) |
| Ucupaint | — | Pintura por capas sobre modelos | C |
| Frame by Plane | — | Animación cuadro a cuadro sobre planos | C |
| Photo360 Lab | 0.37.0 · 4.2 · 19 KB | Revisar y ajustar imágenes 360° con LUT | C |

**Límites de Lottie Export, según su autor:**

- no exporta degradados, grosor variable de línea, imágenes ni modificadores de Grease Pencil (Line Art hay que hornearlo antes);
- la perspectiva se aproxima, porque Lottie es 2D;
- la versión del sitio oficial solo exporta. El flujo completo (importar SVG y la herramienta de capas) está en el GitLab del autor.

### 5.7 Producción de renders

| Extensión | Qué hace | Prioridad |
| --- | --- | --- |
| Batch Camera Render | Renderiza todas las cámaras de una vez | **B** (las 24 vistas de la torre y los 13 cuadros del sol) |
| RenderCue, QueueKit, Chunk Render | Colas y renders por partes | C (mis scripts ya lo hacen sin interfaz) |
| Image Sequence to MP4 | Secuencia a video | No: ffmpeg ya está instalado |
| AOV Splitter | Separa pases a archivos | C |
| **Splats** | 1.0.1 · 4.2 · 15 KB. Prepara vistas múltiples para entrenar Gaussian splats | C |

### 5.8 Descartadas

| Extensión | Motivo |
| --- | --- |
| **Sapling Tree Gen** (1.2.1, pide 5.2) | Las reseñas la reportan rota en 5.0.1 y 5.1, y su animación rota en 5.2.1. Usar árboles CC0 (Quaternius, Poly Haven) |
| Blosm y BlenderGIS (`14`, §6) | No se confirmó que funcionen en Blender 5. Gorani hace lo mismo, está en el sitio oficial y se actualizó el 27 de noviembre de 2026 |

## 6. IA 3D que cabe en 8 GB de VRAM

| Herramienta | Qué hace | VRAM | Licencia y costo | Veredicto |
| --- | --- | --- | --- | --- |
| **StableGen** (`sakalond/StableGen`) | Texturiza modelos y escenas desde Blender usando **tu ComfyUI**. También puede generar mallas | La de ComfyUI (FLUX.2 klein 4B ya corre) | GPL-3.0 · sin costo. v0.4.0, 28 de octubre de 2026. Blender 4.2–4.5 o 5.1+ | **B:** probar cuando haga falta una textura que no esté en CC0 |
| **Hunyuan3D-2mini** (Tencent) | Imagen a malla 3D | Unos **5 GB** para la forma (6 GB la estándar). La textura completa pide más | Licencia comunitaria de Tencent con **exclusiones regionales**: leerla antes de usar el resultado en un sitio publicado · sin costo | C: solo para objetos de relleno que no existan en CC0 |
| Hunyuan3D 2.1 | Lo mismo, con `--low_vram_mode` | Más que la mini | Igual | C |
| **TRELLIS 2** (Microsoft) | Imagen a 3D con materiales PBR | **Oficialmente 24 GB.** Guías de terceros (trellis2.app) dicen que corre en una RTX 4060 de 8 GB en ComfyUI en modo de poca VRAM (~120 s por modelo). **No verificado** | MIT · sin costo | No por ahora |
| **Infinigen** (Princeton) | Escenas interiores fotorrealistas procedurales | Alta | BSD-3 · sin costo | **No:** su propia tabla dice que en Windows la instalación mínima es «experimental» y **las escenas completas no funcionan** |

**Regla para todas:** lo generado por IA lleva la marca «imagen generada» en Créditos, como ya se decidió para Patio 12 (`05`). Además:

- Ladera, Brío y Taller **prohíben** imágenes generadas en su ficha (`00`, pregunta 5);
- un modelo 3D generado y luego renderizado **sigue siendo** IA para esa regla.

## 7. De Blender a la web

### 7.1 Luz horneada para three.js (torre de Celosía)

Así se ve con la calidad de Cycles en el navegador, sin calcular luces en el teléfono:

1. Segundo mapa UV (Smart UV Project) en cada objeto.
2. Hornear la luz completa en ese UV (Cycles + OIDN, o The Better Baker).
3. Exportar GLB **sin** las luces horneadas; el mapa de luz va aparte.
4. En three.js (el repositorio usa 0.185.1):

```js
lightMap.channel = 1;          // second UV set
lightMap.flipY = false;        // glTF convention
material.lightMap = lightMap;
material.lightMapIntensity = Math.PI;
```

5. **Quitar de la escena web las luces que ya están horneadas**, o la luz se duplica.

**Novedad de 2026:** Ben Houston añadió a three.js el horneado de mapas de luz **en el navegador** y un desdoblador de UV de 5 kB (ejemplos WebGPU). También propuso las extensiones glTF `KHR_lightmap` (borrador) y `MOZ_lightmap`. Por ahora, el formato práctico para mapas de luz HDR es **UltraHDR JPEG**.

### 7.2 Compresión

```
npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 512
```

- Para texturas en la GPU sin descomprimir: `gltfpack -tc` (KTX2).
- three.js 0.185 ya trae `KTX2Loader` y el decodificador meshopt.
- Ambas herramientas son sin costo (MIT) y corren con `npx` sin tocar el `package.json`. **Pregunto antes de usarlas**, por tu regla de dependencias.

### 7.3 Otros caminos

| Salida | Cuándo | Herramienta |
| --- | --- | --- |
| **Secuencia de cuadros ligada al scroll** | Estudio de sol (13 cuadros), vuelo hacia la torre (`13`) | `blender-headless` + Helio + Camera Shakify; ffmpeg a WebP o AVIF |
| **Panorama 360°** | Amenidades de Celosía en Photo Sphere Viewer | Cámara panorámica: EEVEE si no hay vidrio, Cycles si lo hay (§2) |
| **Lottie** | Ilustración animada vectorial y ligera | Grease Pencil + Lottie Export |
| **VAT** | Animación compleja en three.js (tela, agua) | Extensión VAT |
| **Imagen para compartir** (1200 × 630) | Cada demo y el CV (`02`) | Composición en Blender o claude-drawing; ffmpeg para recortar |

## 8. Qué aporta a cada demo (en el orden de trabajo)

| # | Demo | Aporte de Blender | Herramientas |
| --- | --- | --- | --- |
| 1 | **Psicólogo** | **Ninguno necesario.** La mejora es de estructura, tipografía, la foto de Neblina con scroll en CSS y el encabezado. Como mucho, la imagen para compartir | — |
| 2 | **Patio 12** | **Ninguno.** Los platos son fotos; las que falten se generan en ComfyUI (`05`), no en 3D | — |
| 3 | **Ladera** | **La bolsa de café** con la etiqueta de Ladera para la suscripción (espera tu decisión, `06`): render de producto y un giro de 360° en secuencia | JB3D Labeler, Turntable Camera, HDRI de estudio de Poly Haven, Khronos PBR Neutral, Cycles + OIDN |
| 4 | **Brío** | **Ninguno:** la ficha decidió dibujos de línea y el disco en SVG ya funciona (`07`) | — |
| 5 | **Taller** (Rosales y Vértice) | **«Consulta tu auto»** como inspección (`12`): auto CC0 de baja poligonización con las zonas revisadas marcadas, en three.js o renderizado | Auto de Quaternius o Kenney, GLB External Textures, `gltf-transform` |
| 6 | **Cotejo** | **Ninguno.** La foto de Xalapa se queda como foto | — |
| 7 | **Revista** | **Umbral:** ilustraciones en grabado y pequeñas animaciones vectoriales | Crosshatch, nodos de iluminación por material de EEVEE, Grease Pencil + Lottie Export |
| 8 | **Celosía** | **La que más gana**, en cinco piezas (ver abajo) | Varias (ver abajo) |
| 9 | **CV** | **Ninguno en la página** (`IDEAS_CV.md` decidió no usar escenas 3D). Solo las imágenes para compartir de cada demo | — |

**Las cinco piezas de Celosía** (`11`, 4.1, y `13`):

1. torre con vidrio con dispersión, HDRI y vegetación;
2. entorno real de la manzana;
3. estudio de sol de 13 cuadros;
4. plantas exactas en SVG;
5. panoramas 360° de amenidades y vuelo de entrada.

Herramientas: Poly Haven Lite, ambientCG, Gorani, Helio, Ichno, Bagapie, Camera Shakify, Batch Camera Render y The Better Baker (si la torre va a three.js).

**Celosía sigue aplazada por ti** (`12`, fila 7). Todo esto queda listo para cuando llegue su turno, sin adelantarlo.

## 9. Propuesta para que apruebes

Todo es **sin costo**.

**Grupo A: instalar ya.** Son ligeras y son la base de calidad para cualquier render. Tú las instalas en Blender desde Editar → Preferencias → Obtener extensiones:

1. Poly Haven Lite (biblioteca de recursos, CC0)
2. ambientCG (biblioteca de recursos, CC0)
3. rileyb3d (biblioteca de recursos, CC0)
4. Helio
5. Sun Position
6. Camera Shakify
7. Gorani (pide «Permitir acceso en línea»)
8. Ichno
9. LoopTools
10. Bool Tool
11. Node Arrange

**Grupo B: cuando llegue su demo:**

- JB3D Labeler y Turntable Camera → Ladera
- Crosshatch y Lottie Export → Revista
- Bagapie, The Better Baker, GLB External Textures, MeasureIt y Batch Camera Render → Celosía
- StableGen → cuando falte una textura

**Aparte, porque instala un entorno de Python en la PC:** el **servidor MCP oficial de Blender** (§3). Lo pongo fuera de `AppData`, y tú agregas el complemento en Blender.

**No recomendado:**

- complemento completo de Poly Haven (unos US$5);
- TRELLIS 2;
- Infinigen;
- Sapling;
- Bonsai;
- Home Builder 5, salvo que se pidan interiores.

## 10. Lo que no se comprobó

- **Calidad real de cada extensión:** solo se leyeron sus fichas. Helio tiene una reseña de 5/5; Gorani y Lottie Export no tienen reseñas.
- **La pila de efectos del compositor:** existe la API, pero no se probó el resultado ni qué grupos de nodos trae como efectos.
- **DLSS 4.5, el horneado mejorado y los nodos de iluminación de EEVEE:** solo por las notas de la versión 5.3. De Khronos PBR Neutral solo se comprobó que existe.
- **TRELLIS 2 en 8 GB:** solo lo dicen sitios de terceros.
- **Licencia de Hunyuan3D:** no se leyó completa, en particular qué regiones excluye.
- **Precio del complemento completo de Poly Haven en Superhive.**
- **Si Gorani cubre bien Xalapa:** depende de cuántos edificios haya en OpenStreetMap para esa zona. Lo que falte, Gorani lo estima; habría que verlo en el resultado.
- **Si instalar desde la terminal de Claude deja las extensiones visibles para tu Blender** (virtualización de MSIX). Por eso propongo que las instales tú.
- **Tiempo de render de la torre completa en la RTX 4060:** sigue pendiente desde `12`.

## Fuentes

- **Índice oficial de extensiones:** [API de extensions.blender.org](https://extensions.blender.org/api/v1/extensions/?blender_version=5.3.0&platform=windows-x64), leído hoy.
- **Fichas de extensiones:**
  - [Gorani](https://extensions.blender.org/add-ons/gorani/) y [gorani.site](https://gorani.site/);
  - [Helio](https://extensions.blender.org/add-ons/helio/) y [su repositorio](https://github.com/mikydosh/helio);
  - [Lottie Export](https://extensions.blender.org/add-ons/io-lottie-export/) y [el flujo completo en GitLab](https://gitlab.com/multlabs/svg-grease-pencil-lottie-workflow);
  - las demás, en `extensions.blender.org/add-ons/<id>/`.
- **Servidor MCP oficial:** [projects.blender.org/lab/blender_mcp](https://projects.blender.org/lab/blender_mcp) (`readme.md` y lista de herramientas, leídos hoy).
- **Blender 5.3:** notas de versión en [developer.blender.org](https://developer.blender.org/docs/release_notes/5.3/).
- **IA 3D:**
  - [StableGen](https://github.com/sakalond/StableGen);
  - [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) y su documentación en [docs.comfy.org](https://docs.comfy.org/);
  - [guía de terceros de TRELLIS 2 con poca VRAM](https://trellis2.app/blog/trellis-2-low-vram);
  - [instalación de Infinigen](https://infinigen.cs.princeton.edu/docs/latest/Installation.html).
- **Luz horneada en three.js:** documentación de `MeshStandardMaterial.lightMap` y los ejemplos WebGPU de three.js.
- **Pruebas propias:** scripts `prueba53.py` y `prueba53b.py` y el panorama `salida/pano_eevee.png` en la carpeta temporal de la sesión (`…\scratchpad\blender-inv\`). Se borran al reiniciar.
