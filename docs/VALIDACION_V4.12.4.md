# Validación de V4.12.4

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida.

| Comando | Resultado |
| --- | --- |
| `npm run audit:presupuesto` sobre `main` (`e973809`) | **Falla:** JavaScript inicial 94.1 KB de 94 (portada) y 86.3 de 86 (demás rutas) |
| `npm run audit:presupuesto` con la corrección | Código 0: 93.3 y 85.5 KB. CSS: 9.1 y 5.6 KB |
| `npm run build` | Código 0. La compilación local no contiene Speed Insights |
| `npm run lint` | Código 0 |
| `npm test` | Código 0: 481 pruebas en 55 archivos (3 nuevas) |
| `tests/v4124-speed-insights.test.js` con el `App.jsx` de `main` | Falla, como se espera: «solo src/main.jsx menciona @vercel/speed-insights» |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades |
| Sitio publicado, `/_vercel/speed-insights/script.js` | 200: Speed Insights está activado |
| Sitio publicado en Edge, `/cafe/origen?prueba=claude#lotes` | Un solo script de Speed Insights; sin errores en la consola. No se registró ningún envío de mediciones (ver «Sin comprobar» en `ESTADO_V4.12.4.md`) |

Las suites de navegador no se repitieron: el cambio quita dos líneas de `App.jsx` que no dibujan nada, y las suites ya pasaron sobre V4.12.3, que no tenía el componente.
