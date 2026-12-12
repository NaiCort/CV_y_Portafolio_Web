# 05 · Patio 12 (restaurante, `/restaurante`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px;
- `FICHA_RESTAURANTE.md`, `RECURSOS_RESTAURANTE.md`, `MAPA_RESTAURANTE.md` y `LOCALES_V4.2.5.md`;
- `RENDIMIENTO.md`.

## 1. Estado actual

- **Versión:** V4.2.5 en el catálogo, con la lista fija completa en V4.10.6 (pull request #93). Es la otra demo modelo (DEC-027).
- **Concepto:**
  - «Cocina de barrio», una cadena ficticia de 16 locales en México y Estados Unidos;
  - amarillo de toldo, verde de pizarrón, papel crema;
  - Bitter y DM Sans;
  - sello «12».
- **Rutas:** Inicio, La carta, Locales, ficha de cada local, Conócenos, Tu pedido y Seguimiento.
- **Diálogos:** modalidad, local, personalización, reserva, perfil de ejemplo, WhatsApp de ejemplo y privacidad.
- **Código:** unas 10,000 líneas; es la segunda demo más grande.
- **Carga (V4.10.6):**
  - Inicio, de 2.18 a 2.20 s (foto de la pasta, precargada);
  - Carta, de 1.87 a 1.97 s;
  - Conócenos, de 2.24 a 2.32 s (bajó de 4.39 s);
  - CLS en 0.000 en todas.
- **Imágenes:** 46 fotos con versión de 480 px. Recorrer la carta completa en el teléfono baja 887 KB en lugar de 2.8 MB.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Escritorio | Portada partida: amarillo con titular «Buen comer. Sin prisa.» a la izquierda y la pasta a la derecha; franja verde con frases. Clara y con carácter |
| Teléfono, primera pantalla | Antes del titular hay **cuatro barras**: aviso de demo (44 px), cabecera con logo, carrito y menú (~90 px), barra «Local simulado · CDMX · Chapultepec · Cambiar local» y la fila «Elige tu plan · Cambiar modalidad · Mi perfil · demo». El titular empieza hacia los 280 px de 844, y la foto de la pasta queda **debajo del pliegue** |
| Botones de la portada | Parecían tardar más de 7 s en aparecer, pero era el panel del navegador oculto (página en segundo plano). Con la página visible, la animación dura 330 ms. **No es un fallo** |

## 2. Diagnóstico

### Fortalezas

- Identidad fuerte y reconocible (sello, franja verde, Bitter apretada).
- **Flujo completo de pedido:** modalidad, local, personalización, pedido, seguimiento con estados y QR. Pocos portafolios tienen un pedido con seguimiento.
- Disciplina de carga: precarga por ruta exacta, fotos en dos tamaños.

### Debilidades

1. **Demasiado «cromo» en el teléfono antes de la oferta.** Las guías del sector (DoorDash, Owner, Chowly, BeyondMenu, todas con interés comercial) coinciden en que:
   - la mayoría de los pedidos son desde el teléfono;
   - el botón de pedir debe ser imposible de no ver;
   - cada sitio debe tener **un** objetivo principal.

   Hoy el visitante ve tres controles de configuración («Cambiar local», «Elige tu plan», «Cambiar modalidad») antes de ver comida.
2. **Escala del concepto:**
   - 16 locales en dos países es impresionante, pero se aleja del cliente probable de Ian (una fonda o restaurante de uno a tres locales en Xalapa);
   - el selector de local domina la experiencia.
3. **Las fotos son de stock.** Bien elegidas y con créditos, pero un restaurante real tendría fotos propias, y hoy el cliente no ve cómo se verían las suyas. Es una limitación honesta de una demo, no un error.

## 3. Referentes del giro

- **Ordenar es el trabajo principal del sitio** (Chowly): el sitio de un restaurante se juzga hoy por si el pedido se completa, no por lo bonito.
- **Velocidad en el teléfono:** DoorDash dice que los sitios que cargan en menos de 2 segundos convierten mejor. Patio 12 está en 2.2 s.
- **Carta pensada para pedir:**
  - precios claros;
  - categorías lógicas;
  - nada que haga dudar.
- **Horario, teléfono y dirección** en la cabecera o el pie, con teléfono que se toca para llamar.
- **Pedido directo frente a plataformas:**
  - las plataformas cobran comisión (Chowly habla de hasta 30 %);
  - es el argumento de venta de un sitio propio.
  - Cifras de proveedores, no de estudios independientes.

## 4. Mejoras propuestas

### 4.1 Primera pantalla del teléfono: comida y «Pedir» primero (alta)

- **Juntar las barras de configuración en una sola línea compacta:**
  - «[ícono de ubicación] Chapultepec · Para llevar ▾», con el ícono `MapPin` de Lucide (la ficha prohíbe emojis como íconos);
  - al tocarla, se abre el diálogo de local y modalidad que ya existe.
- **«Mi perfil · demo» y «Elige tu plan»** se mueven al menú.
- **Foto de la pasta más arriba:** la ficha pide que la foto «asome en la primera pantalla», lo que ya justificó su precarga en V4.10.6. Medir el LCP: el elemento principal puede cambiar (lección de V4.10.6).
- **Tamaño:** pequeño o medio. **Costo:** sin costo.

### 4.2 Funciones que ganan pedidos

| Función | Qué hace | Tamaño |
| --- | --- | --- |
| **Pedir lo mismo de la vez pasada** | El perfil de ejemplo ya guarda pedidos; un botón «repetir» en Inicio | Pequeño |
| **Filtros de la carta** (vegetariano, sin gluten, picante, alérgenos) | Hoy hay nutrientes en plegables; un filtro arriba de la carta | Pequeño o medio |
| **«Pide desde tu mesa»** | Un QR en la mesa abre la carta con la mesa ya puesta; el pedido llega «a la cocina» simulada. `qrcode` ya está instalado | Medio |
| **Tiempo estimado por local y por hora** | «Listo en 18 min» según la hora simulada | Pequeño |
| **Combinaciones sugeridas** | «Va bien con…» en la personalización, sin presión (una sola sugerencia) | Pequeño |

### 4.3 Reserva más completa

Revisar que la reserva tenga:
- número de personas;
- horarios disponibles visibles (no un campo de hora libre);
- nota para ocasión especial;
- `.ics` al confirmar (`Handbook: research/medios/herramientas-demos-web.md`, sección 6).

### 4.4 Movimiento (dentro de «servir la mesa»)

- **Ya hay:** sello estampado, foto que se asienta, entradas desde 0.95 y el contador que salta.
- **Propuestas:**
  - **Agregar al pedido:** la foto del plato vuela un poco hacia el carrito, como un plato que se sirve. Con View Transitions, `view-transition-name` en la foto, sin biblioteca. Con movimiento reducido, solo el contador. Cuidar que no sea un efecto «de tienda en línea» genérico.
  - **Seguimiento:** la barra de estados avanza con un trazo que se dibuja entre estados.
  - **La carta:** al cambiar de categoría, los platos se reacomodan con la técnica FLIP. Motion `layout` ya lo hace.
- **Nada continuo ni que arranque solo** (regla de V4.2.4).

### 4.5 Imágenes

- **Revisar plato por plato** que la foto corresponda al nombre y a los ingredientes. La ficha prohíbe fotos que cambian al quitar ingredientes, pero no fotos que no corresponden de origen.
- **Si se aprueba la generación local** (`Handbook: research/medios/herramientas-demos-web.md`, 4.2):
  - los platos que no tengan una foto de stock que coincida se pueden generar con un modelo Apache 2.0;
  - se marcan «imagen generada» en créditos;
  - nunca personas.

### 4.6 Rendimiento

- Inicio está en 2.2 s, con buen margen.
- Si 4.1 sube la foto, volver a medir.
- **Carta:** `content-visibility: auto` en las secciones de abajo, para que el teléfono no dibuje los 46 platos de golpe.

## 5. ¿Empezar de cero?

**Alternativa: «Comida corrida» de un solo local.**

- Una fonda de Xalapa con **menú del día** que cambia cada día:
  - sopa, arroz, guisado a elegir y agua;
  - precio fijo;
  - «se acabó» en vivo.
- Un **modo dueño** simulado (guardado en el navegador) donde el dueño actualiza el menú del día desde el teléfono en un minuto.
- El cliente ve el menú, pide para llevar o aparta su comida para las 2:30.

**Por qué:**
- es el cliente más probable de Ian;
- el «modo dueño» muestra algo que ninguna demo tiene hoy: el lado de quien administra;
- es menos código que una cadena de 16 locales.

**Contras:**
- Patio 12 ya está entregada, integrada y es demo modelo; rehacerla tira trabajo bueno;
- dos demos de restaurante pueden parecer repetidas.

**Recomendación:**
- mantener Patio 12 y aplicar 4.1 a 4.3;
- si Ian quiere una demo nueva de comida, «Comida corrida» sería la novena, o un modo de Patio 12: «Patio 12 · Xalapa Centro, menú del día».

## 6. Orden sugerido

| # | Mejora | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Primera pantalla del teléfono (4.1) | Pequeño o medio | Sin costo |
| 2 | Repetir pedido y filtros de la carta (4.2) | Pequeño | Sin costo |
| 3 | Reserva con horarios y `.ics` (4.3) | Pequeño | Sin costo |
| 4 | Plato que vuela al pedido, seguimiento dibujado (4.4) | Pequeño | Sin costo |
| 5 | Revisión plato por foto (4.5) | Pequeño | Sin costo |
| 6 | «Pide desde tu mesa» (4.2) | Medio | Sin costo |

## Fuentes

- **Guías del sector (proveedores de pedidos en línea, con interés comercial):**
  - [Chowly: 7 elementos de un sitio que convierte](https://chowly.com/resources/blogs/restaurant-website-design-7-elements-of-a-high-converting-restaurant-website/)
  - [DoorDash: sitio de restaurante que convierte en 2026](https://merchants.doordash.com/en-us/blog/building-restaurant-website)
  - [Owner: errores comunes de sitios de restaurante](https://www.owner.com/blog/common-restaurant-website-mistakes)
  - [Owner: mejores sitios de restaurante 2026](https://www.owner.com/blog/best-restaurant-websites)
  - [BeyondMenu: aumentar pedidos en línea (2026)](https://get.beyondmenu.com/blog/increase-online-orders-restaurants/)
- **Documentos del repositorio:**
  - `docs/FICHA_RESTAURANTE.md`;
  - `docs/RENDIMIENTO.md`.
