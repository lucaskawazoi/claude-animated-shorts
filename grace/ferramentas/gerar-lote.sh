#!/usr/bin/env bash
# Gera as imagens de um jobs.tsv pelo gateway (P de cada vez; as já feitas ficam em cache) e anota o gasto.
#   cofre usar litellm-midia -- bash grace/ferramentas/gerar-lote.sh grace/pedidos/jobs1.tsv
set -u
JOBS=$(realpath "$1"); PED=$(dirname "$JOBS")
OUT=${OUT:-$HOME/.local/share/my-hub/grace-longo-ia-jesus/pedro/amostra/gen}; mkdir -p "$OUT"
export G=/home/lucaskawazoi/development/my-hub/videos/ecos-iceberg/amostra-1/ferramentas/gerar.py OUT PED
export MODELO=${MODELO:-gpt-image-2.5-sunburst}
um() { IFS=$'\t' read -r k size refs <<<"$1"; TAMANHO=$size python3 -I "$G" "$OUT/$k.png" "$PED/$k.txt" $refs 2>&1 | sed "s/^/$k: /"; }
export -f um
grep -v '^$' "$JOBS" | xargs -d '\n' -P "${P:-4}" -I{} bash -c 'um "$@"' _ {}
