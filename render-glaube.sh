#!/usr/bin/env bash
# Renderiza a amostra do Küster Konrad no motor em camadas (src/glaube/index.tsx, composição KonradAmostra, 1080×1920, 1200 quadros).
#   bash render-glaube.sh still <pasta/prefixo> <quadro,quadro,…> [escala=0.5]   → <prefixo><quadro>.jpg (todos num pacote só)
#   bash render-glaube.sh video <saida.mp4> [inicio-fim]                         → mp4 mudo, escala 1, crf 18
# Episódio: env ENTRY=src/glaube/ep4/index.tsx COMP=KonradEp4 bash render-glaube.sh …  (sem isso, a amostra de 40 s)
# Na VM (só stills/testes): NA_VM=1 CONC=2 bash render-glaube.sh still … ; o filme vai ao notebook:
#   scripts/rodar-no-notebook.sh <este worktree> -- bash render-glaube.sh video out/amostra.mp4
# Cada chamada empacota o projeto: TMPDIR e REMOTION_TMP numa pasta própria (mktemp -d) em ~/.local/share/my-hub/glaube-de/camadas/tmp/
# (o /tmp da VM está num disco pequeno), apagada ao sair. Junte os quadros numa chamada só.
set -e
AQUI=$(cd "$(dirname "$0")" && pwd)
modo=${1:-}; out=${2:-}
[ -n "$modo" ] && [ -n "$out" ] || { sed -n 2,4p "$0"; exit 2; }
out=$(realpath -m "$out"); mkdir -p "$(dirname "$out")"
cd "$AQUI"
# no notebook (rodar-no-notebook.sh não leva node_modules) liga o do worktree ricks já instalado lá
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
BASE=~/.local/share/my-hub/glaube-de/camadas/tmp; mkdir -p "$BASE"
# nome curto (rXXX): o Chrome põe o soquete em $TMPDIR/com.google.Chrome.XXXXXX/SingletonSocket e recusa caminho de 108+ caracteres
TMP=$(mktemp -d "$BASE/rXXX"); trap 'rm -rf "$TMP"' EXIT
export TMPDIR="$TMP" REMOTION_TMP="$TMP/remotion" ENTRY=${ENTRY:-src/glaube/index.tsx} COMP=${COMP:-KonradAmostra}
case "$modo" in
  still) [ -n "${3:-}" ] || { echo "faltam os quadros: still <prefixo> 15,90,200"; exit 2; }
         node scripts/render.mjs still "$out" "$3" "${4:-0.5}" ;;
  video) node scripts/render.mjs video "$out" 1 18 ${3:-} ;;
  *) sed -n 2,4p "$0"; exit 2 ;;
esac
