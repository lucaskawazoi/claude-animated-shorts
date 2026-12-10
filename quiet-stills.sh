#!/usr/bin/env bash
# Quadros parados do Quiet Armor, renderizados de dentro do pacote enxuto (out/quiet-pacote).
#   bash quiet-stills.sh <entry> <comp> <quadros,…> <prefixo-saida> [escala=0.4]
#   ex.: NA_VM=1 QUIET_TMP=~/tmp/kit/rtmp bash quiet-stills.sh src/quiet/index-teste.tsx QuietTeste 0,15,30 ~/tmp/kit/f 0.4
# Na raiz do motor, refaz o pacote antes (só o que mudou) e roda lá dentro; dentro do pacote, roda direto.
# Saída: <prefixo-saida><quadro>.jpg (caminho relativo é relativo a onde você chamou). Quadro = segundo × 30.
# Temporário (TMPDIR e REMOTION_TMP, onde o render copia public/): QUIET_TMP/<pid> (padrão .tmp-render/ no pacote), apagado
# no fim, dê certo ou não. CONC = abas do Chrome (padrão 2: a VM costuma estar carregada).
set -euo pipefail
[ $# -ge 4 ] || { echo "uso: $0 <entry> <comp> <quadros,…> <prefixo-saida> [escala=0.4]" >&2; exit 2; }
AQUI=$(cd "$(dirname "$0")" && pwd)
SAIDA=$(realpath -m "$4"); mkdir -p "$(dirname "$SAIDA")"
TMPQ=$(realpath -m "${QUIET_TMP:-}")
if [ ! -e "$AQUI/.quiet-pacote" ]; then bash "$AQUI/quiet-pacote.sh" >/dev/null; cd "$AQUI/out/quiet-pacote"; else cd "$AQUI"; fi
[ -n "${QUIET_TMP:-}" ] || TMPQ=$PWD/.tmp-render
# o Chrome põe um socket em TMPDIR/com.google.Chrome.XXXXXX/SingletonSocket e o caminho de socket tem no máximo 107 caracteres
[ $(( ${#TMPQ} + 8 + 41 )) -le 107 ] && TMPQ=$TMPQ/$$ || TMPQ=$TMPQ/q
[ $(( ${#TMPQ} + 41 )) -le 107 ] || { echo "QUIET_TMP longo demais para o socket do Chrome (máx. ≈ 60 caracteres): $TMPQ" >&2; exit 2; }
mkdir -p "$TMPQ"; trap 'rm -rf "$TMPQ"' EXIT
TMPDIR=$TMPQ REMOTION_TMP=$TMPQ ENTRY=$1 COMP=$2 CONC=${CONC:-2} PROPS=${PROPS:-'{}'} nice -n 10 node scripts/render.mjs still "$SAIDA" "$3" "${5:-0.4}"
