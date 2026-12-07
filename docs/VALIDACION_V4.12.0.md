# Validación de V4.12.0

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Los navegadores de Playwright no están instalados en este equipo, así que las suites y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`).

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm run format:check` | Código 0 con `--end-of-line auto`. Sin esa opción falla en 354 archivos solo por los finales de línea CRLF de la copia en Windows (`core.autocrlf=true`); en CI, sobre Linux, no aplica |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades con las tres dependencias nuevas |
| `npm test` | Código 0: 441 pruebas en 50 archivos; las 17 de `tests/v4120-inmobiliaria.test.jsx` son nuevas |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 84.6 KB en la portada y 76.8 KB en las demás rutas, sin cambio. Celosía: 14.8 KB de JavaScript y 4.0 KB de CSS. Visor 360°: 170.5 KB de 185 KB, medido aparte |
| `npm run test:browser:inmobiliaria` | Código 0: 5 de 5 (320, 390, 768, 1024 y 1440 px) |
| `npm run test:browser:cv` | Código 0: 5 de 5 (el catálogo y el cotizador cambiaron) |
| `npm run audit:cwv` | Código 0 en seis rutas (tabla siguiente) |
| `npm run audit:encimados` | Código 0: sin textos encimados ni desbordes en seis rutas y siete tamaños |

## Qué recorre la suite de navegador

En cada ancho, la suite revisa cinco rutas: Inicio, el piso 5, un departamento disponible (5B), uno vendido (5C) y Créditos. En cada una comprueba:
- un solo h1;
- ningún `href="#"`;
- sin desbordes;
- axe sin fallos, después de que terminen las animaciones.

Además:
1. La torre gira con los botones y el control deslizante, y la lista marca el piso sobre la imagen.
2. A partir de 1024 px, el arrastre con el ratón gira la torre y un toque sobre la silueta del piso 8 abre su ficha.
3. El recorrido 360° abre con la política de contenido aplicada, dibuja el lienzo y los marcadores, y cambia al baño.
4. El plan de contado de 5B da $4,248,900.
5. El apartado pasa por sus estados, el plano del piso lo muestra como «tuyo» y se cancela.
6. La visita se agenda.
7. «Cotiza un sitio como este» lleva a `/cotizador?demo=celosia`.

La suite falla si aparece un mensaje de la política de contenido en la consola, un error de página, un envío POST o un 404 local.

## Carga (laboratorio de `RENDIMIENTO.md`)

| Ruta | LCP | CLS | Elemento principal |
| --- | --- | --- | --- |
| `/inmobiliaria` | 2.03 s | 0.001 | Vista de la torre |
| `/inmobiliaria/depa/5B` | 2.06 s | 0.000 | Descripción |
| `/inmobiliaria/depa/12PO` | 2.04 s | 0.001 | Descripción |
| `/inmobiliaria/depa/5C` | 1.96 s | 0.000 | Descripción |
| `/inmobiliaria/piso/5` | 1.96 s | 0.001 | Título |
| `/inmobiliaria/creditos` | 1.79 s | 0.000 | Párrafo |

**Antes de corregir los respaldos:** 5B tenía un CLS de 0.168 (el título pasaba a dos líneas al llegar Archivo extendida) y Créditos, de 0.199 (cada párrafo ganaba una línea).

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido y decisiones de Ian del 7/12/2026 (DEC-034 a DEC-036) |
| G1 Arquitectura | Aprobado | Ruta perezosa propia; el visor, en un trozo que baja solo al abrir el recorrido (DEC-035) |
| G2 Diseño | Aprobado | `FICHA_INMOBILIARIA.md`; revisado en el navegador a 390 y 1440 px |
| G3 Implementación | Aprobado | Lint, formato, 441 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Política de contenido aplicada en la suite, sin mensajes en la consola. Sin envíos POST. Dependencias de producción sin vulnerabilidades. Lo apartado se queda en el navegador y no lleva datos personales |
| G5 Accesibilidad | Aprobado | axe sin fallos en cinco rutas y cinco anchos; la torre y el plano también se usan con teclado y desde listas. La revisión manual con TalkBack queda pendiente, como en las demás demos |
| G6 Rendimiento | Aprobado | LCP de 2.06 s o menos y CLS de 0.001 o menos; presupuesto con el visor medido aparte |
| G7 Publicación | Aprobado | Ian la integró con el pull request #96 y está publicada (anotado en V4.12.1) |
