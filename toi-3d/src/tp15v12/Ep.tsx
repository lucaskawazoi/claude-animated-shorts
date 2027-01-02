// TP15 v12 · cena 1, A mão que não desce (2/01/2027): esboço. Ficha e tabela: linha/recomeco-0201/tp15-cena1/direcao.md
import { CENA1 } from "./cena";
import { FIM15 } from "./tempo";
export { FIM15 };
export const TODOS15 = [...CENA1].sort((a, b) => a.t0 - b.t0);
