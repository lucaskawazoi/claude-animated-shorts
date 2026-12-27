// A FAMÍLIA NA MESA: a câmera do jantar (C1), a queda de braço de quem for contra quem for, a mãe que dorme, a Lia com a colher.
import React from "react";
import * as THREE from "three";
import { desenho } from "../v4/malha";
import { AvoE, Mae } from "../elenco/objetos-adultos";
import { AVO, HEROI, LIA, MAE } from "../elenco/gente";
import { F, type Def, type PoseP } from "../v4/atuar";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { Xicara } from "../pecas/comida/servir";
import { ColherFe, GatoDorme } from "./coisas";
import { Aperto, Eu, FORCA, JOGA, P0, Pano, SENTA, TAMPO, joga, maoDe, type At, type Cam, type Ctx } from "./util";

/** onde os dois cotovelos moram: o meio da queda de braço de casa */
export const O1: V3 = [0, TAMPO, -0.32];
/** a câmera do jantar. `z` chega perto (m), `dx` anda para o lado */
export const C1 = (z = 0, dx = 0, o: Partial<Cam> = {}): Cam => ({ p: [0.02 + dx, 0.92, 1.62 - z], l: [dx * 0.6, 0.9, -0.5], fov: 42, ...o });
/** tamanho dele em cada idade: fator em cima do `HEROI.k` */
export const IDADE = (anos: number) => mix(0.62, 1, cl((anos - 3) / 8));
/** raiz de quem senta para o ombro ficar sempre na mesma altura (criança menor = mais livros na cadeira) */
export const raizDe = (f: number, y = 0.11) => y + 0.75 * (1 - f);

export type Joga = { /** "avo", "mae" ou a ficha */ quem?: "avo" | "mae" | Def; /** fator de tamanho (IDADE) */ f?: number; pose?: PoseP; y?: number; dx?: number; dz?: number; /** a outra mão, no mundo */ outra?: V3; /** para onde vai o cotovelo dessa mão (padrão: para baixo). Mão baixa, perto do tampo: aponte para trás, senão o antebraço sobe pela mesa */ plo?: V3; q?: number; seed?: number; x?: Record<string, any>; /** comprimento do braço da força, para quem tem braço curto */ al?: number; /** 0..1 quanto a mão está presa na outra (0 = solta, faz o que a pose disser) */ peso?: number };
export const atDe = (lado: 1 | -1, cai: number, j: Joga, o: V3 = O1): At => { const f = j.f ?? 1, d = j.quem === "avo" ? AVO : j.quem === "mae" ? MAE : (j.quem as Def) ?? HEROI, w = joga(lado, o, cai, j.y ?? (j.quem === "avo" ? -0.05 : j.quem === "mae" ? -0.22 : raizDe(f)), { dx: j.dx, dz: j.dz }) as any; w.k = d.k * f; const m = lado < 0 ? "0" : "1"; if (f !== 1 || j.al) w[lado < 0 ? "al1" : "al0"] = j.al ?? 1.15 / f; if (j.peso !== undefined) w[lado < 0 ? "w1" : "w0"] = [w[lado < 0 ? "w1" : "w0"][0], j.peso]; if (j.outra) { w["w" + m] = [j.outra, 1]; w["pl" + m] = j.plo ?? [lado * 0.6, -1, 0]; } return () => ({ p: P0(F.neutro, JOGA(lado), j.pose ?? {}), w }); };
/** a xícara da avó. Na mão dela por padrão; `treme` 0..1 bate no pires */
export const XICARA = "#ffd9e2";
export const VO: PoseP = { o0: 0, o1: 0, fe: 1, mc: 0.7, mw: 0.45, np: -0.12, ny: 0.1, h0: "pinca" };
/** onde a mão da xícara da avó fica na C1 */
export const MAO_XIC: V3 = [-0.78, TAMPO + 0.2, -0.16];
let covaM: THREE.MeshStandardMaterial | undefined;
/** os dois buracos rasos e lustrosos que duzentos anos de cotovelo gastaram no tampo: um de cada lado do meio */
export const COVAS: V3[] = [[-0.25, TAMPO + 0.0025, -0.36], [0.25, TAMPO + 0.0025, -0.36]];
export const Covas: React.FC = () => { covaM ??= new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 0.12, metalness: 0, polygonOffset: true, polygonOffsetFactor: -3, map: desenho("tp15-cova", 1, 1, 256, (g) => { const G = g as any, d = G.createRadialGradient(0.03, 0.05, 0.02, 0, 0, 0.5); d.addColorStop(0, "rgba(255,196,128,0.95)"); d.addColorStop(0.5, "rgba(214,136,74,0.9)"); d.addColorStop(0.78, "rgba(112,56,26,0.85)"); d.addColorStop(0.9, "rgba(84,40,20,0.45)"); d.addColorStop(1, "rgba(84,40,20,0)"); G.fillStyle = d; G.fillRect(-0.5, -0.5, 1, 1); G.strokeStyle = "rgba(255,240,214,.75)"; G.lineWidth = 0.022; G.lineCap = "round"; G.beginPath(); G.arc(0, 0, 0.33, 0.5, 1.5); G.stroke(); }) }); return <>{COVAS.map((p, i) => <mesh key={i} position={p} rotation={[-PI / 2, 0, 0]} scale={[0.2, 0.15, 1]} material={covaM} renderOrder={1} receiveShadow><planeGeometry args={[1, 1]} /></mesh>)}</>; };
/** A QUEDA DE BRAÇO DE CASA. `cai` −1..1 (1 = quem está à direita perdeu). Por padrão, a avó à esquerda, com a xícara, e ele à direita fazendo força */
export const Duelo: React.FC<{ c: Ctx; cam: Cam; cai: number; /** null = cadeira vazia */ esq?: Joga | null; /** null = ele ainda não sentou */ dir?: Joga | null; /** as duas mãos em volta uma da outra: tamanho, anel e pele de quem fecha por cima */ aperto?: { s?: number; anel?: boolean; c1?: string }; semXicara?: boolean; forca?: number; pano?: string | null; o?: V3; /** se a mão de quem ganha está num ângulo próprio (o tapinha no fim) */ cai2?: number }> = ({ c, cam, cai, cai2 = cai, esq = {}, dir = {}, aperto = {}, semXicara, forca = 1, pano, o = O1 }) => { const so = esq === null || dir === null, E: Joga = { quem: "avo", ...esq }, D: Joga = { ...dir }; const avo = E.quem === "avo"; if (avo) { E.pose = { ...VO, ...E.pose }; E.outra ??= MAO_XIC; } if (D.quem === undefined || D.quem === HEROI) { D.pose = { ...FORCA(c.tt, forca), h1: "aberta", ...D.pose }; D.outra ??= [0.7, TAMPO + 0.03, -0.14]; }
  const ae = atDe(-1, cai2, E, o), ad = atDe(1, cai, D, o), B = (j: Joga, at: At, seed: number) => (j.quem === "avo" ? <AvoE at={at} t={c.tt} t0={0} cam={cam.p} q={j.q ?? 1300} seed={seed} {...j.x} /> : j.quem === "mae" ? <Mae at={at} t={c.tt} t0={0} cam={cam.p} q={j.q ?? 1300} seed={seed} {...j.x} /> : <Eu d={(j.quem as Def) ?? HEROI} at={at} c={c} cam={cam} q={j.q ?? 1300} seed={seed} {...j.x} />), m = avo ? maoDe(AVO, ae(c.tt), 0, 0.02) : null;
  return <><Covas />{esq === null ? null : B(E, ae, E.seed ?? 3)}{dir === null ? null : B(D, ad, D.seed ?? 1)}{so ? null : <Aperto o={o} cai={cai} anel={avo} {...aperto} />}{pano === null ? null : <Pano p={[o[0], TAMPO, o[2] + 0.16]} c={pano} />}{m && !semXicara && esq !== null ? <Xicara p={[m[0] + 0.07, m[1] - 0.05, m[2] + 0.03]} ry={PI} s={1.15} pires={false} c={XICARA} t={c.t} fumaca /> : null}</>; };
/** a Lia na cadeira de livros, com a colher de ferro. `bate` = segundos do plano em que ela bate na mesa; `boca` cheia de pão */
export const LiaConta: React.FC<{ c: Ctx; cam: Cam; bate?: number[]; pose?: PoseP; pos?: V3; ry?: number; boca?: boolean; q?: number }> = ({ c, cam, bate = [], pose = {}, pos = [1.02, 0.28, 0.02], ry = -1.0, boca = true, q = 1300 }) => { const u = c.tt, h = bate.reduce((a, b) => Math.max(a, sm(b - 0.34, b - 0.1, u) * (1 - sm(b - 0.05, b, u))), 0), mast = boca ? 0.5 + 0.5 * Math.sin(u * 9) : 0, m: V3 = [pos[0] - 0.36, TAMPO + 0.06 + 0.34 * h, pos[2] - 0.06], at: At = () => ({ p: P0(F.neutro, SENTA, { mo: 0.05 + 0.1 * mast, mr: 0.8, mw: 0.34, mc: 0.2, b0: 0.4 * h, b1: 0.4 * h, h1: "punho", ny: 0.1, np: 0.05 * mast }, pose), w: { pos, ry, w1: [m, 1], pl1: [0.4, -1, 0] } as any }), k = maoDe(LIA, at(u), 1, 0);
  return <><Eu d={LIA} at={at} c={c} cam={cam} seed={5} q={q} /><ColherFe p={[k[0] - 0.03, k[1] + 0.02, k[2] + 0.02]} r={[0.2, 0, 1.25 - 0.9 * h]} s={1.15} /></>; };
/** a mãe dormindo: "mesa" = testa no tampo · "queixo" = sentada, o queixo na mão · "pe" = em pé */
export const MaeDorme: React.FC<{ c: Ctx; cam: Cam; jeito?: "queixo" | "pe"; pos?: V3; ry?: number; pose?: PoseP; q?: number }> = ({ c, cam, jeito = "queixo", pos = jeito === "pe" ? [-1.3, 0, -1.0] : [-1.12, -0.18, -0.1], ry = jeito === "pe" ? 0.6 : 0.9, pose = {}, q = 1000 }) => { const u = c.tt, b = 0.05 * Math.sin(u * 1.7); return <Mae t={u} t0={0} cam={cam.p} q={q} seed={2} vida={0} a={() => ({ vida: 0, solta: 0.8, bolha: 0.62 + 0.38 * Math.sin(u * 2.2) })} at={() => ({ p: P0(F.dormindo, jeito === "pe" ? { cp: 0.18, np: 0.3 + b, nr: 0.24 + b } : { ...SENTA, cp: 0.3, np: 0.22 + b, nr: 0.3 + b, h0: "punho", h1: "solta" }, pose), w: { pos, ry, ...(jeito === "queixo" ? { w0: [[pos[0] + 0.42, TAMPO + 0.32, pos[2] + 0.16], 0.9] } : {}) } as any })} />; };
/** o gato no antebraço de quem está à direita (o dele), com a mão deitada no pano */
export const GatoNoBraco: React.FC<{ c: Ctx; p?: V3; ry?: number; s?: number }> = ({ c, p = [0.12, TAMPO + 0.1, -0.2], ry = PI + 0.35, s = 0.21 }) => <GatoDorme vira={0.7} p={p} ry={ry} s={s} t={c.t} />;
