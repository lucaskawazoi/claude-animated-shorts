# Episódio 2 do The Fourth Watch (TFW2, vai ao ar ter 22/12/2026 21h BRT): «Nikola Tesla Said The Moment Before You Fall Asleep
# Is A Door — And Explained Who Is Knocking». Cumpre a promessa do fim do episódio 1. Molde: DNA.md §4 do Sacred Signal.
# Lido por filme.py com EP=ep2.py. O texto vem de roteiro.txt (um parágrafo por seção, a mesma fonte da narração);
# aqui fica só a decupagem: tipo de seção, clipe do apresentador e os planos (frase do corte → molde).
# ATE=<n> corta o filme nas n primeiras seções (amostra dos primeiros ≈ 2 min para a 2ª aprovação do Lucas).
import os, re
A, I = 'arquivo/', 'ia/'
def C(i, **k): return ('cheia', dict(img=(i if '/' in i else I + i), **k))
def Pa(i, **k): return ('papel', dict(img=(i if '/' in i else I + i), **k))
def L(i, viz=(), **k): return ('lousa', dict(img=(i if '/' in i else I + i), viz=[v if '/' in v else I + v for v in viz], **k))
def R(i, lugar, ano, **k): return ('rotulo', dict(img=(i if '/' in i else I + i), lugar=lugar, ano=ano, **k))
def F(texto, i): return ('faixa', dict(texto=texto, img=(i if '/' in i else I + i)))
def V(ref, texto): return ('versiculo', dict(ref=ref, texto=texto))
def N(i, itens): return ('numeros', dict(img=(i if '/' in i else I + i), itens=itens))
AP = lambda clipe, **k: dict(tipo='apres', clipe=clipe, **k)
T62, T96, T90 = A + 'tesla1896-0.jpg', A + 'tesla1896-0.jpg', A + 'tesla1890-0.jpg'
EXP, LUZ = A + 'experimenter-0.jpg', A + 'luz-0.jpg'

S = [
 AP('p1'),                                                                                         # 0–1 %: título falado
 [("He said it", *R('henry_rua.png', 'NEW YORK CITY', 'Spring 1919')), ("to a young man", *Pa('maos_provas.png', entra=True)),
  ("His name was", *Pa('henry.png', nome='HENRY ASHFORD')), ("He was twenty-three", *R(A + 'trincheira-1.jpg', 'ARGONNE FOREST, FRANCE', 'Autumn 1918', pb=True)),
  ("That afternoon, in", *C('prova_onda.png'))],
 [("Not a prescription", *Pa('remedios.png')), ("A wave, and", *C('biblia.png', sombra=True)), ("Tesla told him", *C('tesla_perfil.png'))],
 [("Most people think", *C('cama_olhos.png')), ("The moment his", *C('bombas.png', sombra=True)), ("Tesla told him", *Pa('porta_luz.png', entra=True)),
  ("Tonight, you can", 'grade', dict(texto='THREE PLACES'))],
 [("And fifty-one years", *R('hospital1970.png', 'THE BRONX, NEW YORK', 'August 1970')), ("Henry took that", *C('henry_carteira.png')),
  ("He used it", *Pa('danny.png')), ("So why would", *C(A + 'teslacoil-0.jpg', sombra=True)), ("tell a shaking", *Pa('sentado.png', entra=True))],
 AP('p6'),                                                                                         # «I'm Nathan Cole»
 # ── cena 1: 1919 ──
 [("In the spring", *L(T90, [A + 'wardenclyffe-0.jpg', A + 'teslacoil-0.jpg'], nome='NIKOLA TESLA')), ("The fortune was", *C('tesla62.png')),
  ("His great tower", *R(A + 'wardenclyffe-0.jpg', 'WARDENCLYFFE, LONG ISLAND', 'Torn down 1917')), ("But a magazine", *Pa(EXP, entra=True)), ("and its editor", *C('revista_aberta.png')),
  ("under the title", *F('MY INVENTIONS', 'prova_onda.png'))],
 [("Somebody had to", *C('henry_rua.png')), ("That somebody was", *C('henry_escada.png'))],
 [("Henry had grown", *C('fazenda.png')), ("In the fall", *R(A + 'argonne-0.jpg', 'MEUSE-ARGONNE, FRANCE', 'Sept. 26 – Nov. 11, 1918')), ("the biggest battle", *Pa(A + 'trincheira-0.jpg')),
  ("He came home", *Pa(A + 'parada-1.jpg')), ("But at night", *C('cama_olhos.png')), ("he heard the", *C('bombas.png', sombra=True)),
  ("and he sat", *C('sentado.png')), ("The army doctors", *Pa('medico.png')), ("Shell shock", *F('SHELL SHOCK', 'medico.png')),
  ("They told him", *Pa('noite_janela.png'))],
 [("So he did", *C('noite_janela.png')), ("It was the", *C('cama_olhos.png', sombra=True))],
 [("By his account", *Pa('pergunta.png')), ("He looked at", *C('tesla_olha.png')), ("They were shaking", *C('maos_provas.png'))],
 [("Tesla, as Henry", *C(A + 'tesla1896-1.jpg')), ("Is it worse", *F('WAKE, OR FALL?', 'sentado.png')),
  ("Henry stared at", *C('henry_encara.png')), ("Tesla nodded, as", *Pa('tesla_costas.png')), ("Then he picked", *Pa(EXP, entra=True))],
 [("It was a", *C('revista_aberta.png')),
  ("Every time, before", *V('NIKOLA TESLA · MY INVENTIONS, 1919', 'Every time, before falling asleep, images of persons or objects flit before my view. When I see them I know that I am about to lose consciousness.')),
  ("If they are", *C('olhos_fechados.png'))],
 [("You see, Tesla", *L(T90, ['olhos_fechados.png'])), ("I have been", *C('smiljan.png')), ("Most men fall", *Pa('cama_olhos.png')),
  ("I learned to", *F('I LEARNED TO STAND IN IT', 'olhos_fechados.png'))],
 [("Henry asked him", *Pa('pergunta.png')), ("Tesla took a", *C('cesto.png')), ("In the margin", *C('tesla_lapis.png')),
  ("Then he drew", *C('prova_onda.png')), ("This, he said", *F('THIS IS THE DOOR', 'prova_onda.png'))],
 [("Henry thought the", *C('henry_rua_noite.png')), ("He folded the", *C('casaco_dobra.png')), ("Come back on", *L(A + 'tesla1890-3.jpg', ['prova_onda.png'])),
  ("I will show", *Pa('porta_luz.png'))],
 # ── segunda linha do tempo: 1970 ──
 [("Fifty-one years later", *R('bronx_va.png', 'THE BRONX, NEW YORK', 'Summer 1970')), ("Henry Ashford was", *Pa('henry_velho.png', nome='HENRY ASHFORD')),
  ("Three nights a", *C('henry_jornal.png')), ("reading the newspaper", *C('hospital1970.png'))],
 [("That summer, the", *Pa(A + 'medevac-1.jpg')), ("One of them", *Pa('danny.png', nome='DANNY NOVAK')), ("He had a", *C('danny_perna.png')),
  ("not since the", *C(A + 'medevac-0.jpg', sombra=True))],
 [("He would doze", *C('danny_cadeira.png')), ("So he stopped", *C('danny_vigia.png')), ("He sat up", *C('porta_enfermaria.png'))],
 [("On a hot", *C('relogio2.png')), ("Not reading. Not", *C('danny_vigia.png', sombra=True)), ("Henry knew the", *L('henry_velho.png', ['danny.png'])),
  ("He had worn", *Pa('sentado.png'))],
 [("He pulled a", *C('cadeira_cama.png')), ("Inside, folded into", *C('henry_carteira.png')), ("with a pencil", *C('pagina_dobrada.png'))],
 # ── o primeiro lugar ──
 [("So here is", 'capitulo', dict(texto='The First Place'))],
 [("He opened the", *C('biblia.png')), ("Jacob was running", *C('jacob_deserto.png')), ("and Esau had", *Pa('esau.png')),
  ("So Jacob fled", *C('jacob_deserto.png', sombra=True))],
 [("And he lighted", *V('GENESIS 28:11', 'And he lighted upon a certain place, and tarried there all night, because the sun was set; and he took of the stones of that place, and put them for his pillows, and lay down in that place to sleep.')),
  ("and he took", *C('jacob_pedra.png'))],
 [("Tesla made Henry", *L(A + 'tesla1890-1.jpg', ['jacob_pedra.png'])), ("A man who", *C('jacob_pedra.png', sombra=True)),
  ("Not a soldier", *Pa('trincheira_dorme.png')), ("But not so", *Pa('noite_janela.png'))],
 [("And then, in", *C('jacob_pedra.png')),
  ("And he dreamed", *V('GENESIS 28:12', 'And he dreamed, and behold a ladder set up on the earth, and the top of it reached to heaven: and behold the angels of God ascending and descending on it.')),
  ("behold the angels", *C(A + 'jacob-0.jpg')), ("And, behold, the Lord", *C(A + 'jacobdore-0.jpg')),
  ("And, behold, I am", *V('GENESIS 28:15', 'And, behold, I am with thee, and will keep thee in all places whither thou goest.'))],
 [("Then Jacob woke", *C('jacob_acorda.png')), ("Surely the Lord", *V('GENESIS 28:16', 'Surely the LORD is in this place; and I knew it not.')),
  ("And he was", *V('GENESIS 28:17', 'And he was afraid, and said, How dreadful is this place! this is none other but the house of God, and this is the gate of heaven.'))],
 [("The gate of", *F('THE GATE OF HEAVEN', A + 'jacob-0.jpg')), ("A stone pillow", *C('jacob_pedra.png')), ("Jacob did not", *C(A + 'jacobdore-0.jpg', sombra=True)),
  ("And I knew", *F('AND I KNEW IT NOT', 'cama_olhos.png')), ("Most people, Tesla", *C('quarto_moderno.png'))],
 [("So tonight, when", *C('quarto_moderno.png')), ("Surely the Lord", *F('SURELY THE LORD IS IN THIS PLACE', 'quarto_moderno.png')),
  ("Say it to", *Pa('abajur.png')), ("Then turn out", *C('vela_noite.png'))],
 [("Henry tried it", *R('lowereast.png', 'LOWER EAST SIDE, NEW YORK', '1919')), ("He lay on", *C('cama_olhos.png')), ("Then he closed", *C('bombas.png', sombra=True)),
  ("He sat up", *C('sentado.png')), ("and crumpled it", *C('amassa.png')), ("He nearly threw", *C('janela_aberta.png')),
  ("In the morning", *Pa('alisa.png')), ("He never could", *C('prova_onda.png'))],
 # ── o segundo lugar ──
 [("That is the", 'capitulo', dict(texto='The Second Place')), ("The second, Tesla", *C('tesla_biblia.png'))],
 [("He turned to", *C(A + 'job-0.jpg')), ("and who lay", *C(A + 'job-1.jpg', sombra=True)),
  ("When I lie", *V('JOB 7:4', 'When I lie down, I say, When shall I arise, and the night be gone? and I am full of tossings to and fro unto the dawning of the day.'))],
 [("Tossings to and", *Pa('sentado.png')), ("And then he", *C('elihu.png')),
  ("For God speaketh", *V('JOB 33:14', 'For God speaketh once, yea twice, yet man perceiveth it not.')),
  ("In a dream", *V('JOB 33:15–16', 'In a dream, in a vision of the night, when deep sleep falleth upon men, in slumberings upon the bed; Then he openeth the ears of men, and sealeth their instruction.'))],
 [("Count, Tesla said", *N('biblia.png', [('Once', '01', 'ONCE'), ('twice', '02', 'TWICE')])), ("And look where", *C(A + 'teslacoil-2.jpg')),
  ("In slumberings upon", *F('IN SLUMBERINGS UPON THE BED', 'cama_olhos.png')), ("The very moment", *C('sentado.png', sombra=True))],
 [("And a few", *C('cafe.png')), ("He keepeth back", *V('JOB 33:18', 'He keepeth back his soul from the pit, and his life from perishing by the sword.'))],
 [("Henry had seen", *Pa(A + 'trincheira-0.jpg')), ("And here was", *Pa('cafe.png')), ("The guns come", *C('tesla_costas.png', sombra=True)),
  ("Whatever stands closest", *F('CLOSEST WALKS IN FIRST', 'porta_luz.png')), ("So put something", *C('biblia.png'))],
 [("That is the", *C('vela_noite.png')), ("A verse beside", *Pa('biblia.png', entra=True))],
 AP('tarefa2', dividida=I + 'quarto_moderno.png'),
 # ── volta a 1970 e oração ──
 [("In the hospital", *C('pagina_cobertor.png')), ("The pencil wave", *C('pagina_velha.png')),
  ("and under them", *N('pagina_velha.png', [("Tesla's", '01', 'GENESIS 28:16'), ('careful', '02', 'JOB 33:14'), ('references', '03', 'REVELATION 3:20')]))],
 [("Danny asked who", *Pa('danny.png')), ("Danny laughed for", *C('danny_ri.png')), ("And then he", *C('danny_vigia.png')),
  ("Does it work", *F('DOES IT WORK?', 'pagina_cobertor.png'))],
 [("Henry told him", *Pa('henry_velho.png')), ("But I have", *L('henry_velho.png', ['henry.png'])), ("And then he", *C('maos_oracao.png'))],
 AP('oracao'),
 [("Lord, I am", *C('vela_noite.png', sombra=True)), ("Surely thou art", *C('maos_oracao.png')), ("Speak to me", *C('cama_olhos.png')),
  ("I will both", *V('PSALM 4:8', 'I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.'))],
 # ── o terceiro lugar e a virada de Tesla ──
 [("And that brings", 'capitulo', dict(texto='The Third Place')), ("the one Tesla", *L(A + 'tesla1890-2.jpg', ['porta_luz.png']))],
 [("Revelation, chapter three", *C(LUZ)),
  ("Behold, I stand", *V('REVELATION 3:20', 'Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.'))],
 [("Tesla asked Henry", *C('henry_olha_quadro.png')), ("Copies hung in", *C('escola_dominical.png')),
  ("The Light of", *R(LUZ, 'WILLIAM HOLMAN HUNT', 'The Light of the World, 1851–53')), ("Christ at night", *C('luz_lanterna.png')),
  ("knocking at an", *C('luz_porta.png', sombra=True))],
 [("Look at the", *C('luz_porta.png')), ("And for the", *Pa('henry_olha_quadro.png')), ("There is no", *F('NO HANDLE ON THE OUTSIDE', 'luz_porta.png')),
  ("That door can", *C('porta_dentro.png'))],
 [("He is standing", *C('luz_lanterna.png')), ("He will not", *C('porta_dentro.png', sombra=True)), ("And then he", *C(A + 'teslacoil-1.jpg')),
  ("years before he", *L(A + 'tesla1890-1.jpg', [A + 'teslacoil-2.jpg']))],
 [("Tesla had designed", *R(A + 'niagara-1.jpg', 'NIAGARA FALLS POWER PLANT', 'c. 1912')), ("In a wire", *Pa('patente.png')),
  ("It rushes forward", *C('onda_papel.png')), ("Today, the current", *C('tomada.png')), ("one hundred and", 'grade', dict(texto='120 TIMES A SECOND'))],
 [("And every time", *C('onda_papel.png', sombra=True)), ("Zero", 'grade', dict(texto='ZERO')), ("Engineers have a", *C('prova_onda.png')),
  ("The zero crossing", *F('THE ZERO CROSSING', 'onda_papel.png')), ("It is the", *C('chave_faca.png'))],
 [("Falling asleep, Tesla", *C('crepusculo.png')), ("For one moment", *F('NEITHER AWAKE NOR ASLEEP', 'olhos_fechados.png')), ("Your guard is", *C('cama_olhos.png')),
  ("That is your", *C('prova_onda.png')), ("The one moment", *Pa('porta_luz.png', entra=True)), ("And that, he", *Pa('tesla_perfil.png'))],
 [("Most men cross", *C('costas.png')), ("The fear walks", *C('bombas.png', sombra=True)), ("But the one", *C('luz_lanterna.png')),
  ("And the handle", *F('THE HANDLE IS ON YOUR SIDE', 'porta_dentro.png'))],
 [("Then he took", *C('tesla_lapis.png')),
  ("Genesis twenty-eight, sixteen", *N('prova_onda.png', [('Genesis', '01', 'GENESIS 28:16'), ('Job', '02', 'JOB 33:14'), ('Revelation', '03', 'REVELATION 3:20')])),
  ("And beside the", *F('OPEN IT', 'prova_onda.png'))],
 # ── clímax da linha 2 ──
 [("In the hospital", *C('hospital1970.png', sombra=True)), ("Danny read the", *C('danny_le.png')), ("Danny read Jacob's", *C('biblia_hospital.png')),
  ("Surely the Lord", *F('SURELY THE LORD IS IN THIS PLACE', 'danny_le.png'))],
 [("Then Henry told", *L('henry_velho.png', ['pagina_velha.png', 'luz_porta.png'])), ("When you feel", *C('danny_vigia.png')),
  ("Just say, come", *F('COME IN', 'porta_dentro.png')), ("And let him", *C('luz_lanterna.png'))],
 [("Danny asked if", *Pa('danny.png')), ("Then he asked", *C('abajur.png')), ("Danny looked at", *C('danny_vigia.png', sombra=True))],
 [("Henry sat in", *C('escuro_cadeira.png')), ("Once, Danny jerked", *C('maos_sobem.png')), ("And Henry heard", *Pa('henry_velho.png')),
  ("Come in", *F('COME IN', 'escuro_cadeira.png')), ("Then his hands", *C('manha_enfermaria.png'))],
 [("In the morning", *C('manha_enfermaria.png', sombra=True)), ("Henry let him", *C('pagina_cobertor.png'))],
 # ── epílogo ──
 [("Henry Ashford died", *Pa('henry_velho.png', pb=True)), ("Danny Novak went", *C('danny_enfermeiro.png')), ("sitting with patients", *Pa('danny_enfermeiro.png'))],
 [("He kept the", *C('moldura.png')), ("And when his", *C('filho2004.png')), ("Danny took the", *C('moldura_maos.png'))],
 [("By then, the", *C('pagina_velha.png')), ("A wave drawn", *C('tesla_lapis.png')), ("for a farm boy", *Pa('fazenda.png')),
  ("Genesis twenty-eight. Job", *N('pagina_velha.png', [('Genesis', '01', 'GENESIS 28'), ('Job', '02', 'JOB 33'), ('Revelation', '03', 'REVELATION 3:20')])),
  ("And two words", *F('OPEN IT', 'pagina_velha.png'))],
 # ── tarefas, comentário, declaração, próximo ──
 AP('p62', dividida=I + 'biblia.png'),
 [("Genesis chapter twenty-eight", *N('biblia.png', [('Genesis', '01', 'GENESIS 28:16'), ('Job', '02', 'JOB 33:14–18'), ('Revelation', '03', 'REVELATION 3:20')])),
  ("Then turn out", *C('abajur.png')), ("say two words", *F('COME IN', 'porta_dentro.png'))],
 AP('p64'),
 [("Tesla's own words", *Pa(EXP)), ("the alternating current", *Pa(A + 'niagara-1.jpg')), ("the Meuse-Argonne", *Pa(A + 'argonne-0.jpg')),
  ("and Holman Hunt's", *Pa(LUZ)), ("Tesla's words to", *L('henry.png', ['danny.png', 'prova_onda.png'])), ("and one spoiled", *C('prova_onda.png'))],
 AP('p66'),
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, *_ in _s: assert _n(_fr) in _n(_t), f'p{_i + 1}: frase «{_fr}» fora do texto'
SEQ = [f'p{i + 1}' for i in range(len(S))][:int(os.environ.get('ATE', len(S)))]
if os.environ.get('VINHETA', '1') == '1': SEQ.insert(1, 'VINHETA')   # vinheta da marca depois do título (Lucas, Ilha TFW2 19/12 15h44)
APRES = {f'p{i + 1}' for i, s in enumerate(S) if isinstance(s, dict)}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(S) if isinstance(s, dict)}
DIVIDIDA = {f'p{i + 1}': s['dividida'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('dividida')}
PLANOS = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, list)}
FALA = {'p42': 10.0}   # a oração: o «it» final de «taught it» é baixo e o corte pela energia o perdia (conferido no filme, 19/12)
SALTO = 0
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {CLIPE[f'p{i + 1}']: _txt[i] for i, s in enumerate(S) if isinstance(s, dict)}
