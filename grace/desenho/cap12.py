"""Grace longo · ep. 1 · capítulos 1 «A Sinful Man» e 2 «Not I» (193,7 s da voz já gravada, de 37,2 s a 230,9 s da narração), no jeito
aprovado no capítulo 3 (Lucas, GRLP1 17/12 21h01): voz contínua, um plano por oração, ação em sprite, escala pelo chão, desvio narrado
para esconder mudança, um movimento de câmera por espaço. O capítulo 1 é de dia (poses redesenhadas na luz da manhã).

Uso: uv run -q --with pillow python grace/desenho/cap12.py a [prova]          (só os capítulos 1 e 2)
     uv run -q --with pillow python grace/desenho/cap12.py a junto [faixa i n]  (capítulos 1 a 3 em sequência, ≈ 5 min 6 s)
"""
import math, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cap3 as k3
from cap3 import a, B, ESP, P, c, lin, seq, tela, luz_fogo, faisca, tremor, BRASA, BRASA_PERTO, em, passada, FATOR, PERSP, cadeia
from PIL import Image

INI_ABS, FIM12 = 37.2, 193.7                     # capítulo 1 começa em 37,2 s da narração; o capítulo 3 em 230,9 s
PALAVRAS = Path.home() / '.claude-acct/3/jobs/b788abd3/tmp/cap12-falas.txt'
PERSP.update({'p-praia-dia': (560, 1200, 470), 'p-cesareia': (640, 1250, 470)})
FATOR.update({'b-pedro-ajoelha': 0.62, 'b-jesus-barco': 0.66, 'b-pedro-puxa': 0.95, 'b-pedro-rede2': 1.0, 'b-andre-rede': 0.92})
DIA_FLIP = {'b-jesus-dia-anda': True, 'b-jesus-dia-anda2': True}       # os desenhos de andar de Jesus saíram para a direita

def memoria(q, k=0.7):
    """Lembrança: a imagem dessatura e esquenta (o capítulo 1 relembrado)."""
    return Image.blend(q, c.tingir(q, (235, 210, 170), 0.15), k)

def cap12(t):
    # ---------------- capítulo 1 «A Sinful Man» ----------------
    if t < 2.0:        # «Long before he was a rock,» — uma rocha na beira do mar
        return tela(P['c-rocha'], c.mix(1.0, 1.08, lin(t, 0, 2.0)), 1080, 740, [], [])
    if t < 5.9:        # «he was Simon, a fisherman on the Sea of Galilee» — do alto das colinas, o lago e a vila; desce até os barcos
        return cadeia(t, [(2.0, 5.0, P['p-galileia-longe'], 1.0, 2.2, (1080, 700), (1250, 900), [], []),
                          (4.4, 5.9, P['p-praia-dia'], 1.0, 1.15, (1080, 720), (700, 820), [em('b-pedro-dia', 820, 1150, 'p-praia-dia')], [])])
    if t < 7.9:        # «with his brother Andrew.» — os dois lançam a rede, cada um no seu tempo
        ps = seq(t, [(0, 'b-pedro-rede1'), (6.6, 'b-pedro-rede2')]); an = seq(t, [(0, 'b-andre-dia'), (7.0, 'b-andre-rede')])
        return tela(P['p-praia-dia'], c.mix(1.45, 1.55, lin(t, 5.9, 7.9)), 820, 900, [em(an, 600, 1160, 'p-praia-dia'), em(ps, 860, 1180, 'p-praia-dia')], [])
    if t < 11.9:       # «At their very first meeting, Jesus looked at him and gave him a new name.» — Jesus chega andando e para diante de Simão
        u = t - 7.9; andando = t < 9.4
        js = passada('b-jesus-dia-anda', 'b-jesus-dia-anda2', t) if andando else 'b-jesus-dia'
        jx = 1500 - 160 * min(u, 1.5)
        return tela(P['p-praia-dia'], c.mix(1.35, 1.5, lin(t, 7.9, 11.9)), c.mix(1050, 1080, lin(t, 7.9, 11.9)), 880,
                    [em('b-pedro-dia', 860, 1180, 'p-praia-dia'), em(js, jx, 1170, 'p-praia-dia', flip=DIA_FLIP.get(js, False))], [])
    if t < 14.6:       # «Thou art Simon the son of Jonah.» — Jesus de perto, a mão aberta
        js = seq(t, [(0, 'b-jesus-dia'), (12.8, 'b-jesus-dia-chama')])
        return tela(P['p-praia-dia'], c.mix(2.2, 2.3, lin(t, 11.9, 14.6)), 1260, 880, [em(js, 1260, 1170, 'p-praia-dia')], [], borra=2.0)
    if t < 17.0:       # «Thou shalt be called Cephas,» — Simão, sem entender
        return tela(P['p-praia-dia'], c.mix(2.3, 2.4, lin(t, 14.6, 17.0)), 860, 880, [em('b-pedro-coca', 860, 1180, 'p-praia-dia')], [], borra=2.0)
    if t < 20.2:       # «which is by interpretation a stone.» — a rocha
        return tela(P['c-rocha'], c.mix(1.1, 1.22, lin(t, 17.0, 20.2)), 1000, 760, [], [])
    if t < 23.4:       # «Simon had done nothing yet to earn it.» — Simão coça a cabeça
        return tela(P['p-praia-dia'], c.mix(1.6, 1.7, lin(t, 20.2, 23.4)), 860, 900, [em('b-pedro-coca', 860, 1180, 'p-praia-dia')], [])
    if t < 27.9:       # «Later, Jesus found him at the water's edge, casting a net.» — Simão lança a rede; Jesus vem pela praia
        u = t - 23.4; ps = seq(t, [(0, 'b-pedro-rede1'), (25.7, 'b-pedro-rede2')])
        js = passada('b-jesus-dia-anda', 'b-jesus-dia-anda2', t) if u < 3.4 else 'b-jesus-dia'
        return tela(P['p-praia-dia'], 1.2, c.mix(1000, 1150, lin(t, 23.4, 27.9)), 860,
                    [em(ps, 780, 1180, 'p-praia-dia'), em(js, 1900 - 170 * min(u, 3.4), 1160, 'p-praia-dia', flip=DIA_FLIP.get(js, False))], [])
    if t < 32.2:       # «Follow me, he said, and I will make you fishers of men.» — Jesus estende a mão
        return tela(P['p-praia-dia'], c.mix(2.1, 2.25, lin(t, 27.9, 32.2)), 1320, 880, [em('b-jesus-dia-chama', 1320, 1160, 'p-praia-dia')], [], borra=2.0)
    if t < 33.5:       # «Simon left» — Simão larga tudo e vai atrás dele
        u = t - 32.2
        return tela(P['p-praia-dia'], 1.3, 1100 - 80 * u, 880, [em(passada('b-jesus-dia-anda', 'b-jesus-dia-anda2', t), 900 - 160 * u, 1160, 'p-praia-dia', flip=True),
                                                                em(passada('b-pedro-anda-dia', 'b-pedro-anda-dia2', t, 0.15), 1150 - 170 * u, 1180, 'p-praia-dia')], [])
    if t < 34.9:       # «his nets.» — a rede largada na areia
        return tela(P['c-rede-areia'], c.mix(1.0, 1.08, lin(t, 33.5, 34.9)), 1080, 760, [], [])
    if t < 37.2:       # «One morning, after a night of catching nothing,» — mãos cansadas puxando a rede vazia
        return tela(P['c-rede-vazia'], c.mix(1.0, 1.1, lin(t, 34.9, 37.2)), 1080, 760, [], [])
    if t < 40.0:       # «Jesus told him to go back out.» — Simão exausto com a rede; Jesus aponta o mar
        return tela(P['p-praia-dia'], c.mix(1.4, 1.5, lin(t, 37.2, 40.0)), 1000, 900, [em('b-pedro-puxa', 820, 1180, 'p-praia-dia'), em('b-jesus-dia-chama', 1180, 1170, 'p-praia-dia')], [])
    if t < 44.4:       # «Launch out into the deep, and let down your nets for a draft.» — no barco, Jesus sentado aponta o fundo
        return tela(P['p-barco-manha'], c.mix(1.3, 1.4, lin(t, 40.0, 44.4)), 1000, 760, [(B['b-jesus-barco'], 900, 1150, 0.42)], [], frente=925)
    if t < 49.7:       # «Simon said, Master, we have toiled all the night, and have taken nothing.» — Simão, cansado
        return tela(P['p-barco-manha'], c.mix(1.5, 1.6, lin(t, 44.4, 49.7)), 1150, 760, [(B['b-pedro-puxa'], 1150, 1500, 0.62)], [], frente=925)
    if t < 53.9:       # «Nevertheless, at thy word I will let down the net.» — e lança a rede
        ps = seq(t, [(0, 'b-pedro-rede1'), (51.6, 'b-pedro-rede2')])
        return tela(P['p-barco-manha'], 1.4, 1150, 740, [(B[ps], 1150, 1480, 0.6)], [], frente=925)
    if t < 56.2:       # «The nets filled so fast they began to break,» — a rede estourando de peixe
        q = tela(P['c-rede-cheia'], c.mix(1.0, 1.12, lin(t, 53.9, 56.2)), 1080, 760, [], [])
        return tremor(q, t, 54.0 + 0.6 * int((t - 54.0) / 0.6), 8)
    if t < 58.3:       # «and Simon did not celebrate.» — o rosto dele, parado
        return tela(P['p-praia-dia'], c.mix(3.0, 3.15, lin(t, 56.2, 58.3)), 860, 830, [em('b-pedro-dia', 860, 1180, 'p-praia-dia')], [], borra=2.5)
    if t < 61.0:       # «He fell down at Jesus' knees.» — no barco: Simão de joelhos diante de Jesus sentado
        return tela(P['p-barco-manha'], c.mix(1.3, 1.4, lin(t, 58.3, 61.0)), 1000, 780, [(B['b-jesus-barco'], 820, 1150, 0.42), (B['b-pedro-ajoelha'], 1180, 1230, 0.5)], [], frente=980)
    if t < 65.0:       # «Depart from me, for I am a sinful man, O Lord.» — de perto, Simão de joelhos
        return tela(P['p-barco-manha'], c.mix(1.9, 2.0, lin(t, 61.0, 65.0)), 1180, 820, [(B['b-pedro-ajoelha'], 1180, 1230, 0.5)], [], frente=980)
    if t < 67.9:       # «Jesus did not depart.» — Jesus fica, sereno
        return tela(P['p-barco-manha'], c.mix(2.0, 2.1, lin(t, 65.0, 67.9)), 840, 800, [(B['b-jesus-barco'], 820, 1150, 0.42)], [], frente=980)
    if t < 69.5:       # «Remember that morning,» — a lembrança, em cor gasta
        return memoria(tela(P['p-galileia-longe'], c.mix(1.3, 1.4, lin(t, 67.9, 69.5)), 1200, 820, [], []))
    if t < 70.9: return memoria(tela(P['c-rede-vazia'], 1.15, 1080, 760, [], []))                    # «the empty night,»
    if t < 72.3: return memoria(tela(P['c-rede-cheia'], 1.15, 1080, 760, [], []))                    # «the breaking net,»
    if t < 74.8:       # «the fisherman on his knees saying he was not good enough,»
        return memoria(tela(P['p-barco-manha'], 1.9, 1180, 820, [(B['b-pedro-ajoelha'], 1180, 1230, 0.5)], [], frente=980))
    if t < 80.8:       # «because one day all of it would happen again.» — e a cor volta: a praia na madrugada, o fogo de brasas, lá adiante
        return tela(P['c-praia-fogo'], c.mix(1.0, 1.2, lin(t, 74.8, 80.8)), c.mix(1080, 1000, lin(t, 74.8, 80.8)), 880, [],
                    [lambda q, *_: BRASA_PERTO.aplica(q, t), luz_fogo(1080, 1000, 700, t, 0.6)])
    # ---------------- capítulo 2 «Not I» ----------------
    if t < 83.4:       # «Three years later, Peter was always the first to speak.» — Pedro um passo à frente, a mão no peito
        ps = seq(t, [(0, 'b-pedro-dia'), (81.7, 'b-pedro-responde')])
        return tela(P['p-cesareia'], c.mix(1.5, 1.6, lin(t, 80.8, 83.4)), 1000, 940, [em('b-andre-dia', 760, 1240, 'p-cesareia'), em(ps, 1000, 1270, 'p-cesareia')], [])
    if t < 85.3:       # «He had walked on water.» — a tempestade; ele sobre a onda; o relâmpago
        q = tela(P['p-tempestade'], 1.2, 1150, 700 + 12 * math.sin(t * 3), [(B['b-pedro-agua'], 1250, 900, 0.26)], [])
        return c.clarao(q, 0.7 * (1 - (t - 83.9) / 0.3)) if 83.9 <= t < 84.2 else q
    if t < 89.3:       # «When Jesus asked, But whom say ye that I am?» — Jesus pergunta aos discípulos
        return tela(P['p-cesareia'], c.mix(1.6, 1.7, lin(t, 85.3, 89.3)), 900, 940, [em('b-jesus-pergunta', 860, 1250, 'p-cesareia')], [])
    if t < 95.9:       # «It was Peter who answered, Thou art the Christ, the Son of the living God.» — Pedro dá o passo e responde
        ps = seq(t, [(0, 'b-pedro-dia'), (90.6, 'b-pedro-responde')])
        return tela(P['p-cesareia'], c.mix(1.8, 1.95, lin(t, 89.3, 95.9)), 1150, 940, [em(ps, 1150, 1270, 'p-cesareia')], [], borra=1.5)
    if t < 98.8:       # «And Jesus answered him, Thou art Peter,» — Jesus de perto, a mão para ele
        return tela(P['p-cesareia'], c.mix(2.1, 2.2, lin(t, 95.9, 98.8)), 880, 930, [em('b-jesus-dia-chama', 880, 1250, 'p-cesareia', flip=True)], [], borra=2.0)
    if t < 101.6:      # «and upon this rock I will build my church.» — a câmera sobe pela rocha imensa
        p = lin(t, 98.8, 101.6)
        return tela(P['p-cesareia'], c.mix(1.4, 1.2, p), 1300, c.mix(900, 560, p), [em('b-pedro-responde', 1150, 1270, 'p-cesareia'), em('b-jesus-dia-chama', 880, 1250, 'p-cesareia', flip=True)], [])
    if t < 103.9:      # «Now it was the last night.» — Jerusalém à noite, de longe
        return tela(P['p-jerusalem-alto'], c.mix(1.0, 1.25, lin(t, 101.6, 103.9)), c.mix(1000, 800, lin(t, 101.6, 103.9)), 600, [], [])
    if t < 105.5:      # «After the Passover supper» — a ceia
        return tela(P['c-ceia'], c.mix(1.0, 1.08, lin(t, 103.9, 105.5)), 1080, 760, [], [luz_fogo(1080, 800, 700, t, 0.5)])
    if t < 107.1:      # «on the way to the Mount of Olives,» — o grupo atravessa a ponte do riacho (o mesmo caminho do capítulo 3)
        dx = 230 * (t - 105.5)
        grupo = [('b-jesus-anda', 'b-jesus-anda2', 1000, 0.0), ('b-pedro-anda', 'b-pedro-anda2', 900, 0.15), ('b-tiago-anda', 'b-tiago-anda2', 820, 0.07),
                 ('b-joao-anda', 'b-joao-anda2', 750, 0.22), ('b-andre-anda', 'b-andre-anda2', 670, 0.11)]
        return tela(P['p-cedron'], 1.3, 1000 + dx * 0.6, 740, [em(passada(a_, b_, t, f), x + dx, 840, 'p-cedron') for a_, b_, x, f in grupo], [])
    if t < 112.3:      # «Jesus told them, All ye shall be offended because of me this night.» — no caminho, ele fala; os discípulos em volta
        return tela(P['p-jardim'], c.mix(1.45, 1.55, lin(t, 107.1, 112.3)), 950, 960,
                    [em('b-tiago', 640, 1270), em('b-joao', 760, 1260), em('b-andre', 1220, 1290), em('b-jesus-jardim', 960, 1250)], [])
    if t < 117.5:      # «Offended in the Old English means to stumble, to fall away.» — o pé tropeça na pedra
        q = tela(P['c-tropeco'], c.mix(1.0, 1.12, lin(t, 112.3, 117.5)), 1080, 760, [], [])
        return tremor(q, t, 114.2, 10)
    if t < 119.4:      # «Peter could not let that stand.» — Pedro se põe à frente
        return tela(P['p-jardim'], c.mix(1.6, 1.7, lin(t, 117.5, 119.4)), 1200, 980, [em('b-pedro-mao', 1250, 1290), em('b-jesus-jardim-0', 900, 1250)], [])
    if t < 125.7:      # «Though all men shall be offended because of thee, yet will I never be offended.» — e bate no peito
        ps = seq(t, [(0, 'b-pedro-mao'), (121.3, 'b-pedro-declara')])
        return tela(P['p-jardim'], c.mix(2.0, 2.15, lin(t, 119.4, 125.7)), 1250, 1000, [em(ps, 1250, 1290)], [], borra=1.5)
    if t < 129.6:      # «Jesus looked at him. Verily I say unto thee that this night» — Jesus de perto
        return tela(P['p-jardim'], c.mix(2.3, 2.4, lin(t, 125.7, 129.6)), 900, 960, [em('b-jesus-jardim-0', 880, 1250)], [], borra=2.0)
    if t < 133.8:      # «before the cockcrow thou shalt deny me thrice.» — o desvio: um galo num muro, no escuro
        q = tela(P['p-muro'], c.mix(1.2, 1.3, lin(t, 129.6, 133.8)), 1200, 820, [(B['b-galo'], 1250, 965, 0.42)], [])
        return Image.blend(q, c.tingir(q, (60, 70, 120), 0.4), 0.7)
    if t < 139.3:      # «Though I should die with thee, Peter said, yet will I not deny thee.» — Pedro, a mão no punho da espada
        ps = seq(t, [(0, 'b-pedro-declara'), (136.4, 'b-pedro-mao')])
        return tela(P['p-jardim'], c.mix(2.2, 2.3, lin(t, 133.8, 139.3)), 1250, 1000, [em(ps, 1250, 1290)], [], borra=2.0)
    if t < 142.3:      # «He meant it. That is the hard part of the story.» — de longe: ele firme no caminho, os outros seguindo
        return tela(P['p-jardim'], c.mix(1.15, 1.25, lin(t, 139.3, 142.3)), 1050, 900, [em('b-pedro-mao', 1250, 1290), em('b-jesus-jardim-0', 880, 1250), em('b-joao', 700, 1265)], [])
    if t < 145.9:      # «Peter was not lying. He was ready to die.» — a espada fora
        return tela(P['p-jardim'], c.mix(1.8, 1.9, lin(t, 142.3, 145.9)), 1290, 1000, [em('b-pedro-espada-fora', 1300, 1290)], [luz_fogo(1700, 900, 600, t, 0.6)], borra=1.5)
    if t < 150.4:      # «What he was not ready for was something much smaller.» — o desvio para o que vem: um fogo pequeno, uma moça
        return tela(P['p-patio'], c.mix(1.9, 2.05, lin(t, 145.9, 150.4)), 900, 960, [(B['b-moca'], 660, 1240, 0.38)],
                    [k3.a.chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 600, t, 1.1)])
    if t < 156.4:      # «But Luke records something else Jesus said that night, and it is easy to miss.» — os dois lado a lado no caminho
        u = t - 150.4
        return tela(P['p-jardim'], 1.35, 900 + 90 * u, 960, [em(passada('b-jesus-anda', 'b-jesus-anda2', t), 800 + 110 * u, 1250),
                                                             em(passada('b-pedro-anda', 'b-pedro-anda2', t, 0.16), 650 + 110 * u, 1275)], [])
    if t < 159.6:      # «Simon, Simon, behold, Satan hath desired to have you,» — Jesus de perto
        return tela(P['p-jardim'], c.mix(2.3, 2.4, lin(t, 156.4, 159.6)), 900, 960, [em('b-jesus-jardim', 890, 1250)], [], borra=2.0)
    if t < 161.9:      # «that he may sift you as wheat.» — a peneira
        q = tela(P['c-peneira'], c.mix(1.0, 1.08, lin(t, 159.6, 161.9)), 1080, 760, [], [])
        return tremor(q, t, 159.6 + 0.4 * int((t - 159.6) / 0.4), 6)
    if t < 165.5:      # «But I have prayed for thee, that thy faith fail not.» — ele rezando na rocha
        return tela(P['p-rocha'], c.mix(1.7, 1.8, lin(t, 161.9, 165.5)), 980, 1000, [em('b-jesus-reza', 1000, 1210, 'p-rocha')], [])
    if t < 170.3:      # «And when thou art converted, strengthen thy brethren.» — lá adiante, a praia na madrugada
        return tela(P['p-praia'], c.mix(1.2, 1.3, lin(t, 165.5, 170.3)), 800, 900, [], [k3.a.fumaca(574, 1040, t, 0.7, 6)])
    if t < 175.4:      # «Listen to that again. Jesus did not say if, he said when.» — só as palavras na tela
        return Image.new('RGB', (c.W, c.H), (12, 10, 9))
    if t < 181.1:      # «Before the fall had even happened, Jesus had already prayed for the way back.» — a praia de novo, o fogo
        return tela(P['p-praia'], c.mix(1.3, 1.6, lin(t, 175.4, 181.1)), c.mix(800, 600, lin(t, 175.4, 181.1)), c.mix(900, 1000, lin(t, 175.4, 181.1)), [],
                    [k3.a.fumaca(574, 1040, t, 0.7, 6), luz_fogo(574, 1060, 260, t)])
    if t < 190.3:      # «Peter heard every word, but he answered only the part about himself, Lord, I am ready…» — Pedro bate no peito
        return tela(P['p-jardim'], c.mix(2.0, 2.2, lin(t, 181.1, 190.3)), 1250, 1000, [em('b-pedro-declara', 1250, 1290)], [], borra=1.5)
    return tela(P['p-jardim'], c.mix(2.4, 2.5, lin(t, 190.3, FIM12)), 900, 960, [em('b-jesus-jardim-0', 880, 1250)], [], borra=2.0)   # «…and to death.» — o rosto dele, calado

TOTAL = FIM12 + k3.CAP_FIM
def junto(t):
    return cap12(t) if t < FIM12 else k3.quadro(round((t - FIM12) * c.FPS))

def palavras():
    pal = [{'w': 'Long', 't0': 0.0}]
    for item in PALAVRAS.read_text().split():
        w, _, tt = item.rpartition('@'); tt = float(tt)
        if w in ('Wah,',) or tt >= FIM12 - 0.05: continue
        pal.append({'w': w, 't0': tt})
    for item in k3.PALAVRAS.read_text().split():
        w, _, tt = item.rpartition('@'); pal.append({'w': {'Sedron': 'Cedron', 'sleeps': 'sleepest'}.get(w, w), 't0': float(tt) + FIM12})
    return pal

ROT = [(0.3, 2.0, 'CHAPTER 1 · A SINFUL MAN', 'cap'), (17.0, 20.2, 'JOHN 1:42', 'fonte'), (27.9, 32.2, 'MARK 1:17', 'fonte'), (40.0, 52.6, 'LUKE 5:4–5', 'fonte'),
       (61.0, 65.0, 'LUKE 5:8', 'fonte'), (81.0, 83.0, 'CHAPTER 2 · NOT I', 'cap'), (83.5, 85.3, 'MATTHEW 14:29', 'fonte'), (85.3, 95.9, 'MATTHEW 16:15–16', 'fonte'),
       (95.9, 101.6, 'MATTHEW 16:18', 'fonte'), (107.1, 112.3, 'MATTHEW 26:31', 'fonte'), (119.4, 133.8, 'MATTHEW 26:33–34', 'fonte'), (156.4, 170.3, 'LUKE 22:31–32', 'fonte'),
       (181.1, 190.3, 'LUKE 22:33', 'fonte'), (FIM12 + 0.3, FIM12 + 2.0, 'CHAPTER 3 · THE SWORD', 'cap')]
TEXTOS = [(17.4, 20.2, r'{\an8\pos(960,150)\fs120\c&H0000D7FF&}CEPHAS'), (17.9, 20.2, r'{\an8\pos(960,300)\fs64}= A STONE'),
          (99.2, 101.6, r'{\an8\pos(960,150)\fs110\c&H0000D7FF&}PETROS · PETRA'), (112.8, 117.5, r'{\an8\pos(960,150)\fs96\c&H0000D7FF&}OFFENDED'),
          (114.2, 117.5, r'{\an8\pos(960,280)\fs64}= TO STUMBLE, TO FALL AWAY'), (129.9, 133.8, r'{\an8\pos(960,40)\fs150\c&H0000D7FF&}3{\fnDejaVu Sans\b1\fs120}×'),
          (172.8, 174.2, r'{\an5\pos(960,480)\fs260\s1}IF'), (174.2, 175.4, r'{\an5\pos(960,480)\fs260\c&H0000D7FF&}WHEN')]

def legenda(saida, fim, fim_cap3=True):
    pal = palavras() if fim_cap3 else [p for p in palavras() if p['t0'] < FIM12]
    pal = sorted([p for p in pal if not (172.7 <= p['t0'] < 175.4)] + [{'w': '', 't0': 172.7}], key=lambda p: p['t0'])   # no «IF/WHEN» a tela é só a tipografia
    c.legenda_ass(pal, fim - 1.0, saida, altura=[(0, 900)], tamanho=118, nomes=[(2.3, 5.2, 'SIMON'), (8.2, 10.5, 'JESUS')], fonte_nome='Anton')
    ts_ = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
    linhas = [f"Dialogue: 2,{ts_(a_)},{ts_(b_)},nome,,0,0,0,,{{\\an9\\pos(1880,36)\\fs62}}{txt}\n" if tipo == 'fonte' else
              f"Dialogue: 2,{ts_(a_)},{ts_(b_)},nome,,0,0,0,,{{\\an7\\pos(60,40)\\fs58\\fad(200,300)}}{txt}\n" for a_, b_, txt, tipo in ROT if a_ < fim]
    linhas += [f"Dialogue: 2,{ts_(a_)},{ts_(b_)},nome,,0,0,0,,{txt}\n" for a_, b_, txt in TEXTOS if a_ < fim]
    if fim_cap3:
        fontes3 = [(0.3, 5.9, 'JOHN 18:1'), (9.28, 20.9, 'MARK 14:37–38'), (35.0, 43.74, 'JOHN 18:4–6'), (51.0, 60.3, 'JOHN 18:10'), (64.0, 71.4, 'JOHN 18:11'),
                   (71.4, 75.5, 'LUKE 22:51'), (88.6, 95.98, 'MARK 14:50'), (98.26, 104.7, 'MARK 14:54')]
        linhas += [f"Dialogue: 2,{ts_(a_ + FIM12)},{ts_(b_ + FIM12)},nome,,0,0,0,,{{\\an9\\pos(1880,36)\\fs62}}{txt}\n" for a_, b_, txt in fontes3]
        linhas += [f"Dialogue: 2,{ts_(20.94 + FIM12)},{ts_(25.4 + FIM12)},nome,,0,0,0,,{{\\an8\\pos(960,40)\\fs150\\c&H0000D7FF&}}3{{\\fnDejaVu Sans\\b1\\fs120}}×\n"]
        linhas += [f"Dialogue: 2,{ts_(n0 + FIM12)},{ts_(n1 + FIM12)},nome,,0,0,0,,{{\\pos(960,250)}}{nm}\n" for n0, n1, nm in ((9.28, 10.6, 'SIMON PETER'), (32.9, 34.9, 'JUDAS'), (56.7, 58.16, 'MALCHUS'))]
    saida.write_text(saida.read_text().replace('nome,Anton,70,', 'nome,Anton,96,') + ''.join(linhas))

def som(saida, fim):
    """Voz contínua de 37,2 s da narração; trilha e ambiente por capítulo; efeitos dos capítulos 1–2 e os do capítulo 3 (deslocados)."""
    ac = lambda nome: next((Path.home() / '.local/share/my-hub/acervo-som').glob(f'*/*/{nome}*.mp3'))
    voz = Path.home() / '.local/share/my-hub/grace-longo-ia-jesus/pedro/narracao-v1/narracao.mp3'
    ent = [(voz, ('-ss', f'{INI_ABS:.2f}', '-t', f'{fim:.2f}'))]
    f = [f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,afade=t=out:st={fim - 1.0}:d=1.0[voz]"]
    def ef(nome, t, vol, dura, fi=0.02):
        if t >= fim: return None
        ent.append((ac(nome), ())); i = len(ent) - 1
        f.append(f"[{i}:a]aresample=48000,atrim=0:{dura},afade=t=in:d={fi},afade=t=out:st={max(0, dura - 0.5)}:d=0.5,volume={vol},adelay={int(t * 1000)}:all=1[e{i}]")
        return f"[e{i}]"
    D3 = FIM12
    lista = [ef('grl-estilo-1-trilha-graca', 0.0, "0.12", 80.8, 2.0), ef('grace-gi6-amb-mar', 0.0, "0.14", 67.9, 1.5), ef('grl-estilo-1-amanhecer', 74.8, "0.25", 6.0, 0.8),
             ef('grl-estilo-1-trilha-tensao', 80.8, "0.11", min(fim, D3 + k3.CAP_FIM) - 80.8, 2.0), ef('wind', 83.4, "0.25", 2.0, 0.2),
             ef('grl-estilo-5-boom', 83.9, "0.3", 1.0), ef('grl-pedro-jardim-noite', 101.6, "0.14", fim - 101.6, 1.5), ef('stream', 105.5, "0.2", 1.8, 0.2),
             ef('grl-pedro-galo-perto', 130.4, "0.3", 1.8), ef('fs-steps', 112.6, "0.3", 1.6), ef('fs-steps', 150.5, "0.2", 5.5, 0.4),
             ef('stream', D3 + 0.0, "0.22", 3.2, 0.3), ef('grl-pedro-soldados-marcha', D3 + 28.4, "0.16", 7.5, 1.0), ef('grl-estilo-5-boom', D3 + 45.78, "0.35", 1.2),
             ef('grl-pedro-espada', D3 + 52.85, "0.6", 0.9), ef('grl-estilo-5-boom', D3 + 58.16, "0.4", 1.0), ef('grl-pedro-grito-malco', D3 + 59.1, "0.32", 0.8),
             ef('grl-estilo-1-luz', D3 + 72.4, "0.45", 1.8, 0.3), ef('vn-rope', D3 + 75.9, "0.4", 1.4), ef('fs-steps', D3 + 91.9, "0.35", 4.0, 0.1), ef('fs-steps', D3 + 96.0, "0.3", 1.3, 0.05)]
    lista = [x for x in lista if x]
    f.append("[voz]" + "".join(lista) + f"amix=inputs={len(lista) + 1}:normalize=0,alimiter=limit=0.89[s]")
    args = ['ffmpeg', '-v', 'error', '-y']
    for p_, pre in ent: args += [*pre, '-i', str(p_)]
    args += ['-filter_complex', ';'.join(f), '-map', '[s]', '-t', str(fim), '-ar', '48000', str(saida)]
    subprocess.run(args, check=True)

if __name__ == '__main__':
    D = a.D; tudo = 'junto' in sys.argv; FIMX = TOTAL if tudo else FIM12; fn = junto if tudo else cap12
    if 'prova' in sys.argv:
        ts = [1.0, 3.5, 5.5, 7.0, 9.0, 13.0, 15.5, 18.5, 21.5, 25.0, 26.5, 30.0, 32.8, 34.2, 36.0, 38.5, 42.0, 47.0, 52.0, 55.0, 57.0, 59.5, 63.0, 66.0,
              68.5, 70.0, 71.5, 73.5, 78.0, 82.0, 84.3, 87.0, 92.5, 97.0, 100.5, 102.5, 104.5, 106.3, 110.0, 115.0, 118.5, 123.0, 127.5, 131.5, 136.0, 140.5,
              144.0, 148.0, 153.0, 158.0, 160.5, 163.5, 168.0, 173.0, 178.0, 185.0, 192.0]
        lin_ = -(-len(ts) // 8); fol = Image.new('RGB', (240 * 8, 135 * lin_))
        for i, x in enumerate(ts): fol.paste(cap12(x).resize((240, 135)), (240 * (i % 8), 135 * (i // 8)))
        fol.save(D / 'prova-cap12.jpg'); print('prova em', D / 'prova-cap12.jpg'); sys.exit()
    if 'faixa' in sys.argv:                       # render de uma faixa de quadros: faixa <i> <n>
        i, n = int(sys.argv[sys.argv.index('faixa') + 1]), int(sys.argv[sys.argv.index('faixa') + 2]); tot = round(FIMX * c.FPS); a0, a1 = tot * i // n, tot * (i + 1) // n
        c.render(lambda q: fn(q / c.FPS), a1, D / f'faixa-{i:02d}.mp4', inicio=a0); print('faixa ok', i); sys.exit()
    nome = 'grl-pedro-cap1-a-3' if tudo else 'grl-pedro-cap1-2'
    mudo = D / f'mudo-{nome}.mp4'
    if 'remontar' not in sys.argv: c.render(lambda q: fn(q / c.FPS), round(FIMX * c.FPS), mudo)
    leg = D / f'leg-{nome}.ass'; legenda(leg, FIMX, tudo)
    s_ = D / f'som-{nome}.wav'; som(s_, FIMX)
    saida = a.OUT / f'{nome}.mp4'; c.montar(mudo, leg, s_, saida, FIMX); print('ok', saida)
