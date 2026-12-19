"""Troca a fala do clipe do Kling pela voz da narração (TTS), palavra por palavra nos tempos da boca.
Por quê: o speech-to-speech mantém a pronúncia do Kling, e em português ela soou de Portugal (Lucas, Ilha VB-ESTRATEGIA, 19/12/2026).
Uso: uv run --with numpy --with faster-whisper python alinhar_voz.py <clipe.mp4> <voz.mp3> <palavras.json> <ini> <fim> <saida.mp3>
  voz.mp3 + palavras.json = saída do narrar.py; <ini> <fim> = trecho da seção da fala dela em voz.mp3 (secoes.json).
Mede o atraso que maximiza a correlação dos envelopes e aplica (em 19/12 deu +140 ms; correlação 0,43, a do STS é 0,89).
ponytail: âncora = início de cada palavra pelo Whisper; DTW só se a sincronia por palavra não bastar."""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
clipe, voz, pal, ini, fim, out = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clipe], capture_output=True, text=True).stdout)
segs, _ = WhisperModel('large-v3', device='cpu', compute_type='int8').transcribe(clipe, language='pt', word_timestamps=True, vad_filter=False)
K = [w for s in segs for w in s.words]
T = [w for w in json.load(open(pal)) if ini - 0.01 <= w['start'] < fim]
if len(K) != len(T): sys.exit(f'palavras diferentes: clipe {len(K)}, narração {len(T)} — reescreva a fala ou alinhe à mão')
ka = [w.start for w in K] + [K[-1].end + 0.05]; ta = [w['start'] for w in T] + [T[-1]['end'] + 0.05]
ins, fc, parts = [], f'anullsrc=r=44100:cl=mono,atrim=0:{ka[0]:.3f}[p];', ['[p]']
for i in range(len(K)):
    d = ka[i + 1] - ka[i]; t = min(1.8, max(0.55, (ta[i + 1] - ta[i]) / d)); ins += ['-i', voz]
    fc += (f'[{i}:a]atrim={ta[i]:.3f}:{ta[i + 1]:.3f},asetpts=N/SR/TB,atempo={t:.4f},aresample=44100,apad=whole_dur={d:.3f},'
           f'atrim=0:{d:.3f},afade=t=out:st={max(0, d - 0.012):.3f}:d=0.012[s{i}];'); parts.append(f'[s{i}]')
fc += ''.join(parts) + f'concat=n={len(parts)}:v=0:a=1,apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}[o]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', fc, '-map', '[o]', '-ac', '1', out + '.tmp.wav'], check=True)
def env(f):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(float)
    e = np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'same')[::80]); return e / e.max()
a, b = env(clipe), env(out + '.tmp.wav'); n = min(len(a), len(b))
lag = max(range(0, 31), key=lambda l: np.corrcoef(a[:n], np.roll(b[:n], l))[0, 1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out + '.tmp.wav', '-af', f'adelay={lag * 10},apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}',
                '-ac', '1', '-b:a', '192k', out], check=True)
subprocess.run(['rm', '-f', out + '.tmp.wav'])
print(f'ok {out}: atraso {lag * 10} ms, correlação {np.corrcoef(a[:n], np.roll(b[:n], lag))[0, 1]:.2f}')
