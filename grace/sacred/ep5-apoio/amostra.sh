#!/bin/bash
# amostra.sh: recorta os clipes, refaz a fita de som e a tabela da amostra (10 parágrafos), empacota e desenha quadros de prova
cd "$(dirname "$0")" || exit 1; export EP=ep5.py ATE=10 NA_VM=1
python3 cortar_clipe.py p1 5.45 7.33; python3 cortar_clipe.py p8 12.45 13.6
uv run -q --with pillow --with numpy python filme.py plano > plano.log 2>&1; tail -1 plano.log; grep aparece plano.log
ENVIO=envio-amostra python3 envio.py ep5.py
uv run -q --with pillow --with numpy python t_q.py pesquisa/q.jpg 6.5 20.5 23 60 71 80.5 82.5 86 90 105 116 150.5 2>&1 | grep -i "error:\|Trace"; echo pronto
