"""Chefes dos círculos. Uso: blender -b --factory-startup --python chefes.py -- glb | ver"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mundo import *

def casco(nome, est, m, pai, folga=0., sobe=0.):
    """casco de barco: est = [(x, meia largura, fundo, borda)]"""
    bm = bmesh.new(); an = []
    for x, w, zb, zt in est: w = max(.4, w - folga); an.append([bm.verts.new(p) for p in ((x, -w, zt), (x, -w * .62, zb + sobe), (x, w * .62, zb + sobe), (x, w, zt))])
    for a, b in zip(an, an[1:]):
        for i in range(3): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    o = obj(nome, bm, m, pai); sd = o.modifiers.new('esp', 'SOLIDIFY'); sd.thickness = .14; return o

def caronte():
    c0 = mat('cr', '#2c4a8c', .9); c1 = mat('cr_l', '#5c90d8', .85); c2 = mat('cr_s', '#182858', .95); mad = mat('mad', '#7a4a34', .9); mad1 = mat('mad_l', '#c08050', .85); mad2 = mat('mad_s', '#4c2838', .95); os_ = mat('osC', '#d8e0d0', .7); br = mat('brC', '#0c1030', 1); ol = mat('olC', '#ff8030', .5, 0, 2); ba = mat('barbaC', '#f0f8ff', .6); esp = mat('espC', '#50f0d0', .4, 0, 1.4); cd = mat('cdC', '#c8a868', .8); cv = mat('cavC', '#f0e8d0', .7)
    b = g('charon_barco'); est = [(-48, 1.4, 15, 25), (-40, 7.5, 5, 17), (-26, 13, 0, 12), (0, 16, -2, 10), (24, 13.5, 0, 12), (38, 8, 6, 18), (49, 1.4, 19, 30)]
    casco('casco', est, mad, b); tubo('quilha', [(x, 0, zb - .6) for x, w, zb, zt in est], [1.6] * 7, mad2, b, 5)
    for s in (1, -1): tubo('borda', [(x, w * s, zt) for x, w, zb, zt in est], [1.7] * 7, mad1, b, 6); tubo('friso', [(x, (w * .84 + .5) * s, zb + (zt - zb) * .5) for x, w, zb, zt in est], [1] * 7, mad1, b, 5)
    for x, w in ((-31, 9), (-14, 13), (18, 13), (31, 9.5)): caixa('banco', (5, w * 2, 1.8), mad1, b, (x, 0, 9 + abs(x) * .08), .3)
    for x, w in ((-34, 9), (-20, 13), (-6, 15), (8, 15), (22, 13)): placa('remendo', [(-1, 0), (1, 0), (1, 8), (-1, 8)], 1, mad2, b, (x, -w * .82, 2)); placa('remendo', [(-1, 0), (1, 0), (1, 8), (-1, 8)], 1, mad2, b, (x, w * .82, 2))
    tubo('proa', [(47, 0, 24), (51, 0, 30), (50, 0, 35)], [2.4, 2.2, 1.6], mad1, b, 6); tubo('popa', [(-46, 0, 20), (-52, 0, 27), (-50, 0, 33), (-45, 0, 32)], [2.4, 2, 1.5, .6], mad1, b, 6)
    bola('caveira', 5, cv, b, (52, 0, 39), (1, .95, 1.05), 1); caixa('cav_q', (4, 5, 3), cv, b, (54, 0, 35), .5)
    for s in (1, -1): caixa('cav_o', (1.4, 2.2, 2.4), br, b, (56.2, 2 * s, 39.4), 0); caixa('cav_l', (1, 1.3, 1.5), esp, b, (56.9, 2 * s, 39.4), 0); tubo('cav_c', [(50, 3.4 * s, 42), (47, 7 * s, 46), (49, 8 * s, 51)], [1.5, 1.1, .1], cv, b, 5)
    t = g('charon_corpo'); torno('manto', [(13, 0), (14.4, 10), (14, 32), (13.4, 46), (11, 54), (5, 59)], c0, t, 12, .8, 1)
    for i in range(12): a = (i + .5) / 12 * 6.2832; l = 6 + i * 5 % 4 * 1.4; o = placa('barra', [(-3.4, 5), (3.4, 5), (2.6, -l * .2), (.4, -l * .6), (-2.8, -l * .3)], .9, c1 if i % 4 == 0 else c0, t); o.rotation_euler = (R(-8), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 10.6, math.sin(a) * 12.8, 0)) * U
    for s in (1, -1):
        for y0, y1, m in ((3.4, 5.5, c1), (8, 12, c2)): tubo('dobra', [(10.4 - y0 * .25, y0 * s, 48), (11.8 - y0 * .3, (y0 + y1) / 2 * s, 24), (12.4 - y1 * .4, y1 * .9 * s, 4)], [1, 1.7, 2], m, t, 5)
        torno('ombro', [(8.6, -6), (7.8, 1), (3, 5.4)], c1, t, 9, pos=(0, 11.5 * s, 50), bevel=.3).rotation_euler = (R(-20 * s), 0, 0)
    torno('corda', [(14.7, 29), (14.7, 31.5)], cd, t, 12, .82, 1.02); tubo('ponta', [(12.6, 4, 30), (14.4, 4.6, 22), (15, 4, 14)], [1, .9, 1.3], cd, t, 5)
    h = g('charon_cabeca'); torno('capuz', [(11, -6), (14, 2), (14.4, 11), (11.6, 20), (6, 27, -3), (2, 32, -7), (.2, 36, -12)], c0, h, 11, 1, .96); torno('fundo', [(7, -4), (10, 4), (9.6, 12), (5, 19)], br, h, 9, pos=(4, 0, 0))
    for s in (1, -1): tubo('aba', [(11, 4 * s, -5), (14.4, 9.6 * s, 3), (13.6, 9.8 * s, 12), (11, 5 * s, 19.4), (9.4, 0, 22.5)], [1.4, 2, 2.1, 1.9, 1.5], c1, h, 6)
    torno('caveira', [(3.6, -3), (5.6, 0), (7.8, 5), (7.8, 10.5), (5, 15)], os_, h, 10, .95, .95, pos=(9, 0, 0)); caixa('testa', (3, 11, 2), os_, h, (15, 0, 10.5), .5); placa('nariz', [(0, 0), (2.6, 0), (.4, 4)], 2, os_, h, (15.6, 0, 3.4))
    for s in (1, -1): caixa('orb', (2, 4, 4.2), br, h, (15.6, 3.5 * s, 7.2), 0); caixa('ol', (1.4, 2, 2.2), ol, h, (16.5, 3.4 * s, 7.2), 0)
    for i in range(5): y = (i - 2) * 2.5; l = 24 - abs(i - 2) * 6; tubo('barba', [(13.8 - abs(y) * .4, y, 1), (17.6 - abs(y) * .3, y * 1.05, -l * .45), (17.4, y * .5, -l)], [2, 2.3, .2], ba, h, 5)
    for s in (1, -1): tubo('bigode', [(15.8, .6 * s, 2.6), (16.6, 4.4 * s, .6), (15.8, 6.6 * s, -4.6)], [1.3, 1.3, .2], ba, h, 5)
    m = g('charon_braco'); torno('m', [(5.4, -13), (5, 0)], c0, m, 8)
    a = g('charon_antebraco'); torno('a', [(8, -10), (4.8, 0)], c0, a, 9); torno('f', [(8.4, -11.4), (8.4, -9.4)], c1, a, 9); torno('osso', [(1.6, -12.6), (1.4, -9)], os_, a, 6); caixa('mao', (4.6, 4.6, 4.4), os_, a, (0, 0, -14), .9)
    for i in range(3): tubo('dedo', [(1.6, (i - 1) * 1.7, -15), (4.2, (i - 1) * 1.8, -16.4), (2.8, (i - 1) * 1.7, -19)], [1, .9, .4], os_, a, 4)
    r = g('charon_remo'); tubo('cabo', [(-34, 0, 0), (0, 0, 0), (50, 0, 0)], [1.8, 1.7, 1.9], mad1, r, 7)
    for x in (-32, -6, 10, 40): torno('faixa', [(2.5, -1.4), (2.5, 1.4)], mad2, r, 7, pos=(x, 0, 0)).rotation_euler = (0, R(90), 0)
    placa('pa', [(42, 4), (54, 7.4), (68, 7.8), (75, 0), (68, -7.8), (54, -7.4), (42, -4)], 1.8, esp, r, bevel=.5); placa('nervo', [(42, .9), (70, .6), (70, -.6), (42, -.9)], 3, mad1, r)

def minos():
    c0 = mat('mi', '#5a68b8', .75); c1 = mat('mi_l', '#98b0f0', .7); c2 = mat('mi_s', '#38407c', .85); vm = mat('miS', '#b82858', .85); ou = mat('ouM', '#ffd050', .35, .4); ou2 = mat('ouM2', '#ffb030', .4, .4); rb = mat('rubi', '#ff4868', .4, 0, 1); bb = mat('bbM', '#f0f0ff', .6); bb2 = mat('bbM2', '#b8c0e8', .7); ol = mat('olM', '#ffff50', .5, 0, 2); br = mat('brM', '#401040', 1); v0 = mat('cob', '#48b878', .7); v1 = mat('cob_s', '#2c8c68', .75); vp = mat('cob_l', '#d0ff90', .6)
    t = g('minos_tronco'); torno('ventre', [(12, -4), (13, 1), (12.6, 9), (14.5, 15)], c0, t, 11, .8, 1); torno('peito', [(13.6, 12), (18.4, 19), (21, 28), (19, 34), (9, 39)], c0, t, 12, .72, 1.06)
    for s in (1, -1):
        o = caixa('peitoral', (5, 14, 10.5), c1, t, (11.6, 7.4 * s, 25.5), 1.6); o.rotation_euler = (0, R(-10), R(14 * s))
        for i in range(3): caixa('abd', (3, 5.4, 3.6), c1 if i == 0 else c0, t, (10.6, 3.2 * s, 14 - i * 4.6), .8)
        bola('ombro', 8.6, c0, t, (0, 20.5 * s, 31), (1, .95, 1), 1); torno('ombreira', [(9.6, 0), (8.8, 4), (4, 7.6)], ou, t, 9, pos=(0, 21 * s, 31.4), bevel=.4).rotation_euler = (R(-28 * s), 0, 0)
    torno('colar', [(15, 32.6), (13, 36), (9, 38)], ou, t, 12, .8, 1.05); bola('gema', 3, rb, t, (12.4, 0, 32), (.7, 1, 1), 1)
    torno('cinto', [(13.9, -3.4), (14, 1.4)], ou, t, 11, .84, 1.02); bola('fivela', 4.2, rb, t, (11.4, 0, -1), (.6, 1, 1), 1)
    for i in range(11): a = (i + .5) / 11 * 6.2832; l = 15 + (i * 3 % 4) * 2; o = placa('saia', [(-4, 2), (4, 2), (5, -l * .7), (.6, -l), (-4.8, -l * .8)], 1, vm, t); o.rotation_euler = (R(-11), 0, a + math.pi / 2); o.location = Vector((math.cos(a) * 11, math.sin(a) * 13.4, -3)) * U
    placa('avental', [(-4, 0), (4, 0), (5, -17), (0, -21), (-5, -17)], 1.2, ou2, t, (13, 0, -3)).rotation_euler = (0, R(-10), R(90))
    h = g('minos_cabeca'); torno('cab', [(6, -4), (9, 0), (10.6, 6), (10, 12), (6, 16)], c0, h, 11, 1, .96); caixa('testa', (4, 15, 2.6), c1, h, (8.6, 0, 10), .8); placa('nariz', [(0, 0), (3.6, 0), (.6, 6)], 3, c1, h, (9.4, 0, 3.4))
    for s in (1, -1): caixa('orb', (2, 4.4, 3.2), br, h, (9.2, 4.2 * s, 7.4), 0); caixa('ol', (1.6, 3, 1.8), ol, h, (10, 4.1 * s, 7.4), 0); placa('orelha', [(-2, -2), (2, -2), (-4, 5)], 1.6, c0, h, (-1, 10.6 * s, 6))
    caixa('boca', (2, 5, 1.6), br, h, (10.4, 0, .9), 0)
    for i in range(7): y = (i - 3) * 2.9; l = 27 - abs(i - 3) * 4.6; tubo('barba', [(9.4 - abs(y) * .55, y, 1.5 if i != 3 else -.5), (13 - abs(y) * .5, y * 1.05, -l * .45), (13.4 - abs(y) * .2, y * .4, -l)], [2.6, 3, .2], bb2 if i % 2 else bb, h, 5)
    for s in (1, -1): tubo('bigode', [(11.6, .5 * s, 3), (12.4, 5 * s, 1.6), (10.6, 9 * s, -4)], [1.6, 1.7, .2], bb, h, 5); tubo('lado', [(2, 9.6 * s, 8), (2.4, 10.6 * s, 1), (4, 9 * s, -6)], [2.4, 2.8, .4], bb2, h, 5)
    torno('coroa', [(11.4, 12), (12, 17)], ou2, h, 12, 1, .98, bevel=.3); torno('coroa_t', [(10.6, 15), (7, 19), (1, 20)], vm, h, 10)
    for i in range(8): a = i / 8 * 6.2832; l = 11 if i % 2 == 0 else 7; tubo('pico', [(math.cos(a) * 11.2, math.sin(a) * 11, 16), (math.cos(a) * 12.6, math.sin(a) * 12.4, 17 + l)], [2.6, .15], ou, h, 4)
    bola('joia', 2, rb, h, (12, 0, 14.6), (.6, 1, 1), 0)
    m = g('minos_braco'); torno('m', [(5.4, -19), (7.2, -10), (7, -2), (5, 2)], c0, m, 9)
    a = g('minos_antebraco'); torno('a', [(4.6, -17), (6.6, -7), (5.2, 0)], c1, a, 9); torno('pulso', [(6.6, -17.4), (7.6, -10.4)], ou, a, 9, bevel=.3); caixa('punho', (11, 11.5, 11), c0, a, (0, 0, -22), 2.4)
    for i in range(4): caixa('no', (3, 2.5, 4.6), c1, a, (4.8, (i - 1.5) * 2.8, -23.4), .7)
    x = g('minos_coxa'); torno('x', [(6, -15), (8.2, -6), (7.6, 2)], c0, x, 9)
    k = g('minos_canela'); torno('k', [(4.8, -13), (6.8, -4), (6, 1)], c0, k, 9); torno('greva', [(5.8, -12.4), (7.4, -5.4)], ou, k, 9); caixa('pe', (16, 10, 5), c2, k, (3, 0, -14), 1.4)
    for n, m_ in (('minos_anel_a', v0), ('minos_anel_b', v1)): a = g(n); torno('anel', [(3, -5), (5.4, -2.5), (5.8, 1), (4, 4.6)], m_, a, 8).rotation_euler = (0, R(90), 0); placa('crista', [(-2.5, 4.6), (2.6, 4.6), (-3, 8)], 1, vp, a)
    p = g('minos_ponta'); tubo('ferrao', [(0, 0, 0), (-7, 0, 1), (-15, 0, 6)], [3, 3.6, .2], vp, p, 6)

def cerbero():
    c0 = mat('ce', '#b83048', .8); c1 = mat('ce_l', '#f07868', .75); c2 = mat('ce_s', '#6c1840', .9); es = mat('esC', '#5a1040', .85); un = mat('unC', '#fff0c0', .6); nz = mat('nzC', '#200818', .5); bo = mat('boC', '#580c20', .9); li = mat('liC', '#ff6080', .6); ou = mat('ouC', '#ffd050', .35, .4); ve = mat('veC', '#c8ff50', .5, 0, .6)
    t = g('cerberus_corpo'); bm = None; pts = [(-36, 0, -1), (-29, 0, 1), (-18, 0, 1), (-3, 0, -1), (10, 0, 1), (21, 0, 4), (29, 0, 6)]
    tubo('dorso', pts, [6, 13.6, 15.6, 12.6, 17, 17.6, 10], c0, t, 10); tubo('ventre', [(-22, 0, -8), (-2, 0, -7.6), (17, 0, -8)], [7, 7.5, 9], c1, t, 8)
    for s in (1, -1): bola('ancas', 11.5, c0, t, (-23, 9 * s, -2), (1, .8, 1.15), 1); bola('espaduas', 12.5, c0, t, (18, 10.5 * s, 0), (1, .8, 1.15), 1)
    for s in (1, -1):
        for i in range(3): tubo('costela', [(-5 + i * 5, 9 * s, 8), (-4 + i * 5, 13.6 * s, 1), (-5 + i * 5, 10 * s, -7)], [.9, 1.5, .8], c2, t, 4)
    for i in range(8): x = -30 + i * 7; l = 9 + (i % 2) * 5; z = (12, 15, 15.4, 13, 12.6, 16, 18, 18)[i]; tubo('espinho', [(x + 2, 0, z - 2), (x - 3, 0, z + l)], [4, .2], es, t, 5)
    for i, (k0, k1, olho) in enumerate((('#b83048', '#f07868', '#ffd050'), ('#d04840', '#ff9870', '#ffff50'), ('#8a2450', '#d05878', '#80ff60'))):
        a0 = mat('cb%d' % i, k0, .8); a1 = mat('cbl%d' % i, k1, .75); ol = mat('cbo%d' % i, olho, .5, 0, 2.2); n = str(i + 1)
        p = g('cerberus_pescoco' + n); torno('pes', [(8.6, -20), (10.4, -9), (12.4, 0)], a0, p, 9); torno('coleira', [(10.3, -16.6), (10.8, -12.4)], ou, p, 9)
        for j in range(7): a = j / 7 * 6.2832; tubo('cravo', [(math.cos(a) * 10, math.sin(a) * 10, -14.5), (math.cos(a) * 15, math.sin(a) * 15, -14.5)], [1.8, .1], ou, p, 4)
        h = g('cerberus_cabeca' + n); torno('cr', [(6, -8), (10, -3), (10.4, 3), (6.4, 8)], a0, h, 9, 1, .95); tubo('fo', [(3, 0, 1.4), (13, 0, 0), (21, 0, -.6), (23, 0, -.8)], [8.4, 6.6, 5.6, 4], a0, h, 8); tubo('fo_l', [(4, 0, 6.6), (13, 0, 4.4), (20, 0, 3.4)], [3.6, 3, 2.2], a1, h, 6); caixa('nz', (4, 5.4, 3.4), nz, h, (23, 0, 2.2), .9)
        for s in (1, -1):
            tubo('sob', [(5.4, 7.4 * s, 7.6), (11.6, 3.4 * s, 5.8)], [2.4, 1.6], a1, h, 5); o = caixa('ol', (4, 1.8, 2.5), ol, h, (9, 6.3 * s, 4), 0); o.rotation_euler = (0, 0, R(-22 * s)); placa('or', [(-4, 0), (4, 0), (-3, 15)], 2.4, a0, h, (-2.6, 6.6 * s, 5)).rotation_euler = (R(-16 * s), R(-10), 0); placa('or_i', [(-2, 0), (2.6, 0), (-2, 10)], 2.8, a1, h, (-1.8, 6.5 * s, 5.4)).rotation_euler = (R(-16 * s), R(-10), 0)
            for j in range(4): tubo('dente', [(10 + j * 3.8, (5.6 - j * .5) * s, -3.6), (10.6 + j * 3.8, (5.7 - j * .5) * s, -9.4 if j in (3, 0) else -7.4)], [1.5, .1], un, h, 4)
            tubo('juba', [(-5, 7 * s, 0), (-10, 9 * s, -1), (-16, 10 * s, 2)], [4, 3, .2], es, h, 5)
        q = g('cerberus_boca' + n); tubo('mq', [(-3, 0, -1), (8, 0, -2), (17, 0, -1.4)], [6, 5, 3], a0, q, 7); caixa('go', (14, 7, 2), bo, q, (6, 0, 2.2), .4); tubo('lin', [(2, 0, 3.4), (11, 0, 3.6), (17.6, 0, 1.6), (19, 0, -3)], [2, 2.4, 2, .8], li, q, 6)
        for s in (1, -1):
            for j in range(3): tubo('db', [(7 + j * 4, (4.6 - j * .8) * s, 1), (7.4 + j * 4, (4.7 - j * .8) * s, 5.4)], [1.3, .1], un, q, 4)
    x = g('cerberus_coxa'); torno('x', [(5, -15), (7.4, -6), (7, 2)], c0, x, 8)
    k = g('cerberus_pata'); torno('k', [(4.4, -12), (5.2, 0)], c0, k, 8); caixa('pe', (13, 11, 5.4), c0, k, (2.4, 0, -12), 1.6)
    for s in (-1, 0, 1): tubo('un', [(8, 3.4 * s, -12), (12, 3.6 * s, -14)], [1.6, .15], un, k, 4)
    r = g('cerberus_rabo'); tubo('ra', [(2, 0, -2), (-8, 0, 2), (-16, 0, 10), (-18, 0, 19), (-24, 0, 24)], [4.6, 4, 3.4, 3, 3.4], c0, r, 7); bola('rc', 4.4, c2, r, (-27, 0, 25), (1.4, 1.1, .8), 1)
    for s in (1, -1): caixa('ro', (1.6, 1, 1.6), ve, r, (-30, 3 * s, 26.6), 0); tubo('rl', [(-32, 0, 24.6), (-36, .6 * s, 24.2), (-39, 2 * s, 25)], [.6, .5, .1], ve, r, 4)

def montar():
    O = bpy.data.objects; feitos = []
    def copia(n, p, rot=(0, 0, 0), esc=(1, 1, 1)):
        e = bpy.data.objects.new(n + '_c', None); bpy.context.scene.collection.objects.link(e); feitos.append(e)
        for c in list(O[n].children): k = c.copy(); bpy.context.scene.collection.objects.link(k); k.parent = e; feitos.append(k)
        tr(e, rot, p, esc); return e
    def membro(n1, n2, a, b, l1, l2, polo):
        m = dobra(a, b, l1, l2, polo); e = copia(n1, a); apontar(e, a, m); e = copia(n2, a); apontar(e, m, b)
    base = list(bpy.data.objects); qual = sys.argv[-2]
    if qual == 'charon':
        copia('charon_barco', (0, 0, 2)); copia('charon_corpo', (-4, 0, 12)); copia('charon_cabeca', (-2, 0, 69)); copia('charon_remo', (17, -15, 50), (0, -62, 0))
        membro('charon_braco', 'charon_antebraco', (-4, -13, 62), (17, -15, 50), 13, 14, (-.3, -.6, -1)); membro('charon_braco', 'charon_antebraco', (-4, 13, 62), (15, 4, 40), 13, 14, (-.3, .6, -1))
    if qual == 'minos':
        copia('minos_tronco', (0, 0, 34)); copia('minos_cabeca', (4, 0, 75))
        for s in (1, -1): membro('minos_braco', 'minos_antebraco', (0, 21 * s, 64), (20, 25 * s, 40), 19, 21, (-.4, .5 * s, -1)); membro('minos_coxa', 'minos_canela', (0, 7.5 * s, 30), (3 * s, 9 * s, 16.4 - 14), 15, 14, (1, 0, 0))
        for i in range(16): a = math.pi + i * .09; r = 9 + i * 4; k = 1.35 - i * .06; copia('minos_anel_b' if i % 2 else 'minos_anel_a', (math.cos(a) * r, math.sin(a) * r, 15 - i * .7), (0, 0, math.degrees(a) + 180), (k, k, k))
    if qual == 'cerberus':
        copia('cerberus_corpo', (0, 0, 38)); copia('cerberus_rabo', (-34, 0, 38))
        for n, (x, y, z), yw in (('1', (38, 0, 63), 0), ('2', (36, -21, 48), -18), ('3', (36, 21, 52), 18)):
            e = copia('cerberus_pescoco' + n, (22, y * .5, 44)); apontar(e, (20, y * .45, 42), (x - 5, y * .95, z - 2)); copia('cerberus_cabeca' + n, (x, y, z), (0, 0, yw)); copia('cerberus_boca' + n, (x + 3 * math.cos(R(yw)), y + 3 * math.sin(R(yw)), z - 6), (0, 16, yw))
        for x in (-23, 19):
            for s in (1, -1): membro('cerberus_coxa', 'cerberus_pata', (x, 11 * s, 31), (x + 2 * s, 12 * s, 14.6 - 12), 15, 14, (-1 if x < 0 else 1, 0, 0))
    for o in base: o.hide_render = True
    for o in feitos: o.hide_render = False

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); rz = os.path.dirname(aqui); alvo = sys.argv[-1]; limpar(); caronte(); minos(); cerbero()
    if alvo == 'glb': bpy.ops.wm.save_as_mainfile(filepath=os.path.join(rz, 'modelos', 'chefes.blend')); bpy.ops.export_scene.gltf(filepath=os.path.join(rz, 'modelos', 'chefes.glb'), export_format='GLB', export_apply=True, export_animations=False)
    else: montar(); estudio(); foto(os.path.join(rz, 'previas', 'chefe_' + sys.argv[-2] + '.png'), (20, -17, 13), (.3, 0, 4.6), 52, (950, 850))
