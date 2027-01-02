"""Inimigos do Limbo e objetos de cena. Cada peça é um grupo na origem da sua junta; o jogo monta e anima.
Uso: blender --background --factory-startup --python mundo.py -- glb | inimigos | cenario"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
R = math.radians

def g(nome): return junta(nome, (0, 0, 0))
def tr(o, rot=(0, 0, 0), pos=None, esc=None):
    o.rotation_euler = [R(a) for a in rot]
    if pos: o.location = Vector(pos) * U
    if esc: o.scale = esc
    return o
def bola(nome, r, m, pai, pos=(0, 0, 0), esc=(1, 1, 1), n=1):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=n, radius=r)
    for v in bm.verts: v.co = Vector((v.co.x * esc[0], v.co.y * esc[1], v.co.z * esc[2]))
    return obj(nome, bm, m, pai, 0, pos)

def condenado():
    p = mat('pele', '#b8c8e8', .8); p1 = mat('pele_luz', '#f0f8ff', .8); p2 = mat('pele_sombra', '#7080b8', .8); tr_ = mat('trapo', '#6a3050', .9); tr2 = mat('trapo2', '#8c4468', .9); boca = mat('boca', '#3a0820', .9); olho = mat('olho_v', '#ff3050', .5, 0, 2); garra = mat('garra', '#fff4d0', .6)
    t = g('damned_tronco'); torno('ventre', [(3.6, -1), (2.7, 3), (3.9, 7), (5, 11), (3.4, 14), (1.6, 16)], p, t, 8, .78, 1.1)
    for i in range(3): torno('costela', [(4.1 + i * .5, 6 + i * 2.4), (4.35 + i * .5, 6.8 + i * 2.4)], p2, t, 8, .8, 1.1)
    for i in range(4): bola('vertebra', 1.1, p1, t, (-3.2 - (i == 2) * .5, 0, 4 + i * 3.2), n=0)
    for s in (1, -1): bola('ombro', 2.2, p1, t, (0, 5.2 * s, 12.6), n=1)
    random.seed(2)
    for i in range(7):
        a = i / 7 * 2 * math.pi; c = 7 + random.random() * 4; o = placa('trapo', [(-2.4, 0), (2.4, 0), (2.6, -c * .6), (.4, -c), (-2.2, -c * .7)], .6, tr_ if i % 2 else tr2, t); o.rotation_euler = (R(-12), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 3.3, math.sin(a) * 4.2, .6)) * U
    c = g('damned_cabeca'); torno('cranio', [(2.2, -1), (3.6, 1), (4.8, 4.4), (4.6, 7), (2.8, 9.4)], p, c, 9, 1.05, .95); caixa('testa', (2.4, 6.4, 1.3), p1, c, (4, 0, 6.6), .4); caixa('boca', (1.6, 3.6, 2.2), boca, c, (4.1, 0, 1.5), 0); caixa('queixo', (3, 4, 1.2), p1, c, (3, 0, -.4), .4)
    for s in (1, -1): caixa('olho', (.9, 1.7, 1.4), olho, c, (4.9, 1.7 * s, 4.9), 0)
    b = g('damned_braco'); torno('b', [(1.2, -8), (1.7, -4), (1.9, 0)], p, b, 6)
    a = g('damned_antebraco'); torno('a', [(1.1, -8), (1.8, -3), (1.2, 0)], p, a, 6); bola('mao', 1.9, p1, a, (0, 0, -8.6), n=0)
    for s in (-1, 0, 1): tubo('garra', [(.4, s * 1.1, -9), (1.4, s * 1.7, -11.4), (2.6, s * 1.9, -13.4)], [.62, .5, .08], garra, a, 4)
    x = g('damned_coxa'); torno('x', [(1.5, -7), (2, -3), (2.3, 0)], p, x, 6)
    k = g('damned_canela'); torno('k', [(1.1, -6), (1.7, -2), (1.5, 0)], p2, k, 6); caixa('pe', (5.4, 2.8, 1.5), p, k, (1.5, 0, -6.3), .3)

def diabrete():
    v = mat('diabo', '#e04058', .7); v1 = mat('diabo_luz', '#ff9080', .7); v2 = mat('diabo_sombra', '#a02848', .8); asa = mat('asa', '#8a1c50', .9); osso = mat('asa_osso', '#ff80a0', .7); ch = mat('chifre_d', '#ffe0a0', .6); ol = mat('olho_a', '#ffff60', .5, 0, 1.5); br = mat('breu2', '#400818', .9); fogo = mat('ponta', '#ffb040', .6, 0, .7)
    c = g('imp_corpo'); torno('barriga', [(2, -7), (5, -5), (6, 0), (4.8, 5), (2.4, 7)], v, c, 9, .9, .95); torno('pele', [(1.5, -5.6), (3.9, -3), (4, 1), (2, 3.6)], v1, c, 7, .55, .85, pos=(3, 0, 0))
    h = g('imp_cabeca'); torno('cara', [(2.6, -3.4), (5.2, -.6), (5.6, 2), (3.6, 5)], v, h, 9, 1, 1); caixa('boca', (1.2, 5.6, 1.3), br, h, (4.5, 0, -1.2), 0); tr(caixa('focinho', (2, 2.2, 1.6), v1, h, (5.2, 0, .5), .4))
    for s in (1, -1):
        tubo('chifre', [(.5, 3 * s, 3.4), (-.5, 5 * s, 6.5), (.8, 5.4 * s, 9.6), (3, 4.6 * s, 11.6)], [1.5, 1.2, .8, .1], ch, h, 6); tr(caixa('olho', (.9, 1.9, 1.5), ol, h, (5, 2.3 * s, 2), 0), (14 * s, 0, 20 * s)); placa('orelha', [(-1, 0), (1.4, 0), (-3.4, 3.6)], .7, v1, h, (-.5, 5 * s, 1.5)).rotation_euler = (R(-38 * s), 0, 0)
        # asa aberta para o lado, com membrana recortada
        w = g('imp_asa_' + ('e' if s > 0 else 'd')); bm = bmesh.new(); P = [(1.5, 0), (4.5, 9), (2.5, 20), (-2, 24), (-4.5, 17), (-6, 19.5), (-7.5, 11), (-9, 12), (-6.5, 2)]
        ce = bm.verts.new((-1, 6 * s, .4)); vs = [bm.verts.new((x, y * s, 0)) for x, y in P]
        for i in range(len(vs)): bm.faces.new((ce, vs[i], vs[(i + 1) % len(vs)]))
        o = obj('membrana', bm, asa, w); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = .05; sd.offset = 0
        tubo('dedo', [(0, 0, .3), (4.5, 9 * s, .6), (2.5, 20 * s, .4), (-2, 24 * s, 0)], [1, .9, .6, .2], osso, w, 5)
        for q in ((-4.5, 17), (-7.5, 11)): tubo('dedo2', [(4.5, 9 * s, .5), (q[0], q[1] * s, .2)], [.55, .2], osso, w, 4)
        bola('garra', 1, ch, w, (5, 9.4 * s, .8), n=0)
    b = g('imp_braco'); tubo('b', [(0, 0, 0), (1, 0, -4), (4.6, 0, -6.4)], [1.3, 1.1, .9], v2, b, 5); bola('mao', 1.6, v1, b, (5.2, 0, -6.6), n=0)
    p = g('imp_perna'); tubo('p', [(0, 0, 0), (2, 0, -3.6), (.4, 0, -7.4)], [1.8, 1.4, .8], v2, p, 5); caixa('casco', (3, 2, 1.3), br, p, (1, 0, -8), .3)
    t = g('imp_cauda'); tubo('t', [(0, 0, 0), (-5, 0, -3), (-10, 0, -2), (-13, 0, 2)], [1.2, .9, .7, .5], v2, t, 5); placa('seta', [(-12, 1), (-17, 1.5), (-14, 6.5), (-13.6, 3)], 1.2, fogo, t)

def cao():
    c0 = mat('cao', '#5a3690', .8); c1 = mat('cao_luz', '#8a5cc8', .8); c2 = mat('cao_sombra', '#2c1850', .9); d = mat('dente', '#ffffff', .5); u = mat('unha', '#ffd8a0', .6); ol = mat('olho_c', '#ffff50', .5, 0, 1.6); f = mat('chama', '#ff5038', .6, 0, 1.2); f2 = mat('chama2', '#ffb040', .6, 0, 1.3)
    t = g('hound_corpo'); tubo('dorso', [(-13, 0, 0), (-9, 0, .6), (-2, 0, -.6), (5, 0, .4), (11, 0, 2)], [2.6, 5, 4.6, 6.4, 4.4], c0, t, 9); tubo('lombo', [(-9, 0, 4), (4, 0, 5), (10, 0, 5)], [1.6, 2.6, 1.6], c1, t, 6); tubo('cauda', [(-12, 0, 1), (-17, 0, 4), (-21, 0, 9)], [1.7, 1.2, .2], c0, t, 5)
    for i in range(6): tubo('crina', [(-9 + i * 3.6, 0, 5), (-11 + i * 3.6, 0, 9 + (i % 3)), (-14.5 + i * 3.6, 0, 11.5 + (i % 3) * 2)], [1.9, 1.3, .1], f if i % 2 else f2, t, 4)
    h = g('hound_cabeca'); torno('cranio', [(3.6, -3.4), (5, 0), (4.2, 3.6), (1.6, 5)], c1, h, 8, 1.1, .95, pos=(2, 0, 0)); tubo('focinho', [(5, 0, .8), (10, 0, .2), (14, 0, -.2)], [3.1, 2.5, 1.9], c1, h, 6); bola('nariz', 1.3, c2, h, (14.6, 0, .8), n=0)
    for s in (1, -1):
        tubo('orelha', [(0, 3 * s, 3), (-1.6, 4 * s, 7), (-3.4, 4.6 * s, 10.6)], [1.6, 1.1, .1], c0, h, 4); tr(caixa('olho', (1.6, .9, 1.2), ol, h, (5.4, 3.3 * s, 2.8), 0), (0, 0, -24 * s))
        for i in range(3): tubo('presa', [(8 + i * 2.4, 1.9 * s, -1.2), (8 + i * 2.4, 1.9 * s, -3.6)], [.6, .05], d, h, 4)
    m = g('hound_mandibula'); tubo('m', [(0, 0, 0), (6, 0, -.6), (10.5, 0, 0)], [2, 1.7, 1], c0, m, 6)
    a = g('hound_coxa'); torno('a', [(1.7, -6), (2.7, -2), (2.9, 1)], c0, a, 6); b = g('hound_pata'); torno('b', [(1.2, -5.4), (1.6, 0)], c2, b, 6); caixa('pe', (4.4, 3, 1.5), u, b, (.9, 0, -5.4), .3)

def cenario():
    """Partes em tons de cinza recebem no jogo a cor do círculo."""
    a = mat('tom', '#b4b4b4', .9); l = mat('tom_luz', '#f4f4f4', .9); d = mat('tom_sombra', '#5c5c5c', .95); random.seed(11)
    for n in (1, 2, 3):
        t = g(f'cen_tree{n}'); random.seed(n * 17)
        def ramo(p, di, c, r, nivel):
            q = p + di * c; tubo('ramo', [p, p + di * c * .5 + Vector((random.uniform(-1, 1), random.uniform(-1, 1), 0)) * c * .07, q], [r, r * .8, r * .55], a if nivel < 2 else l, t, 6 if nivel == 0 else 4)
            if nivel < 2:
                k = 3; base = random.random() * 6
                for i in range(k): an = base + i * 2 * math.pi / k; ramo(q - di * c * .08, (di * .75 + Vector((math.cos(an), math.sin(an), .25)) * .75).normalized(), c * random.uniform(.55, .72), r * .5, nivel + 1)
        ramo(Vector((0, 0, -2)), Vector((random.uniform(-.12, .12), random.uniform(-.12, .12), 1)).normalized(), 42 + n * 4, 5, 0)
        for i in range(5): an = i * 1.257 + n; tubo('raiz', [(0, 0, 5), (math.cos(an) * 6, math.sin(an) * 6, 1.5), (math.cos(an) * 13, math.sin(an) * 13, -1)], [3, 2, .4], d, t, 5)
    b = g('cen_bush1')
    for i in range(4): torno('copa', [(22 - i * 4.6, 8 + i * 17), (20 - i * 4.4, 10 + i * 17), (1.5, 38 + i * 16)], a if i % 2 else l, b, 8, giro=i * .5)
    torno('tronco', [(4.5, -1), (3.6, 10)], d, b, 6)
    for n in (1, 2): s = g(f'cen_spire{n}'); h = 62 + n * 12; torno('e', [(15, -1), (11, h * .3), (9, h * .62), (.5, h + 16, 3)], a, s, 6, 1, .9, giro=n * .3); torno('e2', [(8, -1), (5, h * .3), (.4, h * .55)], l, s, 5, pos=(11, 5, 0)); torno('e3', [(6, -1), (.4, h * .36)], d, s, 5, pos=(-9, 9, 0))
    for n, h in ((1, 78), (2, 46)):
        c = g(f'cen_column{n}'); torno('base', [(16, -1), (16, 4), (13, 5), (12, 8)], l, c, 10); torno('fuste', [(9.6, 7), (8.6, h)], a, c, 10)
        for i in range(5): an = i * 2 * math.pi / 5; caixa('canelura', (1.6, 1.6, h - 12), l, c, (math.cos(an) * 8.9, math.sin(an) * 8.9, h / 2 + 2), 0)
        if n == 1: torno('capitel', [(9, h), (14, h + 5), (14, h + 9)], l, c, 10); caixa('abaco', (30, 30, 4), a, c, (0, 0, h + 10), .6)
        else: torno('quebra', [(8.7, h), (7, h + 6, 2), (2, h + 11, 4)], d, c, 7); tr(torno('tambor', [(8, -7), (8, 7)], a, c, 10), (90, 0, 35), (20, -6, 7))
    k = g('cen_crystal1')
    for i, (x, y, h, r, t) in enumerate([(0, 0, 70, 9, 2), (-11, 3, 38, 6, -18), (12, -2, 44, 6.5, 17), (3, 10, 28, 5, 10), (-4, -9, 22, 4.5, -12)]): tr(torno('c', [(r * .8, -2), (r, h * .72), (.3, h)], l if i % 2 else a, k, 6), (t * (y / 12), t, 0), (x, y, 0))
    for n in (1, 2):
        r = g(f'cen_rock{n}'); random.seed(n)
        for x, y, q in ((0, 0, 15), (13, 6, 8), (-11, 8, 7)):
            bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=q * (1 if n == 1 else .8))
            for v in bm.verts: v.co *= random.uniform(.8, 1.15); v.co.z *= .85
            obj('r', bm, a if q > 9 else d, r, 0, (x, y, q * .35))
    o_ = mat('ouro_v', '#e0a030', .4, .5); ou2 = mat('ouro_l', '#ffe070', .4, 0, .25); m = g('cen_gold1'); torno('m', [(28, -1), (22, 7), (11, 17), (3, 22)], o_, m, 11)
    for i in range(34): an = random.random() * 6.3; q = random.random(); tr(torno('moeda', [(2.6, -.5), (2.6, .5)], ou2, m, 7), (random.uniform(-50, 50), random.uniform(-50, 50), 0), (math.cos(an) * (4 + 21 * q), math.sin(an) * (4 + 21 * q), 21 - 18 * q))
    # túmulo com tampa deslocada
    t = g('cen_tomb1'); caixa('caixa', (46, 22, 15), a, t, (0, 0, 7), .8); tr(caixa('tampa', (50, 25, 4.5), l, t, (0, 0, 17), .8), (0, 0, 7)); caixa('c1', (4, 13, 1.2), d, t, (0, 0, 19.6), 0); caixa('c2', (11, 3.5, 1.2), d, t, (0, 2, 19.7), 0)
    # portão
    p = g('cen_arco')
    for s in (1, -1):
        caixa('pilar', (12, 15, 74), a, p, (27 * s, 0, 36), .8); caixa('pe', (17, 20, 9), l, p, (27 * s, 0, 4), .8); caixa('cap', (16, 18, 6), l, p, (27 * s, 0, 73), .6); torno('pinaculo', [(4, 0), (5, 3), (.3, 20)], l, p, 6, pos=(27 * s, 0, 76)); tr(caixa('viga', (41, 14, 9), a, p, (16 * s, 0, 86), .6), (0, 35 * s, 0))
    torno('chave', [(8, -6), (8, 6)], l, p, 6, pos=(0, 0, 99)).rotation_euler = (R(90), 0, 0); torno('agulha', [(3, 0), (.3, 17)], l, p, 6, pos=(0, 0, 104))
    gr = g('cen_grade')
    for i in range(7): caixa('barra', (1.9, 1.9, 74 + (6 - abs(i - 3) * 4)), l, gr, (-18 + i * 6, 0, 37), 0)
    for z in (20, 52): caixa('trava', (42, 1.6, 2.4), a, gr, (0, 0, z), 0)
    po = g('cen_poste'); caixa('pe', (15, 15, 7), l, po, (0, 0, 3), .6); caixa('p', (10, 10, 34), a, po, (0, 0, 21), .6); caixa('c', (14, 14, 5), l, po, (0, 0, 40), .6); torno('pi', [(3.6, 0), (.3, 11)], l, po, 6, pos=(0, 0, 42))

    # objetos com cor própria
    fe = mat('ferro', '#5c5070', .6, .3); fe1 = mat('ferro_luz', '#8a7ca0', .6, .3); os_ = mat('osso3', '#c8bca8', .8); so = mat('osso_s', '#8c8070', .9); br = mat('breu3', '#120818', 1); md = mat('madeira', '#7a5038', .9); md1 = mat('madeira_luz', '#9a6a48', .9); md2 = mat('madeira_sombra', '#4c3024', .95); fg = mat('fogo', '#ffb040', .6, 0, 1.5); sg = mat('sangue', '#8c1428', .6); pe = mat('pedra', '#7c6c98', .9); pe1 = mat('pedra_luz', '#b0a0d0', .9); pe2 = mat('pedra_sombra', '#58486c', .9); cer = mat('cera', '#d8c8a8', .8); ba = mat('barro', '#a04838', .8); ba1 = mat('barro_luz', '#e08850', .8); ou = mat('ouro2', '#ffd050', .4, .4)
    def caveira(pai, pos, e=1.):
        x, y, z = pos; torno('cv', [(1.8 * e, -3 * e), (3 * e, -1.4 * e), (4.2 * e, 1 * e), (3.8 * e, 3 * e), (1.8 * e, 4.4 * e)], os_, pai, 8, 1.08, .95, pos=pos); caixa('dt', (1.4 * e, 3.2 * e, 1.8 * e), so, pai, (x + 2 * e, y, z - 3 * e), 0)
        for s in (1, -1): caixa('ol', (1.4 * e, 1.9 * e, 1.9 * e), br, pai, (x + 3.7 * e, y + 1.7 * s * e, z + .6 * e), 0)
    b = g('cen_brazier'); torno('pe', [(8, -1), (7, 2), (2.4, 4)], fe, b, 7); torno('haste', [(2, 3), (2, 29)], fe1, b, 6); torno('bacia', [(4, 28), (10.5, 36), (11.5, 38), (9, 38), (4, 34)], fe, b, 9); torno('brasa', [(8.6, 36.4), (4, 38.4)], fg, b, 8)
    for i in range(3): an = i * 2.094; tubo('garra', [(math.cos(an) * 9, math.sin(an) * 9, 35), (math.cos(an) * 13, math.sin(an) * 13, 40), (math.cos(an) * 11, math.sin(an) * 11, 45)], [1.2, 1, .1], fe1, b, 4)
    e = g('cen_spikes')
    for i in range(3):
        h = (46, 56, 41)[i]; x = i * 12 - 12; y = (-3, 4, -1)[i]; tr(tubo('haste', [(x, y, -1), (x + (i - 1) * 2, y, h)], [1.3, 1.1], md, e, 5)); torno('ponta', [(2.4, 0), (.1, 10)], fe1, e, 5, pos=(x + (i - 1) * 2, y, h))
        if i != 1: caveira(e, (x + (i - 1) * 2, y, h - 6), 1.25); placa('sg', [(-1.6, 0), (1.6, 0), (.2, -9)], .6, sg, e, (x + (i - 1) * 2 + 1.5, y, h - 9))
    c = g('cen_cross'); tr(caixa('v', (6, 5, 52), pe, c, (0, 0, 24), .7), (0, 5, 0)); tr(caixa('h', (30, 5.4, 6), pe1, c, (2, 0, 34), .7), (0, 5, 0)); torno('b', [(12, -1), (9, 4), (5, 6)], pe2, c, 7)
    ga = g('cen_cage_poste'); caixa('p', (5, 5, 94), md, ga, (20, 0, 46), .5); caixa('t', (34, 4, 5), md1, ga, (6, 0, 91), .5); tr(caixa('m', (20, 3, 3.4), md2, ga, (13, 0, 83), 0), (0, 45, 0)); torno('b', [(8, -1), (5, 5)], pe2, ga, 6, pos=(20, 0, 0))
    gj = g('cen_cage_gaiola'); torno('fundo', [(13, -66), (13, -63)], fe, gj, 8); torno('topo', [(13.4, -32), (13.4, -30), (2, -18)], fe, gj, 8); tubo('corrente', [(0, 0, 0), (0, 0, -19)], [.9, .9], fe1, gj, 4)
    for i in range(8): an = (i + .5) / 8 * 2 * math.pi; tubo('grade', [(math.cos(an) * 12.3, math.sin(an) * 12.3, -64), (math.cos(an) * 12.3, math.sin(an) * 12.3, -31)], [.75, .75], fe1, gj, 4)
    caveira(gj, (1, 0, -46), 1.3); torno('cst', [(2, -62), (4.4, -56), (3, -51)], os_, gj, 7)
    caveira(g('cen_skull'), (0, 0, 3.4), 1.15)
    o = g('cen_bones')
    for i in range(5): an = i * 1.3; x, y = math.cos(an) * 8, math.sin(an) * 7; tubo('os', [(-x, -y, 1 + i * .3), (-x * .8, -y * .8, 1.2), (x * .8, y * .8, 1.4), (x, y, 1 + i * .2)], [1.6, .8, .8, 1.6], os_ if i % 2 else so, o, 5)
    v = g('cen_candles')
    for x, y, h in ((-6, 2, 8), (0, -2, 12), (6, 3, 6)): torno('v', [(2.4, -.5), (1.9, h)], cer, v, 7, pos=(x, y, 0)); torno('f', [(.3, h), (1.2, h + 1.6), (.1, h + 5)], fg, v, 5, pos=(x, y, 0))
    u_ = g('cen_urna'); torno('u', [(4, -1), (7, 5), (7.4, 9), (4, 14), (3.6, 16), (5, 18)], ba, u_, 9); torno('f', [(7.7, 7), (7.8, 9.4)], ou, u_, 9); torno('b', [(5.2, 17.4), (5.2, 19)], ou, u_, 9)
    al = g('cen_altar'); caixa('a', (30, 24, 6), pe2, al, (0, 0, 3), .8); caixa('b', (21, 17, 15), pe, al, (0, 0, 13), .8); caixa('c', (28, 22, 5), pe1, al, (0, 0, 22), .8)
    je = g('cen_joia'); torno('j', [(.1, -11), (8, 0), (.1, 11)], mat('joia', '#ffffff', .3, 0, .9), je, 5)
    pt = g('cen_ponte_tabua'); tr(caixa('t', (8.2, 62, 3), md, pt, (0, 0, 0), .4)); caixa('p1', (1.2, 1.2, 1), br, pt, (0, 24, 1.8), 0); caixa('p2', (1.2, 1.2, 1), br, pt, (0, -24, 1.8), 0)
    pp = g('cen_ponte_poste'); caixa('p', (5.5, 5.5, 18), md1, pp, (0, 0, 7), .5); caixa('c', (7.5, 7.5, 2.4), md2, pp, (0, 0, 16.5), .3)
    gm = g('cen_grama')
    for i in range(6): an = i * 1.05; q = 2.4 + i % 3; placa('f', [(-.9, 0), (.9, 0), (q * .7, 6 + i % 3 * 2)], .25, l if i % 2 else a, gm, (math.cos(an) * 2, math.sin(an) * 2, -.3)).rotation_euler = (0, 0, an)
    pd = g('cen_pedrinha'); bola('p', 3.2, a, pd, (0, 0, .8), (1.2, 1, .7), 1)

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); rz = os.path.dirname(aqui); alvo = sys.argv[-1]; limpar()
    if alvo == 'glb':
        condenado(); diabrete(); cao(); cenario()
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(rz, 'modelos', 'mundo.blend')); bpy.ops.export_scene.gltf(filepath=os.path.join(rz, 'modelos', 'mundo.glb'), export_format='GLB', export_apply=True, export_animations=False)
    else:
        O = bpy.data.objects
        def pos(n, x, y, z, rot=(0, 0, 0)): tr(O[n], rot, (x, y, z))
        if alvo == 'cenario':
            cenario(); nomes = [o.name for o in O if not o.parent]; 
            for i, n in enumerate(nomes): pos(n, (i % 8) * 62 - 217, 130 - (i // 8) * 75, 64 if n == 'cen_cage_gaiola' else 12 if n == 'cen_joia' else 0, (0, 0, -60))
            estudio(); luz('sol', 'SUN', (30, -40, 60), (1, .95, .9), 2.5); foto(os.path.join(rz, 'previas', 'cenario.png'), (0, -48, 40), (0, 0, 2), 42, (1300, 900))
        else:
            condenado(); diabrete(); cao()
            def copia(n, p, rot=(0, 0, 0)):
                src = O[n]; e = bpy.data.objects.new(n + '_c', None); bpy.context.scene.collection.objects.link(e)
                for c in list(src.children): k = c.copy(); bpy.context.scene.collection.objects.link(k); k.parent = e
                tr(e, rot, p)
            Y = 26; pos('damned_tronco', 0, Y, 13, (0, 18, 0)); pos('damned_cabeca', 6, Y, 28)
            for s, f in ((1, 1), (-1, -1)):
                copia('damned_braco', (4, Y + 5.4 * s, 25), (0, -40, 0)); copia('damned_antebraco', (9.4, Y + 5.4 * s, 19), (0, -80, 0)); copia('damned_coxa', (0, Y + 2.4 * s, 13), (0, -24 * f, 0)); copia('damned_canela', (2.8 * f, Y + 2.4 * s, 6.6))
            pos('imp_corpo', 0, 0, 20); pos('imp_cabeca', 3, 0, 29); pos('imp_cauda', -4, 0, 16); pos('imp_asa_e', -4, 2, 23, (-22, 0, 0)); pos('imp_asa_d', -4, -2, 23, (22, 0, 0))
            for s in (1, -1): copia('imp_braco', (2, 5 * s, 23)); copia('imp_perna', (0, 3 * s, 15))
            Y = -30; pos('hound_corpo', 0, Y, 14); pos('hound_cabeca', 13, Y, 18); pos('hound_mandibula', 17, Y, 15.6, (0, 16, 0))
            for x, s in ((-9, 1), (-9, -1), (9, 1), (9, -1)): copia('hound_coxa', (x, Y + 3.6 * s, 11), (0, 18 * s, 0)); copia('hound_pata', (x - 1.8 * s, Y + 3.6 * s, 5.4))
            for n in ('damned_braco', 'damned_antebraco', 'damned_coxa', 'damned_canela', 'imp_braco', 'imp_perna', 'hound_coxa', 'hound_pata'): O[n].location = (0, 0, -50)
            estudio(); foto(os.path.join(rz, 'previas', 'inimigos.png'), (13, -9, 8), (.5, -.2, 1.7), 50, (1300, 800))
