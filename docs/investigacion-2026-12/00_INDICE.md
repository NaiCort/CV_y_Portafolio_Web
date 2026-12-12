# Investigación de mejoras · índice y prioridades

7 de diciembre de 2026. **Pedido de Ian:** investigaciones independientes sobre cómo mejorar cada demo existente (incluso empezando de cero) y el CV y portafolio web, con las herramientas que ya tenemos, las que ya investigamos, las que falta instalar y las que no habíamos considerado.

**Nada de esto cambió los repositorios.** Son documentos locales; si Ian quiere, se pueden pasar a `docs/` del portafolio.

## Cómo se hizo

1. **Contexto interno:**
   - fichas de identidad, `SEGUIMIENTO.md`, `PLAN_V4.8.md`, `RENDIMIENTO.md`, `DECISIONES.md`;
   - los estados y validaciones;
   - el código de las piezas clave (torre de Celosía, portada de Patio 12, prerender, `vercel.json`, `package.json`).
2. **Auditoría del sitio publicado** (`e4658a7`):
   - las ocho demos, el CV y el cotizador, a 1440 y 390 px, en el navegador de la app;
   - comprobaciones con JavaScript en la página donde algo se veía raro.
3. **Herramientas:**
   - lo instalado en el repositorio y en la PC (incluida la GPU, medida hoy);
   - versiones, licencias y precios de 2026 verificados en la web.
4. **Referentes por giro:** guías del sector 2026 para restaurantes, cafés, gimnasios, talleres, despachos contables, psicoterapia, revistas e inmobiliarias. La mayoría son de proveedores de software con interés comercial, y cada documento lo advierte.

**Aviso de método:** el panel del navegador de la app estaba **oculto**, así que las páginas corrían en segundo plano y las animaciones se retrasaban. Dos «fallos» aparentes (botones de Patio 12 invisibles por más de 7 s y la foto de Ladera vacía a los 4 s) resultaron ser eso, y **no se reportan como fallos**. Toda medición de carga o movimiento debe hacerse con las suites de Playwright.

## Documentos

| # | Documento | Qué cubre |
| --- | --- | --- |
| 01 | [Herramientas](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/medios/herramientas-demos-web.md) | Lo instalado, lo investigado y lo nuevo, con costo y veredicto. Común a todo. En el Handbook desde V4.12.20 |
| 02 | [CV y Portafolio](02_CV_y_Portafolio.md) | Portada, catálogo de demos y lo común del sitio |
| 03 | [Cotizador](03_Cotizador.md) | Ajustes de V4.11 y lectura de precios |
| 04 | [Psicólogo](04_Psicologo.md) | Valeria Romero, tres temas |
| 05 | [Patio 12](05_Patio12.md) | Restaurante |
| 06 | [Ladera](06_Ladera.md) | Café. **Siguiente entrega (V4.10.9)**, escrito como lista de trabajo |
| 07 | [Brío](07_Brio.md) | Gimnasio, Cobalto y Distrito |
| 08 | [Rosales y Vértice](08_Rosales_Vertice.md) | Taller mecánico |
| 09 | [Cotejo](09_Cotejo.md) | Despacho contable |
| 10 | [Revista](10_Revista.md) | Rubor, Prisma y Umbral |
| 11 | [Celosía](11_Celosia.md) | Showroom inmobiliario (mejora aplazada por Ian; queda investigada) |
| 12 | [Herramientas nuevas por demo](12_Herramientas_nuevas_por_demo.md) | Por la tarde: qué aporta lo instalado hoy, con Unlighthouse en 74 rutas, impeccable en 19 y la prueba de edición de ComfyUI |
| 13 | [Encabezado fijo y movimiento](13_Encabezado_y_movimiento.md) | Por la noche: encabezado que se pierde al bajar en seis demos (medido), solución común, lista por demo de estructura, diseño y animación, y dónde va el *motion design* complejo |
| 14 | [Sitios de referencia](14_Sitios_de_referencia.md) | Los 61 sitios de las listas de Ian (Awwwards, gimnasios, revistas, portafolios), el servicio de Fiverr y el tutorial de TikTok: con qué están hechos, cómo logran cada efecto, patrones de rendimiento y qué sirve para cada demo |
| 15 | [Herramientas para Blender](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/modelado-y-animacion-3d/herramientas-blender.md) | En el Handbook desde V4.12.20. Qué añadir a Blender 5.3 para subir la calidad: lo que ya trae (panorama 360° probado), servidor MCP oficial, recursos CC0, extensiones por necesidad con versión y tamaño, IA 3D en 8 GB, salida a la web, aporte por demo y lista para aprobar |
| 16 | [Respiración y transiciones](../INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md) (vive fuera de esta carpeta; la copia idéntica que había aquí se quitó en V4.12.19) | Respiración cuadrada, lenta (6 por minuto) y del NHS con sus fuentes y riesgos; tiempos de interfaz (NN/g, Material), tiempo de lectura de una etiqueta y la coreografía del cambio de tema de Psicólogo (V4.10.12). Cuadros del velo en `capturas-16/` |
| 18 | [Brío, tercera vuelta](18_Brio_tercera_vuelta.md) | Los 20 sitios de gimnasios que Ian pidió analizar el 9/12/2026: qué se toma para Brío, en orden, y qué no. Construido en V4.10.17 |
| 19 | [Rosales y Vértice, segunda vuelta](19_Taller_segunda_vuelta.md) | Recorrido y medición del Taller el 10/12/2026 y la lista que Ian aprobó («Todas, con A4»). Construido en V4.10.18 |
| 20 | [Cotejo, segunda vuelta](20_Cotejo_segunda_vuelta.md) | Recorrido y medición de Cotejo el 10/12/2026: fechas de 2025 en el expediente, CLS del título, calculadoras sin tope de RESICO, y la lista, construida completa en V4.10.19 |
| 21 | [Cotejo, portada con celdas](21_Cotejo_portada_celdas.md) | Pedido de Ian del 12/12/2026: el libro mayor de la portada con la cuadrícula de V4.8.3, celdas palomeadas y celdas que se rellenan con el cursor sin tocar el texto. Construido en V4.10.20 |

## Hallazgos que afectan a todo el sitio

1. **Los enlaces de las demos no se comparten bien.**
   - Todas las rutas que no son la portada reciben `app.html`, con `og:title` = «Ian Habid Aldana Martínez · CV y portafolio», sin descripción ni imagen.
   - WhatsApp y LinkedIn no ejecutan JavaScript, así que un enlace a Ladera o a Brío se ve como el del CV.
   - **Arreglo:** ampliar `scripts/prerender.mjs` para escribir una cabecera propia por página de entrada, con `og:image` de 1200 × 630 (`02`, 4.1).
   - **Es la mejora con más impacto y menos trabajo de toda la investigación.**
2. **Los selectores de tema tapan contenido en el teléfono:**
   - en Psicólogo tapan el párrafo de entrada;
   - en Brío flotan sobre el disco;
   - en Taller no dicen qué hacen.

   Una sola solución para las tres demos: plegado o en la barra de demo (`04`, 4.2).
3. **Faltan mediciones:**
   - la Revista no tiene mediciones en `RENDIMIENTO.md`;
   - el tema Distrito de Brío nunca se midió;
   - Taller sigue en 2.77 s.

   Medir antes de mejorar.
4. **Utilidades comunes que piden varias demos**, para hacerlas una vez en `src/lib/`, sin dependencias:
   - `.ics` (cita o reserva al calendario): Psicólogo, Patio 12, Ladera, Brío, Taller, Cotejo, Celosía;
   - compartir (Web Share);
   - imprimir con hoja de estilos de impresión: cotizador, Cotejo, Taller;
   - Wake Lock: Brío, Ladera.
5. **Animaciones ligadas al desplazamiento en CSS:** con soporte en Chrome y Edge 115+, Safari 26 y, según InfoQ, Firefox 159. Permiten:
   - el relieve de Ladera;
   - el disco de Brío;
   - la foto de Cotejo;
   - la barra de lectura de la Revista;
   - el giro de Celosía en el teléfono;

   todo sin JavaScript y sin KB nuevos. Siempre con `@supports` y movimiento reducido.
6. **Documentos desactualizados:** `SEGUIMIENTO.md` y `ESTADO_V4.12.0.md` dicen que V4.12.0 espera su pull request, pero ya está integrada y publicada. El Handbook va en 1.5.0 en su rama.

## Resumen por demo

| Demo | Estado | Las tres mejoras con más valor | ¿Empezar de cero? |
| --- | --- | --- | --- |
| CV y portafolio | Cerrado (v1) | Tarjetas al compartir por demo · casos de estudio con cifras medidas · quitar «CV visual · pronto» | No. La v2 (repositorio nuevo, quizá Astro) cuando haya proyectos reales |
| Cotizador | V4.11 pendiente | «Desde» y «completo» legibles · calendario de pagos y «qué pasa después» · Recorrido 360° en dos líneas (visor + imágenes) | No. Solo añadir «¿a qué demo se parece tu negocio?» |
| Psicólogo | Modelo, integrado | Acción principal visible en el teléfono · selector que no tape · `.ics` de la cita | No. Opción de demo hermana: «centro» con varias terapeutas |
| Patio 12 | Modelo, integrado | Menos barras antes de la comida en el teléfono · repetir pedido y filtros · «pide desde tu mesa» con QR | No. Opción de novena demo: «comida corrida» con modo dueño |
| Ladera | **Siguiente (V4.10.9)** | Lista fija con respaldo de Archivo medido · bolsa para recoger y cata · relieve ligado al desplazamiento | No (la v2 ya fue el reinicio) |
| Brío | Pendiente | Lista fija con respaldos por ancho de Anybody y mapa compartido · reserva con cupo y lista de espera · el disco «carga» peso según el plan | No |
| Rosales y Vértice | Pendiente | Carga a 2.5 s · transición entre talleres · consulta como inspección digital con fotos | No |
| Cotejo | Pendiente | Lista fija · tasas con vigencia y prueba que avisa · cuadrícula tipo hoja de cálculo con Calculadoras como hoja | No |
| Revista | Cerrada | Decidir el enlace (sí, fuera de la lectura) · medir las tres cabeceras · relato ligado al desplazamiento en Prisma | No. Opción: cabecera «periódico local» |
| Celosía | Integrada, mejora aplazada | Imágenes nuevas en Blender (torre, noche, interiores propios, planos) · pantalla completa con inercia · carga escalonada del giro | **Sí, la parte visual**; la lógica se queda |

## Orden propuesto

Respeta el orden vigente del plan (Ladera, Brío, Taller, Cotejo, Revista, V4.11) y mete lo transversal donde menos estorba. **Decide Ian.**

| Paso | Qué | Por qué ahí |
| --- | --- | --- |
| 0 | **Limpieza:** documentos de V4.12.0 y del Handbook al día; pull request del Handbook (lo abre Ian) | Ya estaba pendiente |
| 1 | **Entrega común pequeña** (o dentro de V4.10.9): tarjetas al compartir por demo, selectores de tema plegados, utilidades `.ics`, compartir e imprimir, y quitar «CV visual · pronto» | Beneficia a las ocho demos a la vez y es poco trabajo. Las demos siguientes ya usarían las utilidades |
| 2 | **Ladera V4.10.9** (`06`) | Siguiente en el plan |
| 3 | **Brío** (`07`) | Comparte con Taller la técnica del mapa y del selector |
| 4 | **Taller** (`08`) | Incluye la carga de 2.77 s |
| 5 | **Cotejo** (`09`) | Con la cuadrícula de Ian |
| 6 | **Revista:** decisión y mediciones (`10`) | Poco trabajo |
| 7 | **V4.11, cotizador final** (`03`) | Necesita el precio del recorrido 360°, que mejora con la prueba de render de Celosía |
| 8 | **Celosía, mejora visual** (`11`) | Aplazada por Ian. Puede empezar con una prueba de render pequeña antes de V4.11 para fijar el precio de DEC-037 |
| 9 | **Después de V4.11:** inglés, casos de estudio y miniaturas animadas (`02`) | Plan vigente |

## Decisiones que necesita Ian

1. ¿Entrega común pequeña antes de Ladera, o dentro de Ladera?
2. «CV visual · pronto»: ¿quitar ahora, o hacerlo junto con la versión en inglés?
3. **Instalaciones** (`01`, sección 8), todas sin costo:
   - React 19.3;
   - `motion` con `LazyMotion`;
   - GSAP, solo para Celosía y Revista;
   - Unlighthouse con `npx`;
   - Vercel Speed Insights;
   - ComfyUI con un modelo Apache 2.0;
   - `vite-plugin-pwa`, solo para Brío.
4. **Datos de campo:** Speed Insights o Web Analytics implican cambiar `/privacidad`. ¿Sí o no?
5. **Imágenes generadas:** Ladera, Brío y Taller las **prohíben** en su ficha. ¿Se permiten para Patio 12 (platos) y Celosía (texturas y ambientes, nunca personas), marcadas como tales?
6. **Revista:** ¿enlace al cotizador en la entrada y en Créditos?
7. **¿Demos nuevas?** «Centro» de psicología, «comida corrida» o periódico local. Ninguna es necesaria; son opciones.

## Lo que no se comprobó

- **Aspecto final** de los temas Neblina y Cuaderno, Distrito de Brío y Vértice: no los capturé terminados por el panel oculto; me apoyé en las fichas.
- **Tiempos reales de animación y carga en el sitio publicado:** solo valen las suites de Playwright.
- **Regla de Vercel:** si sirve `dist/<ruta>/index.html` con la regla actual (`/(.+)` → `/app.html`). Se prueba en una vista previa.
- **Soporte de Firefox 159** para animaciones ligadas al desplazamiento (fuente: InfoQ; no lo confirmé con Mozilla).
- **Licencias de modelos de imagen:** de fuentes secundarias. Confirmar en la página de cada modelo antes de usarlo.
- **Tiempo de render** de la torre nueva en la RTX 4060: requiere una prueba.
- **Precios de terceros** (Rive, Spline, Unicorn Studio): pueden cambiar. Los que importan para el cotizador se confirman el mismo día que se publiquen.
