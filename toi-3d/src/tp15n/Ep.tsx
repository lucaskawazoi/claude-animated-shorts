// TP15 · a cena refeita (27/12): só prévia, para o Lucas comparar com a cena 8. Direção e ficha: linha/tp15/refazer/direcao.md
import { NOVA } from "./cena";
import { FIM15 } from "./tempo";
export { FIM15 };
export const TODOSN = [...NOVA].sort((a, b) => a.t0 - b.t0);
