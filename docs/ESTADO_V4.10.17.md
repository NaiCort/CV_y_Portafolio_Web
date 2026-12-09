# Estado de V4.10.17 · Brío

9 de diciembre de 2026. Tercera vuelta de Brío. Parte del análisis de 20 sitios de gimnasios que Ian pidió (`docs/investigacion-2026-12/18_Brio_tercera_vuelta.md`) y de los dos pendientes que quedaron de V4.10.16: que las dos líneas del título se muevan juntas y que el disco se pueda girar a mano. Ian aprobó la lista completa («Sí, con esa lista»). Rama `claude/brio-v4.10.17`, desde `main` (`e109629`, V4.10.16 integrada en el pull request #113).

**Versión:** el paquete pasa a 4.12.16.

## Construido

### 1. Una página por sucursal (`/gimnasio/sucursales/:id`)

Viene de Smart Fit, Equinox, Third Space, Gold's, Metroflex y Phive: cada sede tiene su página, no solo una ficha en la lista.

- **Componente y ruta:** `pages/Sucursal.jsx`. Un `id` que no existe lleva a `/gimnasio#sucursales`.
- **Cabecera:** migas, rasgo, nombre, dirección, estado ahora y aforo. El estado («Abierta las 24 horas», «Cerrada · abre a las 5:30», «Abierta · cierra a las 23:00») sale de `estadoAhora` en `lib/aforo.js`.
- **Índice fijo:** marca la sección en pantalla con `useSeccionVisible`. En el teléfono es una fila de pastillas.
- **Secciones:**
  - horario de los próximos siete días, con hoy marcado, aforo del día y horas tranquilas;
  - espacios: de tres a cuatro por sede, en `data/espacios.js`;
  - las próximas cinco clases allí, con el enlace a su reserva;
  - coaches que dan clase en esa sede, tomados del horario;
  - precios: pase de día, «desde $549» y la clase de prueba con la sucursal ya elegida;
  - «Planea tu visita»;
  - cómo llegar, con las sucursales cercanas ordenadas por distancia en línea recta (haversine, `distanciaKm` y `cercanas` en `data/sucursales.js`).
- **Elemento compartido:** desde la lista de sucursales de Inicio, «Todo sobre {nombre} →» hace viajar el nombre de la sucursal hasta el título de su página (`viajarCon` en `reservaCompartida.js`). En el teléfono, si el nombre ya quedó fuera de la pantalla, viaja el enlace. Con movimiento reducido no viaja nada.
- **Medición real:** la ruta se agrupa como `/gimnasio/sucursales/[id]` (`src/lib/medicionReal.js`).

### 2. «¿Qué te trae a Brío?»

Viene de Essor, Fitonist y Fit-and-you. Es una sección de Inicio (`components/QueTeTrae.jsx`). Eliges un objetivo (los mismos `OBJETIVOS` de Coaches) y la respuesta muestra:

- las clases que sirven para ese objetivo, con su nivel. Cada categoría de `data/clases.js` lleva ahora `objetivos`, y cada clase enlaza a Clases ya filtrada (`?disciplina=`);
- los coaches de ese objetivo;
- el plan que conviene y por qué;
- un primer paso concreto, con su nota.

### 3. «Planea tu visita» y pase de día

Viene de Metroflex y Body Factory. Está en `components/PlaneaVisita.jsx`, dentro de cada página de sucursal.

- **Qué eliges:** a qué vienes, uno de los próximos siete días abiertos y la hora. Cada hora dice cómo suele estar («10:00 · suele estar tranquilo (25 %)»).
- **Qué recibes:** un plan con pasos numerados, qué traer y un botón para agregarlo al calendario (`.ics`).
- **Sin datos personales:** no pide nada. La nota lo dice: «no se envía ni se guarda».
- **Pase de día:** $129 (`PASE_DIA` en `data/planes.js`), con su pregunta en Planes.

### 4. «Quién es quién» por color de playera

Viene de Smart Fit. En Primera visita, cuatro papeles con su playera (recepción, piso, clases y encargado), cada uno con un dibujo SVG.

### 5. Planes sin letra chica y precio para dos

Viene de Red One, Smart Fit y Romanos.

- **Para dos:** el selector «Precio para: una o dos personas» muestra el precio de pareja de cada plan: cada quien y el total entre los dos. Por ejemplo, Club cuesta $809 por persona, $1,618 entre los dos.
- **Sin letra chica:** una tabla con inscripción $0, mantenimiento anual $0, permanencia «ninguna, cancelas cuando quieras» y penalización $0. Aparece en Inicio; en Planes no se repite, porque sus preguntas ya lo dicen.
- **Desviación:** no hay selector de pago anual. Las preguntas de Brío dicen que no vende anualidades, y un selector anual las contradiría.

### 6. Próximo evento del club

Viene de Romanos y Fenriz. «Reto por parejas», cada sábado a las 10:00 en Natura (`data/eventos.js`, `components/Evento.jsx`), con «Agregar a mi calendario». Aparece en Inicio, después de las clases, y en la página de Natura.

### 7. Los dos pendientes de V4.10.16

- **Las dos líneas del título se mueven juntas.** «Entrena» se comprime de 112 % y «en las cinco.» se abre de 55 %, hasta que las dos quedan a 60 % (`--b-encuentro`, 57 % hasta 360 px). Medido de 375 a 1920 px, cada línea cabe en su renglón. Es solo CSS, con propiedades largas: el minificador quitaba el atajo `animation: linear both` sin nombre.
- **El disco se gira a mano** (`useGiroAMano` en `components/Disco.jsx`, cálculos en `lib/giro.js`):
  - **Dos capas:** la de afuera gira con el desplazamiento (CSS) y la de adentro con la mano (JavaScript).
  - **Con Pointer Events y captura:** en el teléfono, `touch-action: pan-y` deja el gesto vertical para desplazarse y el resto gira el disco.
  - **Inercia:** la velocidad de los últimos 100 ms, con tope de 1.5° por ms (unas cuatro vueltas por segundo) y fricción exponencial de 650 ms. Se detiene por debajo de 30° por segundo, en unos 2.5 s desde el tope; con un tope más bajo dejaba una cola lenta de casi 4 s.
  - **Al agarrar:** se encoge a 0.97 y al soltar vuelve con un rebote leve.
  - **Movimiento reducido:** gira a mano, pero sin inercia ni rebote.
  - **Lectores de pantalla:** el disco sigue siendo decorativo (`aria-hidden`).

### De paso

- **Clases** acepta `?disciplina=` y `?sucursal=` al llegar y luego los quita de la dirección.
- **Leyenda que desbordaba:** la leyenda oculta del selector de objetivo hacía la página 3 px más ancha que el teléfono. El grupo se nombra ahora con `aria-labelledby` hacia el título.
- **Renglones cortos:** la hora con su porcentaje y los enlaces de precios de la sucursal no se parten.
- **La guía de la demo** suma dos puntos: las páginas de sucursal con su planeador, y el selector de objetivo con el disco que se gira.

## Pendiente

- **PWA del pase:** sigue esperando la decisión de Ian.
- **Teléfono real:** el giro a mano y la inercia del disco, el título y las transiciones de vista, en Safari y en un teléfono de verdad.
- **Prerender** de las rutas de las demos, que incluye las cinco páginas de sucursal: al final de la vuelta.
