#!/bin/bash
# foto.sh <peça[,peça…]> <saida.jpg>: folha de cada peça, hoje em cima e nova embaixo, em três distâncias. LUGAR=placa (padrão) | apoio · ESC=0.5
export PATH=$HOME/.local/bin:$PATH; cd "$(dirname "$(realpath "$0")")/../.." || exit 1; T=$(mktemp -d "${TMPDIR:-/tmp/claude-$(id -u)}/peca.XXXX")
S=$(~/.local/bin/bun -e 'await import("./src/cidade/ferramentas/dom.ts");const {PECAS}=await import("./src/pecas/todas.ts"),N=PECAS.map(x=>x.nome),o=[];for(const x of process.argv.at(-1).split(",")){const i=N.indexOf(x);if(i<0){console.error("não achei a peça "+x+" em: "+N.join(" "));process.exit(1)}for(let k=0;k<6;k++)o.push(i*6+k)}console.log(o.join(","))' "$1" 2> >(grep -v "Multiple instances" >&2)) || exit 1
if [ "${LUGAR:-placa}" = placa ]; then ESC=${ESC:-0.5} src/pecas/placa.sh fotos PECA "$S" "$T/f" || exit $?; else apoio bash -c "HOME=/tmp ENTRADA=src/pecas/index.ts ESC=${ESC:-0.5} ABAS=${ABAS:-3} node src/cidade/ferramentas/render.mjs fotos PECA $S $T/f" 2>&1 | tail -6; fi
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py "$T/f" "$2" 3 ${LARG:-640}; rm -rf "$T"; echo "$2"
