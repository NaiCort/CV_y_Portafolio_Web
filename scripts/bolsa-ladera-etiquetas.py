"""Etiquetas de la bolsa de Ladera (V4.10.15) como texturas para Blender.

Uso: python -I scripts/bolsa-ladera-etiquetas.py . <salida>
Dibuja con Pillow una etiqueta de papel por lote: marca, nombre, relieve real del lote (el mismo
JSON que usa la página), su curva propia en el color del lote, y los datos del lote.
"""
import io
import json
import os
import re
import sys

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image, ImageDraw, ImageFont

sys.stdout.reconfigure(encoding="utf-8")
repo, salida = sys.argv[1], sys.argv[2]
os.makedirs(salida, exist_ok=True)

LOTES = [
    ("el-encino", "El Encino", "Coatepec", 1380, "Typica y Bourbon", "Lavado", "#E3A07A"),
    ("la-joya", "La Joya", "Xico", 1520, "Garnica y Caturra", "Honey", "#6B3A5B"),
    ("tres-pasos", "Tres Pasos", "Teocelo", 1190, "Bourbon", "Natural", "#C9952F"),
    ("cerro-gordo", "Cerro Gordo", "Huatusco", 1450, "Caturra", "Lavado", "#4E6170"),
]
PAPEL = (255, 251, 245)
TINTA = (42, 30, 25)
GRIS = (107, 90, 80)


def estatica(woff2, ejes, nombre):
    destino = os.path.join(salida, nombre)
    if not os.path.exists(destino):
        fuente = TTFont(woff2)
        fuente.flavor = None
        instancer.instantiateVariableFont(fuente, ejes, inplace=True)
        fuente.save(destino)
    return destino


sans = estatica(os.path.join(repo, "public/cafe/archivo-ladera.woff2"), {"wght": 760, "wdth": 70}, "sans.ttf")
sans_r = estatica(os.path.join(repo, "public/cafe/archivo-ladera.woff2"), {"wght": 500, "wdth": 100}, "sans-r.ttf")
serif = estatica(os.path.join(repo, "public/cafe/source-serif-4-ladera.woff2"), {"wght": 600, "opsz": 60}, "serif.ttf")


def trazos(d):
    for sub in re.findall(r"M[^M]+", d):
        puntos = [(float(x), float(y)) for x, y in re.findall(r"(-?[\d.]+)[ ,](-?[\d.]+)", sub)]
        yield puntos, sub.rstrip().endswith("Z")


def hex_rgb(h):
    return tuple(int(h[i : i + 2], 16) for i in (1, 3, 5))


W, H = 1000, 1562  # proporción del frente de la bolsa (0.16 × 0.25 m)
for lote_id, nombre, pueblo, altitud, variedad, proceso, color in LOTES:
    lienzo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lienzo)
    # Hoja de papel con margen transparente: alrededor se ve el kraft.
    x0, y0, x1, y1 = 90, 250, W - 90, H - 170
    d.rectangle((x0, y0, x1, y1), fill=PAPEL)
    # Marca: las dos lomas del encabezado, en tinta.
    marca = Image.new("RGBA", (320 * 4, 200 * 4), (0, 0, 0, 0))
    md = ImageDraw.Draw(marca)

    def curva(p0, c1, c2, p3, n=40):
        pts = []
        for i in range(n + 1):
            t = i / n
            x = (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * c1[0] + 3 * (1 - t) * t**2 * c2[0] + t**3 * p3[0]
            y = (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * c1[1] + 3 * (1 - t) * t**2 * c2[1] + t**3 * p3[1]
            pts.append((x * 40, y * 40))
        return pts

    for seg in (
        curva((1, 19), (8, 15), (11, 6), (16, 4)) + curva((16, 4), (21, 6), (24, 15), (31, 19)),
        curva((8, 19), (12, 16), (14, 11), (16, 10)) + curva((16, 10), (18, 11), (20, 16), (24, 19)),
    ):
        md.line(seg, fill=TINTA, width=56, joint="curve")
    marca = marca.resize((160, 100), Image.LANCZOS)
    lienzo.alpha_composite(marca, (x0 + 60, y0 + 62))
    d.text((x0 + 240, y0 + 46), "ladera", font=ImageFont.truetype(sans, 104), fill=TINTA)
    d.text((x1 - 60, y0 + 92), "XALAPA", font=ImageFont.truetype(sans_r, 34), fill=GRIS, anchor="rm")
    d.line((x0 + 60, y0 + 200, x1 - 60, y0 + 200), fill=TINTA, width=3)

    # Nombre del lote.
    d.text((x0 + 60, y0 + 250), nombre, font=ImageFont.truetype(serif, 112), fill=TINTA)

    # Relieve real del lote, recortado a un recuadro, con su curva propia en el color del lote.
    rel = json.load(io.open(os.path.join(repo, f"src/giros/cafe/data/relieves/{lote_id}.json"), encoding="utf-8"))
    rx0, ry0, rw = x0 + 60, y0 + 420, (x1 - x0) - 120
    rh_total = int(rw * rel["height"] / rel["width"])
    rh = 380  # ventana del relieve, centrada en la finca
    escala = 3
    capa = Image.new("RGBA", (rw * escala, rh_total * escala), PAPEL + (255,))
    cd = ImageDraw.Draw(capa)
    f = rw * escala / rel["width"]
    for linea in rel["lines"]:
        ancho = 5 if linea["level"] % 100 == 0 else 3
        for pts, _ in trazos(linea["d"]):
            cd.line([(x * f, y * f) for x, y in pts], fill=GRIS + (255,), width=ancho, joint="curve")
    propia = rel["propia"]
    for pts, _ in trazos(propia["d"]):
        cd.line([(x * f, y * f) for x, y in pts], fill=TINTA + (255,), width=22, joint="curve")
        cd.line([(x * f, y * f) for x, y in pts], fill=hex_rgb(color) + (255,), width=13, joint="curve")
    fx, fy = rel["finca"]["x"] * f, rel["finca"]["y"] * f
    cd.rectangle((fx - 22, fy - 22, fx + 22, fy + 22), fill=hex_rgb(color) + (255,), outline=TINTA + (255,), width=6)
    arriba = int(min(max(0, fy - rh * escala / 2), rh_total * escala - rh * escala))
    capa = capa.crop((0, arriba, rw * escala, arriba + rh * escala)).resize((rw, rh), Image.LANCZOS)
    lienzo.alpha_composite(capa, (rx0, ry0))
    d.rectangle((rx0, ry0, rx0 + rw, ry0 + rh), outline=TINTA, width=3)

    # Datos.
    texto = ImageFont.truetype(sans_r, 40)
    y = ry0 + rh + 40
    d.text((x0 + 60, y), f"{pueblo}, Veracruz · {altitud // 1000} {altitud % 1000:03d} m", font=texto, fill=TINTA)
    d.text((x0 + 60, y + 58), f"{variedad} · {proceso}", font=texto, fill=GRIS)
    # Banda del color del lote con el peso.
    banda = (x0, y1 - 110, x1, y1)
    d.rectangle(banda, fill=hex_rgb(color))
    lin = [((c / 255) / 12.92 if c / 255 <= 0.04045 else ((c / 255 + 0.055) / 1.055) ** 2.4) for c in hex_rgb(color)]
    claro = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2] > 0.25  # tinta sobre colores claros
    d.text(
        (x0 + 60, y1 - 55),
        "250 g · grano tostado en Xalapa",
        font=ImageFont.truetype(sans, 50),
        fill=TINTA if claro else PAPEL,
        anchor="lm",
    )
    lienzo.save(os.path.join(salida, f"etiqueta-{lote_id}.png"))
    print("etiqueta", lote_id)
