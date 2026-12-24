#!/bin/bash
# um tsc por vez para todo o lote, na máquina de apoio; só mostra erro de src/pecas/oficio
cd "$(dirname "$(realpath "$0")")/toi-3d" && flock /tmp/oficio-tsc.lock ~/.local/bin/apoio npx tsc --noEmit -p . 2>&1 | grep -E "pecas/oficio|error TS" | grep -E "oficio" ; echo "tsc terminou"
