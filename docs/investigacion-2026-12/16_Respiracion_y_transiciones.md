# Investigación: respiración guiada y tiempos de transición

**Fecha:** 8 de diciembre de 2026. **Pedido de Ian:** que «Respira conmigo» sea lo más legítimo posible (respiración cuadrada o «de cuatro tiempos»), que el cambio de tema sea menos plano y que los tiempos de transición y de retención tengan fundamento. Se aplica en V4.10.12 (Psicólogo). El mismo rigor se pide para las demás demos: cualquier dato de salud, dinero o ley que muestre una demo debe tener una fuente citada aquí o en su ficha.

## 1. Respiración

### Lo que dicen las fuentes

| Técnica | Tiempos | Evidencia | Fuente |
| --- | --- | --- | --- |
| **Respiración cuadrada** («box breathing», «de cuatro tiempos») | Inhalar, sostener, exhalar y sostener, los cuatro iguales. Lo habitual: 4 s cada uno, de 3 a 4 vueltas para empezar | En el ensayo de Balban (2023), 5 min diarios durante 28 días bajaron la ansiedad igual que la meditación, sin diferencia significativa contra ella. No hay pruebas de que sirva sola como tratamiento de un trastorno de ansiedad | [Cleveland Clinic](https://health.clevelandclinic.org/box-breathing-benefits); [Balban et al., Cell Reports Medicine, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/) |
| **Respiración lenta o de resonancia** (exhalación más larga) | Unas 6 respiraciones por minuto: 4 s y 6 s, o 5 s y 5 s | Sube la variabilidad de la frecuencia cardiaca. Un metaanálisis de 2023 sobre respiración guiada halló un efecto pequeño y significativo en la ansiedad (g = −0.32) | Metaanálisis de Fincham et al., Scientific Reports, 2023 |
| **Suspiro cíclico** | Dos inhalaciones por la nariz y una exhalación larga por la boca | En Balban (2023) fue el que más subió el ánimo positivo y el único que bajó la frecuencia respiratoria frente a la meditación | Balban et al., 2023 |
| **Respiración contada del NHS** | Contar del 1 al 5 al inhalar y al exhalar, sin pausas; puede que al principio no se llegue a 5 | Guía de autoayuda para estrés, ansiedad y pánico | [NHS](https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/); [Leicestershire Partnership NHS Trust](https://www.leicspart.nhs.uk/mental-health/advice/breathing-exercises-for-stress-anxiety-and-panic/) |

**Retención (sostener la respiración).** Balban no usó 4 s fijos: ajustó cada fase a la tolerancia de cada persona (de 3 a 10 s) y pidió acortarlas si costaba. Las retenciones se desaconsejan sin supervisión en embarazo, enfermedades del corazón o del pulmón e hipertensión. Para una página abierta a cualquiera, eso se traduce en pausas cortas (4 s), «sin forzar» y una salida clara si hay mareo.

**Por la nariz.** Balban pidió respirar por la nariz (salvo la exhalación del suspiro). El NHS sugiere inhalar por la nariz y exhalar por la boca. Ninguna de las dos fuentes lo exige.

### Decisión para «Respira conmigo»

- **Dos ritmos, un minuto cada uno.** «Exhalación larga» (4 y 6 s, seis veces, 60 s) queda como predeterminada, por tener más estudios a favor. «Cuadrada» (4, 4, 4 y 4 s, cuatro veces, 64 s) es la que Ian describió. El suspiro cíclico no se incluye: su ritmo (dos inhalaciones seguidas) no cabe en un conteo por segundos sin confundir.
- **Palabras de cada fase:** «Inhala», «Sostén» (pulmones llenos), «Exhala» y «Pausa» (pulmones vacíos).
- **Aviso:** «Por la nariz si puedes y sin forzar: si te mareas o te falta el aire, cambia a la exhalación larga o vuelve a tu respiración normal.» Se mantiene «No sustituye la terapia».
- **Figura:** el disco crece al inhalar y se encoge al exhalar, con la duración de la fase. Al sostener y en la pausa se queda quieto y el anillo se marca, para que se vea que el tiempo corre.

## 2. Tiempos de interfaz

| Fuente | Qué dice |
| --- | --- |
| [Nielsen Norman Group, «Executing UX Animations: Duration and Motion Characteristics»](https://www.nngroup.com/articles/animation-duration/) | Entre 100 y 500 ms para casi todo. Unos 100 ms para respuestas simples (una casilla); de 200 a 300 ms para cambios grandes (un modal); más largo solo para movimientos grandes en pantallas grandes. Lo que entra puede durar un poco más que lo que sale |
| Límites de respuesta de Nielsen (1993) | 0.1 s se siente instantáneo; 1 s es el límite para no perder el hilo |
| [Material Design 3](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) | Duraciones de 50 a 1000 ms en 16 pasos. Curva «emphasized» `cubic-bezier(0.2, 0, 0, 1)`; para entrar, `cubic-bezier(0.05, 0.7, 0.1, 1)`; para salir, `cubic-bezier(0.3, 0, 0.8, 0.15)` |
| [Material Design 1](https://m1.material.io/motion/duration-easing.html) | Las transiciones que cubren toda la pantalla duran más que las pequeñas |
| Ejemplos de revelado circular con View Transitions ([CodePen de Adam Argyle](https://codepen.io/argyleink/pen/NWZZPLZ), [DEV](https://dev.to/renekaesler/a-modern-approach-of-implementing-dark-mode-20f8)) | El círculo sale del botón del tema y crece hasta la esquina más lejana; casi todos duran de 400 a 800 ms |

**Retención de una etiqueta (cuánto se queda el nombre del tema).** Las guías de avisos parten de 200 palabras por minuto (unos 300 ms por palabra) o de 50 a 100 ms por carácter, con colchón para quien lee más despacio ([Gestalt de Pinterest](https://deploy-preview-2754--gestalt.netlify.app/web/toast), [UX Bootcamp](https://bootcamp.uxdesign.cc/toast-notifications-how-to-make-it-efficient-400cab6026e9)). Los nombres de los temas tienen de una a tres palabras («Neblina», «Sala con luz»), así que bastan de 400 a 700 ms a la vista. Además, aquí el nombre solo confirma lo que la persona acaba de elegir. No es un dato nuevo.

### Decisión para el cambio de tema

Antes duraba 560 ms, siempre con el mismo fundido: plano, y el nombre apenas se alcanzaba a leer. Ahora son 1.2 s en tres tiempos:

1. **Cubre, 450 ms:** un revelado circular («circular reveal», con `clip-path: circle()`) que se abre desde la paleta, con curva suave al entrar y al salir (`cubic-bezier(0.65, 0, 0.35, 1)`). Es una transición grande que cruza la pantalla, por eso queda arriba del rango de NN/g y en el de los ejemplos. El nombre entra a los 150 ms y sus letras se juntan («tracking in»).
2. **Sostiene, 300 ms:** debajo del velo se monta el tema nuevo y la página vuelve arriba. Ese tiempo absorbe el montaje en un teléfono lento. El nombre queda a la vista unos 600 ms antes de irse, dentro del rango de lectura.
3. **Descubre, 450 ms:** cada tema se despide a su manera.
   - Sala: la luz se aclara (fundido con el nombre que crece apenas).
   - Neblina: la bruma se levanta de abajo hacia arriba (`mask-image` con un degradado que sube).
   - Cuaderno: la hoja rayada se va hacia arriba, como al pasar la página de un bloc, con la curva de salida de Material.

**Por qué no View Transitions.** El revelado circular suele hacerse con `document.startViewTransition`. Aquí se dibuja con el velo, por dos razones: funciona igual en Firefox y en Safari, y el tema nuevo se monta oculto, desde arriba, sin que se disparen las entradas de más abajo (la razón original del velo, DEC-025).

**Movimiento reducido:** sin velo, como antes. El tema cambia y la página vuelve arriba al instante.

## 3. Para las demás demos

- Antes de mostrar un dato de salud, dinero, ley o seguridad, se busca la fuente y se cita en la ficha de la demo o en un documento como este.
- Si una cifra varía entre fuentes, se elige la más prudente y se dice por qué.
- Para los tiempos de animación de todas las demos: de 100 a 500 ms en la interfaz, y más largo solo en transiciones de pantalla completa o en ejercicios guiados que la persona inicia.
