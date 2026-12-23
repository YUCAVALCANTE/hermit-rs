# As 12 máquinas da estação, uma por setor: cada uma encena o assunto do setor. Pisam numa laje de aço em cima da rocha.
from facetas import *
from bichos import parabolica, cadeado

R90 = math.radians(90)


def laje(cor='aco3', viva='coral'):
    rocha(0, 0, -.5, 2.55, esc=(1, 1, .28)); [rocha(2.5 * math.cos(a), 2.5 * math.sin(a), -.45, random.uniform(.3, .6)) for a in (.2, 1.1, 2.2, 3.0, 3.9, 5.2)]
    pr(0, 0, -.12, 2.35, .22, cor, 8, rot=(0, 0, math.pi / 8), chanfro=.05); pr(0, 0, .08, 2.1, .06, 'grafite', 8, rot=(0, 0, math.pi / 8))
    for k in range(8): a = k * math.pi / 4 + math.pi / 8; pr(2.12 * math.cos(a), 2.12 * math.sin(a), .08, .07, .08, 'aco2', 6)
    algas(-2.35, .9, -.35, 1.2); algas(1.0, 2.35, -.35, 1.5); corais(2.35, .55, -.4, 1.0, viva); corais(-.9, -2.42, -.5, .6, viva)


def tela(x, y, z, w, h, cor='verde', brilho=1.8):
    """tela acesa numa face voltada para -y"""
    cx(x, y - .03, z, w, .08, h, 'preto', .02); cx(x, y - .075, z + h * .12, w * .82, .02, h * .76, cor, 0, brilho=brilho, varia=.03)


def lamp(x, y, z, cor='ambar', r=.07): pr(x, y, z, r * 1.2, .05, 'aco2', 6); ico(x, y, z + .1, r, cor, sub=1, brilho=3, varia=.02)
def caixinha(x, y, z, t=.42, cor='cobre'): cx(x, y, z, t, t, t, cor, .04); cx(x, y, z + t * .42, t * 1.04, t * 1.04, t * .16, 'areia2', .015)


def boot():
    cx(-.25, .35, .12, 1.5, 1.1, 1.9, 'aco', .1, afina=.88); cx(-.25, .35, 2.0, 1.45, 1.05, .16, 'cobre', .05); tela(-.25, -.16, .95, 1.0, .75)
    for k in range(3): cx(-.52 + k * .2, -.24, 1.35 - .16 * k, .26 + .1 * k, .02, .05, 'grafite', 0)
    for k in range(4): lamp(-.65 + .27 * k, .35, 2.14, ('ambar', 'coral', 'verde', 'ambar')[k], .06)
    cx(1.2, -.55, .12, .7, .6, .5, 'aco3', .06); tubo([(1.2, -.55, .6), (1.42, -.75, 1.35)], .06, 'aco2'); ico(1.44, -.77, 1.42, .16, 'coral', sub=1)  # alavanca de ligar
    tubo([(-1.0, .3, .4), (-1.5, .3, .4), (-1.55, -.6, .3), (-.9, -1.1, .22), (.5, -1.15, .22), (1.1, -.8, .3)], .07, 'petroleo'); pr(-1.45, .95, .1, .38, 1.0, 'ferrugem', 8, chanfro=.05); an(-1.45, .95, .75, .39, .05, 'areia2', n=8)
    ponto(-.25, -.9, 1.4, 14, '#9FE0B4')


def control():
    # desvio de trilho: a peça segue por um braço ou pelo outro (if/else) e uma volta fechada repete (for)
    for s in (-1, 1): tubo([(-1.75, s * .17 - .9, .3), (-.5, s * .17 - .9, .3)], .045, 'aco2')
    for d, y1 in (((-.5, -.9), .15), ((-.5, -.9), -1.45)):
        for s in (-1, 1): tubo([(d[0], d[1] + s * .17, .3), (.3, (d[1] + y1) / 2 + s * .17, .3), (.95, y1 + s * .17, .3), (1.75, y1 + s * .17, .3)], .045, 'aco2')
    for x in (-1.6, -1.2, -.8, 1.15, 1.55):
        for y in ((-.9,) if x < 0 else (.15, -1.45)): cx(x, y, .14, .12, .62, .12, 'cobre2', .02)
    caixinha(-1.25, -.9, .36, .44, 'cobre'); caixinha(1.35, .15, .36, .4, 'petroleo'); caixinha(1.35, -1.45, .36, .4, 'ferrugem')
    pr(-.45, -.25, .1, .16, 1.9, 'aco', 6); cx(-.45, -.28, 1.6, .46, .32, .95, 'grafite', .06); [pr(-.45, -.45, z, .13, .06, c, 8, rot=(R90, 0, 0), brilho=b) for z, c, b in ((2.2, 'verde', 3), (1.78, 'coral', .4))]
    chapa([(0, -.09), (.6, -.09), (.6, -.17), (.85, 0), (.6, .17), (.6, .09), (0, .09)], .06, 'ambar', (-.3, -.42, 1.35), (R90, 0, 0)); an(-.35, 1.15, .32, .78, .09, 'petroleo', n=14); [caixinha(-.35 + .78 * math.cos(a), 1.15 + .78 * math.sin(a), .4, .26, c) for a, c in ((.5, 'cobre'), (2.6, 'areia'), (4.6, 'ferrugem'))]
    pr(-.35, 1.15, .1, .3, .9, 'aco', 8, .2, chanfro=.03); lamp(-.35, 1.15, 1.0, 'ambar', .1)


def machinery():
    # função: entra pelo funil, passa pelas engrenagens, sai pela rampa
    cx(-.1, .35, .12, 2.0, 1.2, 1.35, 'aco', .1); cx(-.1, .35, 1.42, 2.1, 1.3, .14, 'cobre', .05); pr(-.55, .35, 1.5, .22, .3, 'aco3', 8); pr(-.55, .35, 1.75, .3, .6, 'ferrugem', 8, .68); an(-.55, .35, 2.36, .68, .05, 'areia2', n=8)
    for a, z, c in ((-.7, 2.5, 'cobre'), (-.38, 2.72, 'petroleo3')): cx(a, .35, z - .15, .3, .3, .3, c, .04, rot=(.4, .5, .3))
    engrenagem(-.35, -.34, .85, .52, .16, 'cobre', (R90, 0, 0), 11); engrenagem(.42, -.34, 1.02, .33, .16, 'petroleo3', (R90, .2, 0), 8); engrenagem(.5, -.34, .5, .24, .16, 'areia2', (R90, .1, 0), 7)
    chapa([(0, 0), (.9, -.5), (.9, -.62), (0, -.2)], .7, 'aco2', (.88, .3, .95), (R90, 0, 0)); cx(1.55, .3, .1, .7, .8, .22, 'aco3', .04); caixinha(1.55, .3, .32, .44, 'ambar'); lamp(.65, .35, 1.54, 'verde', .09)


def ownership():
    # uma peça, um dono: só um braço segura o cristal; o outro pedestal ficou vazio e apagado
    for x, c in ((-1.05, 'aco'), (1.05, 'aco3')): pr(x, -.35, .1, .55, .55, c, 8, .45, chanfro=.05); pr(x, -.35, .64, .4, .06, 'preto', 8)
    ico(-1.05, -.35, 1.25, .36, lambda p: random.choice(['ambar', 'cobre', 'ambar']), (.8, .8, 1.35), 1, brilho=1.3); an(-1.05, -.35, .72, .42, .04, 'ambar', n=8, brilho=2)
    pr(0, .95, .1, .5, .5, 'grafite', 8, chanfro=.05); tubo([(0, .95, .5), (0, .95, 2.1), (-.5, .45, 2.75), (-1.05, -.35, 2.5)], [.2, .16, .13, .14], 'cobre'); [ico(*p, .22, 'aco2', sub=1) for p in ((0, .95, 2.1), (-.5, .45, 2.75))]
    pr(-1.05, -.35, 2.2, .2, .28, 'aco3', 8)
    for k in range(3): a = k * 2.09 + .5; c, s = math.cos(a), math.sin(a); tubo([(-1.05 + .15 * c, -.35 + .15 * s, 2.25), (-1.05 + .5 * c, -.35 + .5 * s, 1.95), (-1.05 + .33 * c, -.35 + .33 * s, 1.35)], [.07, .065, .03], 'aco2')
    grupo(cadeado, -1.05, -.92, .42, 1.5, rot=(R90, 0, 0)); chapa([(-.3, .1), (.3, .1), (.38, 0), (.3, -.1), (-.3, -.1)], .04, 'areia', (-.35, -1.35, .3), (1.1, 0, .2)); ponto(-1.05, -.9, 1.3, 12)


def borrowing():
    # empréstimo: a cápsula vai pelo tubo de vidro e volta; a ficha de empréstimo fica com o dono
    for x, c in ((-1.15, 'ferrugem'), (1.15, 'petroleo')):
        pr(x, .2, .1, .62, 1.0, c, 8, .54, chanfro=.05); pr(x, .2, 1.08, .6, .12, 'aco2', 8, chanfro=.03); tela(x, -.33, .42, .56, .42, 'verde' if x < 0 else 'ambar')
    A = [(-1.15 + 2.3 * t, .2, 1.15 + 1.25 * math.sin(math.pi * t)) for t in [k / 14 for k in range(15)]]; tubo(A, .055, 'areia2').location.y = .27; tubo(A, .055, 'areia2').location.y = -.27; [an(p[0], .2, p[2], .27, .04, 'aco2', rot=(0, math.atan2(A[min(14, i + 1)][0] - A[max(0, i - 1)][0], A[min(14, i + 1)][2] - A[max(0, i - 1)][2]), 0), n=10, m=5) for i, p in enumerate(A) if i % 2]
    pr(.1, .2, 2.2, .19, .5, 'ambar', 8, rot=(0, R90, 0), brilho=.8).location.z = 2.38; [ico(.1 + s * .28, .2, 2.38 , .18, 'cobre', (.7, 1, 1), 1) for s in (-1, 1)]
    for s, y in ((1, -1.15), (-1, -1.55)): chapa([(-.35, -.05), (.2, -.05), (.2, -.14), (.42, 0), (.2, .14), (.2, .05), (-.35, .05)], .05, 'areia', (0, y, .2), (0, 0, 0 if s > 0 else math.pi))


def lifetimes():
    # ampulheta gigante: quando a areia acaba, a referência deixa de valer
    for z in (.12, 2.55): pr(0, 0, z, 1.0, .22, 'cobre', 8, chanfro=.05)
    for k in range(4): a = k * math.pi / 2 + .5; tubo([(.85 * math.cos(a), .85 * math.sin(a), .3), (.85 * math.cos(a), .85 * math.sin(a), 2.6)], .06, 'aco2')
    pr(0, 0, .34, .68, 1.08, 'petroleo3', 10, .13, vidro=.92, varia=.03); pr(0, 0, 1.46, .13, 1.08, 'petroleo3', 10, .68, vidro=.92, varia=.03); pr(0, 0, .36, .56, .42, 'ambar', 10, .12, brilho=.9); pr(0, 0, 1.55, .1, .42, 'ambar', 10, .33, brilho=.9); pr(0, 0, .7, .025, .9, 'ambar', 5, brilho=1.5)
    engrenagem(0, 0, 2.9, .5, .16, 'petroleo3', n=9); ponto(0, -.9, .9, 8); caixinha(-1.45, -.8, .12, .42, 'petroleo'); tubo([(-1.4, -.75, .5), (-1.0, -.55, .75), (-.72, -.35, .7)], .035, 'ambar'); caixinha(1.45, -.75, .12, .38, 'aco3'); tubo([(1.4, -.7, .45), (1.15, -.6, .55), (1.1, -.62, .3)], .035, 'aco2')


def assembly():
    # montagem: um braço encaixa peças de formas diferentes num molde (structs e enums)
    cx(0, -.5, .12, 3.0, 1.0, .6, 'aco', .08); cx(0, -.5, .7, 3.1, 1.1, .08, 'grafite', .02)
    cx(-.95, -.5, .78, .5, .5, .4, 'cobre', .04); pr(-.95, -.5, 1.18, .24, .3, 'petroleo3', 6); ico(-.95, -.5, 1.62, .2, 'ambar', sub=1); cx(.15, -.5, .78, .5, .5, .4, 'cobre', .04); pr(.15, -.5, 1.18, .24, .3, 'petroleo3', 6)
    pr(.75, .75, .1, .5, .4, 'aco3', 8, chanfro=.05); tubo([(.75, .75, .5), (.85, .75, 1.75), (.45, .1, 2.65), (.15, -.5, 2.35)], [.2, .16, .13, .11], 'ferrugem'); [ico(*p, .23, 'aco2', sub=1) for p in ((.85, .75, 1.75), (.45, .1, 2.65))]; pr(.15, -.5, 2.05, .16, .22, 'aco3', 6); [tubo([(.15 + s * .1, -.5, 2.1), (.15 + s * .24, -.5, 1.95), (.15 + s * .19, -.5, 1.75)], .035, 'aco2') for s in (-1, 1)]; ico(.15, -.5, 1.82, .2, 'ambar', sub=1)
    cx(-1.1, .8, .12, .95, .8, .5, 'petroleo2', .06); [f(-1.1 + dx, .8 + dy, .6) for f, dx, dy in ((lambda x, y, z: ico(x, y, z, .2, 'ambar', sub=1), -.25, -.1), (lambda x, y, z: pr(x, y, z - .15, .19, .3, 'petroleo3', 6), .2, .1), (lambda x, y, z: cx(x, y, z - .1, .28, .28, .28, 'cobre', .03, rot=(.3, .2, .5)), .05, -.2))]
    cx(1.15, -.5, .78, .42, .42, .3, 'aco2', .04); lamp(1.15, -.5, 1.06, 'verde')


def protocols():
    # protocolo: torre de rádio; três módulos diferentes falam pela mesma tomada
    pr(0, .3, .1, .62, .5, 'aco', 8, .5, chanfro=.05)
    for k in range(4):
        a = k * R90 + .78; c, s = math.cos(a), math.sin(a); tubo([(.36 * c, .3 + .36 * s, .55), (.1 * c, .3 + .1 * s, 2.1)], .05, 'cobre')
    for z, r in ((1.05, .3), (1.45, .2), (1.8, .14)): an(0, .3, z, r, .035, 'areia2', rot=(0, 0, .78), n=4, m=5)
    grupo(parabolica, 0, .3, 2.0, 2.7, gira=-20)
    for (x, y), c, n in (((-1.35, -.35), 'ferrugem', 4), ((0, -1.35), 'petroleo', 6), ((1.35, -.35), 'lilas', 8)):
        pr(x, y, .1, .44, .62, c, n, .38, rot=(0, 0, .78 if n == 4 else 0), chanfro=.04); pr(x, y, .7, .2, .1, 'aco2', 8); lamp(x, y, .76, 'ambar', .08)
        v = Vector((0, .3, 0)) - Vector((x, y, 0)); u = v.normalized(); p = Vector((x, y, .35)); tubo([p + u * .35, p + u * .62 + Vector((0, 0, -.1)), p + v - u * .5], .055, 'areia'); q = p + v * .5; cx(q.x, q.y, .2, .2, .2, .22, 'preto', .03)


def recovery():
    # recuperação: o batiscafo de resgate fica pronto, com boia e sirene; quando algo falha, ele sai
    ico(-.1, .1, 1.45, .92, lambda p: random.choice(['areia', 'areia', 'areia2']), (1.1, 1, .95), 2, .015); an(-.1, .1, 1.45, .96, .07, 'coral', rot=(0, 0, 0), n=14)
    pr(-.3, -.78, 1.3, .42, .16, 'aco', 10, rot=(R90, 0, 0), chanfro=.03).location.z = 1.5; pr(-.3, -.88, 1.3, .3, .06, 'petroleo3', 10, rot=(R90, 0, 0), brilho=1.4).location.z = 1.5; pr(-.1, .1, 2.25, .35, .22, 'aco', 8, chanfro=.03); pr(-.1, .1, 2.46, .13, .1, 'aco3', 6); ico(-.1, .1, 2.68, .16, 'coral', sub=1, brilho=3)
    for s in (-1, 1): tubo([(-1.0, .1 + s * .55, .18), (.9, .1 + s * .55, .18)], .08, 'aco2'); [tubo([(x, .1 + s * .55, .2), (x * .75, .1 + s * .42, .75)], .06, 'aco3') for x in (-.7, .55)]
    grupo(lambda: [tubo([(.42 * math.cos(k * math.pi / 4 + t), .42 * math.sin(k * math.pi / 4 + t), 0) for t in (0, .27, .53, .79)], .13, 'coral' if k % 2 else 'branco') for k in range(8)], 1.45, -.85, .58, rot=(1.25, 0, .5)); engrenagem(1.0, .1, 1.4, .36, .1, 'cobre', (0, R90, 0), 6)
    cx(-1.45, -1.0, .1, .7, .5, .45, 'coral', .05); cx(-1.45, -1.26, .22, .28, .03, .09, 'branco', 0); cx(-1.45, -1.26, .125, .09, .03, .28, 'branco', 0)


def parallel():
    # três prensas trabalhando ao mesmo tempo, em fases diferentes, ligadas ao mesmo tanque
    for x, a, c in ((-1.15, .15, 'ferrugem'), (0, .62, 'petroleo'), (1.15, .38, 'areia2')):
        cx(x, -.45, .12, .8, .8, .42, 'aco', .06); [tubo([(x + s * .32, -.3, .5), (x + s * .32, -.3, 2.1)], .06, 'aco2') for s in (-1, 1)]; cx(x, -.38, 2.05, .85, .6, .28, c, .06); pr(x, -.4, 1.2 + a, .1, .95 - a, 'aco2', 8); cx(x, -.42, 1.0 + a, .5, .5, .24, 'grafite', .04); caixinha(x, -.45, .54, .36, 'ambar'); lamp(x, -.38, 2.32, 'verde', .08)
        tubo([(x, -.1, 2.2), (x, .5, 2.2), (x * .5, .95, 1.7)], .06, c)
    pr(0, 1.15, .1, .85, 1.5, 'aco3', 10, chanfro=.08); an(0, 1.15, .75, .86, .06, 'cobre', n=10); pr(0, 1.15, 1.6, .5, .2, 'aco2', 10, .3)


def cargo():
    # caixotes empilhados por um pórtico: módulos e pacotes
    def cont(x, y, z, c, g=0):
        cx(x, y, z, 1.25, .62, .6, c, .03); [cx(x - .5 + .2 * k, y - .315, z + .08, .09, .03, .44, 'grafite', 0) for k in range(6)]; [cx(x + s * .6, y, z, .07, .65, .62, 'aco2', .01) for s in (-1, 1)]
    cont(-.95, .1, .12, 'ferrugem'); cont(.45, .1, .12, 'petroleo'); cont(-.25, .1, .73, 'areia2'); cont(-.95, -.75, .12, 'petroleo2')
    for x in (-1.8, 1.75): tubo([(x, 1.0, .1), (x, .42, 2.42)], .1, 'cobre'); tubo([(x, -.75, .1), (x, .26, 2.42)], .09, 'cobre'); cx(x, .34, 2.2, .3, .5, .14, 'aco2', .03)
    cx(0, .35, 2.38, 3.9, .3, .26, 'cobre', .05); cx(.55, .3, 2.2, .5, .5, .22, 'aco3', .04); [tubo([(.55 + s * .18, .2, 2.22), (.55 + s * .45, .0, 2.0)], .02, 'preto', n=4) for s in (-1, 1)]; cont(.55, 0, 1.4, 'coral'); lamp(-1.8, .35, 2.64); lamp(1.75, .35, 2.64); caixinha(1.2, -1.05, .12, .5, 'areia2')


def engineer():
    # a cúpula de comando: a estação inteira em miniatura dentro do vidro
    pr(0, 0, .1, 1.45, .5, 'aco', 10, 1.3, chanfro=.06); pr(0, 0, .6, 1.3, .1, 'cobre', 10); [lamp(1.2 * math.cos(a), 1.2 * math.sin(a), .68, 'ambar', .06) for a in [k * math.pi / 5 + .3 for k in range(10)]]
    for (x, y), h, c in (((0, 0), .95, 'cobre'), ((-.45, -.2), .5, 'petroleo'), ((.45, -.15), .62, 'areia2'), ((.1, -.5), .32, 'ferrugem'), ((-.2, .45), .6, 'aco2')): pr(x, y, .7, .17, h, c, 6, .12); lamp(x, y, .7 + h, 'verde' if h > .9 else 'ambar', .05)
    m = ico(0, 0, .72, 1.12, 'petroleo3', (1, 1, 1.15), 2, vidro=.96, varia=.02)
    bpy.context.view_layer.objects.active = m; bm = bmesh.new(); bm.from_mesh(m.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 0, -1), clear_outer=True); bm.to_mesh(m.data)
    for e in m.data.edges: a, b = (m.data.vertices[i].co + Vector((0, 0, .72)) for i in e.vertices); tubo([a, b], .018, 'areia', n=4)
    bm.free(); bpy.data.objects.remove(m); engrenagem(0, 0, 2.08, .36, .14, 'cobre', n=9); lamp(0, 0, 2.15, 'verde', .13); tela(0, -1.36, .2, .7, .34, 'verde')


SETORES = dict(boot=boot, control=control, machinery=machinery, ownership=ownership, borrowing=borrowing, lifetimes=lifetimes, assembly=assembly, protocols=protocols, recovery=recovery, parallel=parallel, cargo=cargo, engineer=engineer)
VIVA = dict(boot='coral', control='areia2', machinery='rosa', ownership='coral', borrowing='lilas', lifetimes='areia2', assembly='rosa', protocols='lilas', recovery='areia2', parallel='coral', cargo='lilas', engineer='rosa')


# ---------- cenários ----------
def leito(cor, topo, w=16, d=16, passo=.9, alt=.35, y0=0):
    """areia e pedra do fundo do mar, em triângulos"""
    nx, ny = int(w / passo), int(d / passo); v = [(-w / 2 + passo * (i + random.uniform(-.25, .25)), y0 - d / 2 + passo * (j + random.uniform(-.25, .25)), random.uniform(-alt, alt * .4) - .5) for j in range(ny + 1) for i in range(nx + 1)]; f = []
    for j in range(ny):
        for i in range(nx): a = j * (nx + 1) + i; b = a + 1; c = a + nx + 1; e = c + 1; f += [(a, b, e), (a, e, c)] if (i + j) % 2 else [(a, b, c), (b, e, c)]
    return malha(v, f, lambda p: topo if p.normal.z > .93 else cor, varia=.1)


def anemona(x, y, z, r, cor):
    pr(x, y, z, r * .8, r, cor, 8, r); [tubo([(x + r * .7 * math.cos(a), y + r * .7 * math.sin(a), z + r), (x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), z + r * 1.9)], [r * .14, r * .1], 'rosa', n=4) for a in [k * .7 for k in range(9)]]


def esponja(x, y, z, h, cor):
    for dx, dy, k in ((0, 0, 1), (.28, .1, .7), (-.2, .22, .8), (.1, -.25, .5)): pr(x + dx * h, y + dy * h, z, .13 * h, h * k, cor, 7, .19 * h); pr(x + dx * h, y + dy * h, z + h * k - .01, .13 * h, .03, 'preto', 7)


def fumarola(x, y, z, h):
    pr(x, y, z, .55 * h, h, 'cobre2', 7, .2 * h); pr(x, y, z + h, .16 * h, .05, 'ambar', 7, brilho=2); [ico(x + random.uniform(-.12, .12), y, z + h + .3 + .32 * k, .1 + .05 * k, 'rocha2', sub=1) for k in range(3)]


def fundo(ato):
    cor, topo = {1: ('#3F7F8C', '#63A3A5'), 2: ('#3C7566', '#639C7F'), 3: ('#7E6058', '#A98570'), 4: ('#3D5880', '#5F7EA3')}[ato]; leito(cor, topo, 26, 30, y0=5)
    sp = []
    for _ in range(46):
        x, y = random.uniform(-6.5, 6.5), random.uniform(-4.5, 7)
        if (x / 3.3) ** 2 + (y / 3.0) ** 2 < 1 or any((x - a) ** 2 + (y - b) ** 2 < .8 for a, b in sp): continue
        sp.append((x, y)); q = random.random()
        if q < .38: rocha(x, y, -.45, random.uniform(.4, .95))
        elif ato == 1: algas(x, y, -.5, random.uniform(1.2, 2.2)) if q < .75 else corais(x, y, -.5, 1.3, 'areia2')
        elif ato == 2: algas(x, y, -.5, random.uniform(2, 3.2), n=7) if q < .85 else esponja(x, y, -.5, 1, 'lilas')
        elif ato == 3: corais(x, y, -.5, random.uniform(1.2, 2), random.choice(['coral', 'rosa', 'cobre'])) if q < .75 else anemona(x, y, -.45, .38, 'coral')
        else: fumarola(x, y, -.5, random.uniform(1, 1.6)) if q < .65 else esponja(x, y, -.5, 1.1, 'petroleo3')


def cupula(x, y, z, r, cor, aro='cobre', luzes=6):
    """módulo habitado sobre pernas, com janelas acesas"""
    for a in (.6, 2.2, 3.9, 5.5): tubo([(x + r * .8 * math.cos(a), y + r * .8 * math.sin(a), z - 2.1), (x + r * .55 * math.cos(a), y + r * .55 * math.sin(a), z)], r * .07, 'aco3')
    pr(x, y, z - .05, r * .8, .25 * r, 'aco3', 12, r); pr(x, y, z + .2 * r, r, .5 * r, cor, 12, chanfro=.04 * r); pr(x, y, z + .7 * r, r * 1.03, .09 * r, aro, 12)
    pr(x, y, z + .79 * r, r, .38 * r, cor, 12, r * .62); pr(x, y, z + 1.17 * r, r * .62, .2 * r, cor, 12, .15 * r); pr(x, y, z + 1.3 * r, .05 * r, .6 * r, 'aco2', 5); ico(x, y, z + 1.95 * r, .09 * r, 'coral', sub=1, brilho=3)
    for k in range(luzes):
        a = -R90 + (k - (luzes - 1) / 2) * .52; c, s = math.cos(a), math.sin(a); o = pr(0, 0, 0, .145 * r, .08 * r, 'aco2', 8, rot=(R90, 0, a + R90)); o.location = (x + c * r * .98, y + s * r * .98, z + .45 * r); o = pr(0, 0, 0, .1 * r, .1 * r, 'ambar', 8, rot=(R90, 0, a + R90), brilho=3.2, varia=.05); o.location = (x + c * r * .995, y + s * r * .995, z + .45 * r)


def corredor(a, b, z, r=.3):
    a, b = Vector((*a, z)), Vector((*b, z)); tubo([a, b], r, 'aco', n=8); d = (b - a).normalized(); L = (b - a).length
    for k in range(1, int(L / .55)): p = a + d * .55 * k; an(*p, r * 1.05, .05, 'aco3', rot=d.to_track_quat('Z', 'Y').to_euler(), n=8, m=4)


def capa():
    """a estação Nacre acesa no fundo do mar; o Hermit entra por cima, em HTML"""
    NEVOA.update(ini=1, fim=17); leito('#2F6470', '#4F8A8C', 34, 26, 1.1, .4, 8)
    for x, y, r in ((-9, 13, 3.6), (-4, 16, 2.6), (6, 17, 3.4), (12, 14, 4.2), (1, 19, 3)): rocha(x, y, -.5, r, esc=(1, 1, 1.5))
    cupula(.6, 5.5, 1.2, 1.9, 'aco', luzes=7); cupula(4.6, 4.2, 1.1, 1.35, 'petroleo'); cupula(-3.4, 7.4, 1.1, 1.3, 'ferrugem'); cupula(7.9, 7.4, 1.2, 1.5, 'aco2'); cupula(3.2, 10.5, 2.4, 1.5, 'petroleo2')
    corredor((2.2, 5.1), (3.5, 4.6), 1.6); corredor((-2.3, 7.0), (-1.0, 6.2), 1.6, .27); corredor((5.8, 5.2), (6.8, 6.4), 1.7, .27); corredor((1.4, 7), (2.6, 9.2), 2.4, .27)
    grupo(lambda: (setattr_nev(6.5), [f() for f in (torre,)]), -5.9, 9.5, -.5)
    NEVOA['dy'] = 0
    for _ in range(60):
        x, y = random.uniform(-12, 13), random.uniform(-1.5, 12)
        if abs(x - 3.6) < 2.6 and y < 2.6: continue
        q = random.random(); (rocha(x, y, -.45, random.uniform(.3, .9)) if q < .4 else algas(x, y, -.5, random.uniform(.9, 2.1)) if q < .72 else corais(x, y, -.5, random.uniform(.8, 1.5), random.choice(['coral', 'rosa', 'areia2'])) if q < .9 else esponja(x, y, -.5, .9, 'lilas'))
    rocha(3.7, .6, -.75, 2.1, esc=(1.25, .8, .42)); [ponto(x, y, 1.9, 60) for x, y in ((.6, 3.1), (4.6, 2.5), (-3.2, 5.7), (7.6, 5.4))]


def setattr_nev(dy): NEVOA['dy'] = dy


def torre():
    for k in range(4):
        a = k * R90 + .78; c, s = math.cos(a), math.sin(a); tubo([(.8 * c, .8 * s, 0), (.2 * c, .2 * s, 5)], .08, 'cobre')
    for z, r in ((1, .68), (2.2, .54), (3.4, .4)): an(0, 0, z, r, .05, 'areia2', rot=(0, 0, .78), n=4, m=5)
    grupo(parabolica, 0, 0, 4.9, 4, gira=30)
