# A marcação de palavra do reconhecimento põe o começo da 1ª palavra depois de uma pausa cedo demais (a pausa entra na
# palavra): a legenda acendia até 0,9 s antes da voz. Para cada palavra que vem depois de um vão ≥ 0,2 s, move o começo
# para onde a voz de fato soa (1ª janela de 20 ms acima de -38 dBFS). python3 legenda-no-som.py <voz.wav> <palavras.json>
import json, subprocess, sys
import numpy as np
voz, arq = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", voz, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32)
J = 320  # 20 ms
db = 20 * np.log10(np.sqrt(np.convolve(x * x, np.ones(J) / J, "same")) + 1e-9)
W = json.load(open(arq))
n = 0
for k, w in enumerate(W):
    vao = w["start"] - (W[k - 1]["end"] if k else 0)
    if k and vao < 0.2: continue
    a, b = int(w["start"] * 16000), int(w["end"] * 16000)
    acima = np.nonzero(db[a:b] > -38)[0]
    if len(acima):
        novo = round((a + acima[0]) / 16000, 3)
        if novo - w["start"] > 0.05: w["start"] = min(novo, w["end"] - 0.08); n += 1
json.dump(W, open(arq, "w"), indent=0)
print(n, "palavras acertadas")
