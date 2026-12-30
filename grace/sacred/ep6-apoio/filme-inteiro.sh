#!/bin/bash
# Filme inteiro do ep6: pacote → render na nuvem → tfw6.mp4 (o plano já rodou). Log em nuvem-filme.log.
cd "$(dirname "$0")" || exit 1; export EP=ep6.py
ENVIO=envio-filme python3 envio.py ep6.py || exit 1
rm -rf envio-filme/faixas envio-filme/__pycache__ envio-filme/ep6.mp4
NUVEM_SAI=2027-01-05T21:00 /home/lucaskawazoi/development/my-hub/scripts/rodar-na-nuvem.sh envio-filme -- bash -c 'curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1; EP=ep6.py ~/.local/bin/uv run -q --with pillow --with numpy python filme.py render 24 && rm -rf faixas' > nuvem-filme.log 2>&1
tail -3 nuvem-filme.log | cut -c1-300; cp envio-filme/ep6.mp4 tfw6.mp4 && ls -la tfw6.mp4
