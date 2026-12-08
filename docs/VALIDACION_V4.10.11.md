# Validación de V4.10.11

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. La suite y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 (`format:check` marca todos los archivos en Windows con `core.autocrlf=true`; ver `VALIDACION_V4.12.8.md`) |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 520 pruebas en 60 archivos. Nuevas: 7 en `v41011-psicologo` |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 93.4 KB en la portada y 85.6 KB en las demás rutas (0.1 KB más que V4.12.8, por la precarga de fuentes de Cuaderno; límites de 94 y 86 KB) |
| `npm run test:browser` (`scripts/verify-psicologo.mjs`) | Código 0: 26 de 26 escenarios, con axe en cada página. Nuevos: «Cabecera que acompaña» (tres temas), «Cabecera en el teléfono», «Movimiento al bajar» y «Subrayado de Cuaderno al entrar» (con y sin movimiento reducido) |
| `npm run audit:encimados` en `/psicologo`, por tema | 0 casos en Sala con luz, Neblina y Cuaderno |
| `npm run audit:cwv` en `/psicologo`, por tema | Igual que V4.12.8 en la misma máquina; ver abajo |

## Carga (laboratorio)

Teléfono de 390 px, CPU 4× más lenta y red 4G lenta. Cuatro mediciones por tema, alternando la rama con una compilación de V4.12.8.

| Tema | V4.12.8 | V4.10.11 | CLS |
| --- | --- | --- | --- |
| Sala con luz | 2.10 a 2.63 s | 2.09 a 2.72 s | 0.000 |
| Neblina | 2.32 a 2.36 s | 2.32 a 2.78 s | 0.053 (igual que V4.10.5) |
| Cuaderno | 2.69 a 3.12 s | 2.70 a 3.21 s | 0.033 (antes 0.035) |

**Cuaderno, segunda ronda** (más tarde, con la máquina más lenta: todo mide más). Cuatro corridas alternadas:

| Tema | Sin precarga de fuentes | Con precarga de fuentes | CLS |
| --- | --- | --- | --- |
| Cuaderno | 2.92 a 3.09 s | 2.75 a 3.02 s (menor en las cuatro) | 0.033 → 0.000 |
| Sala con luz | 2.63 a 2.72 s | 2.59 a 2.86 s | 0.000 |
| Neblina | 2.61 a 2.75 s | 2.47 a 2.96 s | 0.053 |

V4.10.5 compilada y medida el mismo día da lo mismo que esta rama en Cuaderno (2.87 a 3.44 s contra 2.85 a 3.54 s): no hay retroceso. Detalle en `ESTADO_V4.10.11.md` y `RENDIMIENTO.md`.

## Lo que encontraron las pruebas

- **Las animaciones ligadas al desplazamiento siempre dicen «corriendo»:** la auditoría esperaba a que terminaran todas y se quedaba esperando la de la cabecera de Neblina. Ahora solo espera las que siguen el reloj del documento.
- **El selector plegado:** los escenarios de cambio de tema lo abren primero (`abrirTemas`), como en Brío.
- **El marcatexto de Cuaderno al cargar:** los títulos de más abajo pasan de trazo completo a vacío en 300 ms al aplicarse las entradas. Ocurre fuera de la pantalla y no se ve; la prueba espera a que termine antes de medir.

## Revisión

- **Capturas** a 390 y 1280 px en los tres temas, arriba y tras bajar: encabezado pegado, selector desplegado sin tapar nada, «Agenda» en la primera pantalla, Honorarios con su línea nueva, marcatexto en los títulos de Cuaderno y foto de Neblina borrosa al asomarse.
- **Sin comprobar en un dispositivo real:** el encabezado que se esconde con el desplazamiento táctil de Safari de iOS, y el desenfoque de Neblina en Safari, que aún no tiene `animation-timeline` (ahí la foto queda nítida).

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Orden de Ian del 7/12/2026 (DEC-043: «comenzando con Psicólogo»), con la investigación `04_Psicologo.md`, `13_Encabezado_y_movimiento.md` y `14_Sitios_de_referencia.md` |
| G1 Arquitectura | Aprobado | Todo en el navegador, sin servidor ni dependencias. El encabezado es un gancho común (`useEncabezadoAlBajar`) que solo marca atributos; el movimiento lo hace el CSS de cada demo |
| G2 Diseño | Aprobado | Ficha respetada y actualizada: una sola acción con acento, un marcatexto por título, nada se mueve solo. Se dejó fuera el arco de Sala y encoger el encabezado del escritorio |
| G3 Implementación | Aprobado | Lint, formato, 520 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; 0 vulnerabilidades. Nada nuevo se guarda ni se envía |
| G5 Accesibilidad | Aprobado | axe sin fallos en los cinco anchos. El enlace de la sección visible lleva `aria-current`; «Agenda» conserva el nombre «Agenda una llamada»; el encabezado no se esconde con el foco del teclado dentro ni con el menú abierto; todo el movimiento nuevo tiene versión reducida |
| G6 Rendimiento | Aprobado con observación | Presupuesto dentro. Sala y Neblina, iguales a V4.12.8; Cuaderno, sin salto y algo más rápido con la precarga de fuentes, pero sobre 2.5 s en el laboratorio de Edge, como V4.10.5 medida hoy |
| G7 Publicación | No ejecutado | Ian abre el pull request, después del de las notas de V4.12.8 |
