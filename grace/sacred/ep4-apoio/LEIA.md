# TFW4: como ajustar depois da mesa (sessão que fez: 985b2589, 27/12)

Filme `tfw4.mp4` (17 min 30 s), corte da mesa `tfw4-corte-revisao.mp4`, capa `capa-ep4.jpg`, descrição `descricao-ep4.txt` (gerada por `descricao.py`, capítulos do `plano.json`).

1. Trocar imagem: `pedidos.py` (texto) → `python3 pedidos.py && PEDIDOS=pedidos-ia.json python3 ia.py ia <chave>` (tire o png antigo antes; ≈ US$ 0,02).
2. Trocar plano, letreiro ou fala: `ep4.py` (cada linha é um plano: a frase que marca o corte + a imagem). Giz: `giz.py`. Pausa depois de um parágrafo: `RESPIRO`.
3. Plano e som: `NA_VM=1 EP=ep4.py uv run --with pillow --with numpy python filme.py plano`. Olhar quadros soltos: `t_q.py <saida.jpg> <colunas> <segundos…>`.
4. Pacote: `ENVIO=envio-filme EP=ep4.py python3 envio.py ep4.py`.
5. Nuvem (≈ 11 min, ≈ US$ 0,25): `/home/lucaskawazoi/development/my-hub/scripts/rodar-na-nuvem.sh envio-filme -- bash -c 'curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1; EP=ep4.py ~/.local/bin/uv run -q --with pillow --with numpy python filme.py render 24 && rm -rf faixas'` → copie `envio-filme/ep4.mp4` para `tfw4.mp4`.
6. Só som: passo 3 e `ffmpeg -i envio-filme/ep4.mp4 -i som/mix.flac -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart tfw4.mp4`.
7. Mudou a duração: `python3 descricao.py` e refaça o corte com `corte.py`.

Relógios: `tfw4-mesa` (seg 28/12 21h), `tfw4-enviar` (ter 29/12 19h45 e 20h15), `tfw4-conferir` (ter 21h10), `tfw4-comentario`. O envio copia o `tfw4.mp4` que estiver aqui.
Segurar: vetar na Ilha ou `systemctl --user stop tfw4-enviar.timer`. Código no ramo `fourthwatch/tfw4` do claude-animated-shorts (`grace/sacred/` e `ep4-apoio/`).

«Joel» no trecho p58 do Nathan: o Kling disse «Joyal»; a palavra foi trocada pela da narração (373,58 s do `voz/voz.mp3`, mesma voz). O som sem a troca está em `apres/p58-eric-original.mp3`.

**Pacote final (Lucas, Ilha TFW4, 27/12: «Sim: capa e título novos»):** «Nikola Tesla Said God Restores The Years You Wasted — Do This As 2027 Begins», `capa-ep4-nova.jpg`, `descricao-ep4-nova.txt`. A capa e a descrição antigas ficam só de registro.
Depois de público, `tfw4.py conferir` roda `depois.ts` (idioma, etiquetas, playlist) e a tela final apontando para o ep1. Mudou a duração do filme: troque o `INICIO=17:21:00` e os capítulos.
