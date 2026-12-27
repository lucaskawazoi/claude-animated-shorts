# Episódio 4 do The Fourth Watch (TFW4, vai ao ar ter 29/12/2026 21h BRT): «Nikola Tesla Said The Years You Wasted Are Not Gone
# — And Explained How God Gives Them Back». Cartão de variação: ~/.local/share/my-hub/sacred-signal/ep4/cartao.md (1896 e 1936,
# Minnesota e Lago Superior, viúva de fazenda e construtor de barcos, chave queimada + rolha, 1 número e 1 pergunta por 7 noites,
# virada = magnetismo remanente). Recurso novo: `giz` (desenho a giz no tempo da fala: a conta dos anos e a virada).
# `gira` = a chave sobre a rolha girando de verdade, vista de cima. Lido por filme.py com EP=ep4.py; o texto vem de roteiro.txt.
# Acabamento por época: 1873–1896 sépia, 1936 preto e branco neutro, 1999 foto colorida desbotada.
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
def K(texto): return ('capitulo', dict(texto=texto))
def G(nome, *passos, **k): return ('giz', dict(nome_q=nome, passos=list(passos), **k))     # passo = (frase, atraso, op, …)
TIGELA = dict(img=X('tigela_cima'), centro=(0.5025, 0.4615, 0.2886), sprite='img/chave-tigela.png', tam=0.98, zoom=1.18)
BALDE = dict(img=X('balde_cima'), centro=(0.4955, 0.4625, 0.2655), sprite='img/chave-balde.png', tam=0.98, zoom=1.3, sombra_f=0.6)
def Gi(nome, base, ang=(), tig=(), **k): return ('gira', dict(nome_q=nome, **base, ang=list(ang), tig=list(tig), **k))   # (frase, atraso, graus)
AP = lambda clipe, **k: dict(tipo='apres', clipe=clipe, **k)
JOEL, TPAES, COLHE = A + 'joel-michelangelo.jpg', A + 'tissotpaes-0.jpg', A + 'colhedoras-0.jpg'
SW, NS = (0.496, 0.4055), (0.563, 0.2805)               # sudoeste de Minnesota e margem norte do lago no mapa de 1877
J225 = 'And I will restore to you the years that the locust hath eaten, the cankerworm, and the caterpiller, and the palmerworm, my great army which I sent among you.'

S = [
 AP('p1'),                                                                                         # título falado
 [("He wrote it", *Pa(A + 'tesla1890-0.jpg', nome='NIKOLA TESLA')), ("in a letter", *C('carta_escreve')), ("to a farm widow", *C('ellen_longe')), ("Her name was", *Pa('ellen', nome='ELLEN DAHL')),
  ("and she had", *C('ellen_janela')), ("Locusts", *F('LOCUSTS', A + 'gaf-ovos.jpg'))],
 [("The envelope held", *C('envelope')), ("It opened nothing", *C('chave')), ("The desk it", *C('fogo_escritorio')), ("But he told", *Pa('chave_dedos', entra=True)),
  ("And forty years", *C('neblina')), ("that key brought", *F('FOUR MEN HOME', 'neblina', fy=0.80))],
 [("Most people think", *C('carta_queima')), ("the kindest thing", *C('cinzas')), ("But that is", *Pa(JOEL, nome='THE PROPHET JOEL')), ("God does not", *C('g_joel')),
  ("He says that", *F('HE WILL RESTORE THEM', 'campo_volta'))],
 [("Tonight, you are", *C('caneta')), ("the years that", *G('conta0', ("the years that", 0.1, 'conta', 13, 450, 390, 260, 1.6), foco=(0.5, 0.5, 1.04, 1.12))),
  ("Then one question", *G('pergunta0', ("Then one question", 0.1, 'palavra', 'What is left?', 960, 420, 190), ("asked for seven", 0.0, 'conta', 7, 770, 640, 150, 0.9), foco=(0.5, 0.52, 1.0, 1.06))),
  ("By the seventh", *C('cartao_biblia'))],
 [("But why would", *C('tesla_janela')), ("about grasshoppers", *Pa(A + 'gaf-um.jpg')), ("And how does", *C('chave_mesa'))],
 AP('p7'),                                                                                         # «I'm Nathan Cole»
 # ── cena 1: 1873 ──
 [("On the twelfth", *M('mapa-1877.jpg', SW, 'SOUTHWESTERN MINNESOTA', 'June 12, 1873', chega=2.0, cai=1.1, eixo=0.27)), ("saw a snowstorm", *C('nuvem_gaf')), ("It was a", *C('trigo_ellen')), ("She had been", *C('casal1873')),
  ("Then the snowstorm", *C('nuvem_gaf', cy=0.2)), ("and it was", *C('gaf_ceu'))],
 [("They were Rocky", *Pa(A + 'gaf-prancha.jpg', nome='ROCKY MOUNTAIN LOCUST · 1877')), ("They ate the wheat", *C('gaf_trigo')), ("They ate the garden", *C('horta')), ("They ate the harness", *C('arreio')),
  ("and the handles", *C('forcado')), ("By her account", *C('colcha')), ("They ate the quilt", *C('colcha_furos'))],
 [("And they left", *Pa(A + 'gaf-ovos.jpg')), ("Five summers in", *F('FIVE SUMMERS', 'terra_nua')), ("The governor called", *C('igreja_oracao')), ("And in August", *C('nuvem_vai'))],
 [("But five summers", *C('terra_nua')), ("They had borrowed", *C('livro_divida')), ("and it took", *C('casal_arado')), ("Her husband died", *C('cadeira_vazia')),
  ("One night that", *C('ellen_conta')), ("Twenty-two years", *G('conta22', ("Twenty-two years", 0.0, 'conta', 22, 270, 430, 200, 2.2), foco=(0.5, 0.5, 1.0, 1.05))),
  ("she could put", *C('ellen_conta', cy=0.2))],
 # ── o incêndio ──
 [("That was the", *C('jornal1895')), ("On the thirteenth", *R('incendio_ny', 'SOUTH FIFTH AVENUE, NEW YORK', 'March 13, 1895')), ("went up like", *C('fogo_escritorio')), ("Nikola Tesla's laboratory", *Pa(A + 'twain-lab.jpg', nome='MARK TWAIN IN THE LABORATORY, 1894')),
  ("He was thirty-eight", *Pa(A + 'tesla1890-2.jpg')), ("I am in", *V('NIKOLA TESLA · MARCH 1895', '“I am in too much grief to talk … The work of half my lifetime … swept away in a fire that lasted only an hour or two.”')),
  ("Everything is gone", *F('I MUST BEGIN OVER AGAIN', 'ruinas'))],
 [("One reporter watched", *C('ruinas')), ("He saw Tesla", *C('ajoelha')), ("He blew the", *C('roda')), ("And then he threw", *C('arremessa')), ("You can still", *Pa('jornal1895')),
  ("What the reporter", *C('fuligem')), ("And that one", *C('bolso'))],
 [("Ellen read the", *C('ellen_jornal')), ("And then she", *C('ellen_escreve')), ("She did not", *C('ellen_janela')), ("You lost half", *C('ellen_escreve', sombra=True)),
  ("You are a", *F('WHERE DO THE YEARS GO?', 'ellen_escreve'))],
 [("No answer came", *C('caixa_correio')), ("there was a", *C('envelope_porta'))],
 # ── 1936 ──
 [("Forty years later", *M('mapa-1877.jpg', NS, 'LAKE SUPERIOR, MINNESOTA', 'Summer, 1936', chega=1.7, cai=0.9, eixo=0.27)), ("in a white", *C('casa_branca')), ("where she rented", *C('pescadores')),
  ("She was eighty-two", *Pa('ellen82', nome='ELLEN, EIGHTY-TWO')), ("the hottest that", *C('calor36')), ("a man knocked", *C('bate_porta'))],
 [("His name was", *Pa('emmett', nome='EMMETT ROWE')), ("He had been", *C('estaleiro')), ("until he started", *C('bar_mao')), ("He had not", *C('emmett_agua', sombra=True)),
  ("he had lost nineteen", *G('conta19', ("he had lost nineteen", 0.1, 'conta', 19, 370, 430, 200, 1.6), foco=(0.5, 0.5, 1.0, 1.05))), ("And he had", *C('colete')), ("It was the cork", *C('rolha'))],
 [("People told her", *C('vizinhas')), ("She gave him", *C('cama_barcos')), ("he was fixing", *C('conserta')), ("But he would", *C('mesa_homens')), ("He took his", *C('degrau_escuro')),
  ("Ellen let that", *C('ellen_tela'))],
 # ── a primeira página ──
 [("The first page", *K('The First Page')), ("began with a", *C('pagina1'))],
 [("That which the", *V('JOEL 1:4', 'That which the palmerworm hath left hath the locust eaten; and that which the locust hath left hath the cankerworm eaten; and that which the cankerworm hath left hath the caterpiller eaten.')),
  ("and that which the cankerworm", *C('g_exercitos'))],
 [("You have counted", *C('tesla_mesa')), ("I counted for", *C('ruinas_neve')), ("But read it", *Pa('pagina1')), ("Left", *F('LEFT', 'g_exercitos')), ("The palmerworm left", *Pa(A + 'gaf-um.jpg')),
  ("The locust left", *C('gaf_broto')), ("Army after army", *C(A + 'praga-exodo.jpg')), ("and every one", *C('g_talo'))],
 [("Then he told", *C('escada')), ("But that same", *Pa(A + 'niagara.jpg', nome='NIAGARA FALLS POWER HOUSE')), ("Nobody had to", *C('escada', sombra=True)), ("The fire only", *C('ruinas', sombra=True)),
  ("It never got", *C('tesla_maos'))],
 [("So tonight, write", *C('caneta')), ("Put it in", *C('cartao_biblia')), ("instead of counting", *C('gaf_trigo')), ("What is left", *F('WHAT IS LEFT?', 'cartao_biblia'))],
 [("Ellen did not", *C('ellen_fogao')), ("A cracked stove", *C('fogao')), ("She very nearly", *C('pagina_fogo')), ("And then she", *K('The Second Page'))],
 [("When they were", *V('JOHN 6:12', 'When they were filled, he said unto his disciples, Gather up the fragments that remain, that nothing be lost.'))],
 [("Everybody remembers", *Pa(TPAES)), ("Hardly anybody", *C('g_multidao')), ("He could have", *Pa(A + 'paes-swart.jpg')), ("And he sent", *C('g_recolhem')), ("They had started", *C('g_cinco')),
  ("They came back", *F('TWELVE BASKETS FULL', 'g_doze', fy=0.8))],
 [("Then he told", *C('tesla_mesa')), ("In the winter", *R('vala', 'NEW YORK', 'Winter, 1886')), ("left him with", *C('escritorio_vazio')), ("and Nikola Tesla", *C('vala_tesla')), ("The boss looked", *C('maos_brancas')),
  ("Get in the", *F('GET IN THE DITCH', 'vala')), ("Tesla was sure", *C('vala_tesla', sombra=True)), ("But there was", *C('mestre')), ("And the foreman", *Pa(A + 'ny-gravura.jpg', nome='BROADWAY, NEW YORK')) , ("And by spring", *C('lab_liberdade')),
  ("He had to", *C('vala_cima'))],
 [("That is a", *C('migalha')), ("The whole year", *C('vala', sombra=True)), ("This is one", *C('fragmentos')), ("Something you know", *C('ferramenta')), ("Somebody you met", *C('dois_banco')), ("A scar that", *C('cicatriz'))],
 AP('p29', dividida=X('cesto')),
 # ── o degrau ──
 [("On the ninth", *C('ellen_prato')), ("It took her", *C('dois_degrau')), ("And Emmett looked", *C('emmett_agua')), ("Somebody did that", *Pa('nuvem_gaf')), ("Nobody did this", *C('bar_mao')),
  ("I had a trade", *C('oficina_vazia')), ("and I had", *C('alianca')), ("I was the", *F('I WAS THE LOCUST', 'dois_degrau'))],
 [("Ellen got up", *C('ellen_volta')), ("She put her", *C('pagina_mao'))],
 [("It was about", *C('cartas')), ("His father", *Pa('pai_padre')), ("One afternoon he", *C('bolsos')), ("And his mother", *C('mae_notas')),
  ("Go and enjoy", *V('NIKOLA TESLA · MY INVENTIONS, 1919', '“Go and enjoy yourself. The sooner you lose all we possess, the better it will be. I know that you will get over it.”')), ("He conquered it", *C('cartas_largadas'))],
 [("So I know", *Pa(A + 'tesla-perfil.jpg', pb=True)), ("The years that", *C('ruinas_neve')), ("and the years", *C('bolsos')), ("And when I", *C('fragmentos')), ("The Lord did", *C('g_multidao')),
  ("He only asked", *F('ONLY THE PIECES', 'g_recolhem'))],
 [("Emmett read that", *C('emmett_le')), ("And then he", *C('prato_porta')), ("and he sat", *C('mesa_cheia'))],
 AP('p35', janela=COLHE),
 [("Lord, you know", *C('cadeira_oracao')), ("You know which", *C('terra_nua')), ("and you know", *C('bar_mao', sombra=True)), ("I have been", *C('gaf_trigo')), ("and I am", *C('ellen_conta')),
  ("You said that", *C('campo_volta')), ("I do not", *C('neve_janela')), ("But I am", *C('virada')), ("Show me what", *C('g_talo')), ("And do not", *C('migalha')), ("Amen", *C('vela_janela'))],
 # ── a terceira página ──
 [("Then there was", *K('The Third Page')), ("And the key", *C('chave'))],
 [("It was the", *C('pagina3')), ("Fill a bowl", *C('tigela_enche')), ("Float a cork", *C('chave_rolha')), ("Then take your", *C('mao_sai')), ("Do not help", *F('DO NOT HELP IT', 'mao_sai'))],
 [("Ellen did it", *C('ellen_tigela')),
  ("At first, the", *Gi('tigela', TIGELA, [("At first, the", -0.5, -158), ("only drifted", 0.4, -140), ("it began to", 0.0, -132), ("like something making", 0.3, 20), ("It swung a", 0.9, 104), ("and came back", 0.6, 66), ("and stopped", 0.3, 75),
    ("She pushed it", 0.3, 75), ("with her finger", 0.2, -70), ("It came back", 0.1, -70), ("It came back", 1.0, 82), ("She turned the", 0.0, 73), ("The bowl turned", 1.2, 76)],
    [("At first, the", -0.5, 0), ("She turned the", 0.2, 0), ("The bowl turned", 0.7, -118)])),
  ("It swung a", *Gi('tigela', dict(TIGELA, zoom=1.42))), ("She turned the", *Gi('tigela', TIGELA)), ("The teeth of", *F('NORTH', 'ellen_tigela', fy=0.80))],
 [("The day before", *C('escrivaninha')), ("No one has", *Pa('chave')), ("The fire did", *C('fogo_escritorio')), ("The little wheel", *C('roda')), ("But the key", *F('THE KEY WAS IRON', 'fuligem'))],
 # ── a virada, a giz ──
 [("Every piece of", *G('virada', ("Every piece of", 0.0, 'chave'), ("full of little", 0.2, 'imas'), ("Then comes the", 0.3, 'fogo'), ("It shakes every", 0.0, 'solta'), ("And then it", 0.6, 'esfria'),
    ("Now, the earth", 0.5, 'norte'), ("And one by", 0.0, 'vira'), foco=(0.5, 0.5, 1.0, 1.05))),
  ("they quarrel", *G('virada', foco=(0.62, 0.46, 1.5, 1.6))), ("Then comes the", *G('virada', foco=(0.5, 0.55, 1.0, 1.05))), ("For an hour", *C('brasa')), ("And then it", *G('virada', foco=(0.5, 0.5, 1.04, 1.0))),
  ("so gently that", *C('ruinas_neve')), ("But the iron", *G('virada', foco=(0.62, 0.46, 1.5, 1.42))), ("And when it is", *G('virada', foco=(0.55, 0.48, 1.0, 1.06)))],
 [("It was not", *C('g_gilbert')), ("put an iron", *C('g_ferreiro')), ("It all came", *V('WILLIAM GILBERT · DE MAGNETE, 1600', '“… it is from its position in cooling … that verticity is put into the iron.”')),
  ("And by chance", *C('fuligem'))],
 [("There is a", *C('chave_dedos')), ("It is called", *G('palavra', ("It is called", 0.35, 'palavra', 'REMANENCE', 960, 300, 200), ("It means what", 0.4, 'palavra', 'what remains', 960, 480, 100), ("Remanence. Remnant", 0.7, 'palavra', 'REMNANT', 960, 740, 200),
    ("They come from", 0.3, 'risco', 560, 860, 1360, 860), foco=(0.5, 0.4, 1.12, 1.18))), ("And the prophet", *Pa(JOEL)), ("Seven verses after", *C('g_joel')), ("whom the Lord", *V('JOEL 2:32', '… and in the remnant whom the LORD shall call.')),
  ("Remanence. Remnant", *G('palavra', foco=(0.5, 0.5, 1.0, 1.05)))],
 [("And before the", *C('g_joel')), ("Turn ye even", *V('JOEL 2:12', 'Turn ye even to me with all your heart')), ("He does not", *C('virada')), ("He says, turn", *F('TURN', 'virada'))],
 [("You asked me", *C('ellen_janela')), ("They do not", *C('tesla_mesa')), ("They are in", *F('THEY ARE IN THE IRON', 'chave_dedos')), ("And I will", *V('JOEL 2:25', J225.split(', the canker')[0])), ("He does not", *C('g_volta')),
  ("He says, the", *F('THE YEARS', 'g_volta')), ("The fire is", *C('ruinas_neve')), ("and everything that", *C('chave_rolha')), ("waiting to see", *Gi('tigela2', dict(TIGELA, zoom=1.42), [("waiting to see", 0.0, -30), ("which way you", 0.8, 84), ("That is how", 0.0, 75)], [("waiting to see", 0.0, 0)])),
  ("That is how", *C('tesla_mesa', cy=0.3)), ("He takes the", *C('fragmentos')), ("and he makes", *G('virada2', ("and he makes", -9.0, 'chave'), ("and he makes", -9.0, 'imas'), ("and he makes", -3.0, 'norte'), ("and he makes", 0.0, 'vira', 0.07), foco=(0.5, 0.48, 1.0, 1.08)))],
 # ── clímax: a neblina ──
 [("The night that", *C('ellen_porta82')), ("Then she put", *C('maos_chave')), ("Keep it, she", *C('ellen_mao_porta')), ("I know where", *F('I KNOW WHERE I AM', 'ellen_mao_porta', fy=0.8))],
 [("Eleven days later", *C('pescadores', sombra=True)), ("so he took", *C('barco_sai')), ("It was a", *C('lago_calmo')), ("But the water", *C('remos', cy=0.8)), ("And where all", *C('vapor_lago')), ("It came across", *C('neblina_parede')), ("In two minutes", *C('neblina_proa'))],
 [("There was no", *C('neblina', sombra=True)), ("The compass was", *C('bussola')), ("Somewhere there was", *C('neblina_proa')), ("Nels pointed one", *C('nels_lado')), ("His older boy", *C('filho_lado')), ("Three good men", *C('tres_rumos')),
  ("They rowed for", *C('remos'))],
 [("Then Emmett asked", *C('balde')), ("and he took", *C('chave_barco')), ("A key does", *C('chave_barco', sombra=True)), ("It needed a", *F('IT NEEDED A CORK', 'balde'))],
 [("He had one", *C('colete_barco')), ("It was all", *Pa('rolha')), ("He set it", *C('rolha_balde')), ("He laid the", *Gi('balde', BALDE)), ("Wait, he said", *C('quatro_balde', cy=0.15))],
 [("It drifted", *Gi('balde', BALDE, [("It drifted", -0.4, -60), ("And then it", 0.0, -42), ("like something making", 0.6, 60), ("It swung a", 1.0, 132), ("and it came", 0.8, 88), ("and it stopped", 0.4, 100)], [("It drifted", -0.4, 0)])),
  ("Four men bent", *C('quatro_balde')), ("It swung a", *Gi('balde', dict(BALDE, zoom=1.6))), ("And on that", *F('NORTH IS HOME', 'pedras')), ("That way, said", *C('emmett_rumo'))],
 [("Without the cork", *C('chave_fundo')), ("Without the key", *C('rolha_deriva')), ("It took what the fire", *Pa('chave')), ("and it took", *Pa('rolha'))],
 [("They stopped every", *C('remos_ritmo')), ("And a little", *C('filho_escuta')), ("He could hear", *C('pedras')), ("And up above", *C('casa_lampadas'))],
 [("She met them", *C('porta_luz')), ("Four", *F('FOUR', 'porta_luz')), ("And Ellen Dahl", *C('mao_casaco')), ("So that is", *C('ellen_olhos'))],
 # ── epílogo: a conta ──
 [("She died two", *C('cadeira_ellen')), ("Emmett Rowe never", *C('emmett_barco')), ("and he built", *C('barcos_porto')), ("And when Nels", *C('velho_1999')),
  ("After that night", *G('soma', ("for twenty-one more", 0.0, 'palavra', '21', 960, 200, 150), ("for forty-four", 0.2, 'palavra', '44', 960, 370, 150), ("had sixty-three", 0.2, 'palavra', '63', 960, 540, 150),
    ("It came to", 0.0, 'risco', 780, 650, 1140, 650), ("a hundred and", 0.1, 'palavra', '128', 960, 790, 210), foco=(0.5, 0.48, 1.06, 1.12)))],
 [("The bottle took", *G('total', ("The bottle took", 0.3, 'conta', 19, 130, 100, 130, 1.2, 20), ("nineteen years", 0.2, 'palavra', '19', 1700, 160, 130), ("One night in", 0.4, 'conta', 128, 130, 340, 100, 2.6, 45),
    ("a hundred and", 0.3, 'palavra', '128', 1680, 730, 190), foco=(0.5, 0.5, 1.0, 1.02))), ("And I will", *F('I WILL RESTORE THE YEARS', 'casa_lampadas', fy=0.82))],
 [("The key is", *C('cozinha_hoje')), ("on the same", *C('chave_rolha_hoje')), ("And the locusts", *Pa(A + 'gaf-prancha.jpg')), ("and a wedding", *C('colcha_furos')), ("There are none", *F('NONE', 'ultimo_gaf')), ("No one has", *C('ultimo_gaf')),
  ("Ellen Dahl outlived", *C('trigo_velha'))],
 AP('p58'),
 [("And if the", *C('neve_janela')), ("On that last", *C('cartao_biblia')), ("And I will", *V('JOEL 2:25', J225)), ("my great army", *C('g_exercitos')), ("That field never", *C('g_volta'))],
 AP('p60'),
 [("The fire of", *C('incendio_ny')), ("the brass wheel", *Pa('roda')), ("and what Tesla", *Pa('jornal1895')), ("the ditch", *C('vala')), ("the card table", *Pa('mae_notas')), ("the five summers", *Pa(A + 'gaf-prancha.jpg')),
  ("and iron that", *C('g_gilbert')), ("Ellen, Emmett, the", *L('ellen', ['emmett', 'chave'])), ("are how this", *C('cozinha_hoje'))],
 AP('p62'),
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, _m, _k in _s:
            for _f in [_fr, *(x[0] for c in ('passos', 'ang', 'tig') for x in _k.get(c, []))]: assert _n(_f) in _n(_t), f'p{_i + 1}: frase «{_f}» fora do texto'
SEQ = [f'p{i + 1}' for i in range(len(S))][:int(os.environ.get('ATE', len(S)))]
SEQ.insert(1, 'VINHETA')
APRES = {f'p{i + 1}' for i, s in enumerate(S) if isinstance(s, dict)}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(S) if isinstance(s, dict)}
DIVIDIDA = {f'p{i + 1}': s['dividida'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('dividida')}
JANELA = {f'p{i + 1}': s['janela'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('janela')}
PLANOS = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, list)}
FALA = {}
RESPIRO = {'p45': 1.3, 'p54': 0.8, 'p56': 0.6}   # os três pontos altos: as setas viradas, «so that is what they were for», «I will restore to you the years»
SALTO = 0
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {CLIPE[f'p{i + 1}']: _txt[i] for i, s in enumerate(S) if isinstance(s, dict)}
