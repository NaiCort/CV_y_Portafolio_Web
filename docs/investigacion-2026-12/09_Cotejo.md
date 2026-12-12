# 09 · Cotejo, despacho contable (`/despacho`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px;
- `FICHA_DESPACHO.md`, `INVESTIGACION_DESPACHO.md`, `Handbook: research/sitios-por-giro/despacho-contable.md`, `Handbook: research/sitios-por-giro/despacho-referencias.md`, `PLAN_V4.8.md` y `SEGUIMIENTO.md`.

## 1. Estado actual

- **Versión:** V4.6.8. No ha pasado por la lista fija de V4.10.
- **Concepto:**
  - **cotejar** es comparar para confirmar que todo cuadra;
  - el sitio responde «¿cómo voy con el SAT?» sin que el cliente lo pregunte.
- **Objeto de firma:** el **expediente con semáforo**:
  - declaraciones;
  - opinión de cumplimiento 32-D;
  - buzón tributario;
  - previo del mes.
- **Portada editorial** (V4.6.7):
  - un libro mayor con renglones que se palomean solos en un canvas decorativo;
  - el título «Que todo cuadre antes del 17.» en Literata;
  - un panel de Xalapa que se aleja al desplazarse.
- **Sistema «libro mayor»** en toda la demo (V4.6.8).
- **Rutas:**
  - Inicio, Precios y cotización, Servicios, Diagnóstico (cinco preguntas);
  - Calendario fiscal;
  - Calculadoras (RESICO, aguinaldo, finiquito);
  - ¿Te dejaron de presentar?;
  - Tu expediente (perfil de ejemplo, aprobar el previo, solicitudes con fecha límite, recordatorio por WhatsApp);
  - Guías, y Créditos y privacidad.
  - El aviso ya contempla la ley de datos de 2025.
- **Código:** unas 5,900 líneas.
- **La ficha prohíbe:**
  - apretones de manos y gráficas que suben;
  - calculadoras como ilustración;
  - muros de logotipos y contadores de clientes;
  - morado, degradados y urgencia falsa.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Escritorio | El libro mayor con palomas (petróleo y ocre) detrás del titular enorme. Se lee como una hoja de trabajo contable. Editorial y sobrio |
| Teléfono | Titular, párrafo y dos botones («Cotizar en 24 horas» y «Escribir por WhatsApp») en la primera pantalla, con la barra fija Llamar, WhatsApp y Cotizar. Bien resuelto |
| Libro mayor en el teléfono | Las palomas y renglones arriba del título se ven a escala correcta; no compiten |

## 2. Diagnóstico

### Fortalezas

- **El contenido más útil del portafolio:**
  - calendario fiscal;
  - calculadoras;
  - diagnóstico;
  - guías;
  - regularización.

  Es lo que un despacho real usaría para atraer clientes por búsqueda.
- **Respeta los límites legales:**
  - nunca pide e.firma ni contraseña del SAT, y lo dice;
  - las calculadoras son orientativas.
- **La portada ya es «cuadrícula contable».** La idea de Ian (fondo tipo hoja de Excel) parte de una base que ya existe.

### Debilidades

1. **Lista fija pendiente.**
2. **La idea de la cuadrícula tipo Excel no está hecha.** Hoy el libro mayor solo está en la portada y en los encabezados.
3. **Calendario y calculadoras con fechas y tasas que caducan:**
   - cada año cambian las tablas de ISR, la UMA y los topes de RESICO;
   - una demo con tasas de 2025 en 2027 se ve abandonada.
   - Hace falta una fecha de vigencia visible y un lugar único para actualizarlas.
4. **El buzón tributario y el nuevo portal del SAT:**
   - el SAT estrenó una página principal con acceso personalizado; las credenciales no cambiaron, según Siempre al Día;
   - el portal sigue atendiendo un RFC por sesión, y por eso un despacho con muchos clientes necesita organizarlos aparte.
   - Ese dolor es un argumento de venta que la demo puede mostrar.

## 3. Referentes del giro

- **Anclas de la ficha:**
  - Siempre Contable: contadora al frente, reporte de ejemplo, cédula verificable;
  - RDC: gira tu régimen y el recibo cambia;
  - ARG: el proceso con fechas;
  - Heru: menú por régimen y calculadoras como entrada.
- **Tendencias 2026 en México** (blogs comerciales de software contable; verificar con el SAT):
  - el cumplimiento es más **preventivo y documental**;
  - el buzón tributario es obligatorio, y para habilitarlo se requieren correo y celular confirmados (sitio del SAT);
  - los despachos usan software multi-RFC en la nube.
- **Para la demo:** que el expediente muestre **«buzón habilitado y revisado esta semana»** como un renglón del semáforo (ya está «buzón tributario») con la fecha de la última revisión.

## 4. Mejoras propuestas

### 4.1 La cuadrícula tipo hoja de cálculo (idea de Ian)

Lo que propongo, en tres niveles, para que Ian elija:

1. **Fondo:**
   - la cuadrícula de celdas (no solo renglones) en las secciones de herramientas y precios;
   - con encabezados de columna (A, B, C…) y de fila (1, 2, 3…) muy tenues en el borde;
   - SVG en mosaico, como el libro mayor actual.
   - **Sin costo de carga.**
2. **Celda que responde al cursor:**
   - la técnica de la cuadrícula del CV (V4.8.3: `pointermove` y una variable CSS);
   - la celda bajo el cursor se marca con el borde verde de selección de una hoja de cálculo, y la «barra de fórmulas» de arriba muestra algo con sentido, por ejemplo `=SUMA(ingresos) − deducciones ✓`;
   - solo en escritorio, nada en el teléfono.
   - **Riesgo:** puede verse como truco. Probarlo en una sola sección: Calculadoras, donde la metáfora es literal.
3. **Las calculadoras como hoja:**
   - los resultados se muestran en celdas con su fórmula visible al tocar la celda («¿de dónde sale esto?»);
   - es la versión útil de la idea: enseña el cálculo.
   - **Tamaño:** medio.

**Recomendación:** 1 en toda la demo y 3 en Calculadoras; 2 solo si Ian lo quiere tras ver 1.

### 4.2 Vigencia de tasas y fechas

- **Un archivo de datos con año de vigencia:**
  - tablas de ISR, UMA, topes de RESICO y salario mínimo;
  - lo leen las calculadoras y el calendario.
- **Una línea visible:** «Tasas vigentes 2026. Revisado el …».
- **Una prueba** que falle si el año de vigencia es anterior al año en curso. Así, en enero de 2027 el CI avisa que hay que actualizar.
- **Tamaño:** pequeño. Evita que la demo caduque sola.

### 4.3 Calendario fiscal más útil

- **Cuenta hacia el día 17** del mes, en el expediente: «Faltan 10 días». Sin urgencia falsa: es una fecha real del calendario fiscal, no una oferta.
- **`.ics` por obligación:** «Añadir al calendario: declaración mensual, 17 de enero».
- **Filtro por régimen**, si no lo tiene ya.

### 4.4 Expediente

- **Renglón del buzón tributario:** «habilitado» y «revisado el…», con la explicación corta de por qué importa (las notificaciones del SAT llegan ahí).
- **Opinión 32-D:** un botón «¿qué es esto?» con la guía corta.
- **Imprimir el previo** con una hoja de estilos de impresión, para quien lo lleva a firmar.

### 4.5 Movimiento

**Ya hay:**
- palomas que aparecen una cada 18 ms;
- la foto de Xalapa que se aleja;
- el recibo que se recompone al cambiar de régimen (220 ms).

**Propuestas:**
- **El expediente se «cuadra»:** al aprobar el previo, el renglón pasa de ámbar a verde con una paloma que se traza (SVG `stroke-dashoffset`, 300 ms).
- **Calculadoras:** el resultado cuenta hasta su cifra (como el total del cotizador, 250 ms). Con movimiento reducido, cifra directa.
- **Foto de Xalapa:** si hoy se aleja con JavaScript, pasarla a `animation-timeline: view()`. Revisar el código primero.

### 4.6 Lista fija de V4.10

Lo específico de Cotejo:
- **Punto 4:** los respaldos ya están medidos (Literata al 117.6 % y 91.4 %). Revisar Instrument Sans.
- **Punto 5:** no tiene mapa; no aplica, salvo que «Visítanos» lo tenga.
- **Punto 12:** medir la portada con el canvas del libro mayor en el teléfono.

## 5. ¿Empezar de cero?

**No.** Es la demo con más contenido útil. Lo que falta es la lista fija, la cuadrícula y que no caduque.

**Alternativa considerada:** convertir la demo en «portal del cliente» completo (cuenta, documentos, mensajes).
- Se descarta: la ficha decidió «Tu expediente, ligero» el 18/11, y un portal completo sin servidor sería pura simulación.

## 6. Orden sugerido

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Lista fija completa (4.6) | Medio | Sin costo |
| 2 | Vigencia de tasas con prueba que avise (4.2) | Pequeño | Sin costo |
| 3 | Cuadrícula de fondo y Calculadoras como hoja (4.1, niveles 1 y 3) | Medio | Sin costo |
| 4 | Calendario con cuenta al 17 y `.ics` (4.3) | Pequeño | Sin costo |
| 5 | Expediente: buzón, 32-D e imprimir (4.4) | Pequeño | Sin costo |
| 6 | Paloma que cuadra y cifras que cuentan (4.5) | Pequeño | Sin costo |

## Fuentes

- **SAT:**
  - [SAT: ¿qué es el Buzón Tributario?](https://www.sat.gob.mx/minisitio/BuzonTributario/index.html)
- **Blogs comerciales (2026):**
  - [Siempre al Día: nuevo portal del SAT](https://siemprealdia.co/mexico/fiscal/nuevo-portal-del-sat/)
  - [Siempre al Día: cumplimiento tributario 2026](https://siemprealdia.co/mexico/fiscal/cumplimiento-tributario/)
  - [Siempre al Día: software contable para contadores (2026)](https://siemprealdia.co/mexico/fiscal/software-contable-para-contadores/)
  - [SAT Fácil: buzón tributario, guía 2026](https://www.satfacil.com.mx/blog/buzon-tributario-sat-guia-2026)
- **Documentos del repositorio:**
  - `docs/FICHA_DESPACHO.md`;
  - `docs/historial/PLAN_V4.8.md` (idea de la cuadrícula);
  - `docs/SEGUIMIENTO.md`.
