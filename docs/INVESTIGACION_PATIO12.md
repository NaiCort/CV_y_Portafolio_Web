# Investigación y fuentes de Patio 12 (V4.10.13)

8 de diciembre de 2026. Fuentes de la entrega de Patio 12, por la regla DEC-045: todo dato de salud, dinero, ley o seguridad que muestre una demo cita su fuente aquí o en su ficha. El plan de mejoras viene de la investigación del 7 de diciembre (`_analisis/Investigacion-mejoras-2026-12-07/05_Patio12.md`, fuera del repositorio).

## 1. Filtro «Evitar» y aviso de contacto cruzado

**Lo que muestra la carta:** al elegir «Evitar leche», «Evitar huevo» o «Evitar trigo», la carta quita los platos cuya receta base de ejemplo declara ese alérgeno, y añade este aviso: «La cocina comparte superficies y utensilios: con una alergia, confirma con el local antes de pedir».

**Por qué el filtro no promete «libre de»:**
- FARE, la principal organización de pacientes con alergia alimentaria de Estados Unidos, explica que el contacto cruzado ocurre cuando un alérgeno pasa a otro alimento por superficies, utensilios, aceite o parrillas compartidos. Recomienda preguntar al restaurante cómo prepara cada plato y avisar de la alergia al pedir ([Avoiding Cross-Contact](https://www.foodallergy.org/resources/avoiding-cross-contact); [Dining Out](https://www.foodallergy.org/resources/dining-out)).
- Una receta sin el ingrediente no garantiza un plato sin rastros. Por eso el filtro dice «sin {alérgeno} en su receta base de ejemplo» y el aviso remite al local. Es la lectura más prudente de las dos fuentes.

**Por qué esos tres alérgenos:**
- La NOM-051-SCFI/SSA1-2010 (modificación publicada en el DOF el 27 de marzo de 2020) lista los ingredientes que causan hipersensibilidad y deben declararse en alimentos preenvasados: cereales con gluten (trigo, centeno, cebada, avena, espelta), crustáceos, huevo, pescado, cacahuate, soya, leche, nueces y sulfitos desde 10 mg/kg ([texto en el DOF](https://dof.gob.mx/2020/SEECO/NOM_051.pdf)).
- La FDA reconoce nueve alérgenos mayores en Estados Unidos: leche, huevo, pescado, crustáceos, nueces, cacahuate, trigo, soya y ajonjolí (sésamo), este último desde el 1 de enero de 2023 ([Food Allergies: What You Need to Know](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know)).
- La NOM-051 se aplica a alimentos preenvasados, no a la carta de un restaurante; aquí sirve como la lista oficial mexicana de referencia.
- En los 43 platos de ejemplo, los más frecuentes son leche (23), trigo (11) y huevo (10). El filtro ofrece esos tres; los demás (mostaza, nueces, pescado, cacahuate, sésamo, crustáceos, moluscos, cebada y gluten) siguen indicados en cada plato. Trece platos no declaran alérgenos específicos.
- «Evitar trigo» no es «sin gluten»: la cerveza declara cebada y gluten, no trigo, y sigue en la lista. Por eso el filtro se llama por el ingrediente y no por la dieta.

**Lo que no se afirma:** los nutrientes y los alérgenos de cada plato son de ejemplo, y la carta lo dice. No hay recomendaciones médicas.

## 2. Reserva: hora del local y archivo de calendario

- El archivo `.ics` sigue el estándar iCalendar ([RFC 5545](https://www.rfc-editor.org/rfc/rfc5545)), con la hora en UTC (`DTSTART` terminado en `Z`), para que el calendario la muestre bien en cualquier zona.
- La hora elegida es la del local: `instantInZone` la convierte a UTC con la zona del local (`Intl.DateTimeFormat`). Por ejemplo, las 19:00 en Ciudad de México (UTC−6) son las 01:00 UTC del día siguiente; en Los Ángeles en julio (UTC−7) son las 02:00 UTC.
- La descripción del evento dice que no es una reserva real.

## 3. Movimiento

- **El plato vuela al pedido:** técnica FLIP (*First, Last, Invert, Play*) con la Web Animations API, en 520 ms, solo con `transform` y `opacity`.
  - La investigación 05 proponía View Transitions; no sirven aquí porque el plato sale de un diálogo nativo, que vive en la capa superior y se cierra en el mismo momento.
  - La foto se mide antes de cerrar el diálogo y el botón «Pedido» después: con el diálogo abierto, el cuerpo de la página deja de desplazarse y la barra fija pierde su lugar.
  - Si la foto ya no se ve (en el teléfono, tras bajar hasta «Añadir»), el plato sale del botón pulsado como miniatura.
  - Con movimiento reducido no hay vuelo: solo cambia el número.
- **Seguimiento:** el trazo de cada etapa se dibuja de izquierda a derecha al alcanzarla (450 ms). La palomita de una etapa recién cumplida entra con un pequeño rebote (*overshoot*, 380 ms). Una etapa ya cumplida al abrir el panel no se anima.
- Los tiempos siguen DEC-045 y la ficha: de 100 a 500 ms en la interfaz; el vuelo pasa un poco (520 ms) porque recorre la pantalla.

## 4. Revisión de fotos, plato por plato

Se revisaron las 45 fotos de los 43 platos contra el nombre y la descripción. Coinciden 40. Las que no:

| Plato | Qué dice la carta | Qué muestra la foto |
| --- | --- | --- |
| Chilaquiles verdes | Totopos en salsa verde, con crema, queso y cebolla | Chilaquiles con crema y queso; la salsa no se ve verde |
| Quesadillas de queso | Tortillas de trigo con queso fundido | Una sola pieza pálida, poco reconocible |
| Margarita de limón | Tequila, licor de naranja y limón, sal en el borde | Coctel ámbar con rodaja de cítrico seca, sin sal |
| Cerveza de la casa | Cerveza clara servida en vaso | Copa con el logotipo de una cervecería real |
| Tacos de hongos | Tortillas con hongos, cebolla y salsa verde | Tacos con hojas verdes junto a una botella con marca visible |

| Plato | Qué muestra la foto nueva | Fuente y licencia |
| --- | --- | --- |
| Chilaquiles verdes | Totopos en salsa claramente verde, con crema y cilantro | [Commons](https://commons.wikimedia.org/wiki/File:Chilaquiles_verde_(42315000854).jpg), T.Tseng, CC BY 2.0 |
| Quesadillas de queso | Tortilla de harina con queso fundido, de cerca | [Commons](https://commons.wikimedia.org/wiki/File:Quesadilla_2.jpg), Popo le Chien, CC BY-SA 3.0 |
| Margarita de limón | Copa clásica con sal en el borde y limón | [Commons](https://commons.wikimedia.org/wiki/File:MargaritaReal.jpg), Akke Monasso, CC BY-SA 3.0 |
| Cerveza de la casa | Cerveza clara en tarro liso, sin marca; recortada arriba para quitar a una persona desenfocada | [Commons](https://commons.wikimedia.org/wiki/File:Glass_beer_mug_full.jpg), AxtImHause, CC BY 4.0 |
| Tacos de hongos | Hongos sobre tortilla de maíz azul, con salsa | [Pexels](https://www.pexels.com/photo/a-bowl-of-food-beside-a-a-saucer-7601337/), Los Muertos Crew, licencia de Pexels |

**Reemplazo (8/12/2026, con permiso de Ian).** Se revisaron unas 40 candidatas en Wikimedia Commons, Unsplash y Pexels, a ojo y en grande; se descartaron las que tenían huevo, pollo o carne que la receta no lleva, y las que mostraban marcas o logotipos. La de tacos es la que menos coincide: muestra un taco con salsa roja, no tres con salsa verde, pero es la única que deja ver hongos sin marcas. El registro es `docs/registros/fotos-origen-patio12.json` (sección v4.10.13) y los créditos de la carta están en `creditos-fotos.html`.

## 5. Guías del sector

De la investigación 05. Son proveedores de pedidos en línea, con interés comercial; sus cifras no son estudios independientes.

- [Chowly: 7 elementos de un sitio que convierte](https://chowly.com/resources/blogs/restaurant-website-design-7-elements-of-a-high-converting-restaurant-website/)
- [DoorDash: sitio de restaurante que convierte en 2026](https://merchants.doordash.com/en-us/blog/building-restaurant-website)
- [Owner: errores comunes de sitios de restaurante](https://www.owner.com/blog/common-restaurant-website-mistakes)
- [Owner: mejores sitios de restaurante 2026](https://www.owner.com/blog/best-restaurant-websites)
- [BeyondMenu: aumentar pedidos en línea (2026)](https://get.beyondmenu.com/blog/increase-online-orders-restaurants/)

Lo que se tomó de ellas en esta entrega:
- la comida y «Pedir» primero en el teléfono (barra de servicio en una línea);
- categorías en chips fijos al bajar;
- «Pedir lo mismo»;
- el filtro por alérgeno;
- la ocasión y el `.ics` en la reserva.

## 6. Comida corrida (investigación 05, §5)

Construida en V4.10.13 con el visto bueno de Ian. Los platillos son de fonda veracruzana, inventados para la demo; el precio ($95) y las porciones son de ejemplo. El menú no afirma nada de salud, nutrición ni alérgenos, así que no hay datos que citar (DEC-045); solo se marca «Vegetariano» en los guisados sin carne de la receta de ejemplo. Los horarios para apartar (14:00 a 16:30) no se comparan con la hora real, igual que la reserva.
