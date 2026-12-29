# Episódio 5 do The Fourth Watch (TFW5, vai ao ar sex 01/01/2027 21h BRT): «Nikola Tesla Said God Answers At 3, 6 And 9
# — And Explained The 3 Words To Pray Each Time». Cartão de variação: ~/.local/share/my-hub/sacred-signal/ep5/cartao.md (1938 e 1977,
# Hotel New Yorker e Brooklyn, ascensorista, relógio que zumbe e não anda, três alarmes por nove dias, virada = três correntes).
# Recurso novo: `circula` (a palavra circulada a lápis vermelho na Bíblia de 1890 e na revista de 1919). `relogio` = ponteiros de verdade
# sobre a foto do relógio (treme, parte na palavra, é acertado). Lido por filme.py com EP=ep5.py; o texto vem de roteiro.txt.
# Acabamento por época: 1938 preto e branco, 1977 foto colorida desbotada, Bíblia gravura, 1882 sépia, hoje foto morna.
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
def Li(i, **k): return ('lista', dict(img=X(i), **k))   # o papel dos três alarmes; linhas/marca/rodape = [(frase, atraso)]
def N(i, *itens, **k): return ('numeros', dict(img=X(i), itens=list(itens), **k))                     # (frase, número, texto)
def G(nome, *passos, **k): return ('giz', dict(nome_q=nome, passos=list(passos), **k))     # passo = (frase, atraso, op, …)
def Ci(pag, *riscos, cx=745, w=1150, **k):                                                  # risco = (frase, atraso, caixa em px da página)
    cy = sum(r[2][1] + r[2][3] for r in riscos) / 2 / len(riscos); return ('circula', {**dict(img=A + pag + '.jpg', de=(1300, cy, 2560), para=(cx, cy, w), riscos=list(riscos)), **k})
def Re(*hora, velho=False, **k): return ('relogio', dict(img=X('relogio77' if velho else 'relogio'), centro=(0.5, 0.4121, 0.1693), hora=list(hora), **(dict(tinta=(38, 32, 26), verm=(150, 52, 36)) if velho else {}), **k))
AP = lambda clipe, **k: dict(tipo='apres', clipe=clipe, **k)
MC, MT, A2, A3, A10, EE = 'biblia-1203', 'biblia-1176', 'biblia-1283', 'biblia-1285', 'biblia-1295', 'ee1919'
T33, NT, POSTER, POUSSIN, TERREM, VEUCRUZ = A + 'tesla33-0.jpg', A + 'nt-0.jpg', A + 'poster369.jpg', A + 'poussin-0.jpg', A + 'terremoto-limpo.jpg', A + 'cruztissot2-0.jpg'
FOGO, NORTE = (240, 138, 66), (250, 214, 110)

S = [
 AP('p1', horas=[(2.94, '3'), (3.87, '6'), (4.79, '9')]),                                                                                         # título falado
 [("In the winter", *R('hotel_fora', 'HOTEL NEW YORKER, MANHATTAN', 'Winter, 1938')), ("who hid from", *C('armario_dentro')), ("His name was", *Pa('ben38', nome='BEN HARLAN')), ("and he ran", *C('elevador')), ("And every afternoon", *C('elevador_sai')), ("he stopped his", *C('corredor33')),
  ("stepped into a", *C('armario_entra')), ("and pulled the", *C('armario_porta')), ("At ten past", *C('corredor_volta'))],
 [("At home in", *C('cozinha38')), ("It was plugged", *C('tomada_eua')), ("You could hear", *Re(("You could hear", 0, 3.0), zoom=(1.0, 1.05))), ("But the hands", *Re(("But the hands", 0, 3.0), zoom=(1.35, 1.5))), ("and neither Ben", *C('casal_olha'))],
 [("Nobody in that", *C('toalhas')), ("except for one", *Pa(T33, nome='NIKOLA TESLA · 1933')), ("He was eighty-one", *C('tesla_cama')), ("and his door", *C('corredor_portas'))],
 [("You have probably", *Pa(POSTER)), ("with Nikola Tesla's", *C(POSTER)), ("People will tell", *C('g_ceu')), ("Or that you", *C('caderno')), ("six times at", *C('caderno', z=1.45)), ("But open your", *C('biblia_mesa')),
  ("The third hour", *Ci(A2, ("The third hour", 0.15, (347, 2469, 754, 2511)), chega=0.7)), ("The sixth hour", *Ci(MT, ("The sixth hour", 0.15, (634, 1738, 845, 1770)), chega=0.7)),
  ("The ninth hour", *Ci(A3, ("The ninth hour", 0.15, (709, 360, 1103, 401)), chega=0.7, cx=780)),
  ("They are times", *N('biblia_mesa', ("Nine in the", '3', 'NINE A.M.'), ("Noon", '6', 'NOON'), ("And three in", '9', 'THREE P.M.'), ja=True))],
 [("Tonight, you are", *Li('celular_noite', linhas=[("you are going", 0.0), ("you are going", 0.35), ("you are going", 0.7)], rodape=[("for nine days", 0.0)], entra=True)), ("a prayer so", *C('semaforo'))],
 [("But why would", *C('g_ceu', cy=0.8)), ("And how did", *Re(("And how did", 0, 3.0), zoom=(1.15, 1.25))), ("save a woman's", *C('maquina')), ("thirty-nine years later", *C('horizonte_escuro'))],
 AP('p8'),                                                                                         # «I'm Nathan Cole»
 # ── o quarto 3327 ──
 [("It was true", *C('maos_cobertor')), ("One night in", *Pa(A + 'pombos-1941.jpg', nome='A NEW YORKER FEEDING THE PIGEONS, 1941')), ("Nikola Tesla went", *C('tesla_noite')), ("and a taxicab", *C('taxi')), ("He refused a", *C('tesla_lobby')),
  ("He went up", *R('quarto', 'HOTEL NEW YORKER', 'Room 3327')), ("and he got", *C('tesla_cama', cy=0.7))],
 [("Now, Tesla did", *Pa(NT)), ("He wrote that", *Ci(EE, ("divisible by three", -0.5, (1090, 784, 1349, 815)), de=(1116, 900, 2200), para=(1130, 800, 860), chega=3.2)),
  ("And if he", *C('tesla_perfil')), ("So a man", *C('elevador_sai')), ("every single day", *F("THREE O'CLOCK", 'pulso38', fy=0.82)), ("was never going", *C('corredor_portas'))],
 [("One Monday in", *C('porta_aberta')), ("You are in", *C('ben_para')), ("What happens at", *F('WHAT HAPPENS AT THREE?', 'porta_aberta', fy=0.8))],
 [("Ben had an", *C('toalhas')), ("But nobody had", *C('ben_conta')), ("Her name was", *C('sapatos')), ("It was polio", *C('hospital_banco')), ("The hospital had", *C('pulmao38')), ("It was the", *R('hospital_banco', 'AUGUST 19, 1937', "Three o'clock"))],
 [("Where Ben's mother", *C('pendulo')), ("And after the", *C('cortejo')), ("So Ben went", *C('ponteiros')), ("and he turned", *Re(("and he turned", 0.1, 8.08), ("back to three", 0.35, 3.0), morto=True, zoom=(1.0, 1.05))), ("and he pulled", *C('fio_solto')), ("he plugged it", *C('tomada_eua')), ("It hums, he", *Re(("It hums, he", 0, 3.0), zoom=(1.5, 1.62))),
  ("It was always", *C('banquinho')), ("There was some", *C('casal_olha', cy=0.2)), ("And I never", *F('I NEVER ASKED HER', 'banquinho'))],
 [("Tesla did not", *C('quarto_dois')), ("Every night, said", *C('ben_reza2')), ("And then I", *C('ben_teto')), ("And what happens", *C('tesla_nuca_seco')), ("Nothing, said Ben", *F("IT DOESN'T MOVE", 'cozinha38'))],
 [("Tesla looked at", *C('peitoril_vazio')), ("He used to", *C('mao_pombo')), ("Now he was", *C('tesla_cama')), ("I need a", *C('saco')), ("Nine in the", *C('peitoril_manha')), ("Noon", *C('peitoril_meio')), ("And three in", *C('peitoril_tarde')),
  ("For nine days", *F('NINE DAYS', 'peitoril_tarde')), ("And Ben said", *C('ben_janela')), ("The same hours", *C('quarto_dois', cy=0.3))],
 # ── 1977 ──
 [("Now go forward", *M('brooklyn-1897.jpg', (0.205, 0.425), 'BROOKLYN, NEW YORK', 'July, 1977', chega=1.2, cai=0.35, z1=2.2, eixo=0.3)), ("Ben Harlan was", *Pa('ben83', nome='BEN HARLAN, EIGHTY-THREE')), ("and he still", *C('predio77')),
  ("Ruth, his wife", *C('foto_ruth')), ("The clock was", *C('cozinha77')), ("And every night", *C('ben83_cama'))],
 [("It came through", *C('parede')), ("A machine", *C('maquina')), ("The woman next", *Pa('lucy', nome='LUCY ORTEGA')), ("She had caught", *Pa('enfermaria52')), ("and she had", *C('lucy_janela')), ("because that time", *F('A MACHINE FOR HER', 'enfermaria52')),
  ("She could breathe", *C('lucy_senta')), ("The machine did", *C('maquina', sombra=True)), ("and her mother", *C('carmen_cuida2'))],
 [("It was the", *R('rua_calor', 'JULY 13, 1977', 'Over ninety degrees')), ("A little after", *('cheia', dict(img=X('cozinha_acesa'), apaga=("turned brown", X('cozinha_marrom'))))), ("Then the street", *C('rua_escura')), ("Then the whole", *C('horizonte_escuro')),
  ("And in the", *C('parede_escura')), ("Ben heard the", *F('THE MACHINE STOPPED', 'maquina_parada', fy=0.82))],
 # ── nove da manhã ──
 [("But go back", *R('quarto', 'ROOM 3327', 'January, 1938')), ("At nine o'clock", *C('mao_alpiste_seco')), ("Nothing came", *C('peitoril_vazio')), ("And behind him", *C('tesla_vidro_seco')), ("He had known", *C('livros'))],
 [("And it was", *Ci(MC, ("And it was", 0.35, (395, 1496, 815, 1536)), chega=0.8))],
 [("That is nine", *C('g_calvario')), ("Mark wrote down", *C('g_marcos')), ("The worst thing", *Pa(VEUCRUZ)), ("with the shops", *C('g_loja')), ("If you had", *C('g_discipulos')), ("what would you", *C('ben_janela')), ("I'd stay out", *C('armario_porta')),
  ("Yes, said Tesla", *C('maos_cobertor')), ("Now listen to", *C('tesla_palma'))],
 [("About seven weeks", *C('g_discipulos')), ("And suddenly there", *C('g_vento')), ("And there appeared", *C('g_linguas')), ("And when the", *C('g_multidao5')), ("Peter stood up", *C('g_pedro')),
  ("It is but", *Ci(A2, ("the third hour", 0.0, (347, 2469, 754, 2511)), chega=0.5))],
 [("It is not", *C('tesla_perfil')), ("God had every", *C('relogio_torre')), ("And he went", *F("HE WENT BACK TO NINE O'CLOCK", 'g_calvario')), ("and he filled", *C('g_vento')), ("So do not", *C('ben_reza2')), ("Put out the", *C('mao_alpiste_seco')),
  ("Lord, fill me", *F('LORD, FILL ME', 'peitoril_manha'))],
 AP('p24', dividida=('lista', 0, 5.50)),
 # ── meio-dia ──
 [("By the third", *C('peitoril_neve')), ("Ben brushed it", *C('mao_neve')), ("There's nobody coming", *C('peitoril_vazio', cy=0.2)), ("Then there will", *C('maos_cobertor'))],
 [("Now from the", *Ci(MT, ("the sixth hour", 0.1, (634, 1738, 845, 1770)), chega=0.7))],
 [("Noon, said Tesla", *C('g_trevas')), ("I think that", *C('tesla_parede')), ("Some people's dark", *C('ben_teto')), ("And some people's", *C('ruth_sol')), ("and everybody else", *C('almoco'))],
 [("And then he", *C('tesla_palma', z=1.3)), ("Peter was in", *C('g_terraco')), ("about the sixth", *Ci(A10, ("the sixth hour", 0.0, (342, 2159, 744, 2191)), chega=0.5)), ("The Bible says", *C('g_cozinha')), ("And it says", *Ci(A10, ("he saw heaven", 0.1, (380, 2291, 722, 2323)), chega=0.7)), ("The hour when", *C('g_trevas', cy=0.2)), ("is the hour", *C('g_ceu_aberto'))],
 [("So that is", *Li('tres_celular', feitas=1, marca=[("Lord, show me", 0.0)], entra=True)), ("You can say", *C('sanduiche', cy=0.7))],
 [("God hears you", *C('igreja_noite')), ("The hours were", *C('biblia_mesa')), ("Christians kept those", *C('g_horas')), ("And somewhere along", *Pa(POSTER)), ("and we forgot", *Ci(A3, ("that they were", 0.0, (709, 360, 1103, 401)), chega=0.5, cx=780))],
 # ── o apagão ──
 [("Carmen Ortega did", *C('porta_fresta')), ("When Ben pushed", *C('carmen_joelhos')), ("squeezing a rubber", *C('maos_bolsa')), ("She had called", *C('telefone77')), ("There were more", *C('incendios')), ("It might be", *C('carmen_rosto', cy=0.1)), ("It might be morning", *C('vela_curta'))],
 [("Ben got down", *C('ben_bolsa')), ("In ten minutes", *C('maos_velhas')), ("He gave it", *C('troca_bolsa')), ("And he saw", *C('vela_curta')), ("She would tire", *C('maos_bolsa', cy=0.2)), ("and then he", *C('maos_velhas', cy=0.2)), ("and then she", *C('carmen_joelhos', cy=0.2)), ("And some time", *F('ONE BREATH THAT NOBODY SQUEEZED', 'bolsa_parada', fy=0.8))],
 [("So he went", *C('escada')), ("One door opened", *C('porta_fresta')), ("It was the", *Pa('danny', nome='DANNY')), ("and most of", *C('calcada')), ("He came up", *C('danny_escada'))],
 AP('p34', janela=TERREM),
 [("Lord, you know", *C('vela_curta')), ("You know the", *C('armario_porta')), ("I have been", *C('corredor33')), ("Nine o'clock was", *C('g_calvario')), ("Noon was yours", *C('g_trevas')), ("Three o'clock was", *Pa(TERREM)), ("So come into", *C('porta_luz5')),
  ("I am not", *C('maos_velhas')), ("But I will", *C('cadeira83')), ("Amen", *C('vela_curta', sombra=True))],
 # ── três da tarde ──
 [("On the ninth", *C('peitoril_tarde')), ("And he was", *C('mao_pedra')), ("He was not", *C('armario_porta')), ("He had not", *F('NINE DAYS', 'armario_dentro')), ("He had been", *C('mao_pedra', cy=0.2))],
 [("And about the", *Ci(MT, ("the ninth hour", 0.0, (594, 1829, 842, 1860)), chega=0.7)), ("that is to", *C(TERREM)), ("why hast thou", *C(TERREM, cy=0.1, sombra=True))],
 [("I know what", *C('ben_janela')), ("You know half", *C('tesla_nuca_seco', z=1.25)), ("Two of the", *C('g_discipulos')), ("Now Peter and", *Ci(A3, ("being the ninth", 0.0, (709, 360, 1103, 401)), chega=1.6, cx=780)), ("They did not", *C('g_dois')), ("and they walked", *F("INTO THREE O'CLOCK", 'g_dois', fy=0.82)),
  ("And at the", *C('g_carregado')), ("He was more", *C('g_porta'))],
 [("And there Tesla", *C('quarto_dois')), ("Does it hum", *Re(("Does it hum", 0, 3.0), zoom=(1.2, 1.3))), ("Then there is", *F('THERE IS NOTHING WRONG WITH IT', 'cozinha38'))],
 # ── a virada, a giz ──
 [("What you hear", *G('uma', ("It goes up", 0.0, 'onda', 0, 2.35), ("And if a", 0.1, 'roda'), ("already turning", 0.2, 'embala'), ("But if the wheel", 0.9, 'para'), ("It pushes, and", 0.1, 'empurra', 2.4), foco=(0.40, 0.5, 1.12, 1.0))),
  ("But if the", *G('uma', foco=(0.62, 0.5, 1.0, 1.12))), ("It pushes, and", *G('uma', foco=(0.80, 0.46, 1.45, 1.6))), ("That is the", *Re(("That is the", 0, 3.0), zoom=(1.6, 1.75))), ("It has all", *C('tomada_eua')), ("It wants to", *Re(("It wants to", 0, 3.0), zoom=(1.0, 1.06))),
  ("And he looked", *C('quarto_dois', cy=0.3)), ("Every night", *C('ben_reza2')), ("All of it", *F('ALL OF IT AT ONCE', 'ben_reza2'))],
 [("There are only", *C('tesla_palma')), ("Tesla had found", *Pa(A + 'tesla-1885.jpg')), ("He had been", *C('doente')), ("that he could", *C('relogio_bolso')), ("And when he", *R('parque', 'BUDAPEST', 'February, 1882')), ("And he picked", *C('graveto'))],
 [("Do not send", *C('tesla_perfil', z=1.2)), ("Three is better", *C('tres_dedos')),
  ("Let one rise", *G('tres', ("Let one rise", 0.0, 'onda', 0, 4.4, True), ("let a second", 0.3, 'onda', 1, 4.4, True), ("a third", 0.0, 'onda', 2, 4.4, True), ("Evenly spaced", 0.1, 'palavra', '3', 280, 270, 120), ("Evenly spaced", 0.5, 'palavra', '6', 493, 270, 120, FOGO),
    ("Evenly spaced", 0.9, 'palavra', '9', 706, 270, 120, NORTE), ("The push goes", 0.0, 'campo'), ("And you can", 0.5, 'roda'), ("It gets up", 0.1, 'levanta'), foco=(0.32, 0.5, 1.3, 1.2))),
  ("Evenly spaced", *G('tres', foco=(0.28, 0.42, 1.35, 1.2))), ("And now there", *G('tres', foco=(0.5, 0.5, 1.0, 1.03))), ("And you can", *G('tres', foco=(0.80, 0.5, 1.25, 1.35))), ("It gets up", *G('tres', foco=(0.80, 0.5, 1.5, 1.25)))],
 [("That is how", *C('cidade_luz')), ("The next time", *C('torres_hoje')), ("count the heavy", *G('torre', ("count the heavy", -0.3, 'torre'), ("There will be", 0.45, 'fios', 3), ("Or six", 0.05, 'fios', 6), ("And once in", 0.5, 'fios', 9), foco=(0.5, 0.5, 1.0, 1.04))),
  ("It was never", *Pa(POSTER)), ("It is three", *G('tres', foco=(0.5, 0.5, 1.0, 1.05)))],
 [("So look at", *C('quarto_dois', cy=0.2)), ("The third hour", *Ci(MC, ("The third hour", 0.0, (395, 1496, 815, 1536)), chega=0.5)), ("One is not", *G('tres', foco=(0.28, 0.42, 1.3, 1.25))),
  ("At nine, he", *N('biblia_mesa', ("At nine, he", '3', 'HE FILLS'), ("At noon, he", '6', 'HE SHOWS'), ("And at three", '9', 'THE OTHER WAY'))), ("at the worst", *C(TERREM)), ("The other way", *C('g_porta'))],
 [("And he took", *Ci(A3, ("by the right", 0.1, (621, 960, 1168, 1003)), chega=0.8, cx=780)), ("and immediately his", *C('g_levanta'))],
 [("A hand, said", *C('g_mao')), ("At the ninth", *F('AT THE NINTH HOUR', 'g_mao')), ("It was Peter's", *Pa(POUSSIN)), ("God did not", *C('g_porta')), ("He lifted a", *C('g_anda')), ("So those are", *Li('g_mao', feitas=2, marca=[("Lord, lift me", 0.0)], entra=True))],
 # ── o pombo ──
 [("And something moved", *C('pombo')), ("It walked along", *C('pombo_come')), ("And Ben Harlan", *C('ben_ri')), ("You got your", *C('pombo_come', cy=0.3)), ("And Tesla closed", *C('maos_cobertor')), ("You were the", *F('YOU WERE THE ONE WHO HAD STOPPED', 'ben_janela')), ("There is a", *C('rodinha')),
  ("That kind can't", *Re(("That kind can't", 0, 3.0), zoom=(1.3, 1.4))), ("It only needs", *C('rodinha', cy=0.6))],
 [("The next day", *C('elevador')), ("and he was home", *C('neve_rua')), ("And Ruth was", *C('ruth_mesa')), ("He saw her", *C('ruth_rosto')), ("He had been", *C('armario_dentro')), ("And every single", *C('ruth_mesa', cy=0.2, sombra=True))],
 [("He waited until", *C('pulso38')), ("And he reached", *C('ben_alcanca')), ("and he found", *C('rodinha')), ("And the hands", *Re(("And the hands", 0, 3.0), parte=[("And the hands", 0.1)], corre=5, zoom=(1.0, 1.12))), ("And then he", *C('maos_ruth')), ("and he lifted", *C('ruth_pe'))],
 # ── os turnos ──
 [("Two people will", *C('tres_vela')), ("It has to be", *F('IT HAS TO BE THREE', 'tres_vela', fy=0.84)), ("One of you squeezes", *G('turnos', ("One of you squeezes", 0.0, 'onda', 0, 3.6, True), ("One of you squeezes", 0.6, 'palavra', 'CARMEN', 280, 285, 62), ("One of you gets", 0.0, 'onda', 1, 3.6, True), ("One of you gets", 0.5, 'palavra', 'DANNY', 515, 285, 62, FOGO),
    ("And one of", 0.1, 'onda', 2, 1.7, True), ("And one of", 0.6, 'palavra', 'BEN', 712, 285, 62, NORTE), foco=(0.32, 0.5, 1.45, 1.35))), ("Twenty minutes each", *C('descansa_danny')), ("You come up", *C('maos_danny'))],
 [("It had been", *R('copenhague', 'COPENHAGEN', '1952')), ("when the machines", *C('enfermaria52', cy=0.3)), ("more than a", *C('copenhague')), ("Now it was", *C('tres_vela', cy=0.3)), ("All night long", *C('ceu_vermelho')), ("Then the sun", *C('manha77')), ("One strong", *C('maos_danny')), ("One rising", *C('carmen_pronta')), ("One at rest", *C('descansa_danny'))],
 [("The man on", *C('radio')), ("So they pulled", *C('tomadas')), ("They left one", *C('abajur')), ("And nobody knew", *C('lampada_morta'))],
 [("Seventeen hours", *F('SEVENTEEN HOURS', 'manha77')), ("It was Danny's", *C('danny_bolsa')), ("Carmen was getting", *C('carmen_pronta')), ("And Ben was", *C('ben83_senta')), ("something began to", *Re(("something began to", 0, 9.6), velho=True, seg=108, zoom=(1.0, 1.10)))],
 [("He had missed", *C('fio_alto')), ("It couldn't start", *Re(("It couldn't start", 0, 9.6), velho=True, seg=108, zoom=(1.4, 1.55))), ("And Ben knew", *C('ben83_ouve')), ("The lamp is", *C('abajur')), ("Plug in her", *F('PLUG IN HER MACHINE', 'liga_maquina', fy=0.84))],
 [("In, and out", *C('maquina')), ("And Danny took", *C('danny_abre'))],
 [("Ben went back", *C('ben83_alcanca')), ("He looked at", *C('pulso77')), ("to set the", *Re(("to set the", 0.1, 9.6), ("And then he", 0.3, 15.0), velho=True, seg=0, morto=True, zoom=(1.0, 1.08))), ("It was the hour", *C('banquinho')), ("And he stood", *C('ben83_parede')),
  ("and he listened", *C('porta_lucy'))],
 # ── epílogo ──
 [("Danny drove an", *C('ambulancia')), ("Lucy lived to", *C('lucy69')), ("And the clock", *C('cozinha_lucy')), ("Every time that", *C('mao_hoje')), ("and people were", *C('cozinha_lucy', cy=0.2)), ("She wouldn't hear", *C('lucy69', cy=0.2)), ("A clock that", *Re(("A clock that", 0, 10.17), parte=[("A clock that", -1.0)], velho=True, seg=60, zoom=(1.0, 1.1)))],
 [("So tonight, three", *Li('celular_noite', feitas=0, marca=[("Lord, fill me", 0.0)], entra=True)), ("Noon", *Li('sanduiche', feitas=1, marca=[("Lord, show me", 0.0)])), ("Three in the", *Li('g_mao', feitas=2, marca=[("Lord, lift me", 0.0)])),
  ("By nine o'clock", *G('nove', ("By nine o'clock", 0.0, 'palavra', '9 AM', 330, 230, 100), ("you have prayed", 0.2, 'conta', 3, 250, 380, 170, 0.7), ("three words", 0.0, 'palavra', '3', 330, 780, 260), ("By noon, six", 0.0, 'palavra', 'NOON', 880, 230, 100), ("By noon, six", 0.25, 'conta', 6, 760, 380, 170, 0.7),
    ("By noon, six", 0.5, 'palavra', '6', 880, 780, 260, FOGO), ("By three, nine", 0.0, 'palavra', '3 PM', 1470, 230, 100), ("By three, nine", 0.25, 'conta', 9, 1290, 380, 170, 0.8), ("By three, nine", 0.6, 'palavra', '9', 1470, 780, 260, NORTE), foco=(0.5, 0.5, 1.0, 1.04)))],
 [("And if somebody", *C('sentar')), ("Go and sit", *C('sentar', cy=0.3, sombra=True)), ("And take them", *C('maos_dadas'))],
 AP('p60'),
 [("The taxicab and", *C('taxi')), ("room thirty-three twenty-seven", *C('quarto')), ("the rule of", *Ci(EE, ("the rule of", 0.1, (1090, 784, 1349, 815)), de=(1116, 900, 2200), para=(1130, 800, 860), chega=0.6)), ("the watch three", *C('relogio_bolso')), ("the drawing in", *C('graveto')),
  ("and electric clocks", *Re(("and electric clocks", 0, 3.0), zoom=(1.2, 1.3))), ("So are the", *Ci(MC, ("So are the", 0.2, (395, 1496, 815, 1536)), chega=0.6)), ("Ben, Annie, Lucy", *L('ben38', ['lucy', 'danny'])), ("And the famous", *Pa(POSTER))],
 AP('p62'),
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, _m, _k in _s:
            for _f in [_fr, *(x[0] for c in ('passos', 'ang', 'tig', 'riscos', 'hora', 'parte', 'itens', 'linhas', 'marca', 'rodape') for x in _k.get(c, []))]: assert _n(_f) in _n(_t), f'p{_i + 1}: frase «{_f}» fora do texto'
SEQ = [f'p{i + 1}' for i in range(len(S))][:int(os.environ.get('ATE', len(S)))]
SEQ.insert(1, 'VINHETA')
APRES = {f'p{i + 1}' for i, s in enumerate(S) if isinstance(s, dict)}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(S) if isinstance(s, dict)}
DIVIDIDA = {f'p{i + 1}': s['dividida'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('dividida')}
JANELA = {f'p{i + 1}': s['janela'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('janela')}
HORAS_LADO = {f'p{i + 1}': s['horas'] for i, s in enumerate(S) if isinstance(s, dict) and s.get('horas')}
PLANOS = {f'p{i + 1}': s for i, s in enumerate(S) if isinstance(s, list)}
FALA = {}
RESPIRO = {'p18': 0.7, 'p42': 1.4, 'p46': 0.7, 'p49': 0.8, 'p53': 1.6, 'p56': 1.1}   # a máquina para; a roda levanta; Ruth de pé; o zumbido; três horas
ZUMBIDO = [('p3', 'You could hear', -0.1, 5.5), ('p13', 'It hums he', -0.2, 3.2), ('p40', 'That is the', -0.2, 3.0), ('p53', 'something began to', 0.3, 7.5)]   # o zumbido de 60 Hz, onde o texto fala dele
SALTO = 0
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {CLIPE[f'p{i + 1}']: _txt[i] for i, s in enumerate(S) if isinstance(s, dict)}
