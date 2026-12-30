#!/bin/bash
# Arma os relógios do TFW6 (mesa seg 04/01 21h00, envio ter 05/01 19h45 e 20h15, conferência 21h10, comentário a cada 15 min). Molde: tfw5-*.
set -e
E=/home/lucaskawazoi/.local/share/my-hub/sacred-signal/ep6; U=~/.config/systemd/user
for f in tfw6.mp4 capa-ep6.jpg tfw6-corte-revisao.mp4 descricao-ep6.txt titulo.txt mesa.txt inicio-tela-final.txt; do [ -s "$E/$f" ] || { echo "falta $f"; exit 1; }; done
for f in mesa enviar conferir comentario; do for x in service timer; do
  sed -e 's/tfw5/tfw6/g; s/TFW5/TFW6/g; s#sacred-signal/ep5#sacred-signal/ep6#g; s/Fourth Watch ep5/Fourth Watch ep6/; s/426d7fd9/954b8af1/' \
      -e 's#qui 31/12#seg 04/01#; s#sex 01/01#ter 05/01#; s/2027-01-01T23:30:00-03:00/2027-01-05T23:30:00-03:00/' \
      -e 's/2027-01-02 00:10:00 UTC/2027-01-06 00:10:00 UTC/; s/2027-01-01 22:45:00 UTC/2027-01-05 22:45:00 UTC/; s/2027-01-01 23:15:00 UTC/2027-01-05 23:15:00 UTC/; s/2027-01-01 00:00:00 UTC/2027-01-05 00:00:00 UTC/' \
      $U/tfw5-$f.$x > $U/tfw6-$f.$x
done; done
! grep -Hn "2027-01-0[12]\|tfw5\|TFW5\|ep5\|31/12\|01/01" $U/tfw6-{mesa,enviar,conferir,comentario}.*   # nada do episódio 5 pode sobrar
systemctl --user daemon-reload
systemctl --user enable --now tfw6-mesa.timer tfw6-enviar.timer tfw6-conferir.timer tfw6-comentario.timer
systemctl --user list-timers 'tfw6-*'
