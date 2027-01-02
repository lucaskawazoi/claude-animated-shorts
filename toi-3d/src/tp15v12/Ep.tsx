// TP15 v12 · cenas 1 e 2 (A mão que não desce · O último ímã), 0:00 a 2:02,2. Voz: abre12-pedro. Ficha e tabela: linha/recomeco-0201/tp15-cena1/direcao.md
// Conferidores só aceitam número depois de tp: `ln -s tp15v12 src/tp1512` (não versionado) e EP=tp1512
import { CENA1 } from "./cena";
import { CENA2 } from "./cena2";
import { FIM15 } from "./tempo";
export const TODOS1512 = [...CENA1, ...CENA2].sort((a, b) => a.t0 - b.t0), FIM1512 = FIM15;
