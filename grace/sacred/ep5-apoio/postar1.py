"""1ª aprovação do TFW5 na Ilha: trecho de 1 min 27 s + roteiro inteiro em áudio."""
import subprocess
T = '''Episódio 5 do The Fourth Watch, para sexta, 1º/01, às 21h. O primeiro áudio tem 1 min 27 s e basta para decidir; o segundo é o roteiro inteiro (17 min).

**Título em português:** «Nikola Tesla disse que Deus responde às 3, às 6 e às 9, e explicou as 3 palavras para orar em cada uma».

**A ideia:** o 3, 6 e 9 famoso do Tesla não é código. São as três horas da Bíblia: nove da manhã, meio-dia e três da tarde.

**A história:** em 1938, Ben, ascensorista do hotel onde Tesla morava, se esconde num armário todo dia às três da tarde, a hora em que perdeu a filha. O relógio elétrico da cozinha dele zumbe, mas não anda: aquele tipo só começa com um empurrão da mão. Tesla, de cama, pede que ele ponha comida para os pombos às nove, ao meio-dia e às três, por nove dias. Em 1977, no apagão de Nova York, Ben já é velho e a máquina que faz a vizinha respirar para. Ele, a mãe dela e um rapaz que o prédio evitava bombeiam ar com as mãos, em turnos, por 17 horas. O zumbido do relógio avisa que a luz voltou.

**O que Ben diz no trecho:** «Rezo tudo de uma vez, toda noite, e nada se mexe.» Tesla responde: «Uma corrente só faz a roda tremer. Ela quer andar e não consegue começar.» Três, uma depois da outra, levantam a roda parada.

**O que a pessoa faz em casa:** três alarmes por nove dias, com três palavras em cada: «Senhor, me enche», «Senhor, me mostra», «Senhor, me levanta».

**O que muda neste episódio:** começa por uma cena; Nova York, em 1938 e 1977; quem é ajudado é um ascensorista, e depois a vizinha; o objeto é um relógio que não anda sozinho; a prática são três alarmes. Nathan de camisa jeans escura. Recurso novo: a palavra circulada a lápis vermelho em página de verdade, na Bíblia de 1890 e na revista de 1919 em que Tesla conta a mania do três.

Conferido: a voz bate com o texto, a Bíblia está palavra por palavra e os fatos reais têm fonte. No fim o vídeo diz o que é inventado e que a frase famosa do 3, 6 e 9 ninguém nunca achou em Tesla.

**Com o seu sim**, gravo o Nathan e mando os primeiros 2 minutos do filme com duas capas. **Sem o sim**, o episódio não sai na sexta.'''
r = subprocess.run(['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW5', '--canal', 'the-fourth-watch', '--titulo',
    'Nikola Tesla Said God Answers At 3, 6 And 9 — And Explained The 3 Words To Pray Each Time', '--arquivo', 'tfw5-trecho.mp3', '--rotulo', 'Trecho: o começo e o relógio (1 min 27 s)',
    '--arquivo', 'tfw5-roteiro-narrado.mp3', '--rotulo', 'Roteiro inteiro (17 min)', '--texto', T, '--pergunta', 'Posso seguir com este roteiro? (responda sim 1)',
    '--opcao', 'Sim: grava o Nathan e faz os 2 min', '--opcao', 'Ajustar antes (eu comento)', '--opcao', 'Outro tema', '--recomendada', '1', '--prazo', '2026-12-29T22:00:00-03:00', '--etapa', 'roteiro',
    '--sessao-nome', '[my] Vídeo · The Fourth Watch · 01/01'], capture_output=True, text=True)
print(r.stdout[-800:], r.stderr[-500:])
