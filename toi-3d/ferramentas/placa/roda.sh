#!/bin/bash
# roda.sh: UM só processo, da gestora. Desenha UM trecho de 30 s por vez e escolhe de novo: pedido curto (até 4 min) antes de filme inteiro; os curtos pela ordem.txt, os inteiros por ordem de chegada do pedido.
# O pedido só sai de pedidos/ quando o último trecho fica pronto: se isto morrer, é só ligar de novo que continua de onde parou. Entre trechos a placa fica livre para os outros canais.
# Quente ou cheio (75) espera; erro de verdade 3 vezes no mesmo trecho: avisa a dona e encosta o pedido em parados/. Pare com `touch pare` (acaba o trecho e sai). `roda.sh teste` confere a escolha.
set -u; F=${F_TESTE:-$(dirname "$(realpath "$0")")}; T=${T_TESTE:-$HOME/.local/share/my-hub/topete-ep2/linha}; export PATH=$HOME/.local/bin:$PATH
P=${PASSO_S:-30}; PY=$HOME/.local/share/my-hub/thumb-venv/bin/python; dona() { awk -v c="$1" '$1==c{print $2}' "$F/ordem.txt"; }; log() { echo "$(TZ=America/Sao_Paulo date +%H:%M:%S) $*" >> "$F/fila.log"; }
total() { awk '{s+=$3-$2} END{print (s<=240)?"curto":"inteiro"}' "$F/pedidos/$1"; }
escolhe() { local x; for x in $(awk '{print $1}' "$F/ordem.txt"); do [ -f "$F/pedidos/$x" ] && [ "$(total "$x")" = curto ] && { echo "$x"; return; }; done; for x in $(ls -tr "$F/pedidos" 2>/dev/null | grep -E '^tp[0-9]+$'); do echo "$x"; return; done; }
# falta <tpN>: «COMP a b ENTRADA» do 1º trecho sem arquivo
falta() { python3 - "$F/pedidos/$1" "$T/$1/placa/trechos" "$P" <<'PY'
import os,sys
ped,tre,P=sys.argv[1],sys.argv[2],float(sys.argv[3]); n=lambda v:f"{round(v,3):g}"
for l in open(ped):
    c,a,b,e=l.split(); a,b=float(a),float(b)
    while a<b-0.01:
        q=min(a+P,b); f=f"{tre}/{n(a)}-{n(q)}.mp4"
        if not(os.path.exists(f) and os.path.getsize(f)): print(c,n(a),n(q),e); sys.exit()
        a=q
PY
}
if [ "${1:-}" = teste ]; then D=$(mktemp -d); mkdir -p "$D/pedidos" "$D/l/tp3/placa/trechos"; printf 'tp4 a\ntp3 b\ntp9 c\n' > "$D/ordem.txt"; echo "X 0 900 e" > "$D/pedidos/tp9"; sleep 0.02; echo "X 0 800 e" > "$D/pedidos/tp4"; echo "X 0 70.5 e" > "$D/pedidos/tp3"; echo q > "$D/l/tp3/placa/trechos/0-30.mp4"; F=$D; T=$D/l
  [ "$(escolhe)" = tp3 ] && [ "$(falta tp3)" = "X 30 60 e" ] && rm "$D/pedidos/tp3" && [ "$(escolhe)" = tp9 ] && rm "$D/pedidos/tp9" && [ "$(escolhe)" = tp4 ] && echo ok || echo ERRO; rm -r "$D"; exit; fi
A=$F/../..; exec 8>"$F/roda.lock"; flock -n 8 || { echo "já tem um rodando"; exit 0; }; mkdir -p "$F/parados" "$F/feitos"
# quadro com pedaço estourado: acha com branco.py e refaz só eles, cada um uma vez (o que voltar branco é clarão do filme)
remenda() { local c=$1 COMP=$2 ENT=$3 L=$4 Q=$5 v S N l; for v in 1 2 3; do S=$(nice -n 19 "$PY" "$F/../filme/branco.py" "$Q" 2>/dev/null | grep -o '^q[0-9]*' | cut -c2- | grep -vxFf <(cat "$L/remendados" 2>/dev/null; echo x)); [ -n "$S" ] || return 0; N=$(wc -w <<< "$S"); l=$(for n in $S; do python3 -c "print(f'{int(\"$n\")/25:.2f}')"; done | paste -sd,)
  rm -rf "$L/remendo"; ( cd "$L/congelado" && ENTRADA=$ENT ESC=1 ABAS=1 LINHAS=30 timeout 3600 bash src/pecas/placa.sh fotos "$COMP" "$l" "$L/remendo" ) > "$L/remendo.log" 2>&1 8>&- || { log "$c remendo rc $? ($N quadros)"; sleep 45 8>&-; continue; }
  for n in $S; do f=$L/remendo/f$(python3 -c "print(f'{int(\"$n\")/25:06.2f}')").jpg; [ -s "$f" ] && cp "$f" "$Q/q$n.jpg" && echo "$n" >> "$L/remendados"; done; log "$c remendou $N quadros brancos"; done; }
velho=; erros=0; while [ ! -e "$F/pare" ]; do c=$(escolhe); [ -n "$c" ] || { sleep 20 8>&-; continue; }
  L=$T/$c/placa; Q=$T/$c/quadros/placa; mkdir -p "$Q" "$L/trechos"; [ "$c" = "$velho" ] || { velho=$c; log "$c começa ($(total "$c")): $(paste -sd';' "$F/pedidos/$c" | cut -c1-160)"; }
  read -r COMP a b ENT <<< "$(falta "$c")"
  if [ -z "${COMP:-}" ]; then read -r COMP _ _ ENT < "$F/pedidos/$c"; remenda "$c" "$COMP" "$ENT" "$L" "$Q"; mv "$F/pedidos/$c" "$F/feitos/$c-$(date +%d%H%M)"; log "$c FIM"; velho=
    "$A/avisa.sh" "$(dona "$c")" "👉 preciso de: monte e veja inteiro, seu pedido saiu da placa (linha/$c/quadros/placa). Os quadros brancos já foram refeitos; rode ferramentas/filme/opacos.py, junte com emenda.sh pondo a pasta placa por último, assista e poste na Ilha em silêncio." >/dev/null 8>&-; continue; fi
  o=$L/trechos/$a-$b.mp4; t0=$(date +%s); ( cd "$L/congelado" && ENTRADA=$ENT ESC=1 ABAS=${ABAS:-1} CRF=14 JPG=96 LINHAS=60 timeout 5400 bash src/pecas/placa.sh filme "$COMP" "$a" "$b" "$o" ) > "$L/trechos/$a.log" 2>&1 8>&-; r=$?
  if [ $r = 0 ] && [ -s "$o" ]; then erros=0; apoio ffmpeg -v error -y -i "$o" -q:v 1 -start_number "$(python3 -c "print(round($a*25))")" "$Q/q%05d.jpg" 8>&- </dev/null || { rm -f "$o"; log "$c $a-$b: quadros não saíram do vídeo, refaz"; sleep 30 8>&-; continue; }; log "$c $a-$b pronto em $(( $(date +%s)-t0 )) s · $(grep -ao '[0-9.]* s/quadro' "$L/trechos/$a.log" | tail -1)"; continue; fi
  rm -f "$o"; log "$c $a-$b rc $r"; case $r in 75|3|4|124) sleep 45 8>&-;; *) erros=$((erros+1)); sleep 20 8>&-;; esac
  [ $erros -lt 3 ] || { erros=0; velho=; mv "$F/pedidos/$c" "$F/parados/$c"; log "$c PAROU em $a"; "$A/avisa.sh" "$(dona "$c")" "👉 preciso de: seu filme parou na placa no trecho $a a $b s (3 erros). Leia linha/$c/placa/trechos/$a.log, conserte e peça de novo com ferramentas/placa/pedir.sh; o que já saiu fica." >/dev/null 8>&-; }
done
