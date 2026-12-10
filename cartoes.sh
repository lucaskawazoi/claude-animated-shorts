#!/usr/bin/env bash
# Os 6 cartões «FOTO REAL» em ProRes 4444 transparente, nos intervalos de src/ecos/evidencias.tsx (quadro = ceil(t·30)).
# Saída out/v2/cartoes/c-1.mov … c-6.mov; sobrepor com ferramentas/encaixar-trechos.py do episódio (mesmos quadros iniciais).
set -e
mkdir -p out/v2/cartoes
ALPHA=1 ENTRY=src/ecos/index-cartoes.tsx COMP=EcosCartoes CONC=${CONC:-4} nice -n 10 node scripts/render.mjs video out/v2/cartoes/c.mov 1 18 \
  102-269,599-687,9820-9930,10881-10998,12543-12639,14262-14333
