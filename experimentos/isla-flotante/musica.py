"""Música original de 30 s para «Isla flotante» (100 % sintetizada con numpy, sin muestras de internet).
Pad cálido (La m → Fa → Do → Sol), campanitas en arpegio, viento suave, crescendo en el último plano.
Uso: python3 experimentos/isla-flotante/musica.py <salida.wav>"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 30.0
t = np.arange(int(SR * DUR)) / SR
rng = np.random.default_rng(2125)


def nota(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(t0, t1, a=1.5, r=2.0):
    e = np.clip((t - t0) / a, 0, 1) * np.clip((t1 + r - t) / r, 0, 1)
    e[t < t0] = 0
    return e ** 1.5


def lp(x, f):
    return sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)


# acordes alineados con los planos (8.5, 7, 7, 7.5 s)
ACORDES = [(0.0, 8.5, [57, 60, 64, 69]), (8.5, 15.5, [53, 57, 60, 65]), (15.5, 22.5, [48, 55, 60, 64]), (22.5, 30.0, [55, 59, 62, 67])]
pad = np.zeros_like(t)
for t0, t1, notas in ACORDES:
    e = env(t0 - 0.3, t1, a=2.2, r=2.2)
    for k, m in enumerate(notas):
        for det in (-0.08, 0.0, 0.08):  # coro: tres voces levemente desafinadas
            f = nota(m) * 2 ** (det / 12)
            ph = 2 * np.pi * f * t + rng.uniform(0, 6.28)
            v = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
            pad += v * e * (0.9 if k else 1.2) / 3
    bajo = nota(notas[0] - 12)
    pad += 0.9 * np.sin(2 * np.pi * bajo * t) * e
pad = lp(pad, 1800) * (0.55 + 0.45 * np.clip((t - 22.5) / 5, 0, 1))  # crece en el final

# campanitas: arpegio lento, notas del acorde una octava arriba
camp = np.zeros_like(t)
for t0, t1, notas in ACORDES:
    paso = 0.75
    for j, tn in enumerate(np.arange(t0 + 0.4, t1 - 0.2, paso)):
        if rng.random() < 0.25:
            continue
        m = notas[[0, 2, 1, 3, 2, 1][j % 6]] + 12
        f = nota(m)
        i0 = int(tn * SR)
        n = int(2.5 * SR)
        tt = np.arange(min(n, len(t) - i0)) / SR
        s = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.2)
        camp[i0:i0 + len(tt)] += s * 0.22 * (0.7 + 0.3 * rng.random())

# viento: ruido filtrado con ráfagas lentas
ruido = rng.normal(0, 1, len(t))
viento = lp(ruido, 500) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 7.3) ** 2) * 0.35
viento += sosfilt(butter(2, [900, 2400], "band", fs=SR, output="sos"), ruido) * 0.02 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4.1 + 1))

# golpe suave y grave en cada corte
golpe = np.zeros_like(t)
for tc in (8.5, 15.5, 22.5):
    i0 = int(tc * SR)
    tt = np.arange(int(3 * SR)) / SR
    golpe[i0:i0 + len(tt)] += np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 1.6) * 0.5

mix = pad * 0.32 + camp + viento + golpe * 0.6
# reverberación sencilla (retardos que se apagan)
rev = np.zeros_like(mix)
for d, g in ((0.031, 0.5), (0.053, 0.42), (0.079, 0.35), (0.113, 0.3), (0.173, 0.24), (0.241, 0.18)):
    k = int(d * SR)
    rev[k:] += mix[:-k] * g
mix = mix + lp(rev, 3000) * 0.6
fade = np.clip(t / 1.2, 0, 1) * np.clip((DUR - t) / 2.0, 0, 1)
mix *= fade
mix /= np.max(np.abs(mix)) / 0.85
izq = mix + 0.12 * lp(np.roll(mix, 480), 2500)
der = mix + 0.12 * lp(np.roll(mix, 720), 2500)
est = np.stack([izq, der], 1)
est /= np.max(np.abs(est)) / 0.89
wavfile.write(sys.argv[1], SR, (est * 32767).astype(np.int16))
print("listo:", sys.argv[1])
