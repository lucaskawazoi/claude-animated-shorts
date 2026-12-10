#!/usr/bin/env bash
# Vídeo (mp4 mudo) do Quiet Armor a partir do pacote enxuto. Feito para o notebook do Lucas:
#   bash quiet-pacote.sh && scripts/rodar-no-notebook.sh out/quiet-pacote -- bash quiet-render.sh <entry> <comp> <saida> [ini-fim]
#   (no my-hub: /home/lucaskawazoi/development/my-hub/scripts/rodar-no-notebook.sh <motor>/out/quiet-pacote -- bash quiet-render.sh …)
# <saida> relativa ao pacote (ex.: out/teste.mp4) volta para a VM junto com a pasta. [ini-fim] = quadros (ex.: 0-239).
# Na raiz do motor, refaz o pacote e roda lá dentro (na VM só com NA_VM=1 e motivo: ver features/notebook-como-segunda-maquina.md).
# O rodar-no-notebook não leva node_modules: liga o do worktree ricks já instalado lá (como render-v2.sh do Ecos).
# Temporário: QUIET_TMP/<pid> (padrão .tmp-render/ no pacote; /tmp/quiet-render se o caminho do pacote for longo),
# apagado no fim. CONC padrão 6; escala 1; crf 18.
set -euo pipefail
[ $# -ge 3 ] || { echo "uso: $0 <entry> <comp> <saida> [ini-fim]" >&2; exit 2; }
AQUI=$(cd "$(dirname "$0")" && pwd)
if [ ! -e "$AQUI/.quiet-pacote" ]; then bash "$AQUI/quiet-pacote.sh" >/dev/null; cd "$AQUI/out/quiet-pacote"; else cd "$AQUI"; fi
[ -e node_modules ] || ln -sfn ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
SAIDA=$3; mkdir -p "$(dirname "$SAIDA")"
TMPQ=$(realpath -m "${QUIET_TMP:-$PWD/.tmp-render}")
# no notebook o pacote mora em ~/da-vm/<caminho inteiro da VM> e o padrão estoura o limite do socket: cai para /tmp
# (10/12/2026: a amostra do ep. 4 esperou 1 h na fila da placa e morreu aqui no 1º segundo)
[ -n "${QUIET_TMP:-}" ] || [ $(( ${#TMPQ} + 41 )) -le 105 ] || TMPQ=/tmp/quiet-render
# o Chrome põe um socket em TMPDIR/com.google.Chrome.XXXXXX/SingletonSocket e o caminho de socket tem no máximo 107 caracteres
[ $(( ${#TMPQ} + 8 + 41 )) -le 107 ] && TMPQ=$TMPQ/$$ || TMPQ=$TMPQ/q
[ $(( ${#TMPQ} + 41 )) -le 107 ] || { echo "QUIET_TMP longo demais para o socket do Chrome (máx. ≈ 60 caracteres): $TMPQ" >&2; exit 2; }
mkdir -p "$TMPQ"; trap 'rm -rf "$TMPQ"' EXIT
PARTE=${SAIDA%.mp4}.part.mp4
TMPDIR=$TMPQ REMOTION_TMP=$TMPQ ENTRY=$1 COMP=$2 CONC=${CONC:-6} PROPS=${PROPS:-'{}'} node scripts/render.mjs video "$PARTE" 1 18 ${4:-}
mv "$PARTE" "$SAIDA"
echo "pronto: $SAIDA"
