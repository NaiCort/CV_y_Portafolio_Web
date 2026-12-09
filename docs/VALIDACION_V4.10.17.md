# Validación de V4.10.17

**Entorno:** Node 26.14.0, Windows 11, 9 de diciembre de 2026. Las suites de navegador corren sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm test` | Código 0: 599 pruebas en 68 archivos. Las 13 nuevas de `v41017-brio` cubren: cálculos del giro (ángulo, diferencia más corta, velocidad al soltar solo con los últimos 100 ms y con tope, fricción); las dos capas del disco; las dos líneas del título hacia `var(--b-encuentro, 60%)`; los datos de sucursal (estado ahora, cercanas por distancia, espacios); la página de Natura con su índice, el evento y los precios; un `id` inválido; el enlace desde Inicio; el planeador sin datos personales; el selector de objetivo; Clases con `?disciplina=`; el precio para dos ($809 y «$1,618 entre los dos»); quién es quién; las fechas del evento. También se ajustaron la prueba de V4.10.16 (título) y la de Planes (10 preguntas) |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial sin cambio: 93.4 de 94 KB en la portada y 85.6 de 86 KB en las demás rutas. La ruta más pesada pesa 61.0 de 70 KB |
| `npm run test:browser:gimnasio:v41017` | Código 0: 6 de 6, a 390 px con y sin movimiento y a 1440 px, con axe en cada escenario. Ver el detalle abajo |
| `npm run test:browser:gimnasio:v41016` | Código 0: 12 de 12 |
| `npm run test:browser:gimnasio` | Código 0: 5 de 5, de 320 a 1440 px |
| `node scripts/encimados.mjs`, Cobalto y Distrito | Cero casos en las cinco páginas de sucursal, Clases, Planes y Primera visita, de 320 a 1980 px. En Inicio quedan seis falsos positivos, los mismos que en `main` medido igual: textos recortados dentro de la pantalla del teléfono y de la lista de sucursales |
| `node scripts/cwv.mjs`, rama y `main` intercaladas tres veces | Portada: mediana de 2.56 s en la rama y 2.61 s en `main`. Planes: 2.52 y 2.44 s. Mismo CLS (0.003 a 0.004). La página de sucursal mide de 2.45 a 2.47 s con CLS 0.002. Hoy el equipo mide unos 0.3 s más que en V4.10.16, también en `main` |

**Qué revisa `test:browser:gimnasio:v41017`:**

- **El disco:**
  - `touch-action: pan-y`;
  - un arrastre rápido lo gira más de 45° y lo marca como agarrado;
  - al soltar sigue girando con inercia y luego se detiene;
  - con movimiento reducido no sigue girando.
- **El título:**
  - en reposo, 112 % y 55 %;
  - al bajar 300 px, 60 % y 60 % (sin cambio con movimiento reducido);
  - el alto no cambia, «en las cinco.» cabe en su renglón y nada se sale del ancho.
- **La página de sucursal:**
  - de la lista a Los Lagos, con una transición de vista, o ninguna con movimiento reducido;
  - la página empieza arriba y nada se sale del ancho;
  - el índice marca «Precios» y en el escritorio se queda a la vista;
  - el planeador arma un plan;
  - una sucursal cercana lleva a Centro, arriba de la página.

## Revisión

- **Capturas en Edge:**
  - página de sucursal en Cobalto a 1440 px y en Distrito a 390 px;
  - planeador con su plan;
  - evento, planes para dos y quién es quién;
  - selector de objetivo;
  - disco girando a mano en el escritorio y en el teléfono.
- **Fallos encontrados y corregidos en el camino:**
  - el minificador quitaba `animation: linear both` y el título se quedaba en 112 %;
  - la clase `.b-estado` chocaba con la de Mis reservas;
  - decía «1 lugares libres»;
  - el botón del primer paso se partía en tres renglones;
  - la lista de pasos salía sin números;
  - la inercia dejaba una cola lenta de casi 4 s;
  - la leyenda oculta del selector de objetivo desbordaba 3 px en el teléfono;
  - en el teléfono, el nombre de la sucursal ya estaba fuera de pantalla y no había transición.
- **Sin comprobar:** Safari y un teléfono real.
