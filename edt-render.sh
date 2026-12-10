#!/usr/bin/env bash
# Renderiza um trecho (mudo) de um episódio do Ecos em camadas. Filme se renderiza no notebook, a partir da VM:
#   scripts/rodar-no-notebook.sh <este worktree> -- bash edt-render.sh ecr2 EdtEcr2Amostra 0-1664 out/ecr2/amostra.mp4
# (das 19h às 10h sai na placa de vídeo, ≈ 3 quadros/s; fora da janela, no processador, ≈ 0,1 quadro/s.)
# rodar-no-notebook.sh não leva node_modules: liga o do worktree ricks, já instalado lá. Temporário próprio, apagado ao sair.
set -e
ep=$1; comp=$2; faixa=$3; out=$4
[ -n "$out" ] || { echo "uso: bash edt-render.sh <episódio> <Composição> <ini-fim> <saida.mp4> [escala=1] [crf=18]"; exit 2; }
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p "$(dirname "$out")"
export REMOTION_TMP="${REMOTION_TMP:-$HOME/.cache/edt-render/v-$$}"; export TMPDIR="$REMOTION_TMP"; mkdir -p "$REMOTION_TMP"
trap 'rm -rf "$REMOTION_TMP"' EXIT
ENTRY="${ENTRY:-src/ecos-del-tiempo/$ep/index.tsx}" COMP="$comp" CONC="${CONC:-6}" node scripts/render.mjs video "$out.part.mp4" "${5:-1}" "${6:-18}" "$faixa"
mv "$out.part.mp4" "$out"
echo "ok $out"
