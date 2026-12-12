export { FOTO_LOCAL } from "../portada"

// Fotos de Patio 12 en el tamaño justo (V4.10.6, DEC-021). Las fotos de más de 480 px tienen
// además una versión de 480 px («-480.webp»; registro en docs/registros/fotos-origen-patio12.json, sección v4.10.6).
// Con srcset y sizes, el navegador baja la chica en tarjetas y miniaturas y la grande donde se ve
// grande. ANCHOS guarda el ancho real de cada foto servida.
const ANCHOS = {
  "/restaurante/agua.webp": 800,
  "/restaurante/aguacate.webp": 800,
  "/restaurante/cafe.webp": 1000,
  "/restaurante/carta/arrachera.webp": 1000,
  "/restaurante/carta/brisket.webp": 960,
  "/restaurante/carta/camaron.webp": 960,
  "/restaurante/carta/caprese.webp": 982,
  "/restaurante/carta/cerveza.webp": 870,
  "/restaurante/carta/cheesecake.webp": 1000,
  "/restaurante/carta/chilaquiles.webp": 1000,
  "/restaurante/carta/chili.webp": 1000,
  "/restaurante/carta/chipilin.webp": 1000,
  "/restaurante/carta/chocolate.webp": 1000,
  "/restaurante/carta/chowder.webp": 1000,
  "/restaurante/carta/cobb.webp": 600,
  "/restaurante/carta/cochinita.webp": 1000,
  "/restaurante/carta/costillas.webp": 1000,
  "/restaurante/carta/enchiladas-mineras.webp": 960,
  "/restaurante/carta/gorditas.webp": 330,
  "/restaurante/carta/hotcakes.webp": 1000,
  "/restaurante/carta/huevos-rancheros.webp": 960,
  "/restaurante/carta/machacado.webp": 960,
  "/restaurante/carta/margarita.webp": 852,
  "/restaurante/carta/mole.webp": 960,
  "/restaurante/carta/nachos.webp": 960,
  "/restaurante/carta/pastor.webp": 960,
  "/restaurante/carta/picaditas.webp": 741,
  "/restaurante/carta/quesadillas.webp": 1000,
  "/restaurante/carta/risotto.webp": 500,
  "/restaurante/carta/salmon.webp": 750,
  "/restaurante/carta/tlacoyos.webp": 911,
  "/restaurante/carta/tlayuda.webp": 960,
  "/restaurante/carta/torta-ahogada.webp": 960,
  "/restaurante/carta/vino.webp": 428,
  "/restaurante/ensalada-2.webp": 1000,
  "/restaurante/ensalada.webp": 1000,
  "/restaurante/flan.webp": 800,
  "/restaurante/hamburguesa-2.webp": 1000,
  "/restaurante/hamburguesa.webp": 1000,
  "/restaurante/hongos.webp": 500,
  "/restaurante/limonada.webp": 800,
  "/restaurante/pasta.webp": 1000,
  "/restaurante/pastel.webp": 800,
  "/restaurante/pollo.webp": 800,
  "/restaurante/queso.webp": 1000,
  "/restaurante/sopa.webp": 800,
  "/restaurante/tacos.webp": 800,
  "/restaurante/tocino.webp": 500,
}

// Punto de enfoque de las fotos que, recortadas por el centro para llenar su marco, perderían lo
// importante (V4.10.14). Las demás se recortan por el centro: se revisaron las 48 en 4:3 y en 1:1.
export const FOCOS = {
  "/restaurante/carta/vino.webp": "50% 30%",
  "/restaurante/cafe.webp": "50% 62%",
}

// Color promedio del centro de cada foto (V4.10.14), calculado una vez con Pillow: mientras la foto
// baja, su marco muestra ese color en lugar de gris, así la carta no se ve vacía al bajar rápido.
export const COLORES = {
  "/restaurante/agua.webp": "#b09d9d",
  "/restaurante/aguacate.webp": "#cfaea1",
  "/restaurante/cafe.webp": "#524637",
  "/restaurante/carta/arrachera.webp": "#67463d",
  "/restaurante/carta/brisket.webp": "#8a7344",
  "/restaurante/carta/camaron.webp": "#e6a880",
  "/restaurante/carta/caprese.webp": "#7c5b3b",
  "/restaurante/carta/cerveza.webp": "#a38861",
  "/restaurante/carta/cheesecake.webp": "#91694a",
  "/restaurante/carta/chilaquiles.webp": "#adae8f",
  "/restaurante/carta/chili.webp": "#926655",
  "/restaurante/carta/chipilin.webp": "#9a6730",
  "/restaurante/carta/chocolate.webp": "#7b716a",
  "/restaurante/carta/chowder.webp": "#c5733e",
  "/restaurante/carta/cobb.webp": "#a49265",
  "/restaurante/carta/cochinita.webp": "#a96653",
  "/restaurante/carta/costillas.webp": "#89786f",
  "/restaurante/carta/enchiladas-mineras.webp": "#725d54",
  "/restaurante/carta/gorditas.webp": "#d18142",
  "/restaurante/carta/hotcakes.webp": "#b78e72",
  "/restaurante/carta/huevos-rancheros.webp": "#89593b",
  "/restaurante/carta/machacado.webp": "#b2a279",
  "/restaurante/carta/margarita.webp": "#888b84",
  "/restaurante/carta/mole.webp": "#69513d",
  "/restaurante/carta/nachos.webp": "#9a7b3d",
  "/restaurante/carta/pastor.webp": "#727961",
  "/restaurante/carta/picaditas.webp": "#5f4e3f",
  "/restaurante/carta/quesadillas.webp": "#af9771",
  "/restaurante/carta/risotto.webp": "#8f8663",
  "/restaurante/carta/salmon.webp": "#a88741",
  "/restaurante/carta/tlacoyos.webp": "#908370",
  "/restaurante/carta/tlayuda.webp": "#9b8648",
  "/restaurante/carta/torta-ahogada.webp": "#9b5e42",
  "/restaurante/carta/vino.webp": "#aaa1a1",
  "/restaurante/ensalada-2.webp": "#a47134",
  "/restaurante/ensalada.webp": "#ae7a56",
  "/restaurante/flan.webp": "#a8937a",
  "/restaurante/hamburguesa-2.webp": "#9c7b5a",
  "/restaurante/hamburguesa.webp": "#967557",
  "/restaurante/hongos.webp": "#ae8f79",
  "/restaurante/limonada.webp": "#7f8e75",
  "/restaurante/pasta.webp": "#bdb789",
  "/restaurante/pastel.webp": "#8b736e",
  "/restaurante/pollo.webp": "#806754",
  "/restaurante/queso.webp": "#906e59",
  "/restaurante/sopa.webp": "#84644d",
  "/restaurante/tacos.webp": "#635446",
  "/restaurante/tocino.webp": "#ab806a",
}

export function fotoResponsiva(src, sizes) {
  const ancho = ANCHOS[src]
  const estilo = {
    ...(FOCOS[src] && { objectPosition: FOCOS[src] }),
    ...(COLORES[src] && { backgroundColor: COLORES[src] }),
  }
  const foco = Object.keys(estilo).length ? { style: estilo } : {}
  if (!ancho || ancho <= 480) return { src, ...foco }
  return {
    src,
    srcSet: `${src.replace(/\.webp$/, "-480.webp")} 480w, ${src} ${ancho}w`,
    sizes,
    ...foco,
  }
}

// Tamaños con que se dibujan (medidos en V4.10.6 a 390, 768 y 1440 px).
export const TAMANOS = {
  tarjeta: "(min-width: 1000px) 480px, (min-width: 640px) 30vw, 34vw",
  destacado: "(min-width: 1000px) 480px, (min-width: 640px) 30vw, 85vw",
  galeria: "(min-width: 700px) 640px, 92vw",
}
