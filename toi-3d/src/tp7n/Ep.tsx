// TP7 · a cena da lama refeita (27/12): só esboço, para o Lucas comparar com a cena que ele aprovou em 24/12. Ficha e direção: linha/tp7/refazer/direcao.md
import { LAMA } from "./lama";
export const TODOSN = [...LAMA].sort((a, b) => a.t0 - b.t0);
