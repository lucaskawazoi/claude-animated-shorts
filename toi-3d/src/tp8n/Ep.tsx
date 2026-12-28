// TP8 refeito · só prévia, por enquanto. Direção e fichas: linha/tp8/refazer/{ficha,direcao}.md
import { C07N } from "./c07n";
export { FIMN } from "./tempo";
export const TODOSN = [...C07N].sort((a, b) => a.t0 - b.t0);
