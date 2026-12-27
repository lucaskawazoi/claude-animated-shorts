"""2ª aprovação do TFW4 na Ilha: primeiros 2 min 14 s + capa. Uso: python3 postar2.py"""
import subprocess
T = '''Primeiros 2 min 14 s do episódio 4 (terça, 29/12, 21h) e a capa.

**O que você vai ver:** o Nathan, de suéter marrom, diz que os anos que você desperdiçou não se foram. Depois vêm a carta de Tesla para a viúva Ellen e a chavinha queimada, os quatro homens na neblina, e a promessa: um número e uma pergunta, por sete noites. A primeira cena é a nuvem de gafanhotos de 1873, que comeu o trigo, a horta e a colcha de casamento dela.

**Para você olhar:**
1) O giz, em 1:10: os anos contados em risquinhos e a pergunta «O que sobrou?». No filme ele volta para explicar a chave, no trecho que você já viu.
2) A voz do Nathan falando para a câmera, em 0:00 e 1:26: a boca foi gravada com outra voz e trocada pela nova.
3) A capa: Tesla no laboratório queimado com a chave na mão, e «OS ANOS VOLTAM».

São de verdade o retrato de Tesla, o mapa e os desenhos dos gafanhotos (dos anos 1870) e a pintura do profeta Joel. A Ellen, as cenas dela e o Tesla da capa são imagens geradas.

Conferido: a fala bate com o roteiro, nada trava e o volume está no padrão.

**Com o seu sim**, faço o filme inteiro (17 min) e ele vai à mesa de segunda, 28/12, às 22h30.'''
r = subprocess.run(['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW4', '--canal', 'the-fourth-watch', '--titulo',
    'Nikola Tesla Said The Years You Wasted Are Not Gone — And Explained How God Gives Them Back', '--arquivo', 'tfw4-primeiros-2min.mp4', '--rotulo', 'Primeiros 2 min 14 s', '--arquivo', 'capa-ep4.jpg', '--rotulo', 'Capa',
    '--texto', T, '--pergunta', 'Aprova os primeiros 2 minutos e a capa? (responda sim 1)', '--opcao', 'Sim: faz o filme inteiro', '--opcao', 'Ajustar antes (eu comento)', '--opcao', 'Não é isso',
    '--recomendada', '1', '--prazo', '2026-12-27T22:00:00-03:00', '--etapa', 'edicao', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 29/12', '--silencioso'], capture_output=True, text=True)
print(r.stdout[-800:], r.stderr[-500:])
