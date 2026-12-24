// A casa dos espelhos por fora, embaixo da roda-gigante (praça, −66, 58): fachada de tábua listrada com um olho enorme FECHADO em cima da porta, e um pano xadrez no lugar da porta.
// Fica na cidade depois do filme: antes, a casa de pé; depois, um batente com um espelho só. Zero = o meio da soleira; +z = para a praça (oeste), +x = sul. A roda está em z ≈ 8,5.
import { arte2 } from "../pecas/arte";
import { CasaFora as CasaNova, Escombro as EscombroNovo } from "../pecas/parque/fachada";
import React from "react";
import * as THREE from "three";
import { GEO, Seg, TM, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { Poeira } from "../v4/efeitos";
import { ancora } from "../cidade/mapa";
import { Espelho, Pano, Vidro } from "./espelho";

/** a soleira, no mundo: em frente à roda, virada para o oeste. O sol nasce atrás da casa */
export const CASA5 = ancora([-57.2, 0.11, 54.6], -PI / 2);
const N = 17, LARG = 0.46, COR = ["#7a4fc4", "#ffe6c2"], alto = (x: number) => 3.7 + 1.5 * Math.cos((x / 4) * (PI / 2));
/** queda de tábua: acelera, bate, e quica um tico */
const tomba = (v: number, dur = 0.7) => (v <= 0 ? 0 : v < dur ? (v / dur) ** 2.2 : 1 - 0.05 * Math.exp(-(v - dur) * 7) * Math.abs(Math.sin((v - dur) * 16)));
/** o olho fechado: pálpebra gorda, cílios de tábua. `abre` 0..1 */
const Olhao: React.FC<{ abre?: number }> = ({ abre = 0 }) => (<group position={[0, 3.62, 0.2]}><TM geo={GEO.sph} c="#fff7ea" s={[2.7, 1.45, 0.42]} />{abre > 0.02 ? <><TM geo={GEO.sph} c="#4fb0ff" p={[0, 0, 0.1]} s={[1.0, 1.0, 0.36]} /><TM geo={GEO.sph} c="#1a1530" p={[0, 0, 0.16]} s={[0.52, 0.52, 0.32]} noOl /><mesh geometry={GEO.sphL} material={toonM("#ffffff", "skin")} position={[-0.16, 0.17, 0.32]} scale={0.16} /></> : null}
  <group scale={[1, mix(1, 0.24, abre), 1]} position={[0, 0.56 * abre, 0.03]}><TM geo={GEO.sph} c="#ff8fb8" s={[2.78, 1.5, 0.5]} /><TM geo={GEO.torF} c="#d9568e" p={[0, 0.1, 0.02]} s={[2.5, 1.3, 0.6]} noOl /></group>
  {[-2, -1, 0, 1, 2].map((i) => { const x = i * 0.5, y = -0.62 + 0.06 * i * i; return <Seg key={i} a={[x, mix(y, 0.55, abre), 0.24]} b={[x * 1.32, mix(y - 0.42, 1.05, abre), 0.42]} r={0.05} r2={0.02} c="#3a2458" />; })}</group>);
export type Fora = { /** segundos desde que começou a desabar (< 0 = de pé) */ cai?: number; /** pano da porta: 0 pendurado, 1 arrancado (null = sem pano) */ pano?: number | null; vento?: number; /** treme antes de cair 0..1 */ treme?: number; /** luz de dentro 0..1 */ dentro?: number; olho?: number };
export const CasaFora: React.FC<Fora & { t: number }> = (o) => arte2() ? <CasaNova {...o} /> : <CasaVelha {...o} />;
const CasaVelha: React.FC<Fora & { t: number }> = ({ t, cai = -1, pano = 0, vento = 0.4, treme = 0, dentro = 0, olho = 0 }) => { const v = cai, lado = tomba(v - 0.35, 0.8), teto = tomba(v - 0.15, 0.95), tre = treme * 0.02;
  if (v > 3.2) return <Escombro t={t} />;
  return (<group position={[tre * Math.sin(t * 47), 0, 0]} rotation={[0, 0, treme * 0.014 * Math.sin(t * 9)]}>
    <Cx s={[8.6, 0.16, 6.6]} p={[0, 0.06, -2.7]} c="#9a6a44" rd={0.02} />{[0, 1].map((i) => <Cx key={i} s={[2.4 - 0.3 * i, 0.12, 0.4]} p={[0, 0.02 + 0.1 * i, 0.72 - 0.26 * i]} c={i ? "#c98a4a" : "#b9753a"} rd={0.02} />)}
    {/* fachada: 17 tábuas, cada uma cai na sua hora, para dentro */}
    {Array.from({ length: N }, (_, i) => { const x = (i - (N - 1) / 2) * LARG, H = alto(x), porta = Math.abs(x) < 0.75, y0 = porta ? 2.32 : 0, k = tomba(v - 0.55 - 0.5 * rnd(i * 7) - 0.12 * Math.abs(i - 8) * 0.5, 0.62), h = H - y0; return <group key={i} position={[x + (porta ? 0 : 0.5 * k * (rnd(i) - 0.5)), mix(y0, porta ? 0.12 : 0.06, porta ? k : 0) + 0.1 * k * rnd(i * 3), 0]} rotation={[-k * (PI / 2 - 0.05 - 0.12 * rnd(i * 5)), k * 0.5 * (rnd(i * 11) - 0.5), 0]}><Cx s={[LARG - 0.02, h, 0.12]} p={[0, h / 2, 0]} c={COR[i % 2]} rd={0.015} />
      <mesh position={[0, h - 0.02, 0.05]} material={toonM(i % 2 ? "#ffd23f" : "#fff6dc", "skin", undefined, { em: i % 2 ? "#ffb52e" : "#ffe9a8", ei: v > 0.9 ? 0 : 0.75 + 0.35 * Math.sin(t * 6 + i * 2) })}><sphereGeometry args={[0.13, 14, 10]} /></mesh></group>; })}
    <group position={[0, -1.9 * tomba(v - 0.5, 0.8) , -1.2 * tomba(v - 0.5, 0.8)]} rotation={[-1.2 * tomba(v - 0.5, 0.8), 0, 0.12 * tomba(v - 0.5, 0.8)]}><Olhao abre={olho} /></group>
    {/* batente e toldo */}
    {[-0.92, 0.92].map((x) => <Cx key={x} s={[0.2, 2.42, 0.26]} p={[x, 1.32, 0.06]} c="#ffc42e" rd={0.03} />)}<Cx s={[2.24, 0.22, 0.28]} p={[0, 2.56, 0.06]} c="#ffc42e" rd={0.03} />
    <group position={[0, 2.8 - 1.2 * tomba(v - 0.6), 0.12]} rotation={[0.9 * tomba(v - 0.6), 0, 0.3 * tomba(v - 0.6)]}>{Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[-1.12 + 0.32 * i, -0.06, 0.36]} rotation={[-1.05, 0, 0]} material={toonM(i % 2 ? "#fff3dc" : "#e8453b", "soft", undefined, { side: THREE.DoubleSide })} castShadow><planeGeometry args={[0.325, 0.85]} /></mesh>)}</group>
    {/* lados e fundo dobram para dentro, como livro; o telhado desce por cima */}
    {[-1, 1].map((s) => <group key={s} position={[s * 3.95, 0.12, -2.9]} rotation={[0, 0, s * lado * (PI / 2 - 0.08)]}><Cx s={[0.14, 3.6, 5.7]} p={[0, 1.8, 0]} c="#5a3f86" rd={0.02} />{[-2, -1, 0, 1, 2].map((k) => <Cx key={k} s={[0.17, 3.6, 0.07]} p={[0, 1.8, k * 1.1]} c="#3a2458" rd={0.01} noOl />)}</group>)}
    <group position={[0, 0.12, -5.75]} rotation={[tomba(v - 0.7, 0.7) * 1.5, 0, 0]}><Cx s={[7.9, 3.6, 0.14]} p={[0, 1.8, 0]} c="#5a3f86" rd={0.02} /></group>
    {[-1, 1].map((s) => <group key={s} position={[s * 1.95, 4.35 - 3.75 * teto, -2.9]} rotation={[0, 0, -s * mix(0.34, 0.07, teto)]}><Cx s={[4.35, 0.14, 6.1]} c="#e8785a" rd={0.02} />{[-1.5, -0.5, 0.5, 1.5].map((k) => <Cx key={k} s={[0.5, 0.17, 6.12]} p={[k, 0, 0]} c="#c9563c" rd={0.02} noOl />)}</group>)}
    <mesh position={[0, 1.24, -0.35]} material={toonM("#1c1436", "soft", undefined, { em: "#ffb25a", ei: 0.9 * dentro })}><planeGeometry args={[1.75, 2.4]} /></mesh>
    {pano === null || v > 0.6 ? null : <Pano p={[0, 0.14, 0.24]} W={1.95} H={2.34} t={t} est={0} seed={7} u={pano} vento={vento} puxa={[0.9, 0.3, 1]} />}
    {v > 0.2 ? <group>{Array.from({ length: 13 }, (_, i) => <Poeira key={i} p={[(rnd(i) - 0.5) * 8, 0.3, -5.5 * rnd(i * 3) + 0.4]} t={v - 0.75 - 0.07 * i} s={1.05 + 0.6 * rnd(i * 5)} n={9} c={i % 3 ? "#fbe2c6" : "#ffd6a8"} dur={1.9} />)}</group> : null}
    <Cacos v={v} />
  </group>); };
/** o barulho de mil copos, visto: cacos que pulam da casa e brilham no sol */
const Cacos: React.FC<{ v: number }> = ({ v }) => { if (v < 0.7) return null; return <>{Array.from({ length: 46 }, (_, i) => { const u = v - 0.75 - 0.5 * rnd(i * 3), vy = 3.2 + 3.4 * rnd(i), y = 0.6 + vy * u - 4.9 * u * u; if (u < 0 || y < 0.1) return null; return <mesh key={i} position={[(rnd(i * 5) - 0.5) * 7 + (rnd(i * 7) - 0.5) * 3 * u, y, -5 * rnd(i * 9) + 1.0 * u]} rotation={[u * 9 + i, u * 7, i]} material={toonM("#dff2ff", "skin", undefined, { em: "#fff1c8", ei: 0.55 + 0.45 * Math.sin(u * 30 + i), side: THREE.DoubleSide })}><circleGeometry args={[0.07 + 0.07 * rnd(i * 11), 3]} /></mesh>; })}</>; };
/** depois da queda: pilha baixa de tábua listrada, molduras vazias, caco que pisca no sol, e um batente de pé com o último espelho */
export const ESPELHO_EM: V3 = [0, 0.14, -0.9], EW = 1.25, EH = 2.0;
export const Escombro: React.FC<{ t: number; sol?: number }> = (o) => arte2() ? <EscombroNovo {...o} /> : <EscombroVelho {...o} />;
const EscombroVelho: React.FC<{ t: number; sol?: number }> = ({ t, sol = 1 }) => (<>
  <Cx s={[8.6, 0.16, 6.6]} p={[0, 0.06, -2.7]} c="#9a6a44" rd={0.02} />{[0, 1].map((i) => <Cx key={i} s={[2.4 - 0.3 * i, 0.12, 0.4]} p={[0, 0.02 + 0.1 * i, 0.72 - 0.26 * i]} c={i ? "#c98a4a" : "#b9753a"} rd={0.02} />)}
  {Array.from({ length: 40 }, (_, i) => { const s = rnd(i * 3) < 0.5 ? -1 : 1, x = s * (1.5 + 2.9 * rnd(i)), z = -1.0 - 4.4 * rnd(i * 5), L = 1.4 + 2.3 * rnd(i * 7), y = 0.2 + 0.75 * rnd(i * 11) * (1 - Math.abs(Math.abs(x) - 2.7) / 2.6); return <group key={i} position={[x, Math.max(0.2, y), z]} rotation={[0.35 * (rnd(i * 13) - 0.5), rnd(i * 17) * PI, 0.4 * (rnd(i * 19) - 0.5)]}><Cx s={[LARG - 0.04, 0.1, L]} c={i % 5 === 4 ? "#e8785a" : COR[i % 2]} rd={0.012} /></group>; })}
  {Array.from({ length: 12 }, (_, i) => { const s = i % 2 ? 1 : -1; return <group key={i} position={[s * (1.6 + 2.4 * rnd(i * 23)), 0.5 + 0.4 * rnd(i * 29), -0.9 - 3.8 * rnd(i * 31)]} rotation={[-0.9 + 0.6 * rnd(i), rnd(i * 37) * 3, 0.5 * s]}><TM geo={GEO.torF} c={["#f2bf4a", "#e0896a", "#b99be0"][i % 3]} s={[0.9, 1.25, 0.9]} /></group>; })}
  {Array.from({ length: 44 }, (_, i) => <mesh key={i} position={[(rnd(i * 41) - 0.5) * 7.6, 0.17 + 0.6 * rnd(i * 43) * (rnd(i * 41) > 0.25 && rnd(i * 41) < 0.75 ? 0 : 1), 0.9 - 5.4 * rnd(i * 47)]} rotation={[-PI / 2 + 0.7 * (rnd(i * 53) - 0.5), 0, i]} material={toonM("#e6f5ff", "skin", undefined, { em: "#ffe7b0", ei: sol * Math.max(0, Math.sin(t * 1.7 + i * 2.1)) ** 6, side: THREE.DoubleSide })}><circleGeometry args={[0.05 + 0.09 * rnd(i * 59), 3]} /></mesh>)}
  <group position={[0, 0, -2.0]} rotation={[-0.42, 0, 0.1]}><group position={[2.9, -2.1, 0]} rotation={[0, 0, -0.5]}><Olhao /></group></group>
</>);
/** o último espelho em pé, no batente da porta */
export const Ultimo: React.FC<{ t: number; v?: Vidro; p?: V3; ry?: number; semVidro?: boolean }> = ({ t, v, p = ESPELHO_EM, ry = 0, semVidro }) => <group position={p} rotation={[0, ry, 0]}><Espelho p={[0, 0, 0]} W={EW} H={EH} forma={0} seed={4} modelo="parque" t={t} semVidro={semVidro} v={v ?? { n: 0, fundo: "#fff0cf", longe: "#ffd59a", luz: 1 } as Vidro} lampadas /></group>;
void cl; void ease; void sm; void desenho;
