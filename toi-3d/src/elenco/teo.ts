// O TEO · tudo nele chega depois da cabeça. Vê a vida pelo celular; quando é sério, ABAIXA o celular (gesto `abaixa`: só quatro vezes no filme).
import { F, M, anda, seq, soma } from "../v4/atuar";
import { V3, sm } from "../v4/num";
import { TEO } from "./gente";
import { mentindo, Gesto, Jeito, dois, pulso, volta } from "./jeito";
/** celular erguido na frente do rosto, braço comprido esticado */
export const FILMA: V3 = [-0.2, 0.12, 0.72];
const passo: Jeito["anda"] = (ph, o = {}) => { const b = anda(ph, 1.28), f = o.filma ?? 1; return { ...b, k0: 0.6, k1: 0.6, t0: 0.42, t1: 0.42, bob: 0.075 * Math.cos(2 * ph + Math.PI), cp: -0.06, cr: 0.09 * Math.sin(ph), hx: 0.06 * Math.sin(ph), np: 0.05 + 0.13 * Math.sin(2 * ph - 1.1), nr: 0.12 * Math.sin(ph - 0.9), m0: [0.42, -0.72, -0.5 * Math.cos(ph)], h0: "solta", e0: 0.7, ...(f ? { m1: [FILMA[0], FILMA[1] + 0.03 * Math.sin(2 * ph), FILMA[2]] as V3, h1: "punho" as const, e1: 0.5 } : { m1: [0.42, -0.72, 0.5 * Math.cos(ph)] as V3, e1: 0.7 }) }; };
/** troca de perna, gira o celular, estica o pescoço para ver quem vem */
const espera: Gesto = (u) => { const T = volta(u, 3.2), l = sm(0, 0.2, T) - 2 * sm(1.0, 1.2, T) + sm(3.0, 3.2, T); return soma(seq(T, [[0, [F.prosa, { m0: M.quadril, h0: "punho", m1: [0.1, -0.5, 0.6], h1: "punho" }]], [1.1, [{ ny: 0.6, gx: 0.7, nk: 0.08 }], 0.2], [2.1, [F.tedio, { ny: -0.2, gx: 0, nk: 0, np: 0.1 }], 0.25]]), { hx: 0.1 * l, pr: 0.14 * l, cr: -0.12 * l, w1: 6.283 * sm(0.5, 0.85, T), m1: [0, 0.12 * pulso(T, 0.66, 0.2), 0] }); };
const ouve: Gesto = (u) => soma(seq(u, [[0, [F.sagaz, { m1: FILMA, h1: "punho", m0: M.quadril, h0: "punho", gx: 0.25, nr: 0.1 }]]]), { m1: [0, 0.012 * Math.sin(u * 3), 0], nr: 0.03 * Math.sin(u * 2) });
/** ri para dentro: a câmera treme, a barriga também, e ele não para de filmar */
const ri: Gesto = (u) => { const b = Math.sin(u * 17); return soma(seq(u, [[0, [F.sorriso, { mv: 0.6, m1: FILMA, h1: "punho", m0: M.boca, h0: "punho", sh: 0.5 }]], [0.7, [F.gargalha, { np: -0.24, cp: -0.14, m0: M.barriga, h0: "aberta" }], 0.12]]), { sh: 0.25 * b, y: 0.02 * Math.abs(b), m1: [0.02 * b, 0.05 * b, 0], cr: 0.05 * Math.sin(u * 5) }); };
const mente: Gesto = (u) => seq(u, [[0, [F.prosa, { m0: [-0.28, -0.42, 0.55], h0: "aberta", m1: [0.0, -0.4, 0.6], h1: "punho", np: 0.28, gy: -0.6 }]], [0.9, [{ gx: -0.8, gy: 0 }], 0.1], [1.15, [{ gx: 0, gy: -0.6 }], 0.1]]);
/** puxa a aba até o nariz (a cena passa `bone={0.35}`) */
const vergonha: Gesto = (u) => seq(u, [[0, [F.vergonha, { m1: [0.0, -0.6, 0.5], h1: "punho" }]], [0.1, [{ m0: [-0.24, 0.62, 0.62], h0: "punho", np: 0.3, sh: 0.7, ag: 0.12 }], 0.2]]);
const orgulho: Gesto = (u) => soma(seq(u, [[0, [F.espanto]], [0.12, [F.alegre, { m0: M.aviao, m1: M.aviao, h0: "aberta", h1: "aberta", cp: -0.24, np: -0.2, f0: [0.2, 0, 0], f1: [0.2, 0, 0] }], 0.2]]), { y: 0.1 * Math.abs(Math.sin(u * 8)) * (u < 1.6 ? 1 : 0) });
/** a testa no batente (instante `HIT`): a cabeça para, o corpo continua, e a dignidade chega por último */
export const HIT = 0.3;
const testa: Gesto = (u) => { const h = u - HIT, k = h < 0 ? 0 : Math.exp(-h * 5); return soma(seq(u, [[0, [F.prosa, { m1: FILMA, h1: "punho", ny: 0.35 }]], [HIT, [F.dor, { pit: -0.3, cp: -0.25, np: -0.2, f1: [0.05, 0.5, 0.6], p1: -0.6, ...dois([0.6, 0.1, 0.4], "aberta"), h1: "punho", ny: 0 }], 0.06, "out"], [HIT + 0.42, [F.vesgo, { pit: 0.06, cp: 0.12, np: 0.1, f1: [0.05, 0, 0], p1: 0, m0: [0.1, -0.9, 0.1], m1: [0.1, -0.7, 0.3], h0: "solta" }], 0.3]]), { hs: 0.32 * k * Math.cos(h * 26), nr: h > 0.42 ? 0.16 * Math.sin((h - 0.42) * 8) * Math.exp(-(h - 0.42) * 1.6) : 0 }); };
/** o gesto que custa caro: o celular desce, e ele olha com os próprios olhos */
const abaixa: Gesto = (u) => seq(u, [[0, [F.sagaz, { m1: FILMA, h1: "punho" }]], [0.25, [F.neutro, { m1: [0.05, -0.8, 0.3], np: 0.02, ny: 0, gx: 0, o0: 1.06, o1: 1.06 }], 0.7, "sm"]]);
/** revê o que acabou de filmar, com o nariz na tela */
const reve: Gesto = (u) => seq(u, [[0, [F.vesgo, { m1: [-0.22, -0.12, 0.5], h1: "punho", m0: [-0.3, -0.25, 0.5], h0: "punho", np: 0.26, cp: 0.14, gy: -0.4, cv: 0 }]], [0.35, [F.espanto, { np: 0.2 }], 0.12]]);
export const AMIGO: Jeito = { d: TEO, passo: 5.2, anda: passo, espera, ouve, ri, mente: mentindo(mente), vergonha, orgulho, mania: { testa, abaixa, reve } };
