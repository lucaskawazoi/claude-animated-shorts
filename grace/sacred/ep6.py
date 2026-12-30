# Episódio 6 do The Fourth Watch (TFW6, vai ao ar ter 05/01/2027 21h BRT): «Nikola Tesla Said Your Dog Sees What You Cannot — And Described What It Is».
# Cartão de variação: ~/.local/share/my-hub/sacred-signal/ep6/cartao.md (fevereiro de 1934, um trem parado na neve, professora cega e a cadela-guia, 7 sinais numerados).
# Recurso novo: `B` (bilhete.py), a lista dos sete sinais é o bilhete da cadela, com um furo do alicate a cada sinal. `foto` = a promessa ao lado do Nathan no título.
# O rosto do velho do trem nunca aparece; foto real de Tesla só na p10. Acabamento: 1934 preto e branco, hoje foto morna, Bíblia gravura de Doré.
# ATE=<n> corta o filme nas n primeiras seções (amostra: 12). Texto em roteiro.txt.
import os, re
A, I = 'arquivo/', 'ia/'
X = lambda i: i if '/' in i else I + i + '.png'          # nome solto = imagem de IA; com barra = arquivo/
def C(i, **k): return ('cheia', dict(img=X(i), **k))
def Pa(i, **k): return ('papel', dict(img=X(i), **k))
def L(i, viz=(), **k): return ('lousa', dict(img=X(i), viz=[X(v) for v in viz], **k))
def R(i, lugar, ano, **k): return ('rotulo', dict(img=X(i), lugar=lugar, ano=ano, **k))
def F(texto, i, **k): return ('faixa', dict(texto=texto, img=X(i), **k))
def B(i, foco, **k): return ('bilhete', dict(img=X(i), foco_b=foco, **k))   # foco/furos/contorna = [(frase, atraso, linha)]; linhas/escreve = [(frase, atraso)]
AP = lambda clipe, **k: dict(tipo='apres', clipe=clipe, **k)
DANIEL, BALAAO, SCR = A + 'dore-daniel.jpg', A + 'dore-balaao.jpg', A + 'scranton-1914.jpg'

S = [
 AP('p1', foto=(1.65, 'ia/cao_ergue.png')),                                                   # título falado; o cachorro entra em «your dog»
 [("You know the", *C('cao_olhar')), ("It's late, the", *C('casa_noite')), ("and your dog", *C('cao_chao')), ("and stares at", *C('cao_porta')), ("The ears go", *C('orelhas')), ("You turn around", *C('pessoa_vira')), ("and there's nobody", *C('vao')), ("And your dog", *C('cao_olhar', z=1.35))],
 [("One night in", *R('trem_neve', 'THE MOUNTAINS OF PENNSYLVANIA', 'February, 1934')), ("a blind woman's", *C('bess_porta')), ("for more than", *F('MORE THAN AN HOUR', 'porta_vagao')), ("Nobody in that", *C('passageiros')), ("And by morning", *C('amanhecer_pelo'))],
 [("There are seven", *B('trem_neve', [("There are seven", 0, 0)], linhas=[("There are seven", 0.25)], dog=False, entra=True)), ("and the Bible", *C(BALAAO, cy=0.45)), ("every one of", *C(DANIEL, cy=0.50)),
  ("The fifth is", *B('porta_vagao', [("The fifth is", 0, 0), ("The fifth is", 0.05, 5)], contorna=[("fifth is", 0.35, 5)], dog=False)), ("when they stare", *C('cao_porta', z=1.25)), ("and it's not", *F('NOT A GHOST', 'porta_vazia')),
  ("The sixth is", *B('porta_vagao', [("The sixth is", 0, 5), ("The sixth is", 0.0, 6)], contorna=[("sixth is", 0.3, 6)], dog=False)), ("And the seventh", *B('pombo_peitoril', [("And the seventh", 0, 6), ("And the seventh", 0.0, 7)], contorna=[("seventh", 0.2, 7)], dog=False)),
  ("from the eyes", *C('pombo_olho')), ("on the night", *C('pombo_peitoril'))],
 AP('p5', corta=(5.6, 7.75, 'ia/mao_cao.png')),                                                                                         # «I'm Nathan Cole»
 [("And if there's", *C('tapete_vazio', cy=1.0)), ("where one used", *C('coleira'))],
 # ── Scranton ──
 [("It was February", *C('ny_gelo')), ("Her name was", *Pa('eleanor', nome='ELEANOR PIKE')), ("and a little", *R(SCR, 'SCRANTON, PENNSYLVANIA', 'Lackawanna Station')), ("with a suitcase", *C('maos_mala')), ("She was fifty-one", *C('embarque')), ("She had taught", *C('sala_aula')),
  ("until the writing", *('cheia', dict(img=X('lousa'), apaga=("until the writing", 'ia/lousa_some.png'), apaga_d=2.6))), ("The dog in", *Pa('bess', nome='BESS')), ("and since September", *C('esquina'))],
 [("The conductor stopped", *C('cobrador_para')), ("Dogs ride with", *C('bagageiro')), ("In another year", *R('regra_cai', 'EVERY RAILROAD IN AMERICA', 'About 1935')), ("but it was", *C('eleanor_cansada')), ("She had started", *C('fivela')), ("when somebody spoke", *C('velho_janela'))],
 [("What is the", *F('THE FARE FOR A DOG?', 'velho_maos', fy=0.82)), ("It was an", *C('eleanor_vira')), ("and the best", *C('velho_maos', cy=0.6, z=1.1)), ("There isn't one", *C('cobrador_ouve')), ("Then perhaps you", *C('velho_cortes')), ("So the conductor", *Pa('cobrador')), ("and he wrote", *C('cobrador_escreve_p')),
  ("dog across the", *B('cobrador_escreve', [("dog across the", 0, 0.5)], escreve=[("dog across", 0.12)])), ("One way, he", *C('cobrador_pergunta')), ("One way, said", *F('ONE WAY', 'eleanor_cansada')), ("The old man", *C('cochicho')), ("And he paid", *C('papel_mao'))],
 [("He was seventy-seven", *C('velho_corredor')), ("You know it", *R(A + 'tesla33-0.jpg', 'NIKOLA TESLA', '1856 – 1943')), ("in every town", *C('luzes_vale')), ("But all that", *C('eleanor_escuta'))],
 [("Now, Bess had", *C('bess_sentada')), ("But she walked", *C('bess_anda')), ("and she laid", *C('queixo')), ("It is only", *C('sementes')), ("He carried it", *C('saco')), ("There were seven", *B('velho_maos', [("There were seven", 0, 0)], entra=True)), ("And he had", *C('pombo_voa', cy=0.0))],
 [("There was a", *C('pombo_ceu')), ("He had only", *C('pombo_mao')), ("They know who", *B('pombo_mao', [("They know who", 0, 0), ("They know who", 0.1, 1)], furos=[("That is the", 0.10, 1)])), ("who went out", *C('g_arca')), ("over all that", *C('g_mar', z=1.12))],
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S) or os.environ.get('ATE'), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, _m, _k in _s:
            for _f in [_fr, *(x[0] for c in ('passos', 'riscos', 'hora', 'parte', 'itens', 'linhas', 'marca', 'rodape', 'foco_b', 'contorna', 'furos', 'escreve') for x in _k.get(c, []))]: assert _n(_f) in _n(_t), f'p{_i + 1}: frase «{_f}» fora do texto'
SEQ = [f'p{i + 1}' for i in range(len(S))][:int(os.environ.get('ATE', len(S)))]
SEQ.insert(1, 'VINHETA')
_ap = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, dict)}
APRES, CLIPE = set(_ap), {k: s['clipe'] for k, s in _ap.items()}
DIVIDIDA = {k: s['dividida'] for k, s in _ap.items() if s.get('dividida')}
JANELA = {k: s['janela'] for k, s in _ap.items() if s.get('janela')}
CORTA = {k: s['corta'] for k, s in _ap.items() if s.get('corta')}
FOTO_LADO = {k: s['foto'] for k, s in _ap.items() if s.get('foto')}
PLANOS = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, list)}
FALA, SALTO = {}, 0
RESPIRO = {'p12': 0.4}
EFEITOS = [('p12', 'That is the', 0.10, 'som/furo.mp3', -9)]                                       # o estalo do alicate, junto do furo
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {s['clipe']: _txt[int(k[1:]) - 1] for k, s in _ap.items()}
