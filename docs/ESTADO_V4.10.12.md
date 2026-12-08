# Estado de V4.10.12 · Psicólogo

8 de diciembre de 2026. Segunda entrega de Psicólogo, en tres partes en la vuelta de mejoras (DEC-043), a pedido de Ian: que «Respira conmigo» sea lo más legítimo posible, que el cambio de tema deje de ser plano y que los tiempos de transición y de retención tengan fundamento. Rama `claude/psicologo-v4.10.12`, que sale de `main` (con V4.10.11 integrada, #106).

**Versión:** el paquete pasa a 4.12.10. Patio 12 pasa a V4.10.13.

## Construido

### Investigación (DEC-045)

- `docs/INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md`, con sus fuentes:
  - respiración cuadrada (Cleveland Clinic; Balban et al., 2023);
  - respiración lenta a unas 6 por minuto;
  - suspiro cíclico;
  - respiración contada del NHS;
  - cuánto sostener la respiración sin riesgo;
  - tiempos de interfaz (NN/g y Material Design);
  - cuánto tiempo necesita una etiqueta para leerse.
- La regla queda para todas las demos: todo dato de salud, dinero, ley o seguridad cita su fuente.

### «Respira conmigo» con dos ritmos

- **«Exhalación larga»** (predeterminado): 4 s al inhalar y 6 s al exhalar, seis veces, 60 s. Son 6 respiraciones por minuto, la respiración lenta con más estudios a favor.
- **«Cuadrada»:** inhala, sostén, exhala y pausa, 4 s cada uno, cuatro veces, 64 s. Es la que Ian describió («de cuatro tiempos»).
- Se elige con dos botones de opción («Ritmo»), bloqueados mientras corre. El estado anuncia la fase y la vuelta: «Sostén. Respiración 1 de 4.».
- **Figura:** al sostener (pulmones llenos) y en la pausa (vacíos), el disco se queda quieto y el anillo se marca con el color del tema, para que se vea que el tiempo corre.
- **Aviso:** «Por la nariz si puedes y sin forzar: si te mareas o te falta el aire, cambia a la exhalación larga o vuelve a tu respiración normal.»
- Los textos de Sala y Cuaderno ya no fijan los segundos, porque ahora dependen del ritmo. Cuaderno dejó de decir «Sigue la línea», que no correspondía a su figura.
- **No se incluyó el suspiro cíclico:** sus dos inhalaciones seguidas no caben en un conteo por segundos sin confundir.

### Cambio de tema en tres tiempos

- Antes duraba 560 ms con el mismo fundido en los tres temas, y el nombre apenas se alcanzaba a leer. Ahora son 1.2 s:
  1. **Cubre (450 ms):** revelado circular (`clip-path: circle()`) que se abre desde la paleta del encabezado hasta la esquina más lejana. El nombre entra a los 150 ms con sus letras juntándose («tracking in»).
  2. **Sostiene (300 ms):** debajo del velo se monta el tema nuevo y la página vuelve arriba. El nombre queda a la vista unos 600 ms en total.
  3. **Descubre (450 ms):** en Sala la luz se aclara (fundido, con el nombre que crece apenas); en Neblina la bruma se levanta de abajo hacia arriba (`mask-image`); en Cuaderno la hoja rayada se va hacia arriba, inclinada, con la curva de salida de Material.
- El origen se calcula en `SelectorTema.jsx` (la paleta, o la opción tocada si la paleta no se ve) y viaja como `--velo-x`, `--velo-y` y `--velo-r`.
- **Por qué no View Transitions:** el velo funciona igual en Firefox y Safari, y monta el tema nuevo oculto desde arriba, que era la razón del velo (DEC-025).
- Con movimiento reducido, sin velo, como antes.

### Neblina: la lámpara fuera del párrafo

- En «Un minuto para ti», a 1440 px la lámpara de la foto quedaba detrás de «Tú decides cuándo…». La auditoría de encimados no lo detecta porque la foto es un fondo.
- Desde 900 px la foto se amplía 1.5 veces desde la izquierda y la lámpara asoma en el borde derecho; el párrafo llega hasta 30em. En lo angosto se muestra la parte izquierda de la foto, solo muro. Revisado en capturas a 390, 1024 y 1440 px.

### Segunda parte: lo que quedaba sin decisión de Ian («Terminar Psicólogo», 8/12/2026)

**Sala con luz**

- **Retrato más bajo en el teléfono:** 4:3 en lugar de cuadrado. El arco sigue siendo medio círculo (`border-radius: 50% 50% 20px 20px / 66.7% 66.7% 20px 20px`). A 390 px, el título y «Agenda una llamada de 15 minutos» quedan en la primera pantalla.
- **Grano de papel:** ruido fractal de SVG (`feTurbulence`) en un mosaico de 160 px, casi invisible (opacidad de 0 a 0.1 según el ruido). Va en el fondo de la página y en las bandas de papel.
- **Divisores orgánicos:** las bandas de papel («¿Te suena…?») ya no tienen esquinas redondeadas arriba. Llevan una onda arriba y otra abajo (`::before` y `::after` con un SVG estirado).
- **Gradación de color:** las fotos un poco más cálidas (`sepia(0.08) saturate(1.05)`), para que se vean de la misma casa.
- **Foto de «Tu primera sesión»:** se descubre de abajo hacia arriba al entrar la banda (revelado con `clip-path`, 700 ms).
- **Respira:** el disco es una luz cálida con halo que crece y se encoge con él.

**Neblina**

- **Fotos de las pausas:** el borde de arriba se funde con la página (`mask-image`), como si salieran de la bruma.
- **Respira:** el disco es bruma: difuso (14 px) en reposo y al exhalar, nítido al inhalar y al sostener.
- Las curvas de nivel ya existían (V4.10.5), así que no se agregaron otras.

**Cuaderno**

- **Marcatexto solo en la palabra clave** (`<mark>`), como se marca un apunte: «¿Te suena **esto**?», «Cómo **trabajo**», «Así es tu **primera sesión**». Si la palabra se parte en dos líneas, cada una lleva su trazo (`box-decoration-break: clone`).
- **Un dibujo de línea por sección**, bajo la nota al margen (`components/Dibujo.jsx`): globos de conversación, un camino con banderín, un libro, un recibo, un calendario, una computadora, viento, dos trazos que se encuentran, una taza, un signo de interrogación y un sobre.
  - Se trazan al entrar la sección, un trazo tras otro (600 ms cada uno, 120 ms entre el inicio de uno y el del siguiente).
  - Son decorativos (`aria-hidden`) y no se muestran en el teléfono, donde la nota al margen pasa debajo del título.
  - La investigación de diseño los pedía desde V4.10.2.
- **La nota adhesiva «se pega»:** llega levantada y girada y se asienta con un rebote leve (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
- **Foto de la mesa:** se descubre de izquierda a derecha, como la nota al margen.

**En los tres temas**

- **Confirmación del formulario:** entra con suavidad y traza una palomita (primero el círculo, luego la marca).
  - Arreglo de paso: decía «por whatsapp» en minúsculas; ahora dice «por WhatsApp».
- **Anillo de foco:** llega desde un poco más afuera y se ajusta en 120 ms, con el color de cada tema.
- `text-wrap: pretty` ya estaba en párrafos y listas (y `balance` en los títulos), así que no hizo falta.

**Con movimiento reducido,** todo lo nuevo aparece quieto y completo:
- los dibujos ya trazados;
- la nota en su lugar;
- las fotos descubiertas;
- la palomita dibujada;
- el foco sin animación.

### Tercera parte: lo que Ian aprobó (8/12/2026)

Respuesta de Ian: «Podemos meter ilustraciones y mantener imágenes de personas reales al mismo tiempo, pero no vamos a reemplazar una por la otra. En cuanto al arco e instalar fonttools, puedes hacerlo.»

**El arco que se abre (Sala con luz)**

- Referencia: la portada de Sundets Klinker (`14_Sitios_de_referencia.md`), donde la foto empieza en arco y crece al bajar.
- Aquí es una animación ligada al desplazamiento («scroll-driven animation», `animation-timeline: scroll(root)`). En los primeros 60vh de la página, el medio círculo de arriba se aplana hasta esquinas de 24 px y el retrato crece un 4 % desde abajo, como una ventana que se abre. Al volver arriba se cierra.
- Se anima la propiedad `scale` y no `transform`, para no pisar el gesto de carga («p-asienta»). No hay fundido, así que el retrato sigue contando como elemento principal desde el primer cuadro.
- Solo con `@supports (animation-timeline: scroll())` y sin movimiento reducido. En Firefox, que todavía no lo tiene, el arco queda quieto, como antes.

**Ilustraciones junto a las fotos (Sala y Neblina)**

- Las fotos de personas siguen todas en su lugar. Se suman tres ilustraciones pequeñas («spot illustrations») en «Cómo trabajo», la sección que era solo texto:
  - dos sillones frente a frente con una planta («En la sesión»);
  - una libreta con una tarea marcada y un lápiz («Entre sesiones»);
  - un sendero que sube hacia el sol («A lo largo del proceso»).
- Es el mismo dibujo (`components/Dibujo.jsx`), con el estilo de cada tema:
  - **Sala:** una mancha durazno detrás (`--p-destacada`), con forma orgánica distinta en cada una, y el trazo en terracota. La mancha entra con un rebote leve y luego se trazan las líneas.
  - **Neblina:** línea fina azul petróleo, sin mancha, que se pierde hacia abajo en la bruma (`mask-image`). Se traza más despacio, con curva suave.
  - **Cuaderno** no las muestra: ya tiene un dibujo al margen en cada sección.
- Van dentro del `dt` de cada paso, ocultas a los lectores de pantalla, para que la lista de definiciones siga siendo válida. Cada paso empieza 150 ms (Sala) o 200 ms (Neblina) después del anterior.
- Con movimiento reducido aparecen dibujadas y quietas.

**Fuentes de Cuaderno recortadas con `fonttools`**

- `fonttools` 4.69.1 (con `brotli` 1.2.1 para el formato WOFF2) quedó instalado en el Python de la máquina. Sin costo. No es una dependencia del proyecto: solo se usó para generar los dos archivos.
- **Literata:** grosor limitado a 400–700 (`fontTools.varLib.instancer`), solo el latín del español y su puntuación, y sin las funciones tipográficas que la demo no usa (fracciones, cifras proporcionales). De 52.5 KB a 32.7 KB.
- **Caveat:** los mismos caracteres y sin sus alternativas contextuales (`calt`), que cambian la forma de una letra según sus vecinas. Revisado lado a lado: la diferencia solo se nota en letras repetidas («ll», «mmm») y no se ve al tamaño de las notas al margen. De 48.8 KB a 24.6 KB.
- Entre las dos: de 101 KB a 56 KB. Los nombres de archivo no cambian, así que la precarga de `portadas.js` sigue igual. Las métricas son las mismas, así que los respaldos medidos (`size-adjust`) siguen valiendo.
- Las dos fuentes tienen licencia SIL Open Font License sin nombre reservado, así que la versión recortada puede conservar su nombre.
- En el laboratorio, la carga de Cuaderno casi no cambia (mediana de 2.36 a 2.35 s): la portada la marca el retrato. Lo que se gana son 44 KB menos de descarga en cada visita con Cuaderno (`RENDIMIENTO.md`).

### Lo que queda de Psicólogo

- **Al final de la vuelta de mejoras, para todas las demos a la vez** (Ian, 8/12/2026): prerenderizar `/psicologo` (se estimó entre 0.3 y 0.6 s menos en la portada). Toca el proceso de compilación de todas las demos.
- Psicólogo queda terminado. Sigue Patio 12, como V4.10.13 (versión 4.12.11).

## Pruebas y documentos

- `tests/v41012-psicologo.test.jsx`, 15 pruebas:
  - los dos ritmos con sus fases, tiempos y vueltas;
  - el bloqueo mientras corre y el aviso;
  - los tres tiempos del velo y la despedida de cada tema;
  - la foto de Neblina en los dos anchos;
  - una palabra marcada y un dibujo por sección en Cuaderno;
  - el grano, las ondas y el retrato 4:3 de Sala;
  - la bruma de Neblina;
  - la palomita y «WhatsApp» en la confirmación;
  - el arco que se abre, solo donde el navegador puede y sin movimiento reducido;
  - una ilustración por paso de «Cómo trabajo» en los tres temas, decorativa y dentro del término;
  - el peso de las dos fuentes recortadas y el grosor de 400 a 700 de Literata.
- `scripts/verify-psicologo.mjs`, en «Velo, respiración y mapa»:
  - las fases del velo llegan en orden (cubre, sostiene y descubre);
  - el círculo nace en el centro de la paleta;
  - con el ritmo cuadrado, el disco se queda lleno al sostener y la elección queda bloqueada;
  - en «Subrayado de Cuaderno al entrar», el trazo va en la palabra marcada y el dibujo del margen está sin trazar antes de entrar y trazado después.
- Escenario nuevo, «Arco e ilustraciones de Sala», con y sin movimiento reducido:
  - el arco mide 260 px de radio arriba y 24 px después de bajar (con movimiento reducido sigue en 260);
  - las ilustraciones de «Cómo trabajo» están sin trazar antes de entrar y trazadas después, con su mancha visible.
- Documentos actualizados: `DECISIONES.md` (DEC-045), `FICHA_PSICOLOGO.md`, `TRAZABILIDAD.md` (RF-P14 y RF-P15), `RENDIMIENTO.md`, `SEGUIMIENTO.md`, `CLAUDE.md`, `README.md` y `CHANGELOG.md`.
