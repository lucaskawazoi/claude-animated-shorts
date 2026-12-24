# Roupa: como um filme usa (arte 2)

- **Nada a fazer** para quem já está na ficha: herói, Lia, Teo, Duda, mãe, avó, Nora, Gil, turma, moradores e passantes se vestem sozinhos quando `arte2()` está ligada e o boneco está a `lod` menor que 2.
- **Trocar a roupa de alguém:** `const EU: Def = { ...HEROI, id: "heroi-pijama", pessoa: { ...HEROI.pessoa, roupa2: PIJAMA } }`. Mude o `id` junto (a textura é guardada por ele).
- **Molhado, pintado, desbotado, com barro:** `roupa2: { ...HEROI.pessoa!.roupa2, ...emEstado(MOLETOM, MOLHADO) }` · `tinta("#2f6fe0", 0.55)` · `desbotado(0..1)` · `BARRO` (`estado.tsx`). Vale para moletom, pijama, turma, moradores e rua.
- **Rasgado no joelho, com curativos (a semana ruim do TP7):** `emEstado(MOLETOM, junta(tinta("#2f6fe0", 0.55), rasgado(1), curativos(10)))` (`estragos.tsx`; `junta` soma estados; `curativos(n)` põe de 1 a 10, na ordem em que a semana piora; `<Curativo>` solto serve em qualquer lugar).
- **Uniforme e esporte:** `HEROI_FUT`, `TEO_FUT`, `JOGADOR`, `JUIZ`, `HEROI_ESCOLA`, `TEO_ESCOLA`, `LIA_ESCOLA` (`time.tsx`).
- **Frio e chuva:** `frio({...})`, `casacao({...})`, `capaDeChuva({...})`, `xale(...)`, `casaco({...})` do Escuro (`casacos.tsx`). Chame uma vez, fora do desenho.
- **Roupa de ofício:** morador já conhecido se veste sozinho. Para vestir outra pessoa: `vesteOficio(d, "medico" | "cobrador" | "noivo" | "guarda" | "sineiro" | "banda" | …)` (`oficios.tsx`).
- **Pulseiras no braço** (dentro de um `Sobre`): `<Pulseiras {...p} n={9} solta={0..1} braco={0|1} cores={[...]} />` (`oficios.tsx`).
- **Camisa, pijama e paletó caem retos;** para forçar ou tirar, `reta: true | false` na `roupa2`.
- **Do avesso:** `MOLETOM_AVESSO` (`avesso.tsx`).
- **Filme que já trocava `blusa`/`manga`/`perna`** continua valendo: o desenho dele vai para o pano que dobra.
- **Peças soltas de vestir** (prendem no tronco, dentro de um `Sobre`): `costurados.tsx` (lapela, gravata, faixa, avental, bolsa, suspensório, lenço) e `rua.tsx` (acolchoado, refletivo, cachecol, mochila, pochete, jardineira, cardigã, colar, sacola).
- **Tecidos para pintar:** `jersey` (moletom, camiseta), `sarja` (jeans, lona), `mescla` (fibra solta) em `tecidos.ts`; `tece` e `cotele` (relevo que não some no close) em `ponto.ts`.
- Letra, nunca; número pode.
