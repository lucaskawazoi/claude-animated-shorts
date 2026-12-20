# Institucional da semana · Verbentia (um vídeo por sessão)

Decisão do Lucas (Ilha VB-ESTRATEGIA, 19/12/2026 21h35): «… + institucional com a apresentadora 1x/semana, já com o produto».
Esta sessão faz UM Short vertical institucional (≈ 30–45 s) que sai na quarta às 18h (o meme do dia sai às 12h).

Molde aprovado como exemplo: `~/.local/share/my-hub/verbentia-estrategia/short/` (vb-short.py, filme.py vertical, roteiro.txt com
portão PASS; README em `claude-animated-shorts` `verbentia/short-vertical/`). Apresentadora gerada (retrato `short/apres/host-v.png`,
clipe do Kling falando), aviso «APRESENTADORA GERADA POR IA», ela nunca se diz advogada nem dá parecer. Voz: ElevenLabs «Carla - For
Conversational» (7eUAxNOneHxqfyRS77mW) a 1,1–1,16×; a fala dela encaixada nas pausas da boca com rubberband (o speech-to-speech
mantém o sotaque de Portugal do Kling; ver `alinhar_voz.py` e a nota de 19/12). Confira cada fala no Whisper large-v3.

O que muda: **o produto aparece**. Mostre a Verbentia resolvendo a dor do vídeo (ex.: o cliente que escreve às 21h recebe resposta e
notícia), com telas reais do produto e caso fictício rotulado «EXEMPLO». Só prometa o que o app faz hoje: leia
`/home/lucaskawazoi/development/verbentia-hub/AGENTS.md` e o que houver sobre produto (só leitura lá); telas do site público
verbentia.com.br servem. Se faltar tela, peça à líder de Produto da Verbentia 3 capturas de um caso fictício (mensagem pelo nome/endereço,
regras do AGENTS.md do hub dela), sem pressa; se não vier, use o site. Link para o Lucas na Verbentia: a Sala ou o nome da sessão.

Ordem: `python3 scripts/next-move.py --channel verbentia`; roteiro pelo `workflows/roteiro-de-short.md` com leitor isolado e
`scripts/roteiro-short.py` PASS antes da voz (o motor grava `narracao.txt`, nunca sobrescreva `roteiro.txt`); render só na nuvem
(`scripts/rodar-na-nuvem.sh <pasta> -- env FAIXAS=12 bash nuvem.sh`); verify-final-video; crítico de contexto limpo (Sonnet).
Ficha em `videos/_fila/verbentia/<quarta>-<slug>/` com `hora: "18:00"`, `embalagem.py` PASS; mesa da Ilha até 22h30 de terça
(`ilha postar … --mesa --sai <quarta>T18:00:00-03:00`), recibo em `aviso_whatsapp`, `status: "na fila"`. Gasto marginal ≤ R$ 30.
No fim: avise o chefe dos canais (`cos avisar a71104e9 "…" --executar`) e feche.
