"""Tiempos por palabra para los subtítulos karaoke (sin servicios externos).

Uso: python3 scripts/karaoke.py <video>     (después de make_voice.py; make_voice.py ya lo llama solo)

Para cada frase lee su WAV, encuentra los silencios (pausas de Kokoro en comas y puntos), reparte
las frases del subtítulo entre los tramos de voz y, dentro de cada tramo, reparte las palabras según
su largo hablado. Guarda src/karaoke.json: {video: {frase: [[inicio, fin], ...]}} en segundos,
un par por palabra del subtítulo (`sub` si existe, si no `voz`).
"""
import json, os, re, sys
import numpy as np
import soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUNT = re.compile(r"[,.;:?!…]$")


def peso(p):
    """Largo hablado aproximado de una palabra del subtítulo (las cifras se dicen con letra)."""
    d = sum(c.isdigit() for c in p)
    letras = sum(c.isalpha() for c in p)
    return max(1.0, letras + d * 4.5 + (2 if d else 0))


def tramos(wav):
    """Tramos con voz [(a, b)] en segundos, separados por silencios de 0.12 s o más."""
    x, sr = sf.read(wav)
    if x.ndim > 1:
        x = x.mean(axis=1)
    hop = int(sr * 0.01)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    umbral = max(rms.max() * 0.04, 1e-4)
    voz = rms > umbral
    out, i = [], 0
    while i < n:
        if voz[i]:
            j = i
            while j < n and voz[j]:
                j += 1
            out.append([i * 0.01, j * 0.01])
            i = j
        else:
            i += 1
    # une tramos separados por silencios cortos (no son pausas de puntuación)
    unidos = []
    for a, b in out:
        if unidos and a - unidos[-1][1] < 0.12:
            unidos[-1][1] = b
        else:
            unidos.append([a, b])
    return unidos


def frase(wav, texto):
    palabras = texto.split()
    if not palabras:
        return []
    tr = tramos(wav)
    if not tr:
        return [[0, 0]] * len(palabras)
    w = [peso(p) for p in palabras]
    cum = np.concatenate([[0], np.cumsum(w)])
    W = cum[-1]
    s0, s1 = tr[0][0], tr[-1][1]
    huecos = [(tr[i][1], tr[i + 1][0]) for i in range(len(tr) - 1)]
    # límites de puntuación: después de la palabra k
    limites = [k + 1 for k, p in enumerate(palabras[:-1]) if PUNT.search(p)]
    # anclas (índice de palabra, fin del tramo anterior, inicio del siguiente), de izquierda a derecha
    anclas = [(0, s0, s0)]
    usados = -1
    for k in limites:
        i0, _, t0 = anclas[-1]
        esperado = t0 + (s1 - t0) * (cum[k] - cum[i0]) / max(1e-6, W - cum[i0])
        mejor, dmin = None, 0.9
        for j in range(usados + 1, len(huecos)):
            a, b = huecos[j]
            if a <= t0:
                continue
            d = abs((a + b) / 2 - esperado)
            if d < dmin:
                mejor, dmin = j, d
        if mejor is not None:
            anclas.append((k, huecos[mejor][0], huecos[mejor][1]))
            usados = mejor
    anclas.append((len(palabras), s1, s1))
    res = [None] * len(palabras)
    for (i0, _, t0), (i1, t1, _) in zip(anclas[:-1], anclas[1:]):
        tot = cum[i1] - cum[i0]
        for i in range(i0, i1):
            res[i] = [round(t0 + (t1 - t0) * (cum[i] - cum[i0]) / tot, 3), round(t0 + (t1 - t0) * (cum[i + 1] - cum[i0]) / tot, 3)]
    return res


def main(video):
    g = json.load(open(os.path.join(ROOT, "src", "guiones", video + ".json"), encoding="utf-8"))
    path = os.path.join(ROOT, "src", "karaoke.json")
    data = json.load(open(path)) if os.path.exists(path) else {}
    data[video] = {}
    for e in g["escenas"]:
        for id_, voz in e["voz"].items():
            wav = os.path.join(ROOT, "public", "voz", video, id_ + ".wav")
            if os.path.exists(wav):
                data[video][id_] = frase(wav, (e.get("sub") or {}).get(id_, voz))
    json.dump(data, open(path, "w"), ensure_ascii=False, separators=(",", ":"))
    print(f"karaoke: {sum(len(v) for v in data[video].values())} palabras en {len(data[video])} frases")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1])
