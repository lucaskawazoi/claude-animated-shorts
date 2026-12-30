"""Pedidos do Kling para o Nathan (p1 e p5 na amostra; as outras depois do sim) → apres/<clipe>.txt, e gravação + troca de voz (Azure).
Uso: python3 apresentador.py textos | gravar p1 p8 …   (gravar: US$ 0,168/s; cache por arquivo)"""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
E = Path(__file__).parent; TXT = [' '.join(b.split()) for b in re.split(r'\n\s*\n', (E / 'roteiro.txt').read_text()) if b.strip()]
G = {  # gesto e duração (s): ≤ 25 palavras em 10 s, 26–27 em 12 s, 37 em 15 s
    'p1': ('with quiet conviction, both hands resting low, a small nod on the words your dog, then leaning in slightly on the words what it is', 10),
    'p5': ('with a small nod as he introduces himself, then warm and personal, one open hand lowering gently as if resting it on a sleeping dog on the words put your hand on it, a soft half smile on the words stay with me', 12),
    'p40': ('honest and gentle, a tiny shake of the head on the words I am not Tesla, then warmer, his hands stay low and completely out of the picture the whole time', 15),
    'p54': ('very quiet and close, as if praying together with one person, he slowly lowers his eyes on the word Lord and keeps them almost closed, his hands stay low and completely out of the picture the whole time', 15),
    'p70': ('warm and personal, a small smile on the words tell me the name, then softer on the words still miss, his hands stay low and completely out of the picture the whole time', 12),
    'p72': ('quieter and more serious, leaning in a little, he holds the look into the camera after the last word, his hands stay low and completely out of the picture the whole time', 12),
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
