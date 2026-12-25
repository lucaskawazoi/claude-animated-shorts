// 16 · Descida da serra: as mãos vazias, o morro que anda, os trezentos e doze atrás dele. Zero em SERRA (coisas17): +z desce para a cidade, −z sobe. ESBOÇO
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { PI, V3, cl, ease, kf3, mix, sm } from "../v4/num";
import { both, loc } from "../v4/util-l2";
import { Poeira, tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { DUDA, HEROI } from "../elenco/gente";
import { VOCE } from "../elenco/heroi";
import { FILA } from "../elenco/duda";
import { CaoMorro } from "../pecas/cachorro/morro";
import { Quase } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { seco } from "./capa";
import { Fig, Gente, diz } from "./coisas04";
import { ArvoreVaso } from "./coisas07";
import { Saco } from "./coisas11";
import { MIL } from "./cena13";
import { NA_SERRA, Trezentos, ch, naSerra, no } from "./coisas17";
import { Plano13, cena, dito, fala } from "./util";

const CAI: PoseP = both(M.baixo, "solta"), PC = PI;
/** as pernas de quem anda, com o resto da pose por cima */
const pernas = (J: typeof VOCE, x: number): PoseP => { const { m0, m1, h0, h1, np, ny, nr, tu, gx, gy, cp, sh, ...r } = J.anda(x * J.passo) as any; void [m0, m1, h0, h1, np, ny, nr, tu, gx, gy, cp, sh]; return r; };
type QF = Partial<Fig> & { v?: number; z0?: number };
/** ele desce a `v` m/s a partir de `z0` */
const eu = (x: number, ks: any[], { v = 0, z0 = 0, ...o }: QF = {}): Fig => ({ d: HEROI, p: (u: number) => no(x, z0 + v * u), ry: 0, ks: (u: number) => ({ ...seq(u, ks), ...(v ? pernas(VOCE, z0 + v * u) : {}) }), q: 1300, seed: 1, ...o });
const duda = (x: number, ks: any[], { v = 0, z0 = 0, ...o }: QF = {}): Fig => ({ d: DUDA, p: (u: number) => no(x, z0 + v * u), ry: 0, ks: (u: number) => ({ ...seq(u, ks), ...(v ? pernas(FILA as any, z0 + v * u + 0.2) : {}) }), q: 1200, seed: 2, ...o });
/** o saco no colo, do jeito do colo: um braço embaixo, o outro atrás, a boca do saco no ombro */
const NO_COLO: PoseP = { m0: [-0.3, -0.5, 0.52], m1: [-0.26, -0.08, 0.6], h0: "aberta", h1: "aberta", cp: -0.05 }, SM = 0.86, SS = 0.8, /** altura do fundo do saco: a boca dele fica abaixo do queixo */ SY = 0.15;
const maosSaco = (p: V3, ry: number, k = 1) => ({ w0: [loc(p[0], p[2], ry, [0.08, p[1] + SY + 0.04, 0.44]), k] as [V3, number], w1: [loc(p[0], p[2], ry, [-0.06, p[1] + SY + 0.44, 0.33]), k] as [V3, number] });
const SacoColo: React.FC<{ p: V3; ry?: number; r?: number }> = ({ p, ry = 0, r = 0 }) => { const q = loc(p[0], p[2], ry, [0.02, p[1] + SY, 0.25]); return <Saco p={q} r={[-0.1, ry, 0.14 + r]} s={SS} murcho={SM} />; };

// ---------------- 16a · os braços vazios ----------------
const p16a = (c: Ctx): SaidaC => { const u = c.tt, v = 0.85, z = -1.5 + v * u, cam: Cam = { p: [mix(1.5, 1.0, cl(u / 3)), ch(0, z - 3.6) + 2.0, z - 3.9], l: [-0.4, ch(0, z) - 1.0, z + 7], fov: 45 };
  return naSerra(cam, <><Gente t={u} cam={cam.p} L={[eu(-0.35, [[0, [F.murcha, CAI, { np: 0.16, sh: -0.3 }]], [1.6, [F.murcha, both([0.1, -0.7, 0.45], "aberta"), { np: 0.24, sh: -0.2 }], 0.35], [2.4, [CAI], 0.3]], { v, z0: -1.5 }), duda(0.5, [[0, [F.neutro, { m1: [0.05, 0.12, 0.15], h1: "punho", m0: M.baixo }]], [1.7, [F.neutro, { ny: -0.65, gx: -0.7 }], 0.3]], { v, z0: -1.4 })]} /><Saco p={loc(0.5, z + 0.1, 0, [0.12, ch(0.5, z) + 0.42, -0.3])} r={[-0.25, 0, -0.3]} s={SS} murcho={SM} /></>, { foco: [0, ch(0, z) + 1, z], faixa: 7, boke: 0.7, ar: 0.4, sombra: { p: [0, ch(0, z), z], r: 6 } }); };
/** bolso; costas; cruza; descruza */
const p16a2 = (c: Ctx): SaidaC => { const u = c.tt, v = 0.62, z = 1.2 + v * u, cam: Cam = { p: [0.55, ch(0, z + 3.3) + 1.25, z + 3.5], l: [0.06, ch(0, z) + 0.83, z], fov: 33 }, m = [0.12, 0.95, 1.75, 2.5];
  return naSerra(cam, <><Gente t={u} cam={cam.p} L={[eu(-0.3, [[0, [F.murcha, CAI, { np: 0.12 }]], [m[0], [F.neutro, { m0: [0.2, -0.76, 0.26], m1: [0.2, -0.76, 0.26], h0: "punho", h1: "punho", e0: 0.4, e1: 0.4, sh: 0.35, np: 0.05, gy: -0.5 }], 0.25], [m[1], [F.neutro, both(M.tras, "solta"), { e0: 0, e1: 0, sh: 0, cp: -0.12, np: -0.06, gy: 0.2, gx: -0.3 }], 0.28], [m[2], [F.desconfia, B.cruz, { cp: 0.02, np: 0.08, gx: 0, gy: -0.3 }], 0.28], [m[3], [F.vergonha, both([0.34, -0.55, 0.42], "aberta"), { np: 0.14, sh: 0.45, blush: 0.3, gy: -0.7, gx: 0 }], 0.26]], { v, z0: 1.2, q: 1600 }),
    duda(0.5, [[0, [F.neutro, { m0: [0.05, 0.12, 0.15], h0: "punho", m1: M.baixo, ny: -0.2 }]], [0.5, [F.neutro, { ny: -0.55, gx: -0.7, gy: -0.3 }], 0.25], [1.9, [F.desconfia, { ny: -0.6, gx: -0.7, gy: 0.1 }], 0.25], [2.75, [F.sagaz, { ny: -0.2, gx: -0.5 }], 0.25]], { v, z0: 1.05 })]} /><Saco p={loc(0.5, z - 0.15, 0, [-0.12, ch(0.5, z) + 0.42, -0.3])} r={[-0.25, 0, 0.3]} s={SS} murcho={SM} /></>, { foco: [0, ch(0, z) + 0.9, z + 0.1], faixa: 1.8, boke: 1.3, sombra: { p: [0, ch(0, z), z], r: 5 } }); };

// ---------------- 16b · segura para mim? ----------------
const Z2 = 4.4, PE: V3 = no(-0.3, Z2), PD: V3 = no(0.42, Z2 + 0.05), RE = 0.35, RD = -0.55;
const p16b = (c: Ctx): SaidaC => { const u = c.tt, e = ease("io", cl((u - 0.5) / 0.95)), cam: Cam = { p: [0.35, PE[1] + 0.95, Z2 + 3.6], l: [0.05, PE[1] + 0.78, Z2], fov: 34 }, A = loc(PD[0], PD[2], RD, [0.1, PD[1] + 0.34, 0.36]), Q = loc(PE[0], PE[2], RE, [0.02, PE[1] + SY, 0.25]), s: V3 = [mix(A[0], Q[0], e), mix(A[1], Q[1], e) + 0.1 * Math.sin(e * PI), mix(A[2], Q[2], e) + 0.08 * Math.sin(e * PI)], larga = 1 - sm(1.55, 1.85, u), pega = sm(0.95, 1.35, u);
  return naSerra(cam, <><Gente t={u} cam={cam.p} L={[eu(PE[0], [[0, [F.vergonha, both([0.34, -0.55, 0.42], "aberta"), { np: 0.12, blush: 0.2, sh: 0.3 }]], [0.7, [F.espanto, { ny: 0.45, gx: 0.6, mo: 0.06, blush: 0, sh: 0.2 }], 0.16], [1.35, [F.neutro, NO_COLO, { np: 0.26, gy: -0.8, ny: 0.05, gx: 0.1, sh: 0 }], 0.3]], { z0: Z2, ry: RE, w: maosSaco(PE, RE, 1) && ((v: number) => maosSaco(PE, RE, 0.001 + sm(0.95, 1.35, v))), q: 1600 }),
    duda(PD[0], [[0, [F.determinado, { np: 0.05, gy: -0.2, h0: "aberta", h1: "aberta" }]], [1.75, [F.sorriso, CAI, { np: -0.02, gy: 0.1, mc: 0.4 }], 0.3]], { z0: Z2 + 0.05, ry: RD, w: { w0: [[s[0] + 0.12, s[1] + 0.12, s[2] - 0.02], 0.001 + larga], w1: [[s[0] + 0.1, s[1] + 0.36, s[2] + 0.12], 0.001 + larga] }, q: 1500 })]} /><Saco p={s} r={[-0.1, mix(RD, RE, e), mix(-0.05, 0.14, e)]} s={SS} murcho={SM} /></>, { foco: [0, PE[1] + 0.85, Z2 + 0.2], faixa: 1.4, boke: 1.3, sombra: { p: PE, r: 4 }, tremor: [0, -0.004 * pega * Math.sin(u * 20) * (1 - sm(1.4, 1.7, u)), 0] }); };
/** «ajuda um pouco»: o queixo acha o lugar onde ficava a cabeça dele */
const p16b2 = (c: Ctx): SaidaC => { const u = c.tt, f = dito("16b", "segura") - 0.1, a = dito("16b", "ajuda") - f, cam: Cam = { p: [0.42 - 0.05 * u, PE[1] + 1.05, Z2 + 2.35], l: [-0.02, PE[1] + 0.95, Z2 + 0.05], fov: 31 };
  return naSerra(cam, <><Gente t={u} cam={cam.p} L={[eu(PE[0], [[0, [F.neutro, NO_COLO, { np: 0.22, gy: -0.7, ny: 0.05 }]], [0.75, [F.neutro, NO_COLO, { np: 0.02, gy: 0, ny: 0.4, gx: 0.6 }], 0.25], [a, [F.sorriso, NO_COLO, { mc: 0.45, np: 0.16, ny: 0.12, nr: 0.2, gx: 0.1, gy: -0.6, o0: 0.35, o1: 0.35, a0: 0.4, a1: 0.4, sh: 0.1 }], 0.45]], { z0: Z2, ry: RE, w: maosSaco(PE, RE), q: 2000 }),
    duda(PD[0], [], { z0: Z2 + 0.05, ry: RD, ks: diz([[0, [F.neutro, CAI, { ny: -0.1, gx: -0.4 }]], [1.25, [F.sagaz, { ny: -0.1, gx: -0.4 }], 0.25], [a + 0.35, [F.sorriso, { mc: 0.4, np: 0.12, gy: -0.6, ny: 0.35, gx: 0.3 }], 0.35]], 0.1, 1.15, 0.8) as any, q: 1800 })]} /><SacoColo p={PE} ry={RE} r={0.04 * sm(a, a + 0.5, u)} /></>, { foco: [-0.05, PE[1] + 1, Z2 + 0.25], faixa: 0.9, boke: 1.6, sombra: { p: PE, r: 4 } }); };

// ---------------- 16c · ele ficou? ----------------
/** o Quase atrás da arvorezinha: na ponta dos pés, uma pata no ar, olhando para outro lado */
const Escondido: React.FC<{ t: number; p: V3; para?: number; cab?: V3; olho?: [number, number]; abana?: number }> = ({ t, p, para = 1, cab = [-0.12, 0.3, 0], olho = [0.7, 0.8], abana = 1 }) => <><Quase p={[p[0], p[1] + 0.1, p[2]]} ry={0.12} s={MIL} t={t} pose="quatro" maos={[null, [0.24, 0.42 + 0.02 * Math.sin(t * 5), 0.62]]} f={{ sorri: 0.5, bico: 0.8, gx: olho[0], gy: olho[1], sb: 0.9, iris: 0.9 }} cab={cab} ore={[-0.4, -0.4]} rabo={abana * (1 - 0.0 * para)} topete={-0.5} gasta={1} /></>;
const ZQ = -13, AQ: V3 = no(0.6, ZQ), VQ: V3 = no(0.9, ZQ + 6.4);
const p16c = (c: Ctx): SaidaC => { const u = c.tt, v = 0.5, z = 5.4 + v * u, f = dito("16c", "ele") - 0.05, y = ch(0, z), PA = no(-0.32, z), cam: Cam = { p: [-0.35, y - 0.35, z + 3.9], l: [0.35, y + 1.38, z], fov: 43 };
  return naSerra(cam, <><Escondido t={c.t} p={no(2.2, z - 17)} abana={0.6} /><ArvoreVaso p={no(2.0, z - 11)} s={0.85} n={2} vasoS={1.5} /><Gente t={u} cam={cam.p} L={[{ ...eu(-0.32, [], { v, z0: 5.4, q: 1700 }), ks: (w: number) => ({ ...diz([[0, [F.determinado, NO_COLO, { la: 0.2, np: 0.02, gy: 0.05, ny: -0.12, gx: -0.2 }]], [f - 0.3, [F.neutro, NO_COLO, { gx: 0.65, ny: 0.05, gy: -0.1 }], 0.25], [f + 1.1, [F.neutro, NO_COLO, { gx: 0.4, gy: 0, ny: -0.05, a0: 0.4, a1: 0.4 }], 0.3]] as any, f, f + 0.75, 0.7)(w), ...pernas(VOCE, 5.4 + v * w) }), w: (w: number) => maosSaco(no(-0.32, 5.4 + v * w), 0) },
    duda(0.5, [[0, [F.neutro, CAI, { ny: -0.25, gx: -0.4 }]], [f + 0.3, [F.neutro, { ny: -0.6, gx: -0.7 }], 0.25], [f + 1.35, [F.neutro, { ny: 0.1, gx: 0.8, gy: 0.2 }], 0.3]], { v, z0: 5.3, q: 1500 })]} /><SacoColo p={PA} /></>, { foco: [0, y + 1, z + 0.1], faixa: 1.6, boke: 1.1, sombra: { p: [0, y, z], r: 5 } }); };
/** o que ela vê: três toneladas atrás de uma arvorezinha */
const p16c2 = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [0.2, ch(0, 7.6) + 1.05, 7.6], l: [0.75, AQ[1] + 2.9, ZQ + 2], fov: 33 }, para = sm(0.45, 0.6, u);
  return naSerra(cam, <><Escondido t={c.t} p={AQ} abana={0.9 * (1 - para)} para={para} cab={[-0.1 - 0.12 * para, mix(0.05, 0.42, para), 0.08 * para]} olho={[mix(-0.1, 0.8, para), mix(-0.3, 0.9, para)]} /><ArvoreVaso p={VQ} r={[0, 0.4, 0.03 * Math.sin(c.t * 2)]} s={0.85} n={2} vasoS={1.5} /></>, { foco: [0.7, AQ[1] + 3, ZQ + 2], faixa: 9, boke: 0.7, sombra: { p: AQ, r: 12 } }); };
/** «quase.» */
const p16c3 = (c: Ctx): SaidaC => { const u = c.tt, z = 7.6, y = ch(0, z), PA = no(-0.4, z), b = dito("16c", "quase") - dito("16c", "olha", 1) - 0.5 + 0.03, cam: Cam = { p: [0.62, y + 1.05, z + 2.3], l: [0.03, y + 0.98, z], fov: 31 };
  return naSerra(cam, <><Gente t={u} cam={cam.p} L={[eu(-0.4, [[0, [F.neutro, NO_COLO, { gx: 0.4, gy: 0, a0: 0.4, a1: 0.4 }]], [b + 0.45, [F.espanto, NO_COLO, { mo: 0.05, gx: 0.15, gy: 0.1 }], 0.16], [b + 1.05, [F.sorriso, NO_COLO, { mc: 0.35, gx: 0, gy: -0.1, tears: 0.15 }], 0.35]], { z0: z, w: maosSaco(PA, 0), q: 1600 }),
    { ...duda(0.4, [], { z0: z, ry: 0.15, q: 2000 }), ks: diz([[0, [F.neutro, CAI, { ny: 0.75, gx: 0.6 }]], [0.04, [F.neutro, { ny: 0.05, gx: 0.05, gy: 0.05, mc: 0 }], 0.24], [b + 0.95, [F.sagaz, { ny: -0.35, gx: -0.7, mc: 0.35 }], 0.25]] as any, b, b + 0.55, 0.6) }]} /><SacoColo p={PA} /></>, { foco: [0.3, y + 1, z + 0.25], faixa: 0.9, boke: 1.6, sombra: { p: [0, y, z], r: 4 } }); };

// ---------------- 16d · só tem um morro ----------------
const Z4 = 8.4, PF: V3 = no(-0.15, Z4), ZM = -10.6, PASSAO = (-3.4 - ZM) / 3;
/** o morro que é ele: olho fechado, árvore em cima, a uma distância `z` */
const Morrinho: React.FC<{ t: number; z: number; x?: number; acorda?: number; f?: any; rabo?: number; arv?: number; children?: React.ReactNode }> = ({ t, z, x = 0.4, acorda = 0, f, rabo = 0, arv = 0.95 }) => <CaoMorro p={no(x, z, -0.12)} ry={0.12} s={MIL} t={t} acorda={acorda} f={f} rabo={rabo}><ArvoreVaso p={[0, 0, 0]} r={[0, 0.5, 0.03 * Math.sin(t * 1.7) + 0.3 * rabo * Math.sin(t * 11)]} s={arv} n={2} vasoS={1.5} /></CaoMorro>;
/** a mesma câmera, três vezes: por cima do ombro dele, a encosta e o que tem nela */
const OMBRO = (c: Ctx, fov = 46): Cam => ({ p: [0.5, PF[1] + 0.48, Z4 + 2.1], l: [0.6 + 0.03 * c.tt, PF[1] + 3.6, Z4 - 6], fov });
const viraPara = (u: number, t: number, d = 0.4) => mix(0, PC, ease("io", cl((u - t) / d)));
const p16d = (c: Ctx): SaidaC => { const u = c.tt, cam = OMBRO(c), ry = (v: number) => mix(0.1, 1.75, ease("io", cl((v - 0.3) / 0.35))) - 1.15 * ease("io", cl((v - 1.3) / 0.35));
  return naSerra(cam, <><Morrinho t={c.t} z={ZM} x={1.5} /><Gente t={u} cam={cam.p} L={[eu(PF[0], [[0, [F.neutro, NO_COLO]], [0.3, [F.desconfia, NO_COLO, { ny: 0.6, gx: 0.9, gy: 0.4, np: -0.12 }], 0.3], [1.32, [F.desconfia, NO_COLO, { ny: -0.15, gx: -0.1, gy: 0, np: 0, nr: 0.16 }], 0.3]], { z0: Z4, ry, w: (v: number) => maosSaco(PF, ry(v)), q: 1200 })]} /><SacoColo p={PF} ry={ry(u)} /></>, { foco: [0.4, 3, -12], faixa: 22, boke: 0.6, sombra: { p: [0, PF[1] + 1, 0], r: 16 } }); };
/** três passos dele; três passos enormes, na pontinha. O compasso é o mesmo */
const PASSO = [0, 1, 2].map((i) => dito("16d", "três") - 1.9 + 0.12 + 0.52 * i), anda3 = (u: number, at = 0) => PASSO.reduce((a, T) => a + ease("io", cl((u - T - at) / 0.36)), 0);
const p16d2 = (c: Ctx): SaidaC => { const u = c.tt, n = anda3(u), g = anda3(u, 0.13), z = Z4 + 0.4 * n, y = ch(-0.15, z), cam: Cam = { p: [-0.75, ch(0, Z4 + 5.6) + 0.55, Z4 + 5.6], l: [0.45, PF[1] + 2.95, Z4 - 2], fov: 47 }, PA: V3 = [-0.15, y, z], zq = ZM + PASSAO * g, k = (g % 1) * PI, lado = Math.floor(g) % 2 ? 1 : -1, cai = PASSO.map((T) => T + 0.42);
  const maos: [V3 | null, V3 | null] = [lado < 0 && g < 2.99 ? [-0.22, 0.1 + 0.34 * Math.sin(k), 0.42 + 0.12 * Math.sin(k)] : null, lado > 0 && g < 2.99 ? [0.22, 0.1 + 0.34 * Math.sin(k), 0.42 + 0.12 * Math.sin(k)] : null];
  return naSerra(cam, <><Quase p={no(1.5, zq, 0.12 + 0.12 * Math.sin(k))} ry={0.05} s={MIL} t={c.t} pose="quatro" passo={[g * PI, 0.45]} maos={maos} f={{ sorri: 0.6, bico: 0.7, gy: -0.5, gx: -0.2, sb: 0.6 }} cab={[0.14, -0.1, 0.05 * lado]} rabo={0.35} ore={[0.35 * Math.sin(k), 0.35 * Math.sin(k)]} gasta={1} topete={0.4} />{cai.map((T, i) => <Poeira key={i} p={no(1.5 + (i % 2 ? 1.1 : -1.1), ZM + 2.9 + PASSAO * i, 0.15)} t={u - T} s={0.9} n={8} c="#dfe9b8" dur={0.6} />)}
    <Gente t={u} cam={cam.p} L={[{ d: HEROI, p: (v: number) => { const q = Z4 + 0.4 * anda3(v); return no(-0.15, q); }, ry: 0, ks: (v: number) => ({ ...seq(v, [[0, [F.determinado, NO_COLO, { la: 0.2 }]], [cai[0] + 0.05, [F.desconfia, NO_COLO, { gx: 0.7, y: 0.02 }], 0.14], [cai[1] + 0.05, [F.espanto, NO_COLO, { gx: 0.75, mo: 0.04 }], 0.14], [cai[2] + 0.05, [F.espanto, NO_COLO, { gx: 0.8, mo: 0.08, sh: 0.4 }], 0.14], [cai[2] + 0.45, [F.desconfia, NO_COLO, { gx: 0.8, sh: 0.1 }], 0.2]]), ...pernas(VOCE, (PI / 9.5) * anda3(v)) }), w: (v: number) => maosSaco(no(-0.15, Z4 + 0.4 * anda3(v)), 0), q: 1500, seed: 1 }]} /><SacoColo p={PA} /></>, { foco: [0, y + 1, z], faixa: 5, boke: 0.9, sombra: { p: [0.5, y, Z4 - 3], r: 12 }, tremor: tremor(u, cai.map((T) => [T, 0.035] as [number, number])) }); };

// ---------------- 16e · e, atrás dele, trezentos e doze ----------------
const Z5 = Z4 + 1.2, PG: V3 = no(-0.15, Z5);
const p16e = (c: Ctx): SaidaC => { const u = c.tt, ry = (v: number) => mix(0.6, 1.8, ease("io", cl((v - 0.2) / 0.3))) - 0.5 * ease("io", cl((v - 1.45) / 0.35)), y0 = PG[1] - PF[1], o = OMBRO(c), cam: Cam = { ...o, p: [o.p[0], o.p[1] + y0, o.p[2] + 1.2], l: [o.l[0] + 0.85, o.l[1] + y0 + 0.65, o.l[2] + 1.2] };
  return naSerra(cam, <><Morrinho t={c.t} z={-3.4} x={1.5} f={{ palp: 1 - 0.0 * u }} /><Gente t={u} cam={cam.p} L={[eu(PG[0], [[0, [F.desconfia, NO_COLO]], [0.2, [F.desconfia, NO_COLO, { ny: 0.6, gx: 0.9, gy: 0.5, np: -0.15 }], 0.25], [0.7, [F.espanto, NO_COLO, { mo: 0.08, cp: -0.12, ny: 0.5, gx: 0.9, gy: 0.5, np: -0.18 }], 0.2], [1.5, [F.desconfia, NO_COLO, { nr: 0.18, ny: 0.05, gx: 0.8, gy: 0.4 }], 0.3]], { z0: Z5, ry, w: (v: number) => maosSaco(PG, ry(v)), q: 1200 })]} /><SacoColo p={PG} ry={ry(u)} /></>, { foco: [1, 2, -2], faixa: 16, boke: 0.6, sombra: { p: [0.5, PG[1] + 1, 2], r: 14 } }); };
/** a câmera sobe por cima do morro: a serra tem o dobro de altura, e uma arvorezinha em cada um */
const p16e2 = (c: Ctx): SaidaC => { const u = c.tt, k = ease("io", cl((u - 0.1) / 2.1)), cam: Cam = { p: kf3(k, [[0, [0.62, PG[1] + 0.55, Z5 + 3.3]], [1, [-2.5, PG[1] + 19, Z5 + 15]]]), l: kf3(k, [[0, [1.0, PG[1] + 7.0, -4]], [1, [2, PG[1] + 19, -46]]]), fov: 48 }, sus = (i: number) => 0.05 * Math.max(0, Math.sin(c.t * 1.3 + i));
  return naSerra(cam, <><Morrinho t={c.t} z={-3.4} x={1.5} /><Trezentos t={c.t} cam={cam.p} vida={(i) => ({ pose: 0, sq: [1 - 0.3 * sus(i), 1 + sus(i)] })} /><Gente t={u} cam={cam.p} L={[eu(PG[0], [[0, [F.espanto, NO_COLO]], [0.9, [F.espanto, NO_COLO, { cp: -0.2, np: -0.3 }], 0.3]], { z0: Z5, ry: PC, w: maosSaco(PG, PC), q: 900 }), duda(0.75, [[0, [F.espanto, CAI, { np: -0.2 }]], [1.2, [F.espanto, both([0.4, -0.4, 0.4], "aberta"), { np: -0.35 }], 0.3]], { z0: Z5 + 0.1, ry: PC, q: 800 })]} /><SacoColo p={PG} ry={PC} /></>, { foco: [0, 6, -20], faixa: 90, boke: 0.5, ar: 0.3, sombra: { p: [0, 2, -14], r: 40 } }); };

// ---------------- 16f · já para casa! ----------------
const p16f = (c: Ctx): SaidaC => { const u = c.tt, q = no(1.5, -3.4), cam: Cam = { p: [q[0] + 1.0, q[1] + 2.0, q[2] + 13.5], l: [q[0] + 2.4, q[1] + 2.5, q[2] + 4], fov: 32 };
  return naSerra(cam, <Morrinho t={c.t} z={-3.4} x={1.5} acorda={0.5 * ease("back", cl((u - 0.35) / 0.25))} f={{ gx: 0.1 - 0.6 * sm(0.85, 1.0, u), gy: 0.1, sorri: 0.8 * sm(0.5, 0.7, u) }} rabo={0.4 * sm(0.9, 1.05, u)} />, { foco: [q[0] + 2.4, q[1] + 2, q[2] + 5], faixa: 6, boke: 1 }); };
const FILEIRA: [any, number, number, number][] = [[RACAS.farofa, -11.5, -20, 5.8], [RACAS.preto, 1.2, -23, 6.2], [RACAS.dalmata, 14, -20.5, 5.6], [RACAS.caramelo, -24, -27, 6.6]];
/** «os outros acharam que podia»: um olho, outro, outro, e a encosta inteira */
const p16f2 = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [mix(-5, 5.5, ease("io", cl(u / 1.7))), ch(0, 0) + 3.0, 1.5], l: [mix(-7, 6.5, ease("io", cl(u / 1.7))), ch(0, -20) + 4.9, -21], fov: 46 };
  return naSerra(cam, <>{FILEIRA.map(([R, x, z, s], i) => { const a = 0.12 + 0.36 * [0, 1, 2, 0.5][i]; return <CaoMorro key={i} p={no(x, z, -0.1)} ry={0.1 - 0.02 * x} s={s} t={c.t + i * 3} raca={R} acorda={0.5 * ease("back", cl((u - a) / 0.2)) + 0.5 * ease("io", cl((u - a - 0.35) / 0.4))} rabo={0.8 * sm(a + 0.4, a + 0.6, u)} f={{ sorri: 0.9, abre: 0.4 * sm(a + 0.5, a + 0.7, u), gx: 0.2 }} seed={i} />; })}<Trezentos t={c.t} cam={cam.p} vida={(i, b) => (b.p[2] > -40 && Math.abs(b.p[0]) < 34 ? null : { pose: ease("io", cl((u - 0.5 - 0.02 * (-b.p[2] - 30) * 0.3 - 0.3 * ((i * 0.37) % 1)) / 0.35)), abana: 0.8, ry: 0.15 * Math.sin(i) - 0.004 * b.p[0] })} /></>, { foco: [0, 5, -18], faixa: 24, boke: 0.8, sombra: { p: [0, 3, -18], r: 24 } }); };
/** a turma sentada na frente dele: o Quase e mais quatro, e a encosta atrás */
const Turma16: React.FC<{ t: number; cam: V3; ore?: number; vira?: number; rabo?: number; np?: number; triste?: number; z?: number }> = ({ t, cam, ore = 0, vira = 0, rabo = 0, np = 0.12, triste = 0 }) => <>{([[undefined, 1.6, -3.4, MIL], ...FILEIRA] as [any, number, number, number][]).map(([R, x, z, s], i) => <Quase key={i} p={no(x, z, -0.1)} ry={(-0.03 * x) * (1 - vira)} s={s} t={t + i * 3} raca={R} pose="senta" rabo={rabo} ore={[ore, ore]} cab={[np * (1 - vira) + 0.1 * vira, mix(0, 0.22 - 0.02 * x, vira), mix(0.16 * Math.sin(i * 2.1), 0, vira)]} f={{ sorri: 0.7 * (1 - triste), abre: 0.25 * (1 - triste), gy: mix(-0.5, 0, vira), gx: mix(-0.1, 0.3, vira), sb: 0.5 }} topete={0.3 + 0.4 * ore} gasta={1} />)}<Trezentos t={t} cam={cam} vida={(i, b) => (b.p[2] > -40 && Math.abs(b.p[0]) < 34 ? null : { pose: 2, abana: rabo * 0.7, ry: mix(0.3 * Math.sin(i * 1.7) - 0.004 * b.p[0], 0, vira) })} /></>;
const PH: V3 = no(-0.2, 9.4), NAO: PoseP = { m0: [0.1, 0.1, 0.95], h0: "aberta", m1: [-0.24, -0.15, 0.6], h1: "aberta" };
const Bronca: React.FC<{ u: number; cam: V3; ks: any; q?: number; ry?: number }> = ({ u, cam, ks, q = 1700, ry = PC }) => <><Gente t={u} cam={cam} L={[{ d: HEROI, p: PH, ry, ks, q, seed: 1, w: { w1: maosSaco(PH, ry).w1 } }, duda(0.85, [[0, [F.espanto, CAI, { np: -0.2, ny: 0.2 }]], [0.6, [F.espanto, { ny: 0.6, gx: 0.5, np: -0.05 }], 0.25]], { z0: 9.7, ry, q: 900 })]} /><SacoColo p={PH} ry={ry} /></>;
/** «Não!», com a voz mais brava dele (que não é muito) */
const p16f3 = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [0.55, ch(0.55, PH[2] - 2.6) + 0.75, PH[2] - 2.6], l: [-0.12, PH[1] + 0.98, PH[2]], fov: 35 }, t0 = 0.12;
  return naSerra(cam, <Bronca u={u} cam={cam.p} ks={diz([[0, [F.determinado, NAO, { m0: [0.2, -0.6, 0.3], cp: 0.05 }]], [t0, [F.bravo, NAO, { line: 0, cp: -0.08, np: -0.06, ag: 0.05 }], 0.14], [0.85, [F.bravo, NAO, { line: 0, mc: -0.3, np: -0.1, gy: 0.3 }], 0.25]] as any, t0, t0 + 0.5, 1.3)} />, { foco: [-0.1, PH[1] + 0.95, PH[2] - 0.2], faixa: 0.9, boke: 1.5, sombra: { p: PH, r: 4 } }); };
/** visto de onde eles veem: cinco cabeças que abaixam, e um menino do tamanho de um biscoito */
const p16f4 = (c: Ctx): SaidaC => { const u = c.tt, ab = ease("io", cl((u - 0.35) / 0.6)), cam: Cam = { p: [-4.6, ch(-4, -9) + 5.6, -9.5], l: [1.25, PH[1] + 1.4, 8.6], fov: 25 };
  return naSerra(cam, <><Turma16 t={c.t} cam={cam.p} np={0.1 + 0.22 * ab} ore={-0.5 * ab} triste={0.6 * ab} rabo={0.8 * (1 - ab)} /><Bronca u={u} cam={cam.p} q={900} ks={diz([[0, [F.bravo, NAO, { line: 0, np: -0.25, gy: 0.5 }]], [0.8, [F.bravo, NAO, { line: 0, cp: -0.12, np: -0.35, gy: 0.7 }], 0.2]] as any, 0.1, 1.2, 0.8)} /></>, { foco: [0, PH[1] + 1, 9], faixa: 12, boke: 0.9, sombra: { p: [0, 0, 5], r: 16 } }); };
/** «já para casa!»: a mão aberta aponta o alto da serra */
const p16f5 = (c: Ctx): SaidaC => { const u = c.tt, t0 = 0.12, cam: Cam = { p: [-1.0, ch(-1.0, PH[2] - 2.9) + 0.7, PH[2] - 2.9], l: [0.08, PH[1] + 1.02, PH[2]], fov: 38 };
  return naSerra(cam, <Bronca u={u} cam={cam.p} ks={diz([[0, [F.bravo, NAO, { line: 0 }]], [t0, [F.grito, { ...NAO, mc: -0.75, ms: 0, m0: [0.45, 0.72, 0.5], o0: 0.75, o1: 0.75, a0: -0.7, a1: -0.7, b0: -0.3, b1: -0.3, la: 0.6, np: -0.14, cp: -0.12 }], 0.16], [t0 + 0.95, [F.bravo, { line: 0, m0: [0.45, 0.72, 0.5], np: -0.1, gy: 0.4 }], 0.2]] as any, t0, t0 + 0.9, 1.4)} />, { foco: [0, PH[1] + 1, PH[2] - 0.2], faixa: 1, boke: 1.4, sombra: { p: PH, r: 4 } }); };
/** silêncio: trezentas e treze orelhas em pé */
const p16f6 = (c: Ctx): SaidaC => { const u = c.tt, o = ease("back", cl((u - 0.12) / 0.22)), cam: Cam = { p: [-1.5, PH[1] + 1.7, 13.5], l: [1.5, ch(0, -10) + 5.6, -12], fov: 47 };
  return naSerra(cam, <Turma16 t={c.t} cam={cam.p} np={mix(0.3, -0.02, o)} ore={mix(-0.5, 1.5, o)} triste={mix(0.6, 0.2, o)} />, { foco: [1, 5, -4], faixa: 26, boke: 0.6, sombra: { p: [0, 3, -12], r: 26 } }); };

// ---------------- 16g · casa é onde está o dono ----------------
const p16g = (c: Ctx): SaidaC => { const u = c.tt, b = dito("16g", "vale"), cam: Cam = { p: [0.2, ch(0.2, PH[2] - 2.3) + 0.8, PH[2] - 2.3], l: [-0.1, PH[1] + 1.0, PH[2]], fov: 33 };
  return naSerra(cam, <Bronca u={u} cam={cam.p} ks={(v: number) => seq(v, [[0, [F.bravo, { ...NAO, line: 0, m0: [0.45, 0.72, 0.5], np: -0.1, gy: 0.3 }]], [b - 0.35, [F.neutro, { ny: 0.35, gx: 0.6, gy: 0.4, np: -0.1 }], 0.25], [b + 0.2, [F.espanto, { mo: 0.06, ny: 0, gx: 0, gy: 0.2, m0: [0.4, 0.35, 0.6] }], 0.2]])} />, { foco: [-0.1, PH[1] + 1, PH[2] - 0.2], faixa: 0.9, boke: 1.5, sombra: { p: PH, r: 4 } }); };
/** os focinhos viram, todos juntos */
const p16g2 = (c: Ctx): SaidaC => { const u = c.tt, v = ease("io", cl((u - 0.45) / 0.45)), cam: Cam = { p: [-21, ch(-12, -12) + 5.2, 1.5], l: [2, ch(0, -14) + 5.6, -14], fov: 42 };
  return naSerra(cam, <Turma16 t={c.t} cam={cam.p} ore={1.1} np={0.05} vira={v} triste={0.2} rabo={0.7 * sm(1.0, 1.2, u)} />, { foco: [0, 6, -10], faixa: 26, boke: 0.6, sombra: { p: [0, 3, -12], r: 26 } }); };
/** por trás das orelhas deles: a cidade. E ele, que acaba de entender */
const p16g3 = (c: Ctx): SaidaC => { const u = c.tt, k = ease("io", cl(u / 1.4)), cam: Cam = { p: [mix(-5, -3.6, k), ch(0, -31) + mix(12.5, 15.5, k), -31], l: [0.5, ch(0, 20) + mix(2, -1, k), 24], fov: 46 }, vira = (v: number) => mix(PC, 0, ease("io", cl((v - 0.9) / 0.5)));
  return naSerra(cam, <><Turma16 t={c.t} cam={cam.p} ore={1.1} np={0.05} vira={1} rabo={sm(0.4, 0.8, u)} /><Bronca u={u} cam={cam.p} q={700} ry={vira(u)} ks={(v: number) => seq(v, [[0, [F.espanto, NO_COLO, { np: -0.2 }]], [1.7, [F.panico, NO_COLO, { cp: -0.1 }], 0.3]])} /></>, { foco: [0, ch(0, 0) + 4, -4], faixa: 60, boke: 0.5, ar: 0.3, sombra: { p: [0, 0, 0], r: 24 } }); };

/** ele entende; atrás dele, cinco focinhos que já sabem o caminho */
const p16g4 = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [0.55, PH[1] + 0.5, PH[2] + 3.9 - 0.2 * u], l: [0.25, PH[1] + 2.7, PH[2] - 2], fov: 50 };
  return naSerra(cam, <><Turma16 t={c.t} cam={cam.p} ore={1.1} np={0.05} vira={1} rabo={1} /><Bronca u={u} cam={cam.p} q={1500} ry={0} ks={(v: number) => seq(v, [[0, [F.espanto, NO_COLO, { ny: 0.1 }]], [0.5, [F.nervoso, seco, NO_COLO, { sh: 0.5, ny: -0.35, gx: -0.7, gy: 0.3 }], 0.2]])} /></>, { foco: [0, PH[1] + 1, PH[2]], faixa: 5, boke: 0.9, sombra: { p: PH, r: 9 } }); };

const O = NA_SERRA, f16 = fala("16f", 1), JA = dito("16f", "já") - 0.12;
export const CENA16: Plano13[] = cena([["16a", p16a, O], ["16a.2", p16a2, { ...O, em: fala("16a", 1) - 0.1 }], ["16b", p16b, O], ["16b.2", p16b2, { ...O, em: dito("16b", "segura") - 0.1 }], ["16c", p16c, O], ["16c.2", p16c2, { ...O, em: dito("16c", "a") - 0.05 }], ["16c.3", p16c3, { ...O, em: dito("16c", "olha", 1) + 0.5 }],
  ["16d", p16d, O], ["16d.2", p16d2, { ...O, em: 1.9 }], ["16e", p16e, O], ["16e.2", p16e2, { ...O, em: dito("16e", "e") - 0.1 }],
  ["16f", p16f, O], ["16f.2", p16f2, { ...O, em: dito("16f", "os") - 0.08 }], ["16f.3", p16f3, { ...O, em: f16 - 0.12 }], ["16f.4", p16f4, { ...O, em: f16 + 1.65 }], ["16f.5", p16f5, { ...O, em: JA }], ["16f.6", p16f6, { ...O, em: JA + 1.2 }],
  ["16g", p16g, O], ["16g.2", p16g2, { ...O, em: fala("16g", 1) - 0.06 }], ["16g.3", p16g3, { ...O, em: dito("16g", "casa") - 0.08 }], ["16g.4", p16g4, { ...O, em: dito("16g", "dono") - 0.05 }]]);
