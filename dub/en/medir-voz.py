"""medir-voz.py <mp3>…: tom, vivacidade (variação do tom em semitons), dinâmica e velocidade de cada voz, para escolher a do canal contra o Johnny."""
import sys, json, subprocess, os, numpy as np, parselmouth
for p in sys.argv[1:]:
    w = '/tmp/m-' + os.path.basename(p) + '.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-t', '36', '-ac', '1', '-ar', '24000', w], check=True)
    s = parselmouth.Sound(w); f = s.to_pitch_ac(time_step=0.01, pitch_floor=65, pitch_ceiling=420).selected_array['frequency']; v = f[f > 0]; st = 12 * np.log2(v / np.median(v))
    x = s.values[0]; h = 240; e = 20 * np.log10(np.sqrt(np.mean(x[:len(x) // h * h].reshape(-1, h) ** 2, axis=1)) + 1e-9); fala = e > np.percentile(e, 95) - 30
    X = np.abs(np.fft.rfft(x)); fr = np.fft.rfftfreq(len(x), 1 / 24000); ag = 10 * np.log10((X[(fr > 3000) & (fr < 8000)] ** 2).sum() / (X[(fr > 100) & (fr < 3000)] ** 2).sum())
    j = p.replace('.mp3', '.words.json'); W = json.load(open(j)) if os.path.exists(j) else []; W = [q for q in W if q['end'] < 36]; n = sum(len(q['text']) + 1 for q in W); d = W[-1]['end'] if W else len(x) / 24000
    print(f"{os.path.basename(p):12s} tom {np.median(v):5.0f} Hz · variação {st.std():4.1f} st (p10–p90 {np.percentile(st,90)-np.percentile(st,10):4.1f}) · dinâmica {np.percentile(e[fala],90)-np.percentile(e[fala],10):4.1f} dB · agudos {ag:5.1f} dB · {n/d:4.1f} car/s · {60*len(W)/d:3.0f} pal/min · fala {100*fala.mean():3.0f}%")
