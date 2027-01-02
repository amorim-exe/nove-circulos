"""Cruzado morto, Herege e Glutão. Uso: blender -b --factory-startup --python horda.py -- glb | ver"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mundo import *
from mathutils import Euler

def cruzado():
    b = mat('ossoK', '#f0e4c0', .7); b2 = mat('ossoK2', '#a89070', .8); az = mat('azul', '#3868b0', .5, .3); az1 = mat('azul_l', '#4880d0', .45, .3); az2 = mat('azul_s', '#284880', .6, .2); ou = mat('ouroK', '#ffd050', .35, .5); vm = mat('tabardo', '#c02848', .9); pl = mat('pluma', '#ff4060', .8); br = mat('breuK', '#201030', 1); ol = mat('olhoK', '#50ffff', .5, 0, 2); la = mat('espada', '#b8d0f0', .25, .5); fi = mat('fioK', '#ffffff', .3, 0, .6)
    t = g('knight_tronco'); torno('bacia', [(3, -2), (4.4, 0), (3.2, 2)], b2, t, 8, .75, 1.1); tubo('coluna', [(-.6, 0, 1), (-1.2, 0, 7), (0, 0, 14.5)], [1.3, 1.2, 1.1], b, t, 6)
    for i in range(3): torno('costela', [(3.6 + i * .5, 4.4 + i * 2.5), (4 + i * .5, 5.2 + i * 2.5), (3.7 + i * .5, 6 + i * 2.5)], b, t, 9, .82, 1.15)
    torno('peitoral', [(5.1, 10.2), (5.7, 12.6), (3, 15)], az, t, 9, .85, 1.2, bevel=.2); torno('gola', [(3.4, 14.4), (3.2, 15.6)], ou, t, 8)
    for s in (1, -1): o = torno('ombreira', [(3.6, -1.6), (3.3, .6), (1.4, 2.4)], az1, t, 8, pos=(0, 6.6 * s, 13)); o.rotation_euler = (R(-20 * s), 0, 0); o = torno('aro', [(3.75, -2), (3.75, -1.4)], ou, t, 8, pos=(0, 6.6 * s, 13)); o.rotation_euler = (R(-20 * s), 0, 0)
    torno('cinto', [(4.9, .4), (4.9, 2)], ou, t, 9, .82, 1.1)
    for i in range(8): a = (i + .5) / 8 * 6.2832; c = 8 if i in (0, 7, 3, 4) else 5.5; o = placa('tab', [(-2, 0), (2, 0), (2.4, -c), (-2.4, -c)], .6, vm, t); o.rotation_euler = (R(-10), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 3.6, math.sin(a) * 4.9, 1)) * U
    c = g('knight_cabeca'); torno('cranio', [(2, -2), (3.3, -.6), (4.8, 2.6), (4.6, 5), (3, 6.6)], b, c, 9, 1.05, .95); caixa('dentes', (1.2, 4.2, 1.5), b2, c, (3.2, 0, -1.2), 0)
    for s in (1, -1): caixa('orb', (1.4, 2.1, 2.6), br, c, (4.2, 1.9 * s, 2.5), 0); caixa('ol', (1, 1, 1), ol, c, (4.8, 1.9 * s, 2.4), 0)
    torno('elmo', [(5.7, 4.2), (5.5, 7), (3.6, 9.6), (1, 10.8)], az1, c, 9, 1.05, 1); torno('aba', [(6.3, 3.9), (6.3, 5)], ou, c, 9, 1.05, 1); caixa('nasal', (1, 1.3, 4.6), ou, c, (6, 0, 2.8), .2)
    tubo('pluma', [(1, 0, 10.4), (-1.5, 0, 14), (-6, 0, 15.4), (-10.5, 0, 12), (-12, 0, 7.5)], [.9, 2, 2.3, 1.8, .2], pl, c, 6)
    m = g('knight_braco'); torno('m', [(1.1, -6.4), (.8, -3.4), (1.2, 0)], b, m, 6)
    a = g('knight_antebraco'); torno('a', [(1, -7), (.8, -3.4), (1.2, 0)], b, a, 6); torno('br', [(1.5, -6), (1.9, -2.6)], az2, a, 7); bola('mao', 1.7, b, a, (0, 0, -7.6), n=0)
    x = g('knight_coxa'); torno('x', [(1.3, -7), (.9, -3.4), (1.6, 0)], b, x, 6); bola('joelho', 1.9, az, x, (.5, 0, -7), n=1)
    k = g('knight_canela'); torno('k', [(1.2, -6.6), (1, -3), (1.3, 0)], b, k, 6); torno('bota', [(2.1, -7), (1.9, -3.4)], az, k, 7); caixa('pe', (6.4, 3.4, 2.2), az2, k, (1.5, 0, -6.6), .4)
    e = g('knight_espada'); placa('lam', [(3, -1.7), (23, -1.3), (28, 0), (23, 1.3), (3, 1.7)], .9, la, e, bevel=.2); placa('fio', [(3, -.35), (24, -.3), (24, .3), (3, .35)], 1.15, fi, e); caixa('guarda', (1.6, 2, 9), ou, e, (2.4, 0, 0), .4); tubo('cabo', [(-4, 0, 0), (2, 0, 0)], [.9, .9], az2, e, 6); bola('pomo', 1.4, ou, e, (-4.6, 0, 0), n=0)
    s = g('knight_escudo')
    for esp, k_, m_ in ((1.2, 1, ou), (2, .78, vm)): o = placa('esc', [(-6.4 * k_, 10 * k_), (6.4 * k_, 10 * k_), (6.8 * k_, -2 * k_), (0, -12.5 * k_), (-6.8 * k_, -2 * k_)], esp, m_, s); o.rotation_euler = (0, 0, R(90))
    caixa('cz1', (2.5, 1.7, 14), b, s, (0, 0, .4), 0); caixa('cz2', (2.5, 7, 1.7), b, s, (0, 0, 3.4), 0)

def herege():
    c0 = mat('roxo', '#5828a8', .9); c1 = mat('roxo_l', '#9a58f0', .85); c2 = mat('roxo_s', '#341468', .95); ou = mat('ouroS', '#ffc840', .4, .4); ro = mat('rosto', '#ffe8b0', .7); br = mat('breuS', '#301050', 1); vm = mat('lagrima', '#ff4060', .6, 0, .9); mao = mat('maoS', '#e8d0ff', .7, 0, .25)
    t = g('seer_corpo'); torno('manto', [(9.5, -24), (7.4, -12), (5.6, -3), (6.8, 1.5), (3, 4)], c0, t, 10, .85, 1)
    for i in range(10): a = (i + .5) / 10 * 6.2832; l = 6 + (i * 7 % 4) * 1.6; o = placa('barra', [(-3, 0), (3, 0), (1, -l)], .6, c1 if i % 3 == 0 else c0, t); o.rotation_euler = (R(-12), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 7.7, math.sin(a) * 9, -23.4)) * U
    placa('estola', [(5, 2), (6.2, 0), (5, -4), (6.6, -12), (8.6, -25), (7.6, -25), (5, -12), (3.6, -3)], 3.4, ou, t)
    for s in (1, -1): placa('lapela', [(-2.6, 2), (2.6, 2), (3.4, -23), (-3, -22)], .6, c1, t, (5.2, 4.6 * s, 0)).rotation_euler = (0, R(-9), R(90 - 32 * s)); torno('ombro', [(4.4, -2.4), (3.8, .4), (1.4, 2.2)], c2, t, 8, pos=(0, 6 * s, 1)).rotation_euler = (R(-22 * s), 0, 0)
    torno('medalha', [(2.2, -.6), (2.2, .6)], ou, t, 8, pos=(6.6, 0, 0)).rotation_euler = (0, R(90), 0)
    h = g('seer_cabeca'); torno('capuz', [(5, -2.5), (6.6, 2), (6.4, 7), (4, 12), (1, 17, -2.5), (.2, 20, -5)], c2, h, 9, 1, .95); torno('sombra', [(3.4, -1), (4.6, 3), (3.4, 8)], br, h, 8, pos=(1.9, 0, 0)); torno('rosto', [(1.4, -1.4), (3.4, 1), (3.8, 4.4), (2.2, 7)], ro, h, 8, .9, .9, pos=(4.9, 0, .3))
    for s in (1, -1): caixa('olho', (1, 1.7, 1.9), br, h, (7.9, 1.6 * s, 4.1), 0); caixa('lag', (.8, .7, 3), vm, h, (8, 1.6 * s, 1.6), 0)
    for s in (1, -1): tubo('borda', [(5.6, 2.4 * s, -1.5), (6.2, 5 * s, 2.4), (5.4, 4.6 * s, 7.4), (3.8, 0, 11.8)], [.6, .8, .8, .6], c1, h, 5)
    m = g('seer_braco'); torno('m', [(2.3, -7.4), (2.2, 0)], c0, m, 7)
    a = g('seer_antebraco'); torno('manga', [(3.6, -7), (2.2, 0)], c1, a, 8); torno('punho', [(3.8, -7.6), (3.8, -6.6)], ou, a, 8); bola('mao', 1.7, mao, a, (0, 0, -9), n=0)
    for s in (-1, 0, 1): tubo('dedo', [(.4, s, -9.4), (1.3, s * 1.5, -12.6)], [.55, .15], mao, a, 4)

def glutao():
    k0 = mat('gord', '#7da747', .8); k1 = mat('gord_l', '#cae06e', .75); k2 = mat('gord_s', '#45663c', .9); bo = mat('bocaG', '#400820', 1); de = mat('denteG', '#fff8d0', .6); li = mat('linguaG', '#ff5080', .6); ol = mat('olhoG', '#fff060', .5, 0, 1.5); ch = mat('chifreG', '#ffe8b0', .7); co = mat('couroG', '#5a3a70', .8); md = mat('clavaG', '#6a3c2c', .9); md1 = mat('clavaG2', '#8c5440', .9)
    t = g('brute_corpo'); torno('panca', [(8, -12), (15, -8), (18.5, 0), (17.4, 7), (12, 13), (6, 16.5)], k0, t, 12, .95, 1.05, suave=False); torno('papo', [(9, 8), (12.4, 11), (8, 15)], k1, t, 10, .8, 1.1, pos=(3, 0, 0))
    bola('bocarra', 9, bo, t, (11.4, 0, -1), (.75, 1.15, .62), 2); tubo('lingua', [(13, 0, -4), (17.5, 1, -5), (19.6, 1.5, -9.5)], [3, 2.8, 1.2], li, t, 6)
    for i in range(7): a = (i - 3) / 3 * 1.02; x, y = math.cos(a) * 18.1, math.sin(a) * 12.5; tubo('dc', [(x - .8, y, 4.4 - abs(i - 3) * .7), (x + .6, y, .4 - abs(i - 3) * .3)], [1.5, .15], de, t, 4); tubo('db', [(x - 1, y * .9, -6.8 + abs(i - 3) * .6), (x + .5, y * .9, -3.2)], [1.4, .15], de, t, 4)
    for s in (1, -1): tubo('labio', [(17, 0, 5.4), (14.4, 8.6 * s, 4), (11, 12 * s, -.5), (13.4, 8.4 * s, -6.4), (16, 0, -8)], [1.3, 1.5, 1.4, 1.5, 1.3], k1, t, 5)
    for o in t.children: # a câmera olha de cima: a bocarra sobe pela pança
        if o.name.split('.')[0] in ('bocarra', 'lingua', 'dc', 'db', 'labio'): o.location = Euler((0, R(-27), 0)).to_matrix() @ o.location; o.rotation_euler = (0, R(-27), 0)
    torno('tanga', [(14.5, -11), (16, -7.6)], co, t, 11, .96, 1.05); tubo('alca', [(-9, -11, 10), (1, -12.5, 14), (10, -4, 11.5), (15, 8, 7)], [1.5] * 4, co, t, 5)
    for x, y, z in ((-14, 7, 4), (-15, -4, 7), (-12, -11, -2), (2, 17.5, 3)): bola('verruga', 2, k2, t, (x, y, z), n=0)
    h = g('brute_cabeca'); torno('cab', [(5.4, -3), (7, 0), (6.6, 4), (4, 7.4)], k0, h, 9); caixa('testa', (3, 9, 2), k1, h, (5, 0, 4), .6); caixa('nariz', (3, 3, 2.4), k1, h, (7, 0, .8), .7)
    for s in (1, -1): caixa('ol', (1, 2, 1.7), ol, h, (6.5, 2.7 * s, 2.2), 0); tubo('ch', [(-.5, 5 * s, 4.6), (-1.5, 9 * s, 7), (.5, 10.5 * s, 11.5)], [1.9, 1.5, .15], ch, h, 6); tubo('presa', [(5.8, 3 * s, -2), (7.4, 3.6 * s, 2)], [1, .1], de, h, 4); placa('orelha', [(-1, -1), (2, 0), (-4, 3)], 1, k2, h, (-1, 6.8 * s, 1))
    m = g('brute_braco'); torno('m', [(3.8, -12), (5, -5), (5, 0), (3, 3)], k0, m, 8)
    a = g('brute_antebraco'); torno('a', [(3.6, -11), (4.8, -6), (3.6, 0)], k0, a, 8); torno('faixa', [(4.5, -10.6), (5.2, -7)], co, a, 8); bola('mao', 4.4, k1, a, (0, 0, -13), (1, .9, 1), 1)
    x = g('brute_coxa'); torno('x', [(4.6, -8), (6, -3), (5.6, 2)], k0, x, 8)
    k = g('brute_canela'); torno('k', [(4.4, -7), (4.6, 0)], k2, k, 8); caixa('pe', (12, 8, 3.6), k0, k, (2, 0, -6.6), 1)
    for s in (-1, 0, 1): caixa('unha', (1.8, 1.8, 1.6), de, k, (8, 2.5 * s, -7.2), .2)
    c = g('brute_clava'); tubo('c', [(-7, 0, 0), (4, 0, 0), (12, 0, 0), (24, 0, 0), (30, 0, 0)], [1.7, 1.7, 3.6, 6, 4.6], md, c, 8); torno('aro', [(5, -1.2), (5, 1.2)], co, c, 8, pos=(14, 0, 0)).rotation_euler = (0, R(90), 0)
    for i in range(3):
        for j in range(5): an = j * 1.2566 + i * .6; u = 16.5 + i * 4.5; r = 4 + i * .8; tubo('pr', [(u, math.cos(an) * r, math.sin(an) * r), (u + .8, math.cos(an) * (r + 5), math.sin(an) * (r + 5))], [1.2, .1], ch, c, 4)

def montar():
    """pose de foto"""
    O = bpy.data.objects
    def pos(n, x, y, z, rot=(0, 0, 0)): tr(O[n], rot, (x, y, z))
    def copia(n, p, rot=(0, 0, 0)):
        e = bpy.data.objects.new(n + '_c', None); bpy.context.scene.collection.objects.link(e)
        for c in list(O[n].children): k = c.copy(); bpy.context.scene.collection.objects.link(k); k.parent = e
        tr(e, rot, p)
    Y = 34; pos('knight_tronco', 0, Y, 15); pos('knight_cabeca', 1, Y, 32); pos('knight_espada', 13, Y - 8, 19, (0, -60, 0)); pos('knight_escudo', 13, Y + 7, 23)
    for s in (1, -1): copia('knight_braco', (0, Y + 7.4 * s, 27), (0, -28, 0)); copia('knight_antebraco', (3, Y + 7.4 * s, 21.4), (0, -80, 0)); copia('knight_coxa', (0, Y + 2.6 * s, 15), (0, -16 * s, 0)); copia('knight_canela', (1.9 * s, Y + 2.6 * s, 8.2))
    Y = 0; pos('seer_corpo', 0, Y, 33); pos('seer_cabeca', 1, Y, 37)
    for s in (1, -1): copia('seer_braco', (0, Y + 7 * s, 33), (20 * s, -35, 0)); copia('seer_antebraco', (4.2, Y + 9.5 * s, 27.5), (0, -100, 0))
    Y = -42; pos('brute_corpo', 0, Y, 26); pos('brute_cabeca', 7, Y, 43); pos('brute_clava', 19, Y - 20, 22, (0, -55, 0))
    for s in (1, -1): copia('brute_braco', (1, Y + 17 * s, 36), (12 * s, -25, 0)); copia('brute_antebraco', (6, Y + 19.5 * s, 25), (0, -70, 0)); copia('brute_coxa', (0, Y + 8 * s, 15)); copia('brute_canela', (0, Y + 8 * s, 8.4))
    for n in ('knight_braco', 'knight_antebraco', 'knight_coxa', 'knight_canela', 'seer_braco', 'seer_antebraco', 'brute_braco', 'brute_antebraco', 'brute_coxa', 'brute_canela'): O[n].location = (0, 0, -50)

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); rz = os.path.dirname(aqui); alvo = sys.argv[-1]; limpar(); cruzado(); herege(); glutao()
    if alvo == 'glb': bpy.ops.wm.save_as_mainfile(filepath=os.path.join(rz, 'modelos', 'horda.blend')); bpy.ops.export_scene.gltf(filepath=os.path.join(rz, 'modelos', 'horda.glb'), export_format='GLB', export_apply=True, export_animations=False)
    else: montar(); estudio(); foto(os.path.join(rz, 'previas', 'horda.png'), (17, -8, 8), (.3, -.3, 2.3), 50, (1300, 800))
