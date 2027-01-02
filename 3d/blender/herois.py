"""Ceifador e Exilada, com as mesmas juntas do cavaleiro. Uso: ... herois.py -- ceifador|exilada glb|ver"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
import cavaleiro
R = math.radians

def bola(nome, r, m, pai, pos=(0, 0, 0), esc=(1, 1, 1), n=1):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=n, radius=r)
    for v in bm.verts: v.co = Vector((v.co.x * esc[0], v.co.y * esc[1], v.co.z * esc[2]))
    return obj(nome, bm, m, pai, 0, pos)

def foice(raiz, cabo, cabo1, lam, fio, met, k=1.):
    f = junta('foice', (0, 0, 0), raiz); tubo('cabo', [(-19, 0, 0), (-6, 0, .5), (10, 0, -.4), (30, 0, 0)], [.8, .9, .9, 1], cabo, f, 7)
    for x in (-5, -2.6, 9, 11.4): torno('faixa', [(1.3, -.8), (1.3, .8)], cabo1, f, 7, pos=(x, 0, .2)).rotation_euler = (0, math.pi / 2, 0)
    tubo('ponteira', [(-18, 0, 0), (-20, 0, 0), (-23, 0, 0)], [1.4, 1.5, .1], fio, f, 6); torno('engaste', [(1.8, -2.4), (2.2, 0), (1.6, 3)], met, f, 8, pos=(28.5, 0, 0)).rotation_euler = (0, math.pi / 2, 0)
    fora = [(25, 2.2), (32, 1.4), (35.5, -5), (35.6, -12), (32.6, -20), (27, -27), (19, -33)]; den = [(19, -33), (25, -25), (28.4, -18), (29.4, -11.5), (28.2, -5.5), (25, -2.4)]; fora = [(x, z * (k if z < 0 else 1)) for x, z in fora]; den = [(x, z * k) for x, z in den]
    placa('lamina', fora + den[1:], 1.3, lam, f, bevel=.4); dd = [(x - 1.6, z + .3) for x, z in den]; placa('fio', den + dd[::-1][:-1], .55, fio, f)

def pano(nome, pai, m, nx, nz, topo, base, comp, curva, rasgos, dob=1.2, esp=.05, abre=0.):
    bm = bmesh.new(); gr = []
    for j in range(nz):
        q = j / (nz - 1); ln = []
        for i in range(nx):
            u = i / (nx - 1) * 2 - 1; r = rasgos[i % len(rasgos)] if j == nz - 1 else 0
            ln.append(bm.verts.new((-2 * min(1, q * 7) - curva * q ** 1.4 - math.cos(u * math.pi * 3) * dob * q + (1 - q) * 2.4 * u * u, u * (topo + (base - topo) * q ** .8) + (abre * q * (1 if u > 0 else -1)), -comp * q + r)))
        gr.append(ln)
    for a, b in zip(gr, gr[1:]):
        for i in range(nx - 1):
            if abre and i == nx // 2 - (nx % 2 == 0): continue
            bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    o = obj(nome, bm, m, pai); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = esp

def esqueleto_juntas(nome, lombro=6.4):
    raiz = junta(nome, (0, 0, 0)); q = junta('quadril', (0, 0, 16), raiz); t = junta('tronco', (0, 0, 2), q); c = junta('cabeca', (.5, 0, 15), t); J = {}
    for s, n in ((1, 'e'), (-1, 'd')):
        J['ombro_' + n] = junta('ombro_' + n, (0, lombro * s, 11.6), t)
        for k in ('braco_', 'antebraco_', 'coxa_', 'canela_', 'pe_'): J[k + n] = junta(k + n, (0, 0, 0), raiz)
    return raiz, q, t, c, J

def ceifador():
    m0 = mat('manto', '#2c2450', .9); m1 = mat('manto_l', '#54468c', .85); m2 = mat('manto_s', '#1e1836', .95); mg = mat('manga', '#443874', .85); os_ = mat('ossoC', '#ece0c4', .7); os2 = mat('ossoC2', '#8c8068', .8); br = mat('breuC', '#0c0818', 1); esp = mat('espectro', '#30f0c8', .5, 0, 1.5); cd = mat('corda', '#a08850', .7)
    raiz, q, t, c, J = esqueleto_juntas('ceifador')
    torno('bacia', [(5, -3), (6.2, 0), (5.4, 3)], m0, q, 9, .82, 1); torno('cordao', [(6.3, 1.2), (6.3, 2.8)], cd, q, 9, .84, 1)
    for i in range(3): bola('conta', 1.1, cd, q, (5.4, -2.6 + i * 2.6, .2 - (i % 2)), n=0)
    for i in range(10): a = (i + .5) / 10 * 6.2832; l = (12, 8.5, 13.5, 10)[i % 4]; o = placa('tira', [(-2.5, 0), (2.5, 0), (2.9, -l * .6), (.6, -l), (-2.6, -l * .72)], .8, m0 if i % 3 else m1, q); o.rotation_euler = (R(-13), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 5, math.sin(a) * 6, 1)) * U
    torno('dorso', [(5, 0), (5.2, 5), (6.6, 10.5), (5.4, 13.6), (3, 15)], m0, t, 10, .78, 1); torno('vazio', [(3.4, 1.4), (4.4, 6), (5, 10.6), (3, 13)], br, t, 9, .7, .8, pos=(1.9, 0, 0))
    for i in range(4): torno('costela', [(3.2 + i * .45, 1.9 + i * 2.7), (3.6 + i * .45, 2.6 + i * 2.7), (3.3 + i * .45, 3.3 + i * 2.7)], os_, t, 9, .86, .95, pos=(2.1, 0, 0))
    tubo('esterno', [(5.2, 0, 2), (6.6, 0, 7), (6.9, 0, 12)], [.7, .8, .8], os2, t, 5); bola('alma', 1.9, esp, t, (6.3, 0, 7.2), (.8, 1, 1.1), 1)
    for s in (1, -1): placa('gola', [(-3.4, 15.4), (3.6, 14.4), (5.6, 2), (3.4, 1)], 1.6, m1, t, (1, 4.9 * s, 0)).rotation_euler = (R(-7 * s), 0, R(-14 * s))
    # capuz pontudo
    torno('capuz', [(5.4, -3), (7, 1), (7.2, 6), (5.6, 10.4), (3, 14, -2), (1.3, 17.6, -5.4), (.2, 21, -9)], m0, c, 10, 1, .98); torno('fundo', [(4, -2), (5.6, 2), (5.4, 6.4), (3, 9.4)], br, c, 9, 1, .88, pos=(1.9, 0, 0))
    for s in (1, -1): tubo('borda', [(5.4, 2 * s, -2.4), (7, 5 * s, 1.4), (6.7, 5.2 * s, 6), (5.4, 2.6 * s, 9.8), (4.4, 0, 11.4)], [.8, 1, 1.1, 1, .8], m1, c, 5)
    torno('caveira', [(2, -2.4), (3, -.8), (4.3, 2), (4.3, 5), (2.8, 7.4)], os_, c, 9, .95, .95, pos=(5.1, 0, .2)); caixa('dentes', (1.2, 3.8, 1.7), os2, c, (7.7, 0, -1.3), 0)
    for s in (1, -1): caixa('orb', (1.4, 2.2, 2.7), br, c, (8.7, 1.9 * s, 3.3), 0); caixa('olho', (1, 1.2, 1.5), esp, c, (9.3, 1.9 * s, 3.2), 0)
    caixa('nariz', (1, 1, 1.2), br, c, (9.2, 0, 1.2), 0)
    for n, s in (('e', 1), ('d', -1)):
        torno('ombro', [(4.7, -3.2), (4.2, 0), (1.6, 2.8)], mg, J['ombro_' + n], 8, bevel=.2); tubo('ponta', [(-1, 1.4 * s, 1), (-2, 4 * s, 3), (-4, 6.4 * s, 6)], [1.8, 1.1, .1], m1, J['ombro_' + n], 5)
        torno('b', [(2.6, -8.4), (2.7, 0)], m0, J['braco_' + n], 7); a = J['antebraco_' + n]; torno('manga', [(4.2, -6.6), (2.5, 0)], mg, a, 8); torno('barra', [(4.4, -7.3), (4.4, -6.3)], m1, a, 8); torno('osso', [(1, -8.4), (.8, -6)], os_, a, 6); caixa('mao', (2.9, 2.8, 2.6), os_, a, (0, 0, -9), .6)
        for i in range(3): tubo('dedo', [(1, (i - 1) * 1, -9.6), (2.5, (i - 1) * 1.1, -10.6), (1.6, (i - 1), -12)], [.55, .5, .3], os_, a, 4)
        torno('x', [(1.9, -8), (2.7, 0)], m0, J['coxa_' + n], 7); torno('k', [(1.1, -6.8), (.9, -3), (1.4, 0)], os_, J['canela_' + n], 6); p = J['pe_' + n]; placa('pe', [(-2.8, 0), (2.4, 0), (2.2, 2), (-1, 3.6), (-2.8, 3)], 3, os_, p)
        for i in range(3): tubo('dd', [(1.8, (i - 1) * 1.3, 1), (6, (i - 1) * 1.9, .7)], [.8, .4], os_ if i != 1 else os2, p, 4)
    pano('capa_pano', junta('capa', (-3.6, 0, 14), t), m2, 15, 11, 6.6, 15, 29, 9, [0, 5, 1, 8, 2, 0, 6, 2, 4, 9, 0, 5, 1, 6, 0])
    foice(raiz, mat('caboC', '#3c3040', .8), mat('caboC2', '#8c7c94', .7), mat('lamC', '#5a5480', .3, .6), esp, os_, 1.06); return raiz

def exilada():
    c0 = mat('casaco', '#26304c', .8); c1 = mat('casaco_l', '#5c78a8', .7); cm = mat('casaco_m', '#3c4c74', .75); cs = mat('casaco_s', '#1c2238', .9); pe_ = mat('pele', '#f0bc98', .7); pe2 = mat('pele_s', '#c89478', .8); cb = mat('cabelo', '#e8ecff', .5); cb1 = mat('cabelo_s', '#a8b0e0', .6); ac = mat('cachecol', '#ff3c6c', .8); ve = mat('colete', '#8c1c3c', .8); ou = mat('ouroE', '#ffd070', .4, .4); ct = mat('couroE', '#6c3424', .8); ct2 = mat('couroE2', '#4c2418', .85); br = mat('breuE', '#2a1030', 1); ol = mat('olhoE', '#ffd050', .5, 0, 1.5); p1 = mat('pena', '#9a88c4', .8); p2 = mat('pena_s', '#6a5890', .85); ca = mat('calca', '#302c48', .9); fita = mat('fita', '#3c2c50', .9)
    raiz, q, t, c, J = esqueleto_juntas('exilada', 5.8)
    torno('bacia', [(4.8, -3.4), (5.9, 0), (4.6, 3.4)], ca, q, 9, .8, 1); torno('cinto', [(5.4, 1.8), (5.4, 3.5)], ct, q, 9, .84, 1); caixa('fivela', (1.2, 3, 2.4), ou, q, (4.7, 0, 2.6), .3)
    for s in (1, -1): placa('aba_f', [(-2.8, 0), (2.6, 0), (4.2, -10.5), (-3, -12)], .8, c0, q, (3.3, 4 * s, 1.6)).rotation_euler = (0, R(-9), R(90 - 48 * s)); placa('aba_l', [(-3, 0), (3, 0), (4, -12), (-4, -13)], .8, cs, q, (-.6, 5.2 * s, 1.6)).rotation_euler = (R(9 * s), 0, 0)
    torno('casaco', [(4.5, 0), (4.3, 3), (5.9, 8.6), (5.6, 11.6), (3, 14)], c0, t, 10, .78, 1); torno('colete', [(3.5, .6), (3.6, 3), (4.9, 8.4), (3, 12)], ve, t, 8, .72, .66, pos=(1.5, 0, 0))
    for i in range(4): bola('botao', .7, ou, t, (4.4 + i * .28 - (i == 3) * .5, 0, 2 + i * 2.6), n=0)
    for s in (1, -1): placa('lapela', [(-1.5, 12.6), (2.4, 12), (1.6, 1), (.2, 1)], .7, c1, t, (3.6, 2.7 * s, 0)).rotation_euler = (0, R(6), R(90 - 30 * s))
    torno('cachecol', [(3.6, 11.6), (5.3, 12.8), (5, 15), (3.4, 15.8)], ac, t, 9, .95, 1); torno('pescoco', [(2, 13), (2, 17)], pe2, t, 7)
    # rosto, franja e faixa
    torno('rosto', [(2.2, -1.6), (4.2, .4), (5.4, 3.6), (5.3, 7), (3.4, 9.6)], pe_, c, 10, 1, .92); caixa('nariz', (1, 1, 1.4), pe_, c, (5.5, 0, 2.8), .2); caixa('boca', (.6, 2.2, .6), mat('bocaE', '#c07868', .8), c, (4.9, 0, .7), 0)
    for s in (1, -1): caixa('olho', (.8, 1.9, 2), br, c, (5.1, 2 * s, 4.2), 0); caixa('iris', (.7, 1, 1.1), ol, c, (5.45, 1.9 * s, 4.1), 0)
    torno('cabelo_t', [(6.1, 5.8), (6.4, 8), (4.9, 11), (2, 12.6)], cb, c, 10, 1, 1); torno('cabelo_n', [(4.4, -3), (5.8, 1), (6, 6.4)], cb, c, 9, .8, 1.02, pos=(-2, 0, 0)); torno('faixa', [(6.55, 6.5), (6.6, 7.7)], fita, c, 10, 1, 1); torno('joia', [(.2, -1.9), (1.7, 0), (.2, 1.9)], ac, c, 6, pos=(6.7, 0, 7.2))
    for s, k in ((1, 1), (-1, 1), (1, .5), (-1, .45)): tubo('mecha', [(4.2, 4.4 * s * k, 9.4), (5.9, 5 * s * k, 7.2), (5.2 if k < 1 else 3.6, (5.9 if k == 1 else 3.4) * s, 5.4 if k < 1 else 0), ((4.9, 2.6 * s, 5) if k < 1 else (3, 5.4 * s, -4.4))], [1, 1.5, 1.2, .1], cb if k == 1 else cb1, c, 5)
    pano('cab_pano', junta('cabelo', (-2.6, 0, 7), c), cb, 9, 8, 5, 6.5, 25, 7, [0, 5, 0, 7, 1, 6, 0, 4, 0], 1, .14)
    pano('cac_pano', junta('echarpe', (-3.6, 2.6, 13), t), ac, 4, 8, 1.8, 2.6, 24, 11, [0, 4, 1, 5], .5, .07)
    pano('capa_pano', junta('capa', (-2.6, 0, 1.5), t), c0, 12, 8, 5.4, 9.5, 18, 5, [0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0], .8, .07, 1.4)
    # asa partida: só um lado, com penas caídas
    a = junta('asa', (-4, 2.6, 11), t); tubo('osso', [(0, 0, 0), (-5, 3, 9), (-9, 7, 11)], [1.3, 1.1, .6], mat('ossoE', '#c8b8e8', .7), a, 5)
    for i in range(6): k = i / 5; b0 = Vector((-1.5 - k * 7, 1 + k * 5.5, 3 + k * 8)); d = Vector((-.75 - k * .25, .35 + k * .3, -.75 + k * .55)).normalized(); l = 11 + i * 1.8; tubo('pena', [b0, b0 + d * l * .5, b0 + d * l], [1.3, 2.1, .2], p1 if i % 2 else p2, a, 4)
    tubo('toco', [(0, -5, 0), (-3, -6, 4), (-5, -7.4, 5)], [1.3, 1, .5], mat('ossoE', '#c8b8e8'), a, 5)
    for n, s in (('e', 1), ('d', -1)):
        o = J['ombro_' + n]; torno('ombro', [(3.5, -2.4), (3.4, 0), (1.6, 2.2)], cm, o, 8); torno('galao', [(3.7, -2.8), (3.7, -2)], ou, o, 8)
        torno('b', [(1.9, -8.4), (2.3, 0)], c0, J['braco_' + n], 7); f = J['antebraco_' + n]; torno('f', [(2, -6.6), (2.2, 0)], c0, f, 7); torno('punho', [(2.6, -7.4), (2.5, -5.4)], ct, f, 7); torno('pg', [(2.7, -5.6), (2.7, -5)], ou, f, 7); caixa('mao', (2.8, 2.6, 3), pe_, f, (0, 0, -9), .7)
        torno('x', [(2.1, -8), (2.9, 0)], ca, J['coxa_' + n], 7); k = J['canela_' + n]; torno('bota', [(2.1, -7), (2.6, -2.4), (2.4, 0)], ct, k, 7); torno('bg', [(2.8, -1.2), (2.8, -.3)], ou, k, 7); placa('pe', [(-2.6, 0), (4.8, 0), (5, 1.2), (2, 2.8), (1.4, 4.4), (-2.6, 4.2)], 3.6, ct2, J['pe_' + n], bevel=.4)
    foice(raiz, mat('caboE', '#5c2c3c', .7), mat('caboE2', '#c06c70', .7), mat('lamE', '#b8c4f0', .25, .5), mat('fioE', '#ffffff', .3, 0, .9), ou); return raiz

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); rz = os.path.dirname(aqui); quem, alvo = sys.argv[-2:]; limpar(); globals()[quem](); cavaleiro.pose('parado')
    if alvo == 'glb': bpy.ops.wm.save_as_mainfile(filepath=os.path.join(rz, 'modelos', quem + '.blend')); bpy.ops.export_scene.gltf(filepath=os.path.join(rz, 'modelos', quem + '.glb'), export_format='GLB', export_apply=True, export_animations=False)
    else:
        estudio(); foto(os.path.join(rz, 'previas', quem + '.png'), (11, -8.5, 4.8), (.4, 0, 2.5), 58, (800, 900)); foto(os.path.join(rz, 'previas', quem + '_costas.png'), (-10, -9, 5.5), (.2, 0, 2.5), 58, (800, 900))
