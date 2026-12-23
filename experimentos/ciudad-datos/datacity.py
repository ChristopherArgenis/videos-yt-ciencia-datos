"""DATACITY - «Big Data» como ciudad: torres de vidrio con ventanas que son datos, una torre núcleo con un haz al cielo,
arcos de red entre azoteas, paquetes de luz por las calles y una nube de datos (cubos) sobre el núcleo.
Escala real en metros. +Y = avenida hacia el fondo, +Z = arriba. Todo determinista (rng con semilla)."""
from lib.core import *
from assets import kit_roof as K
import bpy

HERO = (0.0, 760.0)            # torre núcleo, cierra la avenida
HERO_H = 420.0
AV = 16.0                      # media anchura de la avenida
CYAN, AMBER, MAG = (.25, .85, 1.0), (1.0, .62, .25), (.85, .35, 1.0)

# ------------------------------------------------------------------ materiales propios (nodos de Blender)
def _emit(name, col, s):
    m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; N.clear()
    e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = s
    o = N.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(e.outputs[0], o.inputs[0]); return m

def _glass(name, tint, lit=.84, bay=3.0, storey=4.0, band=.975):
    """Muro cortina: celdas de bay x storey; cada celda tiene su número al azar (ruido blanco de su índice) y decide si está
    encendida. Algunas plantas enteras son 'de servidores' (franja cian). Todo en el shader: la torre es una caja."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; N = t.nodes; L = t.links.new; N.clear()
    geo = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); L(geo.outputs['Position'], sp.inputs[0])
    sn = N.new('ShaderNodeSeparateXYZ'); L(geo.outputs['Normal'], sn.inputs[0])
    def M(op, a, b=None, c=None):
        n = N.new('ShaderNodeMath'); n.operation = op
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L(v, n.inputs[i])
        return n.outputs[0]
    # u = coordenada horizontal sobre la cara (x en caras que miran a ±Y, y en caras que miran a ±X)
    u = M('ADD', M('MULTIPLY', sp.outputs[0], M('ABSOLUTE', sn.outputs[1])), M('MULTIPLY', sp.outputs[1], M('ABSOLUTE', sn.outputs[0])))
    z = sp.outputs[2]; cu = M('FLOOR', M('DIVIDE', u, bay)); cz = M('FLOOR', M('DIVIDE', z, storey))
    fu = M('FRACT', M('DIVIDE', u, bay)); fz = M('FRACT', M('DIVIDE', z, storey))
    frame = M('MAXIMUM', M('LESS_THAN', fu, .14), M('LESS_THAN', fz, .30))                  # parteluces y losas
    roof = M('GREATER_THAN', M('ABSOLUTE', sn.outputs[2]), .5)
    cell = N.new('ShaderNodeCombineXYZ'); L(cu, cell.inputs[0]); L(cz, cell.inputs[1]); L(M('ADD', M('FLOOR', M('MULTIPLY', sp.outputs[0], .013)), M('FLOOR', M('MULTIPLY', sp.outputs[1], .017))), cell.inputs[2])
    w = N.new('ShaderNodeTexWhiteNoise'); w.noise_dimensions = '3D'; L(cell.outputs[0], w.inputs['Vector'])
    fl = N.new('ShaderNodeCombineXYZ'); L(cz, fl.inputs[0]); L(M('FLOOR', M('MULTIPLY', sp.outputs[0], .013)), fl.inputs[1]); L(M('FLOOR', M('MULTIPLY', sp.outputs[1], .017)), fl.inputs[2])
    w2 = N.new('ShaderNodeTexWhiteNoise'); w2.noise_dimensions = '3D'; L(fl.outputs[0], w2.inputs['Vector'])
    on = M('GREATER_THAN', w.outputs['Value'], lit); srv = M('GREATER_THAN', w2.outputs['Value'], band)
    ramp = N.new('ShaderNodeValToRGB'); E = ramp.color_ramp.elements; E[0].position, E[0].color = .0, (1.0, .55, .24, 1); E[1].position, E[1].color = 1., (.70, .85, 1.0, 1)
    e2 = E.new(.55); e2.color = (1.0, .80, .55, 1); L(w.outputs['Color'], ramp.inputs[0]) if False else L(M('FRACT', M('MULTIPLY', w.outputs['Value'], 7.3)), ramp.inputs[0])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; L(srv, mix.inputs[0]); L(ramp.outputs[0], mix.inputs[6]); mix.inputs[7].default_value = (*CYAN, 1)
    lit_mask = M('MULTIPLY', M('MULTIPLY', M('MAXIMUM', on, srv), M('SUBTRACT', 1, frame)), M('SUBTRACT', 1, roof))
    strength = M('MULTIPLY', lit_mask, M('ADD', .9, M('MULTIPLY', srv, 1.6)))
    p = N.new('ShaderNodeBsdfPrincipled'); p.inputs['Metallic'].default_value = .0; p.inputs['IOR'].default_value = 1.6
    base = N.new('ShaderNodeMix'); base.data_type = 'RGBA'; L(frame, base.inputs[0]); base.inputs[6].default_value = (*tint, 1); base.inputs[7].default_value = (.05, .055, .06, 1)
    L(base.outputs[2], p.inputs['Base Color']); L(M('ADD', .06, M('MULTIPLY', frame, .5)), p.inputs['Roughness'])
    L(mix.outputs[2], p.inputs['Emission Color']); L(strength, p.inputs['Emission Strength'])
    o = N.new('ShaderNodeOutputMaterial'); L(p.outputs[0], o.inputs[0]); return m

def materials():
    _glass('dc_glass', (.012, .016, .022)); _glass('dc_glass_b', (.010, .020, .030), lit=.88, bay=2.4, storey=3.6, band=.97)
    _glass('dc_glass_hero', (.008, .012, .020), lit=.90, bay=2.0, storey=4.5, band=.86)
    _emit('data_cyan', CYAN, 8.0); _emit('data_amber', AMBER, 6.0); _emit('data_mag', MAG, 6.0)
    _emit('data_link', (.10, .70, 1.0), 2.5); _emit('data_beam', (.55, .92, 1.0), 25.0); _emit('data_bit', (.6, .95, 1.0), 4.0)
    _emit('data_rise', (.20, .75, 1.0), 3.0); _emit('data_node', (.55, .9, 1.0), 6.0); _emit('data_edge', (.15, .55, 1.0), 2.0)

# ------------------------------------------------------------------ piezas
def tower(b, c, x0, y0, x1, y1, h, glass, seed, props=True):
    r = rng(('tw', seed)); pod = r.random() < .55 and h > 50
    if pod:
        ph = r.uniform(14, 24); b.box((x0, y0, 0), (x1, y1, ph), 'concrete_clean', .05); ins = r.uniform(5, 9)
        x0, y0, x1, y1 = x0+ins, y0+ins, x1-ins, y1-ins
    b.box((x0, y0, 0), (x1, y1, h), glass)
    b.box((x0-.4, y0-.4, h), (x1+.4, y1+.4, h+2.2), 'metal_dark', .05)                       # pretil
    if r.random() < .5 and h > 90:                                                           # remate escalonado
        cx, cy = (x0+x1)/2, (y0+y1)/2; w, d = (x1-x0)*.32, (y1-y0)*.32; b.box((cx-w, cy-d, h), (cx+w, cy+d, h+r.uniform(8, 16)), glass)
    if props:
        w, d = x1-x0, y1-y0
        for k in range(int(r.integers(1, 3))):
            K.put('cooling_tower', c, T(x0+w*r.uniform(.2, .8), y0+d*r.uniform(.2, .8), h) @ R(90*int(r.integers(0, 4))), seed*7+k)
        K.put('rtu', c, T(x0+w*.5, y0+d*.85, h), seed)
    return (x0+x1)/2, (y0+y1)/2, h

def arc(b, p0, p1, lift, r, mat, n=40):
    p0, p1 = np.asarray(p0, float), np.asarray(p1, float); t = np.linspace(0, 1, n)[:, None]
    P = p0*(1-t) + p1*t; P[:, 2] += lift*4*t[:, 0]*(1-t[:, 0]); b.tube(P, r, mat, seg=6, caps=False); return P

def build():
    materials(); c = collection('datacity'); g = MB('dc_ground'); r = rng('datacity')
    g.box((-900, -200, -.4), (900, 2600, 0), 'asphalt')
    TOPS = []; B = MB('dc_towers')
    # manzanas a los dos lados de la avenida; más altas cerca del núcleo (Big Data: pocas enormes, muchas medianas)
    for side in (-1, 1):
        for yi, y0 in enumerate(np.arange(-40, 1500, 78.)):
            for xi, xa in enumerate(np.arange(AV+8, 720, 62.)):
                if abs(y0-HERO[1]) < 110 and xi == 0: continue
                xb = xa + 46; y1 = y0 + 58; seed = (side, yi, xi)
                g.box((side*(xa-5) if side > 0 else -(xb+5), y0-5, 0), (side*(xb+5) if side > 0 else -(xa-5), y1+5, .15), 'concrete_sidewalk')
                d = math.hypot((xa+23)*.8, (y0+29-HERO[1])*.55); q = rng(('h', seed))
                h = float(np.clip(q.lognormal(math.log(42), .55)*(1+1.6*math.exp(-d/300)), 16, 230))
                if xi == 0: h = min(h, 60 + 0.12*y0)                                                       # la avenida es un cañón que sube hacia el núcleo
                X0, X1 = (xa, xb) if side > 0 else (-xb, -xa); split = q.random() < .35
                parts = [(X0, y0, X1, y0+26), (X0, y0+32, X1, y1)] if split else [(X0, y0, X1, y1)]
                for k, (a0, b0, a1, b1) in enumerate(parts):
                    hh = h*(1 if k == 0 else q.uniform(.45, .9)); gl = 'dc_glass' if q.random() < .6 else 'dc_glass_b'
                    TOPS.append(tower(B, c, a0, b0, a1, b1, hh, gl, hash(seed+(k,)) % 99991, props=y0 < 300 and xi < 3 and hh < 200))
    B.obj('dc_towers', c)
    for x in np.arange(-AV+4, AV-3, 4.):                                                                      # pasos de cebra en cada cruce
        for y in np.arange(-40+58+2, 1500, 78.):
            for xx in np.arange(x, x+3.6, .9): g.box((xx, y+1, .005), (xx+.5, y+5, .012), 'paint_white_worn')
    for y in np.arange(-150, 2500, 7.): g.box((-.08, y, .005), (.08, y+3.5, .012), 'paint_white_worn')
    g.obj('dc_ground', c)

    # torre núcleo: prisma octogonal con aristas de luz, corona y haz al cielo
    H = MB('dc_hero'); hx, hy = HERO; ang = np.radians(np.arange(8)*45 + 22.5); rad = 34
    poly = [(hx+rad*math.cos(a), hy+rad*math.sin(a)) for a in ang]
    H.prism(poly, 0, HERO_H, 'dc_glass_hero')
    for a in ang: H.box((-.6, -.6, 0), (.6, .6, HERO_H), 'data_cyan', 0, T(hx+(rad+.5)*math.cos(a), hy+(rad+.5)*math.sin(a), 0))
    for k, z in enumerate(np.arange(40, HERO_H, 36.)): H.prism([(hx+(rad+.8)*math.cos(a), hy+(rad+.8)*math.sin(a)) for a in ang], z, z+.8, 'data_cyan' if k % 2 else 'metal_dark')
    poly2 = [(hx+rad*.55*math.cos(a), hy+rad*.55*math.sin(a)) for a in ang]; H.prism(poly2, HERO_H, HERO_H+40, 'dc_glass_hero')
    H.cyl((hx, hy, HERO_H+40), (hx, hy, HERO_H+75), 1.2, 'metal_dark', 12, r2=.3)
    H.cyl((hx, hy, HERO_H+40), (hx, hy, 4000), 2.2, 'data_beam', 16, caps=False)
    H.obj('dc_hero', c)

    # red: arcos de las azoteas altas al núcleo, con paquetes (bits) brillantes sobre cada arco
    N = MB('dc_links'); tops = sorted(TOPS, key=lambda t: -t[2])[:30]; BITS = []
    for i, (x, y, h) in enumerate(tops):
        if math.hypot(x-hx, y-hy) < 60: continue
        end = (hx + (x-hx)*.12, hy + (y-hy)*.12, HERO_H*(.55+.4*r.random()))
        P = arc(N, (x, y, h+3), end, 40+.18*math.hypot(x-hx, y-hy), .22, 'data_link')
        for k in r.choice(len(P)-1, 3, replace=False): BITS.append(T(*P[k]) @ S(2.2))
    N.obj('dc_links', c)

    # tráfico de datos en las calles: trazos de luz (paquetes) cian, ámbar y magenta
    Tr = MB('dc_traffic')
    for lane in (-12, -8, -4, 4, 8, 12):
        mat = 'data_cyan' if lane > 0 else 'data_amber'; y = -150 + r.uniform(0, 30)
        while y < 2400: L = r.uniform(4, 22); Tr.box((lane-.25, y, .6), (lane+.25, y+L, .9), mat); y += L + r.uniform(6, 60)
    for yc in np.arange(-40+58+5, 1500, 156.):
        for lane in (yc+4, yc+10):
            x = -700 + r.uniform(0, 40)
            while x < 700:
                L = r.uniform(4, 18)
                if abs(x) > AV or abs(x+L) > AV: Tr.box((x, lane-.25, .6), (x+L, lane+.25, .9), 'data_mag' if r.random() < .3 else 'data_cyan')
                x += L + r.uniform(10, 70)
    Tr.obj('dc_traffic', c)

    # nube de datos: cubos de luz en una nube elipsoidal sobre el núcleo (la «nube»)
    cube = MB('bit'); cube.box((-.5, -.5, -.5), (.5, .5, .5), 'data_bit'); me = cube.mesh('bit')
    n = 2600; u = r.normal(size=(n, 3)); u /= np.linalg.norm(u, axis=1, keepdims=True); rr = r.random(n)**.6
    pts = np.c_[hx + u[:, 0]*rr*260, hy + u[:, 1]*rr*170, HERO_H + 95 + u[:, 2]*rr*55]
    M = [T(*p) @ R(r.uniform(0, 90)) @ S(r.uniform(.8, 2.2)) for p in pts] + BITS
    instances('dc_cloud', [me], M, c)

    # horizonte: torres lejanas sin detalle hasta 2.5 km
    F = MB('dc_far')
    for k in range(260):
        x = r.uniform(-1400, 1400); y = r.uniform(1500, 2500); h = r.lognormal(math.log(70), .5); w = r.uniform(30, 70)
        F.box((x, y, 0), (x+w, y+w*r.uniform(.6, 1.4), h), 'dc_glass' if k % 2 else 'dc_glass_b')
    F.obj('dc_far', c)
    fondo()

# ------------------------------------------------------------------ fondo «de datos» (noche): columnas de bits que suben
# desde la ciudad lejana y una constelación de red (grafo) en el cielo, en lugar del cielo de atardecer
def fondo():
    c = collection('dc_fondo'); r = rng('fondo'); hx, hy = HERO
    cube = MB('bitf'); cube.box((-.5, -.5, -.5), (.5, .5, .5), 'data_rise'); me = cube.mesh('bitf')
    M = []
    for k in range(260):
        x = r.uniform(-1700, 1700); y = r.uniform(1250, 2600); s = r.uniform(2.5, 5.0); top = r.uniform(150, 900); z = r.uniform(0, 40)
        while z < top:
            if r.random() < .8: M.append(T(x, y, z) @ S(s, s, s*r.uniform(.8, 2.5)))
            z += s*r.uniform(1.6, 4.0)
    instances('dc_rise', [me], M, c)
    n = 340; u = r.normal(size=(n, 3)); u[:, 1] = np.abs(u[:, 1]) + .6; u[:, 2] = np.abs(u[:, 2]) + .15; u /= np.linalg.norm(u, axis=1, keepdims=True)
    P = np.c_[hx + u[:, 0]*4200, hy + u[:, 1]*3600, 250 + u[:, 2]*3200]; G = MB('dc_red')
    for i, p in enumerate(P):
        G.cbox(p, (14, 14, 14), 'data_node', rot=r.uniform(0, 90))
        d = np.linalg.norm(P - p, axis=1)
        for j in np.argsort(d)[1:3]:
            if j > i: G.beam(p, P[j], 2.2, 2.2, 'data_edge')
    G.obj('dc_red', c)
