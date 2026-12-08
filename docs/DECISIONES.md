# Registro de decisiones

Plantilla DECISION-LOG del Digital Development Handbook (V4.10.3; adopción en `HANDBOOK.md`).

**Qué registra:**
- las decisiones de Ian que siguen vigentes en la fase V4.8 a V4.11;
- las propuestas abiertas.

Las decisiones de las demos ya cerradas siguen en sus `ESTADO_V*.md` y en su ficha. Aquí solo se citan cuando cambian el trabajo actual.

**Estados:**
- **ACEPTADA:** Ian la decidió.
- **PROPUESTA:** espera la decisión de Ian.
- **PENDIENTE:** Ian debe aportar un dato.
- **DESCARTADA:** Ian decidió no hacerla, al menos por ahora; puede volver a proponerse.
- **SUSTITUIDA:** la reemplazó otra decisión.

Las decisiones nuevas se agregan al final con el siguiente número; los números no se reutilizan.

## Decisiones

| ID | Fecha | Decisión | Estado | Fuente | Impacto |
| --- | --- | --- | --- | --- | --- |
| DEC-001 | 21/11/2026 | Este proyecto es la versión 1 del CV y portafolio web; un rediseño futuro sería otro repositorio | ACEPTADA | `PLAN_V4.8.md` | Al cerrarlo solo se actualiza contenido |
| DEC-002 | 21/11/2026 | El cotizador existe antes, durante y después de las demos | ACEPTADA | `PLAN_V4.8.md` | Cada demo se conecta al cotizador |
| DEC-003 | 21/11/2026 | La revisión se hace en el teléfono Android de Ian (Chrome o Edge); Safari, Firefox e iOS no son pendientes | ACEPTADA | `CLAUDE.md` | Matriz de navegadores |
| DEC-004 | 22/11/2026 | Dirección visual «Brasa» para el CV | ACEPTADA | `FICHA_CV.md` | Paleta y tipografías del CV y de `/privacidad` |
| DEC-005 | 23/11/2026 | En cada demo se quitan las aclaraciones repetidas o no pedidas, conservando los avisos de simulación | ACEPTADA | `PLAN_V4.8.md` | Lista de cada entrega de V4.10 |
| DEC-006 | 25/11/2026 | Cada etapa con su versión menor: V4.8 CV, V4.9 cotizador, V4.10 demos y V4.11 cotizador final; subversiones consecutivas en V4.10 | ACEPTADA | `PLAN_V4.8.md` | Numeración de versiones |
| DEC-007 | 25/11/2026 | El cotizador vive en `/cotizador`, y servicios y cotizador son una sola página | ACEPTADA | `PLAN_V4.8.md` | Rutas |
| DEC-008 | 25/11/2026 | Sin servidor en V4.9: la solicitud sale por WhatsApp o correo desde una sola función, que después sustituirá el backend | ACEPTADA | `PLAN_V4.8.md` | `src/lib/solicitud.js`; perfil del cotizador en `HANDBOOK.md` |
| DEC-009 | 25/11/2026 | El portafolio se queda en Vercel (Ian, 26/11/2026). Antes de recibir solicitudes reales pasa a Vercel Pro, porque el plan gratuito es solo para uso no comercial. El hospedaje de los clientes es DEC-029 | ACEPTADA | Conversación con Ian | `DESPLIEGUE.md` |
| DEC-010 | 25/11/2026 | Precios de lista a tarifa intermedia con lanzamiento del 30 %; el nivel se cambia a mano en `catalogo.js` | ACEPTADA | `ESTADO_V4.9.5.md` | Cotizador |
| DEC-011 | 25/11/2026 | El sitio no dice «junior» ni «senior» («Analista de Datos») | ACEPTADA | `ESTADO_V4.9.5.md` | CV y PDF |
| DEC-012 | 25/11/2026 | Psicólogo se queda como landing de una página y se reconstruye desde cero | ACEPTADA | `PLAN_V4.8.md` | V4.10.2 |
| DEC-013 | 25/11/2026 | Psicólogo con tres temas intercambiables («Sala con luz», «Neblina» y «Cuaderno»), cada uno con su estructura | ACEPTADA | `PLAN_V4.8.md` | `FICHA_PSICOLOGO.md` |
| DEC-014 | 25/11/2026 | Sin testimonios en Psicólogo: formación, supervisión y reseñas públicas simuladas | ACEPTADA | `PLAN_V4.8.md` | `TRAZABILIDAD.md` (RF-P05) |
| DEC-015 | 25/11/2026 | Sin autoevaluación clínica (PHQ-9 ni GAD-7) | ACEPTADA | `PLAN_V4.8.md` | Psicólogo |
| DEC-016 | 25/11/2026 | Psicólogo con «Instituciones y colegas» y «Recursos» | ACEPTADA | `PLAN_V4.8.md` | Psicólogo |
| DEC-017 | 25/11/2026 | `Digital-Development-Handbook-GPT` se queda intacto; `Digital-Development-Handbook-Claude` se llena con el zip de la versión 1.0 | SUSTITUIDA por DEC-033 | Conversación con Ian | Repositorios del handbook |
| DEC-018 | 25/11/2026 | El portafolio completo es la demo piloto del handbook y adopta su contenido | ACEPTADA | Conversación con Ian | `HANDBOOK.md`; V4.10.3 |
| DEC-019 | 25/11/2026 | Cada entrega toma el siguiente número consecutivo: V4.10.3 (handbook), V4.10.4 (política de contenido) y V4.10.5 (animaciones de Psicólogo); Patio 12 empieza en V4.10.6. Ian la aprobó el 26/11/2026 | ACEPTADA | Conversación con Ian | Numeración |
| DEC-020 | 25/11/2026 | Aplicar de verdad la política de contenido completa, que en V4.10.3 iba «solo en reporte». Ian revisó la consola del sitio publicado sin avisos de la política y aprobó: «si eso no causa problemas de seguridad entonces adelante» | ACEPTADA | Conversación con Ian; V4.10.4 | `vercel.json` |
| DEC-021 | 25/11/2026 | Aligerar la carga de todas las demos (Ian, 26/11/2026). En la entrega de Patio 12, el paquete común que descargan todas las rutas: sacar su estado y su contador (`RestaurantProvider` y `FloatingTimer`), mover a su demo lo que solo usa una, y bajar el presupuesto. En la entrega de cada demo: medir cada tema o variante, fotos al tamaño justo, precarga solo donde ayude y tipografías de respaldo con medida | ACEPTADA | Conversación con Ian; `RENDIMIENTO.md` | Paquete común; lista fija de `PLAN_V4.8.md` |
| DEC-022 | 25/11/2026 | Prueba de humo automática contra la vista previa de Vercel en cada pull request (puerta G7). Ian prefiere revisar él la vista previa y avisar si hay problemas (26/11/2026) | DESCARTADA | Conversación con Ian | Sin cambios en CI |
| DEC-023 | 25/11/2026 | Avisos automáticos de dependencias (Dependabot), agrupados una vez al mes. No por ahora: se sigue como hasta ahora (Ian, 26/11/2026) | DESCARTADA | Conversación con Ian | Dependencias se revisan en cada entrega |
| DEC-024 | 25/11/2026 | Domicilio completo del responsable y revisión legal del aviso de privacidad antes de recibir solicitudes reales. Ian lo deja para el final de todo, después de V4.11 (26/11/2026) | PENDIENTE | Conversación con Ian; `SEGURIDAD.md` | `/privacidad` |
| DEC-025 | 26/11/2026 | Al cambiar de tema en una demo cuyos temas cambian la estructura (Psicólogo, Taller), la página vuelve arriba con una transición, para que no se disparen solas las animaciones de más abajo. No aplica a Brío, donde solo cambia la paleta | ACEPTADA | Conversación con Ian | Psicólogo en V4.10.5; Taller en su entrega |
| DEC-026 | 26/11/2026 | La figura de «Respira conmigo» acompaña el conteo: invisible y diminuta antes de empezar, crece al inhalar, casi desaparece al exhalar y se apaga del todo al terminar o detener | ACEPTADA | Conversación con Ian | Psicólogo, V4.10.5 |
| DEC-027 | 26/11/2026 | Más y mejores animaciones en las demos, empezando por Psicólogo; cada demo las recibe en su entrega de V4.10, dentro de la Guía de identidad (ease-out de 200 a 300 ms, escala 0.95, fundido con movimiento reducido) | ACEPTADA | Conversación con Ian | Lista fija de `PLAN_V4.8.md` |
| DEC-028 | 26/11/2026 | El estilo de los mapas de OpenFreeMap se corrige antes de aplicarse (`src/lib/estiloMapa.js`), para que la consola quede sin advertencias. Psicólogo ya lo usa; Patio 12, Brío y Taller lo adoptan con el motor compartido en su entrega | ACEPTADA | Revisión de la consola por Ian; V4.10.5 | Mapas |
| DEC-029 | 26/11/2026 | A cada cliente se le ofrece hospedaje en Vercel, en Cloudflare Pages o en un hospedaje tradicional (u otro igual de bueno o mejor), explicado con lo que le importa al cliente: costo, velocidad, correo y quién lo administra. Los precios se confirman antes de ponerlos en el cotizador | ACEPTADA | Conversación con Ian | Cotizador, V4.11 |
| DEC-030 | 26/11/2026 | El dominio siempre es del cliente, aunque Ian lo pague o lo administre | ACEPTADA | Conversación con Ian | Cotizador y contratos |
| DEC-031 | 26/11/2026 | El hospedaje lo paga el cliente directamente o va incluido en el precio. Se ofrece un plan de mantenimiento web (administración del sitio: hospedaje y renovación del dominio, revisión, cambios pequeños, respaldo y contacto directo) para que el cliente no se preocupe por nada técnico. El correo con dominio propio es una opción aparte, solo si el negocio lo necesita | ACEPTADA | Conversación con Ian | Cotizador, V4.11 |
| DEC-032 | 26/11/2026 | En «Ajuste» del cotizador, cada opción lleva un desplegable en lenguaje sencillo: qué es, qué gana su negocio, un ejemplo en una demo, qué no incluye y «¿lo necesito?». El precio se ve sin abrirlo. Antes de construir, una maqueta con dos o tres desplegables para que Ian apruebe el tono | ACEPTADA | Idea de Ian | Cotizador, V4.11 |
| DEC-033 | 28/11/2026 | El handbook es uno solo, `NaiCort/Digital-Development-Handbook`; la edición Claude se integra en él y deja de usarse. Sustituye a DEC-017 | ACEPTADA | Conversación con Ian, 28/11/2026 | `CLAUDE.md`, `HANDBOOK.md` y `docs/README.md` apuntan al handbook único (versión 1.3.0); Ian archiva o borra `Digital-Development-Handbook-Claude` en GitHub |
| DEC-034 | 07/12/2026 | Nueva demo de showroom inmobiliario («Celosía», `/inmobiliaria`): torre que gira al arrastrar, pisos y unidades con estado simulado, recorrido 360°, plan de pagos y contacto real. Se construye ya, como V4.12.0, en una rama aparte. Es una **excepción al orden** de trabajo: Ladera (V4.10.9) y V4.11 siguen después, sin cambios. Sirve también para probar si el showroom se puede vender en México | ACEPTADA | Conversación con Ian, 07/12/2026 | `FICHA_INMOBILIARIA.md`; catálogo de demos y cotizador |
| DEC-035 | 07/12/2026 | El recorrido 360° usa Photo Sphere Viewer (`@photo-sphere-viewer/core` y su plugin de marcadores) sobre `three`, todo con licencia MIT. Ian aprobó instalarlos. Se cargan solo al abrir el recorrido. Su trozo se mide aparte en el presupuesto, como el motor del mapa | ACEPTADA | Conversación con Ian, 07/12/2026 | `package.json`, `scripts/presupuesto.mjs`, `RENDIMIENTO.md`, `LICENCIAS.md` |
| DEC-036 | 07/12/2026 | Imágenes del showroom: la torre se renderiza con Blender en el equipo de Ian (modelo propio) y los interiores 360° son panoramas CC0 de Poly Haven, presentados como «interior de referencia» | ACEPTADA | Conversación con Ian, 07/12/2026 | `public/inmobiliaria/medios-origen.json`, `/inmobiliaria/creditos` |
| DEC-037 | 07/12/2026 | Agregar al cotizador una función «Recorrido 360° / showroom» con precio propio. Mientras tanto, el punto de partida de Celosía usa las funciones que ya existen. El precio se decide con las demás tarifas | PROPUESTA | V4.12.0 | Cotizador, V4.11 |
| DEC-038 | 07/12/2026 | Entrega común pequeña antes de Ladera (V4.12.1), a partir de la investigación de mejoras del 7/12/2026: tarjetas al compartir por demo, selectores de tema plegados en el teléfono, utilidad `.ics` común y quitar «CV visual · pronto». Compartir (Web Share) e imprimir se hacen con la primera demo que los use. Ladera sigue como V4.10.9 | ACEPTADA | Conversación con Ian, 07/12/2026 («Sí, entrega común») | `src/data/compartir.js`, `vercel.json`, `src/components/PliegueTema.jsx`, `src/lib/ics.js` |
| DEC-039 | 07/12/2026 | La entrega de Ladera conserva el nombre V4.10.9 del plan, pero `package.json` pasa a 4.12.2: la versión del paquete no puede bajar de 4.12.1. `CHANGELOG.md` la registra como «V4.10.9 · versión 4.12.2» y sus documentos se llaman `ESTADO_V4.10.9.md` y `VALIDACION_V4.10.9.md`. Las demás demos de V4.10 siguen la misma regla. Ian la aprobó el 7/12/2026 | ACEPTADA | Conversación con Ian, 07/12/2026 («Sí, así queda») | Numeración |
| DEC-040 | 07/12/2026 | Medir la carga con visitantes reales mediante Vercel Speed Insights (`@vercel/speed-insights`, Apache 2.0), cargado solo en las compilaciones de Vercel, después de la página y con la ruta sin parámetros. Se descarta Umami, que necesita un servidor propio. `/privacidad` dice qué se envía. React pasa a 19.3 en la misma entrega y se queda aunque suma 8.4 KB al código inicial y deja el presupuesto con 0.5 a 0.7 KB de margen (Ian, 7/12/2026) | ACEPTADA | Conversación con Ian, 07/12/2026 (elección de herramientas) | `src/main.jsx`, `vite.config.js`, `/privacidad`, `RENDIMIENTO.md`; Ian lo activa en el panel de Vercel |
| DEC-041 | 07/12/2026 | Las imágenes generadas con IA no están prohibidas en las demos. Se prefieren fotos reales que ya existen (con licencia libre) porque ahorran trabajo y tiempo: no hay que generarlas, revisar sus defectos ni rehacerlas. Se usan donde no hay foto que sirva o para igualar fotos ya elegidas, nunca con personas que parezcan clientes o profesionales reales de la demo | ACEPTADA | Conversación con Ian, 07/12/2026 (corrección a la revisión con herramientas nuevas) | `FICHA_CAFE.md`, `FICHA_GIMNASIO.md`, `FICHA_TALLER.md`, `FICHA_INMOBILIARIA.md` |
| DEC-042 | 07/12/2026 | El selector de tema de Brío deja de flotar: va en el encabezado, plegado en un botón con la paleta a cualquier ancho. El plegado de V4.12.1 (DEC-038) no bastaba: en el teléfono el botón caía sobre el disco, y en el escritorio el selector tapaba la barra de «Natura». La investigación proponía plegarlo o llevarlo a la barra de demo; se eligió el encabezado de Brío porque ahí ya están las acciones de la persona («Entrar», «Menú») y la barra de demo es común a todas las demos. Psicólogo y Taller siguen con su selector flotante plegado | ACEPTADA | Conversación con Ian, 07/12/2026 («Sí, Brío», sobre la mejora 4.2 de `07_Brio.md`); Ian puede pedir otro lugar al revisar | `src/giros/gimnasio/components/SelectorTema.jsx`, `gimnasio.css`, `FICHA_GIMNASIO.md` |

## Excepciones a reglas del handbook

Ninguna. Las reglas que hoy no aplican (GEN-006 y GEN-012, por no haber servidor) están en `HANDBOOK.md` como «N/A» con su motivo, no como excepción.
