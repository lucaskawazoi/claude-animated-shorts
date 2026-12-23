// TP2 «mais FORTE a cada pessoa que ACREDITA em você» · o elenco novo do episódio. Herói, Teo, Lia, Nora, Gil, avó e turma vêm da v4 sem mexer.
import { Def } from "../v4/atuar";
import { LIA, NORA, TURMA } from "../v4/elenco";
export { HEROI, LIA, NORA, TEO, TURMA } from "../v4/elenco";
/** a Duda, a da fila: cabelo amarelo curto, blusa vermelha com uma estrela (a mesma estrela no coral), janelinha no sorriso. Ri pelo nariz */
export const DUDA: Def = { ...TURMA[2], id: "duda", k: 0.535, leg: 0.6 };
/** a turma sem a Duda */
export const COLEGAS: Def[] = TURMA.filter((_, i) => i !== 2);
/** a professora de ginástica que agora dá xadrez: agasalho azul, rabo de cavalo, ombro largo. O apito vai em `cabeca`/`corpo` */
export const PROFA: Def = { ...TURMA[6], id: "profa", k: 0.62, leg: 0.96, torso: 1.0, sh: 0.4, arm: 1.0, aR: 0.105, lR: 0.112, girth: 1.02, neck: 0.05, top: "#2f7df0", topD: "#1c4fa8", legs: "#1c4fa8", shoe: "#ffffff", shoeD: "#ff8a1f", band: "#ff8a1f", hairC: "#3a1d14", hairD: "#5f3524", paint: "faixa", face: { ...TURMA[6].face, blush: 0.2, brow: "#3a1d14", bw: 0.05 } };
/** a mãe: macacão laranja, mãos pretas de graxa (luva escura), coque do mesmo azul do cabelo dele. Só aparece de longe, com a lanterna na testa, até a cena 15 */
export const MAE: Def = { ...NORA, id: "mae", k: 0.58, leg: 0.9, torso: 0.98, sh: 0.32, arm: 0.98, aR: 0.088, girth: 0.92, top: "#ff8a1f", topD: "#c75f0c", legs: "#e87a14", shoe: "#3b3560", shoeD: "#241f40", hairC: "#2b2764", hairD: "#5d55c0", glasses: undefined, paint: "liso", face: { ...LIA.face, gap: false, blush: 0.15, bags: 0.4, brow: "#2b2764", rx: 0.07, ry: 0.112 } };
