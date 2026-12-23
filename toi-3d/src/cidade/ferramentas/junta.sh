#!/bin/bash
# junta.sh a b c d: traz de volta os arquivos de cada ajudante (só os dele)
cd "$(dirname "$(realpath "$0")")/.." || exit 1; set -f; declare -A F=([a]="lugares/serra*.tsx lugares/lago*.tsx voos/v1a.ts lugares/passeio-leste*.tsx lugares/soltos.tsx lugares/campo-gol.tsx voos/v2a.ts lugares/transito*.tsx lugares/passeio.tsx" [b]="lugares/casa*.tsx lugares/mercado*.tsx voos/v1b.ts lugares/passeio-oeste*.tsx voos/v2b.ts cena.tsx pontos.ts USO.md exemplos/*.tsx" [c]="lugares/avenida*.tsx lugares/ponte*.tsx lugares/teatro*.tsx lugares/praca*.tsx lugares/rio*.tsx voos/v1c.ts" [d]="lugares/escola*.tsx voos/v1d.ts")
AQUI=$PWD
for h in "$@"; do D=$(realpath ../../../..)/claude-animated-shorts--cid-$h/toi-3d/src/cidade; (set +f; cd "$D" && for g in ${F[$h]}; do [ -f "$g" ] && cp "$g" "$AQUI/$(dirname "$g")/"; done); done
