"""Bolsa de café de Ladera (V4.10.15): render fijo con la etiqueta de cada lote como textura.

Uso: blender -b --factory-startup --python scripts/bolsa-ladera.blend.py -- <etiquetas> <salida> [ancho] [muestras] [lotes]
(Blender 5.3, Cycles; rutas absolutas). Luego scripts/bolsa-ladera-webp.py los pasa a WebP en public/cafe/bolsa/.
Bolsa de pie de papel kraft modelada como superficie paramétrica: sección de rectángulo redondeado
(superelipse) cuya profundidad se cierra hacia el sello de arriba y se abre en el fuelle de abajo.
Cycles con capturador de sombras: PNG con fondo transparente y la sombra en el suelo.
"""
import math
import os
import sys

import bmesh
import bpy

args = sys.argv[sys.argv.index("--") + 1 :]
etiquetas, salida = args[0], args[1]
ancho = int(args[2]) if len(args) > 2 else 720
muestras = int(args[3]) if len(args) > 3 else 96
lotes = args[4].split(",") if len(args) > 4 else ["el-encino", "la-joya", "tres-pasos", "cerro-gordo"]
os.makedirs(salida, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
for tipo in ("OPTIX", "CUDA"):
    try:
        prefs.compute_device_type = tipo
        prefs.get_devices()
        if any(d.type == tipo for d in prefs.devices):
            for d in prefs.devices:
                d.use = d.type == tipo
            sc.cycles.device = "GPU"
            break
    except TypeError:
        continue
print("dispositivo", sc.cycles.device, prefs.compute_device_type)
sc.cycles.samples = muestras
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x = ancho
sc.render.resolution_y = int(ancho * 1.25)
sc.view_settings.view_transform = "AgX"
sc.view_settings.exposure = 0.35
sc.view_settings.look = "AgX - Base Contrast" if "AgX - Base Contrast" in [
    i.identifier for i in sc.view_settings.bl_rna.properties["look"].enum_items
] else "None"

# --- Geometría -------------------------------------------------------------------------------
W, D, H = 0.16, 0.085, 0.25  # metros: ancho, fondo del fuelle, alto hasta el sello
NU, NV = 96, 72


def suave(a, b, x):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def seccion(z):
    v = z / H
    a = W / 2 * (1 + 0.035 * math.sin(math.pi * min(1, v * 1.15)))
    b = D / 2 * (1 - suave(0.18, 1.0, v)) ** 0.9 + 0.0025
    return a, b


def punto(t, z):
    a, b = seccion(z)
    n = 5.0
    c, s = math.cos(t), math.sin(t)
    x = a * math.copysign(abs(c) ** (2 / n), c)
    y = b * math.copysign(abs(s) ** (2 / n), s)
    return x, y, z


bm = bmesh.new()
filas = []
for j in range(NV + 1):
    z = H * j / NV
    filas.append([bm.verts.new(punto(2 * math.pi * i / NU, z)) for i in range(NU)])
uv = bm.loops.layers.uv.new("UVMap")
for j in range(NV):
    for i in range(NU):
        vs = (filas[j][i], filas[j][(i + 1) % NU], filas[j + 1][(i + 1) % NU], filas[j + 1][i])
        cara = bm.faces.new(vs)
        frente = all(v.co.y < 0 for v in vs)
        cara.material_index = 1 if frente else 0
        for loop in cara.loops:
            co = loop.vert.co
            loop[uv].uv = ((co.x + W / 2) / W, co.z / H)
fondo = bm.faces.new(list(reversed(filas[0])))
fondo.material_index = 0
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
malla = bpy.data.meshes.new("bolsa")
bm.to_mesh(malla)
bm.free()
bolsa = bpy.data.objects.new("bolsa", malla)
sc.collection.objects.link(bolsa)
for p in malla.polygons:
    p.use_smooth = True

# Arrugas suaves del papel.
textura = bpy.data.textures.new("arrugas", "CLOUDS")
textura.noise_scale = 0.035
textura.noise_depth = 2
desp = bolsa.modifiers.new("arrugas", "DISPLACE")
desp.texture = textura
desp.strength = 0.0018
desp.mid_level = 0.5

# Sello de arriba: tira plana con estrías de termosellado.
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, H + 0.011))
sello = bpy.context.object
sello.scale = (W * 1.02, 0.006, 0.022)
bpy.ops.object.transform_apply(scale=True)
bisel = sello.modifiers.new("bisel", "BEVEL")
bisel.width = 0.0015
bisel.segments = 3

# Válvula de desgasificación, pequeña, arriba a la derecha del frente.
x_v, z_v = W * 0.28, H * 0.905
a_v, b_v = seccion(z_v)
y_v = -b_v * (1 - abs(x_v / a_v) ** 5) ** (1 / 5)
bpy.ops.mesh.primitive_cylinder_add(radius=0.0085, depth=0.0025, location=(x_v, y_v - 0.0008, z_v), rotation=(math.pi / 2, 0, 0))
valvula = bpy.context.object

# Suelo que solo recibe sombra.
bpy.ops.mesh.primitive_plane_add(size=2, location=(0, 0, 0))
suelo = bpy.context.object
suelo.is_shadow_catcher = True

# --- Materiales -----------------------------------------------------------------------------


def nodo(mat, tipo, x=0, y=0):
    n = mat.node_tree.nodes.new(tipo)
    n.location = (x, y)
    return n


def kraft(nombre):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    t = m.node_tree
    bsdf = t.nodes["Principled BSDF"]
    ruido = nodo(m, "ShaderNodeTexNoise", -900, 0)
    ruido.inputs["Scale"].default_value = 180
    ruido.inputs["Detail"].default_value = 8
    rampa = nodo(m, "ShaderNodeValToRGB", -600, 0)
    rampa.color_ramp.elements[0].color = (0.42, 0.27, 0.15, 1)
    rampa.color_ramp.elements[1].color = (0.55, 0.37, 0.21, 1)
    t.links.new(ruido.outputs["Fac"], rampa.inputs["Fac"])
    t.links.new(rampa.outputs["Color"], bsdf.inputs["Base Color"])
    relieve = nodo(m, "ShaderNodeBump", -300, -300)
    relieve.inputs["Strength"].default_value = 0.12
    t.links.new(ruido.outputs["Fac"], relieve.inputs["Height"])
    t.links.new(relieve.outputs["Normal"], bsdf.inputs["Normal"])
    bsdf.inputs["Roughness"].default_value = 0.82
    return m, rampa, bsdf


m_kraft, _, _ = kraft("kraft")
m_frente, rampa_f, bsdf_f = kraft("frente")
imagen = nodo(m_frente, "ShaderNodeTexImage", -600, 300)
imagen.interpolation = "Cubic"
mezcla = nodo(m_frente, "ShaderNodeMix", -250, 150)
mezcla.data_type = "RGBA"
tf = m_frente.node_tree
tf.links.new(imagen.outputs["Alpha"], mezcla.inputs["Factor"])
tf.links.new(rampa_f.outputs["Color"], mezcla.inputs[6])
tf.links.new(imagen.outputs["Color"], mezcla.inputs[7])
tf.links.new(mezcla.outputs[2], bsdf_f.inputs["Base Color"])
rugosidad = nodo(m_frente, "ShaderNodeMapRange", -250, -100)
rugosidad.inputs["To Min"].default_value = 0.82
rugosidad.inputs["To Max"].default_value = 0.55
tf.links.new(imagen.outputs["Alpha"], rugosidad.inputs["Value"])
tf.links.new(rugosidad.outputs["Result"], bsdf_f.inputs["Roughness"])
bolsa.data.materials.append(m_kraft)
bolsa.data.materials.append(m_frente)
m_sello, _, _ = kraft("sello")
sello.data.materials.append(m_sello)
m_valvula = bpy.data.materials.new("valvula")
m_valvula.use_nodes = True
b = m_valvula.node_tree.nodes["Principled BSDF"]
b.inputs["Base Color"].default_value = (0.03, 0.025, 0.02, 1)
b.inputs["Roughness"].default_value = 0.35
valvula.data.materials.append(m_valvula)

# --- Luz y cámara ---------------------------------------------------------------------------
mundo = bpy.data.worlds.new("mundo")
sc.world = mundo
mundo.use_nodes = True
mundo.node_tree.nodes["Background"].inputs["Color"].default_value = (0.96, 0.93, 0.88, 1)
mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.12


def luz(nombre, energia, tam, loc, color=(1, 1, 1)):
    datos = bpy.data.lights.new(nombre, "AREA")
    datos.energy = energia
    datos.size = tam
    datos.color = color
    o = bpy.data.objects.new(nombre, datos)
    o.location = loc
    sc.collection.objects.link(o)
    direccion = o.location.copy()
    o.rotation_euler = (-direccion).to_track_quat("-Z", "Y").to_euler()
    return o


luz("principal", 14, 0.9, (-0.7, -0.75, 0.9), (1.0, 0.95, 0.88))
luz("relleno", 3, 1.2, (0.9, -0.5, 0.35), (0.9, 0.94, 1.0))
luz("contra", 6, 0.5, (0.3, 0.6, 1.1))

cam_datos = bpy.data.cameras.new("camara")
cam_datos.lens = 100
cam = bpy.data.objects.new("camara", cam_datos)
sc.collection.objects.link(cam)
sc.camera = cam
objetivo = (0, 0, H * 0.5)
dist = 0.95
angulo, alto = math.radians(-24), 0.32
cam.location = (dist * math.sin(-angulo) * -1, -dist * math.cos(angulo), alto)
import mathutils  # noqa: E402

dir_ = mathutils.Vector(objetivo) - cam.location
cam.rotation_euler = dir_.to_track_quat("-Z", "Y").to_euler()

for lote in lotes:
    imagen.image = bpy.data.images.load(os.path.join(etiquetas, f"etiqueta-{lote}.png"), check_existing=True)
    sc.render.filepath = os.path.join(salida, f"bolsa-{lote}.png")
    bpy.ops.render.render(write_still=True)
    print("render", lote)
