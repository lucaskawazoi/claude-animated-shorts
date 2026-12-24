// O PROFESSOR GIL · parou de acreditar há vinte anos, mas nunca parou de anotar. Reto como régua: o corpo não conta nada, quem conta é a caneta, o relógio e o olho.
// LEVANTAR OS OLHOS É O ACONTECIMENTO (`mania.levanta`): não gaste à toa. Bigode, tufos, óculos e relógio vêm em `AD_GIL`, lido por `GilE` em objetos-adultos.
import { F, PoseP, anda, seq, soma } from "../v4/atuar";
import { V3, mix, sm } from "../v4/num";
import { mentindo, Gesto, Jeito, pulso, volta } from "./jeito";
import { GIL } from "./adultos";
export { GIL };
/** caderno na mão 0, caneta na mão 1 */
export const CADERNO: V3 = [-0.2, -0.32, 0.6], CANETA: V3 = [-0.3, -0.26, 0.6];
/** o Gil de sempre: tronco de régua, olho no papel, meia pálpebra */
export const LENDO: PoseP = { ...F.tedio, o0: 0.52, o1: 0.52, gy: -0.85, np: 0.3, cp: 0, m0: CADERNO, h0: "punho", m1: CANETA, h1: "pinca" };
/** a mão que escreve: rabisco miúdo, linha a linha */
export const ESCRITA = (u: number): V3 => [0.03 * Math.sin(u * 19) - 0.05 * (volta(u, 1.3) / 1.3 - 0.5), 0.022 * Math.sin(u * 27), 0];
const RETO: PoseP = { bob: 0, hx: 0, cy: 0, py: 0, pr: 0, cr: 0, nr: 0, t0: 0, t1: 0, k0: 0, k1: 0, ag: 0.02 };
/** linha reta, o mesmo passo sempre, perna de compasso; da cintura para cima ele nem sabe que está andando. `le` 0 = mãos livres */
const passo: Jeito["anda"] = (ph, o = {}) => { const b = anda(ph, 1), le = o.le ?? 1, e = ESCRITA(ph / 5.9); return { ...b, ...RETO, f0: [-0.03, b.f0![1] * 0.55, b.f0![2]], f1: [-0.03, b.f1![1] * 0.55, b.f1![2]], ...LENDO, ny: 0.05 * Math.sin(ph * 0.7), ...(le ? { m1: [CANETA[0] + e[0], CANETA[1] + e[1], CANETA[2]] as V3 } : { m0: [0.14, -0.95, -0.2 * Math.cos(ph)] as V3, m1: [0.14, -0.95, 0.2 * Math.cos(ph)] as V3, h0: "solta" as const, h1: "solta" as const }) }; };
/** corrige prova em qualquer lugar: risco, risco, risco, vira a folha */
const VISTO = [0.28, 0.7, 1.12];
const espera: Gesto = (u) => { const T = volta(u, 2.4); let v = 0, l = 0; VISTO.forEach((c, i) => { v += pulso(T, c, 0.12); l += (i + 1) * (sm(c - 0.2, c - 0.05, T) - sm(c + 0.22, c + 0.37, T)); }); const vira = sm(1.5, 1.68, T) - sm(1.92, 2.12, T); return soma(seq(0, [[0, [LENDO, RETO]]]), { m1: [0.1 * v + 0.06 * vira, 0.12 * v - 0.05 * l * 0.5 + 0.34 * vira, 0.04 * vira], ny: 0.09 * v - 0.12 * vira, np: 0.03 * l - 0.06 * vira, b1: 0.5 * pulso(T, 1.12, 0.3), gx: 0.4 * v - 0.3 }); };
/** ouve sem levantar os olhos: a caneta para, uma sobrancelha sobe, um tufo levanta. É tudo o que você ganha */
const ouve: Gesto = (u) => { const T = volta(u, 3.2), on = T < 0.75 || T > 2.35 ? 1 : 0, e = ESCRITA(u); return soma(seq(T, [[0, [LENDO, RETO]], [0.75, [{ b1: 0.95, a1: 0.2, o1: 0.62, m1: [-0.24, -0.16, 0.6] }], 0.12], [1.5, [{ gx: 0.45, ny: 0.1 }], 0.14], [2.3, [LENDO, { b1: 0, a1: 0, gx: 0, ny: 0 }], 0.16]]), { m1: [e[0] * on, e[1] * on, 0], nr: 0.05 * sm(0.8, 0.95, T) * (1 - sm(2.3, 2.45, T)) }); };
/** ri nunca. O bigode sobe um lado, dois quadros (o canto da boca vem em `AD_GIL.ri`), e a caneta nem parou */
export const RISO = 1.0;
const ri: Gesto = (u) => { const e = ESCRITA(u); return soma(seq(0, [[0, [LENDO, RETO]]]), { m1: e, ny: 0.05 * Math.sin(u * 1.9) }); };
/** mente conferindo a hora: a frase sai para o relógio, não para você */
const SACA: PoseP = { m1: [-0.16, -0.72, 0.4], h1: "punho" }, VE: PoseP = { m1: [-0.26, -0.2, 0.62], h1: "punho", m0: [0.02, -0.62, 0.46] };
const mente: Gesto = (u) => { const T = volta(u, 3), f = T > 0.85 && T < 1.35 ? Math.max(0, Math.sin((T - 0.85) * 25)) : 0; return soma(seq(T, [[0, [LENDO, RETO]], [0.15, [SACA, { np: 0.24, gx: 0.3 }], 0.2], [0.42, [VE, { np: 0.08, gy: -0.35, gx: 0.25, ny: 0.1, o0: 0.6, o1: 0.6 }], 0.22], [1.4, [{ b0: 0.4, b1: 0.4, mw: 0.3 }], 0.1], [1.9, [SACA, { b0: -0.1, b1: -0.1, np: 0.26, gy: -0.8 }], 0.2], [2.25, [LENDO, { ny: 0, gx: 0 }], 0.25]]), { mo: 0.24 * f, m1: [0, 0.02 * pulso(T, 1.5, 0.12), 0] }); };
/** limpa os óculos: sem eles, o olho fica pequeno e não tem onde se esconder */
export const TIRA = 0.42, BOTA = 2.55;
const vergonha: Gesto = (u) => { const T = volta(u, 3.2), e = T > 0.8 && T < 2.15 ? 1 : 0, a = T * 13; return soma(seq(T, [[0, [LENDO, RETO, { m0: [0.1, -0.9, 0.2], h0: "solta", m1: [0.1, -0.9, 0.2], h1: "solta", np: 0.1, gy: -0.3 }]], [0.1, [{ m0: [-0.12, 0.42, 0.7], m1: [-0.12, 0.42, 0.7], h0: "pinca", h1: "pinca" }], 0.24], [TIRA, [F.vergonha, { bags: 0.5, blush: 0.55, o0: 0.55, o1: 0.55, mv: 0.35, m0: [-0.26, -0.36, 0.6], m1: [-0.2, -0.3, 0.64], np: 0.28, sh: 0.3, cp: 0.08, gx: -0.2 }], 0.26], [1.5, [{ gx: 0.5, gy: 0.05, np: 0.16 }], 0.12], [1.85, [{ gx: -0.2, gy: -0.5, np: 0.28 }], 0.12], [2.25, [{ m0: [-0.12, 0.42, 0.7], m1: [-0.12, 0.42, 0.7], np: 0.1 }], 0.26], [BOTA + 0.05, [LENDO, { bags: 0.35, blush: 0, sh: 0, cp: 0, m0: [0.1, -0.9, 0.2], h0: "solta", m1: [0.1, -0.9, 0.2], h1: "solta", np: 0.1, gy: -0.3 }], 0.28]]), { m1: [0.05 * e * Math.cos(a), 0.05 * e * Math.sin(a), 0] }); };
/** orgulho: um risco só, sem barulho; a caneta sai do papel como quem não quer acordar ninguém, e o caderno encosta no peito */
const orgulho: Gesto = (u) => { const T = volta(u, 3.2); return seq(T, [[0, [LENDO, RETO, { m1: [-0.24, -0.08, 0.6] }]], [0.3, [{ m1: [-0.3, -0.34, 0.6], b0: 0.4, b1: 0.4, o0: 0.62, o1: 0.62 }], 0.62, "sm"], [1.05, [{ m1: [0.0, 0.0, 0.62], h1: "pinca" }], 0.34, "sm"], [1.5, [F.dormindo, { mo: 0, mc: 0.45, mw: 0.36, bags: 0.35, b0: 0.45, b1: 0.45, m0: [-0.34, -0.46, 0.42], m1: [-0.42, -0.34, 0.5], h1: "punho", np: -0.1, cp: -0.08, br: 0.05 }], 0.26], [2.6, [LENDO, { m1: [-0.24, -0.08, 0.6], cp: 0, br: 0 }], 0.32]]); };
/** confere a hora antes e depois de tudo. No meio, um risco */
const hora: Gesto = (u) => { const T = volta(u, 3.2); return soma(seq(T, [[0, [LENDO, RETO, VE, { np: 0.1, gy: -0.4 }]], [0.6, [SACA], 0.16], [0.86, [LENDO], 0.18], [1.5, [SACA, { np: 0.2 }], 0.18], [1.76, [VE, { np: 0.1, gy: -0.4 }], 0.2], [2.6, [{ b0: 0.3, b1: 0.3 }], 0.12]]), { m1: [0.1 * pulso(T, 1.24, 0.12), 0.1 * pulso(T, 1.24, 0.12), 0], np: 0.1 * pulso(T, 0.36, 0.12) + 0.1 * pulso(T, 2.3, 0.12) }); };
/** alguém entrou na frente: ele não desvia. Fica com o pé no ar, na altura do passo, até a linha voltar a ser dele */
export const PE_NO_AR: PoseP = { f0: [-0.03, 0, -0.06], f1: [-0.03, 0.17, 0.4], p1: -0.28, k1: 0 };
const para: Gesto = (u) => { const T = volta(u, 3.4), e = ESCRITA(u), on = T < 1.1 ? 1 : 0; return soma(seq(T, [[0, [LENDO, RETO, PE_NO_AR]], [1.15, [VE, { np: 0.12, gy: -0.4 }], 0.22], [2.2, [SACA], 0.18], [2.45, [LENDO], 0.2]]), { m1: [e[0] * on, e[1] * on, 0], f1: [0, 0.03 * pulso(volta(u, 0.52), 0.12, 0.12), 0], p1: 0.22 * pulso(volta(u, 0.52), 0.12, 0.12), rol: -0.012 * Math.sin(u * 5) }); };
/** o acontecimento: a caneta para, a cabeça sobe, e atrás da pálpebra tinha um olho inteiro */
const levanta: Gesto = (u) => { const T = volta(u, 4), e = ESCRITA(u), on = T < 0.6 ? 1 : 0; return soma(seq(T, [[0, [LENDO, RETO]], [0.6, [{ b0: 0.25, b1: 0.25, m1: [-0.24, -0.2, 0.6] }], 0.12], [0.95, [F.esperanca, { bags: 0.2, mc: 0.1, mw: 0.3, o0: 1.12, o1: 1.12, gy: 0.15, np: -0.06, a0: 0.45, a1: 0.45, m0: [-0.2, -0.46, 0.58], m1: [-0.05, -0.42, 0.56] }], 0.85, "sm"], [2.35, [{ mo: 0.13, mr: 0.8, nr: 0.08 }], 0.2], [3.3, [LENDO, { mo: 0, nr: 0, a0: 0, a1: 0, bags: 0.35 }], 0.4]]), { m1: [e[0] * on, e[1] * on, 0] }); };
export const PROFESSOR: Jeito = { d: GIL, passo: 7.3, anda: passo, espera, ouve, ri, mente: mentindo(mente), vergonha, orgulho, mania: { hora, para, levanta } };
/** `bigode` = quanto cada ponta sobe [esquerda, direita da tela]; `tufos` = os dois tufos; `caderno` 1 aberto, 0 fechado; `prova` = maço de provas no lugar do caderno, com a folha virando 0..1; `caneta`; `relogio` = tampa aberta 0..1 na mão 1 (sem o campo, fica no bolso, só a corrente aparece); `semOculos` */
export type AdGil = { vida?: number; bigode?: [number, number]; tufos?: [number, number]; caderno?: number; prova?: number; caneta?: boolean; relogio?: number; semOculos?: boolean };
const COM: AdGil = { caderno: 1, caneta: true, vida: 0.35 };
const naHora = (T: number, a: number, b: number): AdGil => (T > a && T < b ? { relogio: sm(a + 0.12, a + 0.24, T) - sm(b - 0.16, b - 0.05, T), caneta: false } : {});
export const AD_GIL: Record<string, (u: number) => AdGil> = {
  anda: () => COM, espera: (u) => ({ ...COM, caderno: undefined, prova: sm(1.62, 2.0, volta(u, 2.4)) }), ouve: (u) => { const T = volta(u, 3.2), k = sm(0.8, 0.92, T) - sm(2.3, 2.5, T); return { ...COM, tufos: [0.1, 0.1 + 0.42 * k] }; },
  ri: (u) => { const T = volta(u, 2), k = T >= RISO && T < RISO + 0.079 ? 1 : 0; return { ...COM, bigode: [0, k] }; }, mente: (u) => { const T = volta(u, 3); return { ...COM, ...naHora(T, 0.36, 2.1), tufos: [0.1, 0.1 + 0.25 * Math.max(0, Math.sin(T * 22)) * (T > 0.8 && T < 1.5 ? 1 : 0)] }; },
  vergonha: (u) => { const T = volta(u, 3.2); return { vida: 0.35, semOculos: T > TIRA && T < BOTA }; }, orgulho: (u) => { const T = volta(u, 3.2), k = sm(1.55, 1.7, T) - sm(2.6, 2.8, T); return { ...COM, caderno: 1 - k, bigode: [0.35 * k, 0.35 * k] }; },
  hora: (u) => { const T = volta(u, 3.2); return { ...COM, ...(T < 0.8 ? { relogio: 1 - sm(0.52, 0.64, T), caneta: false } : naHora(T, 1.62, 9)) }; }, para: (u) => ({ ...COM, ...naHora(volta(u, 3.4), 1.12, 2.42) }), levanta: (u) => { const T = volta(u, 4), k = sm(0.95, 1.8, T) - sm(3.3, 3.6, T); return { ...COM, tufos: [0.1 + 0.12 * k, 0.1 + 0.42 * k], bigode: [0.25 * k, 0.25 * k] }; },
};
void mix;
