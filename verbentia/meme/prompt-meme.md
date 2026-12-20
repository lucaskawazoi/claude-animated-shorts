# Meme jurídico do dia · Verbentia (um vídeo por sessão)

Decisão do Lucas (Ilha VB-ESTRATEGIA, 19/12/2026 21h35): «Os dois: meme jurídico por dia no lugar dos curtos atuais +
institucional com a apresentadora 1x/semana, já com o produto». Esta sessão faz UM meme, o de amanhã, ao meio-dia.

Leia antes: `channels/verbentia/estrategia.md` (my-hub), `~/.local/share/my-hub/verbentia-estrategia/referencias/vb-ref-consumo.md`,
`~/.local/share/my-hub/verbentia-producao/temas.md`, e a última ficha em `videos/_fila/verbentia/` (molde: 2026-12-20-concluso-ha-4-meses).
Rode `python3 scripts/next-move.py --channel verbentia` e siga o cartão. Regra de estoque: se já houver um meme pronto esperando, não faça outro.

1. Tema novo de `temas.md` (não repetir em 10 dias). Piada de DENTRO da profissão, que um advogado entende em 2 s. Escreva 3 versões do
   texto do cartão e escolha a mais engraçada com um leitor de contexto limpo (Sonnet). Sem produto, sem pedido de curtida.
2. Molde da ADVBOX: `cartao.py "<linha 1>|<linha 2>" cartao.png` (cartão de post da Verbentia no alto) + clipe de 5 s embaixo:
   imagem por `gerar.py` (gpt-image-2.5-sunburst, 1024x1024) de um bicho ou pessoa reagindo + `kling_mudo.py` (Kling V3 Pro sem som,
   ≈ US$ 0,56). Varie o bicho e o cenário entre os dias. Componha como em `~/.local/share/my-hub/verbentia-estrategia/meme/` (ffmpeg:
   cartão 1080x1920, clipe 1080x1080 em y=600, +1 s parado no fim, efeito sonoro do acervo `scripts/som.py achar`, −14 LUFS).
   Composição de 6–10 s é teste de segundos; render pesado nunca na VM.
3. Confira os quadros, peça um crítico de contexto limpo (Sonnet) e corrija. Gasto marginal ≤ US$ 1.
4. Ficha em `videos/_fila/verbentia/<dia>-<slug>/` (pasta fora do git, como as anteriores) com `post.json` no molde, `embalagem.py` PASS.
5. Mesa da Ilha até 22h30 da véspera: `ilha postar --codigo VB-MEME<n> --canal verbentia --titulo "…" --arquivo video.mp4
   --arquivo capa.jpg --rotulo Capa --texto "…" --mesa --sai <dia>T12:00:00-03:00`; grave o recibo em `aviso_whatsapp` e `status: "na fila"`.
   O publicador da casa sobe às ≈11h35 e programa 12h. Comentário do Lucas segue a regra de revisão do AGENTS.md (não segura).
6. Registre o tema usado em `temas.md`, avise o chefe dos canais (`cos avisar a71104e9 "…" --executar`) e feche a sessão.
