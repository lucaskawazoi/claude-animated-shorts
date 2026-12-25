# Prévia sem fila e sem placa (achado do TP2, 24/12, 8h)
Desenha qualquer plano por conta, com rosto, roupa, objeto e cidade no lugar certo; **sem** luz, sombra, desfoque nem borda. Serve para posição, mão, pé no chão, quem aparece, câmera e ritmo. O estúdio fica só para luz e acabamento.
- Foto: `cd` nesta pasta e `R=<seu worktree>/toi-3d PAS=tp7 MOD=cena04 CID=1 apoio bun previa.ts 4a@0.2,4a@0.8,4b@0.5 /tmp/claude-1500/…/p.png` (1º quadro 30 a 60 s, os outros 1 a 5 s; 3 colunas; `W=640`). `MOD` = arquivo de `src/<PAS>/` que exporta os planos; sem `CID=1` a cidade some.
- Movimento: `R=… PAS=tp7 ./filme.sh cena04 120 131 5 /tmp/claude-1500/…/v 4` grava um quadro a cada 0,2 s, com 4 processos em prioridade baixa. Retoma de onde parou.
- Parede de um lado só some quando vista pelo avesso, como na placa (8h15).
- Espera voz em `src/<PAS>/voz.json`. Erro de peça aparece no texto ao lado do plano.
