#!/bin/bash
# filme.sh <tpN> <de s> <até s> <pasta de quadros> [abas=9]: desenha todos os quadros (25/s) do trecho, 1080p em qualidade final, na máquina do próprio filme (linha/<tpN>/maquina/ip).
#   Rode DE DENTRO do seu worktree, solto da sessão: setsid nohup …/filme.sh tp4 0 144.6 final > ~/.local/share/my-hub/topete-ep2/linha/tp4/render.log 2>&1 &
#   ≈ 1,5 s por quadro com 9 abas em 32 núcleos (≈ 48 s de processador; pelo Remotion são 150 a 165). Quadro pronto não é refeito: para refazer, apague-o aqui E na máquina (apaga.sh).
#   PASSO=5 primeiro (1 quadro em cada 5: confira o movimento) e depois sem PASSO. SO='["4.1"]' = só esses planos. W=640 H=360 LEVE=1 PASSO=2 = rascunho.
#   Precisa: src/<tpN>/estudio.ts com `dePlanos(TODOS)` (ele conta os planos à página). ALVO=outro/arquivo.ts muda o módulo.
set -u; C=$1; L=$HOME/.local/share/my-hub/topete-ep2/linha/$C; F=$(dirname "$(realpath "$0")"); IP=$(cat "$L/maquina/ip") || { echo "sem máquina ligada: $L/maquina/ip"; exit 2; }
A=${ALVO:-src/$C/estudio.ts}; [ -f src/pecas/estudio/pagina.tsx ] && [ -f "$A" ] || { echo "rode de dentro de toi-3d; preciso de $A"; exit 2; }
grep -q __filme src/pecas/estudio/pagina.tsx && grep -q __planos src/pecas/estudio/planos.ts "$A" || { echo "puxe pecas/materia antes (modo filme)"; exit 2; }
grep -rq "fonteVoz.v *=" "$A" || { echo "$A não liga a voz do filme: a boca seguiria a voz do ep. 1. Use dePlanos(TODOS, () => { fonteVoz.v = VOZ as number[]; }) como em src/tp14/estudio.ts"; exit 2; }
D=$(mktemp -d "/tmp/$C-filme-XXXX"); Q=$L/quadros/$4; mkdir -p "$Q"
node_modules/.bin/esbuild src/pecas/estudio/pagina.tsx --bundle --minify-syntax --minify-whitespace --format=iife --jsx=automatic "--alias:@alvo=./$A" '--define:process.env.NODE_ENV="production"' '--define:process.env={}' --resolve-extensions=.ts,.tsx,.mjs,.js,.json --loader:.png=dataurl --loader:.svg=dataurl --log-level=error --outfile="$D/a.js" || exit 1
# borda alisada por SMAA em vez de 4 amostras por ponto: 40% menos processador, imagem igual a olho (medido 24/12, 7h26). BORDA=4 volta ao jeito caro
B='{}'; grep -q "__aa" src/v4/palco.tsx && grep -q "__aa" src/cidade/ar.tsx && [ "${BORDA:-0}" != 4 ] && B='{"__ms":0,"__aa":2}'
echo "{\"filme\":[$2,$3],\"passo\":${PASSO:-1},\"so\":${SO:-null},\"o\":{\"hoje\":0,\"arte\":2},\"w\":${W:-1920},\"h\":${H:-1080},\"cheio\":${CHEIO:-1},\"leve\":${LEVE:-0},\"n\":${5:-9},\"qual\":95,\"flags\":$B}" > "$D/q.json"
X="ssh -i $HOME/.ssh/id_render_nuvem -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=/tmp/$C-hosts -o ServerAliveInterval=20"
rsync -aL -e "$X" public/ maquina@$IP:trabalho/public/ && rsync -a -e "$X" "$F/foto.mjs" maquina@$IP:trabalho/filme.mjs && rsync -a -e "$X" "$D/" maquina@$IP:trabalho/$4/ || exit 3
traz() { rsync -a -e "$X" --include='q*.jpg' --exclude='*' maquina@$IP:trabalho/$4/ "$Q/"; }
( while sleep 180; do traz x x x "$4"; done ) 2>/dev/null & V=$!   # de 3 em 3 min: se a máquina cair, nada se perde
$X maquina@$IP "cd trabalho && flock -w 7200 .vez node filme.mjs $4"; rc=$?
kill $V 2>/dev/null; traz x x x "$4"; echo "quadros aqui: $(ls "$Q" | grep -c jpg) · saída $rc"; rm -rf "$D"; exit $rc
