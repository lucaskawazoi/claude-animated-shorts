// A MÃE · segura a cidade de noite e o sono de dia. Peso baixo, mão sempre ocupada, e dorme em pé de olho aberto.
// O gesto é só a pose; o que ela segura, a bolha do sono e o cabelo soltando vêm em `AD_MAE` (mesmo nome do gesto), lido por `Mae` em objetos-adultos.
import { F, M, Def, PoseP, anda, seq, soma } from "../v4/atuar";
import { INK, desenho } from "../v4/malha";
import { G, ell, rrect } from "../paint";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { MAE as MAE2B } from "../tp2b/gente";
import { Gesto, Jeito, dois, pulso, volta } from "./jeito";
export const GRAFITE = "#3b3560", AZUL = "#2b2764", AZUL_C = "#5d55c0";
/** a mãe do episódio, com macacão de turno (faixa clara, zíper e cinto grafite) e cabelo próprio (`CabecaMae`) */
export const MAE: Def = { ...MAE2B, id: "mae-turno", hair: "nenhum" as any, legs: "#f08219", face: { ...MAE2B.face, bags: 0.45, plaster: false } };
for (const q of [640, 256]) desenho(`roupa-${MAE.id}-${MAE.top}`, 2, 1, q, (g: G) => {
  const L = (w: number) => { g.lineWidth = w; g.strokeStyle = INK; }; g.lineJoin = "round"; g.fillStyle = MAE.top; g.fillRect(-1, -0.5, 2, 1);
  g.strokeStyle = MAE.topD; g.lineWidth = 0.013; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.44, -0.3); g.quadraticCurveTo(s * 0.36, -0.24, s * 0.38, -0.16); g.moveTo(s * 0.46, 0.08); g.quadraticCurveTo(s * 0.36, 0.12, s * 0.37, 0.2); g.stroke(); }
  g.fillStyle = "#fff0c4"; g.fillRect(-1, -0.075, 2, 0.085); g.fillStyle = GRAFITE; g.fillRect(-1, -0.1, 2, 0.027); g.fillRect(-1, 0.01, 2, 0.027);
  g.strokeStyle = GRAFITE; g.lineWidth = 0.034; g.beginPath(); g.moveTo(0, -0.5); g.lineTo(0, 0.5); g.stroke(); g.strokeStyle = "#fff0c4"; g.lineWidth = 0.011; g.setLineDash([0.012, 0.014]); g.beginPath(); g.moveTo(0, -0.42); g.lineTo(0, 0.24); g.stroke(); g.setLineDash([]);
  g.fillStyle = MAE.topD; L(0.012); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.015, -0.5); g.lineTo(s * 0.17, -0.5); g.lineTo(s * 0.13, -0.3); g.lineTo(s * 0.02, -0.4); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = GRAFITE; g.fillRect(-1, 0.25, 2, 0.085); g.fillStyle = "#ffd23f"; g.beginPath(); rrect(g, -0.055, 0.235, 0.11, 0.115, 0.02); g.fill(); g.stroke();
  g.fillStyle = "rgba(43,36,70,0.5)"; for (const [x, y, a, b] of [[0.2, 0.14, 0.05, 0.028], [0.25, 0.18, 0.028, 0.02], [-0.24, 0.42, 0.04, 0.024]]) { g.beginPath(); ell(g, x, y, a, b, 0.5); g.fill(); } // graxa que não sai
});
/** onde fica o parafuso do poste nas manias `aperta` e `escuta` (unidades do boneco, a partir do pé dela) */
export const PIVO: V3 = [0.78, 1.3, 0.42];
const SONO: PoseP = { ...F.neutro, o0: 0.86, o1: 0.86, cv: -0.4, mo: 0.13, mr: 0.9, mw: 0.34, b0: 0.42, b1: 0.42, a0: 0.6, a1: 0.6, la: -0.45, bags: 0.65 };
const CAI: PoseP = { m0: [0.1, -0.97, 0.1], m1: [0.1, -0.97, 0.1], h0: "solta", h1: "solta" };
/** peso baixo, sem pressa, a mão na chave como quem segura a bolsa. `turno` 0..1 = fim do turno: um pé arrasta */
const passo: Jeito["anda"] = (ph, o = {}) => { const t = o.turno ?? 0, b = anda(ph, 0.78), c = Math.cos(ph), pisa = Math.pow(Math.abs(c), 5); return { ...b, ...F.tedio, bags: 0.55, o0: mix(0.6, 0.45, t), o1: mix(0.6, 0.45, t), ag: 0.15 + 0.04 * t, hx: 0.05 * Math.sin(ph), pr: 0.12 * Math.sin(ph), cr: -0.06 * Math.sin(ph) + 0.05 * t, pit: 0.05, cp: 0.15 + 0.08 * t, np: 0.04 + 0.1 * t + 0.05 * Math.sin(2 * ph - 0.8), nr: 0.07 * Math.sin(ph - 0.6), sq: -0.03 * pisa, sh: -0.2,
  f1: [0.04, b.f1![1] * (1 - t), b.f1![2]], p1: b.p1! * (1 - t), t1: 0.08 + 0.6 * t, m0: [0.02, -0.86, 0.3], h0: "punho", m1: [0.24, -0.92, 0.26 * c], h1: "solta" }; };
/** dorme em pé, de olho aberto: a cabeça afunda devagar e volta de um tranco, sem ela saber */
const espera: Gesto = (u) => { const T = volta(u, 4), k = sm(0.1, 2.9, T) * (1 - sm(3.0, 3.12, T)); return soma(seq(T, [[0, [SONO, CAI, { ag: 0.08, sh: -0.3, cp: 0.08 }]], [3.0, [F.espanto, { mo: 0.1, bags: 0.6, np: -0.12, sh: 0.35, cp: -0.05 }], 0.1], [3.42, [SONO, { np: 0, sh: -0.3, cp: 0.08 }], 0.42, "sm"]]), { np: 0.36 * k, cp: 0.16 * k, nr: 0.24 * k, ag: 0.1 * k, rol: 0.08 * Math.sin(u * 1.57), pit: 0.05 * Math.sin(u * 1.57 + 1.2), br: 0.05 * Math.sin(u * 3.9), m0: [0, 0, 0.1 * Math.sin(u * 1.57)], m1: [0, 0, 0.1 * Math.sin(u * 1.57)] }); };
/** ouve com a mão ocupada: rosqueia sem olhar, olha para você um instante, e a mão não para */
const ROSCA = (u: number) => { const T = volta(u, 0.62); return sm(0, 0.3, T) - sm(0.38, 0.6, T); };
const ouve: Gesto = (u) => { const T = volta(u, 3.1), g = ROSCA(u); return soma(seq(T, [[0, [F.neutro, { bags: 0.5, o0: 0.62, o1: 0.62, gy: -0.75, np: 0.2, nr: 0.18, cp: 0.1, m0: [-0.26, -0.5, 0.55], h0: "punho", m1: [-0.26, -0.22, 0.58], h1: "punho" }]], [1.1, [{ o0: 0.95, o1: 0.95, gy: 0.2, gx: 0.45, np: -0.02, ny: 0.22, b0: 0.35, b1: 0.35, mc: 0.35 }], 0.16], [2.1, [{ o0: 0.62, o1: 0.62, gy: -0.75, gx: 0, np: 0.2, ny: 0, b0: 0, b1: 0, mc: 0 }], 0.22]]), { w1: -1.2 * g, m1: [0.1 * g, 0, 0.02 * g], cy: 0.08 * g }); };
/** só sopra pelo nariz: puxa o ar, solta, solta. A boca nem abre */
const SOPRO = [0.62, 1.02];
const ri: Gesto = (u) => { const T = volta(u, 2.2); let b = 0; for (const c of SOPRO) b += pulso(T, c, 0.17); return soma(seq(T, [[0, [F.sorriso, CAI, { o0: 0.6, o1: 0.6, bags: 0.45, m0: M.quadril, h0: "punho" }]], [0.22, [{ sh: 0.55, np: -0.1, cp: -0.08, o0: 0.4, o1: 0.4, mw: 0.5 }], 0.22], [0.52, [F.sorriso, { o0: 0, o1: 0, fe: 1, mw: 0.66, ms: 0.5, b0: 0.35, b1: 0.35, sh: 0.05, np: 0.08, cp: 0.08, ny: 0.16 }], 0.1], [1.5, [F.sorriso, { o0: 0.6, o1: 0.6, sh: 0, np: 0, cp: 0, ny: 0, bags: 0.45 }], 0.35]]), { sh: -0.35 * b, np: 0.13 * b, cp: 0.09 * b, y: -0.02 * b, puff: 0.9 * b }); };
/** «Folga.» O olho corre para a avó antes de a boca abrir, e fica lá */
const mente: Gesto = (u) => { const T = volta(u, 2.8); return seq(T, [[0, [F.neutro, CAI, { bags: 0.5 }]], [0.15, [{ gx: 1, ny: 0.3, b0: 0.2, b1: 0.3 }], 0.1], [0.55, [{ mo: 0.34, mr: 0.6, mw: 0.5, ny: -0.05, gx: 1, m1: M.nuca, h1: "solta", sh: 0.55, nr: -0.14, a0: 0.4, a1: 0.4 }], 0.14], [0.85, [{ mo: 0, mc: 0.7, mw: 0.58, ms: 0.8, mr: 0 }], 0.1], [1.35, [{ gx: 0.85, gy: -0.3, sh: 0.75 }], 0.12], [1.85, [{ gx: 1, gy: 0 }], 0.1], [2.45, [F.neutro, CAI, { bags: 0.5, sh: 0, nr: 0, ny: 0 }], 0.3]]); };
/** esconde as mãos no bolso, e o pé procura onde se esconder também */
const vergonha: Gesto = (u) => soma(seq(u, [[0, [F.neutro, CAI]], [0.1, [F.vergonha, { bags: 0.45, m0: [0.0, -0.76, 0.28], m1: [0.0, -0.76, 0.28], h0: "punho", h1: "punho", e0: 0.7, e1: 0.7, sh: 0.9, np: 0.2, nr: 0.12, cp: 0.1, f1: [0.12, 0.05, 0.24], p1: 0.42 }], 0.2]]), { f1: [0.07 * Math.sin(u * 5), 0, 0.05 * Math.cos(u * 5)], hx: 0.04 * Math.sin(u * 2.5), pr: 0.06 * Math.sin(u * 2.5), gx: 0.5 * Math.sign(Math.sin(u * 2.5)) * sm(0.3, 0.5, u) });
/** toc, toc no que acabou de apertar, e o queixo confirma */
const TOC = [0.95, 1.2];
const orgulho: Gesto = (u) => { const T = volta(u, 2.8); let b = 0; for (const c of TOC) b += pulso(T, c, 0.1); return soma(seq(T, [[0, [F.neutro, { bags: 0.45, m0: [-0.26, -0.5, 0.55], h0: "punho", m1: [-0.26, -0.22, 0.58], h1: "punho", gy: -0.7, np: 0.18, cp: 0.06, w1: 0.9 }]], [0.14, [{ w1: -0.9, cy: 0.1 }], 0.22], [0.62, [{ m1: [0.12, 0.0, 0.62], w1: 0, cy: 0 }], 0.16], [1.42, [F.prosa, { bags: 0.45, gx: 0, o0: 0.55, o1: 0.55, np: -0.14, cp: -0.12, sh: 0.15, m1: M.quadril, h1: "punho" }], 0.18], [2.4, [F.neutro, { bags: 0.45, m1: [-0.26, -0.22, 0.58], gy: -0.7, np: 0.18, cp: 0.06, w1: 0.9, sh: 0 }], 0.3]]), { m1: [-0.36 * b, -0.17 * b, -0.02 * b], np: 0.05 * b, y: 0.012 * b }); };
/** ângulo da chave em volta do parafuso (rad): desce com o corpo, volta leve. Duas puxadas e um apertinho */
export const CHAVE = (u: number) => { const T = volta(u, 2.6), p = sm(0.2, 0.55, T) - sm(0.65, 0.95, T) + sm(1.05, 1.4, T) - 0.22 * sm(1.5, 1.6, T) + 0.3 * sm(1.7, 1.86, T) - 1.08 * sm(2.2, 2.5, T); return mix(2.25, 3.95, p); };
/** aperta com a chave inglesa, com o peso inteiro */
const aperta: Gesto = (u) => { const a = CHAVE(u), f = cl((a - 2.25) / 1.7), pux = cl(6 * (CHAVE(u + 0.03) - a)); return { ...seq(0, [[0, [F.neutro, { bags: 0.45 }]]]), o0: 0.72 - 0.35 * pux, o1: 0.72 - 0.35 * pux, la: 0.45 * pux, te: pux > 0.3 ? 1 : 0, mo: 0.34 * pux, mw: 0.6, mc: 0.1, gx: 0.65, gy: -0.1, ny: 0.32, np: 0.06 + 0.1 * f, a0: -0.4 * pux, a1: -0.4 * pux, ag: 0.08 + 0.22 * f, cp: 0.06 + 0.16 * f, cr: 0.05 + 0.06 * f, cy: 0.2, f0: [0.14, 0, -0.1], f1: [0.06, 0, 0.1], h0: "punho", m0: M.quadril, h1: "punho", m1: [(PIVO[0] + 0.46 * Math.cos(a) - 0.32) / 0.98, (PIVO[1] + 0.46 * Math.sin(a) - 1.7) / 0.98 + 0.62 * 0.92 * 0.22 * f, 0.34] }; };
/** dois nós em tudo: puxa, puxa de novo, e confere */
const doisNos: Gesto = (u) => { const T = volta(u, 2.6), k = pulso(T, 0.62, 0.24) + pulso(T, 1.36, 0.24), e = pulso(T, 0.6, 0.1) + pulso(T, 1.34, 0.1), vai = sm(0.0, 0.3, T) - sm(0.4, 0.55, T) + sm(0.75, 1.05, T) - sm(1.14, 1.28, T); return { ...seq(T, [[0, [F.neutro, { bags: 0.45, gy: -0.75, np: 0.22, cp: 0.08, o0: 0.7, o1: 0.7, h0: "punho", h1: "punho" }]], [0.5, [F.determinado, { gy: -0.5, bags: 0.45 }], 0.1], [0.85, [F.neutro, { gy: -0.75, bags: 0.45, o0: 0.7, o1: 0.7 }], 0.12], [1.24, [F.determinado, { gy: -0.5, bags: 0.45 }], 0.1], [1.75, [F.sorriso, { bags: 0.45, gy: 0.1, np: -0.04, cp: 0 }], 0.2], [2.35, [F.neutro, { bags: 0.45, gy: -0.75, np: 0.22, cp: 0.08, o0: 0.7, o1: 0.7 }], 0.2]]), sh: 0.4 * e, m0: [-0.3 + 0.5 * k, -0.32 + 0.12 * vai, 0.6 - 0.08 * k], m1: [-0.3 + 0.5 * k, -0.32 - 0.12 * vai, 0.6 - 0.08 * k] }; };
/** escuta o parafuso com a orelha encostada. De olho fechado, porque é assim que ele fala */
const escuta: Gesto = (u) => { const T = volta(u, 3.4), k = sm(0.1, 0.42, T) - sm(2.9, 3.25, T), t1 = pulso(T, 1.0, 0.09) + pulso(T, 1.24, 0.09); return soma(seq(T, [[0, [F.neutro, { bags: 0.45, h1: "aberta", m1: [0.36, -0.3, 0.42], m0: [0.0, -0.45, 0.5], h0: "punho" }]], [0.12, [{ o0: 0, o1: 0, fe: -1, mw: 0.36, b0: 0.4, b1: 0.4 }], 0.14], [1.5, [{ o0: 0.9, fe: -1, gx: 0.2, b0: 0.7 }], 0.12], [2.0, [{ o0: 0, mc: 0.8, mw: 0.5 }], 0.12], [2.85, [F.neutro, { bags: 0.45 }], 0.2]]), { rol: 0.05 * k, cr: 0.16 * k, nr: 0.3 * k, hx: 0.06 * k, m1: [0, -0.02 * t1, -0.08 * t1], np: 0.03 * Math.sin(u * 3) }); };
export const TURNO: Jeito = { d: MAE, passo: 10.6, anda: passo, espera, ouve, ri, mente, vergonha, orgulho, mania: { aperta, doisNos, escuta } };
/** o que acompanha o gesto: `bolha` do sono, `solta` = o quanto o coque desmanchou, `chave` na mão, `porca` = giro da porca entre as mãos, `nos` = corda com nós, `sopro` pelo nariz, `bolso` = mãos dentro */
export type AdMae = { vida?: number; bolha?: number; solta?: number; bal?: number; chave?: boolean; poste?: boolean; porca?: number; nos?: number; sopro?: number; bolso?: number };
export const AD_MAE: Record<string, (u: number) => AdMae> = {
  anda: (u) => ({ bal: 0.16 * Math.sin(u * 9.5) }),
  espera: (u) => { const T = volta(u, 4), k = sm(0.1, 2.9, T); return { vida: 0, solta: T < 3 ? 0.3 + 0.7 * k : 0.3, bolha: T < 3 ? 0.62 + 0.38 * Math.sin(u * 3.9) : 0 }; },
  ouve: (u) => ({ porca: Math.floor(u / 0.62) * 1.2 + 1.2 * sm(0, 0.3, volta(u, 0.62)) }), orgulho: (u) => ({ porca: 1.8 * sm(0.14, 0.36, volta(u, 2.8)) }),
  ri: (u) => { const T = volta(u, 2.2), i = T < SOPRO[1] ? 0 : 1; return { sopro: cl((T - SOPRO[i] + 0.06) / 0.42) }; }, vergonha: (u) => ({ bolso: sm(0.2, 0.32, u) }),
  aperta: () => ({ chave: true, poste: true }), doisNos: (u) => { const T = volta(u, 2.6); return { nos: sm(0.42, 0.6, T) + sm(1.16, 1.34, T) - 2 * sm(2.4, 2.55, T) }; }, escuta: () => ({ poste: true }),
};
void PI; void dois;
