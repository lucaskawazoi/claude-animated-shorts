#!/bin/bash
# Arma os relógios do TFW5 (mesa qui 31/12 21h00, envio sex 01/01 19h45 e 20h15, conferência 21h10, comentário a cada 15 min). Molde: tfw4-*.
set -e
E=/home/lucaskawazoi/.local/share/my-hub/sacred-signal/ep5; U=~/.config/systemd/user
for f in tfw5.mp4 capa-ep5.jpg tfw5-corte-revisao.mp4 descricao-ep5.txt titulo.txt mesa.txt inicio-tela-final.txt; do [ -s "$E/$f" ] || { echo "falta $f"; exit 1; }; done
for f in mesa enviar conferir comentario; do for x in service timer; do
  sed -e 's/tfw4/tfw5/g; s/TFW4/TFW5/g; s#sacred-signal/ep4#sacred-signal/ep5#g; s/Fourth Watch ep4/Fourth Watch ep5/; s/985b2589/426d7fd9/' \
      -e 's#seg 28/12#qui 31/12#; s#ter 29/12#sex 01/01#; s/2026-12-29T23:00:00-03:00/2027-01-01T23:30:00-03:00/' \
      -e 's/2026-12-29 00:00:00 UTC/2027-01-01 00:00:00 UTC/; s/2026-12-29 22:45:00 UTC/2027-01-01 22:45:00 UTC/; s/2026-12-29 23:15:00 UTC/2027-01-01 23:15:00 UTC/; s/2026-12-30 00:10:00 UTC/2027-01-02 00:10:00 UTC/' \
      $U/tfw4-$f.$x > $U/tfw5-$f.$x
done; done
! grep -ln "2026\|tfw4\|TFW4\|ep4\|28/12\|29/12" $U/tfw5-*   # nada do episódio 4 pode sobrar
systemctl --user daemon-reload
systemctl --user enable --now tfw5-mesa.timer tfw5-enviar.timer tfw5-conferir.timer tfw5-comentario.timer
systemctl --user list-timers 'tfw5-*'
