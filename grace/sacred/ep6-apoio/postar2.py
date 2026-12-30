"""2ª aprovação do TFW6 na Ilha: primeiros 3 min 33 s. Uso: python3 postar2.py [--seco]"""
import subprocess, sys
TIT = 'Nikola Tesla Said Your Dog Sees What You Cannot — And Described What It Is'
T = '''Primeiros 3 min 33 s do episódio 6 do The Fourth Watch (terça, 5/01, às 21h).

**O que você vai ver:** o Nathan diz o título, e um cachorro velho encara a porta vazia de uma casa. Depois vem a noite de 1934: Eleanor, professora cega, entra no trem com a cadela Bess, e um velho de sotaque paga a passagem da cadela. É o Tesla, mas ela não sabe. A amostra termina no primeiro dos sete sinais, com a pomba de Noé.

**Para você olhar:**
1) **Recurso novo:** a lista dos sete sinais é o próprio bilhete de trem da cadela. Ele entra em 0:38, o cobrador escreve «Dog» nele em 2:18 e o alicate fura o primeiro sinal em 3:24.
2) **O rosto do Tesla não aparece no trem**, porque Eleanor também não o vê: só mãos, chapéu e silhueta. A foto real dele entra em 2:38, quando a voz revela quem ele é.
3) **O presente é colorido e 1934 é em preto e branco**, para não confundir a casa de quem assiste com o trem.

Conferido: a fala bate com o roteiro, nada trava e o volume está no padrão. ⚠️ A conversa no trem é inventada, e o vídeo avisa isso no fim. A capa é a que você já aprovou.

**Com o seu sim**, faço o filme inteiro (19 min), e ele vai à mesa de segunda, 4/01, às 22h30. **Sem o sim**, o episódio não sai na terça.'''
A = ['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW6', '--canal', 'the-fourth-watch', '--titulo', TIT,
     '--arquivo', 'tfw6-amostra.mp4', '--rotulo', 'Primeiros 3 min 33 s', '--texto', T, '--pergunta', 'Faço o filme inteiro assim? (responda sim 1)',
     '--opcao', 'Sim: faz o filme inteiro', '--opcao', 'Ajustar antes (eu comento)', '--recomendada', '1', '--prazo', '2026-12-31T20:00:00-03:00', '--etapa', 'edicao', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 05/01']
if '--seco' in sys.argv: print(len(T), 'caracteres'); sys.exit()
r = subprocess.run(A, capture_output=True, text=True); print(r.stdout[-800:], r.stderr[-500:])
