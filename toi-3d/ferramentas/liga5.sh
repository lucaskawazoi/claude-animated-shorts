#!/bin/bash
cd ~/development/my-hub/repos/claude-animated-shorts--pecas/toi-3d
for t in ${@:-a b c d e}; do
  p=$(pgrep -f "^/bin/bash src/pecas/estudio/liga.sh $t$" | head -1); [ -n "$p" ] && { K=$(pgrep -P $p); kill $p; kill -TERM $K 2>/dev/null; }
  N=3 setsid nohup src/pecas/estudio/liga.sh $t >/dev/null 2>&1 < /dev/null & 
  sleep 12
done
sleep 5; tail -8 ~/.local/share/my-hub/topete-ep2/arte-primeiro/estudio/estudio.log | cut -c1-160
