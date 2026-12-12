# 04 · Psicólogo: Valeria Romero (Sala con luz, Neblina y Cuaderno)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 y 390 px. Los temas Neblina y Cuaderno se capturaron a mitad de su transición porque el panel del navegador estaba oculto; para su aspecto final me apoyo en la ficha;
- `FICHA_PSICOLOGO.md`;
- las investigaciones de Psicólogo (`INVESTIGACION_PSICOLOGO*.md`, cuatro documentos);
- `RENDIMIENTO.md`.

## 1. Estado actual

- **Versión:** V4.10.2, ampliada en V4.10.5. Es la demo más madura y el modelo de las demás (DEC-027).
- **Estructura:**
  - una landing de una página;
  - un solo contenido (`consultorio.js`);
  - tres temas que cambian orden, composición y piel;
  - el selector flotante recuerda la elección.
- **Funciones:**
  - agenda simulada en cinco estados, sin datos de salud;
  - «Respira conmigo», a petición;
  - ayuda en crisis como pieza propia;
  - cédula con enlace al Registro Nacional de Profesionistas;
  - aviso de publicidad COFEPRIS;
  - aviso de privacidad para datos sensibles;
  - «Cotiza un sitio como este» por tema.
- **Carga (V4.10.5), todo dentro de la meta:**

| Tema | LCP | CLS |
| --- | --- | --- |
| Sala con luz | 2.04 a 2.06 s | 0.000 |
| Neblina | 2.21 a 2.22 s | 0.053 |
| Cuaderno | 1.89 a 2.00 s | 0.035 |

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Sala con luz, escritorio | Titular serif grande, retrato en arco, una sola acción con acento. Se ve profesional y tranquila |
| Sala con luz, teléfono 390 | El retrato en arco ocupa casi toda la primera pantalla. El h1 empieza hacia el 65 % del alto y el botón «Agenda una llamada» queda **debajo del pliegue** |
| Selector de tema, teléfono | La píldora flotante (abajo a la derecha) **tapa parte del párrafo de entrada** («…que viven con ansiedad, duelo…») |
| Neblina | Foto de bosque a todo lo ancho con velo; el titular blanco se lee bien |
| Cuaderno | Polaroid y texto manuscrito; la portada es la más original de las tres |

## 2. Diagnóstico

### Fortalezas

- **Ética del giro bien resuelta:**
  - sin testimonios inventados;
  - sin autoevaluación clínica;
  - sin promesas;
  - crisis visible sin alarma.

  Es exactamente lo que recomiendan las guías del sector: la confianza sale de contenido claro y personal.
- **Una sola acción principal.** Las guías de 2026 coinciden en que la reserva es *el* punto de conversión y debe estar siempre a la vista.
- **Tres temas sobre un contenido:** es la mejor prueba de versatilidad del portafolio. El cliente ve tres estilos para el mismo negocio.

### Debilidades

1. **Teléfono: la acción principal no está en la primera pantalla.** Para alguien que busca «psicóloga en Xalapa» desde el celular, lo primero es una foto, no la oferta ni el botón. Las guías de 2026 dicen que el visitante decide en los primeros segundos si el sitio «se siente seguro y comprensible», y que hay sitios que construyen confianza pero esconden el botón de reserva.
2. **El selector de tema tapa contenido en el teléfono.** Es una pieza de demostración (no la tendría un sitio real) y hoy compite con el texto.
3. **Los honorarios no se comparan con el mercado.** Hay sección de honorarios; la referencia pública para Xalapa en Doctoralia está entre **500 y 700 MXN** por primera consulta o consulta en línea, con casos de 350 a 800 MXN. Conviene revisar que el precio ficticio de Valeria caiga en ese rango, para que la demo se vea creíble ante una psicóloga real de la zona.
4. **Aviso de privacidad:** la ley mexicana de datos personales cambió en 2025. Publicada en el DOF el 20 de marzo de 2025, el INAI desapareció y sus funciones pasaron a la Secretaría Anticorrupción y Buen Gobierno. La revisión legal ya está programada «al final de todo» (DEC-024). Este dato es para que esa revisión no se olvide de la ley nueva; no lo verifiqué hoy con la fuente oficial.

## 3. Referentes del giro

- **Guías de práctica privada 2026** (SimplePractice, Healthie, Alma, Thrizer; todas venden software, así que su consejo tiene interés comercial):
  - reserva en 2 o 3 pasos (servicio, horario, datos breves): los flujos largos pierden gente;
  - botón persistente (cabecera fija o «agenda una llamada gratuita»);
  - honorarios y formas de pago claros;
  - SEO local: especialidad más ciudad.
- **Doctoralia México:**
  - es donde compite una psicóloga de Xalapa;
  - perfiles con precio por servicio, agenda y reseñas.
  - Un sitio propio gana si:
    1. carga más rápido;
    2. explica el enfoque mejor que un perfil;
    3. no cobra comisión por cita.

## 4. Mejoras propuestas

### 4.1 Primera pantalla en el teléfono (alta)

- **Opción A:**
  - título y botón primero, retrato después;
  - o un retrato más bajo (proporción 4:3 o 3:2 en lugar del arco casi cuadrado) con el titular encima.
- **Opción B:** una barra fija abajo con «Agenda una llamada», que aparece cuando el botón de la portada sale de la pantalla. Taller y Cotejo ya usan esta barra (Llamar, WhatsApp y Agendar) y en su prueba de hoy se veía bien.
- **Cuidado con el LCP:**
  - hoy el elemento principal es el retrato;
  - si el título pasa arriba, puede pasar a ser el título (texto, más rápido);
  - medir con `audit:cwv` por tema, punto 12 de la lista fija.

### 4.2 Selector de tema que no tape (alta, pequeño)

- En el teléfono, el selector se pliega a un solo botón redondo con el color del tema; al tocarlo se abren las tres opciones.
- O se mueve a la barra de demo superior («Demo · datos simulados»), que ya existe en todas las demos.
- Con `audit:encimados` añadir el caso «selector sobre texto»: hoy la auditoría no lo marca porque el selector está en `position: fixed`.

### 4.3 Agregar la cita al calendario (media, pequeño)

- En el estado de «resultado» de la agenda, un botón «Añadir a mi calendario» que genera un `.ics` en el navegador con la fecha simulada.
- Sin datos de salud, sin dependencias.
- Refuerza la sensación de «esto funciona de verdad».

### 4.4 Honorarios con contexto (media, pequeño)

- Revisar el precio ficticio contra el rango público de Xalapa (500 a 700 MXN).
- Añadir una línea de «qué incluye la sesión»: duración, modalidad, recibo.
- Si se quiere mostrar la competencia, **no** citar a Doctoralia en la demo. Basta con que el precio sea creíble.

### 4.5 Neblina sin salto (baja)

- CLS de 0.053: cumple la meta, pero es el más alto de las tres.
- Revisar qué se mueve al llegar la tipografía o la foto: probablemente el titular sobre la foto. Aplicar la técnica de Celosía de medir el respaldo sobre la página real.

### 4.6 Movimiento: lo que sí y lo que no

**Ya tiene:** entradas, velo al cambiar de tema y «Respira conmigo».

**La ficha prohíbe:** parallax, desplazamiento secuestrado y nada que se mueva solo. Se respeta.

**Propuestas que caben en la ficha:**
- **Cuaderno:** el subrayado del titular se traza al entrar (ya hay trazos en este tema; revisar si alcanza también las secciones de abajo).
- **Neblina:** la foto de bosque gana nitidez al bajar. Es un *blur* que se quita con `animation-timeline: view()`, sin JavaScript y sin movimiento propio. Con movimiento reducido, quieta.
- **Sala con luz:** la luz de la ventana del retrato (un degradado cálido encima) cambia ligeramente al bajar. Sutil; solo si no afecta el LCP.

**Shaders de niebla animada** (`@paper-design/shaders-react` u otro): **descartados.** Una niebla que se mueve sola contradice la ficha, y el giro pide calma.

### 4.7 Para cuando llegue un cliente real

- **Agenda real:** Cal.com tiene versión libre para alojar uno mismo, o Google Calendar con cita. Investigarlo cuando haya un cliente; no ahora.
- **Botón «Salir rápido»:** solo si la psicóloga atiende violencia (ya está en la ficha).
- **Verificación real de la cédula:** el enlace ya existe.

## 5. ¿Empezar de cero?

No para esta demo: es el modelo de las demás y cumple todo. Pero hay una **demo hermana** que tendría sentido comercial:

**«Centro» de psicología con varias terapeutas.**
- Un consultorio con tres a cinco profesionales, cada una con su enfoque.
- Un «¿con quién empiezo?» que **no es clínico**: filtra por modalidad, horario, idioma y tema general (pareja, adolescentes, duelo).
- Agenda por profesional.
- **Por qué:**
  - los centros pagan más que una profesional sola;
  - hoy ninguna demo del portafolio muestra un directorio con filtros de personas. Brío tiene coaches, pero sin agenda por persona.
- **Riesgo:**
  - personas ficticias con fotos de stock: el mismo aviso de «la persona no es…» multiplicado por cinco;
  - nunca con rostros generados que parezcan reales (`Handbook: research/medios/herramientas-demos-web.md`, 4.2).
- **Tamaño:** grande. Solo si Ian quiere una novena demo.

## 6. Orden sugerido

| # | Mejora | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Selector de tema que no tape en el teléfono (4.2) | Pequeño | Sin costo |
| 2 | Acción principal visible en el teléfono, sin empeorar el LCP (4.1) | Pequeño o medio | Sin costo |
| 3 | `.ics` de la cita (4.3) | Pequeño | Sin costo |
| 4 | Honorarios revisados contra Xalapa (4.4) | Pequeño | Sin costo |
| 5 | CLS de Neblina (4.5) y movimiento ligado al desplazamiento (4.6) | Pequeño | Sin costo |
| 6 | Revisión de la ley de datos 2025 (DEC-024, al final) | Legal | La define el abogado |

## Fuentes

- **Guías de práctica privada (2026):**
  - [SimplePractice: sitio de terapeuta que convierte](https://simplepractice.com/blog/website-that-converts)
  - [Healthie: convertir visitantes en clientes](https://www.gethealthie.com/blog/converting-website-visitors-to-clients)
  - [Alma: lista para el sitio de práctica privada](https://www.helloalma.com/for-providers/resources/private-practice-website-checklist)
  - [Thrizer: diseño del sitio de terapia](https://www.thrizer.com/post/designing-your-therapy-website)
- **Precios públicos en Xalapa:**
  - [Doctoralia: consulta en línea en Xalapa](https://www.doctoralia.com.mx/tratamientos-servicios/consulta-en-linea/xalapa)
  - [Doctoralia: especialistas en ansiedad en Xalapa](https://www.doctoralia.com.mx/enfermedades/trastorno-de-ansiedad/xalapa)
- **Documentos del repositorio:**
  - `docs/FICHA_PSICOLOGO.md`;
  - `docs/RENDIMIENTO.md`.
