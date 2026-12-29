"""2ª aprovação do TFW5 na Ilha: primeiros 2 min 37 s + as duas capas + título. Uso: python3 postar2.py [--seco]"""
import subprocess, sys
TIT = 'Nikola Tesla Said God Answers You At 3, 6 And 9 — Pray This The First 9 Days Of 2027'
T = '''Primeiros 2 min 37 s do episódio 5 do The Fourth Watch (sexta, 1º/01, às 21h), duas capas e um título novo.

**O que você vai ver:** o Nathan diz o título. Depois vêm Ben, o ascensorista que se esconde num armário todo dia às três da tarde, o relógio da cozinha dele que zumbe e não anda, e Tesla de cama no quarto em frente. No meio, o 3, 6 e 9 do cartaz vira três horas da Bíblia, e quem assiste recebe a tarefa: três alarmes por nove dias.

**Para você olhar:**
1) **Recurso novo**, em 1:16 e 2:19: a palavra circulada a lápis vermelho em página de verdade, na Bíblia de 1890 e na revista de 1919.
2) **Abertura mais rápida.** O estudo que você pediu viu que, no episódio 1, metade das pessoas saiu até 1:15 (foram só 17, então é pista). Por isso as três horas acendem ao lado do Nathan enquanto ele fala, e em 1:25 aparece uma lista dos alarmes, que volta marcada a cada hora explicada.
3) **Vinheta:** você tinha pedido 4 segundos; pus 2 para a história começar antes. Se preferir os 4, eu volto.

**Capa A (eu escolheria):** segue o que você disse hoje na conversa do canal, «falta o elemento ultrarrealista e Tesla». É a foto real dele de 1890, um relógio de parede com o 3, o 6 e o 9 circulados e uma senhora orando, com a frase «programe estes 3 alarmes». A senhora e o relógio são imagem gerada com cara de foto. **Capa B:** o molde antigo, Tesla e um desenho a lápis com faixa amarela.

**Título novo, em português:** «Nikola Tesla disse que Deus responde a você às 3, às 6 e às 9: ore isto nos 9 primeiros dias de 2027». Em canais parecidos, os 4 vídeos com 2027 no título fizeram 11 vezes o normal de cada canal. São poucos, mas o episódio sai justo no dia 1º. O que o Nathan fala não muda.

Conferido: a fala bate com o roteiro, nada trava e o volume está no padrão.

**Com o seu sim**, faço o filme inteiro (18 min) e ele vai à mesa de quinta, 31/12, às 22h30. **Sem o sim**, o episódio não sai na sexta.'''
A = ['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW5', '--canal', 'the-fourth-watch', '--titulo', TIT,
     '--arquivo', 'tfw5-2min.mp4', '--rotulo', 'Primeiros 2 min 37 s', '--arquivo', 'capas/foto-5.jpg', '--rotulo', 'Capa A (recomendada)', '--arquivo', 'capas/velha.jpg', '--rotulo', 'Capa B (molde antigo)',
     '--texto', T, '--pergunta', 'Faço o filme inteiro com a capa A e o título novo? (responda sim 1)', '--opcao', 'Sim: filme inteiro, capa A e título novo', '--opcao', 'Sim, mas com a capa B',
     '--opcao', 'Sim, mas com o título anterior', '--opcao', 'Ajustar antes (eu comento)', '--recomendada', '1', '--prazo', '2026-12-30T12:00:00-03:00', '--etapa', 'edicao', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 01/01']
if '--seco' in sys.argv: print(len(T), 'caracteres'); sys.exit()
r = subprocess.run(A, capture_output=True, text=True); print(r.stdout[-800:], r.stderr[-500:])
