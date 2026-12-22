# Episódio 3 do The Fourth Watch (TFW3, vai ao ar sex 25/12/2026 21h BRT): «Nikola Tesla Said The Shepherds Never Saw A Star
# — And Explained What They Really Saw». Cartão de variação: ~/.local/share/my-hub/sacred-signal/ep3/cartao.md (época 1899,
# pradaria do Colorado, pastor de 58, tubo de vidro sem fio, 4 palavras e 1 pessoa, virada = o campo elétrico).
# Recurso novo: `mapa` (mapa de 1894 com alfinete). Lido por filme.py com EP=ep3.py; o texto vem de roteiro.txt.
# Acabamento por época: 1899–1921 sépia, 1968 em preto e branco de 35 mm; a única cor é o brilho do tubo.
# ATE=<n> corta o filme nas n primeiras seções (amostra dos primeiros ≈ 2 min para a 2ª aprovação do Lucas).
import os, re
A, I = 'arquivo/', 'ia/'
X = lambda i: i if '/' in i else I + i + '.png'          # nome solto = imagem de IA; com barra = arquivo/
def C(i, **k): return ('cheia', dict(img=X(i), **k))
def Pa(i, **k): return ('papel', dict(img=X(i), **k))
def L(i, viz=(), **k): return ('lousa', dict(img=X(i), viz=[X(v) for v in viz], **k))
def R(i, lugar, ano, **k): return ('rotulo', dict(img=X(i), lugar=lugar, ano=ano, **k))
def M(i, ponto, lugar, ano, **k): return ('mapa', dict(img=A + i, ponto=ponto, lugar=lugar, ano=ano, **k))
def F(texto, i, **k): return ('faixa', dict(texto=texto, img=X(i), **k))
def V(ref, texto): return ('versiculo', dict(ref=ref, texto=texto))
def N(i, itens): return ('numeros', dict(img=X(i), itens=itens))
def K(texto): return ('capitulo', dict(texto=texto))
AP = lambda clipe, **k: dict(tipo='apres', clipe=clipe, **k)
COLE, REMB = A + 'rembrandt-0.jpg', A + 'rembrandt-2.jpg'   # rembrandt-0 é o Thomas Cole de 1834, com a estrela
PALAVRAS = [('Field', '01', 'FIELD'), ('Round about', '02', 'ROUND ABOUT'), ('Unto you', '03', 'UNTO YOU')]

S = [
 AP('p1'),                                                                                         # título falado
 [("There is a", *C('tubo_sobre')), ("that went dark", *C('tubo_escuro')), ("It has no", *F('NO WIRE. NO SWITCH.', 'tubo_sobre')),
  ("And on Christmas", *M('mapa-calhan.jpg', (0.5417, 0.4444), 'CALHAN, COLORADO', 'Christmas Eve, 1968')),
  ("with nothing touching", *C('mao_escura', cy=0.0, acende=("lit up", X('tubo1968'))))],
 [("Tesla had given", *C(A + 'labtesla-0.jpg')), ("His name was", *Pa('amos', nome='AMOS PRUITT')), ("He was fifty-eight", *C('amos_rebanho')),
  ("So Tesla wrote", *Pa('lampiao', entra=True)), ("He gave him", *C('quatro_dedos')), ("all four from", *C('biblia'))],
 [("Star was not", *C(COLE)), ("Every Christmas card", *Pa('cartoes', entra=True)), ("But there are", *F('LUKE 2: THIRTEEN VERSES', 'biblia')),
  ("The star belongs", *Pa(A + 'magos.jpg', nome='THE WISE MEN · MATTHEW 2')), ("What the shepherds", *C('g_dentro'))],
 [("Tonight, you can", *C('biblia_janela')), ("And before this", *C('bate'))],
 [("Amos always said", *Pa('amos_velho')), ("So why would", *C(A + 'descarga.jpg')), ("spend Christmas Eve", *C('convite')), ("And why did", *C('avo_pasto'))],
 AP('p7'),                                                                                         # «I'm Nathan Cole»
 # ── cena 1: véspera de Natal de 1899 ──
 [("On Christmas Eve", *M('mapa-springs.jpg', (0.5052, 0.5), 'COLORADO SPRINGS', 'Christmas Eve, 1899', chega=1.9, cai=1.0)), ("with six hundred", *C('amos_rebanho')),
  ("They belonged to", *C(A + 'camp-r.jpg', pb=True)), ("Cattlemen would not", *Pa(A + 'sheepraid-r.jpg')),
  ("and on Sundays", *C('banco')), ("He had not", *Pa(A + 'pikes-ave-r.jpg', pb=True)), ("Not since he", *C('nora')), ("and buried her", *C('cova')),
  ("He never said", *F('BUSY WITH OTHER PEOPLE', 'banco'))],
 [("He could hear", *C('sinos')), ("And then, by", *C('clarao')), ("The sheep got", *C('ovelhas')), ("and his own", *C('maos_luz')),
  ("Then it was", *C('escuridao')), ("Amos said that", *C('chapeu'))],
 [("He left the", *C('caminha')), ("What he found", *C('barracao')), ("with a tall", *Pa(A + 'lab-exterior.jpg', pb=True)),
  ("Great danger", *C('placa')), ("And in the", *C('tesla_porta'))],
 [("Nikola Tesla was", *R(A + 'tesla1896-3.jpg', 'NIKOLA TESLA', 'Forty-three years old')), ("He had come", *C('tesla_bobina')), ("and when he", *C(A + 'labext-0.jpg')), ("People in town", *Pa(A + 'pikes-ave-r.jpg')),
  ("That December, a", *C('fotografo')), ("and they were", *C(A + 'labtesla-0.jpg'))],
 [("Amos, as he", *C('amos_soleira')), ("Tesla did not", *C('tesla_ouve')), ("Tesla held the", *C('convite'))],
 [("So Amos told", *C('lampiao')), ("If God had", *C('amos_costas')), ("Tesla looked at", *Pa(A + 'tesla1896-1.jpg', pb=True)),
  ("The night his", *C('g_campo'))],
 [("Then he asked", *Pa(COLE)), ("Tesla asked him", *C('lampiao', sombra=True)), ("Neither could my", *C('mae')), ("So he turned", *C('lampiao_baixo')),
  ("and he told", *C('amos_costas')), ("When it was", *C('punhos'))],
 # ── 1968 ──
 [("Sixty-nine years later", *R('fazenda', 'NEAR CALHAN, COLORADO', 'Christmas Eve, 1968')), ("sat alone in", *C('cozinha_tv')), ("Her name was", *Pa('clara', nome='CLARA')),
  ("The only family", *C('casa_walter')), ("His name was", *Pa('walter', nome='WALTER')), ("They had not", *F('THREE YEARS OF SILENCE', 'casa_walter'))],
 [("It was about", *Pa(A + 'ovelhas-r.jpg', pb=True)), ("The power company", *C('walter')), ("and Walter, who", *C('assina')), ("Now steel towers", *Pa('torres')),
  ("and the wires", *C('torres_noite')), ("Clara had not", *Pa('clara_janela')), ("She kept that", *C('cortina_fechada'))],
 [("And in the", *C('gaveta')), ("It had lit", *Pa('amos_velho')), ("So every Christmas", *C('avo_pasto')), 
  ("It never lit", *F('TWENTY-ONE YEARS', 'avo_lado', cy=0.0)), ("He stood there", *C('ceia')), ("Clara used to", *C('mao_luva'))],
 # ── a primeira palavra ──
 [("So here is", *K('The First Word'))],
 [("And there were", *V('LUKE 2:8', 'And there were in the same country shepherds abiding in the field, keeping watch over their flock by night.'))],
 [("Field, said Tesla", *F('FIELD', 'g_campo')), ("Luke tells you", *C('tesla_recita')), ("He never says", *C('g_vigia')), ("He says that", *Pa(A + 'cuyp-r.jpg')),
  ("That is a", *C('carroca')), ("Jerusalem was six", *C('g_jerusalem')), ("And the light", *C(A + 'flinck-r.jpg'))],
 [("So tonight, do", *Pa('poltrona')), ("Take it to", *C('cozinha_vazia')), ("The side of", *C('cama_feita')), ("Read verse eight", *C('biblia')),
  ("That is your", *F('THAT IS YOUR FIELD', 'cozinha_vazia'))],
 [("Amos told Tesla", *C('amos_costas')), ("Tesla did not", *C('lampiao')), ("The second one", *K('The Second Word'))],
 [("And, lo, the angel", *V('LUKE 2:9', 'And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid.')),
  ("and they were", *C('g_rostos'))],
 [("Round about", *F('ROUND ABOUT', 'g_dentro')), ("A star is", *C(COLE)), ("This was not", *C('g_dentro')),
  ("When Rembrandt drew", *Pa(REMB, nome='REMBRANDT, 1634')), ("He tore the", *C(A + 'rembrandt-ceu.jpg')), ("and he let", *C(A + 'rembrandt-gado.jpg'))],
 [("And then, as", *C('tesla_ouve')), ("He was three", *C('neve')), ("He stroked the", *C('gato')), ("And when it", *C('gato_halo')),
  ("like the aureola", *F('LIKE THE AUREOLA OF A SAINT', 'gato_halo')), ("He wrote that", *C('tesla_velho')), ("His father said", *Pa('pai')),
  ("But the boy", *C('menino')), ("It can only", *V('NIKOLA TESLA · A STORY OF YOUTH TOLD BY AGE, 1939', 'It can only be God, I concluded.'))],
 [("It had come", *Pa(A + 'moises2-r.jpg')), ("on the far", *C(A + 'moisesmet.jpg')),
  ("And he looked", *V('EXODUS 3:2', 'And he looked, and, behold, the bush burned with fire, and the bush was not consumed.')),
  ("Moses hid his", *Pa(A + 'fetti.jpg')), ("The men at", *C('g_rostos')), ("So the first", *Pa(A + 'mezzo-r.jpg')), ("Fear not", *F('FEAR NOT', A + 'bloemaert.jpg')),
  ("Remember the order", *N('g_vigia', [('First the light', '01', 'THE LIGHT'), ('Then the fear', '02', 'THE FEAR'), ('Then the voice', '03', 'THE VOICE')])),
  ("Most people run", *C(A + 'metpast-r.jpg', pb=True))],
 AP('p27', dividida=X('g_rostos')),
 # ── a Apollo 8 ──
 [("In the farmhouse", *C('cozinha_tv')), ("Three Americans were", *Pa(A + 'nasa-s68-50265.jpg', nome='APOLLO 8', pb=True)), ("and by most", *C('salas')),
  ("And one of", *V('APOLLO 8 · DECEMBER 24, 1968', 'For all the people back on Earth, the crew of Apollo 8 has a message that we would like to send to you.')),
  ("Then they took", *C(A + 'nasa-as08-12-2193.jpg', pb=True))],
 [("When they said", *Pa(A + 'nasa-s68-55815-r.jpg')), ("and the house", *C('relogio_fogao')), ("It was Christmas", *C('fazenda')), ("She opened the", *C('gaveta'))],
 AP('p30', janela=A + 'flinck-r.jpg'),
 [("Lord, I am", *C('g_vigia', sombra=True)), ("Nobody saved me", *C('cozinha_vazia')), ("But you came", *C('g_campo')),
  ("The people that", *V('ISAIAH 9:2', 'The people that walked in darkness have seen a great light.')), ("Let me be", *C(A + 'honthorst.jpg')),
  ("When it frightens", *C('punhos')), ("And if there", *C('bate'))],
 # ── a terceira palavra e a virada ──
 [("And that brings", *K('The Third Word')), ("Amos had to", *Pa('carroca'))],
 [("In the church", *C('natal_servio')), ("and that winter", *F('THE SIXTH OF JANUARY', 'natal_servio')), ("So Tesla told", *R('lab_neve', 'COLORADO SPRINGS', 'January 6, 1900'))],
 [("For unto you", *V('LUKE 2:11', 'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.'))],
 [("Unto you, said", *F('UNTO YOU', A + 'honthorst.jpg')), ("The angel had", *Pa(A + 'poussin-r.jpg')), ("And then he", *C(A + 'tissotanjo-r.jpg')), ("He even gave", *C('g_manjedoura')),
  ("Amos told him", *C('amos_soleira')), ("If this was", *C('banco'))],
 [("Tesla did not", *Pa(A + 'tesla1890-2.jpg')), ("That same winter", *C('fotografo')), ("Three ordinary light", *Pa(A + 'lampadas.jpg', nome='COLORADO SPRINGS, 1899')), ("and shining, with", *C(A + 'lampadas.jpg')),
  ("Now Tesla took", *C('caixote')), ("He put it", *C('tubo_escuro')), ("Then he called", *C('chave'))],
 [("And the tube", *C('tubo_escuro', acende=("filled with", X('tubo_acende')))), ("Amos almost dropped", *C('amos_perfil')), ("He looked up", *C('amos_manga')), ("There is no", *F('THERE IS NO WIRE', 'tubo_acende', fy=0.84)),
  ("So Amos walked", *C('amos_longe')), ("And the light", *C('amos_apagou')), ("He turned around", *C('amos_volta'))],
 [("What did you", *C('dois_noite')), ("And Tesla said", *F('THAT IS YOUR ANSWER', 'dois_noite', fy=0.86))],
 [("It is the", *C('tubo_escuro')), ("You did not", *Pa('amos_longe')), ("But there is", *C('campo_livro')), ("Engineers have a", *C(A + 'labext-1.jpg')),
  ("Michael Faraday gave", *Pa(A + 'faraday.jpg', nome='MICHAEL FARADAY')), ("They call it", *F('THE FIELD', 'campo_livro'))],
 [("And then he", *C('dois_noite')), ("And there were", *V('LUKE 2:8', 'And there were in the same country shepherds abiding in the field.')), ("I cannot make", *C('tesla_ceu')),
  ("I can only", *C(A + 'lampadas.jpg')), ("They did not", *C('g_rostos')), ("It came to", *C('g_porta')), ("and they were the", *C('g_campo')),
  ("And that is", *F('NOT A STAR', COLE)), ("It was all", *F('THEY WERE IN THE FIELD', 'g_dentro'))],
 # ── a quarta palavra ──
 [("Then he gave", *K('The Fourth Word')), ("Go", *F('GO', 'g_correm')), ("Let us now", *V('LUKE 2:15–16', 'Let us now go even unto Bethlehem … And they came with haste.')),
  ("Because the light", *C('g_escuro')), ("The angels were", *Pa(A + 'bloemaert.jpg')), ("And not one", *C('g_correm')), ("He closed Amos's", *C('maos_fecham')),
  ("And Tesla said", *C('amos_apagou', sombra=True))],
 [("The next day", *C('diario')), ("Four years later", *C('demolicao')), ("And every Christmas", *C('avo_pasto')),
  ("Field", *N('mao_luva', [*PALAVRAS, ('Go', '04', 'GO')])), ("I have hold", *Pa('amos_velho')), ("He died in", *C('lapide'))],
 [("But Tesla left", *Pa(A + 'tesla1896-1.jpg', pb=True)), ("The very next", *C('carta')),
  ("He wrote that", *V('TESLA TO THE RED CROSS · CHRISTMAS 1900', '… ere long all human beings on this globe, as one, will turn their eyes to the firmament above, with feelings of love and reverence, thrilled by the glad news:')),
  ("Brethren", *V('TESLA TO THE RED CROSS · CHRISTMAS 1900', '“Brethren! We have a message from another world, unknown and remote.”'))],
 [("And on Christmas", *C('rua_ceu')), ("And when it", *C('casaco'))],
 # ── clímax: o pasto, 1968 ──
 [("Clara walked out", *C('clara_pasto')), ("A thin moon", *C('lua')), ("She could hear", *C('torres_noite')), ("because that was", *Pa('avo_lado')),
  ("She took off", *C('luva')), ("And she held", *C('clara_ergue', cy=0.0)), ("Field", *F('FIELD', 'clara_ergue'))],
 [("And the tube", *C('mao_escura', cy=0.0, acende=("filled with", X('tubo1968')))), ("A pale, shaking", *C('tubo_perto')), ("She could see", *C('geada')), ("She turned it", *Pa('tubo1968')), ("And then she", *C('clara_cima', cy=0.0))],
 [("It was the", *C('fios')), ("The thing that", *Pa('assina')), ("The thing she", *Pa('cortina')), ("was pouring out", *C('fios')), ("right down over", *C('dupla', cy=0.0)), ("holding up a", *Pa('avo_lado')),
  ("Round about, she", *F('ROUND ABOUT', 'dupla')), ("Unto you", *F('UNTO YOU', 'dupla')), ("And then she", *C('clara_quieta')), ("There was only", *C('casa_walter', sombra=True))],
 [("She did not", *C('estrada')), ("with the tube", *C('banco_carro')), ("and she knocked", *C('varanda')), ("He opened it", *C('walter_porta')), ("She could not", *C('mostra')),
  ("And Walter looked", *C('walter_olha')), ("And she said", *Pa('mostra')), ("Then neither of", *Pa('walter_olha')), ("He just went", *C('walter_casaco'))],
 [("Before midnight, two", *C('dois_velhos')), ("holding one light", *C('maos_dois'))],
 # ── epílogo ──
 [("Walter died in", *L('dois_velhos', ['walter', 'clara'])), ("The family still", *C('familia')), ("Before anyone sits", *C('mesa_posta')), ("whoever held the", *C('bate')),
  ("or call one", *C('telefone'))],
 [("There is one", *Pa('biblia_janela')), ("Back to the", *C('g_voltam')),
  ("He says that", *V('LUKE 2:20', 'And the shepherds returned, glorifying and praising God for all the things that they had heard and seen')), ("They had stood", *C('g_dentro'))],
 AP('p52'),
 [("Count the stars", *N('biblia_janela', [*PALAVRAS, ('And when you', '04', 'GO')])), ("One door, or", *C('varanda')),
  ("Not the one", *Pa('telefone')), ("The one who is", *C('amos_rebanho'))],
 AP('p54'),
 [("Tesla's laboratory at", *Pa(A + 'lab-base.jpg', pb=True)), ("the bulbs that", *Pa(A + 'lampadas.jpg')), ("the halo he", *Pa(A + 'tesla1890-2.jpg')), ("his Christmas message", *Pa(A + 'tesla1896-1.jpg', pb=True)),
  ("the voices from", *Pa(A + 'nasa-s68-55742.jpg')), ("and a glass", *Pa('torres')), ("Amos, Clara, Walter", *L('amos', ['clara', 'walter'])), ("are how this", *C('tubo_sobre'))],
 AP('p56'),
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, *_ in _s: assert _n(_fr) in _n(_t), f'p{_i + 1}: frase «{_fr}» fora do texto'
SEQ = [f'p{i + 1}' for i in range(len(S))][:int(os.environ.get('ATE', len(S)))]
SEQ.insert(1, 'VINHETA')
APRES = {f'p{i + 1}' for i, s in enumerate(S) if isinstance(s, dict)}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(S) if isinstance(s, dict)}
DIVIDIDA = {f'p{i + 1}': s['dividida'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('dividida')}
JANELA = {f'p{i + 1}': s['janela'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('janela')}
PLANOS = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, list)}
FALA = {}
SALTO = 0
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {CLIPE[f'p{i + 1}']: _txt[i] for i, s in enumerate(S) if isinstance(s, dict)}
