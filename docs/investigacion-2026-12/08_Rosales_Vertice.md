# 08 · Taller: Mecánica Rosales y Vértice (`/taller`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px en el tema Rosales (Vértice no lo capturé hoy; me apoyo en la ficha);
- `FICHA_TALLER.md`, `INVESTIGACION_TALLER.md`, `Handbook: research/sitios-por-giro/taller-referencias.md`, `RENDIMIENTO.md` y `SEGUIMIENTO.md`.

## 1. Estado actual

- **Versión:** V4.5.6. No ha pasado por la lista fija de V4.10.
- **Concepto:** dos talleres ficticios sobre la misma estructura, uno por tema:
  - **Rosales:**
    - familiar, colonia Revolución, desde 1989;
    - papel y sello;
    - consulta con folio y placas, sin cuenta.
  - **Vértice:**
    - multimarca, cuatro sucursales;
    - tablero de noche;
    - recolección, fotos y video del diagnóstico, autorización por WhatsApp y «Mi garaje».
- **Firma:**
  - el **tablero del auto**: «¿Qué luz se encendió?», con testigos que explican qué puede ser, si urge y cuánto cuesta revisarlo;
  - la **orden de servicio en papel** (NOM-174-SCFI-2007), con partidas en semáforo.
- **Rutas:** Inicio, Agendar, Consulta tu auto, Precios, Revisión de usados (Rosales), Hojalatería y seguros, Híbridos y Mi garaje (Vértice), y Créditos.
- **Código:** unas 7,100 líneas.
- **Carga:** `/taller` en **2.77 s**. **No cumple** la meta de 2.5 s; está registrado en `RENDIMIENTO.md` y en el plan.
- **La ficha prohíbe:** franjas de peligro, llamas y cromo, autos deportivos de stock, cupones con cuenta regresiva, urgencia falsa, **imágenes generadas con IA**.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Escritorio, Rosales | «Te decimos qué tiene tu auto antes de tocarlo», con la foto de un taller con un auto clásico rojo a la derecha. Abajo, «¿Qué luz se encendió?» con los testigos en fila. Clara y con promesa concreta |
| Teléfono | Titular, párrafo y dos botones en la primera pantalla; la foto debajo. **Barra fija abajo** con Llamar, WhatsApp y Agendar: es lo que un cliente con el auto descompuesto necesita |
| Selector de tema | Dos círculos de color sobre la foto, abajo a la derecha. Aquí molesta menos, pero tampoco dice qué hace |

## 2. Diagnóstico

### Fortalezas

- **La mejor promesa de valor del portafolio:** «antes de tocarlo». Responde al miedo principal de quien lleva su auto al taller: que le cobren de más.
- **El tablero resuelve una pregunta real** con un gesto que todos conocen.
- **Dos negocios en una demo** muestran que la misma estructura sirve al taller de la esquina y a la cadena.

### Debilidades

1. **Carga de 2.77 s.** El elemento principal casi seguro es la foto del taller.
2. **Transición entre Rosales y Vértice pendiente** (DEC-025: Taller sí lleva velo, porque cambian las páginas disponibles).
3. **Mapa compartido pendiente.**
4. **La consulta del auto puede ir más lejos.** Ya muestra etapas y presupuesto por partida con visto bueno. La práctica del sector (inspección digital del vehículo) es más rica:
   - fotos y video por hallazgo;
   - fotos de lo que está **bien**, no solo de lo malo;
   - aprobación por partida;
   - registro con fecha y hora.

## 3. Referentes del giro

**Inspección digital del vehículo (DVI)**, según proveedores de software para talleres (Tekmetric, AutoFlow, Shopmonkey; venden ese software y sus cifras son orientativas):
- **Fotos y video:**
  - mandar de 6 a 8 fotos o videos por inspección se asocia a órdenes de mayor monto;
  - hay talleres que mandan de 20 a 25.
- **Fotos de piezas en buen estado:** los clientes las quieren y generan confianza.
- **Enlace por mensaje para aprobar:**
  - el cliente aprueba desde el teléfono, a veces en menos de un minuto tras ver las fotos;
  - responden más rápido a un mensaje que a una llamada.
- **Registro:** cada mensaje deja constancia con fecha, hora y si el cliente lo vio.

**Anclas que ya usa la ficha:**
- Christian Brothers: tono de vecino;
- MAEE: precios visibles y WhatsApp;
- Pro-Tek: costo de diagnóstico publicado;
- Firestone y Honest-1: «Mi garaje».

## 4. Mejoras propuestas

### 4.1 Carga: de 2.77 a 2.5 s o menos (obligatorio, punto 13)

1. **Identificar el elemento principal** con `audit:cwv` en los dos temas y en el teléfono.
2. **Si es la foto:**
   - tamaño intermedio (como `bosque-niebla-1200.webp` de Neblina);
   - precarga por ruta exacta en `rutasDemo.js`;
   - nunca fundirla al cargar.
3. **Vértice oscurece la foto con un filtro** (`saturate(.7) brightness(.85)`). Si se hornea el filtro en un WebP aparte, el navegador no tiene que aplicarlo, aunque el efecto en el LCP es pequeño. Medir antes de hacerlo.
4. **Revisar que los íconos de los testigos sean SVG en línea** y no imágenes que compitan.

### 4.2 Transición Rosales ↔ Vértice (pendiente del plan)

- **Velo con el nombre del taller nuevo y vuelta arriba,** como en Psicólogo (DEC-025).
- **Con React 19.3** (`Handbook: research/medios/herramientas-demos-web.md`, 2.1) se puede hacer con `<ViewTransition>`:
  - el logotipo de un taller se transforma en el del otro;
  - el resto, con un fundido.
  - Pide subir React (se pregunta).
- **Sin subir React:** el mismo velo de Psicólogo, ya probado.

### 4.3 «Consulta tu auto» como inspección digital (la mejora con más valor)

| Pieza | Qué hace | Tamaño |
| --- | --- | --- |
| Hallazgo con fotos | Cada partida del presupuesto con 2 o 3 fotos (Wikimedia, recortadas, sin placas) y una nota del mecánico | Medio |
| Lo que está bien | Una sección verde: «Revisamos y está bien: frenos traseros, suspensión, luces», con su foto | Pequeño |
| Semáforo | Ya existe; cada partida se aprueba o se pospone sola, y el total se recalcula | Pequeño, si no está |
| Video corto | Un clip de 5 a 8 s de un ruido o una fuga (Commons). Se carga solo al tocarlo | Pequeño |
| Registro | «Enviado 10:42 · Visto 10:44 · Aprobado 10:45», con la hora simulada | Pequeño |
| Imprimir orden | Hoja de estilos de impresión para la orden NOM-174 | Pequeño |

- **Rosales:** se queda con «sin cuenta, folio y placas».
- **Vértice:** lo integra a «Mi garaje».

### 4.4 Tablero con más vida

**Ya hay:** el testigo se enciende con un destello de 240 ms.

**Propuestas:**
- **Testigo que parpadea como en un tablero real** cuando la falla es urgente (presión de aceite, temperatura):
  - parpadeo a 1 Hz, dos ciclos y se queda encendido;
  - **nunca** un parpadeo continuo (WCAG 2.3.1 y la regla de no moverse solo);
  - con movimiento reducido, solo color.
- **Vértice, de noche:** el ícono gana un halo suave al encenderse. Solo en Vértice; en Rosales sería brillo decorativo, que la ficha prohíbe.
- **Íconos que cambian de forma** (por ejemplo, el ícono de motor pasa a una llave): GSAP MorphSVG lo haría. **No vale una dependencia** solo para esto.

### 4.5 Mapa compartido (punto 5)

Pasar los dos mapas a `mapaBase.js`:
- Rosales en estilo claro con ficha fija;
- Vértice en estilo oscuro con lista.

Es lo mismo que en Brío; conviene hacerlo con la misma técnica en las dos entregas.

### 4.6 Cita

- `.ics` al confirmar.
- Para Vértice, la hora de recolección.
- Para Rosales, la hora de llegada y «trae tu tarjeta de circulación».

## 5. ¿Empezar de cero?

**No.** La promesa, el tablero y la orden son sólidos. Lo que falta es carga, transición, mapa y profundizar la consulta.

**Alternativa considerada:** separar Rosales y Vértice en dos demos.
- **Pro:** cada una más clara.
- **Contra:** se pierde la demostración de que una estructura sirve a dos negocios, y se duplica el mantenimiento.

Se descarta.

## 6. Orden sugerido

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Medir y bajar la carga a 2.5 s o menos en los dos temas (4.1) | Pequeño o medio | Sin costo |
| 2 | Lista fija completa | Medio o grande | Sin costo |
| 3 | Transición entre talleres (4.2) | Pequeño | Sin costo |
| 4 | Mapa compartido (4.5) | Pequeño | Sin costo |
| 5 | Consulta como inspección digital (4.3) | Medio | Sin costo |
| 6 | Testigos con parpadeo de tablero y `.ics` (4.4, 4.6) | Pequeño | Sin costo |

## Fuentes

- **Inspección digital del vehículo (proveedores de software para talleres):**
  - [Tekmetric: inspecciones digitales](https://www.tekmetric.com/post/digital-vehicle-inspections-enhance-your-customer-experience)
  - [Tekmetric: 7 funciones de un DVI](https://www.tekmetric.com/post/7-features-dvis)
  - [Tekmetric: más órdenes cerradas](https://www.tekmetric.com/post/close-more-repairs-orders-features)
  - [AutoFlow: preguntas frecuentes de DVI](https://autoflow.com/digital-vehicle-inspection/faq)
  - [Tire Review: el DVI y la confianza](https://www.tirereview.com/digital-vehicle-inspection-shop-trust/)
  - [Guideflow: software de inspección (julio de 2026)](https://www.guideflow.com/blog/vehicle-inspection-software)
- **Documentos del repositorio:**
  - `docs/FICHA_TALLER.md`;
  - `docs/RENDIMIENTO.md`;
  - `docs/SEGUIMIENTO.md`.
