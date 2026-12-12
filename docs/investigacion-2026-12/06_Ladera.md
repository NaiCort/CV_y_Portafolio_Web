# 06 · Ladera, café de altura (`/cafe`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px;
- `FICHA_CAFE.md` (versión 2, «Tueste»), `RECURSOS_CAFE.md` y `SEGUIMIENTO.md`.

**Esta demo es la siguiente entrega del plan (V4.10.9),** así que este documento es el más concreto: sirve de lista de trabajo.

## 1. Estado actual

- **Versión:** V4.3.6. **No ha pasado** por la lista fija de V4.10.
- **Concepto:**
  - cafetería y tostador con **un solo local** en Xalapa;
  - lotes ficticios de Coatepec, Xico, Teocelo y Huatusco;
  - firma: el relieve de cada finca coloreado con la **escala de tueste**.
- **Paleta:** Papel cálido `#F7F1E8`, Tostado `#2A1E19` y Cereza `#A3162B` (una banda por página: la cinta del día).
- **Tipografía:** Source Serif 4 y Archivo.
- **Rutas:** Inicio, La carta y pedido, Origen, Prepara en casa (con temporizador real), Visítanos y Créditos.
- **Fotos:** once de Wikimedia Commons con licencia y huella.
- **La ficha prohíbe:** modo oscuro, vidrio, etiqueta sobre el título, tarjetas iguales con ícono, carruseles automáticos, **imágenes generadas con IA**, emojis.
- **Fuera de alcance:** envío a domicilio, varios locales.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Escritorio | Titular serif «Café de ladera, tostado en Xalapa.» con foto del interior y la etiqueta «El Encino · Coatepec · 1,380 m · en la barra hoy». Estado del local con horario. Cálido y editorial: la versión 2 cumple lo que prometía |
| Primera carga | En la primera visita, la foto principal se vio como un recuadro beige vacío a los 4 s. Con el panel oculto la carga en segundo plano también se retrasa, así que **no es concluyente**. Hay que medirlo con `audit:cwv` (punto 12) |
| Teléfono | La foto va primero, con la etiqueta del lote encima, y el titular debajo. Hay una franja vacía de ~50 px entre la navegación y la foto |
| Cinta del día | Banda cereza abajo, con texto que corre: «Hoy en filtrado: El Encino…», «Cata del sábado…», «Pan de elote…» |

## 2. Diagnóstico

### Fortalezas

- La versión 2 corrigió el error de la 1 (fría, sin fotos). Hoy vende el lugar, que es lo que recomienda su propia investigación.
- **La firma (relieve con escala de tueste) es original** y está explicada una sola vez.
- Funciones con sentido para un café:
  - pedido para recoger;
  - guía para preparar en casa con temporizador real;
  - fichas de lote transparentes, como Onyx.

### Lo que falta, que es la lista fija de V4.10

| # | Punto de la lista fija | Estado en Ladera (a verificar al empezar) |
| --- | --- | --- |
| 1 | Ficha de identidad | Ya existe (v2) |
| 2 | Aviso de privacidad de ejemplo, si pide datos | El pedido pide nombre o teléfono: revisar |
| 3 | «Cotiza un sitio como este», con pruebas | Revisar que exista y tenga prueba |
| 4 | Tipografías de respaldo medidas | **Archivo:** V4.12.0 encontró que la medida heredada (Arial al 86.2 %) es 14 % angosta. Medir sobre la página real, como en Celosía |
| 5 | Mapa base compartido | Visítanos y Origen: revisar si usan MapLibre o relieve propio |
| 6 | Colores, espacios y radios como variables | Revisar `cafe.css` |
| 7 | Metadatos propios por ruta | Ver `02_CV_y_Portafolio.md`, 4.1: hoy no llegan a las tarjetas al compartir |
| 8 | Sin aclaraciones repetidas ni exceso de patrones | Revisar «(horario de ejemplo)» y «Ladera es un café ficticio…» en la portada: ¿se repiten con el aviso de demo? |
| 9 | Trazabilidad y tabla G0 a G7 | Nueva |
| 10 | Más y mejores animaciones, con su versión reducida | Ver 4.3 |
| 11 | Transición con vuelta arriba, si los temas cambian la estructura | No aplica (un solo tema) |
| 12 | Medir carga y encimados | Pendiente; incluye la foto principal de arriba |
| 13 | Fotos al tamaño justo y precarga donde ayude | Hay versiones de 1280 y 640; revisar si hace falta una intermedia, como pasó con Neblina |

## 3. Referentes del giro

- **Recopilaciones de sitios de café 2026:**
  - foto real del lugar, tonos cálidos, carta a un toque;
  - Ceremony Coffee Roasters: editorial, fotografía de producto fuerte y suscripción con orígenes de temporada.
- **Suscripciones:**
  - Union Coffee: tostado al pedido con suscripción semanal;
  - Black Fox: entregas recurrentes.
  - Patrón de UX visto en un concepto (Kettlerow, ficticio): **el botón de cancelar junto al de suscribirse**, que da confianza.
  - Ladera no hace envíos (fuera de alcance), así que la versión que cabe es **suscripción para recoger**.
- **Onyx:** transparencia por lote (productor, altitud, proceso); Ladera ya la tiene.

## 4. Mejoras propuestas

### 4.1 Lo obligatorio de V4.10.9

Los 13 puntos de la tabla de arriba, en ese orden. Lo más delicado:
- **Respaldo de Archivo (punto 4):** medir el ancho real de Archivo contra Arial sobre una línea de la página, como en V4.12.0.
  - El dato de Celosía (98.4 %) no se puede copiar sin medir: allí se usaba Archivo extendida en los títulos y aquí es ancho normal.
  - Lo que sí se copia es el **método**.
- **Foto principal (puntos 12 y 13):**
  - medir el LCP de Inicio en el teléfono;
  - si la foto principal pasa de 2.5 s, aplicar lo de Neblina: un tamaño intermedio y precarga por ruta exacta en `rutasDemo.js`.

### 4.2 Funciones nuevas que caben en la ficha

| Función | Qué hace | Tamaño | Notas |
| --- | --- | --- | --- |
| **Bolsa para recoger cada dos semanas** | Suscripción simulada: lote, molienda, cada cuánto; se recoge en barra. «Pausar» y «cancelar» al lado de «suscribirme» | Medio | Sin envío (fuera de alcance). Cinco estados del flujo |
| **«Lo de hoy en la barra»** como pieza de Inicio | Qué lote está en filtrado hoy, ya en la cinta y en la etiqueta de la foto | Pequeño | Darle una ficha corta tocable desde la etiqueta de la foto |
| **Prepara en casa con pantalla encendida** | Wake Lock mientras corre el temporizador | Pequeño | Sin dependencias; si no hay soporte, no pasa nada |
| **Prepara en casa, pasos con sonido opcional** | Un «clic» suave al cambiar de paso, solo si el visitante lo activa | Pequeño | Opcional; la ficha no lo prohíbe, pero hay que preguntar a Ian |
| **Cata del sábado** | Reservar lugar en la cata (aparece en la cinta). Cupo limitado, `.ics` | Pequeño | Reusa el patrón de reserva |
| **Comparar dos lotes** | Dos fichas lado a lado (altitud, proceso, notas, precio) con sus relieves | Pequeño | Muestra la firma dos veces con sentido |

### 4.3 Movimiento

**Ya hay:**
- el relieve se colorea franja por franja (1.2 s como máximo);
- la cinta del día se puede detener;
- vapor solo en «pedido listo».

**Propuestas:**
1. **Relieve ligado al desplazamiento (`animation-timeline: view()`):** las franjas se colorean conforme el relieve entra en pantalla, en lugar de un temporizador.
   - Sin JavaScript.
   - Si el visitante baja rápido, el relieve ya está completo.
   - Con movimiento reducido, completo desde el inicio.
   - Respaldo `@supports` para navegadores sin soporte: el comportamiento actual.
2. **Etiqueta del lote en la foto:** al cambiar el lote del día (por ejemplo, al elegir otro en la carta), la etiqueta se asienta con un fundido de 200 ms.
3. **Pedido listo:** ya hay vapor. Añadir que el número del pedido «se sella» como un ticket, en la línea de los sellos de Patio 12 pero con identidad propia: tinta cereza.
4. **No:** carruseles automáticos (prohibidos) ni parallax.

### 4.4 Imágenes

- **La ficha prohíbe imágenes generadas con IA**, así que la generación local de `Handbook: research/medios/herramientas-demos-web.md` **no aplica a Ladera**.
- Si faltan fotos, buscar más en Wikimedia Commons, que ya es la fuente: hay material de fincas de Coatepec y de beneficios de café con licencias libres. Verificar licencia una por una.
- **Opción propia:** un objeto renderizado en Blender (una bolsa de café con la etiqueta de Ladera) para la suscripción. Es un render, no IA; la ficha no lo prohíbe, pero conviene confirmarlo con Ian.

### 4.5 Cinta del día y accesibilidad

- **WCAG 2.2.2:** lo que se mueve solo más de 5 s debe poder pausarse. Ya se puede detener; comprobar que el botón sea alcanzable con teclado y TalkBack.
- **Lectores de pantalla:** que la cinta no lea el texto duplicado (las cintas suelen duplicar el contenido para el bucle). El duplicado va con `aria-hidden`.

## 5. ¿Empezar de cero?

**No.** La versión 2 ya fue un reinicio (de «tostador frío» a «cafetería cálida») y funcionó. Lo que necesita es la lista fija y dos o tres funciones.

**Alternativa considerada:** separar tostador (venta en línea con envío) y cafetería. Se descarta porque:
- la ficha deja fuera el envío a propósito;
- Patio 12 ya cubre un pedido complejo.

## 6. Orden sugerido para V4.10.9

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Medir: LCP por ruta en el teléfono y respaldo de Archivo sobre la página | Pequeño | Sin costo |
| 2 | Lista fija, puntos 2 a 9 y 12 a 13 | Medio | Sin costo |
| 3 | Relieve ligado al desplazamiento, ticket sellado y Wake Lock (4.3, 4.2) | Pequeño | Sin costo |
| 4 | Bolsa para recoger y cata del sábado (4.2) | Medio | Sin costo |
| 5 | Comparar lotes (4.2) | Pequeño | Sin costo |
| 6 | Accesibilidad de la cinta (4.5) y TalkBack | Pequeño | Sin costo |

## Fuentes

- **Sitios de café:**
  - [Webcitz: mejores sitios de café 2026](https://www.webcitz.com/blog/best-coffee-websites/)
  - [HubSpot: sitios de cafeterías](https://blog.hubspot.com/website/coffee-shops-websites)
  - [Union Coffee (ecomm.design)](https://ecomm.design/site/union-coffee/unionroasted-thumb)
  - [Concepto Kettlerow (ficticio)](https://insidea.com/website-design-examples/coffee/kettlerow)
- **Animaciones ligadas al desplazamiento:**
  - [WebKit: guía de animaciones ligadas al desplazamiento](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
- **Documentos del repositorio:**
  - `docs/FICHA_CAFE.md`;
  - `docs/SEGUIMIENTO.md`;
  - `docs/ESTADO_V4.12.0.md` (respaldo de Archivo).
