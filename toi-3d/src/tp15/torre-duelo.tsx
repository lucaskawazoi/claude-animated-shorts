// A QUEDA DE BRAÇO COM A TORRE (cenas 14 a 16): o mesmo desenho do jantar e do pátio, girado um quarto de volta. A lente olha a mesa de lado: ele à ESQUERDA, cotovelo no tabuleiro, antebraço em pé; a torre entra pela DIREITA e a mão dela é o peitoril.
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { Copias, geo } from "../pecas/formas";
import * as THREE from "three";
import { HEROI } from "../elenco/gente";
import { AvoE } from "../elenco/objetos-adultos";
import { Xicara } from "../pecas/comida/servir";
import { GEO, TM, Traco } from "../v4/malha";
import { F } from "../v4/atuar";
import type { PoseP, World } from "../v4/atuar";
import { PI, cl, mix, rnd, sm, type V3 } from "../v4/num";
import { GatoDorme } from "./coisas";
import { VO, XICARA, type Joga } from "./familia";
import { C2, atP } from "./duelo-patio";
import { FRENTE, JANELA15, MESA15, PAT, RAIZ_P, TAMPO_P, TOMBO, naTorre, noPatio } from "./patio";
import { AVO } from "../elenco/gente";
import { NaMao } from "../pecas/arte";
import { Eu, FORCA, P0, SENTA, maoDe, punho, type At, type Cam, type Ctx } from "./util";

/** do desenho do pátio (direita = +x, lente em +z) para este (direita = a torre, −z; lente em +x) */
export const gira = (p: V3): V3 => [p[2], p[1], -p[0]];
/** a C2 girada: `z` chega perto, `dx` anda para o lado da torre */
export const C2G = (z = 0, dx = 0, o: Partial<Cam> = {}): Cam => { const k = C2(z, dx, o); return { ...k, p: gira(k.p), l: gira(k.l) }; };
const OL: V3 = [-0.17, TAMPO_P, 0.2];
/** o ponto do tampo onde fica o cotovelo da queda, no mundo do pátio */
export const OT: V3 = gira(OL);
export const BANCO_T: V3 = [0.02, 0, 0.86];
type J = Joga & { pega?: number; /** o que mais mudar no corpo (mundo do pátio) */ w?: any };
const giraW = (w: any): World => { const o = { ...w, pos: gira(w.pos), ry: w.ry + PI / 2 }; for (const k of ["w0", "w1", "wf0", "wf1"]) if (w[k]) o[k] = [gira(w[k][0]), w[k][1]]; return o; };
/** ele segurando a torre. `cai` −1..1 como nas outras quedas (−1 = ele deitado no pano, 1 = ele ganhou). `outra` já no mundo do pátio */
export const atT = (cai: number, j: J = {}): At => { const { outra, w: mais, ...r } = j, at = atP(-1, cai, { ...r, pose: { ...r.pose } }, OL); return (t) => { const s = at(t) as any, w = giraW(s.w) as any; w.w0 = [outra ?? BOLSO, 1]; w.pl0 = outra ? [-0.6, -1, 0] : [-1, -0.6, -0.4]; w.al0 = outra ? 1.1 : 0.9; Object.assign(w, mais); const g = (j.pega ?? 1) >= 0.9; return { p: { ...s.p, f0: SENTA.f0, f1: SENTA.f1, pit: 0.3, h0: outra ? s.p.h0 : "punho", h1: g ? "punho" : "aberta" }, w }; }; };
/** a mão que fica no bolso: o lado da lente */
export const BOLSO: V3 = [0.17, 0.79, 0.66];
export const maoT = (cai: number, j: J, i: 0 | 1, dy = 0): V3 => maoDe(HEROI, atT(cai, j)(0) as any, i, dy);
/** onde está a mão da força, no mundo do pátio */
export const punhoT = (cai = 0): V3 => gira(punho(OL, cai));
export const EleT: React.FC<{ c: Ctx; cam: Cam; cai?: number; j?: J; forca?: number }> = ({ c, cam, cai = 0, j = {}, forca = 1 }) => <Eu d={HEROI} c={c} cam={cam} seed={1} at={atT(cai, { ...j, pose: { ...FORCA(c.tt, forca), h0: "punho", ...j.pose } })} />;

/** a mão da torre dentro da dele, como a da avó: os três dedos dobram pela ponta do peitoril, do lado da lente, e o polegar passa por cima. `cai` = tombo da torre 0..1 */
export const DedosT: React.FC<{ cai?: number; s?: number; c?: string }> = ({ cai = 1, s = 1, c = "#fff4ea" }) => { const a = TOMBO * cai, x = JANELA15.x - 152.2 + (JANELA15.w + 0.28) / 2 + 0.012, q = (dentro: number, alto: number): V3 => naTorre(x, JANELA15.peitoril + alto, a, JANELA15.fora - dentro); return <NaMao><Traco.Provider value={0.0085 * s}><group>{[-1, 0, 1].map((i) => <TM key={i} geo={GEO.capo} c={c} mk="skin" p={q(0.016 - 0.008 * Math.abs(i), i * 0.045 - 0.012)} r={[a - 0.05 * i + PI / 2, 0, 0.1]} s={[0.05, 0.066 - 0.004 * Math.abs(i), 0.044]} />)}<TM geo={GEO.capo} c={c} mk="skin" p={[x - 0.045, ...(q(0.0, 0.088).slice(1) as [number, number])]} r={[a + PI / 2, 0, -0.5]} s={[0.046, 0.054, 0.042]} /></group></Traco.Provider></NaMao>; };
/** o gato largado no antebraço, junto do cotovelo */
export const GatoT: React.FC<{ t: number; s?: number } & Partial<React.ComponentProps<typeof GatoDorme>>> = ({ t, s = 0.17, ...r }) => <GatoDorme p={[0.2, TAMPO_P + 0.1, 0.4]} r={[0, PI / 2, 0]} s={s} t={t} {...r} />;
/** a avó no banco dela, atrás dele, de xícara na mão */
export const BANCO_VO: V3 = [0.12, 0, 1.62];
const XV: V3 = [0.5, TAMPO_P + 0.22, 1.34];
export const atVo = (pose: PoseP = {}, m: V3 = XV, o: any = {}): At => () => ({ p: P0(F.neutro, SENTA, VO, pose), w: { pos: [BANCO_VO[0], RAIZ_P - 0.1, BANCO_VO[2]], ry: PI - 0.75, w0: [m, 1], ...o } as any });
export const AvoT: React.FC<{ c: Ctx; cam: Cam; at?: At; semXicara?: boolean }> = ({ c, cam, at = atVo(), semXicara }) => { const m = maoDe(AVO, at(c.tt) as any, 0, 0.02); return <><AvoE at={at} t={c.tt} t0={0} cam={cam.p} q={1300} seed={3} />{semXicara ? null : <Xicara p={[m[0] + 0.02, m[1] - 0.05, m[2] - 0.06]} ry={PI / 2} s={1.15} pires={false} c={XICARA} t={c.t} fumaca />}</>; };
/** onde o corpo da Duda fica na janela tombada: em pé no peitoril de dentro */
export const JANELA_T: V3 = [0, 1.05, 0.05];

/** a cidade sem a torre dela, sem o portão azul do pé da torre (que ficaria no meio do quadro) */
export const PATT = { ...PAT, deixas: { "portao-escola.some": -1 } };
/** areia fina que cai da parede, em cima da mesa: `k` 0..1 = quanta; `ritmo` = pulsos por segundo, iguais aos do tremor */
export const Areia: React.FC<{ t: number; k?: number; ritmo?: number; x?: [number, number]; z?: [number, number]; n?: number }> = ({ t, k = 1, ritmo = 0, x = [-0.35, 0.42], z = [0.0, 0.7], n = 90 }) => { if (k < 0.02) return null; const L: [V3, V3, number, string][] = []; for (let i = 0; i < n * k; i++) { const d = 0.55 + 0.2 * rnd(i * 3.7), f = (t / d + rnd(i * 1.9)) % 1, qual = Math.floor(t / d + rnd(i * 1.9)), nasce = (qual - rnd(i * 1.9)) * d; if (ritmo && Math.sin(nasce * ritmo * 6.283) < 0.1) continue; const zz = mix(z[0], z[1], rnd(i * 5.3 + qual)), h = -0.05 + (zz + 1.28) / Math.tan(TOMBO) - 0.02, y = h - 2.6 * f * f - 0.25 * f; if (y < 0.05) continue; L.push([[mix(x[0], x[1], rnd(i * 7.7 + qual)) + 0.02 * Math.sin(t * 5 + i), y, zz], [t * 3 + i, i, 0], 0.5 + 0.9 * rnd(i * 2.2), ["#fff0cf", "#e8c792", "#d9b47c"][i % 3]]); } return L.length ? <Copias geo={geo("tp15-grao", () => new THREE.IcosahedronGeometry(0.008, 0))} ms={L} m="tijolo" /> : null; };
/** um plano na mesa com a torre em cima. `cai` = tombo (1 = na mão dele), `treme` 0..1 */
export const naMesa = (c: Ctx, cam: Cam, nos: React.ReactNode, o: any = {}): SaidaC => { const { cai = 1, treme = 0, janela = 0, bancos = [BANCO_T], areia = 0, ritmo = 0, torre, ...r } = o; return noPatio(c, cam, <>{nos}<Areia t={c.t} k={areia} ritmo={ritmo} /></>, { chao: 1, bancos, torre: { racha: 1, cai, janela, treme: 0.0035 * treme * (Math.sin(c.t * 37) + Math.sin(c.t * 53)), ...torre }, foco: [0.1, 1.05, 0.55], faixa: 2, boke: 0.8, ...r }); };
/** batida: a lente pula `f` metros no segundo `em` e assenta */
export const bate = (cam: Cam, u: number, L: [number, number][]): Cam => { let y = 0; for (const [em, f] of L) { const q = u - em; if (q >= 0 && q < 0.8) y += f * Math.exp(-q * 7) * Math.cos(q * 46); } return { ...cam, p: [cam.p[0], cam.p[1] + y, cam.p[2]], l: [cam.l[0], cam.l[1] + y * 0.7, cam.l[2]] }; };
/** poeira que corre pelo chão em anel */
export const anel = (u: number, r = 2.2): V3[] => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283 + 0.3; return [r * cl(u / 0.9) * Math.cos(a), 0.1, 0.4 + r * cl(u / 0.9) * Math.sin(a)] as V3; });
void sm;
/** do pátio para dentro da torre tombada: o que é filho da `Torre15` mora em coordenada de torre EM PÉ no mundo */
export const naTorreEmPe = (p: V3, cai = 1): V3 => { const a = -TOMBO * cai, y = p[1] + 0.05, z = p[2] - FRENTE; return [p[0] + MESA15[0], y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a) + FRENTE + MESA15[2]]; };
