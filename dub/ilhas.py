"""ilhas.py <língua>: em cada frase cortada, procura rajada curta (≤ 120 ms) isolada no começo ou no fim (o «sopro» da ElevenLabs), salto de nível entre frases e corte seco"""
import json, sys, subprocess, numpy as np
from pathlib import Path
D = Path(__file__).parent / sys.argv[1]; SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(D / 'narracao.wav'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, '<f4'); R = json.loads((D / 'encaixe.json').read_text()); niv = []
for z in R:
    y = x[int(z['s'] * SR):int(z['e'] * SR)]; h = SR // 100; n = len(y) // h; e = 20 * np.log10(np.sqrt(np.mean(y[:n * h].reshape(n, h) ** 2, axis=1)) + 1e-9); t = np.percentile(e, 95) - 30; v = e > t; il = []; k = 0
    while k < n:
        if v[k]:
            j = k
            while j < n and v[j]: j += 1
            il.append((k, j)); k = j
        else: k += 1
    niv.append(np.median(e[v])); a = []
    if len(il) > 1 and il[-1][1] - il[-1][0] <= 12 and il[-1][0] - il[-2][1] >= 6: a.append(f"rajada no fim: {10 * (il[-1][1] - il[-1][0])} ms depois de {10 * (il[-1][0] - il[-2][1])} ms de silêncio, pico {e[il[-1][0]:il[-1][1]].max() - np.percentile(e, 95):.0f} dB")
    if len(il) > 1 and il[0][1] - il[0][0] <= 8 and il[1][0] - il[0][1] >= 6: a.append(f"rajada no começo: {10 * (il[0][1] - il[0][0])} ms")
    if v[-3:].any() and e[-4] > t + 8: a.append('fim cortado com voz')
    if v[0] and e[0] > t + 12: a.append('começo cortado com voz')
    if a: print(z['k'], f"{z['s']:.1f}s", z['texto'][:50], '|', '; '.join(a))
niv = np.array(niv); print('nível por frase: mediana', round(np.median(niv), 1), 'p5–p95', np.round(np.percentile(niv, [5, 95]), 1), 'fora de ±5 dB:', [(R[i]['k'], round(niv[i] - np.median(niv), 1)) for i in np.where(abs(niv - np.median(niv)) > 5)[0]])
