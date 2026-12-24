// A DUDA · ri do que dá errado, porque o que dá certo não precisa dela. Olha para o lado; olha no olho só na frase que importa.
import { F, M, anda, seq, soma } from "../v4/atuar";
import { V3, PI, sm } from "../v4/num";
import { DUDA } from "./gente";
import { mentindo, Gesto, Jeito, dois, pulso, volta } from "./jeito";
export const SUCO: V3 = [-0.24, 0.02, 0.52];
const JUNTO: V3 = [0.02, -0.88, 0.16];
/** pisa só nas juntas do piso: cada pé pousa em linha, na ponta, e segura um instante. Uma junta = meia volta de fase */
const passo: Jeito["anda"] = (ph, o = {}) => { const n = Math.floor(ph / PI), f = ph / PI - n, q = (n + sm(0.12, 0.8, f)) * PI, b = anda(q, 0.85), solo = pulso(f, 0.95, 0.2); return { ...b, f0: [-0.16, b.f0![1] * 1.25, b.f0![2]], f1: [-0.16, b.f1![1] * 1.25, b.f1![2]], t0: 0, t1: 0, ag: 0.05, sh: 0.45, cp: 0.12, np: 0.2, gy: -0.6, cr: 0.05 * Math.sin(q), nr: 0.07 * Math.sin(q), sq: -0.03 * solo, m0: JUNTO, h0: "solta", ...(o.suco === false ? { m1: JUNTO } : { m1: [-0.2, -0.05, 0.5] as V3, h1: "punho" as const }) }; };
/** de lado, um pé em cima do outro, bebendo um suco que já acabou */
const espera: Gesto = (u) => { const T = volta(u, 3.6), g = pulso(T, 1.2, 0.5); return soma(seq(T, [[0, [F.tedio, { bags: 0, b0: 0.1, b1: 0.25, ny: 0.5, sh: 0.45, cp: 0.1, m1: SUCO, h1: "punho", m0: [-0.52, -0.56, 0.42], h0: "punho", mr: 1, mo: 0.06, mw: 0.22, f1: [-0.3, 0.12, 0.12], p1: 0.55, k1: 0.5, hx: -0.05, pr: -0.08 }]], [2.0, [{ gx: 0.9 }], 0.1], [2.7, [{ gx: 0.1, gy: -0.4 }], 0.14]]), { hs: -0.05 * g, mw: -0.06 * g, sh: 0.2 * g }); };
/** ouve olhando para o lado; no fim da frase, o olho volta, um instante */
const ouve: Gesto = (u) => { const T = volta(u, 3.4); return seq(T, [[0, [F.neutro, { ny: 0.62, gx: 0.6, sh: 0.42, cp: 0.1, m0: [-0.4, -0.5, 0.5], m1: [-0.42, -0.42, 0.52], h0: "punho", h1: "punho" }]], [1.9, [F.esperanca, { gx: -0.95, ny: 0.4, b0: 0.2, b1: 0.2 }], 0.12], [2.6, [F.neutro, { gx: 0.6, ny: 0.66 }], 0.16]]); };
/** pelo nariz: o ombro sobe ANTES do som, a manga tapa, três sopros */
const ri: Gesto = (u) => { let b = 0; for (const c of [0.42, 0.66, 0.88]) b += pulso(u, c, 0.1); return soma(seq(u, [[0, [F.sorriso, { sh: 0.45, mv: 0.7, ny: 0.2 }]], [0.04, [{ sh: 1.15, cp: 0.12 }], 0.12], [0.22, [F.alegre, { mo: 0, mc: 0.9, mw: 0.5, m1: [-0.4, 0.34, 0.56], h1: "punho", np: 0.16, ny: 0.34, blush: 0.8 }], 0.12], [1.5, [F.sorriso, { sh: 0.5, m1: [-0.3, -0.3, 0.5], np: 0.02 }], 0.3]]), { sh: 0.3 * b, np: 0.07 * b, y: 0.018 * b, tu: 0.2 * b }); };
const mente: Gesto = (u) => seq(u, [[0, [F.tedio, { bags: 0, sh: 0.4, ny: 0.3 }]], [0.08, [{ sh: 1.2, ...dois([0.5, -0.5, 0.35], "aberta"), nr: 0.2, gx: 0.8 }], 0.14], [0.7, [{ sh: 0.4, ...dois(JUNTO, "solta"), nr: 0.05 }], 0.2]]);
/** torce a manga */
const vergonha: Gesto = (u) => soma(seq(u, [[0, [F.vergonha, { m0: [-0.5, -0.46, 0.5], m1: [-0.4, -0.36, 0.54], h0: "punho", h1: "punho", sh: 0.7, cp: 0.16, np: 0.12, ny: 0.3 }]]]), { m0: [0.03 * Math.sin(u * 7), 0.05 * Math.cos(u * 7), 0], m1: [-0.03 * Math.sin(u * 7), -0.05 * Math.cos(u * 7), 0], w0: 0.7 * Math.sin(u * 7), w1: -0.7 * Math.sin(u * 7) });
/** sopra a mecha para cima, e ela cai de novo */
const orgulho: Gesto = (u) => { const T = volta(u, 2.2); return soma(seq(T, [[0, [F.sorriso, { sh: 0.35 }]], [0.2, [F.shh, { mo: 0.18, gy: 0.8, np: -0.06, b0: 0.6 }], 0.1], [0.75, [F.sorriso, { gy: 0.1, np: 0 }], 0.2]]), { tu: 1.1 * pulso(T, 0.5, 0.32) }); };
/** mexe a boca sem som quando a Lia canta longe */
const semSom: Gesto = (u) => soma(seq(u, [[0, [F.neutro, { ny: 0.5, gx: 0.3, sh: 0.4, ...dois(JUNTO, "solta") }]]]), { mo: 0.16 * Math.max(0, Math.sin(u * 7.5)), mr: 0.6, mw: -0.1 });
export const FILA: Jeito = { d: DUDA, passo: PI / 0.42, anda: passo, espera, ouve, ri, mente: mentindo(mente), vergonha, orgulho, mania: { semSom } };
void M;
