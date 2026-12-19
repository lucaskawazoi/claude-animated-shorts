#!/bin/bash
# Render da amostra na máquina temporária (scripts/rodar-na-nuvem.sh): motor em Python, só CPU.
set -e
command -v uv >/dev/null || curl -LsSf https://astral.sh/uv/install.sh | sh
export PATH=$HOME/.local/bin:$PATH
command -v ffmpeg >/dev/null || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg)
EP=vb-amostra.py uv run -q --with pillow --with numpy python filme.py render ${FAIXAS:-16}
