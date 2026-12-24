#!/bin/bash
# custo.sh <plano[@u]>: quanto custa UM quadro sem placa de vídeo, em segundos de processador. Até 180 = pode ir ao filme; acima, a última coluna de `quem` diz o que emagrecer.
#   ALVO=src/tpN/estudio.ts custo.sh 05k2      (roda sozinho na máquina de apoio, 2 a 5 min; 1080p)
R="$(cd "$(dirname "$(realpath "$0")")/../../.." && pwd)"; B=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio/custo; mkdir -p $B; J=$(mktemp -d "$B/XXXXXX"); trap 'rm -rf "$J"' EXIT
cat > "$J/quem.mjs" <<'J'
export default [["tudo"], ["quem", () => { const G = new Map(); st().scene.traverseVisible((o) => { if (!o.isMesh) return; const g = o.geometry, t = (g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3 * (o.count ?? 1), m = [o.material].flat()[0]; let k = ""; for (let p = o; p && !k; p = p.parent) k = p.name; k = `${k || "?"} ${m.type.replace(/Mesh|Material/g, "")} #${m.color ? m.color.getHexString() : ""}${o.isInstancedMesh ? " ×" + o.count : ""}`; const e = G.get(k) || [0, 0]; e[0] += t; e[1]++; G.set(k, e); }); console.log(">> mais pesados: " + [...G].sort((a, b) => b[1][0] - a[1][0]).slice(0, 8).map(([k, [t, n]]) => `${Math.round(t / 1000)} mil (${n}) ${k}`).join(" | ")); }]];
J
cd "$R" && node_modules/.bin/esbuild src/pecas/estudio/pagina.tsx --bundle --minify-syntax --minify-whitespace --format=iife --jsx=automatic "--alias:@alvo=./${ALVO:?diga ALVO=src/tpN/estudio.ts}" '--define:process.env.NODE_ENV="production"' '--define:process.env={}' --resolve-extensions=.ts,.tsx,.mjs,.js,.json --loader:.png=dataurl --loader:.svg=dataurl --log-level=error --outfile="$J/p.js" || exit 1
for i in 1 2 3 4 5; do apoio env PROVAS="$J/quem.mjs" VEZES=2 node src/pecas/estudio/perfil.mjs "$J/p.js" "$1" 2; r=$?; [ $r = 75 ] || exit $r; sleep 120; done; exit 75
