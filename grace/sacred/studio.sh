#!/usr/bin/env bash
# Abre a janela dedicada do YouTube (conta kawazoi.ai) no notebook, o túnel e a trava, e roda um script de Studio.
#   studio.sh <script.mjs> [args...]   (o script recebe a porta CDP como 1º argumento)
set -euo pipefail
[ $# -ge 1 ] || { sed -n 2,3p "$0"; exit 2; }
aqui=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$HOME/.local/state/my-hub"
exec 9>"$HOME/.local/state/my-hub/youtube-9262.trava"   # a janela tem um canal ativo só: uma sessão por vez
flock -w 900 9 || { echo "a janela do YouTube está em uso por outra sessão há 15 min"; exit 4; }
nb=(ssh -i "$HOME/.ssh/id_canais_notebook" -o BatchMode=yes -o ConnectTimeout=10 lucaskawazoi@lucaskawazoi-dell-g15-5515)

# Abre a janela se estiver fechada e devolve o foco à janela em que o Lucas estava.
abriu=$("${nb[@]}" 'bash -s' <<'NB'
export DISPLAY=:0 XAUTHORITY=$HOME/.Xauthority DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/$(id -u)/bus
curl -s -m 3 http://127.0.0.1:9262/json/version >/dev/null && { echo nao; exit 0; }
antes=$(xdotool getactivewindow 2>/dev/null || true)
setsid google-chrome --user-data-dir=$HOME/.local/share/canais-tiktok/quiet-armor-youtube --remote-debugging-port=9262 \
  --no-first-run --no-default-browser-check about:blank >/dev/null 2>&1 < /dev/null &
for i in $(seq 1 20); do sleep 1; curl -s -m 2 http://127.0.0.1:9262/json/version >/dev/null && break; done
[ -n "$antes" ] && xdotool windowactivate "$antes" 2>/dev/null
curl -s -m 3 http://127.0.0.1:9262/json/version >/dev/null && echo sim || echo falhou
NB
)
[ "$abriu" != falhou ] || { echo "a janela do YouTube não abriu no notebook (ligado? acordado?)"; exit 5; }

porta=19262
"${nb[@]}" -N -o ExitOnForwardFailure=yes -L "$porta:127.0.0.1:9262" &
tunel=$!
trap 'kill $tunel 2>/dev/null || true' EXIT
for i in $(seq 1 20); do curl -s -m 2 "http://127.0.0.1:$porta/json/version" >/dev/null && break; sleep 0.5; done

s=$1; shift; ABRIU=$abriu node "$aqui/$s" "http://127.0.0.1:$porta" "$@"
