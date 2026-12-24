// O medidor de ar do TP9: latão, mostrador sem número (verde, amarelo, vermelho), ponteiro e fenda de moeda. Vai no peito de todo mundo.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Def } from "../v4/atuar";
import { GEO, INK, Seg, TM, desenho, toonM } from "../v4/malha";
import { V3, PI } from "../v4/num";

const mostrador = () => desenho("tp9-mostrador", 2, 2, 220, (g) => {
  g.fillStyle = "#fffdf4"; g.beginPath(); g.arc(0, 0, 1, 0, PI * 2); g.fill();
  const cores = ["#3ecf6a", "#8ed84a", "#ffd23f", "#ff9a2e", "#f0392f"]; // o canvas de `desenho` tem y para cima
  cores.forEach((c, i) => { const a = PI * 1.12 - (i * PI * 1.24) / 5, b = PI * 1.12 - ((i + 1) * PI * 1.24) / 5; g.beginPath(); g.arc(0, -0.06, 0.8, a, b, true); g.arc(0, -0.06, 0.48, b, a, false); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 0.035; g.strokeStyle = INK; g.stroke(); });
});
/** caixinha da fenda */
const caixaG = new RoundedBoxGeometry(1, 1, 1, 3, 0.16);
const aroG = new THREE.TorusGeometry(1, 0.13, 12, 40);
/** `k` = ponteiro (0 verde à esquerda, 1 vermelho à direita); `s` = raio em metros; `fenda` acesa quando cobra */
export const Medidor: React.FC<{ k?: number; s?: number; fenda?: number }> = ({ k = 0.1, s = 0.1, fenda = 0 }) => { const a = PI * 1.12 - k * PI * 1.24;
  return (<group scale={s}><TM geo={GEO.cyl} c="#d99a2b" r={[PI / 2, 0, 0]} s={[2.1, 0.5, 2.1]} /><TM geo={aroG} c="#f4c04a" p={[0, 0, 0.26]} />
    <mesh material={toonM("#ffffff", "skin", mostrador())} position={[0, 0, 0.27]}><circleGeometry args={[0.96, 40]} /></mesh>
    <Seg a={[0, -0.06, 0.33]} b={[0.72 * Math.cos(a), -0.06 + 0.72 * Math.sin(a), 0.33]} r={0.065} c="#e5252a" ol={0.5} /><TM geo={GEO.sph} c="#f4c04a" p={[0, -0.06, 0.34]} s={[0.3, 0.3, 0.16]} ol={0.5} />
    <TM geo={caixaG} c="#f4c04a" p={[0, 1.2, 0]} s={[0.95, 0.4, 0.46]} /><TM geo={caixaG} c={fenda ? "#ff5a3c" : INK} p={[0, 1.34, 0.02]} s={[0.62, 0.16, 0.14]} noOl /></group>); };
/** a mesma pessoa, com o medidor no peito (e sem o enfeite que ela tinha ali) */
export const comMedidor = (d: Def, k = 0.1, s = 0.1, o: { p?: V3; fenda?: number } = {}): Def => ({ ...d, pessoa: { ...(d as any).pessoa, Peito: ({ r }: { r: number }) => <group position={[o.p?.[0] ?? 0, o.p?.[1] ?? -0.02, r + 0.02 + (o.p?.[2] ?? 0)]} rotation={[-0.12, 0, 0]}><Medidor k={k} s={s} fenda={o.fenda} /></group> } } as Def);
