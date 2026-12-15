#!/usr/bin/env bash
# Placa de vídeo do notebook para as AMOSTRAS do filme em camadas, liberada por temperatura.
# Lucas, 10/12/2026 ≈ 15h23 (sessão 41d2fa2f), respondeu «Sim 1» a esta opção, escrita pela coordenadora: «Pré-aprovado
# por temperatura, a qualquer hora. Só entra a placa de vídeo, uma amostra por vez, e só se na hora o processador estiver
# abaixo de 80 °C e a carga abaixo de 32. Acima disso, espera.» Antes ele tinha escrito: «Eh tá bem quente […] Poupar o
# notebook por agora mas deixar preaprovado quando puder usar?»
# NÃO embrulhe em `flock /tmp/camadas-placa.lock …`: o script já pega essa trava; por fora, ele espera a si mesmo.
#
# Roda NO notebook, como prefixo do render (copie este arquivo para a pasta que o rodar-no-notebook.sh envia):
#   NB_VAGA=livre scripts/rodar-no-notebook.sh <pasta> -- bash placa-por-temperatura.sh <comando de render da amostra>
# Pega a trava única das seis sessões, mede, e só então liga a placa (RENDER_GPU=1 DISPLAY=:0) e roda o comando.
# Quente ou carregado: espera e mede de novo. Passou do teto de espera: sai 75 SEM renderizar. Nunca cai para o
# processador: o que este portão protege é a máquina de uso diário dele.
# Só amostra (até ≈ 90 s de filme). Filme inteiro: fila normal das 3 vagas, janela 19h–10h (scripts/notebook/).
# DEPOIS do render: a placa às vezes quebra um quadro isolado (10/12: 2 em 1.920). Varra TODOS os quadros do arquivo antes
# da Ilha e de publicar (SKILL.md, «O que já custou caro»); quebrou, refaça só o trecho.
# ponytail: um arquivo de trava = uma amostra por vez; se um dia precisar de prioridade entre canais, vira despachante.
set -u
TCTL_MAX=${CAMADAS_TCTL_MAX:-80}        # °C do processador; ajuste aqui se ele mudar o limite
CARGA_MAX=${CAMADAS_CARGA_MAX:-32}      # carga de 1 min (16 núcleos × 2)
ESPERA_MAX=${CAMADAS_ESPERA_MAX:-10800} # segundos esperando esfriar antes de desistir (3 h)
PASSO=${CAMADAS_PASSO:-60}

tctl()  { [ -n "${CAMADAS_TCTL:-}" ] && { echo "$CAMADAS_TCTL"; return; }
          sensors -j 2>/dev/null | python3 -c 'import sys,json
d=json.load(sys.stdin)
print(max(v for c in d.values() for k,x in c.items() if isinstance(x,dict) and ("Tctl" in k or "Tdie" in k) for n,v in x.items() if n.endswith("_input")))' 2>/dev/null; }
carga() { [ -n "${CAMADAS_CARGA:-}" ] && { echo "$CAMADAS_CARGA"; return; }; cut -d" " -f1 /proc/loadavg; }
# pode <tctl> <carga>: 0 = pode usar a placa. Leitura vazia ou ilegível conta como NÃO pode.
pode()  { python3 -c 'import sys
try: t=float(sys.argv[1]); c=float(sys.argv[2])
except ValueError: sys.exit(1)
sys.exit(0 if t < float(sys.argv[3]) and c < float(sys.argv[4]) else 1)' "${1:-}" "${2:-}" "$TCTL_MAX" "$CARGA_MAX"; }

if [ "${1:-}" = --teste ]; then
  pode 79.9 31.9 || { echo "FALHA: 79,9 °C e carga 31,9 deveriam passar"; exit 1; }
  pode 80 10     && { echo "FALHA: 80 °C deveria esperar"; exit 1; }
  pode 60 32     && { echo "FALHA: carga 32 deveria esperar"; exit 1; }
  pode 92.5 145  && { echo "FALHA: 92,5 °C e carga 145 deveriam esperar"; exit 1; }
  pode "" 5      && { echo "FALHA: leitura vazia deveria esperar"; exit 1; }
  echo "ok: portão da placa (abaixo de $TCTL_MAX °C e de carga $CARGA_MAX)"; exit 0
fi
[ $# -ge 1 ] || { echo "uso: $0 <comando de render da amostra> | --teste" >&2; exit 2; }

exec 8>/tmp/camadas-placa.lock
flock 8   # uma amostra por vez entre as seis sessões
ini=$(date +%s)
while :; do
  t=$(tctl); c=$(carga)
  if pode "$t" "$c"; then echo "(placa liberada: processador $t °C, carga $c)"; break; fi
  [ $(( $(date +%s) - ini )) -ge "$ESPERA_MAX" ] && { echo "(desisto: processador ${t:-?} °C, carga ${c:-?} depois de $((ESPERA_MAX/60)) min; nada foi renderizado)"; exit 75; }
  echo "(esperando esfriar: processador ${t:-?} °C, carga ${c:-?}; limite $TCTL_MAX °C e carga $CARGA_MAX)"
  sleep "$PASSO"
done
RENDER_GPU=1 DISPLAY=:0 "$@"
