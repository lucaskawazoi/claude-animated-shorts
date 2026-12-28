# Provas da matéria comum (gestora 65acaa68)
- `igual.py <prefixo-a> <prefixo-b> <n>`: compara n fotos `-0.jpg`, `-1.jpg`… e sai 1 se alguma mudou de verdade (média acima de 1 em 255). **Rode antes de publicar qualquer mudança em `src/pecas/materia.ts`, `luz.tsx` ou `src/v4/palco.tsx`.** Às 4h58 de 24/12 publiquei a matéria quebrada por 3 minutos por não ter olhado antes.
- `foto.mjs`: custo de processador foto a foto. Empacote como no `ver.sh`, com `ALVO=src/tp7/estudio.ts`, e rode com `apoio node foto.mjs <p.js> <plano,plano> 2 <prefixo>`; `FLAGS='{"__umaVez":0,"__fixa":0}'` volta ao jeito antigo.
- Quadro escuro ou lavado no corte: três quadros seguidos do mesmo plano, com a luz guardada numa constante, têm de ter o mesmo brilho médio.
