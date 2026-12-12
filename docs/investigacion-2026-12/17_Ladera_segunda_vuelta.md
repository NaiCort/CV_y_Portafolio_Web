# 17 · Ladera: qué mejorar en la segunda vuelta

8 de diciembre de 2026. Pedido de Ian: antes de tocar Ladera, analizar cómo mejorarla con lo investigado y con las herramientas disponibles.

**Base:**
- documentos 06, 12, 13, 14 y 15 de esta carpeta;
- `ESTADO_V4.10.9.md` y `FICHA_CAFE.md` del repositorio (`main` en `27eb90f`);
- recorrido de las seis páginas en Edge a 1440 y 390 px.

## 1. Punto de partida

La lista de trabajo del documento 06 **ya se hizo** en V4.10.9 (pull request #98). Ese trabajo incluyó:
- la lista fija completa;
- la ficha de «Lo de hoy en la barra», «Comparar dos lotes» y la bolsa para recoger;
- la pantalla encendida en «Prepara en casa» y la cata con `.ics`;
- el sello del pedido, y el relieve y la pendiente ligados al desplazamiento;
- Inicio, que bajó de 3.91 a 2.38 s.

Quedaron esperando la decisión de Ian: el **sonido opcional** del temporizador y la **bolsa renderizada en Blender**.

Esta segunda vuelta no repite esa lista. Se ocupa de lo que salió después: el encabezado (DEC-044), lo visto hoy, y las ideas de los documentos 13 y 14 que no entraron.

## 2. Lo visto hoy

| # | Hallazgo | Dónde | Peso |
| --- | --- | --- | --- |
| 1 | **El encabezado no acompaña al bajar** (`position: static`). «Pedido (n)» desaparece: la carta mide 4,377 px en escritorio y 6,956 en el teléfono, y para revisar el pedido hay que volver arriba | Todas | Alto |
| 2 | **Fotos de otros países presentadas en un café de Xalapa:** el interior de Inicio es de Newark-on-Trent (Inglaterra), el salón también es inglés y la ventana de «Visítanos» da a San Gimignano (Toscana) | Inicio, Visítanos | Alto |
| 3 | En el teléfono, **franja vacía de ~60 px** entre la navegación y la foto. Ya estaba anotada el 7/12 y sigue | Inicio a 390 px | Medio |
| 4 | En el teléfono, la navegación se corta en «Visitanc» sin señal de que se desliza | Todas a 390 px | Medio |
| 5 | **Las cuatro fichas de Origen son iguales** (relieve a la izquierda y la misma tabla) y los relieves se parecen mucho entre sí, porque son generados | Origen | Medio |
| 6 | El perfil de altitud ocupa la mitad del ancho; la otra mitad queda vacía | Origen a 1440 px | Bajo |
| 7 | «Tu bolsa para recoger» es solo texto y un botón; nada muestra la bolsa | Origen | Bajo |
| 8 | En el teléfono, «Gotero V60» queda solo en su fila de «Lo que más se pide» | Inicio a 390 px | Bajo |

**Fotos reales de la zona en Wikimedia Commons** (licencias consultadas con la API; faltan revisión a ojo y descarga, que pide permiso):

| Foto | Licencia | Para |
| --- | --- | --- |
| *Tostador de café en el centro de Xalapa* 01 a 04 (tostador verde con café recién tostado) | CC0 | Inicio («Un lugar para quedarse») y La carta |
| *Cortadores de café en Xalapa* 01 y 02 | CC0 | Origen |
| *Cofre de Perote desde calle de Xalapa* y *visto desde el centro de Xalapa* | CC BY-SA 4.0 y 3.0 | Visítanos, en lugar de la Toscana |
| *Bosque de Niebla, Coatepec* | CC BY-SA 2.0, solo 800 px | Origen, si alcanza el tamaño |
| *Calle de Coatepec con pico de Orizaba al fondo* | CC BY-SA 4.0 | Origen o Visítanos |

Se conservan las de producto, que no dicen lugar: latte, cortado, gotero, espresso, cerezas y escala de tueste.

## 3. Propuesta

### A. Estructura

1. **Encabezado que acompaña** (*sticky header*, en el teléfono *hide on scroll down, show on scroll up*), con DEC-044 y `useEncabezadoAlBajar` de Psicólogo.
   - «Pedido (n)» siempre a la mano en el escritorio.
   - En La carta, las categorías quedan fijas debajo del encabezado y se marca la que está en pantalla (*scroll spy*).
2. **Navegación del teléfono con borde desvanecido** (*edge fade* con `mask-image`, una pista de que se desliza), y fuera la franja vacía.
3. **Origen con ritmo:**
   - fichas que alternan lado (relieve a la izquierda y luego a la derecha);
   - el perfil de altitud a todo el ancho;
   - la bolsa con imagen (ver C2).

### B. Movimiento (versión reducida siempre)

1. **Vuelo al pedido** (FLIP con la Web Animations API, el de Patio 12): al tocar «Agregar», una marca del color del lote vuela a «Pedido» y el número salta (escala 1 → 1.15 → 1, 200 ms). Solo tiene destino visible con A1.
2. **Transición de elemento compartido** (*shared element transition*):
   - **En la misma página:** la etiqueta del lote sobre la foto de Inicio crece hasta su ficha corta (API de View Transitions, como el plato de Patio 12).
   - **Entre páginas:** el relieve de «Esta semana en la barra» viaja hasta su ficha en Origen. Aquí sí sirve `<ViewTransition>` de React 19.3, porque React Router ya hace la navegación dentro de `startTransition`. Es la recomendación 3 del documento 12.
3. **Diagrama de preparación sincronizado** (*motion design* funcional, documento 13 A3):
   - un corte del V60, la Chemex, la prensa o la moka en línea fina, como los relieves;
   - el agua sube y baja con los pasos del temporizador que ya existe: florecimiento, vertidos y drenado;
   - el «café que escurre» de Nettie's Bees (documento 14) vive aquí, como dato del paso, no como adorno.
   - **Pide el visto bueno de Ian:** la ficha prohíbe «tazas como ilustración decorativa», y esto es una guía que se sigue.
4. **Mapa de origen con relieve real** (idea de Delta Cafés, documento 14):
   - una sección en Origen con Xalapa, Coatepec, Xico, Teocelo, Huatusco y el Cofre de Perote;
   - las curvas de nivel se dibujan al bajar (*scroll-driven animation*, `animation-timeline: view()`, como el relieve actual).
   - **Cómo:** curvas calculadas una sola vez de un modelo de elevación gratuito (los mosaicos de elevación abiertos de AWS, sin cuenta; respondieron sin problema) con Python, numpy y Pillow, ya instalados. Se sirven como SVG de pocos KB.
   - **Sin Rive** (cuesta quitar su pantalla de inicio) y **sin MapLibre** aquí: pesa más y no sigue la firma de líneas.
   - **De paso:** el relieve de cada ficha puede salir del terreno real cerca de su pueblo, y así las cuatro dejan de parecerse (hallazgo 5). Se diría «relieve real de la zona de Xico; la finca es ficticia».

### C. Imagen

1. **Fotos reales de Xalapa y Coatepec** en lugar de las de Inglaterra e Italia (sección 2). Mismo proceso de Patio 12: revisarlas a ojo, registro con autor, licencia y huella, y créditos.
2. **La bolsa en Blender** (pendiente desde V4.10.9) para «Tu bolsa para recoger». Es un render propio, no IA.
   - Las extensiones del documento 15 (JB3D Labeler, Turntable Camera) **no están instaladas**: instalarlas pide permiso.
   - Sin ellas se puede hacer un render fijo con la etiqueta como textura.
   - Prioridad baja.

### D. Carga

1. **Fuentes más ligeras** con fontTools (ya instalado; en Cuaderno bajó de 101 a 56 KB). Source Serif 4 pesa 122 KB y Archivo 90 KB. El ahorro es una estimación hasta medirlo.
2. **Prerender:** no ahora. Ian lo dejó para el final de la vuelta.

### E. Pendientes de V4.10.9

- **Sonido opcional al cambiar de paso:** un clic suave hecho con Web Audio, sin archivos, apagado de inicio. Espera la decisión de Ian.

## 4. Fuera

Carruseles automáticos y parallax (la ficha los prohíbe), imágenes generadas, Rive, listas arrastrables con GSAP (la carta es corta) y el video en bucle de ida y vuelta (no hay video real del local).

## 5. Orden sugerido

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | A1 a A3: encabezado, navegación del teléfono y ritmo de Origen | Medio | Sin costo |
| 2 | C1: fotos de Xalapa y Coatepec (pide permiso de descarga) | Pequeño | Sin costo |
| 3 | B1 y B2: vuelo al pedido y transiciones de elemento compartido | Pequeño | Sin costo |
| 4 | B4: mapa de origen y relieves reales (pide permiso para bajar los mosaicos) | Medio | Sin costo |
| 5 | D1: fuentes más ligeras | Pequeño | Sin costo |
| 6 | B3: diagrama de preparación (si Ian lo aprueba) | Medio | Sin costo |
| 7 | C2 y E: bolsa en Blender y sonido (si Ian los aprueba) | Pequeño a medio | Sin costo |

## Fuentes

- Documentos 06, 12 (§4 y Ladera), 13 (§4.2), 14 (§4.2) y 15 (§ Ladera) de esta carpeta.
- Repositorio: `docs/ESTADO_V4.10.9.md`, `docs/FICHA_CAFE.md`, `docs/DECISIONES.md` (DEC-044) y `docs/registros/fotos-origen-ladera.json`.
- Wikimedia Commons, API de búsqueda e `imageinfo` (8/12/2026), para las fotos de Xalapa, Coatepec y Xico.
- Mosaicos de elevación abiertos: `s3.amazonaws.com/elevation-tiles-prod` (formato Terrarium), sin cuenta.
