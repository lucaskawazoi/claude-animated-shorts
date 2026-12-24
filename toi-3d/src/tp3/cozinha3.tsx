// A cozinha deles na arte 2, arrumada como as cenas 3 e 10 pedem: as peças de `src/pecas/cozinha`, com o fogão à DIREITA (a avó cozinha em x 1,42) e a geladeira à esquerda. Mesa e tampo a 0,52, como na velha.
import React from "react";
import * as THREE from "three";
import { GEO } from "../v4/malha";
import { PI, V3, rnd } from "../v4/num";
import { P, Copias, Torno, geo } from "../pecas/formas";
import { PratoNovo } from "../pecas/comida/louca";
import { Fogao, Prateleira } from "../pecas/cozinha/fogao";
import { Geladeira } from "../pecas/cozinha/geladeira";
import { JanelaCozinha } from "../pecas/cozinha/janela";
import { CadeiraCozinha, MesaCozinha } from "../pecas/cozinha/mesa";
import { Pia } from "../pecas/cozinha/pia";
import { LUGAR, ONDE } from "../pecas/cozinha/planta";
import { LustreCozinha, RelogioCozinha, SalaCozinha } from "../pecas/cozinha/sala";
import { LuzCozinha } from "../pecas/cozinha/luz";
export { LuzCozinha as LuzCozN };

type Mm = [V3, V3?, (V3 | number)?, string?][];
export const Cozinha3: React.FC<{ t: number; dia?: number; bal?: number; acesa?: boolean; hora?: number; mesa?: boolean; fogo?: number; children?: React.ReactNode }> = ({ t, dia = 0, bal = 0, acesa = true, hora = 8, mesa = true, fogo = 1, children }) => (<>
  <SalaCozinha /><JanelaCozinha t={t} dia={dia} p={ONDE.janela} /><Pia t={t} p={[-0.02, 0, ONDE.pia[2]]} /><Fogao t={t} p={[1.62, 0, -1.58]} aceso={fogo} semVapor={!fogo} /><Prateleira t={t} p={[1.68, 1.86, -1.77]} /><Geladeira p={[-1.98, 0, ONDE.geladeira[2]]} t={t} />
  <RelogioCozinha p={ONDE.relogio} h={hora} m={2} t={t} /><LustreCozinha p={ONDE.lustre} bal={bal} k={acesa ? 1 : 0.1} t={t} />{mesa ? <MesaCozinha t={t} quem={[]} semPao /> : null}{children}</>);
/** a cadeira em qualquer lugar: laranja = a torneada da avó, coral = a de fórmica dele */
export const CadeiraN: React.FC<{ p: V3; ry?: number; c?: string }> = ({ p, ry = 0, c }) => { const q = c === "#4fb4ff" ? "vo" : "eu", L = LUGAR[q]; return <group position={p} rotation={[0, ry, 0]}><group position={[-L.x, 0, 0.05 - L.z]}><CadeiraCozinha q={q} /></group></group>; };

const grao = () => geo("tp3-grao", () => new THREE.SphereGeometry(0.5, 10, 7)), bago = () => geo("tp3-bago", () => { const g = new THREE.SphereGeometry(0.5, 14, 10), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, a.getZ(i) + 0.18 * a.getX(i) ** 2); g.computeVertexNormals(); return g; });
/** monte de arroz: altura H, raio R, grão solto por fora e alguns que escaparam */
const Monte: React.FC<{ H: number; R: number; n: number }> = ({ H, R, n }) => <><P geo={GEO.sphL} m="comida" c="#efe4c8" s={[R * 1.94, H * 1.9, R * 1.94]} /><Copias geo={grao()} m="comida" c="#ffffff" o={{ m: 0.05, varia: 0.1 }} ms={Array.from({ length: n }, (_, i) => { const h = Math.pow(rnd(i * 3.7), 0.8), a = i * 2.39996 + rnd(i), r = R * Math.sqrt(1 - h * h * 0.96) * (0.97 + 0.06 * rnd(i * 5)); return [[r * Math.cos(a), H * h * (0.98 + 0.04 * rnd(i * 7)), r * Math.sin(a)], [rnd(i * 11) * 1.2, rnd(i * 13) * 6, (rnd(i * 17) - 0.5) * 1.6], [0.021, 0.0075, 0.0075], ["#fffdf4", "#fbf3df", "#ffffff", "#f3e8cd"][i % 4]]; }) as Mm} /></>;
export const PratoCheioN: React.FC<{ p: V3; s?: number; arroz?: number; feijao?: number; ovo?: number; t: number }> = ({ p, s = 1, arroz = 0.4, feijao = 0, ovo = 0, t }) => { const H = 0.035 + 0.115 * arroz, R = 0.135 + 0.01 * arroz, topo = 0.03 + H, f = feijao; return (<group position={p} scale={s}><PratoNovo s={1.8} c="#6fa3f0" sem={3} /><group position={[0, 0.022, 0]}><Monte H={H} R={R} n={620} /></group>
  <Copias geo={grao()} m="comida" c="#ffffff" ms={Array.from({ length: 9 }, (_, i) => [[0.155 * Math.cos(i * 2.1), 0.031, 0.155 * Math.sin(i * 2.1)], [0, i, 0], [0.021, 0.0075, 0.0075], "#fffaf0"]) as Mm} />
  {f > 0.01 ? <><P geo={GEO.sphL} m="comida" c="#5b2a18" p={[0.01, topo - 0.03, 0.01]} s={[0.21 * f, 0.09 * f, 0.21 * f]} o={{ r: [0.12, 0.3], vz: [0.9, 0.1] }} /><Copias geo={bago()} m="comida" c="#ffffff" o={{ r: [0.18, 0.4], vz: [0.8, 0.14], m: 0.06 }} ms={Array.from({ length: 58 }, (_, i) => { const a = i * 2.39996, r = 0.118 * Math.sqrt((i + 0.5) / 58), y = topo + 0.012 * f - 2.6 * r * r; return [[0.01 + r * Math.cos(a), y, 0.01 + r * Math.sin(a)], [0.5 * (rnd(i) - 0.5), a, 0.6 * (rnd(i * 3) - 0.5)], [0.031 * f, 0.018 * f, 0.02 * f], ["#6d2f1b", "#5a2415", "#7e3b22"][i % 3]]; }) as Mm} /></> : null}
  {ovo > 0.01 ? (() => { const q = 0.006 * Math.sin(t * 19) * Math.max(0, 1 - ovo * 0.2), y = topo + 0.03 + 0.22 * Math.max(0, 1 - ovo); return <group position={[0.01, y, 0.02]} rotation={[0.12, 0, 0.06 + q * 4]}><P geo={claraG()} m="comida" c="#ffffff" o={{ cf: 0.12, r: [0.25, 0.5], vz: [0.4, 0.2], lado: THREE.DoubleSide }} /><P geo={GEO.sphL} m="comida" c="#ffab22" p={[-0.01, 0.014 + q, 0.005]} s={[0.092, 0.058, 0.092]} o={{ cf: 0.08, nf: 0.1, r: [0.08, 0.2], vz: [1, 0.06] }} /></group>; })() : null}</group>); };
/** a clara: beira ondulada, com renda tostada */
const claraG = () => geo("tp3-clara", () => { const n = 72, m = 14, pos: number[] = [], ix: number[] = [], uv: number[] = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * PI, v = j / m, R = (0.112 + 0.012 * Math.sin(a * 3 + 1) + 0.006 * Math.sin(a * 7)) * v; pos.push(R * Math.cos(a), 0.012 * (1 - v ** 4) + 0.006 * v ** 6 * Math.sin(a * 11) - 0.02 * v * v, R * 0.86 * Math.sin(a)); uv.push(0.5 + 0.5 * v * Math.cos(a), 0.5 + 0.5 * v * Math.sin(a)); if (j < m && i < n) { const k = j * (n + 1) + i; ix.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; });
/** colher de pau: cabo de `a` até a concha em `b`; `c` = tem arroz nela. O comprimento muda por escala, a malha é uma só */
export const ColherPauN: React.FC<{ a: V3; b: V3; c?: string }> = ({ a, b, c }) => { const A = new THREE.Vector3(...a), u = new THREE.Vector3(...b).sub(A), L = u.length() + 0.07, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u.normalize()), i = A.addScaledVector(u, -0.07); return <><group position={[i.x, i.y, i.z]} quaternion={q} scale={[1, L, 1]}><Torno pts={[[0, 0], [0.011, 0], [0.015, 0.012], [0.0125, 0.08], [0.0105, 0.6], [0.014, 1], [0, 1]]} rd={0.002} seg={20} m="madeira" c="#b5702f" o={{ gasto: 0.9 }} /></group>
  <group position={b}><Torno pts={[[0, -0.022], [0.034, -0.018], [0.058, 0.002], [0.064, 0.018], [0.058, 0.02], [0.036, 0.002], [0, -0.006]]} rd={0.003} seg={40} m="madeira" c="#c67f3a" o={{ gasto: 0.9, mancha: 1 }} />{c ? <group position={[0, 0.004, 0]}><Monte H={0.05} R={0.054} n={170} /></group> : null}</group></>; };
