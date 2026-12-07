"""Celosia tower (V4.12.0, DEC-036): model, 24 orbit renders and per-floor silhouettes per view.

Run (Blender 5.3, Cycles; GPU if OptiX or CUDA is available):
    blender -b -P scripts/inmobiliaria/torre-blender.py -- <out_dir> [frames] [samples]
Output: <out_dir>/torre_XX.png (720x900, transparent) and <out_dir>/siluetas.json

Then, to publish:
1. Each PNG to WebP keeping the alpha channel:
       ffmpeg -i torre_XX.png -c:v libwebp -pix_fmt yuva420p public/inmobiliaria/torre/vista-XX.webp
   (about 30 KB per view).
2. siluetas.json to src/giros/inmobiliaria/data/siluetas.json: drop "grados" and write each
   silhouette as a "x,y x,y ..." string rounded to whole pixels, keyed "1".."12", "pb" and "azotea".
"""
import json
import math
import os
import sys

import bmesh
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = os.path.abspath(argv[0] if argv else "render")
FRAMES = int(argv[1]) if len(argv) > 1 else 24
SAMPLES = int(argv[2]) if len(argv) > 2 else 64
W, H = 720, 900
os.makedirs(OUT, exist_ok=True)

# ---- dimensions (meters) ----
FW, FD = 24.0, 18.0          # footprint of residential floors (x, y)
PB_H = 4.5                   # ground floor height
FL_H = 3.2                   # typical floor height
N_TIPICOS = 10               # floors 1-10, four apartments each
N_PH = 2                     # floors 11-12, two penthouses each
SLAB = 0.3
BAY = 3.0

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def material(name, color, rough=0.6, metal=0.0, emit=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    if emit:
        p.inputs["Emission Color"].default_value = (*emit[0], 1)
        p.inputs["Emission Strength"].default_value = emit[1]
    return m


def srgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)


MATS = {
    "concreto": material("concreto", srgb("#CFC9BF"), 0.85),
    "vidrio": material("vidrio", srgb("#2B353D"), 0.08, 0.2, emit=(srgb("#F2D9B0"), 0.0)),
    "vidrio_luz": material("vidrio_luz", srgb("#2E2F2C"), 0.1, 0.0, emit=(srgb("#F4D7A8"), 0.35)),
    "lama": material("lama", srgb("#A86A2C"), 0.55),
    "basalto": material("basalto", srgb("#3B3B3A"), 0.9),
    "plaza": material("plaza", srgb("#8E8A82"), 0.9),
    "pasto": material("pasto", srgb("#53633F"), 0.95),
    "agua": material("agua", srgb("#4E7E8C"), 0.05),
    "follaje": material("follaje", srgb("#3F5233"), 0.9),
}
BMS = {k: bmesh.new() for k in MATS}


def box(mat, cx, cy, cz, sx, sy, sz):
    bm = BMS[mat]
    r = bmesh.ops.create_cube(bm, size=1.0)
    for v in r["verts"]:
        v.co.x = cx + v.co.x * sx
        v.co.y = cy + v.co.y * sy
        v.co.z = cz + v.co.z * sz


# ---- site: a basalt turntable, like a sales-room scale model ----
bm = BMS["basalto"]
r = bmesh.ops.create_cone(bm, cap_ends=True, segments=96, radius1=34, radius2=34, depth=1.2)
for v in r["verts"]:
    v.co.z -= 0.6
bm = BMS["plaza"]
r = bmesh.ops.create_cone(bm, cap_ends=True, segments=96, radius1=32.5, radius2=32.5, depth=0.1)
for v in r["verts"]:
    v.co.z += 0.0
box("pasto", -19, 10, 0.08, 14, 20, 0.06)
box("pasto", 19, -11, 0.08, 14, 18, 0.06)
box("basalto", 0, -15, 0.5, 26, 0.6, 0.9)          # low volcanic-stone wall
for tx, ty, s in [(-22, 4, 3.4), (-16, 18, 4.2), (-24, 14, 3.0), (20, -4, 3.6), (22, -18, 4.4), (14, -22, 3.1)]:
    box("basalto", tx, ty, s * 0.45, 0.4, 0.4, s * 0.9)
    bm = BMS["follaje"]
    r = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=s * 0.75)
    for v in r["verts"]:
        v.co += Vector((tx, ty, s * 1.35))

# ---- ground floor: recessed glass box with columns ----
box("vidrio_luz", 0, 0, PB_H / 2, FW - 2.4, FD - 2.4, PB_H)
for x in [-FW / 2 + 0.4 + i * (FW - 0.8) / 4 for i in range(5)]:
    for y in (-FD / 2 + 0.4, FD / 2 - 0.4):
        box("concreto", x, y, PB_H / 2, 0.6, 0.6, PB_H)
box("concreto", 0, -FD / 2 - 2.2, PB_H - 0.2, 10, 4.4, 0.25)  # entrance canopy

niveles = {"pb": (0.0, PB_H, FW / 2, FD / 2)}


def facade_bays(z0, h, ext_x, ext_y, floor_index, setback=0.0):
    """Glass skin plus louvers in a checker of bays: the 'celosia' rhythm."""
    hx, hy = ext_x - setback, ext_y - setback
    box("vidrio", 0, 0, z0 + h / 2, (hx - 0.9) * 2, (hy - 0.9) * 2, h - SLAB)
    for side in range(4):
        horizontal = side in (0, 2)
        length = hx * 2 if horizontal else hy * 2
        n = int(length // BAY)
        start = -n * BAY / 2
        for b in range(n):
            if (b + floor_index + side) % 2:
                continue
            for k in range(6):
                t = start + b * BAY + 0.25 + k * 0.5
                if horizontal:
                    y = hy - 0.25 if side == 0 else -hy + 0.25
                    box("lama", t, y, z0 + h / 2, 0.09, 0.42, h - SLAB)
                else:
                    x = hx - 0.25 if side == 1 else -hx + 0.25
                    box("lama", x, t, z0 + h / 2, 0.42, 0.09, h - SLAB)


z = PB_H
for i in range(1, N_TIPICOS + 1):
    box("concreto", 0, 0, z + SLAB / 2, FW + 1.2, FD + 1.2, SLAB)
    facade_bays(z + SLAB, FL_H - SLAB, FW / 2, FD / 2, i)
    niveles[str(i)] = (z, z + FL_H, FW / 2 + 0.6, FD / 2 + 0.6)
    z += FL_H
for j in range(N_PH):
    i = N_TIPICOS + 1 + j
    box("concreto", 0, 0, z + SLAB / 2, FW + 1.2, FD + 1.2, SLAB)
    facade_bays(z + SLAB, FL_H - SLAB, FW / 2, FD / 2, i, setback=1.8)
    niveles[str(i)] = (z, z + FL_H, FW / 2 + 0.6, FD / 2 + 0.6)
    z += FL_H
# roof: slab, pool, pergola of louvers, machine room
box("concreto", 0, 0, z + SLAB / 2, FW + 1.2, FD + 1.2, SLAB)
box("concreto", 0, 0, z + SLAB + 0.55, FW + 1.2, 0.2, 1.1)
box("agua", -5, -3, z + SLAB + 0.05, 9, 4, 0.1)
box("concreto", 6.5, 4, z + SLAB + 1.6, 6, 5, 3.2)
for k in range(14):
    box("lama", -10 + k * 0.6, 4.5, z + SLAB + 2.8, 0.12, 6, 0.3)
box("follaje", -4, 6, z + SLAB + 0.4, 8, 2.4, 0.8)
niveles["azotea"] = (z, z + 3.4, FW / 2 + 0.6, FD / 2 + 0.6)
TOP = z + 3.4

for name, bm in BMS.items():
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(MATS[name])
    scene.collection.objects.link(obj)

# ---- light and world ----
sun_data = bpy.data.lights.new("sol", "SUN")
sun_data.energy = 3.2
sun_data.angle = math.radians(2.5)
sun_data.color = srgb("#FFE2BE")
sun = bpy.data.objects.new("sol", sun_data)
sun.rotation_euler = (math.radians(58), 0, math.radians(-128))
scene.collection.objects.link(sun)
world = bpy.data.worlds.new("cielo")
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (*srgb("#8FA3B5"), 1)
bg.inputs["Strength"].default_value = 0.9
scene.world = world

# ---- camera ----
cam_data = bpy.data.cameras.new("cam")
cam_data.lens = 50
cam_data.sensor_fit = "VERTICAL"
cam_data.sensor_height = 36
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
target = Vector((0, 0, TOP * 0.47))
RADIUS, CAM_Z = 96.0, 21.0

# ---- render settings ----
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = kind
            prefs.get_devices()
            if any(d.type == kind for d in prefs.devices):
                for d in prefs.devices:
                    d.use = d.type == kind
                scene.cycles.device = "GPU"
                print("GPU:", kind)
                break
        except TypeError:
            continue
except Exception as e:  # CPU fallback
    print("CPU render:", e)
scene.render.resolution_x, scene.render.resolution_y = W, H
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast" if "AgX - Medium High Contrast" in [
    i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items] else "None"


def hull(points):
    pts = sorted(set(points))
    if len(pts) < 3:
        return pts
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lower, upper = [], []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]


vistas = []
for f in range(FRAMES):
    ang = math.radians(-35 + f * 360 / FRAMES)
    cam.location = Vector((RADIUS * math.sin(ang), -RADIUS * math.cos(ang), CAM_Z))
    direction = target - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.view_layer.update()
    siluetas = {}
    for nombre, (z0, z1, hx, hy) in niveles.items():
        pts = []
        for zz in (z0, z1):
            for sx in (-1, 1):
                for sy in (-1, 1):
                    co = world_to_camera_view(scene, cam, Vector((sx * hx, sy * hy, zz)))
                    pts.append((round(co.x * W, 1), round((1 - co.y) * H, 1)))
        siluetas[nombre] = hull(pts)
    vistas.append({"grados": round(f * 360 / FRAMES, 1), "siluetas": siluetas})
    scene.render.filepath = os.path.join(OUT, f"torre_{f:02d}.png")
    bpy.ops.render.render(write_still=True)
    print("frame", f, "done")

with open(os.path.join(OUT, "siluetas.json"), "w", encoding="utf-8") as fh:
    json.dump({"ancho": W, "alto": H, "vistas": vistas}, fh, separators=(",", ":"))
print("OK", OUT)
