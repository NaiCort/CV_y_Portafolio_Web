# 07 · Brío, club de entrenamiento (`/gimnasio`, temas Cobalto y Distrito)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px en Cobalto (Distrito no lo capturé hoy; me apoyo en la ficha);
- `FICHA_GIMNASIO.md`, `Handbook: research/sitios-por-giro/gimnasio.md`, `RENDIMIENTO.md` y `SEGUIMIENTO.md`.

**Es la entrega que sigue a Ladera.**

## 1. Estado actual

- **Versión:** V4.4.8. No ha pasado por la lista fija de V4.10.
- **Concepto:**
  - club con **cinco sucursales** en Xalapa, cada una junto a un espacio público real (Parque Juárez, Los Lagos, Macuiltépetl, Los Tecajetes, Parque Natura);
  - una membresía abre todas;
  - clases, coaches de planta, área de socio y tienda.
- **Firma:** el **disco de pesas** (azul de 20 kg), que gira al desplazarse.
- **Tres caracteres en una marca:**
  1. portada y planes, claros;
  2. sucursales y clases, franja oscura con mapa y video en blanco y negro;
  3. socio, aspecto de app con teléfono.
- **Temas:** Cobalto (gis, hule y cobalto) y Distrito (carbón, hueso y terracota). Una estructura, dos paletas.
- **Tipografía:** Anybody con eje de ancho de 50 a 150 %, y Public Sans.
- **Video:** clips de Wikimedia Commons en las tarjetas de clase, que se activan al pasar el cursor o al tocar. Nunca arrancan solos ni van en la portada.
- **Coaches sin foto** (fichas tipográficas) y **tienda con dibujos de línea propios**.
- **Socio:** pase QR que se renueva cada 30 s, aforo actualizado.
- **Rutas:** alta, carrito, clases, coaches, créditos, planes, primera visita, socio, tienda y ficha de producto.
- **Código:** unas 8,800 líneas.
- **Carga:** `/gimnasio` en 2.17 s (V4.10.6, una corrida). Nunca se midió en el tema Distrito.
- **La ficha prohíbe:** cuentas regresivas, urgencia falsa, neón, degradados, cuerpos de banco de imágenes, tres tarjetas iguales con ícono, carruseles automáticos, **imágenes generadas con IA**.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Escritorio | «Entrena en las cinco.» en Anybody extendida y angosta, con el disco enorme a la derecha y texto curvo «Brío · 20 kg · un solo club · cinco sucursales». Abajo, una barra «Ahora mismo» con el estado de cada sucursal. **Es la portada con más carácter del portafolio** |
| Teléfono | Titular, párrafo y dos botones en la primera pantalla. El disco asoma abajo, cortado (intencional). **El selector de tema flota encima del disco** y se confunde con él (dos círculos de color sobre un círculo) |
| Barra «Ahora mismo» | A 1440 px, las seis columnas caben justas; el selector de tema queda pegado a la última («Natura»). Revisar con `audit:encimados` |

## 2. Diagnóstico

### Fortalezas

- **Firma memorable.** El disco funciona como logotipo, marco y color. El anclaje en Phive (objeto propio como firma) se nota.
- **Decisiones honestas:**
  - coaches sin foto, para no presentar a desconocidos como coaches;
  - video que no arranca solo;
  - nada de urgencia falsa.

  Es mejor que muchos sitios reales de gimnasios.
- **Área de socio con pase QR renovable:** es la función que más usa un socio real («en la fila del torniquete», como dice la escena de uso).

### Debilidades

1. **La lista fija completa está pendiente**, más el mapa al motor compartido (`mapaBase.js`). Está en `SEGUIMIENTO.md`.
2. **Selector de tema sobre el disco en el teléfono.** Es el mismo problema que en Psicólogo: una pieza de demostración que compite con la firma.
3. **El tema Distrito nunca se midió** (carga ni encimados). La lección de V4.10.5 es medir cada tema.
4. **Reserva de clase:**
   - revisar si muestra cupo, lista de espera y política de cancelación;
   - las guías del sector recomiendan definir ventanas de reserva (por ejemplo, 7 días antes) y avisos de cancelación (por ejemplo, 4 horas).

## 3. Referentes del giro

- **Guías de software de gimnasios 2026** (Glofox, Gymdesk, Wodify, Exercise.com; venden software):
  - disponibilidad de clases en tiempo real en el sitio;
  - la clase de prueba como primera acción, a la vista;
  - pago dentro de la reserva;
  - todo pensado para el teléfono;
  - políticas de reserva claras;
  - recordatorios automáticos.
  - Lista de ejemplos 2026 en Gymdesk: «17 Best Gym & Fitness Website Examples».
- **Investigación propia previa** (`Handbook: research/sitios-por-giro/gimnasio.md`):
  - marcas reales: Smart Fit, Sports World, Orangetheory, Equinox, Barry's, Gymbox y otras;
  - las 13 referencias de Awwwards que eligió Ian.

## 4. Mejoras propuestas

### 4.1 Lista fija de V4.10 (obligatorio)

Lo específico de Brío:
- **Punto 4 (respaldos):** Anybody es variable en ancho (50 a 150 %). Un solo respaldo no sirve para todos los anchos; hacen falta respaldos por ancho de uso, como hizo Celosía con Archivo extendida al 118 %:
  - portada a 112–150 %;
  - sucursales a 55–80 %;
  - socio al 90 %.
- **Punto 5 (mapa compartido):** pasar el mapa de sucursales a `mapaBase.js` y `estiloMapa.js` (estilo oscuro sobre la base compartida).
- **Punto 11 (transición):** la ficha dice que los temas de Brío no cambian la estructura (DEC-025: «Brío no»). Se mantiene sin velo.
- **Punto 12:** medir los **dos** temas con `DEMO_STORAGE=brio-tema-v1=distrito`.
- **Punto 13:** clips de video por debajo de 800 KB (meta de la ficha). Comprobar cada uno con ffprobe.

### 4.2 Selector de tema (alta, pequeño)

La misma solución que en Psicólogo (`04_Psicologo.md`, 4.2):
- en el teléfono, plegado a un solo botón o movido a la barra de demo;
- que no flote sobre el disco.

### 4.3 Reserva de clase completa

| Pieza | Qué hace | Tamaño |
| --- | --- | --- |
| Cupo visible | «8 de 20 lugares» en cada clase, con transición corta (la ficha ya la prevé para el aforo) | Pequeño |
| Lista de espera | Si está llena, «Avísame si se libera»: un estado más del flujo | Pequeño |
| Política clara | «Reserva hasta 7 días antes · cancela sin costo hasta 4 h antes», en una línea | Mínimo |
| `.ics` | Añadir la clase al calendario al confirmar | Pequeño |
| Pase del día | La clase reservada aparece en el pase QR del socio | Pequeño |

### 4.4 Área de socio más «app»

- **Pantalla encendida:** Wake Lock mientras el pase está abierto, para que no se apague en el torniquete. Sin dependencias.
- **Vibración corta** (`navigator.vibrate`, solo Android) cuando el pase se renueva o se registra la entrada simulada.
- **Instalable (PWA):**
  - que el pase abra sin conexión;
  - requiere `vite-plugin-pwa` (MIT, nuevo: se pregunta);
  - riesgo de caché vieja en un sitio con muchas demos: limitar el *service worker* a `/gimnasio/socio`.
  - Es la única demo donde la PWA tiene sentido claro.
- **Historial del socio:** visitas del mes en una tira (no una gráfica de barras genérica).
  - Puede ser una fila de discos pequeños, uno por visita.
  - Es la firma reutilizada con sentido.

### 4.5 Movimiento

**Ya hay:**
- el disco gira con el desplazamiento;
- el pase se renueva con cuenta visible;
- los planes se apilan en el teléfono;
- el aforo tiene transición.

**Propuestas:**
1. **El disco con CSS (`animation-timeline: scroll()`)** si hoy gira con JavaScript: el mismo efecto sin trabajo en el hilo principal. Con `@supports` y movimiento reducido. Revisar el código actual antes.
2. **Elegir plan:** el disco «carga» peso según el plan (básico 10 kg, intermedio 15 kg, premium 20 kg): se añaden discos al costado. Es un momento propio, no una animación genérica.
3. **«Ahora mismo»:** el aforo de cada sucursal como una barra que se llena con transición de 300 ms al actualizarse; sin parpadeo.
4. **3D: no hace falta.** El disco en SVG ya funciona y pesa poco. Un render de Blender serviría solo para la tienda, como objeto de producto, y la ficha ya decidió dibujos de línea.

### 4.6 Imágenes y video

- **Generación con IA: prohibida** por la ficha.
- Los clips de Wikimedia se quedan. Si se necesitan más:
  - buscar en Commons (dominio público, CC0, CC BY, CC BY-SA);
  - o grabar clips propios con permiso, sin rostros reconocibles.
- **Video de portada:** la ficha lo excluye a propósito (la carga inicial). Se mantiene.

## 5. ¿Empezar de cero?

**No.** Brío tiene la mejor firma visual del portafolio. Lo que le falta es la lista fija y completar la reserva.

**Alternativa considerada:** un estudio boutique de un solo local (por ejemplo, pilates o box), más cercano al cliente probable de Ian que una cadena de cinco sucursales.
- Se puede mostrar **como un tercer tema**: «Brío Estudio», una sucursal, sin mapa.
- Pero cambiaría la estructura, contra DEC-025.
- **Recomendación:** no. Si se quiere otro gimnasio, que sea otra demo.

## 6. Orden sugerido

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Medir los dos temas (LCP, CLS, encimados) | Pequeño | Sin costo |
| 2 | Lista fija completa, con respaldos por ancho de Anybody y el mapa compartido (4.1) | Medio o grande | Sin costo |
| 3 | Selector de tema fuera del disco (4.2) | Pequeño | Sin costo |
| 4 | Reserva con cupo, lista de espera, política y `.ics` (4.3) | Pequeño o medio | Sin costo |
| 5 | El disco «carga» peso según el plan (4.5) | Pequeño | Sin costo |
| 6 | Wake Lock, vibración e historial de socio (4.4) | Pequeño | Sin costo |
| 7 | PWA del pase (4.4) | Medio | Sin costo, previa aprobación de la dependencia |

## Fuentes

- **Guías de software de gimnasios (2026):**
  - [Gymdesk: 17 mejores sitios de gimnasio (2026)](https://gymdesk.com/blog/9-gym-website-ideas-what-makes-a-good-gym-website)
  - [Glofox: cómo hacer un gran sitio de gimnasio](https://www.glofox.com/blog/how-to-create-a-great-gym-website-right-now/)
  - [Glofox: apps de reserva de clases (2026)](https://www.glofox.com/blog/fitness-class-booking-app/)
  - [Exercise.com: software de reservas](https://exercise.com/grow/best-gym-booking-software)
  - [Wodify: ejemplos de sitios](https://www.wodify.com/blog/gym-and-martial-arts-website-examples-to-inspire-you)
- **Documentos del repositorio:**
  - `docs/FICHA_GIMNASIO.md`;
  - `docs/RENDIMIENTO.md`;
  - `docs/SEGUIMIENTO.md`.
