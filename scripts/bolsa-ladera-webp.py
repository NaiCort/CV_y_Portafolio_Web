"""Paso final de la bolsa de Ladera (V4.10.15): PNG de Blender a WebP con fondo transparente.

Uso: python -I scripts/bolsa-ladera-webp.py <renders> public/cafe/bolsa
El capturador de sombras de Cycles también recoge una penumbra suave en todo el suelo, que en la
página se ve como una caja gris. Los píxeles opacos (la bolsa) se dejan igual; los demás (sombra)
se atenúan con una elipse centrada en la base de la bolsa, así queda solo la sombra de contacto.
"""
import os
import sys

import numpy as np
from PIL import Image

origen, destino = sys.argv[1], sys.argv[2]
os.makedirs(destino, exist_ok=True)
for nombre in sorted(os.listdir(origen)):
    if not (nombre.startswith("bolsa-") and nombre.endswith(".png")):
        continue
    im = np.asarray(Image.open(os.path.join(origen, nombre)).convert("RGBA")).astype(np.float32)
    alto, ancho = im.shape[:2]
    alfa = im[..., 3] / 255
    filas, columnas = np.nonzero(alfa > 0.98)
    cx = columnas.mean()
    base = filas.max()
    yy, xx = np.mgrid[0:alto, 0:ancho]
    distancia = ((xx - cx) / (ancho * 0.34)) ** 2 + ((yy - base) / (alto * 0.07)) ** 2
    caida = np.clip(1.2 - distancia, 0, 1)
    sombra = alfa < 0.98
    alfa = np.where(sombra, alfa * caida, alfa)
    im[..., 3] = alfa * 255
    imagen = Image.fromarray(im.round().astype(np.uint8), "RGBA")
    base_nombre = nombre[:-4]
    for w in (720, 360):
        salida = imagen if w == ancho else imagen.resize((w, round(alto * w / ancho)), Image.LANCZOS)
        ruta = os.path.join(destino, f"{base_nombre}-{w}.webp")
        salida.save(ruta, "WEBP", quality=78, method=6)
        print(ruta, os.path.getsize(ruta))
