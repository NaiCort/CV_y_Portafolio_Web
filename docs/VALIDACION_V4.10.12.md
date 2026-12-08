# Validación de V4.10.12

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. La suite y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 535 pruebas en 61 archivos. Nuevas: 15 en `v41012-psicologo` (3 de la tercera parte) |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 93.4 KB en la portada y 85.6 KB en las demás rutas, igual que V4.10.11 |
| `npm run test:browser` (`scripts/verify-psicologo.mjs`) | Código 0: 28 de 28 escenarios, con axe en cada página. Nuevo en la tercera parte: «Arco e ilustraciones de Sala», con y sin movimiento reducido. «Velo, respiración y mapa» ahora comprueba las tres fases del velo, su origen en la paleta y el ritmo cuadrado. «Subrayado de Cuaderno al entrar» mide el trazo de la palabra marcada y el dibujo del margen |
| `npm run audit:encimados` en `/psicologo`, por tema | 0 casos en Sala con luz, Neblina y Cuaderno, también tras la tercera parte |
| `npm run audit:cwv` en `/psicologo`, por tema | Primera parte: Sala con luz 2.57 s, Neblina 2.35 s y Cuaderno 2.55 s; CLS 0.000, 0.053 y 0.000. Segunda parte, alternada con la primera en una hora lenta de la máquina: medianas de 2.84 s contra 2.70 s en Sala, 3.00 s contra 2.94 s en Cuaderno y 2.69 s contra 2.76 s en Neblina, dentro del ruido (`RENDIMIENTO.md`). Tercera parte, cuatro corridas alternadas contra la segunda: medianas de 2.12 s contra 2.13 s en Sala, 2.36 s contra 2.35 s en Cuaderno y 2.36 s contra 2.34 s en Neblina; CLS igual |

## Revisión

- **Cuadros del velo** a 120, 300, 600, 820, 960 y 1100 ms en los tres cambios (Sala a Neblina, Neblina a Cuaderno y Cuaderno a Sala), a 1280 px:
  - el círculo nace en la paleta;
  - el nombre se lee durante la cobertura y la pausa;
  - cada tema se despide como se planeó.
- **Bruma de Neblina, con las animaciones en pausa** a 150 y 300 ms del descubrimiento: la primera versión se despejaba casi entera a los 150 ms. Se acortó el borde difuso a media pantalla y se cambió a una curva que arranca despacio; ahora se ve subir.
- **«Respira conmigo»** a 390, 1024 y 1440 px en los tres temas, en reposo y a mitad del ritmo cuadrado:
  - los botones de opción tomaban el estilo general de los campos del formulario (48 px de alto, a todo el ancho) y se excluyeron de esa regla;
  - la lámpara de Neblina ya no toca el párrafo.
- **Segunda parte, páginas completas** a 390 y 1440 px en los tres temas:
  - ondas y grano en Sala;
  - retrato 4:3 con el título y la acción en la primera pantalla del teléfono;
  - fotos de Neblina que salen de la bruma;
  - dibujos y palabra marcada en las once secciones de Cuaderno;
  - palomita en la confirmación de Sala y Cuaderno.
- **Lo que encontró la revisión:**
  - la palomita usaba la clase `.p-check`, que ya era la del casillero del aviso de privacidad, y lo encimaba con «Enviar»; se renombró a `.p-palomita`;
  - al cargar, los dibujos se «destrazaban» con su transición; ahora la transición solo existe al entrar (`.p-visto`).
- **Tercera parte:**
  - el arco a 1280 y 390 px, arriba y tras bajar 300 px: a medio camino mide 112 px de radio y escala 1.025; al final, 24 px y 1.04;
  - las ilustraciones de «Cómo trabajo» en los tres temas a 1280 y 390 px (en Cuaderno, ocultas). A 96 px se veían chicas junto al título y se subieron a 112 px (120 en Neblina, 88 en el teléfono);
  - Caveat con y sin `calt`, y Literata original y recortada, lado a lado en Edge: el texto, los acentos, «¿¡», las comillas, la flecha y los grosores 400, 500, 600 y 700 se ven igual.
- **Sin comprobar en un dispositivo real:** el velo en Safari de iOS (`mask-image` sin prefijo desde Safari 15.4) y en un teléfono lento.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedidos de Ian del 8/12/2026: respiración cuadrada legítima, transición menos plana y tiempos con fundamento; luego «Terminar Psicólogo» con lo que no necesitaba su decisión; luego su aprobación del arco, de `fonttools` y de ilustraciones junto a las fotos, sin reemplazarlas |
| G1 Arquitectura | Aprobado | Todo en el navegador, sin dependencias. El velo sigue siendo un elemento de la página, no View Transitions, para funcionar igual en todos los navegadores |
| G2 Diseño | Aprobado | Ficha actualizada. Nada se mueve solo: el velo solo aparece al elegir un tema y la respiración solo corre a petición |
| G3 Implementación | Aprobado | Lint, formato, 535 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas en el proyecto (`fonttools` solo está en la máquina, para generar las fuentes); nada nuevo se guarda ni se envía. Las fuentes recortadas respetan la licencia OFL (sin nombre reservado) |
| G5 Accesibilidad | Aprobado | axe sin fallos en los cinco anchos. La elección de ritmo es un grupo con leyenda y botones de opción nativos de 44 px de alto; el estado anuncia cada fase. El velo está oculto a los lectores de pantalla y no existe con movimiento reducido |
| G6 Rendimiento | Aprobado | Código inicial igual; carga dentro del ruido de la máquina, sin saltos (CLS igual). El velo anima propiedades del compositor, salvo la máscara de Neblina (450 ms, solo al cambiar de tema) |
| G7 Publicación | No ejecutado | Ian abre el pull request |
