// O Tadeu do TP5 é o oficial da linha (`elenco/RIVAIS.md`); aqui fica só o jeito de cara dele neste filme.
import type { Def } from "../v4/atuar";
import { TADEU } from "../elenco/rivais";
export { TADEU };
/** a cara de sempre: lisa. `SEM` = a esquerda dele (direita da tela, a única que se mexe) já caiu (sobe para baixo da franja) */
export const LISO = { o0: 0.8, o1: 0.8, la: 0, lb: 0, fe: 0, es: 1, gx: 0, gy: 0, shk: 0, mo: 0, mc: 0, mr: 0, ms: 0, mv: 0, te: 0, mw: 0.42, b0: 0, b1: 0, a0: 0, a1: 0, bc: -1, blush: 0, sweat: 0, tears: 0, np: 0, nr: 0, ny: 0 } as const, SEM = { b1: 2.4 } as const;
const f: any = TADEU.face, jeito = f.proprio?.jeito;
/** depois que a esquerda caiu: o jeito dele segura a sobrancelha no lugar, então ela é escondida depois do jeito */
export const TADEU_SEM: Def = { ...TADEU, face: { ...f, proprio: f.proprio ? { ...f.proprio, jeito: (c: any, w: any) => { jeito?.(c, w); c.b1 = 2.4; } } : undefined } };
/** os oitocentos milésimos em que ele ri: sem o freio do rosto de pedra */
export const TADEU_RI: Def = { ...TADEU, face: { ...f, proprio: undefined } };
