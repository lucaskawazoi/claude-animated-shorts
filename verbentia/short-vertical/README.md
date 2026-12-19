# Verbentia · Short vertical «pessoa fala, vira apresentação» (19/12/2026)

Pedido do Lucas na Ilha VB-ESTRATEGIA: «eu só faria curtos na posição vertical. Faz um exemplo aí pra mim com isso».
Motor de `../apresentadora/` (técnica do The Fourth Watch) com: tela 1080×1920 pelo episódio (`W, H`), `rotulo`/`pct`/`chat`
verticais, efeitos sonoros na palavra (`SFX`), texto grande no 1º plano da apresentadora (`ABERTURA`), logo pequeno nos outros
planos (`MARCA`), recorte do clipe do Kling configurável (`APRES_CROP`). `filme.py roteiro` agora grava `narracao.txt`, para não
apagar o `roteiro.txt` lido pelo portão `roteiro-short.py` (PASS na 2ª leitura).

Voz da apresentadora: Kling vertical falando a frase; a voz brasileira (Carla, ElevenLabs, 1,1×) entra nas duas pausas da boca,
esticada com `rubberband` (correlação 0,56 com a fala do Kling). O speech-to-speech manteria o sotaque de Portugal do Kling.
Render na nuvem: `scripts/rodar-na-nuvem.sh <pasta> -- env FAIXAS=12 bash nuvem.sh` (5 min, ≈ US$ 0,11).
