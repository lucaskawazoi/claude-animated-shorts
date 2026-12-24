// «O nada»: um bicho feito de folha de caderno em branco, do tamanho de um prédio, de coleira. Os olhos são dois buracos: dá para ver o céu por eles.
// O que só quem revê acha: cada calombo da beirada é uma coisa perdida (meia, chave, guarda-chuva, tampa de pote), sem cor nenhuma.
import React from "react";
import * as THREE from "three";
import { PI, V3 } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, Tubo, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { COLEIRA } from "../tp4/quase";

export const PAPEL = "#ffffff";
/** folha de caderno: pauta azul clarinha e a margem rosa; de longe, branco puro */
const pautaT = (n: number, op = 0.5) => desenho(`pauta-${n}-${op}`, 2, 1, 512, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 1); g.strokeStyle = `rgba(120,170,245,${op})`; g.lineWidth = 0.006; for (let i = 1; i < n; i++) { const y = -0.5 + i / n; g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y); g.stroke(); } });
const papM = (n = 0) => toonM(PAPEL, "skin", n ? pautaT(n) : undefined, { em: "#ffffff", ei: 0.2 });
/** corpo: pera de papel, sem pescoço (a coleira faz o pescoço) */
const CORPO = (() => { const p = [[0.001, 0], [1.35, 0.02], [1.72, 0.3], [1.78, 0.9], [1.6, 1.7], [1.25, 2.35], [0.95, 2.8], [0.7, 3.05], [0.001, 3.1]].map(([x, y]) => new THREE.Vector2(x, y)); return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(90).map((q) => q.setX(Math.max(0.001, q.x))), 72); })();
type Peca = React.FC<{ p: V3; r?: V3; s?: number }>;
const B = ({ geo, p, r, s, ol = 1, n }: { geo: THREE.BufferGeometry; p?: V3; r?: V3; s?: V3 | number; ol?: number; n?: number }) => <TM geo={geo} c={PAPEL} p={p} r={r} s={s} mat={papM(n)} ol={ol} />;
const meiaG = (() => { const s = new THREE.Shape(); s.moveTo(-0.17, 0.5); s.lineTo(0.17, 0.5); s.lineTo(0.17, 0.02); s.bezierCurveTo(0.2, -0.16, 0.55, -0.14, 0.56, -0.34); s.bezierCurveTo(0.56, -0.5, 0.3, -0.5, 0.1, -0.48); s.bezierCurveTo(-0.16, -0.46, -0.2, -0.28, -0.17, 0); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 16 }); })();
const chaveG = (() => { const s = new THREE.Shape(); s.absarc(0, 0.34, 0.24, 0, PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0.38, 0.1, 0, PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 20 }); })();
const domo = new THREE.SphereGeometry(0.5, 32, 16, 0, PI * 2, 0, PI / 2);
export const Meia: Peca = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><B geo={meiaG} p={[0, 0, -0.06]} /></group>;
export const Chave: Peca = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><B geo={chaveG} p={[0, 0, -0.04]} /><Cx s={[0.1, 0.62, 0.1]} p={[0, -0.16, 0]} c={PAPEL} rd={0.02} mk="skin" /><Cx s={[0.18, 0.08, 0.1]} p={[0.11, -0.4, 0]} c={PAPEL} rd={0.02} mk="skin" /><Cx s={[0.14, 0.08, 0.1]} p={[0.1, -0.25, 0]} c={PAPEL} rd={0.02} mk="skin" /></group>;
export const GuardaChuva: Peca = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><B geo={domo} s={[1.5, 1.1, 1.5]} /><Seg a={[0, -0.6, 0]} b={[0, 0.72, 0]} r={0.035} c={PAPEL} mat={papM()} /></group>;
export const Tampa: Peca = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><B geo={GEO.cyl} s={[0.8, 0.12, 0.8]} /><B geo={GEO.sph} p={[0, 0.12, 0]} s={0.18} /></group>;
/** ônibus de brinquedo na mão dele; `c` = cor (o que ele acabou de pegar ainda tem cor) */
export const Onibus: React.FC<{ p: V3; r?: V3; s?: number; c?: string }> = ({ p, r, s = 1, c = "#ffb21a" }) => <group position={p} rotation={r} scale={s}><Cx s={[1.6, 0.7, 0.64]} p={[0, 0.45, 0]} c={c} rd={0.12} mk="body" /><Cx s={[1.62, 0.1, 0.66]} p={[0, 0.3, 0]} c="#e2352f" rd={0.02} noOl />{[-0.54, -0.18, 0.18, 0.54].map((x) => <Cx key={x} s={[0.27, 0.26, 0.68]} p={[x, 0.56, 0]} c="#bfe9ff" rd={0.03} mk="body" ol={0.7} />)}{[-0.5, 0.5].map((x) => <TM key={x} geo={GEO.cyl} c="#2b2550" p={[x, 0.1, 0]} r={[PI / 2, 0, 0]} s={[0.32, 0.7, 0.32]} />)}</group>;
const tagT = desenho("tag-nada", 1, 1, 300, (g) => { g.fillStyle = "#ffcf3a"; g.fillRect(-0.5, -0.5, 1, 1); g.strokeStyle = "#8a5200"; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.4, 0, PI * 2); g.stroke(); });
const braco = (a: V3, m: V3, b: V3, r = 0.4) => { const t = new Tubo(24, 20), c = new THREE.CatmullRomCurve3([a, m, b].map((v) => new THREE.Vector3(...v))); return t.set(c.getPoints(23), (u) => [r * (1 - 0.3 * u), r * (1 - 0.3 * u)], new THREE.Vector3(0, 0, 1)); };
const Mao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><B geo={GEO.sphM} s={[0.72, 0.62, 0.56]} />{[-0.24, 0, 0.24].map((x, i) => <B key={x} geo={GEO.capo} p={[x, 0.34 + (i === 1 ? 0.06 : 0), 0.04]} r={[0.25, 0, -x * 0.8]} s={[0.2, 0.22, 0.2]} />)}<B geo={GEO.capo} p={[0.4, 0.06, 0.08]} r={[0.2, 0, -1]} s={[0.18, 0.17, 0.18]} /></group>;
export type NadaP = { p?: V3; ry?: number; s?: number; cab?: V3; m0?: [V3, V3]; m1?: [V3, V3]; coleira?: boolean; ceu?: string; olho?: number; onibus?: boolean };
/** onde a coleira prende a guia, no espaço do corpo (antes de `s`, `ry`, `p`) */
export const ARGOLA: V3 = [0, 2.55, 1.3];
export const Nada: React.FC<NadaP> = ({ p = [0, 0, 0], ry = 0, s = 1, cab = [0.2, 0, 0.08], m0 = [[-2.5, 2.2, 0.5], [-2.65, 3.4, 0.7]], m1 = [[2.35, 1.6, 0.7], [2.3, 0.9, 1.5]], coleira = true, ceu = "#2b2496", olho = 1, onibus = true }) => {
  const g0 = React.useMemo(() => braco([-1.1, 2.3, 0.1], m0[0], m0[1]), [m0]), g1 = React.useMemo(() => braco([1.1, 2.3, 0.1], m1[0], m1[1]), [m1]);
  return (<Traco.Provider value={0.03 * s}><group position={p} rotation={[0, ry, 0]} scale={s}>
    <B geo={CORPO} n={26} /><B geo={g0} /><B geo={g1} /><Mao p={m0[1]} r={[0.2, 0.1, 0.12]} s={1.25} /><Mao p={[m1[1][0], m1[1][1], m1[1][2]]} r={[1.1, 0, 0]} s={1.25} />
    {onibus ? <Onibus p={[m0[1][0] + 0.05, m0[1][1] + 0.55, m0[1][2] + 0.25]} r={[0.06, 0.25, 0.14]} s={0.95} /> : null}
    <group position={[0, 3.75, 0.35]} rotation={cab}>
      <B geo={GEO.esf} s={[2.75, 2.35, 2.2]} n={18} />
      {[-1, 1].map((k) => <group key={k} position={[k * 0.56, 0.06, 1.0]} rotation={[0.02, k * 0.42, 0]}><mesh geometry={GEO.sphM} scale={[0.66, 0.86 * olho, 0.08]}><meshBasicMaterial color={INK} toneMapped={false} fog={false} /></mesh><mesh geometry={GEO.sphM} position={[0, -0.02, 0.03]} scale={[0.56, 0.74 * olho, 0.08]}><meshBasicMaterial color={ceu} toneMapped={false} fog={false} /></mesh>{[[0.1, 0.14, 0.1], [-0.1, -0.1, 0.055], [0.06, -0.2, 0.04]].map(([x, y, q], i) => <mesh key={i} geometry={GEO.sphL} position={[x, y * olho, 0.075]} scale={[q, q, 0.02]}><meshBasicMaterial color="#fff6c8" toneMapped={false} fog={false} /></mesh>)}</group>)}
      <group position={[0.02, -0.56, 0.95]} rotation={[0.42, 0, 0.05]}><mesh geometry={GEO.sphM} scale={[0.5, 0.17, 0.08]}><meshBasicMaterial color={INK} toneMapped={false} fog={false} /></mesh></group>
      <GuardaChuva p={[0.28, 1.12, -0.05]} r={[0.05, 0, -0.22]} s={0.8} /><Chave p={[-0.72, 1.12, 0]} r={[0, 0.1, 0.55]} s={0.95} /><Meia p={[1.36, 0.42, 0.1]} r={[0, 0.2, -1.05]} s={0.85} /><Tampa p={[-1.34, 0.28, 0.05]} r={[0.35, 0, 1.25]} s={0.8} />
    </group>
    {coleira ? <><group position={[0, 2.72, 0.08]} rotation={[PI / 2 + 0.12, 0, 0]}><TM geo={GEO.tor} c={COLEIRA} s={[2.05, 2.05, 2.3]} /></group><group position={[0, 2.3, 1.62]} rotation={[-0.1, 0, 0.08]}><TM geo={GEO.sph} c="#ffffff" map={tagT} s={[0.6, 0.6, 0.14]} /></group></> : null}
  </group></Traco.Provider>);
};
