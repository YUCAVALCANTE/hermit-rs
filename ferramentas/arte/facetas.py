# Hermit.rs: low-poly 3D industrial (GDD: "formas angulares, superfícies foscas e iluminação suave", grafite, ferrugem, cobre, petróleo e areia).
# Kit de peças facetadas e luz, modelado por código e renderizado no Cycles (pacote bpy do Blender).
# Só gera imagens; o jogo não usa nada disto em tempo de execução. Ver gerar_estacao.py.
import bpy, bmesh, math, random
from mathutils import Vector, Matrix

COR = dict(grafite='#36434F', aco='#5E6C7A', aco2='#87949F', aco3='#3E4955', ferrugem='#B0592C', cobre='#DE7F3E', cobre2='#8A421F', petroleo='#5F9096', petroleo2='#2F5B62',
           petroleo3='#A3CBCB', areia='#EFE0C6', areia2='#C9B592', ambar='#FFB45A', coral='#D8644A', rosa='#D98E86', alga='#3F7D62', alga2='#6FA873', rocha='#3B5661', rocha2='#58747B',
           preto='#15191E', lilas='#8D74B4', lilas2='#B39AD4', verde='#9FE0B4', branco='#FFF9EC', terra='#6E3524')


def rgb(c):
    c = COR.get(c, c).lstrip('#'); v = [int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v) + (1,)


_mats = {}
NEVOA = dict(ini=None, fim=1, cor='#1D4453', max=.85)  # ini/fim em y: o que está longe vai virando cor de água


def material(rug=.75, metal=0, brilho=0, vidro=0):
    ch = (rug, metal, brilho, vidro)
    if ch in _mats: return _mats[ch]
    m = bpy.data.materials.new(str(ch)); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'cor'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = metal
    if brilho: nt.links.new(a.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = brilho * .5
    if vidro: b.inputs['Transmission Weight'].default_value = vidro; b.inputs['Roughness'].default_value = .08
    _mats[ch] = m; return m


def pinta(o, cor, varia=.09, **k):
    """cor por face, com uma variação pequena: é ela que faz a faceta aparecer"""
    if NEVOA['ini'] is not None:
        tn = min(NEVOA['max'], max(0, (o.location.y + sum((v.co.y for v in o.data.vertices), 0) / max(1, len(o.data.vertices)) + NEVOA.get('dy', 0) - NEVOA['ini']) / (NEVOA['fim'] - NEVOA['ini']))); ag = rgb(NEVOA['cor'])
    nev = NEVOA['ini'] is not None
    me = o.data; a = me.color_attributes.new('cor', 'FLOAT_COLOR', 'CORNER')
    for p in me.polygons:
        p.use_smooth = False; c = rgb(cor(p) if callable(cor) else cor)
        if nev: c = tuple(c[i] * (1 - tn) + ag[i] * tn for i in range(3))
        f = 1 + random.uniform(-varia, varia); t = random.uniform(-varia, varia) * .35
        q = (max(0, c[0] * (f + t)), max(0, c[1] * f), max(0, c[2] * (f - t)), 1)
        for i in p.loop_indices: a.data[i].color = q
    me.materials.clear(); me.materials.append(material(**k)); return o


def aplica(o):
    bpy.context.view_layer.objects.active = o
    for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    return o


def malha(v, f, cor, **k):
    me = bpy.data.meshes.new('m'); me.from_pydata(v, [], f); me.validate(); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(o); return pinta(o, cor, **k)


def cx(x, y, z, w, d, h, cor, chanfro=.04, rot=(0, 0, 0), afina=1, **k):
    """caixa chanfrada, centro em x, y e base em z; afina = escala do topo"""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2), rotation=rot); o = bpy.context.object
    for v in o.data.vertices:
        t = afina if v.co.z > 0 else 1; v.co = (v.co.x * w * t, v.co.y * d * t, v.co.z * h)
    if chanfro: b = o.modifiers.new('b', 'BEVEL'); b.width = min(chanfro, w / 3, d / 3, h / 3); b.segments = 1; aplica(o)
    return pinta(o, cor, **k)


def pr(x, y, z, r, h, cor, n=8, r2=None, rot=(0, 0, 0), chanfro=0, **k):
    """prisma ou tronco de cone de n lados, base em z"""
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if r2 is None else r2, depth=h, location=(x, y, z + h / 2), rotation=rot); o = bpy.context.object
    if chanfro: b = o.modifiers.new('b', 'BEVEL'); b.width = chanfro; b.segments = 1; b.limit_method = 'ANGLE'; b.angle_limit = 1; aplica(o)
    return pinta(o, cor, **k)


def ico(x, y, z, r, cor, esc=(1, 1, 1), sub=2, ruido=0, rot=(0, 0, 0), **k):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=(x, y, z), rotation=rot); o = bpy.context.object
    for v in o.data.vertices: q = 1 + random.uniform(-ruido, ruido); v.co = (v.co.x * esc[0] * q, v.co.y * esc[1] * q, v.co.z * esc[2] * q)
    return pinta(o, cor, **k)


def an(x, y, z, r, t, cor, rot=(0, 0, 0), n=14, m=6, **k):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=t, location=(x, y, z), rotation=rot, major_segments=n, minor_segments=m); return pinta(bpy.context.object, cor, **k)


def tubo(pts, r, cor, n=6, fecha=False, **k):
    """cano ou membro facetado por pontos; r pode ser um raio por ponto"""
    P = [Vector(p) for p in pts]; R = r if isinstance(r, (list, tuple)) else [r] * len(P); v = []; f = []; N = len(P); up = None
    for i, p in enumerate(P):
        a = P[(i + 1) % N] if fecha or i < N - 1 else p; b = P[i - 1] if fecha or i else p; d = (a - b).normalized()
        if up is None: up = Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((0, 1, 0))
        u = (up - d * up.dot(d)).normalized(); w = d.cross(u); up = u
        for j in range(n): t = 2 * math.pi * j / n; v.append(p + (u * math.cos(t) + w * math.sin(t)) * R[i])
    for i in range(N if fecha else N - 1):
        for j in range(n): f.append((i * n + j, i * n + (j + 1) % n, ((i + 1) % N) * n + (j + 1) % n, ((i + 1) % N) * n + j))
    if not fecha: f += [tuple(range(n)), tuple(range(N * n - n, N * n))]
    return malha([tuple(q) for q in v], f, cor, **k)


def chapa(pts, esp, cor, loc=(0, 0, 0), rot=(0, 0, 0), **k):
    """forma plana (x, y) com espessura, girada e posta em loc"""
    n = len(pts); M = Matrix.Translation(loc) @ __import__('mathutils').Euler(rot).to_matrix().to_4x4()
    v = [tuple(M @ Vector((x, y, z))) for z in (-esp / 2, esp / 2) for x, y in pts]
    return malha(v, [tuple(range(n)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], cor, **k)


def dentada(r, n=10, alt=.2, folga=.5):
    p = []
    for i in range(n):
        for q, rr in ((0, r * (1 - alt)), (.28, r * (1 - alt)), (.38, r), (.86, r)): a = 2 * math.pi * (i + q) / n; p.append((rr * math.cos(a), rr * math.sin(a)))
    return p


def engrenagem(x, y, z, r, esp, cor, rot=(0, 0, 0), n=10, eixo='grafite', **k):
    chapa(dentada(r, n), esp, cor, (x, y, z), rot, **k); d = __import__('mathutils').Euler(rot).to_matrix() @ Vector((0, 0, 1))
    tubo([Vector((x, y, z)) - d * esp * .8, Vector((x, y, z)) + d * esp * .8], r * .28, eixo, n=6)


def estrela(r, n=5, k=.45):
    return [((r if i % 2 == 0 else r * k) * math.sin(math.pi * i / n), (r if i % 2 == 0 else r * k) * math.cos(math.pi * i / n)) for i in range(2 * n)]


def grupo(fn, x=0, y=0, z=0, esc=1, gira=0, rot=None):
    antes = set(bpy.data.objects); fn(); novos = [o for o in bpy.data.objects if o not in antes]
    e = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(e)
    for o in novos:
        if o.parent is None: o.parent = e
    e.location = (x, y, z); e.scale = (esc,) * 3; e.rotation_euler = rot or (0, 0, math.radians(gira)); bpy.context.view_layer.update(); return e


# ---------- natureza do fundo do mar ----------
def rocha(x, y, z, r, cor='rocha', esc=(1, 1, .7)):
    return ico(x, y, z, r, lambda p: 'rocha2' if p.normal.z > .55 and cor == 'rocha' else cor, esc, 1 if r < .3 else 2, .16, varia=.12)


def algas(x, y, z, h, cor='alga', n=5):
    for i in range(n):
        a = 2 * math.pi * i / n + random.random(); hh = h * random.uniform(.6, 1); s = random.uniform(.05, .11); f = random.random() * 6
        pts = [(x + .1 * math.cos(a) + s * math.sin(t * 5 + f) * (1 + t), y + .1 * math.sin(a) + s * math.cos(t * 4 + f), z + hh * t) for t in [k / 6 for k in range(7)]]
        tubo(pts, [.05, .075, .08, .075, .06, .045, .008], cor if i % 2 else 'alga2', n=4, varia=.16)


def corais(x, y, z, h, cor='coral'):
    def ramo(p, d, c, r, nv):
        q = p + d * c; tubo([p, q], [r, r * .75], cor, n=5, varia=.14)
        if nv == 0: ico(*q, r * 1.05, 'rosa', sub=1); return
        for s in (-1, 1): e = (d + Vector((s * random.uniform(.35, .7), random.uniform(-.4, .4), .25))).normalized(); ramo(q, e, c * .72, r * .75, nv - 1)
    ramo(Vector((x, y, z)), Vector((0, 0, 1)), h * .4, h * .085, 2)


# ---------- palco ----------
def limpa(semente=7):
    _mats.clear(); random.seed(semente); bpy.ops.wm.read_factory_settings(use_empty=True)


def luz(x, y, z, forca, tam, cor='#FFE2C0', alvo=(0, 0, .8)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = forca; l.size = tam; l.color = rgb(cor)[:3]; o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o)
    o.location = (x, y, z); o.rotation_euler = (Vector(alvo) - Vector((x, y, z))).to_track_quat('-Z', 'Y').to_euler(); return o


def ponto(x, y, z, forca, cor='#FFB45A', r=.08):
    l = bpy.data.lights.new('p', 'POINT'); l.energy = forca; l.shadow_soft_size = r; l.color = rgb(cor)[:3]; o = bpy.data.objects.new('p', l); bpy.context.collection.objects.link(o); o.location = (x, y, z); return o


def camera(pos, alvo, larg=None, lente=50):
    """larg = câmera sem perspectiva, com essa largura de quadro"""
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(alvo) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    if larg: c.type = 'ORTHO'; c.ortho_scale = larg; c.sensor_fit = 'HORIZONTAL'
    else: c.lens = lente
    bpy.context.scene.camera = o; return o


def render(arq, w, h, amostras=48, transparente=True, mundo=.5, cor='#A9D3DC'):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = amostras; s.cycles.use_denoising = True; s.cycles.max_bounces = 5
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.film_transparent = transparente
    s.world = s.world or bpy.data.worlds.new('w'); s.world.use_nodes = True; bg = s.world.node_tree.nodes.get('Background') or s.world.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs['Color'].default_value = rgb(cor); bg.inputs['Strength'].default_value = mundo
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.filepath = arq; bpy.ops.render.render(write_still=True)
