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
def V(ref, texto): return ('versiculo', dict(ref=ref, texto=texto))
def N(i, *itens, **k): return ('numeros', dict(img=X(i), itens=list(itens), **k))                     # (frase, número, texto)
def Pr(nome, *passos, **k): return ('prisma', dict(img=X('mesa_escura'), nome_q=nome, passos=list(passos), **k))     # a mesa de Herschel (prisma.py); passo = (frase, atraso, op, …)
def Bi(i='estacao34', **k): return ('dois', dict(img=X(i), **k))                                         # os dois bilhetes, ida e volta (bilhete.dois)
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
 # ── 1: quem é dele ──
 [("But the dove", *V('GENESIS 8:9', 'But the dove found no rest for the sole of her foot, and she returned unto him into the ark.')), ("and she returned", *C('g_volta'))],
 [("Unto him. And", *C('g_recolhe')), ("So if you", *C('rua_casa')), ("and there was", *C('cao_janela')), ("Nobody told that", *C('cao_escuta')), ("It had been", *C('cao_escuta', z=1.45))],
 # ── 2: o que vem vindo ──
 [("A little after", *C('trem_curva')), ("Bess raised her", *C('bess_cabeca')), ("There was nothing", *C('dormem')), ("the brakes took", *C('freio', treme=10)), ("and the whole", *C('lampada_balanca', treme=34)), ("and stopped", *C('trem_neve', z=1.25))],
 [("They know what", *B('bess_cabeca', [("They know what", 0, 1), ("They know what", 0.1, 2)], furos=[("That is the", 0.10, 2)])), ("A dog can", *C('orelha_macro')), ("But it isn't", *C('velho_nuca')), ("The prophet Jeremiah", *C('g_jeremias'))],
 [("The stork in", *C('g_cegonhas')), ("and the turtle", *C('g_andorinhas')), ("but my people", *V('JEREMIAH 8:7', '…but my people know not the judgment of the Lord.'))],
 [("The birds keep", *C('aves_hoje')), ("We are the", *C('gente_chuva')), ("If your dog", *C('cao_cama')), ("without a cloud", *C('ceu_limpo')), ("and an hour", *C('trovoada')), ("that was the", *C('cao_cama', z=1.4))],
 # ── 3: quem está sofrendo ──
 [("An hour went", *C('lampada_morre')), ("and then they", *C('vagao_escuro')), ("and the heat", *C('respiro_frio')), ("And in that", *C('bess_levanta')), ("and nine rows", *C('bess_corredor')), ("and she stopped", *C('homem_chapeu')), ("He was on", *C('fita_preta')), ("He had his", *C('homem_chapeu', z=1.4)), ("And then the", *C('homem_mao_bess')), ("say, Hello, girl", *F('HELLO, GIRL', 'homem_mao_bess', fy=0.84))],
 [("How did she", *C('eleanor_escuro', rec=(0.06, 0.08, 1.0, 0.94))), ("They know who", *B('homem_mao_bess', [("They know who", 0, 2), ("They know who", 0.1, 3)], furos=[("That is the", 0.10, 3)])), ("And in 2012", *R('estudo_dono', 'GOLDSMITHS, LONDON', '2012')), ("A person in", *C('estudo_chora')), ("and fifteen of", *F('15 OF 18 DOGS', 'estudo_colo', fy=0.82)), ("Even when it", *C('estudo_dono')), ("they went to", *C('estudo_colo'))],
 [("Elijah was alone", *C('g_elias')), ("with nothing to", *C('g_elias', rec=(0.14, 0.40, 0.74, 1.0)))],
 [("I have commanded", *V('1 KINGS 17:4', 'I have commanded the ravens to feed thee there.'))],
 [("Commanded, said the", *C('velho_reflexo')), ("Morning and evening", *C('g_corvos')), ("And maybe you", *C('pior_noite')), ("when you hadn't", *C('pior_noite', rec=(0.2, 0.0, 0.95, 0.75), cy=0.0)), ("and something climbed", *C('cao_encosta')), ("But the word", *F('COMMANDED', 'g_corvos')), ("So maybe yours", *C('cao_encosta', cy=0.0, z=1.12))],
 # ── 4: quando é seguro ──
 [("It was past", *C('janela_gelo')), ("and people were", *C('passageiros_medo')), ("And Bess came", *C('bess_volta')), ("and lay down", *C('bess_pes')), ("And in about", *C('bess_pes', z=1.4)), ("Well, said a", *C('mulher_atras')), ("And somebody laughed", *C('passageiros_riem'))],
 [("And that is", *B('bess_pes', [("And that is", 0, 3), ("And that is", 0.1, 4)], furos=[("that is the", 0.10, 4)])), ("And a man", *C('homem_fundo')), ("More than a", *C('velho_palma')), ("And he told", *C('g_dario')), ("Daniel, to the", *C(DANIEL, cy=0.62, z=1.2)), ("and then went", *C('g_rei_acordado')), ("As soon as", *C('g_rei_corre')), ("and Daniel answered", *C(DANIEL, cy=0.40, z=1.35))],
 [("My God hath", *C('g_anjo_leoes')), ("that they have", *V('DANIEL 6:22', 'My God hath sent his angel, and hath shut the lions’ mouths, that they have not hurt me.'))],
 [("The king had", *C('g_rei_acordado', z=1.3)), ("The lions knew", *C('g_leoes_dormem')), ("So the next", *C('acordado_hoje')), ("listen to the", *C('cao_pe_cama')), ("That one hears", *C('janela_noite')), ("And it went", *C('cao_pe_cama', z=1.4))],
 # ── 5: a porta vazia ──
 [("And then Bess", *C('bess_alerta'))],
 [("She did not", *C('bess_tesa')), ("where the door", *C('porta_vagao_e')), ("Eleanor could feel", *C('mao_alca')), ("A man struck", *C('fosforo')), ("There was the", *C('corredor_fosforo')), ("and it was", *C('porta_fosforo')), ("And there was", *F('NOBODY THERE', 'porta_fosforo')), ("What does she", *C('passageiros')), ("And the match", *C('fosforo_apaga'))],
 [("Ten minutes went", *C('bess_porta_e')), ("Then thirty", *C('bess_porta_e', z=1.35)), ("Bess did not", *C('bess_olho')), ("Eleanor had been", *C('eleanor_escuro', rec=(0.3, 0.2, 1.0, 0.9))), ("What is my", *F('WHAT IS MY DOG LOOKING AT?', 'bess_porta_e', fy=0.82)), ("And the old", *C('velho_nuca_e', z=1.4)), ("But I will", *C('termometro34'))],
 # ── a mesa de Herschel ──
 [("In the year", *Pa(A + 'herschel.jpg', nome='WILLIAM HERSCHEL')), ("who used to", *C('orgao_bath')), ("One day, he", *C('prisma_janela')),
  ("and it laid", *Pr('mesa', ("and it laid", 0.0, 'faixa'), ("violet at one", 0.0, 'rot', 'VIOLET', 350), ("and red at", 0.05, 'rot', 'RED', 1120), foco=(0.42, 0.6, 1.0, 1.06))), ("He wanted to", *C('prisma_janela', z=1.6, cy=0.75)),
  ("So he set", *Pr('mesa', ("So he set", 0.2, 'leva', 0), ("and it went", 0.0, 'sobe', 0), ("In the green", 0.0, 'leva', 1), ("it went higher", 0.0, 'sobe', 1), ("In the red", 0.0, 'leva', 2), ("higher still", -0.2, 'sobe', 2), foco=(0.45, 0.58, 1.0, 1.07))),
  ("And then he", *Pr('mesa', ("just past the", -0.3, 'leva', 3), ("no color at", 0.0, 'rot', 'NO COLOR AT ALL', 1500), foco=(0.55, 0.58, 1.0, 1.07)))],
 [("And that was", *Pr('mesa', ("And that was", 0.1, 'sobe', 3), ("the warmest place", 0.1, 'campeao'), foco=(0.6, 0.45, 1.0, 1.07)))],
 [("It had been", *Pr('mesa', ("It had been", 0.2, 'brilho'), foco=(0.6, 0.6, 1.0, 1.05))), ("The light does", *Pr('mesa', ("Your eyes stop", -0.1, 'linha'), foco=(0.55, 0.52, 1.0, 1.07))), ("Every face that", *C('fresta_porta')), ("and every sunset", *C('por_do_sol')), ("came to you", *C('fresta_porta', z=1.5, cy=0.8)), ("So when she", *C('bess_tesa', z=1.2)), ("I say that", *C('velho_janela_e', z=1.15))],
 [("Tesla didn't live", *C('chapeu_assento')), ("In 2020, scientists", *R('cao_fareja', 'SWEDEN AND HUNGARY', '2020')), ("the faint heat", *C('termica')), ("with the cold", *C('focinho')), ("Where you would", *C('vao')), ("it can tell", *C('termica', z=1.3))],
 [("Somebody lit another", *C('velho_fosforo')), ("Bess had not", *C('bess_tesa')), ("And the old", *C('velho_palma', z=1.25)), ("He went outside", *C('g_servo_manha')), ("and there was", *C('g_exercito')), ("What are we", *C('g_eliseu_servo'))],
 [("Fear not: for", *V('2 KINGS 6:16', 'Fear not: for they that be with us are more than they that be with them.'))],
 [("With us. But", *C('g_exercito', z=1.4, cy=0.3)), ("There was only", *C('g_eliseu_servo', z=1.25)), ("He prayed", *C('g_eliseu_ora'))],
 [("Lord, I pray", *V('2 KINGS 6:17', 'Lord, I pray thee, open his eyes, that he may see.')), ("And the Lord", *C('g_olhos')), ("and, behold, the", *C('g_montanha', apaga=("mountain was full", 'ia/g_montanha_fogo.png'), apaga_d=0.6)), ("and chariots of", *C('g_carros_fogo'))],
 [("It does not", *C('g_eliseu_ora', z=1.3)), ("They were there", *C('g_carros_fogo', rec=(0.0, 0.18, 0.7, 0.88))), ("like the heat", *Pr('mesa', foco=(0.6, 0.55, 1.0, 1.05))), ("while the young", *C('g_montanha')), ("So that is", *C('bess_porta_e')), ("It is not", *F('NOT A GHOST. NOT THE DEAD.', 'porta_fosforo')), ("It is the", *C('bess_porta_e', apaga=("It is the", 'ia/bess_fogo.png'), apaga_d=1.3)), ("That is the", *B('porta_vagao_e', [("That is the", 0, 4), ("That is the", 0.05, 5)], furos=[("That is the", 0.25, 5)]))],
 AP('p40'),                                                                                         # «Now, I'm not Tesla»
 [("Put one hand", *N('mao_cao', ("Put one hand", '1', 'HAND'), ("Take one breath", '1', 'BREATH'), ("And say five", '5', 'WORDS'))), ("Lord, open my", *F('LORD, OPEN MY EYES, TOO', 'cao_porta', fy=0.82)), ("The last thing", *C('g_mateus')), ("Not only when", *C('porta_luz6'))],
 # ── a confissão ──
 [("It must have", *C('vagao_escuro', z=1.2)), ("The first school", *R('escola_seeing', 'NEAR MORRISTOWN, NEW JERSEY', '1934')), ("and she was", *C('bess_pes')), ("That was why", *F('ONE WAY', 'maos_mala')), ("This dog won't", *C('eleanor_confessa')), ("In November, on", *C('esquina_escola')), ("and Bess would", *C('bess_nao_anda')), ("I said it", *C('eleanor_grita')), ("She hears me", *C('bess_nao_anda', z=1.35)), ("And the old", *C('rua_carro')), ("I don't know", *C('eleanor_confessa', z=1.3)), ("And for a", *C('vagao_escuro', z=1.45))],
 [("There was a", *C('velho_nuca_e')), ("His name was", *C('g_balaao_estrada')), ("And all at", *C('g_jumenta_para')), ("And then there", *C('engate', treme=30)), ("and the train", *C('trem_anda')), ("The whole car", *C('passageiros_festa')), ("and the old", *C('velho_maos', z=1.2))],
 # ── a ponte ──
 [("The heat came", *C('vapor_aquecedor')), ("and the conductor", *C('cobrador_passa')), ("One by one", *C('dormem')), ("And Eleanor slept", *C('eleanor_dorme')), ("What woke her", *C('eleanor_dorme', z=1.4)), ("The wheels had", *C('roda_parada')), ("So she got", *C('eleanor_levanta')), ("And she walked", *C('eleanor_corredor')), ("to the same", *C('porta_vagao', z=1.2)), ("and she opened", *C('mao_macaneta'))],
 [("Now, here is", *C('porta_vagao', z=1.4)), ("there was a", *C('patamar')), ("While they were", *C('guarda_lanterna')), ("He got back", *C('guarda_volta')), ("and he left", *C('porta_fora')), ("But there wasn't", *C('degrau_vazio')), ("The train had", *F('ON A BRIDGE', 'trem_ponte', fy=0.86, esc=0.25))],
 [("She could smell", *C('eleanor_neve')), ("And Bess turned", *C('bess_vira')), ("Not now, said", *C('eleanor_neve', z=1.3)), ("And Bess swung", *C('bess_empurra')), ("and pinned Eleanor's", *C('pe_prensado')), ("Forward! And the", *F('FORWARD!', 'bess_empurra', fy=0.82)), ("And the third", *C('bess_deita')), ("Right across her", *C('bess_deita', z=1.4))],
 [("And Eleanor lost", *C('eleanor_furia')), ("She took the", *C('tira_mao')), ("and she raised", *C('braco_erguido', cy=0.0)), ("and the buckle", *C('tira_mao', z=1.35)), ("And out of", *C('velho_vulto', cy=0.0)), ("In all this", *F('HAS SHE EVER ONCE LED YOU WRONG?', 'velho_vulto', fy=0.82, cy=0.0))],
 [("And she stood", *C('braco_erguido', rec=(0.28, 0.0, 0.98, 0.7), cy=0.0)), ("No, she said", *C('eleanor_baixa'))],
 [("So she let", *C('tira_cai')), ("And she took", *C('mala_estende')), ("There was no", *F('THERE WAS NO PLATFORM', 'mala_estende', fy=0.84)), ("And the handle", *C('alca_escapa')), ("end of her", *C('mala_cai')), ("She listened for", *C('escuro_neve'))],
 [("And then, a", *C('gelo_buraco'))],
 [("Then the Lord", *C(BALAAO, cy=0.62, z=1.25)), ("and he saw", *C(BALAAO, cy=0.30)), ("and his sword", *V('NUMBERS 22:31', '…and he saw the angel of the Lord standing in the way, and his sword drawn in his hand.'))],
 [("That was the", *C('velho_em_pe', cy=0.0)), ("She was sitting", *C('chao_abraco')), ("Three times, the", *C('g_jumenta_desvia')), ("and turned away", *C('g_jumenta_muro')), ("and every time", *C('g_balaao_bate')), ("And when his", *C(BALAAO, cy=0.45)), ("he would be", *C(BALAAO, cy=0.35, z=1.45)), ("He thought that", *C('g_jumenta_rosto')), ("She was the", *C('chao_abraco', z=1.35))],
 [("They know when", *B('gelo_buraco', [("They know when", 0, 5), ("They know when", 0.1, 6)], furos=[("That is the", 0.10, 6)])), ("And I'm not", *C('porta_fechada')), ("But maybe you", *C('costas_porta')), ("and you've raised", *C('mao_porta')), ("So let an", *C('velho_vulto', cy=0.0)), ("In all this", *F('HAS HE EVER ONCE LED YOU WRONG?', 'porta_fechada', fy=0.82))],
 AP('p54', janela='ia/costas_porta.png'),                                                          # a oração começa com o Nathan
 [("If you are", *C('porta_fresta_luz')), ("Show me why", *C('mao_porta', z=1.3)), ("And until then", *C('chao_hoje'))],
 [("And there was", *C('chao_abraco', z=1.2)), ("When Bess stood", *C('bess_porta_e')), ("there was no", *C('porta_vagao_e')), ("There was only", *C('monte_neve')), ("The bridge was", *F('THIRTY MILES AWAY', 'trem_ponte', fy=0.86, esc=0.25))],
 # ── 7: o pombo ──
 [("It began to", *C('amanhece_trem')), ("and Eleanor had", *C('amanhecer_pelo')), ("She asked the", *C('eleanor_manha')), ("And it was", *C('velho_manha'))],
 [("One night, he", *C('quarto_tesla')), ("and she flew", *C('pombo_entra')), ("and stood on", *C('pombo_mesa')), ("so I got", *C('tesla_levanta')), ("And as I", *C('pombo_olho')), ("She was dying", *C('pombo_mesa', z=1.4)), ("there came a", *C('pombo_luz')), ("Powerful beams of", *C('pombo_luz', z=1.35))],
 [("That one is", *F('ON THE RECORD', 'bloco_reporter', fy=0.82)), ("He told it", *C('reporteres')), ("It was a", *C('lampada_lab')), ("than he had", *Pa(A + 'tesla-lampada.jpg', nome='TESLA WITH ONE OF HIS LAMPS, ABOUT 1898')), ("And when that", *C('peitoril_vazio')), ("something went out", *F('SOMETHING WENT OUT OF MY LIFE', 'peitoril_vazio', fy=0.82))],
 [("He thought that", *C('velho_manha', z=1.25)), ("But that isn't", *C('eleanor_manha', rec=(0.38, 0.0, 0.98, 0.6))), ("That bird could", *C('telhados_ny')), ("She had one", *C('pombo_noite')), ("And she used", *C('pombo_entra', z=1.25))],
 [("That is the", *B('pombo_entra', [("That is the", 0, 6), ("That is the", 0.1, 7)], furos=[("That is the", 0.25, 7)])), ("If you have", *C('vet_chao')), ("and those eyes", *C('cao_olhos')), ("and then they", *C('cao_olhos', z=1.4)), ("And I know", *C('coleira')), ("I can't show", *C('biblia_mesa')), ("But I can", *C('g_mao_deus'))],
 [("In whose hand", *V('JOB 12:10', 'In whose hand is the soul of every living thing, and the breath of all mankind.'))],
 [("Every living thing", *C('g_mao_deus', z=1.25)), ("That's in the", *C('biblia_mesa', z=1.3)), ("You held on", *C('maos_pata')), ("And yours were", *C('g_mao_deus', cy=0.2, z=1.5))],
 # ── Morristown ──
 [("At Morristown, there", *R('estacao34', 'MORRISTOWN, NEW JERSEY', 'The next morning')), ("The train was", *C('trem_parte')), ("reached into", *C('mao_bolso')), ("And there were", *C('dois_bilhetes')), ("The stationmaster had", *C('chefe_estacao')), ("One was from", *Bi(volta=[("And the other", 0.15)])), ("The old man", *C('velho_trem')), ("And he had", *Bi(volta=[], carimbo=[("paid for both", 0.0)])), ("And in the", *C('graos_dobra'))],
 [("She went up", *C('escola_subida')), ("and when they", *C('maos_arreio')), ("By the fall", *C('sala_braille')), ("and she taught", *C('maos_braille')), ("Bess slept under", *C('bess_mesa'))],
 [("And nine winters", *R('casa43', 'MORRISTOWN, NEW JERSEY', 'January, 1943')), ("a neighbor was", *C('vizinha_jornal')), ("An inventor named", *C('jornal43')), ("As far as", *C('eleanor60')), ("And then the", *C('vizinha_jornal', z=1.35)), ("and go for", *C(A + 'herald.jpg')), ("silly and inconsequential", *C('pombos_praca')), ("And Eleanor said", *F('READ ME THAT AGAIN', 'eleanor60', fy=0.82)), ("and she went", *C('biblia_tira')), ("and she took", *C('bilhetes_velhos')), ("with the word", *Bi('biblia_tira', volta=[])), ("and she tipped", *C('sementes_mao'))],
 [("And late that", *C('sala43')), ("And Bess, who", *C('bess_velha')), ("and stared at", *C('bess_velha_porta')), ("She put one", *C('mao_bess_velha')), ("And she said", *C('bess_velha_porta', z=1.3))],
 # ── o resumo, a tarefa e o fecho ──
 [("So that is", *B('trem_neve', [("So that is", 0, 0)], entra=True)), ("They know who", *B('pombo_mao', [("They know who", 0, 1)], contorna=[("They know who", 0.15, 1)])), ("What is coming", *B('bess_cabeca', [("What is coming", 0, 2)], contorna=[("What is coming", 0.15, 2)])), ("Who is hurting", *B('homem_mao_bess', [("Who is hurting", 0, 3)], contorna=[("Who is hurting", 0.15, 3)])), ("When it's safe", *B('bess_pes', [("When it's safe", 0, 4)], contorna=[("When it's safe", 0.15, 4)])), ("They know that", *B('porta_vagao', [("They know that", 0, 5)], contorna=[("They know that", 0.15, 5)])), ("They know when", *B('bess_deita', [("They know when", 0, 6)], contorna=[("They know when", 0.15, 6)])), ("And at the", *B('pombo_entra', [("And at the", 0, 7)], contorna=[("And at the", 0.15, 7)])),
  ("And the first", *C('pombo_mao')), ("So when you", *C('cao_encosta', cy=0.0)), ("Reach for the", *C('g_mao_deus')), ("and then for", *C('maos_amigas'))],
 [("So tonight, one", *N('cao_pe_cama', ("one hand", '1', 'HAND'), ("one breath", '1', 'BREATH'), ("five words", '5', 'WORDS'))), ("Lord, open my", *F('LORD, OPEN MY EYES, TOO', 'mao_cao', fy=0.84)), ("And if there", *C('tapete_vazio', cy=1.0)), ("the first bird", *C('passaro_janela'))],
 AP('p70'),                                                                                         # «Now tell me the name»
 [("The white pigeon", *C('pombo_peitoril', z=1.2)), ("the bag of", *C('saco')), ("that February", *C('ny_gelo')), ("Herschel's thermometer", *Pa(A + 'herschel.jpg')), ("the eighteen dogs", *C('estudo_chora')), ("the dogs that", *C('focinho')), ("and that line", *C(A + 'herald.jpg', z=1.2)), ("Eleanor, Bess, the", *L('eleanor', ['bess', 'dois_bilhetes'])), ("and what Tesla", *C('velho_janela'))],
 AP('p72'),                                                                                         # o próximo episódio
]

# ── derivados que filme.py usa ──
_txt = [' '.join(b.split()) for b in re.split(r'\n\s*\n', open(D / 'roteiro.txt').read()) if b.strip()]
assert len(_txt) == len(S) or os.environ.get('ATE'), f'roteiro tem {len(_txt)} parágrafos e a decupagem {len(S)}'
_n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' '))
for _i, (_t, _s) in enumerate(zip(_txt, S)):
    if isinstance(_s, list):
        for _fr, _m, _k in _s:
            for _f in [_fr, *(x[0] for c in ('passos', 'riscos', 'hora', 'parte', 'itens', 'linhas', 'marca', 'rodape', 'foco_b', 'contorna', 'furos', 'escreve', 'volta', 'carimbo') for x in _k.get(c, []))]: assert _n(_f) in _n(_t), f'p{_i + 1}: frase «{_f}» fora do texto'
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
_P = lambda frase: next(f'p{i + 1}' for i, x in enumerate(_txt) if frase in x)                       # o parágrafo que contém a frase
RESPIRO = {'p12': 0.4, 'p28': 0.5, 'p32': 0.7, 'p39': 0.6, 'p48': 0.5, 'p49': 2.4, 'p50': 1.8, 'p58': 0.8, 'p60': 0.6, 'p67': 1.0}   # a mala cai: 2,4 s só de vento
_FURO = [('p12', 'That is the'), ('p16', 'That is the'), ('p20', 'That is the'), ('p25', 'that is the'), ('p39', 'That is the'), ('p53', 'That is the'), ('p61', 'That is the')]
EFEITOS = [(s, f, 0.25 if s in ('p39', 'p61') else 0.10, 'som/furo.mp3', -9) for s, f in _FURO] + [('p15', 'the brakes took', 0.0, 'som/freio.wav', -13), ('p43', 'And then there', 0.0, 'som/freio.wav', -15),
    ('p49', 'And the handle', -0.6, 'som/vento.wav', -8), ('p50', 'through the ice', 0.55, 'som/gelo.wav', -3)]                    # o estalo do alicate junto do furo; vento e gelo na ponte
SILENCIO = [('p49', 'And the handle', -0.3, 16.7)]                                                 # a trilha some da mala ao gelo
ROTEIRO = '\n\n'.join(_txt) + '\n'
APRES_TEXTO = {s['clipe']: _txt[int(k[1:]) - 1] for k, s in _ap.items()}
