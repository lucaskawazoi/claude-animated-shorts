"""1ª aprovação do TFW6 na Ilha: trecho (começo + a ponte) + roteiro inteiro em áudio. Uso: python3 postar1.py [--seco]"""
import subprocess, sys
T = '''Episódio 6 do The Fourth Watch, para terça, 5/01, às 21h. O primeiro áudio tem 1 min 52 s e basta para decidir; o segundo é o roteiro inteiro (19 min).

**Título em português:** «Nikola Tesla disse que o seu cachorro vê o que você não vê, e contou o que é».

**A história:** em 1934, numa noite de neve, uma professora cega viaja de trem para devolver a cadela-guia, porque «ela não me obedece». Um velho de sotaque, Tesla, paga um bilhete para a cadela não ir com as malas. O trem para no escuro, e a cadela passa mais de uma hora olhando para uma porta sem ninguém. Enquanto isso, ele conta sete coisas que os bichos sabem antes de nós, cada uma com um bicho da Bíblia.

**O que você ouve no trecho:** primeiro o começo, com o cachorro que para e olha para o nada. Depois, a cena da ponte: a professora manda a cadela seguir por aquela porta, três vezes, e ela se deita na frente. A professora levanta a correia para bater. Ela estende a mala para achar a plataforma, e a mala cai no rio gelado: o trem tinha parado em cima de uma ponte.

**A resposta do título:** não é fantasma nem são os mortos. São os que Deus mandou para ficar com a gente, como no monte cheio de cavalos de fogo que o moço de Eliseu não via.

**O que a pessoa faz em casa:** quando o bicho parar e olhar para o nada, uma mão nas costas dele, uma respiração e cinco palavras: «Senhor, abre meus olhos também».

**O que muda neste episódio:** começa por quem assiste, não por um personagem; é uma noite só, dentro de um trem; os sete sinais são numerados; de Tesla só se ouve a voz no escuro. Nathan volta ao xadrez verde. Recurso novo: a lista é o próprio bilhete da cadela, que ganha um furo do cobrador a cada sinal.

Conferido: a voz bate com o texto, a Bíblia está palavra por palavra e os fatos reais têm fonte. ⚠️ A conversa no trem é inventada, e o vídeo diz isso no fim. A capa já é a violeta que você aprovou hoje.

**Com o seu sim**, gravo o Nathan e mando os primeiros 2 minutos ainda na quarta. As imagens já estão sendo feitas, e um ajuste seu no texto ainda entra. **Sem o sim**, o episódio não sai na terça.'''
A = ['ilha', 'postar', '--codigo', 'TFW6', '--canal', 'the-fourth-watch', '--titulo', 'Nikola Tesla Said Your Dog Sees What You Cannot — And Described What It Is',
     '--arquivo', 'tfw6-trecho.mp3', '--rotulo', 'Trecho: o começo e a ponte (1 min 52 s)', '--arquivo', 'tfw6-roteiro-narrado.mp3', '--rotulo', 'Roteiro inteiro (19 min)',
     '--texto', T, '--pergunta', 'Posso seguir com este roteiro? (responda sim 1)', '--opcao', 'Sim: grava o Nathan e faz os 2 min', '--opcao', 'Ajustar antes (eu comento)', '--opcao', 'Outro tema',
     '--recomendada', '1', '--prazo', '2026-12-30T20:00:00-03:00', '--etapa', 'roteiro', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 05/01', '--conta', 'conta 3']
if '--seco' in sys.argv: print(len(T), 'caracteres'); sys.exit()
r = subprocess.run(A, capture_output=True, text=True); print(r.stdout[-800:], r.stderr[-500:])
