"""Disco de freno de Taller (V4.10.18, A4): 60 cuadros con fondo transparente para que gire con el
desplazamiento en «Precios desde».

Uso:
  "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --factory-startup \
    --python scripts/disco-freno-taller.blend.py -- <salida> todo
  python -I scripts/disco-freno-taller-webp.py <salida> public/taller/disco

El disco tiene simetría de orden 5 (cinco birlos y barrenos cada 36°): girar 72° lo deja igual, así que
60 cuadros cubren un giro continuo. Pista ventilada, barrenos en tres coronas, sombrero de fundición y
pinza fija. Cycles a 96 muestras con eliminación de ruido, 480 × 480; unos 3 min en esta PC.
El modo «prueba» renderiza solo los cuadros 0, 15 y 30.
"""
import bpy, math, sys, os
args = sys.argv[sys.argv.index("--") + 1:]
out, modo = args[0], args[1]  # modo: prueba | todo
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = 48 if modo == "prueba" else 96
sc.cycles.use_denoising = True
sc.render.resolution_x = sc.render.resolution_y = 480
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"

def mat(nombre, color, metal, rugoso, extra=None):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rugoso
    if extra: extra(m, b)
    return m

def anillos(m, b):
    nt = m.node_tree
    w = nt.nodes.new("ShaderNodeTexWave"); w.wave_type = "RINGS"; w.inputs["Scale"].default_value = 60
    w.inputs["Distortion"].default_value = 0.4
    w.rings_direction = "Z"
    tc = nt.nodes.new("ShaderNodeTexCoord"); nt.links.new(tc.outputs["Object"], w.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["To Min"].default_value = 0.22; r.inputs["To Max"].default_value = 0.42
    nt.links.new(w.outputs["Fac"], r.inputs["Value"]); nt.links.new(r.outputs["Result"], b.inputs["Roughness"])

acero = mat("acero", (0.55, 0.55, 0.57), 1.0, 0.3, anillos)
fundido = mat("fundido", (0.07, 0.07, 0.075), 0.5, 0.5)
pinza = mat("pinza", (0.025, 0.025, 0.028), 0.0, 0.42)

def cil(r, h, z=0, v=128):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=(0, 0, z))
    return bpy.context.object

def restar(obj, cortador):
    mod = obj.modifiers.new("b", "BOOLEAN"); mod.operation = "DIFFERENCE"; mod.object = cortador; mod.solver = "EXACT"
    bpy.context.view_layer.objects.active = obj; bpy.ops.object.modifier_apply(modifier="b")
    bpy.data.objects.remove(cortador)

# Disco: pista de frenado ventilada (dos caras con hueco), sombrero y barrenos.
cara_a = cil(1.0, 0.05, 0.065); cara_b = cil(1.0, 0.05, -0.065)
nucleo = cil(0.95, 0.09, 0)
disco = cara_a
for o in (cara_b, nucleo): o.select_set(True)
disco.select_set(True); bpy.context.view_layer.objects.active = disco; bpy.ops.object.join()
restar(disco, cil(0.55, 0.5))
# Barrenos: 3 coronas de 10, desfasadas (periodo de 36°, compatible con 5 birlos).
cortes = []
for k, rad in enumerate((0.66, 0.78, 0.9)):
    for i in range(10):
        a = math.radians(i * 36 + k * 12)
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.035, depth=0.6, location=(rad * math.cos(a), rad * math.sin(a), 0))
        cortes.append(bpy.context.object)
for c in cortes[1:]: c.select_set(True)
bpy.ops.object.select_all(action="DESELECT")
for c in cortes: c.select_set(True)
bpy.context.view_layer.objects.active = cortes[0]; bpy.ops.object.join()
restar(disco, cortes[0])
bpy.ops.object.shade_auto_smooth() if hasattr(bpy.ops.object, "shade_auto_smooth") else None
sombrero = cil(0.56, 0.16, 0.15)
restar(sombrero, cil(0.18, 1.0))
birlos = []
for i in range(5):
    a = math.radians(i * 72 + 90)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.045, depth=1, location=(0.33 * math.cos(a), 0.33 * math.sin(a), 0)); birlos.append(bpy.context.object)
bpy.ops.object.select_all(action="DESELECT")
for c in birlos: c.select_set(True)
bpy.context.view_layer.objects.active = birlos[0]; bpy.ops.object.join(); restar(sombrero, birlos[0])
def poner(o, m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.material_index = 0
poner(disco, acero); poner(sombrero, fundido)
bev = sombrero.modifiers.new("bv", "BEVEL"); bev.width = 0.012; bev.segments = 3
def suave(o):
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
suave(disco)
gira = bpy.data.objects.new("gira", None); sc.collection.objects.link(gira)
for o in (disco, sombrero): o.parent = gira

# Pinza fija sobre la orilla, arriba a la derecha.
bpy.ops.mesh.primitive_cube_add(size=1)
pz = bpy.context.object; pz.scale = (0.34, 0.8, 0.4)
bv = pz.modifiers.new("bv", "BEVEL"); bv.width = 0.08; bv.segments = 5
pz.modifiers.new("sub", "SUBSURF").levels = 1
a = math.radians(40); pz.location = (0.93 * math.cos(a), 0.93 * math.sin(a), 0); pz.rotation_euler = (0, 0, a)
pz.data.materials.append(pinza)
for p in pz.data.polygons: p.use_smooth = True

# Luz y entorno: fondo gris para reflejos del metal, una luz de área principal y un contraluz.
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
nt = w.node_tree; bg = nt.nodes["Background"]; bg.inputs["Strength"].default_value = 0.9
tc = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
rampa = nt.nodes.new("ShaderNodeValToRGB")
rampa.color_ramp.elements[0].position = 0.42; rampa.color_ramp.elements[0].color = (0.02, 0.02, 0.025, 1)
rampa.color_ramp.elements[1].position = 0.62; rampa.color_ramp.elements[1].color = (0.75, 0.76, 0.8, 1)
mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = -1; mr.inputs["From Max"].default_value = 1
nt.links.new(tc.outputs["Generated"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
nt.links.new(mr.outputs["Result"], rampa.inputs["Fac"]); nt.links.new(rampa.outputs["Color"], bg.inputs["Color"])
def luz(nombre, pos, energia, tam, tam_y=None):
    l = bpy.data.lights.new(nombre, "AREA"); l.energy = energia; l.size = tam
    if tam_y: l.shape = "RECTANGLE"; l.size_y = tam_y
    o = bpy.data.objects.new(nombre, l); sc.collection.objects.link(o); o.location = pos
    d = o.constraints.new("TRACK_TO"); d.target = gira; d.track_axis = "TRACK_NEGATIVE_Z"; d.up_axis = "UP_Y"
luz("clave", (-3, -1.5, 3), 120, 2)
luz("contra", (0.6, 4.2, 4.6), 260, 4, 0.8)
luz("relleno", (3, -2, 2), 30, 4)

cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 85
dist = 6.2; inc = math.radians(42)
cam.location = (0, -dist * math.sin(inc), dist * math.cos(inc))
t = cam.constraints.new("TRACK_TO"); t.target = gira; t.track_axis = "TRACK_NEGATIVE_Z"; t.up_axis = "UP_Y"

N = 60
cuadros = [] if modo == "nada" else ([0, 15, 30] if modo == "prueba" else range(N))
for i in cuadros:
    gira.rotation_euler = (0, 0, -math.radians(72) * i / N)
    sc.render.filepath = os.path.join(out, f"f{i:02d}.png")
    bpy.ops.render.render(write_still=True)
