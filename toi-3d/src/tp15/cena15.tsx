// TP15 · cena 15 (linha/tp15/direcao.md): a outra mão. Ele passou oito anos olhando para o braço errado. (15a e 15b, dentro da torre, estão em `torre-fora.tsx`.)
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { DUDA, HEROI, LIA } from "../elenco/gente";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/atuar";
import { PI, add3, cl, ease, mix, mix3, sm, type V3 } from "../v4/num";
import { trilho } from "./cena01";
import { CENA09 } from "./cena09";
import { FICA } from "./cena13";
import { ColherFe, GatoDorme } from "./coisas";
import { CHAO, raizChao } from "./coisas06";
import { C1, Duelo, IDADE, LiaConta, MAO_XIC, VO } from "./familia";
import { JANELA15 } from "./patio";
import { cena, dito, entre, fala, type Plano15 } from "./tempo";
import { AvoT, BANCO_T, BANCO_VO, BOLSO, C2G, DedosT, EleT, GatoT, PATT, atVo, naMesa, naTorreEmPe } from "./torre-duelo";
import { Eu, FORCA, P0, TAMPO, jantar, maoDe, muda, type At, type Cam, type Ctx } from "./util";
import { FORA } from "./torre-fora";
void raizChao; void CHAO; void HEROI; void LIA; void GatoDorme; void PI;

/** o banco que sobrou, do outro lado da mesa: é nele que ela pisa */
export const BANCO_D: V3 = [0.8, 0, -0.14];
export const TRES = [BANCO_T, BANCO_VO, BANCO_D];
type OD = { sai?: number; pose?: PoseP; /** alvo da mão dela, no mundo do pátio */ mao?: V3 | null };
/** a Duda sentada no peitoril de dentro, na janela tombada. Mora dentro da torre (coordenada de torre em pé) */
const DudaJ: React.FC<{ c: Ctx; cam: Cam } & OD> = ({ c, cam, sai = 1, pose = {}, mao }) => { const k: Cam = { ...cam, p: naTorreEmPe(cam.p), l: naTorreEmPe(cam.l) }; return <Eu d={DUDA} c={c} cam={k} seed={8} q={1500} at={() => ({ p: P0(F.neutro, { h0: "aberta", h1: "solta" }, pose, { np: -0.38, nr: 0.06, cp: -0.1 }), w: { pos: [JANELA15.x + 0.06, JANELA15.peitoril + 0.075 + 0.12, -33.74 - 0.8 * (1 - sai)], ry: 0.75, ...(mao ? { w0: [naTorreEmPe(mao), 1], pl0: [-0.4, -1, 0], al0: 1.5 } : {}) } as any })} />; };
/** o quadro da cena: ele com a torre na mão e o gato no braço, a avó, e quem mais vier */
const base = (c: Ctx, cam: Cam, nos: React.ReactNode, ele: any = {}, o: any = {}): SaidaC => { const { vo = true, forca = 0.35, dj, ...r } = o; return naMesa(c, cam, <><EleT c={c} cam={cam} forca={forca} j={ele} /><DedosT /><GatoT t={c.t} />{vo ? <AvoT c={c} cam={cam} /> : null}{nos}</>, { janela: 1, areia: 0.12, treme: 0.15, bancos: TRES, ...(dj ? { torre: { children: dj } } : {}), ...r }); };
const cara = (...L: any[]): any => seq(...(L as [any, any]));
void cara;
/** a veneziana abre, e o rosto dela aparece logo em cima da mão dele */
const cc = (c: Ctx): SaidaC => { const u = c.tt, ab = dito("15c", "janela") - 0.1, k = sm(ab, ab + 0.4, u), sai = sm(ab + 0.12, ab + 0.65, u), v2 = dito("15c", "torta"), cam = trilho([[0, [2.35, 1.35, 0.72], [-0.05, 1.62, 0.52], 44], [v2, [2.25, 1.35, 0.7], [-0.05, 1.6, 0.52], 44], [c.d, [2.8, 1.25, 0.6], [0.0, 1.35, 0.42], 46]])(u);
  return base(c, cam, null, { pose: { ...FORCA(u, 0.4), ny: -0.1, gy: u > ab + 0.4 ? 0.9 : 0, np: u > ab + 0.4 ? -0.3 : 0, o0: 0.95, o1: 0.95, la: 0.1, tu: 0.5, mc: 0, b0: 0.4, b1: 0.4, a0: 0, a1: 0 } }, { vo: false, janela: k, foco: [0, 1.5, 0.4], faixa: 1.4 , dj: <DudaJ c={c} cam={cam} sai={sai} pose={seq(u, [[0, [F.nervoso, { sweat: 0.4, mv: 0, mc: -0.2, gx: 0.3 }]], [ab + 0.7, [F.espanto, { mo: 0.05, gx: -0.4, gy: -0.6, np: 0.1 }], 0.2], [v2 + 0.3, [F.nervoso, { sweat: 0, mv: 0, mc: 0, mw: 0.4, gx: 0.2, gy: -0.7, np: 0.2 }], 0.3]]) as any} /> }); };
/** do rosto dela ao banco de pedra, e dali ao bolso dele */
const d = (c: Ctx): SaidaC => { const u = c.tt, des = dito("15d", "descer") - 0.3, li = dito("15d", "livre") - 0.3, bo = dito("15d", "bolso") - 0.5, cam = trilho([[0, [1.75, 1.7, 0.75], [-0.1, 1.98, 0.66], 38], [des, [1.65, 1.7, 0.75], [-0.1, 1.96, 0.66], 38], [des + 0.9, [2.4, 1.2, 0.9], [0.72, 0.72, -0.02], 40], [li, [2.15, 1.15, 1.45], [0.3, 0.95, 0.35], 40], [bo, [1.5, 1.05, 1.3], [0.12, 0.88, 0.66], 34], [c.d, [1.2, 1.0, 1.15], [0.14, 0.84, 0.66], 30]])(u);
  return base(c, cam, null, { pose: { ...FICA, tu: 0.6, mc: -0.15, a0: 0.3, a1: 0.3, gx: u < bo ? 0.2 : -0.2, gy: u < bo ? 0.5 : -0.8, np: u < bo ? -0.1 : 0.15 } }, { foco: u < des + 0.4 ? [-0.1, 1.64, 0.35] : u < li ? [0.75, 0.7, 0] : [0.15, 0.86, 0.66], faixa: 1.0 , dj: <DudaJ c={c} cam={cam} pose={seq(u, [[0, [F.nervoso, { sweat: 0, mv: 0, mc: 0.05, mw: 0.38, gx: 0.5, gy: -0.7, np: 0.2 }]], [des, [F.neutro, { gx: 0.6, gy: -0.8, np: 0.25, a0: 0.4, a1: 0.4 }], 0.3]]) as any} /> }); };
/** o bolso; o Teo voando; o medo */
const e = (c: Ctx): SaidaC => { const u = c.tt, v2 = fala("15e", 1), rosto = u > v2 - 0.2, cam = rosto ? trilho([[v2 - 0.2, [1.35, 1.15, 0.55], [0.02, 1.2, 0.7], 38], [c.d, [1.2, 1.15, 0.58], [0.02, 1.2, 0.7], 36]])(u) : trilho([[0, [1.0, 0.95, 0.95], [0.14, 0.8, 0.66], 28], [0.6, [0.92, 0.94, 0.92], [0.14, 0.8, 0.66], 26]])(u), f = Math.abs(Math.sin((u - v2) * 11)) * sm(v2, v2 + 0.08, u) * (1 - sm(v2 + 0.85, v2 + 0.95, u));
  return base(c, cam, null, { pose: { ...F.nervoso, mv: 0.15, mo: 0.35 * f, mr: 0.8, sweat: 0.6, gx: 0.2, gy: 0.75, np: -0.12, ny: 0.05, tu: 0.35, h0: "punho" } }, { vo: false, foco: rosto ? [0.05, 1.2, 0.7] : [0.16, 0.8, 0.66], faixa: 0.7, boke: 1.1 }); };
const P09 = CENA09.find((p) => p.id === "09b") as Plano15, D09 = entre("09b", "09c");
const teo = (c: Ctx): SaidaC => P09.f({ ...c, tt: 0.55 + c.tt, d: D09 });
/** a mão dela: a mesma da cena 9, aberta, do tamanho de uma folha */
const MD: V3 = [0.56, 1.5, 0.3];
const f15 = (c: Ctx): SaidaC => { const u = c.tt, k = sm(0.05, 0.55, u), T = add3(mix3([0.35, 1.72, 0.45], MD, k), [0, 0.004 * Math.sin(u * 5), 0]), cam = trilho([[0, [2.3, 1.62, 0.62], [0.05, 1.72, 0.48], 44], [c.d, [2.15, 1.6, 0.58], [0.08, 1.7, 0.46], 43]])(u); return base(c, cam, null, { pose: { ...FICA, gx: 0.1, gy: 0.75, np: -0.15, o0: 1.05, o1: 1.05, a0: 0.55, a1: 0.55, b0: 0.35, b1: 0.35, mc: -0.4, mw: 0.36, tu: 0.75 } }, { vo: false, foco: T, faixa: 0.45, boke: 1.2 , dj: <DudaJ c={c} cam={cam} mao={T} pose={{ ...F.sorriso, gx: 0.3, gy: -0.6, np: 0.2, mc: 0.55 }} /> }); };
/** a avó leva a xícara à boca e olha para ele por cima da borda */
const g = (c: Ctx): SaidaC => { const u = c.tt, le = dito("15g", "levanta"), k = sm(le - 0.15, le + 0.7, u), X = mix3([0.5, 0.95, 1.34], [0.42, 1.03, 1.32], k), cam = trilho([[0, [1.75, 1.1, 1.0], [0.12, 0.98, 1.5], 38], [c.d, [1.45, 1.1, 1.0], [0.12, 1.02, 1.52], 34]])(u); return naMesa(c, cam, <><EleT c={c} cam={cam} j={{ pose: { ...FICA, ny: -0.6, gx: -0.7 } }} /><DedosT /><GatoT t={c.t} /><AvoT c={c} cam={cam} at={atVo(seq(u, [[0, [VO]], [le + 0.5, [VO, { fe: 0, o0: 0.8, o1: 0.8, gx: 0.55, gy: 0.1, b0: 0.5, b1: 0.35, mc: 0.6 }], 0.3]]) as any, X, { w1: [[0.0, 0.72, 1.35], 1] })} /></>, { janela: 1, bancos: TRES, foco: [0.2, 1.05, 1.5], faixa: 0.8, boke: 1.1 }); };
/** a primeira imagem do filme. E a câmera anda para o outro lado do quadro */
const XC: V3 = [MAO_XIC[0] + 0.06, MAO_XIC[1] - 0.02, MAO_XIC[2] + 0.02];
const h = (c: Ctx): SaidaC => { const u = c.tt, cam = trilho([[0.25, C1(0.25).p, C1(0.25).l, 42], [c.d - 0.15, [-0.5, 1.0, 0.72], [XC[0] + 0.02, XC[1] - 0.02, -0.25], 34]])(u); return jantar(c, cam, <><Duelo c={c} cam={cam} cai={0.02 * Math.sin(u * 31)} /><LiaConta c={c} cam={cam} /></>, { foco: u < 1 ? [0, 0.85, -0.4] : XC, faixa: 0.8, boke: 1.1 }); };
const NOITES = [3, 5, 8, 11];
const quatro = (c: Ctx, n = 4) => { const dd = c.d / n, i = Math.min(n - 1, Math.floor(c.tt / dd)); return { i, u: c.tt - i * dd, dd }; };
const tac = (u: number, em: number, dd = 0.13) => ease("in", cl((u - em) / dd));
/** o braço dela deitando o dele, noite após noite */
const ii = (c: Ctx): SaidaC => { const { i, u, dd } = quatro(c), k = tac(u, dd * 0.42), an = NOITES[i], cam: Cam = { p: [0.02, 0.98, 0.86 - 0.05 * u], l: [0.02, 0.86, -0.42], fov: 42 }; return jantar(c, cam, <><Duelo c={c} cam={cam} cai={k} dir={{ f: IDADE(an), seed: i + 2, pose: muda(sm(dd * 0.42 + 0.09, dd * 0.42 + 0.23, u), [FORCA(c.t), F.determinado, FORCA(c.t), { ...F.sagaz }][i], { ...F.murcha, tu: 0.5 }, FORCA(c.tt)) }} /></>, { foco: [0, 0.88, -0.35], faixa: 0.9, k: [1, 0.9, 1, 0.94][i], coz: { chuva: i === 1 ? 1 : 0 } }); };
/** a outra mão, a xícara: três anos, cinco, oito, onze. Sempre ali */
const jj = (c: Ctx): SaidaC => { const { i, u, dd } = quatro(c), k = tac(u, dd * 0.42), cam: Cam = { p: [-0.52, 0.98, 0.52 - 0.05 * u], l: [XC[0] + 0.03, XC[1] - 0.01, -0.25], fov: 34 }; return jantar(c, cam, <><Duelo c={c} cam={cam} cai={k} dir={{ f: IDADE(NOITES[i]), seed: i + 2 }} /></>, { foco: XC, faixa: 0.35, boke: 1.3, k: [1, 0.9, 1, 0.94][i], coz: { chuva: i === 1 ? 1 : 0 } }); };
/** pequeno, de olho no braço da força; e o foco passa para a frente */
const kk = (c: Ctx): SaidaC => { const u = c.tt, v2 = fala("15k", 1), k = sm(v2 + 0.2, v2 + 0.9, u), cam = trilho([[0, [-1.18, 0.98, 0.5], [0.0, 0.92, -0.5], 40], [c.d, [-1.12, 0.97, 0.42], [-0.12, 0.92, -0.5], 38]])(u); return jantar(c, cam, <><Duelo c={c} cam={cam} cai={0.02 * Math.sin(u * 31)} dir={{ f: IDADE(5), pose: { gx: -0.25, gy: -0.5 } }} /></>, { foco: mix3([0.45, 0.95, -0.55], XC, k), faixa: 0.4, boke: 1.5 }); };
/** a mão sai do bolso e abre de palma para cima, como quem espera uma bolha */
const PALMA: V3 = [0.72, 0.98, 0.72];
const l = (c: Ctx): SaidaC => { const u = c.tt, ti = dito("15l", "tira"), ab = dito("15l", "abre"), k = sm(ti, ti + 1.0, u), M = mix3(BOLSO, PALMA, ease("sm", k)), cam = trilho([[0, [1.6, 1.12, 1.35], [0.12, 0.92, 0.66], 36], [ab, [1.95, 1.25, 1.5], [0.35, 1.02, 0.62], 38], [c.d, [1.85, 1.3, 1.45], [0.4, 1.05, 0.62], 36]])(u); return base(c, cam, null, { outra: M, w: { pa0: sm(ab - 0.2, ab + 0.3, u) }, pose: { ...FICA, gx: -0.35, gy: -0.6, np: 0.1, ny: -0.15, h0: u > ab - 0.1 ? "aberta" : "punho", a0: 0.3, a1: 0.3 } }, { vo: false, foco: M, faixa: 0.7, boke: 1.1 }); };
/** a mão dela pousa; a dele fecha sem encostar, e depois encosta */
const PEGOU: V3 = [0.62, 1.3, 0.3];
const m = (c: Ctx): SaidaC => { const u = c.tt, po = dito("15m", "pousa") + 0.1, fe = dito("15m", "fecha"), k = sm(0, po, u), T: V3 = add3(mix3(MD, PEGOU, k), [0, 0.03, 0]), H = mix3(PALMA, PEGOU, sm(0, po, u)), cam = trilho([[0, [2.3, 1.55, 0.66], [0.15, 1.55, 0.46], 42], [c.d, [2.05, 1.5, 0.6], [0.3, 1.4, 0.38], 36]])(u); return base(c, cam, null, { outra: H, w: { pa0: 1 - sm(fe, fe + 0.4, u) }, pose: { ...FICA, gx: 0.3, gy: 0.35, mc: u > fe + 0.5 ? 0.15 : -0.3, o0: 1.05, o1: 1.05, b0: 0.3, b1: 0.3, tu: 0.7, h0: u > fe + 0.25 ? "solta" : "aberta", a0: 0.4, a1: 0.4 } }, { vo: false, foco: PEGOU, faixa: 0.4, boke: 1.2 , dj: <DudaJ c={c} cam={cam} mao={T} pose={{ ...F.sorriso, gx: 0.3, gy: -0.7, np: 0.2, h0: u > po ? "solta" : "aberta" }} /> }); };
/** A IMAGEM DO FILME: um braço segura a torre; o outro desce uma menina */
const PISO: V3 = [BANCO_D[0], 0.56, BANCO_D[2] + 0.02];
/** ela de mão dada, descendo da janela até o banco. `k` 0..1 */
export const descida = (k: number): { pos: V3; mao: V3 } => { const y = mix(1.2, PISO[1], ease("sm", k)), x = mix(0.62, PISO[0], sm(0, 0.5, k)), z = mix(0.2, PISO[2], k); return { pos: [x, y, z], mao: [x - 0.16, y + 0.66 + 0.08 * (1 - k), z + 0.3] }; };
export const DudaD: React.FC<{ c: Ctx; cam: Cam; k: number; pose?: PoseP; ry?: number }> = ({ c, cam, k, pose = {}, ry = 0.8 }) => { const D = descida(k), ar = 1 - sm(0.85, 1, k); return <Eu d={DUDA} c={c} cam={cam} seed={8} q={1500} at={() => ({ p: P0(F.sorriso, { f0: [0.04, 0.12 * ar, 0.12 * ar], f1: [0.04, 0.22 * ar, -0.12 * ar], p0: 0.5 * ar, p1: 0.6 * ar, h1: "aberta", m1: [0.55 * ar + 0.16, -0.6, 0.2], h0: "solta" }, pose), w: { pos: D.pos, ry, w0: [D.mao, 1], pl0: [-0.4, -1, 0], al0: 1.15 } as any })} />; };
const LARGA = (z = 0): Cam => { const k = C2G(-1.2 + z, -0.2); return { ...k, p: [k.p[0], 1.06, k.p[2]], l: [k.l[0], 1.2, k.l[2]] }; };
const n = (c: Ctx): SaidaC => { const u = c.tt, k = mix(0.3, 1, sm(0.05, c.d - 0.1, u)), D = descida(k), cam = trilho([[0, LARGA().p, LARGA().l, 42], [c.d, LARGA(0.12).p, LARGA(0.12).l, 42]])(u); return base(c, cam, <DudaD c={c} cam={cam} k={k} pose={{ gx: -0.3, gy: -0.5, np: 0.1, mc: 0.4 }} />, { outra: D.mao, pose: { ...FICA, mc: 0, mw: 0.3, gx: 0.3, gy: -0.1, ny: 0, o0: 1, o1: 1, h0: "solta" } }, { foco: [0.2, 1.0, 0.5], faixa: 3 }); };
/** o tênis toca a pedra; ele solta o ar */
const o = (c: Ctx): SaidaC => { const u = c.tt, so = 0.75, v2 = fala("15o", 1), D = descida(1), cam = trilho([[0, [2.1, 0.78, 0.55], [0.78, 0.66, -0.08], 32], [so, [2.1, 0.8, 0.55], [0.78, 0.68, -0.06], 32], [v2 + 0.3, LARGA(0.12).p, LARGA(0.12).l, 42], [c.d, LARGA(0.3).p, LARGA(0.3).l, 42]])(u); return base(c, cam, <DudaD c={c} cam={cam} k={sm(-0.4, 0.28, u)} pose={seq(u, [[0, [F.neutro, { gy: -0.6, np: 0.15 }]], [0.8, [F.sorriso, { gx: -0.5, gy: 0.2, mc: 0.75 }], 0.3]]) as any} />, { outra: D.mao, pose: { ...(seq(u, [[0, [FICA, { gx: 0.4, gy: -0.3, o0: 1, o1: 1, mc: 0 }]], [so + 0.1, [F.sorriso, { mo: 0.12, mr: 0.9, mc: 0.4, gx: 0.45, gy: -0.2, a0: 0.4, a1: 0.4 }], 0.25], [so + 0.9, [F.sorriso, { mc: 0.7, gx: 0.45, a0: 0.4, a1: 0.4, blush: 0.5 }], 0.3]]) as any), h0: "solta", cp: 0.1 * sm(so, so + 0.4, u) } }, { foco: u < so + 0.3 ? [0.78, 0.65, -0.1] : [0.2, 1.0, 0.5], faixa: u < so + 0.3 ? 0.8 : 3 }); };
void maoDe; void TAMPO; void ColherFe; type _A = At;
export const MESA15PL: any[] = [["15c", cc, PATT], ["15d", d, PATT], ["15e", e, PATT], ["15e.2", teo, { ...P09, id: undefined, f: undefined, t0: undefined, fr: undefined, em: dito("15e", "jogou") - 0.15 }], ["15e.3", e2(), { ...PATT, em: fala("15e", 1) - 0.2 }], ["15f", f15, PATT], ["15g", g, PATT], ["15h", h], ["15i", ii], ["15j", jj], ["15k", kk], ["15l", l, PATT], ["15m", m, PATT], ["15n", n, PATT], ["15o", o, PATT]];
/** o terceiro corte da 15e volta para o rosto dele no tempo do plano */
function e2() { const em = fala("15e", 1) - 0.2; return (c: Ctx): SaidaC => e({ ...c, tt: c.tt + em, d: entre("15e", "15f") }); }
const MESA15 = MESA15PL.map(([id, f, o]) => { if (!o) return [id, f]; const { id: _i, f: _f, t0: _t, fr: _r, ...r } = o; return [id, f, r]; });
export const CENA15 = cena([...MESA15, ...Object.entries(FORA).filter(([id]) => id.startsWith("15")).map(([id, v]) => [id, ...v])] as any).sort((a, b) => a.t0 - b.t0);
