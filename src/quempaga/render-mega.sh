#!/usr/bin/env bash
# Renderiza o «A Mega e as bets» (QuemPagaMega, em pé, 15/12) no notebook do Lucas. Fica em src/quempaga/ do motor (cópia; a fonte está em
# videos/quempaga-pix-no-cpf/motor/ no my-hub). Sem QUADROS, sai a composição inteira: enquanto o pix3.tsx estiver vazio, isso é
# a amostra (capítulos 1 e 2, ≈ 38 s). Amostra na placa: a qualquer hora, pelo portão de temperatura (Lucas, 10/12 ≈ 15h23,
# «Sim 1» à coordenadora 41d2fa2f: só com o processador abaixo de 80 °C e carga abaixo de 32; o portão já pega a trava das
# seis sessões, então SEM flock por fora). O portão vem de origin/main (.claude/skills/filme-em-camadas/) para a raiz do motor:
#   cd /home/lucaskawazoi/development/my-hub && NB_VAGA=livre scripts/rodar-no-notebook.sh \
#     /home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/quempaga-camadas -- \
#     bash placa-por-temperatura.sh env PROPS='{"legAte":37.6}' bash src/quempaga/render-pix.sh
# Saída 75 = esperou 3 h quente e NÃO renderizou.
# PROPS legAte = segundo em que a legenda para (a amostra corta a voz no fim do p6). Filme inteiro: sem PROPS e
#   SAIDA=out/pix/filme-mudo.mp4 bash src/quempaga/render-pix.sh      (um trecho: QUADROS=0-1150)
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/mega
ENTRY=src/quempaga/index-mega.tsx COMP=QuemPagaMega CONC=${CONC:-6} node scripts/render.mjs video "${SAIDA:-out/mega/filme-mudo.mp4}" 1 18 ${QUADROS:+"$QUADROS"}
