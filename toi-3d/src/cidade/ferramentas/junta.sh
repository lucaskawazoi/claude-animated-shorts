#!/bin/bash
# junta.sh a b c d: traz de volta os arquivos de cada ajudante (só os dele)
cd "$(dirname "$(realpath "$0")")/.." || exit 1; declare -A F=([a]="lugares/serra*.tsx lugares/lago*.tsx voos/v1a.ts" [b]="lugares/casa*.tsx lugares/mercado*.tsx voos/v1b.ts" [c]="lugares/avenida*.tsx lugares/ponte*.tsx lugares/teatro*.tsx lugares/praca*.tsx lugares/rio*.tsx voos/v1c.ts" [d]="lugares/escola*.tsx voos/v1d.ts")
for h in "$@"; do D=$(realpath ../../../..)/claude-animated-shorts--cid-$h/toi-3d/src/cidade; for f in ${F[$h]}; do for g in $D/$f; do [ -f "$g" ] && cp "$g" "$(dirname "$f")/"; done; done; (cd "$D" && git status --short . | grep -v "^ M" ); done
