"""Recorta y convierte a WebP los cuadros del disco de freno de Taller (V4.10.18).

Uso: python -I scripts/disco-freno-taller-webp.py <carpeta con f00.png...f59.png> <destino>
Recorta todos los cuadros a la misma caja (la unión de lo visible más 4 px) y los guarda como 00.webp a
59.webp con transparencia. Calidad 62: unos 6.6 KB por cuadro, 394 KB en total.
"""
import os
import sys

from PIL import Image

origen, destino = sys.argv[1], sys.argv[2]
os.makedirs(destino, exist_ok=True)
cuadros = [Image.open(os.path.join(origen, f"f{i:02d}.png")).convert("RGBA") for i in range(60)]
cajas = [c.getbbox() for c in cuadros]
x0, y0 = min(c[0] for c in cajas) - 4, min(c[1] for c in cajas) - 4
x1, y1 = max(c[2] for c in cajas) + 4, max(c[3] for c in cajas) + 4
ancho, alto = cuadros[0].size
caja = (max(0, x0), max(0, y0), min(ancho, x1), min(alto, y1))
total = 0
for i, cuadro in enumerate(cuadros):
    ruta = os.path.join(destino, f"{i:02d}.webp")
    cuadro.crop(caja).save(ruta, "WEBP", quality=62, alpha_quality=70, method=6)
    total += os.path.getsize(ruta)
print(f"caja {caja}, {caja[2] - caja[0]} x {caja[3] - caja[1]} px, {total // 1024} KB en total")
