#!/bin/bash
# espalha.sh: leva os arquivos da BASE (não os lugares nem os trechos de voo) para as pastas dos ajudantes
cd "$(dirname "$(realpath "$0")")/.." || exit 1; for h in ${@:-a b c d}; do D=$(realpath ../../../..)/claude-animated-shorts--cid-$h/toi-3d/src/cidade; [ -d "$D" ] || continue; rsync -a --exclude=/lugares --exclude='/voos/v1?.ts' ./ "$D/"; cp lugares/{passeio,soltos,vida}.tsx lugares/indice.ts "$D/lugares/"; echo "$h ok"; done
