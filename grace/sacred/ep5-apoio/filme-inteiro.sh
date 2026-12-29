#!/bin/bash
# Filme inteiro do ep5: plano → quadros de conferência → pacote → render na nuvem → tfw5.mp4. Log em nuvem-filme.log.
cd "$(dirname "$0")" || exit 1; export EP=ep5.py NA_VM=1
uv run -q --with pillow --with numpy python filme.py plano > plano-inteiro.log 2>&1 || { tail -3 plano-inteiro.log; exit 1; }
grep "quadros =" plano-inteiro.log
uv run -q --with pillow --with numpy python t_q.py pesquisa/q13.jpg 709.5 712 893.5 > /dev/null 2>&1
ENVIO=envio-filme python3 envio.py ep5.py || exit 1
rm -rf envio-filme/faixas envio-filme/__pycache__
/home/lucaskawazoi/development/my-hub/scripts/rodar-na-nuvem.sh envio-filme -- bash -c 'curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1; EP=ep5.py ~/.local/bin/uv run -q --with pillow --with numpy python filme.py render 24 && rm -rf faixas' > nuvem-filme.log 2>&1
tail -3 nuvem-filme.log | cut -c1-300; cp envio-filme/ep5.mp4 tfw5.mp4 && ls -la tfw5.mp4
