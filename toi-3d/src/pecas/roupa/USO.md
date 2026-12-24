# Roupa: como um filme usa (arte 2)

- **Nada a fazer** para quem já está na ficha: herói, Lia, Teo, Duda, mãe, avó, Nora, Gil, turma, moradores e passantes se vestem sozinhos quando `arte2()` está ligada e o boneco está a `lod` menor que 2.
- **Trocar a roupa de alguém:** `const EU: Def = { ...HEROI, id: "heroi-pijama", pessoa: { ...HEROI.pessoa, roupa2: PIJAMA } }`. Mude o `id` junto (a textura é guardada por ele).
- **Molhado, pintado, desbotado, com barro:** `roupa2: { ...HEROI.pessoa!.roupa2, ...emEstado(MOLETOM, MOLHADO) }` · `tinta("#2f6fe0", 0.55)` · `desbotado(0..1)` · `BARRO` (`estado.tsx`). Vale para moletom, pijama, turma, moradores e rua.
- **Do avesso:** `MOLETOM_AVESSO` (`avesso.tsx`).
- **Filme que já trocava `blusa`/`manga`/`perna`** continua valendo: o desenho dele vai para o pano que dobra.
- **Peças soltas de vestir** (prendem no tronco, dentro de um `Sobre`): `costurados.tsx` (lapela, gravata, faixa, avental, bolsa, suspensório, lenço) e `rua.tsx` (acolchoado, refletivo, cachecol, mochila, pochete, jardineira, cardigã, colar, sacola).
- **Tecidos para pintar:** `jersey` (moletom, camiseta), `sarja` (jeans, lona), `mescla` (fibra solta) em `tecidos.ts`; `tece` e `cotele` (relevo que não some no close) em `ponto.ts`.
- Letra, nunca; número pode.
