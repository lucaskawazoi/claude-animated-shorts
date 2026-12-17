#!/usr/bin/env bash
# Monta out/grace-pacote/ só com o que o Grace longo usa: o motor (src/ponzi/motor.tsx), src/grace/, public/fonts,
# public/grace, scripts/render.mjs, package.json, tsconfig.json, link de node_modules e os dois scripts de render.
# Por quê: public/ inteiro tem ≈ 443 MB do Ecos e do Ponzi, cada chamada de render copia public/ para o temporário, e o
# notebook recebe a pasta a ≈ 0,6 MB/s. O pacote do Quiet fica com dezenas de MB. Refaz só o que mudou (rsync).
#   bash grace-pacote.sh
# Depois: bash grace-stills.sh … (aqui na VM) ou scripts/rodar-no-notebook.sh out/grace-pacote -- bash grace-render.sh …
set -euo pipefail
cd "$(dirname "$0")"
P=out/grace-pacote
mkdir -p "$P/src/ponzi" "$P/scripts" "$P/public"
rsync -a src/ponzi/motor.tsx "$P/src/ponzi/motor.tsx"
rsync -a --delete src/grace/ "$P/src/grace/"
rsync -a --delete public/fonts/ "$P/public/fonts/"  # Baloo (não usado); as fontes do Grace estão em public/grace/fonts
rsync -a --delete public/grace/ "$P/public/grace/"
rsync -a scripts/render.mjs "$P/scripts/render.mjs"
rsync -a package.json tsconfig.json grace-stills.sh grace-render.sh grace-nuvem-faixa.sh placa-por-temperatura.sh "$P/"
[ -e "$P/node_modules" ] || ln -sfn "$(readlink -f node_modules)" "$P/node_modules"
touch "$P/.grace-pacote"
echo "pacote: $(du -shL --exclude=node_modules "$P" | cut -f1) em $P"
