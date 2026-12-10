#!/usr/bin/env bash
# Monta out/quiet-pacote/ só com o que o Quiet Armor usa: o motor (src/ponzi/motor.tsx), src/quiet/, public/fonts,
# public/quiet, scripts/render.mjs, package.json, tsconfig.json, link de node_modules e os dois scripts de render.
# Por quê: public/ inteiro tem ≈ 443 MB do Ecos e do Ponzi, cada chamada de render copia public/ para o temporário, e o
# notebook recebe a pasta a ≈ 0,6 MB/s. O pacote do Quiet fica com dezenas de MB. Refaz só o que mudou (rsync).
#   bash quiet-pacote.sh
# Depois: bash quiet-stills.sh … (aqui na VM) ou scripts/rodar-no-notebook.sh out/quiet-pacote -- bash quiet-render.sh …
set -euo pipefail
cd "$(dirname "$0")"
P=out/quiet-pacote
mkdir -p "$P/src/ponzi" "$P/scripts" "$P/public"
rsync -a src/ponzi/motor.tsx "$P/src/ponzi/motor.tsx"
rsync -a --delete src/quiet/ "$P/src/quiet/"
rsync -a --delete public/fonts/ "$P/public/fonts/"  # Baloo; o Anton do canal está em public/quiet/fonts
rsync -a --delete public/quiet/ "$P/public/quiet/"
rsync -a scripts/render.mjs "$P/scripts/render.mjs"
rsync -a package.json tsconfig.json quiet-stills.sh quiet-render.sh "$P/"
[ -e "$P/node_modules" ] || ln -sfn "$(readlink -f node_modules)" "$P/node_modules"
touch "$P/.quiet-pacote"
echo "pacote: $(du -shL --exclude=node_modules "$P" | cut -f1) em $P"
