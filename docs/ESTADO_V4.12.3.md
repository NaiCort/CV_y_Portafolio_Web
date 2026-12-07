# Estado de V4.12.3 · React 19.3 y Vercel Speed Insights

7 de diciembre de 2026. Pedido de Ian: instalar las herramientas que la investigación del mismo día dio por necesarias. Para el sitio eligió React 19.3 y Vercel Speed Insights (DEC-040). Rama `claude/herramientas-v4.12.3`, que sale de `claude/ladera-v4.10.9`: se integra después de V4.12.1 y de V4.10.9.

## Construido

- **React y React DOM 19.3.1** (antes 19.2.7). Sin cambios de código. Abre la puerta a `<ViewTransition>` estable, pensado para la transición entre Rosales y Vértice en Taller; esta entrega no lo usa todavía.
  - **Costo medido:** unos 8.4 KB más de JavaScript inicial en cada ruta. El presupuesto pasa, pero con 0.7 KB de margen en la portada y 0.5 KB en las demás rutas (`VALIDACION_V4.12.3.md`). Ian decidió dejar 19.3 de todos modos (7/12/2026): lo siguiente que entre al código inicial tendrá que compensarse.
- **Vercel Speed Insights** (`@vercel/speed-insights` 2.1.1, Apache 2.0):
  - `vite.config.js` define `__SPEED_INSIGHTS__` con `VERCEL === "1"`, y `__SPEED_INSIGHTS_CONFIG__` con la configuración que Vercel pasa al compilar;
  - `src/main.jsx` lo carga después del evento `load`, cuando el navegador está libre (`requestIdleCallback`, cuatro segundos como máximo), en un trozo aparte;
  - `beforeSend` quita de la dirección lo que sigue a «?» o «#»;
  - el script (`/_vercel/speed-insights/script.js`) y los envíos son del mismo sitio: la política de contenido no cambia (`SEGURIDAD.md`);
  - en local, en las pruebas y en la vista previa el bloque desaparece al compilar: el presupuesto y las suites no cambian.
- **`/privacidad`:** un párrafo nuevo dice qué envía el navegador (ruta sin parámetros, tipo de dispositivo, navegador, sistema operativo, velocidad aproximada de la conexión, país y los tiempos), que no usa cookies y que Vercel no liga las mediciones a la persona ni a su IP. La frase «herramientas de analítica» pasa a «analítica de visitantes». Fecha del aviso: 7 de diciembre de 2026.
- **Dependencias de desarrollo:** `npm audit fix` actualiza `cross-spawn` y `minimatch` (dentro de ESLint). SEC-008 queda aprobado.
- **Documentos:** `CHANGELOG.md`, `DECISIONES.md` (DEC-040), `SEGUIMIENTO.md`, `RENDIMIENTO.md` (Unlighthouse), `SEGURIDAD.md`, `CLAUDE.md` y `docs/README.md`.

## Unlighthouse

Corrió fuera del repositorio (con `npx`, sin dependencia nueva) sobre la vista previa de Ladera. Resultados en `RENDIMIENTO.md`. Dos cosas para revisar con datos reales antes de tocarlas: el CLS de `/privacidad` (0.091) y el disco de la portada de `/gimnasio` (0.062).

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.3.md](VALIDACION_V4.12.3.md)).
- Desplegado en producción: sí, con el pull request #100. Después entró el #99 de Vercel, que lo duplicó; lo corrige V4.12.4 (`ESTADO_V4.12.4.md`).

## Pendiente

- **Ian:**
  - activar Speed Insights en la pestaña Speed Insights del proyecto, en el panel de Vercel. Sin activarlo no se mide nada: la ruta del script no existe (así pasa en la vista previa local) y el sitio no se afecta;
  - abrir los pull requests en orden: V4.12.1, V4.10.9 y V4.12.3.
- **Sin comprobar:**
  - **el envío real a Vercel:** en local el script no existe (404). En la vista previa del pull request, con Speed Insights activado, la consola no debe mostrar errores de la política y la pestaña de red debe mostrar el envío a `/_vercel/speed-insights/`;
  - **la configuración que Vercel pasa al compilar** (`VERCEL_OBSERVABILITY_CLIENT_CONFIG`): si la usa, el script queda en otra ruta del mismo sitio, que también cabe en `'self'`.
- **Límite del plan Hobby:** 10,000 eventos cada 30 días, sin costo. Si se acercan al límite, `sampleRate` en `src/main.jsx` envía solo una parte.
