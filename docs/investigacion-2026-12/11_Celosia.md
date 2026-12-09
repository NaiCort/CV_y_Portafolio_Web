# 11 · Celosía, showroom inmobiliario (`/inmobiliaria`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px hoy y en la revisión anterior;
- `ESTADO_V4.12.0.md`, `VALIDACION_V4.12.0.md` y `FICHA_INMOBILIARIA.md`;
- `src/giros/inmobiliaria/components/Torre.jsx`;
- `scripts/inmobiliaria/torre-blender.py`;
- el análisis del video de Paraíso del Urubó (`_analisis/Lote-2026-12-07/`).

**Ian pidió dejar la mejora de Celosía para después.** Este documento la deja investigada para cuando llegue; no cambia el orden del plan.

## 1. Estado actual

- **Versión:** V4.12.0, integrada (pull request #96) y publicada (`e4658a7`).
- **Concepto:**
  - torre ficticia en Las Ánimas, Xalapa, con lamas ocre en la fachada;
  - paleta Cal, Basalto, Toba y Ocre;
  - Archivo extendida y Literata.
- **Torre:**
  - 24 vistas renderizadas en Blender (una cada 15°) con siluetas de cada piso proyectadas desde la cámara (`siluetas.json`);
  - gira al arrastrar (16 px por vista), con botones o con el control deslizante; **nunca gira sola**;
  - las vistas 1 a 23 se precargan 1.2 s después de pintar la primera, salvo con ahorro de datos.
- **Pisos y departamentos:**
  - 12 pisos y 44 departamentos;
  - planos SVG generados desde los datos;
  - inventario con semilla fija.
- **Departamento:**
  - recorrido 360° con Photo Sphere Viewer 5.15.1 (trozo aparte, 170.5 de 185 KB);
  - plan de pagos con cuatro esquemas;
  - apartado simulado en cinco estados;
  - visita.
- **Interiores:** tres panoramas CC0 de Poly Haven, presentados como «interior de referencia».
- **Carga:** LCP de 1.79 a 2.06 s, CLS de 0.001 o menos.

### Lo que se observó (revisión anterior y hoy)

| Punto | Observación |
| --- | --- |
| Escritorio 1440 | El disco de la maqueta queda **cortado abajo** |
| Teléfono 390 | Torre centrada sobre su disco, controles debajo, cifras de disponibilidad. Se ve ordenada, pero como un documento |
| Interiores | Fotos que no corresponden al edificio (una recámara con la cama deshecha) |
| Sensación general | «Básico» frente a Urubó (palabras de Ian). El código está bien; lo que se queda corto es la imagen y la puesta en escena |

## 2. Diagnóstico frente a Paraíso del Urubó

Esta tabla viene de la revisión anterior:

| | Urubó | Celosía hoy |
| --- | --- | --- |
| **Torre** | Render fotorrealista en su entorno: cielo, árboles, calle, luz de atardecer | Maqueta sencilla sobre un disco y fondo plano |
| **Giro** | Muchos cuadros, suave, a pantalla completa | 24 cuadros (saltos de 15°) dentro de una caja |
| **Entrada** | Video de cámara volando hacia la torre | Título fijo |
| **Planos** | Render 3D del piso desde arriba, amueblado, con unidades en color | Rectángulos SVG |
| **Interiores** | Renders del mismo edificio, amueblados, de día y de noche, con modo comparar | Fotos genéricas que no corresponden |
| **Interfaz** | Oscura e inmersiva: paneles sobre la imagen, filtros, tarjetas con render | Página tipo documento, con tablas |

**Conclusión:** el 70 % de la diferencia está en las **imágenes**. El resto es la puesta en escena: pantalla completa, paneles e inercia.

## 3. Referentes y mercado

- **México y Latinoamérica:**
  - el sector usa cada vez más recorridos 3D y gemelos digitales para la preventa;
  - **3DVOX** es una plataforma mexicana de recorridos 3D interactivos para propiedades en desarrollo;
  - Chile, México y Colombia concentran la actividad, con la Ciudad de México como uno de los centros.
  - Esto confirma que el showroom se puede vender como servicio (era el objetivo de V4.12.0).
- **No encontré información pública de Nommad Labs** en esta búsqueda. El análisis del video de Urubó sigue siendo la mejor referencia directa.

## 4. Plan de mejora por capas

### 4.1 Capa 1: imágenes nuevas en Blender (lo que más cambia)

| Pieza | Qué | Cómo | Notas |
| --- | --- | --- | --- |
| **Torre** | Vidrio con reflejos, barandales, lamas con volumen real, entorno con cielo HDRI CC0 de Poly Haven y vegetación CC0 (Quaternius y Poly Haven), luz de atardecer | Ampliar `torre-blender.py` | Mismo script, así que es reproducible |
| **Giro** | 72 cuadros (cada 5°) como mínimo y 120 (cada 3°) como ideal | El script ya proyecta las siluetas por vista, así que salen solas para cualquier número | Ver 4.3, sobre el peso |
| **Noche** | Segunda serie con ventanas encendidas | Misma cámara, otro mundo de luz | Interruptor día/noche |
| **Interiores** | 2 o 3 departamentos modelados según los polígonos de los tipos (los planos ya salen de datos), con muebles CC0; panoramas equirectangulares renderizados de día y de noche | Cámara panorámica de Cycles (equirectangular) | Sustituye las fotos que no corresponden. Fin de «interior de referencia» |
| **Planos** | Render ortográfico del piso desde arriba, amueblado, con cada departamento coloreado por estado | Cámara ortográfica sobre el mismo modelo | Las siluetas SVG actuales siguen encima para tocar |
| **Entrada** | Video de 8 a 10 s volando hacia la torre | Cámara animada en Blender y ffmpeg a WebM/MP4; solo se pide si no hay ahorro de datos | Con movimiento reducido, cuadro fijo |

**Hardware:** RTX 4060 Laptop de 8 GB.
- Cycles usa la GPU (OptiX). La escena con vegetación y vidrio puede pedir más memoria que la torre actual.
- **El tiempo por cuadro lo mido con una primera prueba;** no lo prometo antes.
- Si 120 cuadros a 1600 px tardan demasiado, hay dos salidas:
  - EEVEE (más rápido, menos realista) para el giro;
  - Cycles solo para los cuadros clave.

**Costo:** sin costo (Blender, Poly Haven, Quaternius).

**Lo que no se puede prometer:** sin el modelo de un arquitecto, el resultado se acerca a Urubó pero no será el de un estudio de visualización.

### 4.2 Capa 2: puesta en escena inmersiva

- **Torre a pantalla completa** (fondo del render), con paneles encima:
  - riel de pisos a un lado;
  - ficha del piso al otro;
  - cifras grandes (disponibles, desde, entrega).
- **Riel de pisos:** al pasar el cursor por un piso del riel, se ilumina su silueta en la torre. Ya existe la silueta; falta el riel sobre la imagen.
- **Elegir un piso:** transición de la torre al plano del piso. Con View Transitions, la silueta se expande hasta el plano. Con React 19.3, `<ViewTransition>`.
- **Departamento:** ficha que entra de lado, con su render, precio, metros y botones (recorrido, pagos, apartar).
- **Tarjetas de unidades** con imagen y filtros (piso, recámaras, precio, estado).
- **Giro con inercia:** al soltar el arrastre, la torre sigue unos cuadros y frena.
  - **Sin biblioteca:** velocidad del arrastre y desaceleración con `requestAnimationFrame` (unas 30 líneas).
  - **Con GSAP:** Draggable con Inertia (gratis desde 2025). Solo si además se usan sus líneas de tiempo para la entrada.
  - La torre **sigue sin girar sola** (ficha).
- **Arreglar el disco cortado a 1440 px:** con la torre a pantalla completa desaparece el problema.

### 4.3 Capa 3: carga (la meta sigue siendo 2.5 s)

- **Peso del giro:** 120 cuadros WebP de unos 40 a 80 KB son de 5 a 10 MB. Estrategia:
  1. el primer cuadro con prioridad (elemento principal, como hoy);
  2. después, uno de cada 8, para un giro «a saltos» disponible pronto;
  3. luego se rellenan los intermedios en segundo plano;
  4. con ahorro de datos: solo los 24 actuales.
- **Alternativa al giro con imágenes:** un video con todos los cuadros clave (*all-intra*), recorrido con `currentTime`.
  - Pesa menos que 120 WebP.
  - Pero la búsqueda de cuadros no es exacta en todos los teléfonos.
  - Probarlo como experimento, no como plan.
- **Panoramas, video de entrada y la serie de noche:** solo al pedirlos.
- **Presupuesto:** que `audit:presupuesto` mida el JavaScript; las imágenes, una prueba nueva de «KB antes del primer giro».

### 4.4 Capa 4: funciones que faltan

| Función | Qué hace | Tamaño |
| --- | --- | --- |
| Día y noche | Interruptor en la torre y en los interiores | Pequeño, una vez hechos los renders |
| Comparar | Dos departamentos lado a lado; si es posible, dos recorridos 360° sincronizados (mismo ángulo). Photo Sphere Viewer emite eventos de posición; habría que probar la sincronía | Medio |
| Entorno | Mapa (motor compartido) con tiempos a pie o en auto a lugares reales de referencia: escuelas, Plaza Ánimas, hospitales. Tiempos aproximados y dichos como tales | Pequeño o medio |
| Amenidades | Renders de roof garden, gimnasio y estacionamiento (Blender) | Medio |
| Avance de obra | Línea de tiempo con fotos de obra. Fotos ficticias de obra o renders de la estructura por etapas | Pequeño o medio |
| `.ics` de la visita | Ya hay agenda de visita; añadir al calendario | Mínimo |

**Prohibido por la ficha:** cualquier consejo de inversión («plusvalía garantizada», rendimientos). Las cifras de pago son de ejemplo y el plan de pagos no es asesoría.

### 4.5 Capa 5: experimentos (no comprometer)

| Experimento | Qué probaría | Riesgo |
| --- | --- | --- |
| **3D en tiempo real** (React Three Fiber 9 o three directo) | Girar libremente y cambiar acabados en vivo | Mucho JavaScript, un Android de gama baja sufre y el render previo se ve mejor. Fiber 10 sigue en alfa |
| **Gaussian splats** (Spark 2.x, MIT; three r186 nativo) | Un departamento muestra **real** capturado con fotos o video del teléfono, recorrible en 3D | Requiere capturar un espacio real con permiso, y el software de captura (no investigado; puede tener costo). Útil cuando haya un cliente con departamento muestra |
| **Video generado por IA** del recorrido | Prohibido de hecho: no corresponde a un edificio real ni a la torre | Descartado |

## 5. ¿Empezar de cero?

**Sí, en la parte visual.**
- La lógica (datos, siluetas, inventario, pagos, apartado, recorrido) es buena y se queda.
- La pantalla de inicio y la imagen se rehacen.

En la práctica sería una **V4.12.x o V4.13**, otra excepción al orden como lo fue la V4.12.0, cuando Ian lo decida.

## 6. Orden sugerido (cuando se retome)

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Prueba de render: un cuadro de la torre nueva y un panorama interior, midiendo tiempo y memoria en la RTX 4060 | Pequeño | Sin costo |
| 2 | Torre nueva: 72 a 120 cuadros, día y noche, con siluetas (4.1) | Grande | Sin costo |
| 3 | Interiores propios y planos renderizados (4.1) | Grande | Sin costo |
| 4 | Puesta en escena a pantalla completa con riel, ficha lateral e inercia (4.2) | Medio o grande | Sin costo |
| 5 | Carga escalonada del giro y la prueba de KB (4.3) | Medio | Sin costo |
| 6 | Entrada en video, comparar, entorno, amenidades y avance (4.1, 4.4) | Medio cada uno | Sin costo |
| 7 | Precio de «Recorrido 360°» en el cotizador con el tiempo real medido (DEC-037; `03_Cotizador.md`, 4.6) | Pequeño | Sin costo |

## Fuentes

- **Mercado latinoamericano:**
  - [Mercado: experiencia 360 e IA en la preventa en América Latina](https://mercado.com.ar/ruta-digital/real-estate-en-america-latina-experiencia-360-e-ia-redefinen-la-preventa-inmobiliaria)
  - [Expansión: recorridos virtuales para vender departamentos](https://expansion.mx/tecnologia/2024/09/03/recorridos-virtuales-en-inmuebles-hacen-que-venda-mi-departamento)
  - [Ecosistema Startup: RVisioon y showrooms virtuales en 2026](https://ecosistemastartup.com/rvisioon-transforma-el-ecommerce-inmobiliario-con-showrooms-virtuales-en-2026/)
- **Splats y 3D:**
  - [Spark (GitHub)](https://github.com/sparkjsdev/spark)
  - [Spark 2.0](https://worldlabs.ai/blog/spark-2.0)
  - [React Three Fiber, guía de v9](https://r3f.docs.pmnd.rs/tutorials/v9-migration-guide)
- **Inercia:**
  - [GSAP, gratis con todos sus plugins](https://webflow.com/blog/gsap-becomes-free)
- **Documentos del repositorio:**
  - `docs/ESTADO_V4.12.0.md`;
  - `docs/VALIDACION_V4.12.0.md`;
  - `src/giros/inmobiliaria/components/Torre.jsx`.
