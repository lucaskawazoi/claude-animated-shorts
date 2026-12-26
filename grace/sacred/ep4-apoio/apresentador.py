"""Pedidos do Kling para o Nathan (7 falas) → apres/<clipe>.txt, e gravação + troca de voz (Azure).
Uso: python3 apresentador.py textos | gravar p1 p7 …   (gravar: US$ 0,168/s; cache por arquivo)"""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
E = Path(__file__).parent; TXT = [' '.join(b.split()) for b in re.split(r'\n\s*\n', (E / 'roteiro.txt').read_text()) if b.strip()]
G = {  # gesto e duração (s): ≤ 25 palavras em 10 s, 26–27 em 12 s
    'p1': ('with quiet conviction, a small shake of the head on the words not gone, one open hand turning palm up on the words gives them back', 10),
    'p7': ('with a small nod as he introduces himself, then softer and more personal, leaning in a little on the words stay with me, hands resting low', 10),
    'p29': ('earnest and practical, one open hand lowering slowly at chest height on the words one line a night, then steady', 12),
    'p35': ('softly, very gentle eyes, bringing his hands together near his chest on the word pray, then lowering his eyes at the end', 10),
    'p58': ('friendly and direct, hands low, a small pause before the question, then holding the look', 10),
    'p60': ('warm and curious, head tilting slightly on the question, then one hand briefly to his heart at the end', 12),
    'p62': ('with a slight knowing smile, a small nod at the end, hands still', 10),
}
BASE = ('Static webcam shot of a YouTube presenter in his home office; the camera does not move. The man looks straight '
        'into the camera and speaks in English, calm and warm, at a steady storytelling pace, {g}. He says: "{t}" Only his voice in a quiet room, no music.')
def um(c):
    m = E / f'apres/{c}.mp4'; v = E / f'apres/{c}-eric.mp3'   # nome antigo mantido: é o que filme.py lê (agora é a voz «Steffan»)
    r = subprocess.run(['cofre', 'usar', 'litellm-midia', '--', 'uv', 'run', '-q', '--with', 'requests', 'python', str(E / 'kling_fala.py'), str(E / 'img/apresentador-edit.png'),
                        str(E / f'apres/{c}.txt'), str(m), str(G[c][1])], capture_output=True, text=True); s = (r.stdout + r.stderr)[-300:]
    if m.exists(): r = subprocess.run([sys.executable, str(E / 'trocar_voz.py'), str(m), str(v)], capture_output=True, text=True); s += (r.stdout + r.stderr)[-200:]
    return c, s
if sys.argv[1] == 'textos':
    (E / 'apres').mkdir(exist_ok=True)
    for c, (g, d) in G.items():
        t = TXT[int(c[1:]) - 1]; (E / f'apres/{c}.txt').write_text(BASE.format(g=g, t=t)); print(c, d, 's', len(t.split()), 'palavras:', t)
else:
    with ThreadPoolExecutor(3) as ex:
        for c, s in ex.map(um, sys.argv[2:] or list(G)): print(c, s)
