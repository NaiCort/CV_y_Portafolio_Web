# Ficha de identidad · Celosía (Desarrollo inmobiliario, V4.12)

Guía de identidad y calidad visual v1.1 (Documento Maestro, Parte X). Versión 1: 7 de diciembre de 2026. Ficha escrita antes del código.

Investigación previa: análisis del showroom digital de Paraíso del Urubó (Nommad Labs) en el Digital Development Handbook (`research/medios/showroom-inmobiliario.md`). Ese sitio combina:
- una torre que gira al arrastrar;
- pisos y unidades con su estado;
- recorridos 360° con Photo Sphere Viewer;
- contacto por WhatsApp.

Esta demo toma el **tipo de experiencia**, no su aspecto, sus textos ni sus imágenes.

## Concepto

**Celosía, torre residencial en preventa** en la zona de Las Ánimas, Xalapa. Tiene 14 niveles:
- planta baja con vestíbulo, dos locales y la sala de ventas;
- pisos 1 a 10 con cuatro departamentos cada uno (tipos A, B, C y D);
- pisos 11 y 12 con dos penthouses cada uno (poniente y oriente);
- azotea con jardín, alberca y pérgola.

Son 44 unidades. Todo es ficticio: la torre, los precios, el inventario y quienes apartan.

- **Idea propia del giro:** la **celosía** de la fachada, unas lamas verticales de color ocre que filtran el sol de la tarde. Es:
  - el nombre;
  - el logotipo, que son cinco lamas;
  - la trama con la que se marca lo apartado en los planos;
  - el ritmo de la retícula de la página.
- **Escena de uso:** alguien que compra su primer departamento o invierte, desde el teléfono, de noche. Gira la torre, elige un piso por la vista y abre un departamento. Quiere saber cuánto pagaría al mes antes de hablar con un asesor.
- **Por qué existe:** probar si un showroom digital se puede ofrecer en México como servicio aparte. Va en el cotizador como punto de partida.
- **Fuera de alcance:**
  - inventario real y conexión con un CRM;
  - pagos y apartados reales;
  - crédito hipotecario real (Infonavit, Fovissste o bancos);
  - modelos 3D navegables de la torre completa.

## Temas

Un solo tema. La torre tiene su propia escena y no se rehace por paleta.

| Rol | Nombre | Hex | Dónde se usa | Contraste |
|---|---|---|---|---|
| Neutro | Cal | `#EEEAE3` | Fondo de páginas y fichas | — |
| Superficie | Cal alta | `#F7F5F1` | Planos, tablas, calculadora | — |
| Dominante | Basalto | `#1D2023` | Texto, bordes, franja de la torre (`#15181B`) | 13.7:1 sobre Cal |
| Texto secundario | Toba | `#5E6166` | Metadatos, m², notas | 5.2:1 sobre Cal |
| Línea | Junta | `#D6D0C6` | Separadores de 1 px y muros de los planos | — |
| Acento | Ocre | `#8C5214` | Lo disponible, lo elegido y la acción principal | 5.3:1 sobre Cal; blanco sobre Ocre 6.3:1 |
| Acento en oscuro | Ocre claro | `#E0A458` | Piso elegido sobre la torre y textos en la franja oscura | 8.2:1 sobre `#15181B` |
| Tinte | Ocre pálido | `#F3E6D3` | Unidad elegida en el plano, aviso de apartado | Basalto sobre tinte 13.3:1 |

**Regla del acento:** un solo color de acento por pantalla. Marca lo que está disponible o elegido. Nunca degradados con él.

**Estados de las unidades:** no dependen solo del color. Cada estado tiene relleno, trama y texto propios:
- disponible: borde y relleno ocre;
- apartado: trama de lamas;
- vendido: relleno basalto al 12 % con «Vendido».

## Tipografía

- **Títulos, interfaz y cifras:** Archivo, variable, con eje de ancho. Va extendida (115–125 %) en el nombre y los títulos grandes, y normal en la interfaz. Lleva cifras tabulares en precios, m², pisos y mensualidades.
- **Texto descriptivo:** Literata, variable. Se usa en la descripción de la torre, de cada tipo de departamento y de la zona, con tono de folleto.
- Ambas tienen licencia OFL. Se copian a `public/inmobiliaria/fuentes/` desde los archivos que el sitio ya sirve, sin descargas nuevas. No llevan precarga: las tipografías de respaldo se midieron sobre la página (V4.12.0), y los títulos, que van extendidos, tienen su propio respaldo ancho. Así el cambio de tipografía no mueve el texto (CLS de 0.001 o menos en todas las rutas).

## Imágenes

- **Torre:** renderizada con Blender en este equipo. Es un modelo propio, sin texturas descargadas.
  - Son 24 vistas alrededor de la torre (una cada 15°), en WebP de 720 × 900. La primera es la imagen principal y las demás bajan después de pintar.
  - Por cada vista se exporta la silueta de cada piso, proyectada desde la cámara. Así el piso se puede señalar y tocar sobre la imagen.
- **Recorridos 360°:** panoramas de interiores de Poly Haven, con licencia CC0. La ficha los presenta como **«interior de referencia»**: no son el departamento de Celosía. Se registran en `public/inmobiliaria/medios-origen.json` con autor, licencia y huella, y se acreditan en `/inmobiliaria/creditos`.
- **Planos:** SVG generado desde los datos de cada tipo de departamento. No son imágenes, así que cambian con el estado y se leen también como lista.
- **Sin** fotos de banco con personas ni vistas falsas de Xalapa. Imágenes generadas con IA solo donde no sirvan una foto real ni el render propio (DEC-041).

## Forma, sombras y densidad

- **Radios:** pequeños y arquitectónicos, de 4 px en botones y tarjetas y 2 px en el plano. Sin píldoras.
- **Profundidad:** por superficies (Cal, Cal alta, franja oscura). Hay una sola sombra suave, la de la ficha flotante del piso sobre la torre.
- **Densidad:** la portada es amplia y está dominada por la torre. Los planos, el inventario y la calculadora son densos, como una tabla de precios.
- Las retículas usan el ritmo de la celosía: columnas angostas y separadores verticales de 1 px.

## Movimiento

- **Momento propio:** la torre gira al arrastrar (o con las flechas y un control deslizante). Al soltar, se acomoda en la vista más cercana. El giro lo empieza siempre la persona, nunca arranca solo.
- **Piso elegido:** su silueta se dibuja sobre la torre con un trazo de 200 ms.
- **Recorrido 360°:** el cambio de cuarto es un fundido corto. No gira solo.
- **Interfaz:** 200–300 ms, ease-out, entradas desde 0.95.
- **Con movimiento reducido:** fundido sin escala, la torre salta entre vistas sin acomodo y el recorrido cambia de cuarto sin transición.
- La imagen principal de la portada no se funde al cargar (`RENDIMIENTO.md`).

## Anclas

- **Paraíso del Urubó (Nommad Labs):** el recorrido torre → piso → unidad → 360°, y el WhatsApp a un clic.
- **Folletos de preventa mexicanos:** tabla de precios por piso, plan de pagos con enganche, mensualidades durante la obra y saldo contra entrega.
- **Planos de arquitecto:** muros en Junta, cotas en Toba y una sola unidad resaltada.

## Patrones vigilados permitidos con motivo

- **Franja oscura en la escena de la torre:** el render se lee mejor sobre fondo oscuro, como en una sala de ventas.
- **Letra extendida en el nombre:** es su carácter.
- **Cifras grandes del precio y la mensualidad:** es lo primero que se busca.

## Patrones prohibidos

- Urgencia falsa: «últimas unidades», cuentas regresivas o contadores de personas viendo.
- Degradados, brillos y manchas de luz.
- Vidrio esmerilado sobre la torre.
- Etiqueta sobre el título.
- Numeración 01–03 decorativa.
- Tres tarjetas iguales con ícono arriba.
- Carruseles automáticos y torre que gira sola.
- Emojis.
- Imágenes generadas con IA cuando sirven una foto real o el render propio (DEC-041).
- Promesas de plusvalía o de rendimiento como inversión: sería consejo financiero, y la demo no lo da.

## Páginas previstas

| Página | Ruta | Contenido |
|---|---|---|
| Inicio | `/inmobiliaria` | Torre girable con pisos señalables, inventario por piso, tipos de departamento y ubicación descrita |
| Piso | `/inmobiliaria/piso/:n` | Plano del piso con el estado de cada unidad, en dibujo y en lista |
| Departamento | `/inmobiliaria/depa/:id` | Plano de la unidad, precio, recorrido 360°, plan de pagos, apartado y visita simulados |
| Créditos | `/inmobiliaria/creditos` | Torre (render propio), panoramas, tipografías y bibliotecas |

## Simulaciones y sus avisos

- **Inventario:** el estado de cada unidad sale de una semilla fija, así que es igual en cada visita. Lo que aparta quien visita se guarda solo en su navegador (`celosia-apartados-v1`).
- **Plan de pagos:** es aritmética sin intereses. Se reparten el enganche, las mensualidades durante la obra y el saldo contra entrega. No es una oferta ni un crédito.
- **Apartado y cita en la sala de ventas:** pasan por los cinco estados (inicial, selección, procesamiento, resultado y salida). No se envía nada.
- **Contacto real:** «Contactar» y «Hablemos» abren los canales de Ian, separados de los botones de la torre ficticia.
