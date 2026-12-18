"""Transcreve arquivos curtos (palavra com tempo) e mede o atraso entre o som do clipe e a voz trocada pela envoltória.
Uso: uv run --with faster-whisper --with 'av<14' --with numpy python ouvir.py <a> [<b> ...]   (par clipe.mp4 + x-eric.mp3: atraso)"""
import subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('small.en', compute_type='int8')

def env(p):  # envoltória de volume a 100 Hz
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(float)
    return np.sqrt(np.convolve(x ** 2, np.ones(80) / 80, 'same')[::80])

for p in sys.argv[1:]:
    s, _ = m.transcribe(p, language='en')
    s = list(s)
    print(p, f'{s[0].start:.2f}-{s[-1].end:.2f}', ' '.join(x.text.strip() for x in s))
    if p.endswith('-eric.mp3'):
        a, b = env(p.replace('-eric.mp3', '.mp4')), env(p); n = min(len(a), len(b)); a, b = a[:n] - a[:n].mean(), b[:n] - b[:n].mean()
        c = [np.dot(a[max(0, -k):n - max(0, k)], b[max(0, k):n - max(0, -k)]) for k in range(-30, 31)]
        print('   atraso da voz trocada:', (int(np.argmax(c)) - 30) * 10, 'ms; correlação', round(max(c) / (np.linalg.norm(a) * np.linalg.norm(b)), 2))
