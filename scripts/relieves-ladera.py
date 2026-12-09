"""Curvas de nivel reales para Ladera (V4.10.15).

Lee mosaicos de elevación abiertos (AWS Terrain Tiles, formato Terrarium, sin cuenta), calcula curvas
de nivel con marching squares y escribe un JSON por relieve en src/giros/cafe/data/relieves/ (uno por
lote, la portada de Inicio y la región), que ContourMap y MapaOrigen cargan aparte.

Uso (solo para regenerar; la página usa el JSON ya calculado):
    python -I scripts/relieves-ladera.py <carpeta de caché de mosaicos>

Requiere numpy y Pillow. Fuente de la elevación en México: INEGI, Continental relief, 2016; SRTM y
GMTED2010 por cortesía del U.S. Geological Survey (atribución en /cafe/creditos).
"""

import io
import json
import math
import os
import sys
import urllib.request

import numpy as np
from PIL import Image

CACHE = sys.argv[1]
SALIDA = os.path.join(os.path.dirname(__file__), "..", "src", "giros", "cafe", "data", "relieves")
URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"
UA = {"User-Agent": "portfolio-research/1.0"}

# Coordenadas de Wikipedia en español (8/12/2026).
PUEBLOS = {
    "Xalapa": (19.53124, -96.91589),
    "Coatepec": (19.4549, -96.9569),
    "Xico": (19.42127, -97.00723),
    "Teocelo": (19.38333, -96.975),
    "Huatusco": (19.14889, -96.9675),
}
COFRE = (19.49194, -97.15)


# --- Mosaicos ---------------------------------------------------------------------------------
def mosaico(z, x, y):
    ruta = os.path.join(CACHE, f"{z}-{x}-{y}.png")
    if not os.path.exists(ruta):
        datos = urllib.request.urlopen(urllib.request.Request(URL.format(z=z, x=x, y=y), headers=UA)).read()
        with open(ruta, "wb") as f:
            f.write(datos)
    rgb = np.asarray(Image.open(ruta).convert("RGB"), dtype=np.float64)
    return rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768


def a_pixel(lat, lon, z):
    n = 256 * 2**z
    x = (lon + 180) / 360 * n
    s = math.sin(math.radians(lat))
    y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n
    return x, y


def elevacion(norte, sur, oeste, este, z):
    """Rejilla de elevación (m) entre dos latitudes y dos longitudes, en píxeles Web Mercator."""
    x0, y0 = a_pixel(norte, oeste, z)
    x1, y1 = a_pixel(sur, este, z)
    tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int(x1 // 256), int(y1 // 256)
    filas = []
    for ty in range(ty0, ty1 + 1):
        filas.append(np.hstack([mosaico(z, tx, ty) for tx in range(tx0, tx1 + 1)]))
    todo = np.vstack(filas)
    ox, oy = tx0 * 256, ty0 * 256
    return todo[int(y0) - oy : int(y1) - oy, int(x0) - ox : int(x1) - ox], (int(x0), int(y0))


def reducir(rejilla, ancho):
    """Remuestrea a `ancho` columnas (bilineal de Pillow) para curvas suaves y archivos chicos."""
    alto = round(rejilla.shape[0] * ancho / rejilla.shape[1])
    im = Image.fromarray(rejilla.astype(np.float32), mode="F").resize((ancho, alto), Image.BILINEAR)
    return np.asarray(im, dtype=np.float64)


# --- Marching squares -------------------------------------------------------------------------
def anillos(rejilla, nivel):
    """Anillos cerrados del área con elevación >= nivel. La rejilla se rodea de un borde muy bajo,
    así que toda curva se cierra; el tramo del borde queda medio píxel fuera del dibujo."""
    g = np.pad(rejilla, 1, constant_values=-1e9)
    alto, ancho = g.shape
    arriba = g >= nivel
    caso = (
        arriba[:-1, :-1].astype(int) * 8
        + arriba[:-1, 1:].astype(int) * 4
        + arriba[1:, 1:].astype(int) * 2
        + arriba[1:, :-1].astype(int)
    )

    def punto(f, c, borde):
        # Bordes: 0 arriba, 1 derecha, 2 abajo, 3 izquierda. Coordenadas sin el relleno (-1).
        if borde == 0:
            a, b = g[f, c], g[f, c + 1]
            t = (nivel - a) / (b - a)
            return (c + t - 1, f - 1)
        if borde == 1:
            a, b = g[f, c + 1], g[f + 1, c + 1]
            t = (nivel - a) / (b - a)
            return (c, f + t - 1)
        if borde == 2:
            a, b = g[f + 1, c], g[f + 1, c + 1]
            t = (nivel - a) / (b - a)
            return (c + t - 1, f)
        a, b = g[f, c], g[f + 1, c]
        t = (nivel - a) / (b - a)
        return (c - 1, f + t - 1)

    # Tramos por caso, orientados con lo alto a la izquierda; las sillas se resuelven con el centro.
    tabla = {
        1: [(3, 2)], 2: [(2, 1)], 3: [(3, 1)], 4: [(1, 0)], 6: [(2, 0)], 7: [(3, 0)],
        8: [(0, 3)], 9: [(0, 2)], 11: [(0, 1)], 12: [(1, 3)], 13: [(1, 2)], 14: [(2, 3)],
    }
    siguiente = {}
    for f, c in zip(*np.nonzero((caso > 0) & (caso < 15))):
        k = int(caso[f, c])
        if k in (5, 10):
            centro = g[f : f + 2, c : c + 2].mean() >= nivel
            if k == 5:
                tramos = [(3, 0), (1, 2)] if centro else [(3, 2), (1, 0)]
            else:
                tramos = [(0, 1), (2, 3)] if centro else [(0, 3), (2, 1)]
        else:
            tramos = tabla[k]
        for a, b in tramos:
            siguiente[_arista(f, c, a)] = (_arista(f, c, b), punto(f, c, a))
    resultado = []
    while siguiente:
        inicio, (sig, p) = siguiente.popitem()
        anillo = [p]
        actual = sig
        while actual in siguiente:
            sig, p = siguiente.pop(actual)
            anillo.append(p)
            actual = sig
        if len(anillo) >= 3:
            resultado.append(anillo)
    return resultado


def _arista(f, c, borde):
    # Nombre único de una arista compartida por dos celdas vecinas.
    if borde == 0:
        return ("h", f, c)
    if borde == 2:
        return ("h", f + 1, c)
    if borde == 3:
        return ("v", f, c)
    return ("v", f, c + 1)


def simplificar(puntos, tolerancia):
    """Douglas-Peucker sobre un anillo cerrado."""
    if len(puntos) < 5:
        return puntos
    p = np.asarray(puntos)

    def dp(a, b):
        if b <= a + 1:
            return [a]
        seg = p[b] - p[a]
        largo = np.hypot(*seg) or 1e-9
        d = np.abs(seg[0] * (p[a + 1 : b, 1] - p[a, 1]) - seg[1] * (p[a + 1 : b, 0] - p[a, 0])) / largo
        i = int(np.argmax(d))
        if d[i] > tolerancia:
            m = a + 1 + i
            return dp(a, m) + dp(m, b)
        return [a]

    mitad = len(p) // 2
    indices = dp(0, mitad) + dp(mitad, len(p) - 1) + [len(p) - 1]
    return [puntos[i] for i in indices]


def camino(rings, escala, tolerancia):
    partes = []
    for anillo in rings:
        simple = simplificar(anillo, tolerancia)
        if len(simple) < 3:
            continue
        # Enteros: a esta escala (4 a 10 unidades por celda de la rejilla) no se nota y pesa menos.
        txt = []
        for x, y in simple:
            punto = f"{round(x * escala)} {round(y * escala)}"
            if not txt or txt[-1] != punto:
                txt.append(punto)
        if len(txt) >= 3:
            partes.append("M" + "L".join(txt) + "Z")
    return "".join(partes)


def etiqueta(rings, escala, ancho, alto):
    """Un punto para el rótulo: en el anillo más largo, lejos de los bordes."""
    for anillo in sorted(rings, key=len, reverse=True)[:3]:
        for x, y in anillo[len(anillo) // 3 :: max(1, len(anillo) // 40)]:
            X, Y = x * escala, y * escala
            if 30 < X < ancho - 80 and 24 < Y < alto - 16:
                return {"x": round(X, 1), "y": round(Y, 1)}
    return None


def anillos_dentro(rejilla, nivel):
    # El tramo con que cada anillo se cierra por el borde queda sobre la orilla del dibujo; se
    # empuja tres celdas afuera para que una curva gruesa no recorra el marco.
    filas, columnas = rejilla.shape
    afuera = lambda v, n: -3 if v <= 0 else (n + 2 if v >= n - 1 else v)
    return [[(afuera(x, columnas), afuera(y, filas)) for x, y in anillo] for anillo in anillos(rejilla, nivel)]


def curvas(rejilla, ancho_svg, paso, tolerancia=0.35, base=None):
    escala = ancho_svg / rejilla.shape[1]
    alto_svg = round(rejilla.shape[0] * escala)
    minimo = base if base is not None else math.floor(rejilla.min() / paso) * paso
    niveles = list(range(int(minimo), int(rejilla.max()) + 1, paso))
    salida = []
    for nivel in niveles:
        rings = anillos_dentro(rejilla, nivel)
        d = camino(rings, escala, tolerancia)
        if d:
            salida.append({"level": nivel, "d": d, "label": etiqueta(rings, escala, ancho_svg, alto_svg)})
    return salida, alto_svg, escala


# --- Relieve de cada lote -------------------------------------------------------------------
KM_LAT = 110.57
def km_lon(lat):
    return 111.32 * math.cos(math.radians(lat))


def lugar_de_finca(pueblo, altitud, z=13, radio_km=4.5):
    """Punto cerca del pueblo con la altitud del lote y la ladera más marcada: ahí va la finca."""
    lat, lon = PUEBLOS[pueblo]
    dlat, dlon = radio_km / KM_LAT, radio_km / km_lon(lat)
    rejilla, (x0, y0) = elevacion(lat + dlat, lat - dlat, lon - dlon, lon + dlon, z)
    gy, gx = np.gradient(rejilla)
    pendiente = np.hypot(gx, gy)
    alto, ancho = rejilla.shape
    yy, xx = np.mgrid[0:alto, 0:ancho]
    distancia = np.hypot(yy - alto / 2, xx - ancho / 2) / (alto / 2)
    costo = np.abs(rejilla - altitud) / 15 + distancia * 4 - np.clip(pendiente, 0, 30) / 15
    costo[distancia > 0.95] = np.inf
    f, c = np.unravel_index(np.argmin(costo), costo.shape)
    n = 256 * 2**z
    px, py = x0 + c, y0 + f
    lon_f = px / n * 360 - 180
    lat_f = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * py / n))))
    return lat_f, lon_f, float(rejilla[f, c])


def relieve_lote(lat, lon, ancho_km, alto_km, ancho_svg, alto_svg, paso=25, columnas=150):
    dlat, dlon = alto_km / 2 / KM_LAT, ancho_km / 2 / km_lon(lat)
    rejilla, _ = elevacion(lat + dlat, lat - dlat, lon - dlon, lon + dlon, 14)
    rejilla = reducir(rejilla, columnas)
    # Recorte centrado a la proporción exacta del dibujo: la página reserva ese tamaño antes de que
    # lleguen las curvas, así que nada se mueve al cargar.
    filas = round(columnas * alto_svg / ancho_svg)
    sobra = rejilla.shape[0] - filas
    rejilla = rejilla[sobra // 2 : sobra // 2 + filas]
    lineas, alto, escala = curvas(rejilla, ancho_svg, paso, tolerancia=0.25)
    return lineas, alto, rejilla, escala


def curva_propia(rejilla, escala, altitud):
    """La curva exacta a la altitud del lote: pasa por el cuadro de la finca."""
    return {"level": altitud, "d": camino(anillos_dentro(rejilla, altitud), escala, 0.25)}


# --- Mapa de la región ----------------------------------------------------------------------
def mapa_region():
    norte, sur, oeste, este = 19.60, 19.10, -97.22, -96.86
    rejilla, (x0, y0) = elevacion(norte, sur, oeste, este, 11)
    ancho_svg = 600
    rejilla = reducir(rejilla, 150)
    lineas, alto_svg, escala = curvas(rejilla, ancho_svg, 250, tolerancia=0.45, base=500)

    def ubicar(lat, lon):
        x, y = a_pixel(lat, lon, 11)
        f = ancho_svg / (a_pixel(norte, este, 11)[0] - a_pixel(norte, oeste, 11)[0])
        return {"x": round((x - a_pixel(norte, oeste, 11)[0]) * f, 1), "y": round((y - a_pixel(norte, oeste, 11)[1]) * f, 1)}

    return lineas, alto_svg, ancho_svg, ubicar


def main():
    os.makedirs(CACHE, exist_ok=True)
    lotes = {
        "el-encino": ("Coatepec", 1380),
        "la-joya": ("Xico", 1520),
        "tres-pasos": ("Teocelo", 1190),
        "cerro-gordo": ("Huatusco", 1450),
    }
    lineas, alto, ancho, ubicar = mapa_region()
    region = {
        "width": ancho,
        "height": alto,
        "lines": lineas,
        "pueblos": [{"nombre": n, **ubicar(*c)} for n, c in PUEBLOS.items()],
        "cofre": {"nombre": "Cofre de Perote", **ubicar(*COFRE)},
        "lotes": {},
    }
    salida = {"fuente": "AWS Terrain Tiles (Terrarium): INEGI, Continental relief, 2016; SRTM y GMTED2010, USGS", "lotes": {}, "region": region}
    for lote, (pueblo, altitud) in lotes.items():
        lat, lon, elev = lugar_de_finca(pueblo, altitud)
        lineas_lote, alto_lote, rejilla, escala = relieve_lote(lat, lon, 2.4, 1.76, 600, 440)
        salida["lotes"][lote] = {"pueblo": pueblo, "width": 600, "height": alto_lote, "lines": lineas_lote,
                                 "propia": curva_propia(rejilla, escala, altitud),
                                 "finca": {"x": 300, "y": round(alto_lote / 2, 1), "elevacion": round(elev)}}
        region["lotes"][lote] = ubicar(lat, lon)
        print(lote, pueblo, round(lat, 4), round(lon, 4), round(elev), "m,", len(lineas_lote), "curvas")
    # Portada de Inicio: una franja ancha de la ladera de Coatepec, la zona de El Encino.
    lat, lon, _ = lugar_de_finca("Coatepec", 1380)
    lineas_p, alto_p, rejilla, escala = relieve_lote(lat, lon, 6.0, 2.17, 1440, 520, columnas=180)
    salida["portada"] = {"pueblo": "Coatepec", "width": 1440, "height": alto_p, "lines": lineas_p,
                         "propia": curva_propia(rejilla, escala, 1380)}
    os.makedirs(SALIDA, exist_ok=True)
    archivos = {**salida["lotes"], "portada": salida["portada"], "region": region}
    for nombre, datos in archivos.items():
        ruta = os.path.join(SALIDA, f"{nombre}.json")
        with open(ruta, "w", encoding="utf-8", newline="\n") as f:
            json.dump({"fuente": salida["fuente"], **datos}, f, ensure_ascii=False, separators=(",", ":"))
        print(nombre, os.path.getsize(ruta) // 1024, "KB")


if __name__ == "__main__":
    main()
