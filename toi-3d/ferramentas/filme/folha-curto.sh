#!/bin/bash
# folha-curto.sh <tpN>: quadros brancos/vermelhos de quadros/placa e uma folha de 40 quadros (previa/gestora.jpg), para a gestora olhar os 2 minutos
L=~/.local/share/my-hub/topete-ep2/linha/$1; F=~/.local/share/my-hub/topete-ep2/arte-primeiro/ferramentas/filme; mkdir -p "$L/previa"
for m in branco agulha; do apoio ~/.local/share/my-hub/thumb-venv/bin/python "$F/$m.py" "$L/quadros/placa" | tail -6; done
N=$(ls "$L/quadros/placa" | wc -l); apoio ffmpeg -v error -y -framerate 25 -pattern_type glob -i "$L/quadros/placa/q*.jpg" -vf "select='not(mod(n-20,$((N/40))))',scale=480:-1,tile=5x8" -frames:v 1 -q:v 3 "$L/previa/gestora.jpg"; echo "$N quadros · $L/previa/gestora.jpg"
