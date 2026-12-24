// 9 · A rua de volta, quinta, fim da tarde: sol baixo na cara, sombras compridas. Ele diz a pior frase, apaga, e ela sorri um tempo atrasada: ela ouviu.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { MAO, qMao } from "../v4/mao-gigante";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import type { SaidaC } from "../cidade/cena";
import { HEROI } from "../elenco/gente";
import { MAE } from "../elenco/adultos";
import { TURNO } from "../elenco/mae";
import { Mae } from "../elenco/objetos-adultos";
import { Caixa, Copias, Torno, geo } from "../pecas/formas";
import * as THREE from "three";
import { via } from "./cena01";
import { MaoFecha, fecha } from "./coisas-02";
import { A, W, Z, cena, comFala } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 }, KM = MAE.k ?? 0.58, Y = 0.14, DZ = -0.22, ZM = 3.62 + DZ, ZE = 4.62 + DZ, V = 0.75, X0 = -124.2, T9 = A("9.1") - 0.1, OESTE = -PI / 2;
// ---------------- o relógio dos passos: andam, ela para, ele dá três passos e para; a mão fecha e tudo volta até a pergunta
const PM9 = A("9.6") + 0.28, PE9 = A("9.6") + 1.12, FE9 = W("9.8", "fecha") - 0.05, VT: [number, number] = [A("9.9") - 0.1, A("9.9") + 1.05], ANT = A("9.2") - 0.1, DEPOIS = A("9.10") - 0.1;
/** segundos da caminhada em que a cena está: na volta, corre para trás até ANT */
const Q = (t: number) => (t < VT[0] ? t : t < VT[1] ? mix(VT[0], ANT, ease("io", (t - VT[0]) / (VT[1] - VT[0]))) : ANT + (t - DEPOIS));
const xM = (q: number) => X0 - V * (Math.min(q, PM9) - T9), xE = (q: number) => X0 + 0.12 - V * (Math.min(q, PE9) - T9);
const parou = (q: number, p: number) => sm(p - 0.12, p + 0.1, q);
/** passo do menino, pela distância andada */
const PASSO = (d: number, k: number): PoseP => ({ f0: [0.02, 0.2 * k * Math.max(0, Math.sin(d)), 0.38 * k * Math.cos(d)], f1: [0.02, 0.2 * k * Math.max(0, -Math.sin(d)), -0.38 * k * Math.cos(d)], m0: [0.16, -0.86, -0.28 * k * Math.cos(d)], m1: [0.16, -0.86, 0.28 * k * Math.cos(d)], sq: -0.02 * k * Math.abs(Math.cos(d)) });
type MP = { c: Ctx; cam: V3; k?: any[]; q?: number; diz?: [number, number]; bolso?: number; mao?: number; dz?: number; ny?: number };
/** ela, andando para o oeste; `mao` = a mão estendida no vão; `bolso` = as mãos guardadas */
const Ela9: React.FC<MP> = ({ c, cam, k = [], q = 1400, diz = [0, 0], bolso = 0, mao = 0, dz = 0 }) => { const at = (u: number) => { const s = Q(u), p = 1 - parou(s, PM9), x = xM(s), b = P0(F.tedio, TURNO.anda((x - X0) * -TURNO.passo * 0.92)), par = P0(F.tedio, { bags: 0.5, m0: [0.06, -0.88, 0.16], m1: [0.06, -0.88, 0.16], f0: [0.05, 0, 0.04], f1: [0.03, 0, -0.05] });
  const base = { ...(p > 0.5 ? b : par) }, cara = seq(u, [[-9, [F.sorriso, seco, { bags: 0.5, o0: 0.75, o1: 0.75, mc: 0.35, ms: 0.3, b0: 0.2, b1: 0.35, gx: 0.35, ny: 0.3, gy: -0.1 }]], ...k]), KS = ["o0", "o1", "es", "la", "lb", "mo", "mr", "mw", "mc", "ms", "mv", "te", "a0", "a1", "b0", "b1", "gx", "gy", "blush", "puff", "nr", "ny", "np", "bags", "fe"] as const, o: any = { ...base }; for (const n of KS) o[n] = n === "np" ? (base as any).np * 0.5 + (cara as any).np : (cara as any)[n];
  return { p: o, w: { pos: [x, Y, ZM + dz] as V3, ry: OESTE, k: KM, ...(mao > 0 ? { w1: [[x - 0.06, 0.74 + 0.025 * Math.sin((x - X0) * 9), ZM + dz + 0.52] as V3, mao] as [V3, number] } : {}) } }; };
  return <Mae at={comFala(at as any, diz[0], diz[1]) as any} t={c.t} t0={Math.max(0, c.t - 1.2)} cam={cam} q={q} seed={2} vida={0.5} a={() => ({ vida: 0.5, solta: 0.35, bolso })} />; };
const Ele9: React.FC<{ c: Ctx; cam: V3; k?: any[]; q?: number; diz?: [number, number]; ry?: (u: number) => number; punho?: number; /** a mão de verdade fica atrás da mão grande (um braço só no quadro) */ esconde?: V3 }> = ({ c, cam, k = [], q = 1400, diz, ry = () => OESTE, esconde }) => <Vivo d={HEROI} diz={diz} at={(u) => { const s = Q(u), x = xE(s), p = 1 - parou(s, PE9), a = PASSO((x - X0) * 7.4, p); return { p: { ...seq(u, [[-9, [F.neutro, seco, { gy: -0.35, np: 0.1, mc: -0.1 }]], ...k]), ...a, } as any, w: { pos: [x, Y, ZE] as V3, ry: ry(u), ...(esconde ? { w1: [esconde, 1] as [V3, number] } : {}) } }; }} t={c.t} t0={Math.max(0, c.t - 1.2)} cam={cam} q={q} seed={1} />;
/** a flor de papel da festa, presa no peito do macacão (no mundo da rua) */
const petala = () => geo("tp11-petala", () => new THREE.SphereGeometry(0.5, 14, 8));
const Flor: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 0.1 }) => <group position={p} rotation={r} scale={s}><Copias geo={petala()} ms={Array.from({ length: 7 }, (_, i): [V3, V3, V3] => { const a = (i / 7) * 2 * PI; return [[0.42 * Math.cos(a), 0.42 * Math.sin(a), 0], [0.25, 0, a], [0.62, 0.42, 0.12]]; })} m="papel" c="#ff7fae" /><Torno p={[0, 0, 0.04]} r={[PI / 2, 0, 0]} pts={[[0, 0], [0.2, 0], [0.17, 0.09], [0, 0.12]]} m="papel" c="#ffd23f" /></group>;
const FlorDela: React.FC<{ c: Ctx; dz?: number }> = ({ c, dz = 0 }) => { const x = xM(Q(c.t)), pi = Math.sin((x - X0) * -TURNO.passo * 0.92 * 2); return <Flor p={[x - 0.27, Y + 0.93 + 0.008 * pi, ZM + dz + 0.13]} r={[0, OESTE, 0.12]} />; };
void Caixa; void rnd;
type O9 = Partial<SaidaC>;
const rua = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O9 = {}): SaidaC => { const x = xM(Q(c.t)); return { arte: 2, vin: 0.2, ao: 0.2, cam, sol: [186, 11], exp: 1.05, foco: [x, 1, (ZM + ZE) / 2], faixa: 2.2, boke: 1, sombra: { p: [x, 0.7, 4.1], r: 4 }, nos, ...o }; };
/** câmera presa ao passo deles: x some da conta */
const segue = (c: Ctx, L: Parameters<typeof via>[1], quem: (q: number) => number = xM): Cam => { const v = via(c.tt, L), x = quem(Q(c.t)); return { ...v, p: [v.p[0] + x, v.p[1], v.p[2] + DZ], l: [v.l[0] + x, v.l[1], v.l[2] + DZ] }; };

// ---------------- os planos
/** de trás, longe: um metro de vão entre eles; no chão, as sombras se encostam */
const a = (c: Ctx): SaidaC => { const cam = segue(c, [[0, [5.7, 1.35, 3.3], [-0.4, 0.72, 4.0], 32], [2.3, [5.2, 1.25, 3.4], [-0.4, 0.76, 4.0], 32, "io"]]); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={900} /><Ele9 c={c} cam={cam.p} q={900} /></>, { faixa: 2.6, boke: 1.4, sombra: { p: [xM(Q(c.t)) + 1.5, 0.6, 4.1], r: 6 } }); };
/** «eu bati palma na hora errada, né?». `atraso` = na segunda vez, o sorriso chega um tempo depois */
const pergunta = (c: Ctx, id: string, atraso: number): SaidaC => { const t0 = A(id) - 0.1, cam = segue(c, [[0, [-2.55, 1.32, 4.25], [0, 1.18, 3.78], 31], [2.8, [-2.3, 1.32, 4.2], [0, 1.2, 3.76], 30, "io"]]), k: any[] = atraso ? [[-8, [F.neutro, seco, { bags: 0.5, o0: 0.72, o1: 0.72, mc: 0, gx: 0.05, gy: -0.25, ny: 0.05 }], 0.1], [t0 + 1.72 + atraso, [F.sorriso, seco, { bags: 0.5, o0: 0.75, o1: 0.75, mc: 0.35, ms: 0.3, b0: 0.2, b1: 0.35, gx: 0.35, ny: 0.3, gy: -0.1 }], 0.3]] : [[t0 + 1.55, { mc: 0.55, ny: 0.42, gx: 0.5, nr: 0.08 }, 0.25]];
  return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={1800} diz={[A(id), W(id, "ela") - 0.05]} k={k} /><FlorDela c={c} /><Ele9 c={c} cam={cam.p} q={900} /></>, { foco: [xM(Q(c.t)), 1.2, ZM], faixa: 1.1, boke: 1.3 }); };
const b = (c: Ctx): SaidaC => pergunta(c, "9.2", 0), j = (c: Ctx): SaidaC => pergunta(c, "9.10", 0.55);
/** a mão dela entra no vão, com graxa, e fica ali, no balanço do passo */
const cc = (c: Ctx): SaidaC => { const m = ease("back", cl((c.t - W("9.3", "estende") + 0.1) / 0.45)), cam = segue(c, [[0, [-2.05, 0.98, 4.8], [-0.05, 0.82, 4.14], 35], [1.6, [-1.9, 0.95, 4.75], [-0.05, 0.82, 4.16], 33, "io"]]); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={1200} mao={m} k={[[-8, { m1: [0.4, -0.5, 0.3], h1: "aberta" }, 0.1]]} /><Ele9 c={c} cam={cam.p} q={900} /></>, { foco: [xM(Q(c.t)) - 0.05, 0.74, ZM + 0.5], faixa: 0.8, boke: 1.5 }); };
/** ele olha a mão, a bochecha queima, o maxilar fecha */
const d = (c: Ctx): SaidaC => { const t1 = A("9.4"), cam = segue(c, [[0, [-1.75, 0.72, 5.05], [0, 0.98, 4.6], 33], [2.8, [-1.5, 0.74, 4.95], [0, 1.0, 4.6], 31, "io"]], xE); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={900} mao={1} /><Ele9 c={c} cam={cam.p} q={2048} k={[[-8, [F.neutro, seco, { gx: 0, gy: -0.1 }], 0.1], [t1 + 0.15, { gx: 0.8, gy: -0.75, ny: -0.12 }, 0.14], [t1 + 0.75, [F.vergonha, seco, { gx: 0.75, gy: -0.7, ny: 0.12, np: 0.08, mv: 0 }], 0.3], [t1 + 1.7, [F.bravo, seco, { gx: -0.05, gy: 0.0, ny: 0.1, np: 0.05, blush: 0.75, line: 0, mc: -0.35, la: 0.5 }], 0.25]]} /></>, { foco: [xE(Q(c.t)), 1, ZE], faixa: 0.8, boke: 1.4 }); };
/** a frase, dita para a frente; e o silêncio dela, dois passos */
const e = (c: Ctx): SaidaC => { const t1 = A("9.5"), cam = segue(c, [[0, [-0.35, 1.08, 8.3], [-0.05, 0.92, 4.2], 31], [3.2, [-0.3, 1.05, 7.9], [-0.05, 0.94, 4.2], 30, "io"]]); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={1200} mao={1 - sm(t1 + 1.6, t1 + 2.1, c.t)} k={[[t1 + 0.9, { gx: 0.15, ny: 0.12 }, 0.2]]} /><Ele9 c={c} cam={cam.p} q={1600} diz={[t1, Z("9.5")]} k={[[-8, [F.bravo, seco, { blush: 0.6, line: 0, la: 0.45, gx: 0, gy: 0, ny: 0 }], 0.1], [Z("9.5") + 0.15, { mc: -0.5, gy: -0.3 }, 0.25]]} /></>, { foco: [xE(Q(c.t)), 1, ZE], faixa: 1.4, boke: 1.2 }); };
/** rente ao chão: as botas param; o tênis dá mais três passos */
const f = (c: Ctx): SaidaC => { const x = xM(PM9), cam: Cam = { p: [x - 1.75 - 0.05 * c.tt, 0.32, 5.35], l: [x - 0.15, 0.3, 4.0], fov: 37 }; return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={900} /><Ele9 c={c} cam={cam.p} q={900} /></>, { foco: [x, 0.25, ZM + 0.2], faixa: 1.4, boke: 1.1 }); };
/** ela não está triste: está sorrindo do mesmo jeito, e o sorriso esqueceu de descer. Só o olho mudou */
const g = (c: Ctx): SaidaC => { const cam = segue(c, [[0, [-1.9, 1.3, 4.35], [0, 1.22, 3.7], 27], [1.4, [-1.8, 1.3, 4.3], [0, 1.23, 3.7], 26, "sm"]]); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={2048} k={[[-8, { mc: 0.2, ms: 0, ny: 0.3, gx: 0.28, gy: -0.04, o0: 1.05, o1: 1.05, a0: 0.12, a1: 0.12, b0: 0.55, b1: 0.55, bags: 0.45 }, 0.1]]} /><FlorDela c={c} /></>, { foco: [xM(Q(c.t)), 1.22, ZM], faixa: 0.7, boke: 1.5 }); };
/** a mão dele, ao lado do corpo, fecha rápido */
const h = (c: Ctx): SaidaC => { const x = xE(PE9), PH: V3 = [x - 0.12, 0.62, ZE + 0.36], cam = via(c.tt, [[0, [x - 1.35, 0.85, ZE + 1.25], PH, 26], [1.2, [x - 1.2, 0.82, ZE + 1.12], PH, 24, "io"]]), u = fecha(c.tt, FE9 - (c.t - c.tt)); return rua(c, cam, <><Ele9 c={c} cam={cam.p} q={1000} esconde={[PH[0] + 0.02, PH[1] + 0.03, PH[2] - 0.03]} k={[[-8, [F.triste, seco, { tears: 0 }], 0.1]]} /><MaoFecha u={u.u} estala={u.est} abre={MAO.solta} p={PH} q={qMao([-0.15, -0.97, 0.1], [-0.35, 0, 0.94])} s={0.1} /></>, { foco: PH, faixa: 0.5, boke: 1.6, sombra: { p: PH, r: 1.6 } }); };
/** tudo volta: os passos de ré, as folhas, as sombras. Ele solta o ar */
const i1 = (c: Ctx): SaidaC => { const cam = segue(c, [[0, [-3.4, 1.05, 5.4], [0.1, 0.78, 4.1], 38], [1.1, [-3.1, 1.05, 5.3], [0.1, 0.8, 4.1], 37, "io"], [2.1, [-2.4, 1.02, 5.1], [0.05, 0.92, 4.4], 34, "io"]]), s = Q(c.t); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={1200} /><Ele9 c={c} cam={cam.p} q={1600} k={[[-8, [F.triste, seco, { tears: 0 }], 0.1], [VT[1] + 0.05, [F.murcha, seco, { sh: 0.5, puff: 0.4, o0: 0.3, o1: 0.3 }], 0.15], [VT[1] + 0.42, [F.sorriso, seco, { sh: -0.3, mo: 0.18, mr: 0.9, mw: 0.35, o0: 0.55, o1: 0.55, np: 0.12 }], 0.3]]} />
  {Array.from({ length: 9 }, (_, i) => { const u = (s - ANT) * (0.5 + 0.3 * rnd(i)) + i, X = xM(ANT) - 2.4 + ((u * 0.9 + i * 0.77) % 5), y = 0.25 + 0.9 * rnd(i * 3) + 0.2 * Math.sin(u * 3 + i); return <Caixa key={i} s={[0.09, 0.006, 0.06]} rd={0.003} m="papel" c={["#e59a3a", "#d9702f", "#c9b23c"][i % 3]} p={[X, y, 3.1 + 2.3 * rnd(i * 5)]} r={[u * 2.3, u * 1.7, u]} />; })}</>, { faixa: 2.6 }); };
/** «que bom que a senhora foi»: rápido demais, dentes à mostra */
const k1 = (c: Ctx): SaidaC => { const t1 = A("9.11"), cam = segue(c, [[0, [-1.95, 1.02, 4.95], [0, 0.98, 4.6], 32], [2.3, [-1.7, 1.0, 4.9], [0, 1.0, 4.6], 31, "io"]], xE); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={900} /><Ele9 c={c} cam={cam.p} q={2048} diz={[t1, W("9.11", "você") - 0.05]} k={[[-8, [F.espanto, seco, { gx: 0.4, ny: -0.2, mo: 0.05 }], 0.1], [t1 - 0.05, [F.alegre, seco, { ny: -0.32, gx: -0.5, gy: 0.35, np: -0.08, te: 1 }], 0.12], [t1 + 1.5, [F.mentira, seco, { ny: -0.2, gx: -0.4, gy: 0.3, sweat: 0.6 }], 0.25]]} /></>, { foco: [xE(Q(c.t)), 1, ZE], faixa: 0.8, boke: 1.4 }); };
/** ela olha um tempinho; o poste atrás dela acende; «obrigada, filho» e um sim de cabeça */
const lm = (c: Ctx): SaidaC => { const t2 = A("9.13"), cam = segue(c, [[0, [-1.9, 1.3, 4.35], [0, 1.22, 3.7], 27], [3.1, [-1.62, 1.3, 4.25], [0, 1.24, 3.7], 25, "io"]]), ac = sm(A("9.12") + 0.95, A("9.12") + 1.0, c.t) * (sm(A("9.12") + 1.1, A("9.12") + 1.15, c.t) * 0.7 + 0.3); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={2048} diz={[t2, Z("9.13")]} k={[[-8, { mc: 0.12, ny: 0.32, gx: 0.45, gy: -0.2, o0: 0.85, o1: 0.85, a0: 0.4, a1: 0.4, b0: 0.25, b1: 0.25 }, 0.1], [A("9.12") + 0.9, { mc: 0.05, gy: -0.25 }, 0.4], [t2 - 0.05, [F.fofo, seco, { bags: 0.5, ny: 0.32, gx: 0.45, gy: -0.2, tears: 0, blush: 0.1 }], 0.3], [t2 + 0.62, { np: 0.22 }, 0.16], [t2 + 0.84, { np: 0 }, 0.2]]} /><FlorDela c={c} /></>, { foco: [xM(Q(c.t)), 1.22, ZM], faixa: 0.7, boke: 1.5, acesa: 0.6 * ac }); };
/** a composição da 9a: a mão sobe, hesita no vão, entra no bolso; no chão, as sombras se separam */
const n = (c: Ctx): SaidaC => { const t1 = A("9.14"), so = sm(t1 + 0.5, t1 + 0.95, c.t) * (1 - sm(t1 + 1.6, t1 + 2.0, c.t)), dz = -0.42 * sm(t1 + 1.9, t1 + 3.1, c.t), cam = segue(c, [[0, [5.2, 1.3, 3.4], [-0.4, 0.76, 4.0], 32], [3.4, [6.4, 1.5, 3.2], [-0.4, 0.72, 4.0], 32, "io"]]); return rua(c, cam, <><Ela9 c={c} cam={cam.p} q={1100} mao={0.8 * so} dz={dz} bolso={sm(t1 + 1.85, t1 + 2.15, c.t)} /><Ele9 c={c} cam={cam.p} q={900} /></>, { faixa: 2.8, boke: 1.3, acesa: 0.55, sombra: { p: [xM(Q(c.t)) + 1.5, 0.6, 4.1], r: 6 } }); };

const TARDE: any = { cidade: true, hora: 17.6, sem: ["transito", "lago", "casa", "casa-dele", "mercado", "ponte", "teatro", "escola", "passeio-leste", "praca", "soltos", "estacao-plataforma", "vida"], semGente: ["avenida", "passeio-oeste"] };
export const CENA09 = cena([["9a", T9, a, TARDE], ["9b", ANT, b, TARDE], ["9c", A("9.3") - 0.1, cc, TARDE], ["9d", A("9.4") - 0.1, d, TARDE], ["9e", A("9.5") - 0.12, e, TARDE], ["9f", A("9.6") - 0.1, f, TARDE], ["9g", A("9.7") - 0.1, g, TARDE], ["9h", A("9.8") - 0.1, h, TARDE], ["9i", VT[0], i1, TARDE], ["9j", DEPOIS, j, TARDE], ["9k", A("9.11") - 0.1, k1, TARDE], ["9l", A("9.12") - 0.15, lm, TARDE], ["9n", A("9.14") - 0.1, n, TARDE]]);
