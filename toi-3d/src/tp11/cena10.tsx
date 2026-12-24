// 10 · Degrau, sexta, seis da manhã, frio, o poste ainda aceso: «a senhora lembra?». Ela viveu cada minuto que ele desfez, e ouviu a frase que ele achou que tinha apagado.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { MAO, qMao } from "../v4/mao-gigante";
import { PI, V3, cl, ease, kick, mix, rnd, sm } from "../v4/num";
import { Passarinho } from "../v4/coisas";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { MAE } from "../elenco/adultos";
import { Mae } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA } from "../pecas/roupa/pijama";
import { PosteLago } from "../pecas/lojas/poste";
import { RelogioPulso } from "../pecas/avos/pulso";
import { VaralFora } from "../pecas/fora/varal";
import { Torno } from "../pecas/formas";
import { RelogioGrande } from "../pecas/torre/relogio";
import { via } from "./cena01";
import { EleSenta, MANHA, NOITE, Puxa, SM, degrau, mundoM } from "./cena03";
import { DOIS, Dele, Ela, FE, FN, NELA, NELE, PARA_ELA, PARA_ELE, SE } from "./cena18";
import { MaoFecha, fecha } from "./coisas-02";
import { NA_PADARIA } from "./cena04";
import { NA_SUBIDA } from "./cena05";
import { dentista10, festa10, ladeira10, pao10 } from "./coisas-10";
import { A, NA_TORRE, REL, RR, W, Z, cena } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 }, KM = MAE.k ?? 0.58, FRIO: [number, number] = [38, 4];
void HEROI_PIJAMA; void SE; void PI;
const deg = (c: Ctx, cam: Cam, nos: React.ReactNode, o: any = {}): SaidaC => degrau(c, cam, nos, { sol: FRIO, acesa: 0.6, exp: 1.05, ...o });
/** ela na bota, sem olhar para ele */
const NA_BOTA: PoseP = { bags: 0.6, ny: 0.05, gx: -0.1, gy: -0.7, np: 0.2, m0: [0.02, -0.35, 0.78], m1: [0.02, -0.35, 0.78], h0: "punho", h1: "punho", cp: 0.28 };
const PES: PoseP = { ...SM, f0: [0.02, 0.98, 0.72] };

// ---------------- o relógio novo, tapado
/** o lençol preso no aro; o vento entra por baixo e mostra um palmo do amarelo */
const a = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [2.6, 10.6, 9.6], [0.1, 9.2, 0], 34], [3.5, [1.3, 9.2, 7.2], [0.0, 9.15, 0], 34, "io"]]), v = 0.35 + 0.65 * sm(0.9, 1.5, c.tt) * (1 - 0.6 * sm(2.2, 3.0, c.tt)); return { arte: 2, cam, ao: 0.2, vin: 0.15, acesa: 0.5, foco: [0, 9.2, 0.4], faixa: 6, boke: 0.8, exp: 1.1, sombra: { p: [0, 9, 0.4], r: 4 }, nos: <><RelogioGrande p={REL} r={RR} h={6} m={0} seg={0} /><group position={[REL[0], REL[1] + RR + 0.12, REL[2] + 0.34]} scale={2.3}><VaralFora a={[-0.82, 0, 0]} b={[0.82, 0, 0]} corda t={c.t * 1.3} sopro={v} pecas={[{ z: 0.82, k: "lencol", c: "#fdfbff" } as any]} /></group></> }; };
/** a rua, o degrau pequeno lá embaixo; a câmera desce até eles */
const a2 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [2.6, 4.2, 9.4], [0.0, 1.1, 0.4], 40], [2.9, [0.7, 1.35, 5.0], [0.0, 0.8, 0.4], 36, "io"]]); return deg(c, cam, <><Ela c={c} cam={cam.p} q={1200} k={[[-8, [F.tedio, seco, PES, NA_BOTA], 0.1]]} /><EleSenta t={c.t} cam={cam.p} q={1200} livre={{ ny: -0.1, gy: 0.2 }} /></>, { faixa: 6, sombra: { p: [0, 0.6, 1], r: 5 } }); };
/** «a senhora vai, né?»: casual demais */
const b = (c: Ctx): SaidaC => { const cam = DOIS(c), t1 = A("10.2"); return deg(c, cam, <><Ela c={c} cam={cam.p} k={[[-8, [F.tedio, seco, PES, NA_BOTA], 0.1]]} /><Dele c={c} cam={cam.p} diz={[t1, W("10.2", "você") - 0.06]} k={[[-8, [F.neutro, seco, { ny: 0.35, gx: 0.6, gy: 0.3, mc: 0.2, np: -0.05 }], 0.1], [t1 + 0.55, [F.sorriso, seco, { ...PARA_ELA, gx: -0.6 }], 0.2], [t1 + 1.5, { ny: 0.1, gx: 0.3, gy: 0.35, mc: 0.35 }, 0.25]]} /></>); };
/** a bota não sai */
const cc = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.72, 0.62, 2.0], [-0.33, 0.42, 0.72], 27], [2.8, [0.6, 0.56, 1.78], [-0.33, 0.43, 0.74], 26, "io"]]); return deg(c, cam, <><Puxa t={c.t} s={c.tt * 1.15 + 0.1} cam={cam.p} /><EleSenta t={c.t} cam={cam.p} q={900} livre={PARA_ELA} /></>, { foco: [-0.33, 0.42, 0.78], faixa: 0.7, boke: 1.5, sombra: { p: [-0.2, 0.4, 0.6], r: 1.8 } }); };
/** «é melhor eu não ir»: para a bota, sem raiva */
const d = (c: Ctx): SaidaC => { const cam = NELA(c), t1 = A("10.4"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={2048} diz={[t1, W("10.4", "ela") - 0.06]} k={[[-8, [F.neutro, seco, PES, NA_BOTA, { o0: 0.7, o1: 0.7, np: 0.12, gy: -0.45 }], 0.1], [t1 + 1.35, { mc: 0.35, la: 0.3 }, 0.4], [t1 + 2.4, { gy: -0.7, np: 0.2 }, 0.35]]} /><EleSenta t={c.t} cam={cam.p} q={900} livre={{ ...PARA_ELA, mc: 0.4 }} /></>, FN); };
/** o meio sorriso dele começa a descer */
const e = (c: Ctx): SaidaC => { const cam = NELE(c), t1 = A("10.5"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={900} k={[[-8, [F.neutro, seco, PES, NA_BOTA], 0.1]]} /><Dele c={c} cam={cam.p} k={[[-8, [F.sorriso, seco, PARA_ELA, { mc: 0.5 }], 0.1], [t1 + 0.9, { mc: 0.1, b0: 0.35, b1: 0.35 }, 0.5], [t1 + 1.9, [F.neutro, seco, { ...PARA_ELA, ny: -0.35, mc: -0.2, a0: 0.3, a1: 0.3, b0: 0.3, b1: 0.3 }], 0.4]]} /></>, FE); };
/** ele reconhece a frase: a câmera entra no olho */
const f = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-0.05, 0.92, 1.95], [0.25, 0.9, 0.42], 27], [5.7, [0.16, 0.93, 1.42], [0.3, 0.93, 0.5], 22, "io"]]), t1 = A("10.6"); return deg(c, cam, <Dele c={c} cam={cam.p} k={[[-8, [F.neutro, seco, { ...PARA_ELA, ny: -0.3, b0: 0.3, b1: 0.3, a0: 0.3, a1: 0.3, mc: -0.2 }], 0.1], [W("10.6", "Quem"), [F.espanto, seco, { ny: 0, np: 0.02, gx: 0.05, gy: 0.05, mo: 0.06, o0: 1.05, o1: 1.05 }], 0.18], [A("10.7") + 1.4, [F.triste, seco, { ny: 0, np: 0.08, gx: 0, gy: -0.25, tears: 0.15 }], 0.6]]} />, { ...FE, foco: [0.27, 0.92, 0.62], faixa: 0.5 }); void t1; };
/** a mão que apagou */
const PALMA: V3 = [0.16, 0.56, 0.84];
const g = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.42, 1.08, 1.6], PALMA, 27], [2.7, [0.36, 1.02, 1.42], PALMA, 25, "io"]]), u = 0.95 * sm(W("10.8", "desfez") - 0.25, W("10.8", "desfez") + 0.05, c.t) * (1 - sm(W("10.8", "Ninguém") - 0.1, W("10.8", "Ninguém") + 0.6, c.t)); return deg(c, cam, <><EleSenta t={c.t} cam={cam.p} q={900} livre={{ m0: [0.02, -0.7, -0.6], np: 0.3, gy: -0.8 }} /><MaoFecha u={u} abre={MAO.solta} semRisco p={PALMA} q={qMao([0.12, 0.9, 0.35], [0, 0.35, -1])} s={0.1} /></>, { sol: [62, 34], foco: PALMA, faixa: 0.35, boke: 1.7, sombra: { p: PALMA, r: 1.2 } }); };
/** «a senhora lembra?»: por cima do ombro dela, quase sem mexer a boca */
const h = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-0.72, 1.2, 1.55], [0.22, 0.92, 0.42], 30], [4.1, [-0.6, 1.14, 1.4], [0.24, 0.93, 0.44], 26, "io"]]), t1 = A("10.9"), t2 = W("10.9", "A"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={1400} k={[[-8, [F.neutro, seco, PES, NA_BOTA], 0.1]]} /><Dele c={c} cam={cam.p} diz={c.t < t1 + 1.2 ? [t1, t1 + 0.6] : [t2, Z("10.9")]} k={[[-8, [F.neutro, seco, { gx: -0.1, gy: -0.6, np: 0.18, a0: 0.4, a1: 0.4, b0: 0.2, b1: 0.2 }], 0.1], [t1 - 0.05, { ...PARA_ELA, gx: -0.55 }, 0.3], [t2 - 0.1, [F.nervoso, seco, { ...PARA_ELA, mv: 0.3, gx: -0.6, gy: 0.4 }], 0.25]]} /></>, FE); };
/** «de qual?»: ela responde sem pensar; meio segundo depois, a mão para */
const PARA_MAO = A("10.10") + 1.15;
const i1 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.32, 1.02, 3.1], [0.0, 0.86, 0.4], 34], [1.4, [0.26, 1.0, 2.8], [0.0, 0.88, 0.4], 33, "io"], [3.0, [0.1, 1.0, 2.3], [0.02, 0.96, 0.4], 32, "io"]]), t1 = A("10.10"), m = 0.05 * Math.sin(c.t * 9) * (1 - sm(PARA_MAO - 0.06, PARA_MAO, c.t)); return deg(c, cam, <><Ela c={c} cam={cam.p} q={2048} diz={[t1, W("10.10", "ela") - 0.05]} k={[[-8, [F.tedio, seco, PES, NA_BOTA], 0.1], [c.t, { m0: [0.02, -0.35 + m, 0.78], m1: [0.02, -0.35 + m, 0.78] }, 0.001], [PARA_MAO, [F.espanto, seco, { ...NA_BOTA, o0: 1, o1: 1, gy: -0.2, np: 0.1, mo: 0.05 }], 0.14], [PARA_MAO + 0.75, { ny: 0.35, gx: 0.8, gy: -0.1 }, 0.2]]} /><Dele c={c} cam={cam.p} k={[[-8, [F.nervoso, seco, PARA_ELA, { mv: 0.3 }], 0.1], [PARA_MAO + 0.15, [F.espanto, seco, { ...PARA_ELA, np: -0.12, hs: 0.04 }], 0.13]]} /></>, { foco: [0, 0.95, 0.5], faixa: 1.2 }); };

// ---------------- a conta
/** «Ela põe a mão na bochecha» */
const l2 = (c: Ctx): SaidaC => { const cam = NELA(c, 0.1), T = W("10.14", "põe") - 0.05; return deg(c, cam, <><Ela c={c} cam={cam.p} q={2048} k={[[-8, [F.neutro, seco, PES, { bags: 0.6, gy: -0.3, np: 0.08, m0: [0, -0.45, 0.6] }], 0.1], [T, [F.dor, seco, { mo: 0, te: 0, o0: 0.55, o1: 0.1, la: 0.3, mc: -0.35, mw: 0.4, puff: 0.25, bags: 0.6, nr: 0.2, np: 0.05, h1: "aberta" }], 0.25]]} w={{ w1: [[-0.03, 1.02, 0.66], sm(T, T + 0.3, c.t)] as [V3, number] }} /><EleSenta t={c.t} cam={cam.p} q={900} livre={{ ...PARA_ELA, b0: 0.4, b1: 0.4, mc: -0.2 }} /></>, FN); };
/** o pulso dela: o mesmo minuto vai e volta, e o punho da manga vai se gastando */
const PU: V3 = [-0.2, 0.62, 0.86];
const m = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [PU[0] + 0.12, PU[1] + 0.16, PU[2] + 0.62], PU, 24], [2.7, [PU[0] + 0.08, PU[1] + 0.12, PU[2] + 0.5], PU, 22, "io"]]), fz = c.tt / 0.86, n = Math.floor(fz), u = fz - n, min = n > 2 ? 0 : u < 0.62 ? 12 * (u / 0.62) : 12 * (1 - ease("io", (u - 0.62) / 0.38));
  return deg(c, cam, <group position={PU} rotation={[-0.35, 0.1, 0.32]} scale={1.5}><RelogioPulso h={6} m={min} /><Torno pts={[[0.036, -0.4], [0.036, 0.09], [0.0, 0.1]]} m="pele" c="#ffffff" rd={0.01} /><Torno pts={[[0.058, -0.5], [0.056, -0.075], [0.05, -0.066], [0.042, -0.066]]} m="algodao" c="#f08a1e" rd={0.01} /></group>, { foco: PU, faixa: 0.25, boke: 1.6, sol: [30, 28], sombra: { p: PU, r: 0.8 } }); };
/** o mesmo degrau, três manhãs: a olheira soma */
const n = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.0, 1.05, 3.6], [0.0, 0.92, 0.4], 33], [2.3, [0.0, 1.03, 3.2], [0.0, 0.94, 0.4], 33, "io"]]); return deg(c, cam, <>{[0, 1, 2].map((i) => { const T = c.t - c.tt + 0.1 + 0.55 * i; if (c.t < T) return null; const k = ease("back", cl((c.t - T) / 0.2)); return <Mae key={i} at={() => ({ p: seq(0, [[0, [i === 0 ? F.sorriso : F.tedio, seco, SM, { bags: 0.25 + 0.38 * i, o0: 0.95 - 0.3 * i, o1: 0.95 - 0.28 * i, mc: 0.4 - 0.4 * i, np: 0.02 + 0.1 * i, nr: 0.12 * i * (i === 2 ? -1 : 1), cp: 0.1 * i, sh: -0.2 * i, m0: [0, -0.45, 0.6], m1: [0, -0.45, 0.6], h0: "solta", h1: "solta" }]]]), w: { pos: [-0.78 + 0.78 * i, mundoM().pos[1] - 0.04 * (1 - k), 0.36], ry: 0.12 - 0.12 * i, k: KM } })} t={c.t} t0={c.t} cam={cam.p} q={1400} seed={2 + i} vida={0.5} a={() => ({ vida: 0.5, solta: 0.15 + 0.42 * i })} />; })}</>, { semBolsa: true, foco: [0, 1, 0.5], faixa: 1.4, sombra: { p: [0, 0.6, 0.4], r: 3 } }); };
/** dormindo em pé, no poste, com a chave na mão e um passarinho no coque */
const PO: V3 = [-137, 0.14, 4.6];
const o1 = (c: Ctx): SaidaC => { const r = 0.02 * Math.sin(c.t * 2.1), cam = via(c.tt, [[0, [PO[0] + 1.25, 1.5, PO[2] + 2.75], [PO[0] + 0.12, 1.02, PO[2] + 0.2], 34], [1.7, [PO[0] + 1.1, 1.45, PO[2] + 2.45], [PO[0] + 0.12, 1.06, PO[2] + 0.2], 33, "io"]]); return { arte: 2, cam, acesa: 0.75, exp: 1.15, vin: 0.25, ao: 0.2, foco: [PO[0] + 0.2, 1.1, PO[2] + 0.3], faixa: 1.2, boke: 1.2, sombra: { p: [PO[0], 0.9, PO[2]], r: 3 }, luz: <pointLight position={[PO[0] + 0.1, PO[1] + 3.0, PO[2] + 0.5]} color="#ffd08a" intensity={22} distance={12} decay={1.35} />, nos: <><PosteLago p={PO} aceso={1} luz sem={1} t={c.t} /><Mae at={() => ({ p: seq(0, [[0, [F.dormindo, seco, { bags: 0.7, mo: 0.35 + 0.15 * Math.sin(c.t * 2.1), mw: 0.4, nr: -0.34 + r, np: 0.02, cr: -0.12, m0: [0.1, -0.85, 0.1], m1: [0.1, -0.8, 0.2], h1: "punho", f0: [0.05, 0, 0], f1: [0.03, 0, 0.04] }]]]), w: { pos: [PO[0] + 0.38, PO[1], PO[2] + 0.12], ry: 0.35, k: KM } })} t={c.t} t0={c.t} cam={cam.p} q={1800} seed={2} vida={0} a={() => ({ vida: 0, chave: true, solta: 0.9, bolha: 0.62 + 0.38 * Math.sin(c.t * 2.1) })} /><Passarinho p={[PO[0] + 0.12, 1.86 + 0.01 * Math.sin(c.t * 2.1), PO[2] + 0.12]} ry={0.7} s={0.8} t={c.t} /></> }; };

// ---------------- «que rua?»
/** «por que nunca me falou?»: bravo de tristeza */
const q = (c: Ctx): SaidaC => { const cam = NELE(c, 0.1), t1 = A("10.19"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={900} k={[[-8, [F.neutro, seco, PES, PARA_ELE], 0.1]]} /><Dele c={c} cam={cam.p} diz={[t1, Z("10.19")]} k={[[-8, [F.triste, seco, PARA_ELA, { tears: 0.25 }], 0.1], [t1 + 0.1, [F.bravo, seco, { ...PARA_ELA, a0: -0.1, a1: -0.1, line: 0, tears: 0.3, la: 0.4, m1: [0.25, -0.1, 0.6], h1: "aberta" }], 0.2]]} /></>, FE); };
/** «você ficava tão contente»: ela inteira, olhando para ele */
const r1 = (c: Ctx): SaidaC => { const cam = NELA(c, 0.2), t1 = A("10.20"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={2048} diz={[t1, Z("10.20")]} k={[[-8, [F.neutro, seco, SM, PARA_ELE, { bags: 0.6, o0: 0.8, o1: 0.8 }], 0.1], [t1 + 0.35, [F.fofo, seco, PARA_ELE, { bags: 0.6, blush: 0.15, tears: 0 }], 0.35]]} /><EleSenta t={c.t} cam={cam.p} q={900} livre={{ ...PARA_ELA, mc: -0.3 }} /></>, FN); };
/** «um dia eu te conto»: os dois, e ela volta para a bota */
const s1 = (c: Ctx): SaidaC => { const cam = DOIS(c, 0.2), t1 = A("10.21"), t2 = A("10.22"); return deg(c, cam, <><Ela c={c} cam={cam.p} diz={[t2, W("10.22", "ela") - 0.05]} k={[[-8, [F.neutro, seco, SM, PARA_ELE, { bags: 0.6 }], 0.1], [t2 - 0.25, [F.sorriso, seco, PARA_ELE, { bags: 0.6, mc: 0.4 }], 0.2], [t2 + 1.2, [F.neutro, seco, PES, NA_BOTA, { mc: 0.25 }], 0.3]]} /><Dele c={c} cam={cam.p} diz={[t1, Z("10.21")]} k={[[-8, [F.neutro, seco, PARA_ELA, { b0: 0.5, b1: 0.5 }], 0.1], [t2 + 1.0, [F.desconfia, seco, PARA_ELA], 0.25]]} /></>); };
/** «mãe, ontem, na rua…»: a nuca */
const t = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.62, 1.16, -0.72], [0.2, 0.92, 0.5], 40], [1.9, [0.56, 1.14, -0.58], [0.2, 0.94, 0.5], 39, "io"]]), t1 = A("10.23"); return deg(c, cam, <><Ela c={c} cam={cam.p} q={1200} k={[[-8, [F.neutro, seco, PES, NA_BOTA], 0.1]]} /><Dele c={c} cam={cam.p} diz={[t1, Z("10.23")]} k={[[-8, [F.vergonha, seco, { ny: 0.1, np: 0.24, gy: -0.7, blush: 0.3 }], 0.1], [t1 + 0.95, { ny: -0.35, np: 0.1, sh: 0.35 }, 0.25]]} /></>, { sol: [82, 8], porta: 1, vista: 1, foco: [0.25, 0.95, 0.4], faixa: 1.2, exp: 1.15 }); };
/** «que rua?»: o olho foge primeiro, depois a fala. A câmera chega perto sem cortar */
const uv = (c: Ctx): SaidaC => { const t1 = A("10.24"), t2 = A("10.25"), cam = via(c.tt, [[0, [0.2, 1.12, 2.15], [-0.22, 1.1, 0.42], 30], [t2 - t1, [0.12, 1.13, 1.95], [-0.22, 1.12, 0.42], 29, "io"], [t2 - t1 + 2.6, [0.0, 1.15, 1.32], [-0.2, 1.17, 0.5], 24, "io"]]); return deg(c, cam, <><Ela c={c} cam={cam.p} q={2048} diz={[t1, W("10.24", "ela") - 0.05]} k={[[-8, [F.neutro, seco, SM, { ...PARA_ELE, bags: 0.6, gx: 0.55 }], 0.1], [t1 - 0.12, { gx: -0.95, gy: 0.25 }, 0.1], [t1 + 0.15, [F.mentira, seco, { me: 0, ny: -0.42, gx: -0.95, gy: 0.2, np: 0, bags: 0.6, mc: 0.4, mw: 0.4 }], 0.25], [t2 + 1.9, { mc: 0.12, b0: 0.3, b1: 0.3, a0: 0.45, a1: 0.45 }, 0.5]]} /><EleSenta t={c.t} cam={cam.p} q={900} livre={PARA_ELA} /></>, { ...FN, foco: [-0.2, 1.14, 0.62] }); };
/** «ela ouviu» */
const w1 = (c: Ctx): SaidaC => { const cam: Cam = { p: [-0.02, 0.92, 1.62 - 0.03 * c.tt], l: [0.26, 0.92, 0.44], fov: 27 }; return deg(c, cam, <Dele c={c} cam={cam.p} k={[[-8, [F.espanto, seco, { ...PARA_ELA, mo: 0.08, gx: -0.45, gy: 0.3, a0: 0.5, a1: 0.5 }], 0.1]]} />, FE); };
/** os dois pequenos, de dentro da casa, a bota no meio; a rua clareia */
const x1 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.0, 1.3, -1.0], [0, 0.95, 4], 46], [2.8, [0.0, 1.42, -1.5], [0, 0.95, 4], 46, "io"]]), k = cl(c.tt / 2.8); return deg(c, cam, <><Ela c={c} cam={cam.p} q={1400} k={[[-8, [F.triste, seco, SM, { ny: -0.35, tears: 0, np: 0.15 }], 0.1]]} /><EleSenta t={c.t} cam={cam.p} q={1400} livre={{ np: 0.3, gy: -0.7, ny: 0.2, cp: 0.2 }} /></>, { sol: [mix(80, 74, k), mix(5, 10, k)], porta: 1, vista: 1, foco: [0, 0.8, 1], faixa: 6, exp: 1.05 }); };
void fecha; void kick; void rnd; void ancora; void NOITE;

const CEDO: any = { ...MANHA, hora: 6.05 };
export const CENA10 = cena([["10a", A("10.1") - 0.1, a, { ...NA_TORRE, hora: 6.2 }], ["10a.2", W("10.1", "E") - 0.12, a2, CEDO], ["10b", A("10.2") - 0.1, b, CEDO], ["10c", A("10.3") - 0.1, cc, CEDO], ["10d", A("10.4") - 0.12, d, CEDO], ["10e", A("10.5") - 0.12, e, CEDO], ["10f", A("10.6") - 0.1, f, CEDO], ["10g", A("10.8") - 0.1, g, CEDO], ["10h", A("10.9") - 0.12, h, CEDO], ["10i", A("10.10") - 0.12, i1, CEDO], ["10j", A("10.11") - 0.08, pao10, NA_PADARIA], ["10k", A("10.12") - 0.08, ladeira10, NA_SUBIDA], ["10l", A("10.13") - 0.06, dentista10 as any], ["10l.2", A("10.14") - 0.08, l2, CEDO], ["10m", A("10.15") - 0.08, m, CEDO], ["10n", A("10.16") - 0.08, n, CEDO], ["10o", A("10.17") - 0.08, o1, { ...NOITE, hora: 4.5 }], ["10p", A("10.18") - 0.08, festa10 as any], ["10q", A("10.19") - 0.1, q, CEDO], ["10r", A("10.20") - 0.1, r1, CEDO], ["10s", A("10.21") - 0.1, s1, CEDO], ["10t", A("10.23") - 0.12, t, CEDO], ["10u", A("10.24") - 0.16, uv, CEDO], ["10w", A("10.26") - 0.08, w1, CEDO], ["10x", A("10.27") - 0.08, x1, CEDO]]);
