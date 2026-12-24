// A feira do TP5 na arte 2: a banca comum (`pecas/feira`) com o que esta história pega dela — alface, tomate, peixe no gelo, guarda-chuva na lata — e a alface e o peixe que viram «rosto».
import React from "react";
import * as THREE from "three";
import { Caixa, P, Copias, Torno, geo, superficie } from "../pecas/formas";
import { NaMao } from "../pecas/arte";
import { BancaNova } from "../pecas/feira/banca";
import { Alface as Folhas, Peixe, Pilha } from "../pecas/feira/fruta";
import { GuardaChuva } from "../pecas/campo/guarda-chuva";
import { GEO, desenho } from "../v4/malha";
import { G, ell } from "../paint";
import { PI, V3, cl, mix, rnd } from "../v4/num";

const GELO = Array.from({ length: 46 }, (_, i): [V3, V3, V3] => [[-0.27 + 0.54 * rnd(i * 3 + 1), 0.09 + 0.07 * rnd(i * 7), -0.17 + 0.34 * rnd(i * 5 + 2)], [3 * rnd(i), 3 * rnd(i * 2 + 5), 0], [0.05 + 0.03 * rnd(i * 9), 0.035 + 0.02 * rnd(i * 4), 0.045 + 0.02 * rnd(i * 6)]]);
const cubo = () => geo("tp5-gelo", () => { const g = new THREE.IcosahedronGeometry(0.62, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i), m = Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)); v.multiplyScalar(mix(1, 0.46 / m, 0.8)); a.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; });
/** caixa de peixe: madeira azul descascada, gelo picado e três peixes deitados nele */
const CaixaPeixe: React.FC<{ sem: number; semPeixe?: boolean }> = ({ sem, semPeixe }) => (<><Caixa s={[0.56, 0.09, 0.37]} p={[0, 0.05, 0]} m="gesso" c="#cfe9f7" /><Copias geo={cubo()} ms={GELO} m="vidro" c="#d9f2ff" o={{ op: 0.72, r: [0.04, 0.2], mancha: 0.3 }} />
  {[0, 1, 2].map((i) => (semPeixe && i === 1 ? null : <Peixe key={i} p={[0.02 - 0.03 * i, 0.165 + 0.006 * i, -0.11 + 0.105 * i]} r={[-PI / 2, 0, 0.12 * (i - 1) + (i === 1 ? PI : 0)]} sem={i + sem} s={1.02} />))}</>);
const COR_GC = [0, 3, 6];
/** a lata de guarda-chuvas fechados, do lado da banca */
const LataGC: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Torno pts={[[0, 0], [0.15, 0], [0.155, 0.01], [0.168, 0.46], [0.178, 0.47], [0.178, 0.482], [0.164, 0.482], [0.15, 0.03], [0, 0.028]]} m="metalPintado" c="#4f6fc9" o={{ gasto: 1, lasca: 0.7, eixo: 0 }} />{[0.13, 0.36].map((y) => <Torno key={y} p={[0, y, 0]} pts={[[0.155, -0.008], [0.172, 0], [0.155, 0.008]]} m="metalPintado" c="#7f9be6" o={{ gasto: 1 }} />)}{COR_GC.map((k, i) => <GuardaChuva key={k} p={[-0.05 + 0.05 * i, 0.07, 0.05 * (i - 1)]} r={[PI + 0.12 * (i - 1), 0.7 * i, 0.14 * (1 - i)]} s={0.92} k={k} abre={0} />)}</group>;

/** zero no chão; a frente dela (freguês) é −z, como a banca que o filme já usava */
export const BancaFeira5: React.FC<{ p: V3; ry?: number; t: number; semPeixe?: boolean; semAlface?: boolean }> = ({ p, ry = 0, t, semPeixe, semAlface }) => { const sem = 2 * Math.abs(Math.round(p[0] * 3)); return (<group position={p} rotation={[0, ry + PI, 0]}>
  <BancaNova largura={2.6} sem={sem} t={t} papel={false} toldo={{ frente: [2.36, 0.98] }} c={sem % 4 ? "#e8453b" : "#3f9a55"} saia={sem % 4 ? "#2fa39b" : "#e0862c"} noCaixote={<CaixaPeixe sem={sem} semPeixe={semPeixe} />}>
    {Array.from({ length: 6 }, (_, i) => (semAlface && i === 4 ? null : <Folhas key={i} p={[1.1 - 0.3 * (i % 3) - 0.06 * Math.floor(i / 3), 0, 0.24 - 0.31 * Math.floor(i / 3)]} naMesa sem={i + sem} s={0.92} />))}
    <Pilha de="tomate" n={16} base={[0.56, 0.42]} p={[0.0, 0, 0.12]} sem={sem} /></BancaNova>
  <LataGC p={[-1.62, 0, 0.12]} /></group>); };

/** a alface que serve de rosto: a mesma da banca, de frente (o miolo olha para +z), com a lagarta que mora nela */
export const Alface5: React.FC<{ p: V3; r?: V3; s?: number; t: number; lagarta?: boolean; olha?: [number, number] }> = ({ p, r, s = 1, t, lagarta, olha = [0, 0] }) => (<NaMao><group position={p} rotation={r} scale={s}><group rotation={[PI / 2, 0, 0]}><Folhas p={[0, -0.06, 0]} s={1.9} v={0} sem={3} traco={0.4} /></group>
  {lagarta ? <group position={[0.1, 0.15, 0.17]} rotation={[0, 0, 0.35]}>{[0, 1, 2, 3, 4].map((i) => <P key={i} geo={GEO.sph} m="borracha" c={i % 2 ? "#ffd84a" : "#ff9a3c"} p={[0.044 * i, 0.012 * Math.sin(t * 5 + i * 1.3) + (i === 4 ? 0.05 : 0), 0.01]} s={i === 4 ? 0.085 : 0.066 - 0.004 * Math.abs(i - 2)} traco />)}{[0, 1, 2, 3].flatMap((i) => [-1, 1].map((k) => <P key={`${i}${k}`} geo={GEO.sphL} m="borracha" c="#c9641e" p={[0.044 * i + 0.012 * k, 0.012 * Math.sin(t * 5 + i * 1.3) - 0.032, 0.02]} s={[0.012, 0.018, 0.012]} />))}
    {[-1, 1].map((k) => <group key={k} position={[0.19 + 0.02 * k, 0.075, 0.045]}><P geo={GEO.sphL} m="plasticoBrilho" c="#ffffff" s={[0.034, 0.04, 0.02]} /><P geo={GEO.sphL} m="plasticoBrilho" c="#17121f" p={[0.006 * olha[0], 0.006 * olha[1], 0.009]} s={[0.018, 0.02, 0.012]} /></group>)}</group> : null}</group></NaMao>);

const escama5 = () => desenho("tp5-peixe-cara", 2, 1, 900, (g: G) => { const c = g.createLinearGradient(0, -0.5, 0, 0.5); c.addColorStop(0, "#2f78c4"); c.addColorStop(0.42, "#6fb4ea"); c.addColorStop(0.6, "#a9d8f6"); c.addColorStop(0.74, "#f3f8ff"); c.addColorStop(1, "#fff4e2"); g.fillStyle = c; g.fillRect(-1, -0.5, 2, 1);
  for (let j = 0; j < 22; j++) for (let i = 0; i < 46; i++) { const x = -1 + (i + (j % 2) * 0.5) * (2 / 46), y = -0.47 + j * 0.036; if (y > 0.26) continue; const k = 1 - cl((y - 0.08) / 0.18); g.fillStyle = `rgba(255,255,255,${0.1 * k * (0.5 + rnd(i * 7 + j * 31))})`; g.beginPath(); ell(g, x, y, 0.021, 0.02); g.fill(); g.strokeStyle = `rgba(24,70,130,${0.42 * k})`; g.lineWidth = 0.0035; g.beginPath(); g.arc(x, y, 0.021, 0.25, PI - 0.25); g.stroke(); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(20,60,120,${0.16 + 0.2 * rnd(i)})`; g.beginPath(); ell(g, -1 + 2 * rnd(i * 3 + 1), -0.46 + 0.24 * rnd(i * 5), 0.012 + 0.02 * rnd(i * 9), 0.01 + 0.012 * rnd(i * 2)); g.fill(); } }, 2048);
const corpoG = () => superficie("tp5-peixe-corpo", (u, v) => { const a = -u * 2 * PI - PI / 2, b = (v - 0.5) * PI, r = Math.cos(b); return [0.43 * r * Math.cos(a) * (1 + 0.06 * Math.sin(b)), 0.34 * Math.sin(b), 0.175 * r * Math.sin(a) * -1]; }, 64, 40);
const nadG = () => superficie("tp5-peixe-nad", (u, v) => { const a = mix(-0.62, 0.62, u), r = 0.24 * v * (1 - 0.1 * Math.abs(Math.sin(u * PI * 5))) , onda = 0.014 * v * Math.cos(u * PI * 10); return [r * Math.cos(a), r * Math.sin(a) * 1.1, onda]; }, 60, 10);
const Nad: React.FC<{ p: V3; r: V3; s?: V3 | number }> = ({ p, r, s = 1 }) => <P geo={nadG()} p={p} r={r} s={s} m="plasticoBrilho" c="#3f8fd8" o={{ lado: THREE.DoubleSide, op: 0.92, r: [0.2, 0.4] }} />;
/** o peixe que serve de rosto: molhado, escama de verdade, olho de vidro, beiço de borracha */
export const PeixeCara5: React.FC<{ p: V3; r?: V3; s?: number; t: number; pisca?: number; despreza?: number; gx?: number }> = ({ p, r, s = 1, t, pisca = 0, despreza = 0, gx = 0 }) => { const g = 0.5 + 0.5 * Math.sin(t * 3.2), z = (x: number, y: number) => 0.175 * Math.sqrt(Math.max(0, 1 - (x / 0.43) ** 2 - (y / 0.34) ** 2)); return (<NaMao><group position={p} rotation={r} scale={s}>
  <P geo={corpoG()} m="liso" o={{ map: escama5(), r: [0.12, 0.28], cf: 0.9, mancha: 0.3, lado: THREE.DoubleSide }} traco />
  {[-1, 1].map((k) => <group key={k}><Nad p={[k * 0.4, 0.02 + 0.02 * g, -0.02]} r={[0, k * 0.35, k > 0 ? 0.25 * g : PI - 0.25 * g]} s={1.05} />{[0, 1, 2].map((i) => <P key={i} geo={GEO.capo} m="borracha" c="#3a83c8" p={[k * (0.27 + 0.035 * i), 0.17 - 0.09 * i, z(0.27 + 0.035 * i, 0.17 - 0.09 * i) + 0.002]} r={[0, k * 0.5, k * 0.5]} s={[0.012, 0.07, 0.01]} />)}
    <group position={[k * 0.19, 0.09, 0.15]}><P geo={GEO.sph} m="plasticoBrilho" c="#fff7e0" s={[0.25, 0.27, 0.12]} traco /><P geo={GEO.sph} m="plasticoBrilho" c="#e9a92c" p={[0.03 * gx, -0.045 * despreza, 0.036]} s={[0.165, 0.18, 0.056]} /><P geo={GEO.sph} m="plasticoBrilho" c="#17121f" p={[0.032 * gx, -0.047 * despreza, 0.05]} s={[0.12, 0.13, 0.044]} />
      <P geo={GEO.sphL} m="plasticoBrilho" c="#ffffff" o={{ em: "#ffffff", ei: 0.6 }} p={[0.03 * gx - 0.025, 0.03 - 0.045 * despreza, 0.072]} s={0.035} /><group position={[0, 0, 0.012]} rotation={[0, 0, -k * 0.16 * despreza]} scale={[0.285, 0.305, 0.17]}><P geo={GEO.hemi} m="liso" c="#4a94d6" o={{ r: [0.15, 0.3], cf: 0.8, lado: THREE.DoubleSide }} r={[mix(-1.25, 1.45, cl(pisca * 0.94 + 0.36 * despreza * (1 - pisca))) - 0.25, 0, 0]} traco /></group></group></group>)}
  <Nad p={[0, 0.3, -0.02]} r={[0, 0, PI / 2 + 0.1 * Math.sin(t * 2)]} s={[0.9, 1.15, 1]} /><Nad p={[0, -0.31, -0.02]} r={[0, 0, -PI / 2]} s={[0.5, 0.8, 1]} />
  <group position={[0.02 * despreza, -0.15, 0.17]} rotation={[0, 0, 0.12 * despreza]}><P geo={GEO.torF} m="borracha" c="#ff9ab0" o={{ r: [0.2, 0.4] }} s={[0.17 + 0.03 * g * (1 - despreza), 0.1 * (1 - 0.6 * despreza) + 0.03 * g * (1 - despreza), 0.12]} traco /><P geo={GEO.sphL} m="borracha" c="#5a2a3a" s={[0.09, 0.045 * (1 - 0.8 * despreza), 0.02]} /></group>
  {[[0.12, 0.27, 0.02], [-0.3, 0.1, 0.018], [0.02, -0.27, 0.022], [-0.1, 0.22, 0.013], [0.33, -0.06, 0.015]].map(([x, y, q], i) => <P key={i} geo={GEO.sphL} m="vidro" c="#eaf8ff" o={{ op: 0.6 }} p={[x, y, z(x, y)]} s={[q, q * 1.35, q * 0.6]} sh={false} traco={false} />)}</group></NaMao>); };

