# 19 · Rosales y Vértice, segunda vuelta: recorrido, medición y lista

10 de diciembre de 2026. Paso 2 y 3 de la receta (`CONTINUAR.md` 2.1), antes de construir. Base: `08_Rosales_Vertice.md`, `13` §4.4, `14` §4.4, `15` §8 y `FICHA_TALLER.md`. La lista de abajo espera a que Ian elija.

## Lo visto en el sitio publicado

Recorrido en Edge, a 1440 y 390 px, en los dos talleres.

| Punto | Observación |
| --- | --- |
| Encabezado | Se va con la página al bajar, en los dos temas y en los dos tamaños: a 1,400 px de desplazamiento ya no hay forma de agendar desde arriba en el escritorio. En el teléfono queda la barra inferior (Llamar, WhatsApp, Agendar), que sí sirve |
| Selector de taller | Flota abajo a la derecha. En el escritorio, a 1440 px, queda pegado a la orilla del testigo «Llantas». En el teléfono va sobre la barra inferior |
| Cambio de taller | Es instantáneo y la página se queda donde estaba. DEC-025 pide que el Taller vuelva arriba con una transición (pendiente desde el 26/11/2026) |
| Portada | Rosales y Vértice se leen bien: promesa clara, un solo acento, foto real |
| Tablero | Seis testigos con ícono; al elegir uno, la lectura dice qué puede ser, qué hacer y cuánto cuesta revisarlo |
| Consulta tu auto | Ya tiene etapas, partidas en semáforo con su medida, autorizar o posponer cada una con el total recalculado y firma simulada. Le falta lo que hace creíble una inspección digital: fotos por hallazgo, más cosas revisadas que están bien, el registro con hora y la orden para imprimir |
| Cita | Ya entrega el `.ics` |
| Mapa | Carga al tocar «Ver el mapa de Xalapa». Usa un motor propio del Taller, no `src/lib/mapaBase.js` como Brío |

## Medido (rama desde `main` `d75f51d`, `vite preview`, Edge)

| Herramienta | Resultado |
| --- | --- |
| `audit:cwv`, tres veces por tema | Portada de Rosales de 2.66 a 2.70 s, CLS 0.036; Vértice de 2.82 a 2.94 s, CLS 0.002. El elemento principal es la foto en los dos. Consulta de 1.83 a 2.10 s, CLS 0.002. Meta: 2.5 s. Hoy el equipo mide unos 0.3 s más lento que en V4.10.16 (Brío en `main` dio 2.61 s) |
| Origen del CLS de Rosales | A 1.36 s todo el bloque de la portada sube 39 px: Saira llega y el título queda más bajo que con la fuente de respaldo. Saira no tiene respaldo con métricas medidas (Brío lo tiene desde V4.12.5) |
| Pesos | Saira 99 KB, Figtree 20 KB, Plex Mono 15 KB; fotos de portada de 95 y 111 KB a 1280 px |
| `audit:encimados`, ocho rutas por tema, de 320 a 1980 px | Solo la orden de ejemplo de Inicio, de 768 px en adelante: está girada −1.2° y sus renglones se tocan en la caja de medición. Falso positivo. Las otras siete rutas, sin casos |
| `impeccable detect` a 390 y 1280 px (Inicio, Consulta, Mi garaje) | Sin hallazgos |

## Lista propuesta

**Aprobada por Ian («Todas, con A4») y construida en V4.10.18** (`docs/ESTADO_V4.10.18.md`). Las fotos de los hallazgos se descargaron con su permiso: una por hallazgo, no dos o tres, y ninguna para los bujes de Vértice.

**Estructura**

- **E1. Encabezado que acompaña** (DEC-044), con `useEncabezadoAlBajar` y `useAlInicio`. En el teléfono se esconde al bajar, para no sumar tres barras.
- **E2. Selector de taller dentro del encabezado,** como Brío (DEC-042).
- **E3. Cambio de taller como pide DEC-025:** vuelta arriba con transición de vista. El logotipo de un taller se transforma en el del otro y el resto se funde. Con movimiento reducido, cambio directo.
- **E4. Carga a 2.5 s:**
  - Saira recortada con fontTools, conservando el eje de ancho;
  - respaldo de Saira con métricas medidas, que quita el salto de 0.036;
  - foto de portada a un tamaño intermedio y precargada solo en su ruta.
- **E5. «Consulta tu auto» como inspección digital** (la de más valor):
  - dos o tres fotos por hallazgo (Commons, sin placas) con la nota del mecánico;
  - «Revisamos y está bien», con más puntos y su foto;
  - registro con hora: «Enviado 10:42 · Visto 10:44 · Aprobado 10:45»;
  - orden para imprimir (hoja de impresión de la NOM-174);
  - en Vértice, dentro de Mi garaje.
- **E6. Mapa sobre `mapaBase.js`,** como Brío y Psicólogo, para que el Taller deje de tener su propio motor.

**Movimiento** (de 200 a 400 ms, `cubic-bezier(0.2, 0, 0, 1)`)

- **A1. El tablero «enciende» una vez** al entrar «¿Qué luz se encendió?»: los testigos se prenden juntos y se apagan uno a uno en 1.2 s. En Vértice, además, dos agujas barren de 0 al máximo y regresan. Con movimiento reducido, nada.
- **A2. Testigos urgentes** (aceite, frenos y temperatura, los que dicen «Detente»): parpadean a 1 Hz dos veces y se quedan encendidos. Nunca parpadeo continuo. *Cambiado tras la revisión de Ian: después de parpadear se apagan, porque encendidos parecían elegidos.*
- **A3. El registro de la orden** se marca paso a paso, con 120 ms de escalón.
- **A4. Opcional:** un disco de freno de Blender que gira con el desplazamiento (de 60 a 90 cuadros WebP, imagen fija en el teléfono). Cuesta peso y tiempo; decide Ian.

**Fuentes (DEC-045)**

- Los colores de los testigos siguen ISO 2575 (rojo: detenerse; ámbar: precaución; verde o azul: informativo), citada en `INVESTIGACION_TALLER.md`.
- No se afirma que todos los autos prueben sus focos al encender. A1 se describe como el tablero «al encender», sin más.

**Fuera de la lista:** video en la portada, cuentas regresivas y franjas de peligro (prohibidos por la ficha), y separar los dos talleres en dos demos (`08` §5).
