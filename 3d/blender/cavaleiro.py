"""O Cavaleiro Caído: armadura negra, elmo com chifres, visor em brasa."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *

def modelar():
    aco = mat('aco', '#3a3f58', .42, .55); claro = mat('aco_claro', '#6d78a4', .34, .6); brilho = mat('aco_brilho', '#8c98c0', .3, .6); esc = mat('aco_escuro', '#20233a', .5, .4)
    ouro = mat('ouro', '#e0a838', .32, .75); osso = mat('osso', '#d8c8a8', .7); osso2 = mat('osso_velho', '#8c7c68', .8); breu = mat('breu', '#0c0610', .9)
    pano = mat('pano', '#8c1430', .9); saia = mat('saiote', '#6c1028', .9); couro = mat('couro', '#2a1c20', .8); olho = mat('brasa', '#ff3018', .5, 0, 1.6); fio = mat('fio', '#ff3a22', .4, 0, 1.3); cabo = mat('cabo', '#3a2a38', .7); lam = mat('lamina', '#4c5478', .28, .75)
    raiz = junta('cavaleiro', (0, 0, 0)); quadril = junta('quadril', (0, 0, 16), raiz); tronco = junta('tronco', (0, 0, 2), quadril); cab = junta('cabeca', (.5, 0, 16.5), tronco)
    # bacia, cinto e saiote
    torno('bacia', [(6, -3), (7.4, 0), (7.2, 3)], esc, quadril, 10, .8, 1)
    torno('cinto', [(7.9, 1), (7.9, 3.6)], couro, quadril, 12, .82, 1, bevel=.3); caixa('fivela', (1.4, 4, 3.6), ouro, quadril, (6.6, 0, 2.3), .5)
    for i in range(8):
        a = (i + .5) / 8 * 2 * math.pi; frente = abs(math.cos(a)); c = 8.5 + 2 * (i % 2)
        o = placa(f'saiote{i}', [(-2.9, 0), (2.9, 0), (3.5, -c * .7), (0, -c), (-3.5, -c * .62)], .9, saia, quadril); o.rotation_euler = (math.radians(-13), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 6.1, math.sin(a) * 7.4, 1.6)) * U
        if i in (0, 3, 4, 7): o = placa(f'escarcela{i}', [(-2.6, 0), (2.6, 0), (2.9, -4), (0, -6.5), (-2.9, -4)], 1.1, aco, quadril, bevel=.25); o.rotation_euler = (math.radians(-17), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 6.9, math.sin(a) * 8.1, 2)) * U
    # couraça
    torno('couraca', [(6.4, 0), (7, 2), (9, 7.5), (9.6, 11), (7.6, 14), (4, 15.2)], aco, tronco, 12, .78, 1.02, bevel=.25)
    bm = bmesh.new(); L = [(6.3, 0, 2.2), (6.4, 5.8, 9.5), (5.4, 6.6, 12.4), (4.6, 0, 14)]; f = [(8.6, 0, 7.8), (8.4, 0, 11.6)]
    v = lambda p: bm.verts.new(p); a0 = v(L[0]); t = v(L[3]); m0 = v(f[0]); m1 = v(f[1])
    for s in (1, -1):
        b = v((L[1][0], L[1][1] * s, L[1][2])); c = v((L[2][0], L[2][1] * s, L[2][2])); bm.faces.new((a0, b, m0)); bm.faces.new((m0, b, c, m1)); bm.faces.new((m1, c, t))
    o = obj('peito', bm, claro, tronco); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = .1; sd.offset = -1
    tubo('filete', [(6.7, 0, 1.6), (8.9, 0, 7.8), (8.7, 0, 11.6), (5, 0, 14.2)], [.5] * 4, ouro, tronco, 5)
    torno('gorjal', [(5.4, 12.8), (5.8, 14.6), (4.4, 16.6)], esc, tronco, 10); torno('gorjal_ouro', [(5.9, 14.2), (6.1, 15), (5.5, 15.5)], ouro, tronco, 10)
    # elmo fechado
    torno('elmo', [(5, -1.6), (6.3, .5), (7.1, 5), (6.8, 9), (5, 12), (2, 13.6)], aco, cab, 12, 1, .96, bevel=.2)
    bm = bmesh.new(); P = lambda x, y, z: bm.verts.new((x, y, z)); lados = []
    for s in (1, -1): lados.append([P(1.2, 7.05 * s, 5.5), P(3, 6.3 * s, -.6), P(7.2, 2.2 * s, -2.4), P(8.7, 2 * s, 5.5), P(5.9, 5.5 * s, 5.5), P(5.7, 4.6 * s, -1.7)])
    A, B = lados; m = [P(9.3, 0, 5.4), P(8, 0, -3)]
    for q, s in ((A, 1), (B, -1)): bm.faces.new((q[0], q[1], q[5], q[4])); bm.faces.new((q[4], q[5], q[2], q[3])); bm.faces.new((q[3], q[2], m[1], m[0]))
    o = obj('viseira', bm, claro, cab); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = .12; sd.offset = -1
    torno('fenda', [(7.2, 5.6), (7.2, 7.8)], breu, cab, 12, 1.06, .97); torno('sobrancelha', [(7.6, 7.4), (7.9, 8.4), (6.9, 9.6)], claro, cab, 12, 1.03, .96)
    for s in (1, -1):
        o = caixa('olho', (.9, 3.2, 1.15), olho, cab, (7.15, 2.7 * s, 6.5), .2, rot=(-9 * s, 0, 24 * s))
        for i in range(3): caixa('respiro', (1.2, .55, 2.7), breu, cab, (8.35 - i * .62, (1.1 + i * 1.25) * s, 1.3), 0, rot=(0, 8, 33 * s))
        torno('base_chifre', [(2.5, 0), (2.7, 1), (2, 2)], ouro, cab, 8, pos=(-.3, 5.3 * s, 8.8)).rotation_euler = (math.radians(-58 * s), 0, 0)
        tubo('chifre', [(-.3, 6 * s, 9.3), (-.9, 10 * s, 11.4), (-.6, 12.4 * s, 15.6), (1, 12 * s, 20), (3.4, 9.8 * s, 23.6)], [2.2, 1.95, 1.5, .95, .15], osso, cab, 7)
        for k, (p, r) in enumerate([((-.72, 8.4 * s, 10.5), 2.25), ((-.85, 11 * s, 12.9), 1.95)]): o = torno('anel', [(r, -.35), (r, .35)], osso2, cab, 7, pos=p); o.rotation_euler = (math.radians((-58 + k * 27) * s), 0, 0)
    tubo('crista', [(9, 0, 7.6), (8.2, 0, 10.2), (5, 0, 13.2), (0, 0, 14.5), (-4.6, 0, 12.4), (-6.8, 0, 7)], [.85, 1, 1, 1, .9, .5], ouro, cab, 5)
    # ombreiras em camadas; osso só na de trás
    J = {}
    for s, n in ((1, 'e'), (-1, 'd')):
        om = junta('ombro_' + n, (0, 9.6 * s, 11.6), tronco); om.rotation_euler = (math.radians(-16 * s), 0, 0)
        torno('ombreira', [(5.7, -2.6), (5.5, 0), (4.2, 2.6), (1.8, 4)], aco, om, 10, 1, .95, bevel=.25); torno('ombreira_ouro', [(6, -3.1), (6.05, -2.2)], ouro, om, 10, 1, .95); torno('lamela', [(5.2, -6.2), (5.5, -2.9)], esc, om, 10, .95, .9)
        if s > 0:
            for x, h in ((-2.6, 6), (.4, 8), (3, 5)): tubo('espinho', [(x, .6, 2.2), (x * 1.15, 2, 2.2 + h * .55), (x * 1.3 - .8, 2.4, 2.2 + h)], [1.25, .8, .1], osso, om, 6)
        b = junta('braco_' + n, (0, 0, 0), raiz); torno('braco', [(2.1, -8), (2.9, -4), (2.7, 0)], esc, b, 8); torno('cotoveleira', [(1.6, -10), (3, -8.4), (2.4, -6.6)], ouro if s < 0 else claro, b, 8)
        k = junta('antebraco_' + n, (0, 0, 0), raiz); torno('braçal', [(2.5, -7.6), (3.3, -5), (2.5, -.6)], aco, k, 8, bevel=.2); torno('punho', [(3.3, -7.6), (3.5, -6.6)], ouro, k, 8); caixa('manopla', (4, 3.8, 3.6), claro, k, (0, 0, -9), .8); caixa('dedos', (2.2, 3.6, 2.4), aco, k, (1.8, 0, -10), .6)
        c = junta('coxa_' + n, (0, 0, 0), raiz); torno('coxote', [(2.9, -8), (3.9, -3), (3.6, .5)], aco, c, 8, bevel=.2); torno('joelheira', [(1.2, -10.4), (3.1, -9), (3.3, -7.4), (1.6, -5.6)], ouro, c, 8, pos=(.9, 0, 0))
        p = junta('canela_' + n, (0, 0, 0), raiz); torno('greva', [(2.6, -6.8), (3.4, -3), (2.8, 0)], aco, p, 8, bevel=.2); placa('greva_frente', [(2.6, -.6), (3.9, -3), (3, -6.8), (1.5, -6.6), (1.5, -.6)], 1.3, brilho, p)
        pe = junta('pe_' + n, (0, 0, 0), raiz); placa('sapato', [(-3.6, 0), (7, 0), (7.4, 1.1), (3.2, 3.4), (2, 4.6), (-3.4, 4.2)], 5, aco, pe, bevel=.7); placa('sapato_ouro', [(3, 3.3), (4.1, 2.7), (4.6, 3.1), (3.3, 4)], 5.2, ouro, pe)
    # capa rasgada, com dobras
    capa = junta('capa', (-4.6, 0, 15.2), tronco); bm = bmesh.new(); random.seed(4); nx, nz = 15, 11; g = []
    for j in range(nz):
        q = j / (nz - 1); ln = []
        for i in range(nx):
            u = i / (nx - 1) * 2 - 1; larg = 7.4 + 7 * q ** .8; rasgo = (0 if j < nz - 1 else [0, 4, 1, 6, 2, 0, 5, 1.5, 3, 7, 0, 4, 1, 5, 0][i])
            ln.append(bm.verts.new((-3.4 * min(1, q * 7) - 9.5 * q ** 1.4 - math.cos(u * math.pi * 3.5) * 1.25 * q + (1 - q) * 2.4 * u * u, u * larg, -29 * q + rasgo)))
        g.append(ln)
    for a, b in zip(g, g[1:]):
        for i in range(nx - 1): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    o = obj('capa_pano', bm, pano, capa); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = .05
    for s in (1, -1): torno('broche', [(1.9, -.5), (1.5, .7)], ouro, tronco, 8, pos=(1.8, 6.6 * s, 14)).rotation_euler = (0, math.radians(50), 0)
    # foice: cabo, lâmina larga e fio em brasa
    f = junta('foice', (0, 0, 0), raiz); tubo('cabo', [(-19, 0, 0), (-6, 0, .4), (10, 0, -.3), (30, 0, 0)], [.85, .95, .95, 1.05], cabo, f, 7)
    for x in (-5, -2.6, 9, 11.4): torno('couro', [(1.35, -.8), (1.35, .8)], couro, f, 7, pos=(x, 0, .2)).rotation_euler = (0, math.pi / 2, 0)
    tubo('ponteira', [(-18, 0, 0), (-20, 0, 0), (-24, 0, 0)], [1.5, 1.7, .1], ouro, f, 6); torno('engaste', [(2, -2.6), (2.4, 0), (1.7, 3.2)], ouro, f, 8, pos=(28.5, 0, 0)).rotation_euler = (0, math.pi / 2, 0); tubo('espigao', [(30, 0, 0), (33, 0, .6), (37, 0, 2.6)], [1.3, .9, .1], lam, f, 6)
    fora = [(25, 2.4), (32, 1.6), (36.5, -5), (37, -12), (34, -20), (28, -27.5), (20, -33)]; dentro = [(20, -33), (25.5, -25.5), (29, -18.5), (30, -11.5), (28.6, -5.5), (25, -2.6)]
    placa('lamina', fora + dentro[1:], 1.5, lam, f, bevel=.45); dd = [(x - 1.5, z + .3) for x, z in dentro]
    placa('fio', dentro + dd[::-1][:-1], .55, fio, f)
    return raiz

def pose(nome='parado'):
    O = bpy.data.objects
    P = {'parado': dict(pe=(6, -5, 0, -7, 6.5, 8), mao_d=(9.5, -6.5, 21), ang=68, tronco=(0, 3, -14), cab=(0, 2, 12), yaw=8),
         'golpe': dict(pe=(11, -6, 0, -11, 7, 0), mao_d=(15, -5, 21), ang=-7, tronco=(0, 20, -22), cab=(0, -16, 18), yaw=-38, giro=-78)}[nome]
    bpy.context.view_layer.update(); O['tronco'].rotation_euler = [math.radians(a) for a in P['tronco']]; O['cabeca'].rotation_euler = [math.radians(a) for a in P['cab']]
    f = O['foice']; f.location = Vector(P['mao_d']) * U; f.rotation_euler = (math.radians(P.get('giro', 0)), -math.radians(P['ang']), math.radians(P['yaw'])); bpy.context.view_layer.update()
    x = f.matrix_world.to_3x3() @ Vector((1, 0, 0)); mao_e = Vector(P['mao_d']) - x * 10.5
    for n, mao in (('d', Vector(P['mao_d'])), ('e', mao_e)):
        s = -1 if n == 'd' else 1; om = (O['ombro_' + n].matrix_world.translation) / U; om = om + Vector((0, 0, -1)); d = (mao - om); alvo = mao - d.normalized() * 1.2
        if (alvo - om).length > 17.2: alvo = om + d.normalized() * 17.2
        c = dobra(om, alvo, 8.5, 9, (-.6, s * .8, -.7)); apontar(O['braco_' + n], om, c); apontar(O['antebraco_' + n], c, alvo)
    for n, i in (('d', 0), ('e', 3)):
        pe = Vector((P['pe'][i], P['pe'][i + 1], 0)); q = Vector((0, pe.y * .55, 16)); torn = pe + Vector((-.6, 0, 3.4)); j = dobra(q, torn, 8, 7, (1, (-.25 if n == 'd' else .3), 0)); apontar(O['coxa_' + n], q, j); apontar(O['canela_' + n], j, torn)
        O['pe_' + n].location = pe * U; O['pe_' + n].rotation_euler = (0, 0, math.radians(-10 if n == 'd' else 24))

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); raizp = os.path.dirname(aqui); previas = os.path.join(raizp, 'previas'); alvo = sys.argv[-1]; limpar(); modelar(); pose('golpe' if alvo == 'golpe' else 'parado')
    if alvo == 'glb':
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(raizp, 'modelos', 'cavaleiro.blend'))
        bpy.ops.export_scene.gltf(filepath=os.path.join(raizp, 'modelos', 'cavaleiro.glb'), export_format='GLB', export_apply=True, export_animations=False)
        dg = bpy.context.evaluated_depsgraph_get(); t = 0
        for o in bpy.data.objects:
            if o.type == 'MESH': m = o.evaluated_get(dg).data; m.calc_loop_triangles(); t += len(m.loop_triangles)
        print('TRI', t, 'OBJ', len(bpy.data.objects))
    else:
        estudio(); cam = {'frente': ((11, -8.5, 4.8), (.4, 0, 2.7), 62, (900, 1000)), 'costas': ((-10, -9, 5.5), (.2, 0, 2.7), 62, (900, 1000)), 'jogo': ((0, -16, 17), (.5, 0, 1.6), 75, (900, 700)), 'golpe': ((9, -13, 8), (1.4, -.6, 1.9), 52, (1100, 900))}[alvo]
        foto(os.path.join(previas, alvo + '.png'), *cam)
