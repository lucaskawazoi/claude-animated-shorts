#!/bin/bash
# ver.sh <peça,peça | plano@0.5,…> <saida.jpg>: foto no estúdio (máquinas de apoio; em segundo plano, um pedido por vez com 10 a 16 fotos: abrir a aba custa mais que a foto). Roda de qualquer worktree: fotografa a árvore onde ele está.
#   HOJE=1 junta o desenho velho em cima · CHEIO=1 qualidade final (sombra e desfoque inteiros) · LEVE=1 sem acabamento, o mais rápido · W=960 H=540 · COLS=3
#   ALVO=src/tpN/estudio.ts para fotografar planos de um filme: o módulo exporta `estudio(ids, o)`; use `dePlanos(TODOS)` de src/pecas/estudio/planos.ts · ARTE=1|2
R="$(cd "$(dirname "$(realpath "$0")")/../../.." && pwd)"; P=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio/pedidos; mkdir -p "$P"; S="$(realpath -m "$2")"; id=$(date +%H%M%S)-$$-$RANDOM
IDS=$(python3 -c 'import json,sys; print(json.dumps(sys.argv[1].split(",")))' "$1")
# o pacote nasce uma vez por versão da árvore, na máquina de apoio (≈ 3 s; Central, 24/12 12h29: o servidor não aguenta construir igual várias vezes); erro de código aparece na hora, sem entrar na fila
cd "$R" && V=$( (echo "$R ${ALVO:-}"; find src -type f \( -name '*.ts*' -o -name '*.json' -o -name '*.svg' -o -name '*.png' \) -printf '%p %s %T@\n' | sort) | md5sum | cut -c1-16) && C="$P/../pacotes" && mkdir -p "$C" || exit 1
( flock 9; [ -s "$C/$V.js" ] || { apoio node_modules/.bin/esbuild src/pecas/estudio/pagina.tsx --bundle --minify-syntax --minify-whitespace --format=iife --jsx=automatic "--alias:@alvo=./${ALVO:-src/pecas/Bancada.tsx}" '--define:process.env.NODE_ENV="production"' '--define:process.env={}' --resolve-extensions=.ts,.tsx,.mjs,.js,.json --loader:.png=dataurl --loader:.svg=dataurl --log-level=error --outfile="$C/$V.novo.js" && mv "$C/$V.novo.js" "$C/$V.js"; } ) 9>"$C/$V.trava" || { echo "não compila: conserte e peça de novo"; exit 1; }
ln "$C/$V.js" "$P/$id.js" || exit 1
cat > "$P/$id.tmp" <<J
{"raiz":"$R","alvo":"${ALVO:-src/pecas/Bancada.tsx}","ids":$IDS,"o":{"hoje":${HOJE:-0},"arte":${ARTE:-2}},"saida":"$S","cheio":${CHEIO:-0},"leve":${LEVE:-0},"w":${W:-960},"h":${H:-540},"cols":${COLS:-3},"larg":${LARG:-0},"soltas":"${SOLTAS:-}","prio":${PRIO:-0},"js":1}
J
mv "$P/$id.tmp" "$P/$id.json"; for i in $(seq 1 ${ESPERA:-3600}); do [ -f "$P/$id.ok" ] && { cat "$P/$id.ok"; exit 0; }; [ -f "$P/$id.erro" ] && { cat "$P/$id.erro"; exit 1; }; sleep 1; done; mv "$P/$id.json" "$P/$id.velho" 2>/dev/null; echo "o estúdio não respondeu em ${ESPERA:-3600} s ($id); veja arte-primeiro/estudio/estudio.log"; exit 2
