// TP15 v12 · cena 1, A mão que não desce (2/01/2027): esboço. Ficha e tabela: linha/recomeco-0201/tp15-cena1/direcao.md
// Conferidores só aceitam número depois de tp: `ln -s tp15v12 src/tp1512` (não versionado) e EP=tp1512
import { CENA1 } from "./cena";
import { FIM15 } from "./tempo";
export const TODOS1512 = [...CENA1].sort((a, b) => a.t0 - b.t0), FIM1512 = FIM15;
