#!/bin/bash
# Abre a sessão do meme jurídico de AMANHÃ da Verbentia (relógio verbentia-meme.timer, todo dia 13h47 UTC = 10h47 BRT).
# Decisão do Lucas, Ilha VB-ESTRATEGIA, 19/12/2026 21h35. Molde: fourthwatch-producao/abrir.sh. SECO=1 só mostra.
set -u
D=/home/lucaskawazoi/.local/share/my-hub/verbentia-producao
DIA=$(TZ=America/Sao_Paulo date -d '+1 day' +%Y-%m-%d); DM=$(TZ=America/Sao_Paulo date -d '+1 day' +%d/%m)
NOME="[my] Vídeo · Verbentia · meme $DM"
P=$D/pedido-meme-$DIA.md
{ echo "Vai ao ar: $DIA às 12h00 de Brasília (YouTube Shorts)."; echo; cat "$D/prompt-meme.md"; } > "$P"
LOG=$D/abrir.log
cd /home/lucaskawazoi/development/my-hub || exit 1
CMD=(env CLAUDE_CONFIG_DIR=/home/lucaskawazoi/.claude-acct/4 /home/lucaskawazoi/.local/bin/claude --bg --permission-mode bypassPermissions
     --model claude-opus-5-5 --effort high --name "$NOME" --remote-control "$NOME" "$(cat "$P")")
if [ "${SECO:-0}" = 1 ]; then echo "seco: ${CMD[*]:0:12} «pedido de $(wc -c < "$P") bytes»"; exit 0; fi
"${CMD[@]}" >> "$LOG" 2>&1; rc=$?
echo "$(date -Is) $NOME rc=$rc" >> "$LOG"
[ $rc -eq 0 ] || /home/lucaskawazoi/.claude/bin/cos avisar a71104e9 "👉 preciso de: a sessão do meme da Verbentia de $DM não abriu (log $LOG)" --executar
exit $rc
