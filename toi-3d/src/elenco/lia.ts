// A LIA · tem certeza, e a força de quem tem certeza quebra torneira. Tudo nela é um pouco forte demais.
import { B, F, M, anda, seq, soma } from "../v4/atuar";
import { V3, PI, cl, sm } from "../v4/num";
import { LIA } from "./gente";
import { mentindo, Gesto, Jeito, dois, pulso, volta } from "./jeito";
const ALCA: V3 = [-0.2, -0.36, 0.46];
/** bate o pé, inclinada para a frente contra o peso da mochila; `leve` = sem mochila: quica */
const passo: Jeito["anda"] = (ph, o = {}) => { const l = o.leve ?? 0, b = anda(ph, 0.95 + 0.2 * l), bate = Math.pow(Math.abs(Math.cos(ph)), 6); return { ...b, pit: 0.24 * (1 - l), cp: 0.05, np: -0.16 * (1 - l) - 0.05, nr: 0.13 * Math.sin(ph), cr: 0.07 * Math.sin(ph) * (1 - l), sq: -0.05 * bate, y: 0.13 * l * Math.abs(Math.sin(ph)), ...(l > 0.5 ? { m0: [0.4, -0.8, -0.4 * Math.cos(ph)] as V3, m1: [0.4, -0.8, 0.4 * Math.cos(ph)] as V3 } : dois(ALCA, "punho")) }; };
/** sentada na mochila, balança os dois pés no compasso das sete notas; no fim do sexto, para */
const NOTAS = [0, 0.42, 0.84, 1.26, 1.68, 2.1];
const espera: Gesto = (u) => { const T = volta(u, 4.2); let k = 0; for (const n of NOTAS) k += pulso(T, n + 0.21, 0.21); return soma(seq(T, [[0, [F.sorriso, { ag: 0.52, cp: 0.05, f0: [0.02, 0.1, 0.5], f1: [0.02, 0.1, 0.5], ...dois([0.12, -0.8, 0.2], "aberta") }]], [2.55, [F.murcha, { gx: 0.6, ny: 0.4 }], 0.25], [3.6, [F.sorriso, { gx: 0, ny: 0 }], 0.25]]), { f0: [0, 0.04 * k, 0.26 * k], f1: [0, 0.04 * k, 0.26 * k], nr: 0.1 * Math.sin(T * 7.4) * (T < 2.5 ? 1 : 0) }); };
/** de boca aberta, a cabeça vai tombando até quase cair */
const ouve: Gesto = (u) => { const T = volta(u, 3.2), k = sm(0, 2.5, T); return soma(seq(T, [[0, [F.espanto, { mo: 0.28, mr: 0.7, ...dois(M.baixo, "solta") }]], [2.55, [F.susto, { sweat: 0, shk: 0 }], 0.1], [2.8, [F.espanto, { mo: 0.28 }], 0.2]]), { nr: 0.62 * k * (1 - sm(2.52, 2.66, T)), cr: 0.12 * k * (1 - sm(2.52, 2.66, T)) }); };
/** o corpo inteiro: dobra, bate a mão no joelho, volta sem ar */
const ri: Gesto = (u) => { const T = volta(u, 1.5), d = sm(0.05, 0.3, T) - sm(0.95, 1.2, T), b = Math.abs(Math.sin(T * 15)); return soma(seq(T, [[0, [F.gargalha, { np: -0.25, m0: [-0.3, -0.55, 0.66], m1: [0.3, 0.3, 0.3], h0: "aberta", h1: "aberta" }]], [0.12, [{ np: 0.3, m1: [0.1, -0.9, 0.62] }], 0.16, "cai"], [0.95, [{ np: -0.3, m1: [0.3, 0.2, 0.3] }], 0.2]]), { cp: 0.62 * d, ag: 0.2 * d, sh: 0.3 * b, y: 0.02 * b }); };
/** mente por ele: queixo para cima, alto demais, sem piscar, braços abertos na frente da porta */
const mente: Gesto = (u) => soma(seq(u, [[0, [F.neutro]], [0.08, [F.determinado, { ms: 0, mc: 0.2, o0: 1.2, o1: 1.2, np: -0.3, cp: -0.16, m0: [0.9, -0.25, 0.1], m1: [0.9, -0.25, 0.1], h0: "aberta", h1: "aberta" }], 0.12]]), { np: -0.05 * pulso(volta(u, 0.9), 0.3, 0.2) });
/** entra na gola do blusão até os olhos */
const vergonha: Gesto = (u) => seq(u, [[0, [F.vergonha]], [0.1, [{ nk: -0.24, sh: 1.15, cp: 0.12, ...dois([-0.05, 0.1, 0.85], "punho"), o0: 1.15, o1: 1.15 }], 0.22]]);
/** cruza os braços e faz que sim, uma vez, como um chefe */
const orgulho: Gesto = (u) => soma(seq(u, [[0, [F.sorriso]], [0.06, [F.determinado, B.cruz, { m0: [-0.5, -0.3, 0.74], m1: [-0.42, -0.44, 0.82], cp: -0.12, np: -0.12, f0: [0.12, 0, 0], f1: [0.12, 0, 0] }], 0.16]]), { np: 0.34 * pulso(u, 0.62, 0.2) });
/** encara a coisa que não obedeceu */
const encara: Gesto = (u) => soma(seq(u, [[0, [F.desconfia, { ...dois(ALCA, "punho"), pit: 0.1 }]], [0.5, [{ np: 0.08, nr: 0.16, pit: 0.2 }], 0.2]]), {});
/** canta: as chiquinhas sobem (a cena passa a mola) */
const canta: Gesto = (u) => soma(seq(u, [[0, [F.alegre, { o0: 0, o1: 0, mr: 0.8, mo: 0.5, mw: 0.6, ...dois([-0.3, -0.3, 0.66], "aberta"), np: -0.12 }]]]), { mo: 0.22 * Math.sin(u * 7.5), nr: 0.08 * Math.sin(u * 3.7), y: 0.02 * Math.abs(Math.sin(u * 3.7)) });
export const IRMA: Jeito = { d: LIA, passo: 9, anda: passo, espera, ouve, ri, mente: mentindo(mente), vergonha, orgulho, mania: { encara, canta } };
void PI; void cl;
