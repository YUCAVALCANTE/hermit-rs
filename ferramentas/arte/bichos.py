# Personagens facetados: Hermit (caranguejo-eremita), Torque (besouro-rinoceronte), Echo (polvo) e Rivet (formiga-cortadeira).
from facetas import *
from mathutils import Euler

OLHO = dict(rug=.12, varia=0)
CX, CY, CZ, CR = .5, .5, 1.02, .8   # centro e raio da volta maior da concha


def concha():
    """turbo espiral em gomos de chapa, com aro de aço, porca sextavada e janela acesa"""
    P = []; cent = Vector((CX, CY, CZ))
    for i in range(27):
        t = i / 26; a = -.5 + t * 4.6 * math.pi; r = CR * (1 - t) ** 1.25; e = r * .42
        P.append((cent + Vector((math.cos(a) * e + t * .62, .1 * t + .2 * math.sin(a) * e, math.sin(a) * e + t * .78)), max(.03, r * .8)))
    ico(CX, CY, CZ, CR, lambda p: random.choice(['#B8632F', '#C46C35', '#CF7740', '#BE6834']), (1.0, .92, .96), 2, .035, varia=.12, rot=(.3, .2, .4))
    for k, (dx, dz, r, c) in enumerate(((.42, .52, .52, '#CC733B'), (.68, .86, .33, '#B8632F'), (.85, 1.1, .19, '#CC733B'), (.95, 1.25, .09, 'areia2'))):
        ico(CX + dx, CY + .08 * k, CZ + dz, r, lambda p, c=c: c if random.random() > .35 else '#C46C35', (1, .95, .95), 2 if k < 2 else 1, .03, varia=.12, rot=(.2 * k, .5, .3))
    for dx, dz, r, t in ((.23, .29, .69, .06), (.55, .69, .425, .055), (.765, .98, .262, .045)):
        an(CX + dx, CY + .03, CZ + dz, r, t, 'aco', rot=(0, math.atan2(.62, .78), 0), n=12, m=5)
    # boca da concha: aro grosso por onde sai o corpo
    an(-.04, -.12, .84, .46, .1, 'aco3', rot=(math.radians(72), 0, math.radians(-28)), n=12, m=6); pr(-.02, -.1, .54, .42, .6, 'preto', 10, rot=(math.radians(72), 0, math.radians(-28)))


def na_concha(ax, az, fora=0):
    """ponto e giro na superfície da concha, visto da câmera: ax (graus, positivo à direita) e az (graus, para cima)"""
    a, e = math.radians(ax), math.radians(az); d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))); dg = bpy.context.evaluated_depsgraph_get(); c = Vector((CX, CY, CZ))
    ok, loc, n, *_ = bpy.context.scene.ray_cast(dg, c + d * 5, -d); loc = loc if ok else c + d * CR
    return loc + d * fora, d.to_track_quat('Z', 'Y').to_euler()


def na_vista(x, z, fora=0):
    """ponto da concha que a câmera vê em (x, z)"""
    dg = bpy.context.evaluated_depsgraph_get(); ok, loc, n, *_ = bpy.context.scene.ray_cast(dg, Vector((x, -8, z + 1.2)), Vector((0, 1, -.15)).normalized())
    d = (n + Vector((0, -.5, .1))).normalized(); return loc + d * fora, d.to_track_quat('Z', 'Y').to_euler()


def preso(fn, ax, az, esc=1, fora=0, gira=0, vista=False):
    loc, r = (na_vista if vista else na_concha)(ax, az, fora); r = (r.to_matrix() @ Euler((0, 0, math.radians(gira))).to_matrix()).to_euler(); return grupo(fn, *loc, esc, rot=r)


def janela():
    pr(0, 0, -.06, .25, .12, 'aco', 10, chanfro=.02); pr(0, 0, .0, .175, .075, 'ambar', 10, brilho=2.6, varia=.04); an(0, 0, .07, .2, .035, 'aco2', n=10, m=5)
    for k in range(5): a = k * 2 * math.pi / 5; pr(.215 * math.cos(a), .215 * math.sin(a), .06, .024, .05, 'areia', 6)


def corpo(olho=True):
    """cefalotórax, olhos no pedúnculo, antenas e pernas andadoras"""
    ico(-.3, -.42, .72, .4, lambda p: 'cobre' if p.normal.z > -.2 else 'areia2', (1, .95, .74), 2, .03, rot=(0, 0, .3)); ico(-.42, -.7, .72, .22, 'cobre', (1.15, .7, .75), 2, .02)
    ico(-.12, -.24, .84, .42, 'ferrugem', (1, .9, .95), 2, .03)
    for s, x, z in ((-1, -.6, 1.33), (1, -.24, 1.4)):
        tubo([(-.42 + s * .1, -.68, .84), (x + .02, -.72, 1.12), (x, -.74, z - .1)], [.07, .06, .075], 'cobre', n=6)
        if olho: ico(x, -.76, z, .145, 'areia', (1, 1, 1.05), 2, **dict(OLHO, rug=.3)); ico(x - .035, -.875, z + .01, .07, 'preto', (1, .55, 1.15), 2, **OLHO); ico(x - .012, -.92, z + .045, .021, 'branco', sub=1, brilho=1.5, varia=0)
    for s, k in ((-1, .8), (1, 1)): tubo([(-.44 + s * .17, -.8, .8), (-.44 + s * .5, -.95, .98), (-.44 + s * .92, -.9, 1.02 + .28 * k)], [.024, .017, .006], 'coral', n=5)
    tubo([(-.58, -.84, .72), (-.52, -.9, .665), (-.43, -.915, .65), (-.34, -.9, .67), (-.28, -.85, .73)], .017, 'preto', n=5, varia=0)
    for x0, y0, x1, x2, yy in ((-.5, -.3, -.98, -1.2, -.32), (-.36, -.5, -.72, -.86, -.92), (.02, -.45, .3, .42, -.98), (.12, -.3, .62, .84, -.75)):
        tubo([(x0, y0, .62), (x1, yy, .66), (x2, yy - .05, .05)], [.105, .1, .03], lambda p: random.choice(['cobre', 'ferrugem']), n=6, varia=.1); ico(x1, yy, .66, .115, 'cobre2', sub=1)


def garra(lado):
    """e = quelípode grande, à frente; d = pinça menor, erguida"""
    if lado == 'e':
        tubo([(-.55, -.62, .62), (-1.0, -.86, .5), (-1.2, -1.0, .66)], [.12, .14, .13], 'ferrugem', n=6); ico(-1.32, -1.08, .8, .27, lambda p: random.choice(['cobre', 'cobre', 'ferrugem']), (.85, .8, 1.1), 2, .04)
        tubo([(-1.42, -1.12, .94), (-1.56, -1.16, 1.18), (-1.44, -1.18, 1.36)], [.15, .11, .02], 'cobre', n=6); tubo([(-1.18, -1.12, .98), (-1.16, -1.16, 1.18), (-1.3, -1.18, 1.32)], [.11, .085, .015], 'ferrugem', n=6)
    else:
        tubo([(-.12, -.7, .62), (.12, -1.05, .56), (.2, -1.15, .74)], [.1, .11, .1], 'ferrugem', n=6); ico(.24, -1.18, .86, .19, 'cobre', (.85, .8, 1.1), 2, .04)
        tubo([(.17, -1.2, .96), (.1, -1.24, 1.14), (.2, -1.24, 1.27)], [.1, .075, .012], 'cobre', n=6); tubo([(.33, -1.2, .97), (.41, -1.24, 1.12), (.29, -1.24, 1.24)], [.085, .06, .012], 'ferrugem', n=6)


# ---------- as 12 peças da concha, uma por setor ----------
def lampada(): pr(0, 0, -.05, .09, .14, 'aco3', 6); pr(0, 0, .09, .055, .16, 'aco', 6); ico(0, 0, .34, .12, 'ambar', sub=2, brilho=3.5, varia=.03)
def volante():
    pr(0, 0, -.05, .05, .16, 'aco3', 6); an(0, 0, .1, .17, .032, 'petroleo3', n=10, m=5)
    for a in (0, 60, 120): c, s = math.cos(math.radians(a)) * .17, math.sin(math.radians(a)) * .17; tubo([(-c, -s, .1), (c, s, .1)], .02, 'petroleo3', n=5)
def roda(): engrenagem(0, 0, .05, .21, .08, 'aco2', n=9)
def cadeado(): cx(0, 0, -.02, .26, .22, .1, 'ambar', .025); tubo([(-.08, .1, .04), (-.08, .22, .04), (0, .28, .04), (.08, .22, .04), (.08, .1, .04)], .027, 'aco2', n=5); pr(0, .01, .07, .032, .03, 'preto', 6)
def elos():
    for k, x in enumerate((-.15, 0, .15)): an(x, 0, .05, .095, .028, 'areia' if k != 1 else 'petroleo3', rot=(0, .55 if k % 2 else -.55, 0), n=8, m=5)
def ampulheta():
    for z in (-.18, .18): cx(0, z, .0, .24, .045, .11, 'aco2', .01)
    pr(0, .085, .055, .1, .17, 'petroleo3', 6, .018, rot=(math.radians(90), 0, 0)).location.z = .055; o = pr(0, -.085, .055, .018, .17, 'ambar', 6, .1, rot=(math.radians(90), 0, 0)); o.location.z = .055
def rebites():
    for x, y in ((-.12, .1), (.12, .1), (-.12, -.1), (.12, -.1)): pr(x, y, -.03, .055, .07, 'ambar', 6, .04)
def parabolica(): pr(0, 0, -.05, .035, .22, 'aco3', 6); grupo(lambda: (pr(0, 0, 0, .06, .12, 'areia', 10, .24), pr(0, 0, .122, .2, .004, 'areia2', 10), pr(0, 0, .05, .012, .24, 'aco3', 5), ico(0, 0, .3, .04, 'ambar', sub=1, brilho=2)), 0, 0, .18, rot=(-.7, .3, 0))
def boia():
    for k in range(8): a = k * math.pi / 4; tubo([(.17 * math.cos(a + t), .17 * math.sin(a + t), .05) for t in (0, .27, .53, .79)], .062, 'coral' if k % 2 else 'branco', n=6)
def canos():
    for d, c in ((0, 'petroleo'), (.11, 'petroleo3')): tubo([(-.32, d, -.04), (-.3, d, .06), (.3, d, .06), (.32, d, -.04)], .038, c, n=6)
def caixote():
    cx(0, 0, -.02, .32, .32, .28, 'areia2', .02)
    for s in (-1, 1): cx(s * .13, 0, -.03, .05, .34, .3, 'cobre2', .01); cx(0, s * .13, -.03, .34, .05, .3, 'cobre2', .01)
def estrelinha(): chapa(estrela(.19), .07, 'ambar', (0, 0, .04), metal=.3, rug=.4)


# (peça, posição, tamanho, giro, posição dada pelo que a câmera vê?)
PECAS = dict(boot=(lampada, 1.45, 2.2, .85, 0, 'topo'), control=(volante, -34, 44, 1.05, 0, 0), machinery=(roda, 57, -4, 1, 0, 0), ownership=(cadeado, .78, 1.5, 1, -12, 1), borrowing=(elos, .8, .56, 1.1, 0, 1), lifetimes=(ampulheta, .33, 1.18, 1, -14, 1),
             assembly=(rebites, 1.16, 1.86, .85, 20, 1), protocols=(parabolica, .92, 2.05, 1.05, 0, 'topo'), recovery=(boia, 40, -34, 1.05, 0, 0), parallel=(canos, 1.12, 1.45, .85, -52, 1), cargo=(caixote, -4, 74, .95, 20, 0), engineer=(estrelinha, 1.12, 1.05, 1, 0, 1))


def torque():
    """besouro-rinoceronte de carapaça petróleo, com porca e chave"""
    ico(0, .25, .95, .72, lambda p: 'petroleo' if p.normal.z > .1 else 'petroleo2', (1, 1.1, .92), 2, .03); tubo([(0, -.45, 1.35), (0, .0, 1.56), (0, .5, 1.52), (0, 1.0, 1.0)], .024, 'preto', n=5)
    ico(0, -.42, 1.0, .5, lambda p: random.choice(['petroleo2', 'petroleo']), (1.1, .75, .85), 2, .03); ico(0, -.8, .95, .3, 'grafite', (1.15, .8, .85), 2, .02)
    tubo([(0, -.95, 1.08), (0, -1.2, 1.38), (0, -1.15, 1.75), (0, -.95, 1.98)], [.15, .11, .08, .02], 'aco3', n=6); tubo([(0, -.6, 1.35), (0, -.78, 1.65), (0, -.72, 1.86)], [.12, .08, .015], 'petroleo2', n=6)
    for s in (-1, 1):
        ico(s * .24, -.98, 1.02, .115, 'areia', sub=2, varia=0, rug=.3); ico(s * .235, -1.075, 1.03, .06, 'preto', (1, .55, 1.1), 2, **OLHO); ico(s * .235 + .02, -1.115, 1.06, .018, 'branco', sub=1, brilho=1.5, varia=0)
        tubo([(s * .18, -1.02, .82), (s * .34, -1.2, .72), (s * .42, -1.28, .84)], [.03, .025, .045], 'cobre', n=5)
        for y0, y1 in ((-.5, -.95), (0, -.15), (.45, .6)): tubo([(s * .5, y0, .72), (s * .95, y1, .78), (s * 1.12, y1 - .1, .04)], [.1, .09, .035], 'grafite', n=6)
    preg = lambda x, z, y: pr(x, y, z, .055, .05, 'ambar', 6, rot=(math.radians(90), 0, 0)); [preg(s * .3, 1.12, -.78) for s in (-1, 1)]


def echo():
    """polvo-comum em lilás, com fone de rádio"""
    cor = lambda p: 'lilas2' if p.normal.z > .3 else 'lilas'
    ico(0, .15, 1.5, .62, cor, (1, 1, 1.12), 2, .035); ico(0, -.1, .92, .46, cor, (1.15, 1, .8), 2, .03)
    for s in (-1, 1):
        ico(s * .27, -.47, 1.07, .16, 'lilas2', sub=2); ico(s * .27, -.56, 1.08, .115, 'areia', sub=2, varia=0, rug=.3); cx(s * .27, -.68, 1.06, .13, .05, .045, 'preto', .012, **OLHO); ico(s * .27 + .03, -.71, 1.11, .018, 'branco', sub=1, brilho=1.5, varia=0)
    B = [(-1.25, -.5, .5, 1), (-.95, -.95, .1, -1), (-.38, -1.05, .08, 1), (.38, -1.05, .08, -1), (.95, -.95, .1, 1), (1.15, .25, .1, -1), (-1.1, .35, .1, 1)]
    for x, y, z, g in B:
        a = math.atan2(y, x); P = []
        for k in range(12):
            t = k / 11; f = .28 + 1.0 * t; P.append((x * f + math.sin(t * 4.5) * .14 * g * -math.sin(a), y * f - .05 + math.sin(t * 4.5) * .14 * g * math.cos(a), .75 * (1 - t) ** 1.6 + .09 + max(0, t - .72) * 1.1))
        tubo(P, [.19 - .155 * k / 11 for k in range(12)], cor, n=6, varia=.1)
    P = [(.3 + .9 * t, -.35 - .25 * math.sin(t * 3), .85 + .9 * t ** 1.4) for t in [k / 9 for k in range(10)]]; tubo(P, [.18 - .13 * k / 9 for k in range(10)], cor, n=6, varia=.1)
    grupo(parabolica, 1.18, -.4, 1.72, 1.7)
    an(0, .12, 1.6, .69, .05, 'grafite', rot=(math.radians(90), 0, 0), n=16)
    for s in (-1, 1): pr(s * .67, .1, 1.18, .2, .16, 'cobre', 8, rot=(0, math.radians(90), 0), chanfro=.03).location.z = 1.32


def rivet():
    """formiga-cortadeira de capacete, com a prancheta de inspeção"""
    c = lambda p: random.choice(['terra', '#8A4630', 'terra'])
    ico(0, .95, .85, .5, c, (.9, 1.15, .88), 2, .03); ico(0, .35, .78, .13, c, sub=1); ico(0, -.05, .85, .3, c, (.9, 1.25, .9), 2, .03)
    for y in (-.1, .15): 
        for s in (-1, 1): pr(s * .1, y, 1.05, .05, .16, 'terra', 5, .005)
    ico(0, -.62, 1.12, .43, c, (1.08, .82, .95), 2, .025)
    for s in (-1, 1):
        ico(s * .23, -.88, 1.16, .125, 'areia', sub=2, varia=0, rug=.3); ico(s * .225, -.985, 1.17, .065, 'preto', (1, .55, 1.1), 2, **OLHO); ico(s * .225 + .022, -1.03, 1.2, .019, 'branco', sub=1, brilho=1.5, varia=0)
        tubo([(s * .16, -.9, .86), (s * .24, -1.12, .8), (s * .06, -1.2, .76)], [.075, .06, .015], 'cobre2', n=5)
        tubo([(s * .17, -.78, 1.38), (s * .42, -1.0, 1.8), (s * .52, -1.3, 1.72)], [.032, .028, .04], 'terra', n=5)
        for y0, x1, y1 in ((-.15, .75, -.45), (.05, .85, .15), (.2, .8, .85)):
            if s == 1 and y0 == -.15: continue
            tubo([(s * .2, y0, .82), (s * x1, y1, .95), (s * (x1 + .2), y1 - .1, .04)], [.065, .06, .025], 'terra', n=5)
    ico(0, -.55, 1.37, .46, 'ambar', (1.08, .92, .62), 2, 0, varia=.05); pr(0, -.62, 1.33, .55, .05, 'ambar', 12); cx(0, -.56, 1.57, .1, .8, .1, 'areia', .03); pr(0, -1.03, 1.44, .085, .08, 'branco', 8, rot=(math.radians(90), 0, 0), brilho=2)
    tubo([(.2, -.35, .85), (.3, -1.0, .5), (.66, -1.16, .86)], [.07, .062, .05], 'cobre2', n=5); tubo([(.64, -1.15, .84), (.76, -1.19, .96)], [.05, .02], 'cobre2', n=5); tubo([(.64, -1.15, .84), (.8, -1.19, .82)], [.045, .018], 'cobre2', n=5)
    def pran():
        cx(0, 0, 0, .56, .05, .74, 'areia2', .02); cx(0, -.035, .05, .46, .02, .56, 'branco', 0); cx(0, -.05, .66, .2, .05, .09, 'aco2', .015)
        for k in range(3): z = .47 - .16 * k; tubo([(-.17, -.055, z), (-.13, -.055, z - .045), (-.06, -.055, z + .05)], .016, 'alga', n=4); cx(.08, -.05, z - .01, .2, .015, .03, 'aco', 0)
    grupo(pran, .82, -1.0, .72, 1, rot=(-.2, 0, .15))
