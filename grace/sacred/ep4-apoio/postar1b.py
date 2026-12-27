"""2º pedido da 1ª aprovação do TFW4 (sem resposta em 14 h ao áudio de 17 min): um trecho de 1 min 30 s com a voz nova, a chave e o giz."""
import subprocess
T = '''The Fourth Watch, terça às 21h. Se 17 minutos de áudio é muito, este trecho de 1 min 30 s mostra o que importa: a voz nova do Nathan, a chave que gira sozinha na água e a explicação desenhada a giz.

**A história em uma linha:** uma viúva pergunta a Tesla para onde vão os anos perdidos; ele manda uma chave que o incêndio transformou em bússola, e 40 anos depois ela traz quatro homens de volta na neblina.

**O que ele diz no trecho:** «Encha uma tigela com água. Ponha uma rolha e, em cima dela, a chave. Tire a mão e espere. Não ajude.» A chave para apontando o norte. «Ninguém a tocou com um ímã. Foi o fogo. O fogo solta tudo lá dentro e, quando o ferro esfria, cada pedacinho se vira para o norte.» É assim que ele explica «restituirei os anos» (Joel 2:25).

**Com o seu sim** eu gravo o Nathan e mando amanhã os primeiros 2 minutos, com a capa. **Sem o sim**, o episódio não sai na terça.'''
r = subprocess.run(['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW4', '--canal', 'the-fourth-watch', '--titulo',
    'Nikola Tesla Said The Years You Wasted Are Not Gone — And Explained How God Gives Them Back', '--arquivo', 'tfw4-trecho-chave.mp4', '--rotulo', 'Trecho: a chave e o giz (1 min 30 s)',
    '--texto', T, '--pergunta', 'Posso seguir com este roteiro e esta voz? (responda sim 1)', '--opcao', 'Sim: grava o Nathan', '--opcao', 'Roteiro sim, voz não', '--opcao', 'Ajustar antes (eu comento)', '--opcao', 'Outro tema',
    '--recomendada', '1', '--prazo', '2026-12-27T20:00:00-03:00', '--etapa', 'roteiro', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 29/12', '--silencioso'], capture_output=True, text=True)
print(r.stdout[-600:], r.stderr[-400:])
