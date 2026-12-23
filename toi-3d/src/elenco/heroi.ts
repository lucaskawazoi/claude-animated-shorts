// VOCÊ · perde todo dia no mesmo lugar e volta de cabelo penteado. A ponta do topete (`tu`) conta o que ele sente antes da cara.
import { B, F, M, P, anda, blend, seq, soma } from "../v4/atuar";
import { PI, cl, sm } from "../v4/num";
import { HEROI } from "./gente";
import { Gesto, Jeito, dois, pulso, volta } from "./jeito";
const CAIDO = 1.0;
/** passo curto e depressa, meio passo atrás de quem vai na frente; `so` = ninguém olhando: peito aberto, confere a sombra */
const passo: Jeito["anda"] = (ph, o = {}) => { const s = o.so ?? 0, b = anda(ph, 0.62 + 0.3 * s), v = Math.abs(Math.sin(ph)); return { ...b, pit: 0.07 * (1 - s), ag: 0.07 - 0.05 * s, sh: 0.32 * (1 - s), cp: 0.1 - 0.3 * s, np: -0.02 - 0.12 * s, ny: 0.3 * s * sm(0.3, 0.6, Math.sin(ph * 0.23)), nr: 0.05 * Math.sin(ph), tu: CAIDO - 0.45 * s + 0.16 * v,
  m0: [0.18 + 0.24 * s, -0.86 + 0.1 * s, -0.3 * Math.cos(ph)], m1: [0.18 + 0.24 * s, -0.86 + 0.1 * s, 0.3 * Math.cos(ph)], h0: s > 0.5 ? "punho" : "solta", h1: s > 0.5 ? "punho" : "solta" }; };
/** sobe na ponta do pé para ver se já cresceu, desce, e confere com a mão */
const espera: Gesto = (u) => { const T = volta(u, 3.4), k = sm(0.3, 0.75, T) - sm(1.5, 1.62, T), q = pulso(T, 1.72, 0.16); return soma(seq(T, [[0, [F.neutro, { gy: 0.1, tu: CAIDO, ...dois(M.baixo, "solta") }]], [0.35, [F.prosa, { gy: 0.75, np: -0.12, cp: -0.12 }], 0.3], [1.55, [F.murcha, { gy: -0.4, np: 0.08, cp: 0.06 }], 0.2], [2.5, [F.neutro, { gx: 0.7, ny: 0.35, np: 0 }], 0.25]]), { y: 0.1 * k, p0: 0.62 * k, p1: 0.62 * k, sq: 0.05 * k - 0.07 * q, tu: -0.5 * k }); };
/** olha para a boca de quem fala e mexe a própria, sem som */
const ouve: Gesto = (u) => ({ ...seq(u, [[0, [F.esperanca, { gy: -0.25, np: -0.04, nr: 0.1, cp: 0.08, tu: CAIDO, m0: M.barriga, m1: [-0.36, -0.52, 0.52], h0: "punho", h1: "punho" }]]]), mo: 0.1 + 0.1 * Math.max(0, Math.sin(u * 11)) * (0.6 + 0.4 * Math.sin(u * 2.3)), mw: 0.4 + 0.08 * Math.sin(u * 7) });
/** primeiro um lado só, educado; aí escapa: olhos fechados e o topete treme */
const ri: Gesto = (u) => { const k = sm(0.6, 0.75, u) * (1 - sm(2.1, 2.5, u)), b = Math.abs(Math.sin(u * 13)); return soma(seq(u, [[0, [F.prosa, { ms: 0.9, tu: CAIDO }]], [0.6, [F.gargalha, { np: -0.16, cp: -0.05, m0: M.barriga, m1: M.barriga, h0: "aberta", h1: "aberta" }], 0.14], [2.1, [F.sorriso, { np: 0, cp: 0 }], 0.4]]), { y: 0.035 * k * b, sh: 0.5 * k * b, tu: -0.5 * k + 0.35 * k * Math.sin(u * 31), nr: 0.08 * k * Math.sin(u * 6.5) }); };
/** «Quase.»: as duas mãos abertas mostram o tanto que faltou. É sempre o mesmo tanto */
const mente: Gesto = (u) => seq(u, [[0, [F.vergonha, { tu: CAIDO }]], [0.12, [F.prosa, { m0: [-0.24, -0.2, 0.62], m1: [-0.24, -0.2, 0.62], h0: "aberta", h1: "aberta", np: 0.02, nr: 0.12, sh: 0.4, gx: 0.6 }], 0.18], [1.3, [F.sorriso, { gx: -0.3, ...dois(M.baixo, "solta"), nr: 0 }], 0.3]]);
/** puxa os cordões do capuz e some no ombro */
const vergonha: Gesto = (u) => soma(seq(u, [[0, [F.vergonha, { tu: CAIDO }]], [0.1, [{ m0: [-0.42, -0.5, 0.5], m1: [-0.42, -0.5, 0.5], h0: "punho", h1: "punho", sh: 0.95, np: 0.22, cp: 0.18, ag: 0.16, nk: -0.05 }], 0.2]]), { m0: [0, -0.05 * pulso(volta(u, 1.1), 0.5, 0.3), 0], m1: [0, -0.05 * pulso(volta(u + 0.2, 1.1), 0.5, 0.3), 0], tu: 0.2 });
/** antes de comemorar, conta quem viu: queixo para um, dois, três… e só então os braços sobem */
const orgulho: Gesto = (u) => { const n = u < 1.35 ? pulso(volta(u - 0.2, 0.36), 0.12, 0.12) : 0; return soma(seq(u, [[0, [F.espanto, { tu: 0.1 }]], [0.16, [F.esperanca, { ny: -0.6, gx: -0.7, cp: -0.1 }], 0.14], [0.55, [{ ny: 0, gx: 0 }], 0.16], [0.92, [{ ny: 0.6, gx: 0.7 }], 0.16], [1.35, [F.alegre, B.festa, { ny: 0, gx: 0, np: -0.18, tu: -0.1 }], 0.16]]), { np: 0.13 * n, y: 0.12 * Math.abs(Math.sin(Math.max(0, u - 1.4) * 9)) * cl(3 - u) }); };
/** encostado na parede ao lado da porta, ali à toa: pé na parede, braço cruzado, assobio para o céu. O olho entrega */
const atoa: Gesto = (u) => soma(seq(volta(u, 4), [[0, [F.shh, { ...P(B.cruz), pit: -0.14, cp: 0.02, f1: [0.05, 0.3, -0.3], p1: 0.1, k1: 0.5, gy: 0.75, gx: 0.25, np: -0.2, nr: 0.08, tu: CAIDO }]], [1.7, [{ gx: 1, gy: -0.1, mo: 0.1 }], 0.1], [2.15, [{ gx: 0.25, gy: 0.8 }], 0.1]]), { mo: 0.05 * Math.sin(u * 9), nr: 0.03 * Math.sin(u * 4.5) });
/** empurra a porta com tudo; `p.z` fica por conta da cena */
const empurra: Gesto = (u) => { const f = sm(0.15, 0.4, u), tr = 0.02 * f * Math.sin(u * 47); return soma(blend(seq(u, [[0, [F.determinado, { tu: CAIDO, m0: [-0.1, 0.05, 0.75], m1: [-0.1, 0.05, 0.75], h0: "aberta", h1: "aberta" }]], [0.16, [F.forca, { sweat: 1 }], 0.12], [1.1, [F.forcaUm, { blush: 1 }], 0.12], [1.7, [F.dor, { blush: 1 }], 0.12]]), { pit: 0.5, ag: 0.2, f0: [0.05, 0, -0.35], f1: [0.05, 0, -0.75], p1: 0.35 }, f), { x: tr, cr: tr, tu: 0.3 * Math.sin(u * 25) * f }); };
export const VOCE: Jeito = { d: HEROI, passo: 9.5, anda: passo, espera, ouve, ri, mente, vergonha, orgulho, mania: { atoa, empurra } };
void PI;
