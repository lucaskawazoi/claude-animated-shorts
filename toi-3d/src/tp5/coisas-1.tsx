// O que as cenas de rua (1, 5, 10, 18) trazem para a cidade: o saco que voa, o vento com coisas dentro, a banca que tem alface, guarda-chuva e peixe, a bandeja de coxinha, o medalhão.
import { Seg, TM, Cx } from "./prim5";
import React from "react";
import { Coxinha5 } from "./miudo5";
import { Medalhao as MedalhaoNovo } from "../pecas/parque/historia";
import { arte2 } from "../pecas/arte";
import { Alface5, BancaFeira5, PeixeCara5 } from "./feira5";
import * as THREE from "three";
import { GEO, Traco, desenho, toonM } from "../v4/malha";

import { Folhinha } from "../v4/efeitos";
import { Pombo } from "../v4/coisas-l1";
import { PI, V3, cl, mix, ns, rnd, sm } from "../v4/num";
import { ancora } from "../cidade/mapa";
import { CARAS, Cara, Saco } from "./saco";

/** o trecho de calçada da cena 1 e da 5: calçada sul da avenida, em frente à feira. Aqui x = leste, z = sul; a pista vai de z −1,1 a −11 */
export const AV = ancora([-128.6, 0.14, 3.3], 0); // 0,14 = a calçada nova; no zero, os tênis ficavam enterrados
export const FUGIU: Cara = { ...CARAS.torto, vazio: true };
/** o saco solto no vento: `p` = centro, `r` = giro; do tamanho da cabeça dele */
export const SacoVoa: React.FC<{ p: V3; r?: V3; t: number; s?: number; cara?: Cara; sopro?: number; ol?: number; ppu?: number }> = ({ p, r = [0, 0, 0], t, s = 0.56, cara = FUGIU, sopro, ol = 1, ppu = 420 }) => <group position={p} rotation={r} scale={s}><Saco cara={cara} t={t} seed={3} solto sopro={sopro ?? 0.5 + 0.5 * Math.sin(t * 6)} ol={ol} ppu={ppu} /></group>;
const jornalT = () => desenho("folha-jornal", 0.7, 1, 256, (g) => { g.fillStyle = "#f2ead8"; g.fillRect(-0.35, -0.5, 0.7, 1); g.fillStyle = "#4a4458"; g.fillRect(-0.29, -0.44, 0.58, 0.07); for (let i = 0; i < 14; i++) for (const x of [-0.29, 0.02]) { g.fillStyle = "rgba(74,68,88,0.55)"; g.fillRect(x, -0.05 + i * 0.036, 0.27 - 0.08 * rnd(i + x * 10), 0.014); } g.fillStyle = "#b9b2c4"; g.fillRect(-0.29, -0.33, 0.58, 0.23); });
/** o vento: folhas, uma folha de jornal, um chapéu e um guardanapo passam da esquerda para a direita, em volta de `c`; `f` = força */
export const Vento: React.FC<{ c: V3; t: number; n?: number; f?: number; s?: V3; hat?: boolean }> = ({ c, t, n = 16, f = 1, s = [9, 2.6, 4], hat = true }) => (<>
  {Array.from({ length: n }, (_, i) => { const v = (3.4 + 3 * rnd(i)) * f, L = s[0], x = ((((t * v + rnd(i * 7) * L) % L) + L) % L) - L / 2, k = rnd(i * 3), y = c[1] + (k - 0.45) * s[1] + 0.3 * Math.sin(t * 3 + i * 1.7) + 0.1 * x * 0.4, z = c[2] + (rnd(i * 5) - 0.5) * s[2] + 0.2 * Math.sin(t * 2.2 + i); return <Folhinha key={i} p={[c[0] + x, Math.max(0.05, y), z]} t={t * f + i} s={0.1 + 0.08 * rnd(i * 11)} c={["#e8902e", "#8fbf3f", "#f2c23a", "#d9603a", "#5fa84a"][i % 5]} />; })}
  {[0, 1].map((i) => { const L = s[0] * 1.5, x = ((((t * 4.6 * f + i * 5.3) % L) + L) % L) - L / 2; return <mesh key={i} position={[c[0] + x, c[1] + 0.5 * Math.sin(t * 2.1 + i * 3) + 0.4, c[2] - 0.8 + i * 1.3]} rotation={[t * 3 + i, t * 2.2, Math.sin(t * 4)]} material={jM()} castShadow><planeGeometry args={[0.32, 0.45, 6, 6]} /></mesh>; })}
  {hat ? (() => { const L = s[0] * 1.8, x = ((((t * 3.9 * f + 2) % L) + L) % L) - L / 2; return <group position={[c[0] + x, c[1] + 0.9 + 0.35 * Math.sin(t * 2.7), c[2] - 1.2]} rotation={[0.5 * Math.sin(t * 5), t * 4, 0.6]} scale={0.42}><TM geo={GEO.cyl} c="#f0c878" s={[1.1, 0.04, 1.1]} m="palha" /><TM geo={GEO.sph} c="#f0c878" p={[0, 0.12, 0]} s={[0.56, 0.42, 0.56]} m="palha" /><TM geo={GEO.cyl} c="#d9483a" p={[0, 0.06, 0]} s={[0.58, 0.09, 0.58]} noOl /></group>; })() : null}</>);
let jm: THREE.Material | null = null; const jM = () => (jm ??= (() => { const m = toonM("#ffffff", "soft", jornalT()).clone(); (m as THREE.MeshToonMaterial).side = THREE.DoubleSide; return m; })());

/** pé de alface: folhas em três voltas; `lagarta` mora nela */
type AlfaceP = { p: V3; r?: V3; s?: number; t: number; lagarta?: boolean; olha?: [number, number] };
export const Alface: React.FC<AlfaceP> = (p) => (arte2() ? <Alface5 {...p} /> : <AlfaceVelha {...p} />);
const AlfaceVelha: React.FC<AlfaceP> = ({ p, r, s = 1, t, lagarta, olha = [0, 0] }) => (<Traco.Provider value={0.01 * s}><group position={p} rotation={r} scale={s}>{[[9, 0.27, 0.0, 1.0, "#5fae3f"], [7, 0.19, 0.07, 0.86, "#86cc52"], [5, 0.1, 0.12, 0.66, "#b7e57a"]].flatMap(([n, R, y, k, c], v) => Array.from({ length: n as number }, (_, i) => { const a = (i / (n as number)) * 2 * PI + v * 0.4; return <group key={`${v}${i}`} rotation={[0, 0, 0]} position={[Math.cos(a) * (R as number) * 0.62, Math.sin(a) * (R as number) * 0.62, 0.02 + (y as number)]}><TM geo={GEO.sph} c={c as string} r={[0, 0, a + 0.2 * rnd(i + v * 9)]} s={[0.24 * (k as number), 0.2 * (k as number), 0.1]} /><TM geo={GEO.capo} c="#dff3b0" p={[0, 0, 0.05]} r={[0, 0, a + PI / 2]} s={[0.018, 0.14 * (k as number), 0.014]} noOl /></group>; }))}<TM geo={GEO.sph} c="#d6f2a0" p={[0, 0, 0.16]} s={[0.12, 0.12, 0.08]} />
  {lagarta ? <group position={[0.16, 0.15, 0.2]} rotation={[0, 0, 0.35]}>{[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#ffd84a" : "#ff9a3c"} p={[0.055 * i, 0.012 * Math.sin(t * 5 + i * 1.4) + (i === 3 ? 0.05 : 0), 0.01]} s={i === 3 ? 0.085 : 0.07} />)}{[-1, 1].map((k) => <group key={k} position={[0.165 + 0.02 * k, 0.075, 0.045]}><mesh geometry={GEO.sphL} material={toonM("#ffffff")} scale={[0.034, 0.04, 0.02]} /><mesh geometry={GEO.sphL} material={toonM("#17121f")} position={[0.006 * olha[0], 0.006 * olha[1], 0.009]} scale={[0.018, 0.02, 0.012]} /></group>)}</group> : null}</group></Traco.Provider>);
/** peixe de feira, de frente para nós: os olhos ficam onde ficariam os dele. `pisca` 0..1 fecha a pálpebra; `despreza` 0..1 baixa o olhar e entorta a boca */
type PeixeCaraP = { p: V3; r?: V3; s?: number; t: number; pisca?: number; despreza?: number; gx?: number };
export const PeixeCara: React.FC<PeixeCaraP> = (p) => (arte2() ? <PeixeCara5 {...p} /> : <PeixeCaraVelha {...p} />);
const PeixeCaraVelha: React.FC<PeixeCaraP> = ({ p, r, s = 1, t, pisca = 0, despreza = 0, gx = 0 }) => { const g = 0.5 + 0.5 * Math.sin(t * 3.2); return (<Traco.Provider value={0.011 * s}><group position={p} rotation={r} scale={s}>
  <TM geo={GEO.sph} c="#7db9ea" s={[0.86, 0.66, 0.34]} /><TM geo={GEO.sph} c="#e4f3ff" p={[0, -0.13, 0.03]} s={[0.7, 0.4, 0.31]} noOl />
  {[-1, 1].map((k) => <group key={k}><TM geo={GEO.cone} c="#4f97d6" p={[k * 0.5, 0.02 + 0.02 * g, -0.02]} r={[0, 0, k * (-PI / 2 - 0.25 * g)]} s={[0.26, 0.24, 0.05]} />{[0, 1, 2].map((i) => <TM key={i} geo={GEO.capo} c="#4f97d6" p={[k * (0.25 + 0.05 * i), 0.18 - 0.09 * i, 0.12 - 0.02 * i]} r={[0, 0, k * 0.5]} s={[0.012, 0.07, 0.01]} noOl />)}
    <group position={[k * 0.19, 0.09, 0.15]}><TM geo={GEO.sph} c="#ffffff" mk="skin" s={[0.25, 0.27, 0.12]} /><mesh geometry={GEO.sph} material={toonM("#17121f", "skin")} position={[0.03 * gx, -0.045 * despreza, 0.05]} scale={[0.12, 0.13, 0.04]} /><mesh geometry={GEO.sphL} material={toonM("#ffffff", "skin")} position={[0.03 * gx - 0.025, 0.03 - 0.045 * despreza, 0.072]} scale={0.035} />
      <TM geo={GEO.hemi} c="#4f97d6" p={[0, 0.0, 0.012]} r={[mix(-1.25, 1.45, cl(pisca * 0.94 + 0.36 * despreza * (1 - pisca))) - 0.25, 0, -k * 0.16 * despreza]} s={[0.28, 0.3, 0.15]} ol={0.7} /></group></group>)}
  <TM geo={GEO.cone} c="#4f97d6" p={[0, 0.4, -0.02]} r={[0, 0, 0.1 * Math.sin(t * 2)]} s={[0.34, 0.2, 0.05]} /><group position={[0.02 * despreza, -0.15, 0.17]} rotation={[0, 0, 0.12 * despreza]}><TM geo={GEO.torF} c="#ff9ab0" s={[0.17 + 0.03 * g * (1 - despreza), 0.1 * (1 - 0.6 * despreza) + 0.03 * g * (1 - despreza), 0.12]} /><mesh geometry={GEO.sphL} material={toonM("#5a2a3a")} scale={[0.09, 0.045 * (1 - 0.8 * despreza), 0.02]} /></group></group></Traco.Provider>); };
/** a banca da calçada: três caixotes inclinados, toldo listrado, balde de guarda-chuvas, gelo com peixe, lâmpada. Zero no chão, no meio; o balcão olha para −z (a pista) */
type BancaP = { p: V3; ry?: number; t: number; semPeixe?: boolean; semAlface?: boolean };
export const Banca: React.FC<BancaP> = (p) => (arte2() ? <BancaFeira5 {...p} /> : <BancaVelha {...p} />);
const BancaVelha: React.FC<BancaP> = ({ p, ry = 0, t, semPeixe, semAlface }) => (<group position={p} rotation={[0, ry, 0]}>
  <Cx s={[2.7, 0.52, 0.72]} p={[0, 0.26, 0]} c="#b9753a" rd={0.02} />{[-1.1, -0.55, 0, 0.55, 1.1].map((x) => <Cx key={x} s={[0.02, 0.5, 0.74]} p={[x, 0.26, 0]} c="#94582a" rd={0.005} noOl />)}
  {[-0.9, 0, 0.9].map((x, i) => <group key={i} position={[x, 0.62, -0.06]} rotation={[-0.28, 0, 0]}><Cx s={[0.84, 0.16, 0.66]} c={["#d99a52", "#e0a860", "#7fc4d9"][i]} rd={0.015} /><Cx s={[0.76, 0.08, 0.58]} p={[0, 0.06, 0]} c={i === 2 ? "#eaf8ff" : "#7a4a24"} rd={0.01} noOl /></group>)}
  {Array.from({ length: 6 }, (_, i) => (semAlface && i === 4 ? null : <Alface key={i} p={[-1.15 + 0.25 * (i % 3), 0.74 + 0.05 * Math.floor(i / 3), -0.2 + 0.25 * Math.floor(i / 3)]} r={[-PI / 2 - 0.3, 0, i]} s={0.52} t={t} />))}
  {Array.from({ length: 11 }, (_, i) => <TM key={i} geo={GEO.sph} c={i % 4 === 3 ? "#ff8a2a" : "#e8402f"} p={[-0.3 + 0.2 * (i % 4), 0.76 + 0.045 * Math.floor(i / 4), -0.24 + 0.18 * Math.floor(i / 4)]} s={0.17} />)}
  {Array.from({ length: 12 }, (_, i) => <TM key={i} geo={GEO.sphL} c="#ffffff" mk="skin" p={[0.62 + 0.55 * rnd(i), 0.73 + 0.08 * rnd(i * 5), -0.25 + 0.45 * rnd(i * 3)]} s={[0.12, 0.08, 0.1]} ol={0.5} />)}
  {[0, 1, 2].map((i) => (semPeixe && i === 1 ? null : <group key={i} position={[0.72 + 0.2 * i, 0.82, -0.08]} rotation={[-PI / 2 - 0.28, 0, PI / 2 + 0.1 * i]}><TM geo={GEO.sph} c="#8fc7f0" s={[0.44, 0.17, 0.12]} /><TM geo={GEO.cone} c="#5fa6e0" p={[-0.25, 0, 0]} r={[0, 0, -PI / 2]} s={[0.18, 0.13, 0.05]} /><mesh geometry={GEO.sphL} material={toonM("#17121f")} position={[0.13, 0.02, 0.055]} scale={0.035} /></group>))}
  {[-1.32, 1.32].map((x) => <Seg key={x} a={[x, 0, 0.3]} b={[x, 2.12, 0.3]} r={0.03} c="#f4e6c8" />)}
  {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-1.28 + 0.32 * i, 2.02, -0.2]} rotation={[0.42 + 0.05 * Math.sin(t * 7 + i * 0.9), 0, 0]} material={toonM(i % 2 ? "#fff3dc" : "#e8453b", "soft", undefined, { side: THREE.DoubleSide })} castShadow><planeGeometry args={[0.325, 1.2]} /></mesh>)}
  {Array.from({ length: 9 }, (_, i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#fff3dc" : "#e8453b"} p={[-1.28 + 0.32 * i, 1.72 + 0.03 * Math.sin(t * 7 + i * 0.9), -0.73]} s={[0.32, 0.2, 0.05]} />)}
  <TM geo={GEO.cyl} c="#5f6a9a" p={[1.72, 0.26, -0.1]} s={[0.36, 0.52, 0.36]} />{["#4f7df0", "#ffd23f", "#e0568a"].map((c, i) => <group key={i} position={[1.66 + 0.07 * i, 0.55, -0.1 + 0.06 * (i - 1)]} rotation={[0.1 * (i - 1), 0, 0.12 * (1 - i)]}><TM geo={GEO.cone} c={c} p={[0, 0.16, 0]} r={[PI, 0, 0]} s={[0.13, 0.5, 0.13]} /><Seg a={[0, 0.36, 0]} b={[0, 0.55, 0]} r={0.013} c="#8a5a34" /><TM geo={GEO.torF} c="#8a5a34" p={[0.04, 0.56, 0]} s={0.09} /></group>)}
  <Seg a={[0.4, 2.05, -0.1]} b={[0.4 + 0.05 * Math.sin(t * 5), 1.62, -0.1]} r={0.008} c="#4a4458" /><TM geo={GEO.sph} c="#fff0b8" mat={toonM("#fff2c0", "skin", undefined, { em: "#ffcf6a", ei: 0.35 })} p={[0.4 + 0.05 * Math.sin(t * 5), 1.55, -0.1]} s={0.13} /></group>);
/** coxinha: gota dourada com farinha de rosca */
type CoxinhaPr = { p: V3; r?: V3; s?: number };
export const Coxinha: React.FC<CoxinhaPr> = (p) => (arte2() ? <Coxinha5 {...(p as any)} /> : <CoxinhaAntigo {...p} />);
const CoxinhaAntigo: React.FC<CoxinhaPr> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.sph} c="#d98a34" s={[0.12, 0.11, 0.12]} /><TM geo={GEO.cone} c="#e39a40" p={[0, 0.07, 0]} s={[0.1, 0.12, 0.1]} />{[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={GEO.sphL} material={toonM("#f6cf8a")} position={[0.055 * Math.cos(i * 1.3), -0.01 + 0.018 * (i % 3), 0.055 * Math.sin(i * 1.3)]} scale={0.014} />)}</group>;
/** bandeja redonda da cantina; `tomba` = inclinação (rad); as coxinhas escorregam e caem com ela */
export const Bandeja: React.FC<{ p: V3; ry?: number; tomba?: number; cai?: number; vazia?: boolean; n?: number }> = ({ p, ry = 0, tomba = 0, cai = 0, vazia, n = 9 }) => (<group position={p} rotation={[0, ry, 0]}><group rotation={[0, 0, -tomba]}><TM geo={GEO.cyl} c="#c9d2e6" s={[0.62, 0.025, 0.62]} /><TM geo={GEO.torF} c="#e8eefc" r={[PI / 2, 0, 0]} s={[0.62, 0.62, 0.3]} ol={0.6} /><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.016, 0]} s={[0.46, 0.006, 0.46]} noOl />
    {vazia ? null : Array.from({ length: n }, (_, i) => { const a = i * 2.4, R = 0.075 * Math.sqrt(i) * 1.05, x = Math.cos(a) * R + cl(tomba * 0.6) * 0.3; return cai > 0.02 + 0.06 * i ? null : <Coxinha key={i} p={[x, 0.07 + (i < 3 ? 0.03 : 0), Math.sin(a) * R]} r={[0, a, 0.05 * Math.sin(i)]} />; })}</group>
  {vazia || cai <= 0 ? null : Array.from({ length: n }, (_, i) => { const u = cai - 0.02 - 0.06 * i; if (u < 0) return null; const a = i * 2.4, q = Math.min(u, 0.52), y = 0.3 * q - 5.2 * q * q, chao = -p[1] + 0.06; return <Coxinha key={i} p={[0.3 + 0.5 * q + 0.25 * rnd(i) * q * 4, Math.max(chao, y), (rnd(i * 3) - 0.5) * 0.9 * q * 2]} r={[u < 0.52 ? u * 9 + i : i, a, u < 0.52 ? u * 7 : 1.5]} />; })}</group>);
/** o medalhão da dona Nora aberto: `abre` 0..1; dentro, o retrato (o que vier em `children`, em unidades de ≈ 1 = largura da foto) */
type MedalhaoPr = { p: V3; r?: V3; s?: number; abre?: number; children?: React.ReactNode };
export const Medalhao: React.FC<MedalhaoPr> = (p) => (arte2() ? <MedalhaoNovo {...(p as any)} /> : <MedalhaoAntigo {...p} />);
const MedalhaoAntigo: React.FC<MedalhaoPr> = ({ p, r, s = 1, abre = 1, children }) => (<Traco.Provider value={0.012 * s}><group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#f2bf4a" r={[PI / 2, 0, 0]} s={[1.24, 0.12, 1.36]} /><TM geo={GEO.torF} c="#ffd878" p={[0, 0, 0.07]} s={[1.2, 1.32, 0.7]} ol={0.6} /><mesh position={[0, 0, 0.066]} material={toonM("#cfe3d6", "soft")}><circleGeometry args={[0.55, 40]} /></mesh>{children}
  <group position={[-0.62, 0, 0.06]} rotation={[0, -mix(0, 2.75, abre), 0]}><group position={[0.62, 0, 0]}><TM geo={GEO.cyl} c="#f2bf4a" r={[PI / 2, 0, 0]} s={[1.24, 0.08, 1.36]} /><TM geo={GEO.torF} c="#ffd878" p={[0, 0, 0.04]} s={[1.0, 1.1, 0.5]} ol={0.5} /><TM geo={GEO.mecha} c="#e0637a" p={[0, 0.02, 0.05]} s={[0.2, 0.3, 0.04]} noOl /></group></group>
  <TM geo={GEO.torF} c="#f2bf4a" p={[0, 0.76, 0]} s={0.2} /></group></Traco.Provider>);
export { Pombo };
void ns; void sm;
