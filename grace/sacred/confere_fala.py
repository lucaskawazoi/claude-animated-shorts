"""Transcreve um áudio ou vídeo e mostra só onde a fala difere do roteiro (números por extenso viram algarismos dos dois lados).
Uso: uv run --with numpy --with faster-whisper --with 'av<14' python confere_fala.py <audio|video> <roteiro.txt> <saida.txt> [parágrafos p1,p2…]"""
import difflib, re, sys
sys.path.insert(0, '/home/lucaskawazoi/development/my-hub/scripts')
from voz_no_notebook import WhisperModel
som, rot, out = sys.argv[1:4]
m = WhisperModel('large-v3-turbo', device='auto', compute_type='auto')
seg, _ = m.transcribe(som, language='en', word_timestamps=True)
W = [w for s in seg for w in (s.words or [])]
open(out, 'w').write(' '.join(w.word.strip() for w in W))
U = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
D = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def norm(ws):
    r = []
    for x in ws:
        for y in re.sub(r"[^a-z0-9' ]", ' ', x.lower().replace('’', "'").replace(',', '')).split(): r.append(str(U.index(y)) if y in U else str(20 + 10 * D.index(y)) if y in D else y.replace("'", ''))
    return r
P = [' '.join(x.split()) for x in re.split(r'\n\s*\n', open(rot).read()) if x.strip()]
if len(sys.argv) > 4: P = [P[int(k[1:]) - 1] for k in sys.argv[4].split(',')]
a, b, tb = norm(' '.join(P).split()), [], []
for w in W:
    for y in norm([w.word]): b.append(y); tb.append(w.start)
s = difflib.SequenceMatcher(None, a, b, autojunk=False)
print(len(a), 'no roteiro,', len(b), 'ouvidas, semelhança', round(s.ratio(), 4), f'; {W[-1].end:.1f} s')
for op, i, j, k, l in s.get_opcodes():
    if op != 'equal': print(f'{tb[min(k, len(tb) - 1)]:7.1f}s', op, '| roteiro:', ' '.join(a[max(0, i - 2):j + 2]), '| ouvido:', ' '.join(b[max(0, k - 2):l + 2]))
g = [(W[i + 1].start - W[i].end, W[i].end) for i in range(len(W) - 1)]; print('maior pausa', max(g))
