# 03 · Cotizador (`/cotizador`)

7 de diciembre de 2026. Basado en:
- el cotizador publicado, visto a 1440 y 390 px;
- `FICHA_COTIZADOR.md`, `INVESTIGACION_COTIZADOR.md` e `INVESTIGACION_PRECIOS.md`;
- `src/data/catalogo.js`;
- las decisiones DEC-029 a DEC-032 y DEC-037.

## 1. Estado actual

- **Diseño:** «Tres columnas» con la nota tipo «Recibo»:
  - folio y total;
  - una línea por función, tachada si se quita;
  - flujo «Elige tipo → Ajusta → Envía».
- **Cuatro tipos:** Personalizado, Landing, Varias páginas y Tienda o sistema.
- **Precios:**
  - tarifa intermedia (550 MXN la hora), con la línea visible de lanzamiento del 30 % (unos 385 MXN efectivos);
  - IVA, urgencia (prioritaria +30 %, exprés +75 %);
  - planes de mantenimiento (Esencial, Básico, Estándar, Prioritario);
  - MXN, USD y EUR.
- **Envío:** por WhatsApp o correo, sin servidor.
- **Desde una demo:** «Cotiza un sitio como este» llega con `?demo=<id>` y ofrece las versiones esencial, recomendada y completa.
- **Carga:** LCP de 1.47 a 1.49 s, CLS 0.019. Se carga aparte del CV y se precarga al pasar el cursor por su enlace.

### Lo que vi hoy

1. **El orden de los «desde» confunde.** En el teléfono, la primera tarjeta es «Personalizado, desde 4,060 MXN» y la segunda «Landing, desde 5,928 MXN · completo 71,212 MXN».
   - 4,060 es el mínimo del proyecto con descuento e IVA: 5,000 × 0.7 × 1.16.
   - Para el visitante parece que lo personalizado es lo más barato, cuando en realidad es «lo que tú armes, con un mínimo».
2. **El rango de la landing es muy amplio:** de 5,928 a 71,212 MXN. «Completo» suma todo el catálogo. Un dueño de negocio lee «una landing puede costar 71 mil» y se asusta, aunque nadie la pediría así.
3. **El flujo de tres pasos se entiende,** y el texto de entrada es claro y sin jerga.

## 2. Pendiente ya decidido para V4.11

De `SEGUIMIENTO.md`, sección 7:
1. desplegable explicativo por opción (DEC-032), con maqueta previa para aprobar el tono;
2. pregunta de hospedaje (DEC-029);
3. dominio del cliente (DEC-030);
4. plan de mantenimiento y correo (DEC-031);
5. precio de la función «Recorrido 360°» (DEC-037);
6. precios vigentes confirmados.

Esta investigación **no cambia** esas decisiones: las completa.

## 3. Qué hacen los referentes

**Lo que el cotizador ya hace bien:**
- **Las calculadoras de precio de agencias y estudios** suelen preguntar por objetivos («¿quieres vender en línea?», «¿necesitas reservas?») antes que por funciones;
- el resultado es un rango con plazo y una invitación a llamar;
- el cotizador de Ian ya hace algo mejor que la mayoría, porque muestra el desglose y el total exacto.

**Lo que suele faltar en las calculadoras y conviene tener:**
- **Qué incluye cada pago:** anticipo, pagos por avance y entrega.
- **Qué pasa después de enviar:** «te respondo en X horas por WhatsApp con una propuesta».
- **Ejemplos reales por función:** DEC-032 ya los pide con enlace a una demo. Es la ventaja única de Ian: cada función tiene una demo donde verla funcionar.

**Sobre los precios de mercado:** `INVESTIGACION_PRECIOS.md` es de noviembre de 2026 y Ian pidió confirmarlos en V4.11. No los vuelvo a investigar aquí para no duplicar; lo correcto es actualizarlos al cerrar V4.11.

## 4. Mejoras propuestas

### 4.1 Arreglar la lectura de los «desde»

- **Personalizado:**
  - cambiar «desde 4,060» por «mínimo del proyecto: 4,060»;
  - o mover la tarjeta al final, como «¿No encaja nada? Arma el tuyo».
- **Landing y demás:** cambiar «completo 71,212» por «con todo el catálogo: 71,212», o quitar ese número de la tarjeta y mostrar el de la versión **recomendada**. La recomendada ya existe cuando se llega desde una demo; habría que definirla también por tipo.
- **Por qué:** el primer número que ve el cliente fija su expectativa (anclaje). Hoy se fija en el más bajo y en el más alto, no en el realista.
- **Tamaño:** pequeño. Son textos y un dato «recomendado» por tipo.

### 4.2 Calendario de pagos en la nota

- Debajo del total: «Anticipo 50 % · al aprobar diseño 25 % · al publicar 25 %» (los porcentajes los decide Ian).
- Más el plazo en semanas, que ya existe.
- **Por qué:** quien paga por primera vez un sitio pregunta «¿cuánto pago hoy?». Responderlo evita una conversación.

### 4.3 Qué pasa después de enviar

En el paso «Envía», una línea con:
1. qué recibe Ian;
2. en cuánto tiempo responde;
3. qué le va a preguntar.

Así quien envía sabe que no es un formulario que cae en el vacío.

### 4.4 Imprimir o guardar la cotización

- `window.print()` con una hoja de estilos de impresión que deja solo la nota con folio, fecha, desglose y total.
- El cliente la guarda como PDF desde su navegador.
- Sin biblioteca; sirve para que el cliente la lleve a su socio o a su contador.

### 4.5 Enlace para retomar la cotización

- Guardar la selección (tipo, funciones, urgencia, plan y moneda, **sin datos personales**) en la URL.
- Así el cliente la retoma o se la manda a alguien.
- **Regla de privacidad:** la URL nunca lleva nombre, teléfono ni correo. Hoy el contacto se escribe en el último paso; esa parte no entra en el enlace.
- **Prueba:** que la URL no contenga datos del paso «Envía».

### 4.6 Lo de V4.11, con detalle de esta investigación

- **Hospedaje (DEC-029):** para cada opción, en lenguaje de dueño:
  - quién paga y cuánto al año;
  - si incluye correo;
  - quién lo administra.

  Antes de publicar, confirmar los precios de Vercel, Cloudflare Pages y un hospedaje tradicional mexicano el mismo día. Dato verificado hoy: en Vercel Hobby, Speed Insights y Web Analytics tienen plan gratuito (`Handbook: research/medios/herramientas-demos-web.md`). Pero **Hobby es solo para uso no comercial**, según la documentación de Vercel; para un cliente real haría falta Pro. La razón es la misma que en DEC-009 para el propio portafolio.
- **Recorrido 360° (DEC-037):** el precio depende de quién hace las imágenes. Separarlo en dos líneas:
  1. **el visor:** la integración, con un precio fijo;
  2. **las imágenes:** panoramas que entrega el cliente (sin costo extra) o renders hechos por Ian en Blender, por cuarto o por modelo, «se cotiza en la propuesta» hasta medir cuánto tarda un render real (ver `11_Celosia.md`).
- **Mantenimiento (DEC-031):** cada plan dice qué incluye en horas o cambios al mes, el tiempo de respuesta y qué pasa si no se usa.

### 4.7 Movimiento (pendiente de su fase final)

- **Ya hay:** el conteo del total (250 ms) y el fundido de la línea nueva.
- **Propuesta mínima:**
  - la línea quitada se tacha con un trazo animado (100 a 150 ms) antes de apagarse;
  - el total «respira» una vez al cambiar de categoría.
- **Nada más.** Es una herramienta de decisión; el movimiento solo confirma lo que cambió.
- Con movimiento reducido, cambio inmediato (ya es así).

### 4.8 Accesibilidad

- El total cambia en una región `status` (ya existe para el aviso con «Deshacer»). Comprobar con TalkBack que el total nuevo se anuncia una sola vez y no en cada cuadro del conteo.
- Las casillas «de núcleo» deshabilitadas explican la razón en texto (ya es así).

## 5. ¿Empezar de cero?

**Alternativa: cotizador por preguntas.**

1. Seis a ocho preguntas sobre el negocio:
   - qué vendes;
   - si atiendes con cita;
   - si tienes varias sucursales;
   - si quieres cobrar en línea.
2. De ahí sale una propuesta armada, que luego se ajusta en el cotizador actual.

**Pros:**
- más amable para quien no sabe qué es una «landing»;
- usa las demos como respuesta: «tu negocio se parece a Patio 12».

**Contras:**
- duplica la lógica;
- una mala pregunta lleva a una mala propuesta;
- más texto que mantener en dos idiomas.

**Recomendación:** no empezar de cero. Añadir **una** pregunta de entrada opcional, «¿A qué demo se parece tu negocio?», que lleve a `?demo=<id>`. El mecanismo ya existe y da casi todo el beneficio.

## 6. Orden sugerido (todo dentro de V4.11)

| # | Mejora | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | «Desde» y «completo» legibles (4.1) | Pequeño | Sin costo |
| 2 | Maqueta de desplegables DEC-032 para aprobar el tono | Pequeño | Sin costo |
| 3 | Hospedaje, dominio, mantenimiento y correo, con precios confirmados el mismo día (4.6) | Medio | Sin costo |
| 4 | Calendario de pagos y «qué pasa después» (4.2, 4.3) | Pequeño | Sin costo |
| 5 | Imprimir y enlace para retomar (4.4, 4.5) | Pequeño | Sin costo |
| 6 | Recorrido 360° en dos líneas (4.6) | Pequeño, después de medir un render real | Sin costo |
| 7 | Pregunta «¿a qué demo se parece tu negocio?» (5) | Pequeño | Sin costo |

## Fuentes

- Documentos del repositorio:
  - `docs/FICHA_COTIZADOR.md`;
  - `docs/INVESTIGACION_COTIZADOR.md`;
  - `docs/INVESTIGACION_PRECIOS.md`;
  - `src/data/catalogo.js`;
  - `docs/SEGUIMIENTO.md`.
- Referencias externas:
  - [Plan Hobby de Vercel](https://vercel.com/docs/plans/hobby): uso no comercial y límites.
