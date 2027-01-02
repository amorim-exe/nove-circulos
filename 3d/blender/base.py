"""Ferramentas comuns dos modelos 3D de Nove Círculos.
Medidas em pixels do jogo 2D (10 px = 1 unidade). X = frente do boneco, Y = lado, Z = cima."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix

U = .1
MATS = {}

def limpar():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear()

def mat(nome, cor, rough=.6, metal=0., emis=0.):
    if nome in MATS: return MATS[nome]
    c = [int(cor[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c] + [1]
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis: b.inputs['Emission Color'].default_value = lin; b.inputs['Emission Strength'].default_value = emis
    MATS[nome] = m; return m

def junta(nome, pos, pai=None):
    o = bpy.data.objects.new(nome, None); o.empty_display_size = .2; bpy.context.scene.collection.objects.link(o)
    if pai: o.parent = pai
    o.location = Vector(pos) * U; return o

def obj(nome, bm, m, pai, bevel=0., pos=(0, 0, 0), suave=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free()
    for v in me.vertices: v.co *= U
    me.materials.append(m); o = bpy.data.objects.new(nome, me); bpy.context.scene.collection.objects.link(o)
    o.parent = pai; o.location = Vector(pos) * U
    if bevel: b = o.modifiers.new('chanfro', 'BEVEL'); b.width = bevel * U; b.segments = 1; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
    for p in me.polygons: p.use_smooth = suave
    return o

def torno(nome, perfil, m, pai, n=10, ex=1., ey=1., pos=(0, 0, 0), bevel=0., giro=.5, suave=False):
    """perfil: [(raio, z[, desloca_x])]"""
    bm = bmesh.new(); an = []
    for p in perfil:
        r, z, dx = p[0], p[1], p[2] if len(p) > 2 else 0
        an.append([bm.verts.new((math.cos((i + giro) / n * 2 * math.pi) * r * ex + dx, math.sin((i + giro) / n * 2 * math.pi) * r * ey, z)) for i in range(n)])
    for a, b in zip(an, an[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(an[0]); bm.faces.new(an[-1]); return obj(nome, bm, m, pai, bevel, pos, suave)

def caixa(nome, tam, m, pai, pos=(0, 0, 0), bevel=.5, topo=1., rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = topo if v.co.z > 0 else 1; v.co = Vector((v.co.x * tam[0] * k, v.co.y * tam[1] * k, v.co.z * tam[2]))
    o = obj(nome, bm, m, pai, bevel, pos)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o

def tubo(nome, pts, raios, m, pai, n=7, pos=(0, 0, 0), suave=False):
    bm = bmesh.new(); pts = [Vector(p) for p in pts]; an = []; ref = Vector((0, 1, 0))
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); a = t.cross(ref)
        if a.length < .05: a = t.cross(Vector((1, 0, 0)))
        a.normalize(); b = t.cross(a)
        an.append([bm.verts.new(p + (a * math.cos(k / n * 2 * math.pi) + b * math.sin(k / n * 2 * math.pi)) * raios[i]) for k in range(n)])
    for a, b in zip(an, an[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(an[0]); bm.faces.new(an[-1]); return obj(nome, bm, m, pai, 0, pos, suave)

def placa(nome, pts, esp, m, pai, pos=(0, 0, 0), bevel=0.):
    """polígono no plano XZ com espessura em Y"""
    bm = bmesh.new(); a = [bm.verts.new((x, -esp / 2, z)) for x, z in pts]; b = [bm.verts.new((x, esp / 2, z)) for x, z in pts]
    bm.faces.new(a); bm.faces.new(b[::-1]); n = len(pts)
    for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    return obj(nome, bm, m, pai, bevel, pos)

def dobra(a, b, l1, l2, polo):
    """cotovelo/joelho: ponto entre a e b, puxado para o lado do polo"""
    a, b = Vector(a), Vector(b); d = b - a; D = min(max(d.length, .1), l1 + l2 - .01); u = d.normalized()
    x = (l1 * l1 + D * D - l2 * l2) / (2 * D); h = math.sqrt(max(0, l1 * l1 - x * x)); p = Vector(polo); p = (p - u * p.dot(u)).normalized()
    return a + u * x + p * h

def apontar(o, de, para):
    """peças de membro são modeladas ao longo de -Z a partir da origem; X continua sendo a frente"""
    z = (Vector(de) - Vector(para)).normalized(); x = Vector((1, 0, 0)); x = (x - z * x.dot(z)); x = x.normalized() if x.length > .1 else Vector((0, 0, 1)); y = z.cross(x)
    o.location = Vector(de) * U; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Matrix((x, y, z)).transposed().to_quaternion()

def luz(nome, tipo, pos, cor, forca, tam=1.):
    l = bpy.data.lights.new(nome, tipo); l.color = cor; l.energy = forca
    if tipo == 'AREA': l.size = tam
    if tipo in ('POINT', 'SPOT'): l.shadow_soft_size = tam
    o = bpy.data.objects.new(nome, l); bpy.context.scene.collection.objects.link(o); o.location = pos
    o.rotation_euler = (Vector((0, 0, 1.8)) - o.location).to_track_quat('-Z', 'Y').to_euler(); return o

def foto(caminho, pos, alvo=(0, 0, 2.6), lente=60, tam=(900, 1000)):
    s = bpy.context.scene; c = s.camera
    if not c: c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(c); s.camera = c
    c.location = pos; c.data.lens = lente; c.rotation_euler = (Vector(alvo) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    s.render.resolution_x, s.render.resolution_y = tam; s.render.filepath = caminho; s.render.engine = 'BLENDER_EEVEE'; s.view_settings.view_transform = 'Standard'
    bpy.ops.render.render(write_still=True)

def estudio():
    s = bpy.context.scene; w = bpy.data.worlds.new('mundo'); s.world = w; w.use_nodes = True
    for n in w.node_tree.nodes:
        if n.type == 'BACKGROUND': n.inputs[0].default_value = (.02, .035, .06, 1); n.inputs[1].default_value = 1.2
    bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, radius=60, segments=40); obj('chao', bm, mat('chao', '#1c4044', .95), None)
    luz('chave', 'AREA', (6, -5, 8), (1, .86, .7), 900, 3); luz('recorte', 'AREA', (-6, 4, 6), (.4, .75, 1), 1100, 2); luz('brasa', 'POINT', (3.5, 3, 1), (1, .3, .12), 90, .4)
