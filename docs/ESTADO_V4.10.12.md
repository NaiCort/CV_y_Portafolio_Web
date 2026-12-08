# Estado de V4.10.12 · Psicólogo

8 de diciembre de 2026. Segunda entrega de Psicólogo en la vuelta de mejoras (DEC-043), a pedido de Ian: que «Respira conmigo» sea lo más legítimo posible, que el cambio de tema deje de ser plano y que los tiempos de transición y de retención tengan fundamento. Rama `claude/psicologo-v4.10.12`, que sale de `main` (con V4.10.11 integrada, #106).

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

### Lo que queda para otra entrega de Psicólogo

- **Sin decisión de Ian:**
  - retrato de Sala más bajo en el teléfono;
  - textura de papel y divisores orgánicos en Sala;
  - borde difuso en las fotos de Neblina;
  - ilustraciones de línea y marcatexto en la palabra clave en Cuaderno;
  - `text-wrap: pretty`;
  - entradas con `clip-path`;
  - confirmación del formulario y anillo de foco por tema.
- **Esperan a Ian:** ilustraciones en lugar de fotos de personas, el arco que se abre en Sala e instalar `fonttools`.

## Pruebas y documentos

- `tests/v41012-psicologo.test.jsx`, 7 pruebas:
  - los dos ritmos con sus fases, tiempos y vueltas;
  - el bloqueo mientras corre y el aviso;
  - los tres tiempos del velo y la despedida de cada tema;
  - la foto de Neblina en los dos anchos.
- `scripts/verify-psicologo.mjs`, en «Velo, respiración y mapa»:
  - las fases del velo llegan en orden (cubre, sostiene y descubre);
  - el círculo nace en el centro de la paleta;
  - con el ritmo cuadrado, el disco se queda lleno al sostener y la elección queda bloqueada.
- Documentos actualizados: `DECISIONES.md` (DEC-045), `FICHA_PSICOLOGO.md`, `TRAZABILIDAD.md` (RF-P14 y RF-P15), `RENDIMIENTO.md`, `SEGUIMIENTO.md`, `CLAUDE.md`, `README.md` y `CHANGELOG.md`.
