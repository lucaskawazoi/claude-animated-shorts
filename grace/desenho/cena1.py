"""Grace longo · ep. 1 · a 1ª cena da abertura no ritmo novo (Lucas, Ilha GRLP1, 17/12 15h08): «tá tudo muito rápido…
vir de mais fora ainda, a cidade inteira, e daí aproxima, entra, mas não tão frenético… como se estivessem voando».

O que muda em relação à v6 (abertura.py):
- a voz ganha respiro: só a 1ª frase, entrando depois de um voo de 6,6 s, e uma pausa de ação depois dela (sem regravar);
- o voo de drone tem três placas encadeadas (Jerusalém inteira → monte das Oliveiras → o jardim), zoom em escala
  logarítmica e um arco lateral: a câmera passa sobre a cidade e o vale antes de descer;
- cada pose fica de 0,3 a 0,6 s (o golpe em si é o único trecho rápido);
- na pausa, Jesus se ajoelha e toca a orelha de Malco (Lc 22:51); no fim a câmera sobe de volta sobre a cidade.

Uso: uv run -q --with pillow python grace/desenho/cena1.py a [prova]
"""
import math, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import abertura as a
from abertura import B, ESP, P, c, lin, seq, tela, luz_fogo, faisca, risco, tremor, IMP_RISCO, BRASA, BRASA_PERTO, TROPA
from PIL import Image

VOZ, FIM = 6.6, 15.6                       # a 1ª frase entra aos 6,6 s
W1 = [w for w in a.json.load(open(Path(__file__).resolve().parents[2] / 'src/grace/palavras.json')) if w['start'] < 3.0]
v = lambda palavra_t: palavra_t + VOZ      # tempo da palavra na voz → tempo do filme
PW, PH = a.PW, a.PH

def cadeia(t, etapas):
    """Voo de drone por placas encadeadas. etapas = [(t0, t1, placa, s0, s1, (cx0, cy0), (cx1, cy1), atores, fx)]; as vizinhas se
    sobrepõem e o trecho comum é o cruzamento. Zoom logarítmico: s0·(s1/s0)^p, a velocidade parece constante."""
    qs = []
    for t0, t1, placa, s0, s1, c0, c1, atores, fx in etapas:
        if t0 <= t < t1:
            p = lin(t, t0, t1); s = s0 * (s1 / s0) ** p
            qs.append((t0, t1, tela(placa, s, c.mix(c0[0], c1[0], p), c.mix(c0[1], c1[1], p), atores, fx)))
    if len(qs) == 1: return qs[0][2]
    (a0, a1, q1), (b0, b1, q2) = qs[0], qs[1]
    return Image.blend(q1, q2, c.suave((t - b0) / (a1 - b0)))

GRUPO = [(B['b-jesus-jardim-0'], 880, 1250, 0.36), (B['b-pedro-mao'], 1080, 1275, 0.36)] + [(ESP['b-soldado'], x, pe, k) for x, pe, k in TROPA]

def quadro(n):
    t = n / c.FPS
    if t < v(0.42):    # voo: Jerusalém inteira (passa sobre a cidade e o Templo) → o monte das Oliveiras → o jardim, até Pedro
        return cadeia(t, [
            (0.0, 2.9, P['p-jerusalem-alto'], 1.0, 2.9, (900, 640), (1758, 905), [], []),
            (2.3, 5.3, P['p-jardim-longe'], 1.0, 3.0, (1080, 720), (1224, 842), [], [luz_fogo(1224, 842, 700, t, 0.6)]),
            (4.7, v(0.42), P['p-jardim'], 1.0, 1.95, (1080, 720), (1290, 1000),
             [(seq(t, [(0, B['b-jesus-jardim-0'])]), 880, 1250, 0.36)] + [(ESP['b-soldado'], x, pe, k) for x, pe, k in TROPA] +
             [(seq(t, [(0, B['b-pedro-mao']), (v(0.12), B['b-pedro-saca'])]), 1300, 1290, 0.36)],
             [luz_fogo(1750, 950, 520, t), lambda q, *_: BRASA.aplica(q, t)]),
        ])
    if t < v(1.70):    # «sword for Jesus and» — Pedro com a espada fora (segura); o soldado da frente aponta a lança para Jesus
        p = lin(t, v(0.42), v(1.70))
        tropa = [(ESP['b-soldado-aponta'] if (i == 4 and t >= v(0.95)) else ESP['b-soldado'], x, pe, k) for i, (x, pe, k) in enumerate(TROPA)]
        return tela(P['p-jardim'], c.mix(1.1, 1.18, p), c.mix(1180, 1150, p), 900,
                    [(B['b-jesus-jardim-0'], 880, 1250, 0.36), (B['b-pedro-espada-fora'], 1080, 1275, 0.36)] + tropa,
                    [luz_fogo(1750, 950, 520, t), faisca(1000, 1110, v(0.5), t, 50), lambda q, *_: BRASA.aplica(q, t)])
    if t < v(2.64):    # «cut off a man's» — Pedro prepara o golpe e segura; Malco se encolhe; o golpe é o único instante rápido
        p = lin(t, v(1.70), v(2.64))
        pd = seq(t, [(0, B['b-golpe-1']), (v(2.50), B['b-pedro-golpe']), (v(2.57), B['b-golpe-3'])])
        ml = seq(t, [(0, B['b-malco']), (v(2.20), B['b-malco-2'])])
        return tela(P['p-jardim'], c.mix(1.32, 1.4, p), c.mix(1120, 1080, p), 860, [(ml, 790, 1330, 0.62), (pd, 1400, 1360, 0.82)],
                    [luz_fogo(620, 700, 520, t), risco(t, v(2.52)), lambda q, *_: BRASA.aplica(q, t)])
    if t < v(2.71): return IMP_RISCO                                                    # quadro de impacto em «ear»
    if t < v(4.0):     # «ear.» — Malco leva a mão à cabeça (segura) e cai de joelhos (segura)
        p = lin(t, v(2.71), v(4.0)); ml = seq(t, [(0, B['b-malco-orelha']), (v(3.25), B['b-malco-cai'])])
        q = tela(P['p-jardim'], c.mix(1.65, 1.8, p), 780, c.mix(800, 830, p), [(ml, 780, 1330, 0.7)],
                 [luz_fogo(520, 1100, 400, t, 1.2), lambda q, *_: BRASA_PERTO.aplica(q, t)])
        q = tremor(q, t, v(2.71), 10)
        return c.impacto_pb(q) if t < v(2.78) else q
    if t < v(6.2):     # pausa — Jesus vem até Malco, ajoelha e toca a orelha; a luz acende devagar onde ele toca
        p = lin(t, v(4.0), v(6.2)); u = t - v(4.0)
        jesus, jx, jk = seq(t, [(0, (B['b-jesus-jardim'], 1220, 0.6)), (v(4.7), (B['b-jesus-cura'], 1125, 0.42))])   # a mão dele na cabeça de Malco
        luz = luz_fogo(930, 840, 240, t, 0.9 * c.suave((t - v(5.0)) / 0.8), cor=(255, 225, 160))
        return tela(P['p-jardim'], c.mix(1.15, 1.35, p), c.mix(1060, 1000, p), c.mix(900, 960, p),
                    [(B['b-malco-cai'], 820, 1300, 0.62), (jesus, jx, 1300, jk)], [luz, luz_fogo(1750, 950, 520, t, 0.6)])
    # a câmera sobe de volta sobre a cidade (o voo ao contrário) e a cena se encerra
    return cadeia(t, [
        (v(6.2), v(7.6), P['p-jardim'], 1.35, 1.0, (1000, 960), (1080, 720), [(B['b-malco-cai'], 820, 1300, 0.62), (B['b-jesus-cura'], 1125, 1300, 0.42)], []),
        (v(7.2), FIM, P['p-jardim-longe'], 2.6, 1.0, (1224, 842), (900, 600), [], []),
    ]) if t < FIM - 0.5 else Image.blend(c.cam(P['p-jardim-longe'], 1.0, 900, 600)[0], Image.new('RGB', (c.W, c.H)), c.lim((t - (FIM - 0.5)) / 0.5))

def som(saida):
    """Voz (só a 1ª frase), trilha tensa, noite no jardim, marcha que chega, espada, impacto, grito, luz e subida."""
    AM, ac = a.AM, lambda nome: next((Path.home() / '.local/share/my-hub/acervo-som').glob(f'*/*/{nome}*.mp3'))
    ent = [(AM / 'voz/trecho.wav', ('-t', '3.05'))]
    f = [f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,afade=t=out:st=2.95:d=0.1,adelay={int(VOZ * 1000)}:all=1,volume=1.0[voz]"]
    def efeito(nome, t, vol, dura, fade_in=0.02):
        ent.append((ac(nome), ())); i = len(ent) - 1
        f.append(f"[{i}:a]aresample=48000,atrim=0:{dura},afade=t=in:d={fade_in},afade=t=out:st={max(0, dura - 0.3)}:d=0.3,volume={vol},adelay={int(t * 1000)}:all=1[e{i}]")
        return f"[e{i}]"
    fx = [efeito('grl-estilo-1-trilha-tensao', 0.0, "0.32", FIM, 1.2),
          efeito('grl-pedro-jardim-noite', 0.0, "0.22", FIM, 0.8),
          efeito('grl-pedro-soldados-marcha', 3.0, "0.16", 5.5, 1.0),
          efeito('grl-pedro-espada', v(0.10), "0.7", 0.9),
          efeito('grl-estilo-5-boom', v(2.64), "0.45", 1.0),
          efeito('grl-pedro-grito-malco', v(2.95), "0.45", 0.9),
          efeito('grl-estilo-1-luz', v(5.0), "0.5", 1.6, 0.3),
          efeito('grl-estilo-1-subida', v(6.3), "0.4", 2.6, 0.4)]
    f.append("[voz]" + "".join(fx) + f"amix=inputs={len(fx) + 1}:normalize=0,afade=t=out:st={FIM - 0.6}:d=0.6,alimiter=limit=0.89[s]")
    args = ['ffmpeg', '-v', 'error', '-y']
    for p_, pre in ent: args += [*pre, '-i', str(p_)]
    args += ['-filter_complex', ';'.join(f), '-map', '[s]', '-t', str(FIM), '-ar', '48000', str(saida)]
    subprocess.run(args, check=True)

if __name__ == '__main__':
    D = a.D
    if 'prova' in sys.argv:
        a_ = [0.5, 1.5, 2.6, 3.6, 4.6, 5.4, 6.2, 6.9, 7.6, 8.2, 8.7, 9.1, 9.2, 9.6, 10.2, 10.8, 11.5, 12.2, 13.0, 14.0, 14.8, 15.3]
        lin_ = -(-len(a_) // 6); fol = Image.new('RGB', (320 * 6, 180 * lin_))
        for i, x in enumerate(a_): fol.paste(quadro(round(x * c.FPS)).resize((320, 180)), (320 * (i % 6), 180 * (i // 6)))
        fol.save(D / 'prova-cena1.jpg'); print('prova em', D / 'prova-cena1.jpg'); sys.exit()
    mudo = D / 'mudo-cena1.mp4'; c.render(quadro, round(FIM * c.FPS), mudo)
    pal = [{'w': w['text'].strip(), 't0': w['start'] + VOZ} for w in W1]
    leg = D / 'leg-cena1.ass'
    c.legenda_ass(pal + [{'w': '', 't0': v(3.0)}], FIM, leg, altura=[(0, 900)], tamanho=118,
                  nomes=[(v(0.0), v(0.9), 'SIMON PETER'), (v(1.2), v(1.7), 'JESUS'), (v(2.75), v(3.6), 'MALCHUS')], fonte_nome='Anton')
    ts_ = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
    leg.write_text(leg.read_text().replace('nome,Anton,70,', 'nome,Anton,96,') +
                   f"Dialogue: 2,{ts_(v(2.75))},{ts_(v(4.0))},nome,,0,0,0,,{{\\an9\\pos(1880,36)\\fs62}}JOHN 18:10\n"
                   f"Dialogue: 2,{ts_(v(4.8))},{ts_(v(6.2))},nome,,0,0,0,,{{\\an9\\pos(1880,36)\\fs62}}LUKE 22:51\n")
    s_ = D / 'som-cena1.wav'; som(s_)
    saida = a.OUT / 'grl-pedro-cena1-ritmo.mp4'; c.montar(mudo, leg, s_, saida, FIM); print('ok', saida)
