// 20 · Sala, noite. O espelho da cena 2: a mesma sala, o mesmo sofá, o mesmo corredor, com onze anos. Quem finge que é carregado agora é ele. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { TURNO } from "../elenco/mae";
import { Mae } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { CaoMorro } from "../pecas/cachorro/morro";
import { Quase } from "../pecas/cachorro/quase";
import { ArvoreVaso, QL, quintal } from "./coisas07";
import { CAM_CORREDOR, Deitado, OSofa, SOFA, noCorredor } from "./cena02";
import { Plano13, TAM, cena, dito, fala, naSala } from "./util";

const K = 0.6, DEITA = { fx: -PI / 2, np: 0.12, ag: 0, tu: 2.1, m0: [0.24, -0.88, 0.12] as V3, m1: [0.12, -0.8, 0.16] as V3, h0: "solta" as const, h1: "solta" as const, f0: [0.08, 0.1, 0.22] as V3, f1: [0.08, 0.02, 0.1] as V3, p0: 0.6, p1: 0.6 };
const FINGE = { ...F.dormindo, mo: 0, mc: 0.35, mw: 0.42, b0: -0.12, b1: -0.12 };
/** o quadril fica 12 cm mais para o pé do sofá do que aos oito: a cabeça na almofada, os pés no ar */
const NS: V3 = [SOFA[0] + 0.3, 0.64, SOFA[2] + 0.12];
const noite = { cidade: true, lugar: QL, hora: 21, semGente: ["casa"] } as Partial<Plano13>;

const p20a = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [10.5 - 0.35 * u, 3.4, -10.5], l: [-0.6, 2.6, 4.5], fov: 44 }; return quintal(cam, <CaoMorro s={TAM(1000)} t={c.t} f={{ palp: 1, sorri: 0.8 }} acorda={0}><ArvoreVaso p={[0, -0.42, 0]} r={[0, 0.4, 0.05]} s={0.72} semVaso /></CaoMorro>, { foco: [0, 2, 0], faixa: 14, boke: 0.6, acesa: 0.7 }); };
const p20a2 = (c: Ctx): Saida => { const cam: Cam = { p: [mix(0.9, 0.75, cl(c.tt / 1.5)), 1.35, 1.55], l: [-0.25, 0.62, -1.05], fov: 40 }; return naSala(c, cam, <OSofa />, { foco: [-0.1, 0.6, -1], faixa: 1.4 }); };
/** a 02c, com onze anos: a câmera começa nos pés, que passam do braço do sofá, e vai até a cara */
const p20b = (c: Ctx): Saida => { const u = ease("io", cl((c.tt - 0.7) / 1.7)), cam: Cam = { p: [mix(1.35, 0.25, u), mix(1.0, 1.35, u), mix(0.15, 0.3, u)], l: [mix(0.55, -0.35, u), mix(0.78, 0.72, u), -1.0], fov: 38 }; return naSala(c, cam, <><OSofa /><Deitado p={NS} inc={0.2} rz={0.45} k={K} t={c.tt} cam={cam.p} q={1500} at={(v) => ({ ...seq(v, [[0, [FINGE, DEITA, { ny: -0.6 }]]] as any), p0: 0.6 + 0.25 * Math.max(0, Math.sin(v * 7)) * (v < 0.9 ? 1 : 0) })} /></>, { foco: [mix(0.8, -0.45, u), 0.75, -0.95], faixa: 0.9, boke: 1.5 }); };
/** «Finge.» o canto da boca */
const p20b2 = (c: Ctx): Saida => { const f = dito("20b", "finge") - dito("20b", "dorme", 1), cam: Cam = { p: [-0.42, 1.36, -0.12], l: [-0.46, 0.8, -0.98], fov: 37 }; return naSala(c, cam, <><OSofa /><Deitado p={NS} inc={0.2} rz={0.45} k={K} t={c.tt} cam={cam.p} q={2000} at={(v) => seq(v, [[0, [FINGE, DEITA, { ny: -0.6, mc: 0 }]], [f, [{ mc: 0.95, mw: 0.6, b0: 0.12, b1: 0.12 }], 0.18], [f + 0.7, [{ mc: 0.45, b0: -0.12, b1: -0.12 }], 0.2]] as any)} /></>, { foco: [-0.5, 0.76, -0.95], faixa: 0.5, boke: 2 }); };
/** nem cabe mais: do alto, o sofá e o que sobra dele */
const p20c = (c: Ctx): Saida => { const v = c.tt, cam: Cam = { p: [0.1, 2.25, 0.55 - 0.05 * v], l: [0.05, 0.6, -0.95], fov: 42 }, e = sm(1.5, 1.8, v) * (1 - sm(2.5, 2.8, v)); return naSala(c, cam, <><OSofa /><Deitado p={[NS[0] - 0.1 * e, NS[1], NS[2]]} inc={0.2} rz={0.4} k={K} t={v} cam={cam.p} q={1500} at={(u) => ({ ...seq(u, [[0, [FINGE, DEITA, { ny: -0.4 }]], [1.5, [{ mc: -0.1 }], 0.2], [2.7, [{ mc: 0.4 }], 0.2]] as any), f0: [0.08, 0.1 + 0.25 * e, 0.22 + 0.2 * e], f1: [0.08, 0.02 + 0.2 * e, 0.1 + 0.2 * e] })} /></>, { foco: [-0.2, 0.75, -0.95], faixa: 1.6 }); };
/** a 02e: um braço, o outro, e as costas estalam. O olho dele abre; ela não desiste */
const JUNTO: V3 = [0.24, 0, -0.4];
const p20c2 = (c: Ctx): Saida => { const z = fala("20c", 1) - 0.1, a = dito("20c", "um") - z, b = dito("20c", "outro") - z, f = dito("20c", "estalam") - z, tt = c.tt, cam: Cam = { p: [-1.0, 1.3, 0.98], l: [-0.2, 0.92, -0.75], fov: 40 }, est = sm(f, f + 0.08, tt), sobe = 0.1 * sm(f - 0.7, f - 0.05, tt) * (1 - 0.7 * est) + 0.07 * sm(f + 0.55, f + 1.0, tt);
  return naSala(c, cam, <><OSofa /><Mae at={(u) => ({ p: seq(u, [[0, [F.sorriso, { ag: 0.32, pit: 0.42, np: 0.2, gy: -0.6, m0: [0.2, -0.5, 0.5], m1: [0.2, -0.5, 0.5], h0: "aberta", h1: "aberta" }]], [f - 0.75, [F.forca, { line: 0, ag: 0.26, pit: 0.36, np: 0.18, gy: -0.6 }], 0.3], [f + 0.02, [F.dor, { cp: -0.28, pit: 0.24, np: -0.25, tears: 0 }], 0.08], [f + 0.5, [F.determinado, { pit: 0.34, ag: 0.24, np: 0.12, gy: -0.5 }], 0.2]] as any), w: { pos: JUNTO, ry: PI + 1.1, w0: [[-0.26, 0.62 + sobe, -0.9], sm(a - 0.3, a + 0.15, u)], w1: [[0.22, 0.6 + sobe, -0.92], sm(b - 0.35, b + 0.1, u)] } })} t={tt} t0={0} cam={cam.p} q={1300} seed={2} />
    <Deitado p={[NS[0] - 0.12, NS[1] + sobe, NS[2]]} inc={0.2} rz={0.3} k={K} t={tt} cam={cam.p} q={1300} at={(u) => seq(u, [[0, [FINGE, DEITA, { ny: -0.75 }]], [f, [F.espanto, { mo: 0.05, gx: 0.4 }], 0.06], [f + 0.55, [F.murcha, { gx: 0.3 }], 0.2]] as any)} /></>, { foco: [-0.4, 0.85, -0.8], faixa: 1.4, tremor: tremor(tt, [[f, 0.02]]) }); };

// ---------------- o corredor, de volta
/** ela vem abraçada nele, por trás; ele, de olho fechado, na pontinha do pé. `pes` = altura dos pés (0 = na pontinha, no chão); `fase` do passo */
const passo = (f: number, k = 1) => ({ f0: [0.02, Math.max(0, 0.07 * Math.sin(f)) * k, 0.15 * Math.cos(f) * k] as V3, f1: [0.02, Math.max(0, -0.07 * Math.sin(f)) * k, -0.15 * Math.cos(f) * k] as V3 });
export const Abraco: React.FC<{ z: number; t: number; cam: V3; fase: number; pes?: number; cara?: any; mae?: any; q?: number; x?: number; ry?: number }> = ({ z, t, cam, fase, pes = 0, cara = {}, mae = {}, q = 1300, x = 0, ry = 0 }) => { const by = 0.012 * Math.abs(Math.sin(fase)), y0 = 0.05 + pes + by; return <group position={[x, 0, z]} rotation={[0, ry, 0]}>
  <Mae at={() => ({ p: P0({ ...TURNO.anda(fase), ...F.sorriso, np: 0.05, nr: -0.16, gy: 0, cp: 0.02, bags: 0.5, h0: "aberta", h1: "aberta", ...mae }), w: { pos: [-0.12, by, 0], ry: 0.12, w0: [[-0.06, 0.6 + y0, 0.55], 1], w1: [[0.26, 0.5 + y0, 0.54], 1] } })} t={t} t0={0} cam={cam} q={q} seed={2} />
  <Vivo d={HP} at={() => ({ p: P0({ ...FINGE, mc: 0.9, np: -0.12, nr: 0.3, ny: 0.12, tu: 2.1, pit: -0.1, ...passo(fase, pes > 0.02 ? 0 : 0.6), p0: 0.75, p1: 0.75, m0: [0.18, -0.35, 0.42], m1: [0.18, -0.42, 0.42], h0: "solta", h1: "solta", ...cara }), w: { pos: [0.13, y0, 0.4], ry: -0.06, k: 0.54 } })} t={t} t0={0} cam={cam} q={q} seed={1} /></group>; };
/** só os pés: a meia desce, a ponta encosta, a tábua cede */
const p20d = (c: Ctx): Saida => { const e = dito("20d", "encosta"), v = c.tt, pes = 0.13 * (1 - ease("sm", cl((v - e + 0.1) / 1.0))), an = 0.32 * Math.max(0, v - 0), z = 4.6 + 0.35 * v, cam: Cam = { p: [0.24, 0.2, z + 1.75], l: [0.04, 0.14, z + 0.25], fov: 29 }; void an; return noCorredor(c, cam, <Abraco z={z} t={v} cam={cam.p} fase={z * 5.4} pes={pes} q={1500} />, { foco: [0.03, 0.08, z + 0.35], faixa: 0.5, boke: 1.8 }); };
const p20e = (c: Ctx): Saida => { const z = 3.5 + 0.55 * c.tt; return noCorredor(c, CAM_CORREDOR, <Abraco z={z} t={c.tt} cam={CAM_CORREDOR.p} fase={z * 5.4} />, { foco: [0, 0.9, z + 0.3], faixa: 1.6 }); };
/** ela não olha para baixo: ela sabe */
const p20f = (c: Ctx): Saida => { const v = c.tt, z = 4.3 + 0.3 * v, cam: Cam = { p: [0.42, 1.24, z + 1.75], l: [0.02, 1.23, z + 0.1], fov: 31 }; return noCorredor(c, cam, <Abraco z={z} t={v} cam={cam.p} fase={z * 5.4} q={2000} mae={P0({ ...(v < 0.7 ? {} : { mc: 0.8 }), o0: 0.75, o1: 0.75, gy: v < 0.6 ? 0 : 0.35, a0: 0.45, a1: 0.45, np: -0.04 })} />, { foco: [0, 1.2, z + 0.2], faixa: 0.8, boke: 1.6 }); };
/** a porta do quarto está ali; ela passa por ela e dá mais uma volta */
const p20f2 = (c: Ctx): Saida => { const u = c.tt, a = ease("io", cl((u - 0.6) / 2.6)), z = mix(4.15, 4.4, sm(0, 1.4, u)), ry = PI * 0.98 * a, zz = z - 0.3 * sm(2.6, 3.6, u); return noCorredor(c, CAM_CORREDOR, <Abraco z={zz} x={0.1 * Math.sin(a * PI)} ry={ry} t={u} cam={CAM_CORREDOR.p} fase={5.4 * (0.35 * u + 1.2 * a)} />, { foco: [0, 0.9, zz], faixa: 1.8 }); };
/** no quintal, o Quase abre um olho, vê os pés, e fecha */
const p20f3 = (c: Ctx): SaidaC => { const u = c.tt, ab = sm(0.5, 0.95, u) * (1 - sm(1.9, 2.5, u)), cam: Cam = { p: [3.3, 2.5, 10.4], l: [0.7, 2.55, 4.6], fov: 34 }; return quintal(cam, <Quase p={[0, 0, 0]} ry={0} s={TAM(1000)} t={c.t} pose="deita" f={{ sorri: mix(0.5, 1, sm(1.5, 2.2, u)), palp: 1 - ab, gx: 0.6, gy: -0.3 }} cab={[0.06, 0.12, 0]} rabo={u > 2 ? 0.25 : 0} topete={0.2} gasta={1} />, { foco: [1.2, 2.6, 6], faixa: 3, boke: 1, acesa: 0.7 }); };
export const CENA20: Plano13[] = cena([["20a", p20a, noite], ["20a.2", p20a2, { em: dito("20a", "o", 1) - 0.1 }], ["20b", p20b], ["20b.2", p20b2, { em: dito("20b", "dorme", 1) }], ["20c", p20c], ["20c.2", p20c2, { em: fala("20c", 1) - 0.1 }], ["20d", p20d], ["20e", p20e], ["20f", p20f], ["20f.2", p20f2, { em: dito("20f", "e") - 0.1 }], ["20f.3", p20f3, { ...noite, em: dito("20f", "demora") + 2.4 }]]);
