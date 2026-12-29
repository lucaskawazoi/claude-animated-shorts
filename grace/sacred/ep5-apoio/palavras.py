"""Tempo de cada palavra: palavras.py <audio> …"""
import sys
sys.path.insert(0, '/home/lucaskawazoi/development/my-hub/scripts')
from voz_no_notebook import WhisperModel
m = WhisperModel('large-v3-turbo', device='auto', compute_type='auto')
for f in sys.argv[1:]:
    seg, _ = m.transcribe(f, language='en', word_timestamps=True)
    print(f, ' '.join(f'{w.word.strip()}[{w.start:.2f}-{w.end:.2f}]' for s in seg for w in (s.words or [])))
