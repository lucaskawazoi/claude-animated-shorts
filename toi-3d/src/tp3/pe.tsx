// O pé descalço (o filme inteiro olha para ele): encaixa em `pes` do Ator, no lugar do tênis. `sola` = 0 limpa … 1 verde de capim.
import React from "react";
import { TM } from "./t3";
import { PeNuFora, arte2 } from "./novo";
import { Def } from "../v4/atuar";
import { GEO } from "../v4/malha";
/** `i` = 0 pé da esquerda da tela, 1 da direita; `enc` = dedos encolhidos (medo) 0..1; `abre` = dedos abertos */
export const PeNu: React.FC<{ d: Def; i: number; sola?: number; enc?: number; abre?: number; c?: string }> = ({ d, i, sola = 0, enc = 0, abre = 0, c = "#ffffff" }) => { if (arte2()) return <PeNuFora {...{ d, i, sola, enc, abre, c }} />; const k = d.lR / 0.095, s = i ? 1 : -1;
  const D: [number, number, number][] = [[-0.076, 0.262, 0.104], [-0.012, 0.272, 0.066], [0.036, 0.258, 0.06], [0.078, 0.232, 0.054], [0.113, 0.198, 0.05]]; // dedão para dentro
  return (<group scale={[k * s, k, k]}><TM geo={GEO.sph} c={c} mk="skin" p={[0.006, -0.02, 0.125]} s={[0.222, 0.13, 0.2]} /><TM geo={GEO.sph} c={c} mk="skin" p={[0.012, -0.014, 0.045]} s={[0.186, 0.146, 0.345]} /><TM geo={GEO.sph} c={c} mk="skin" p={[0, -0.022, -0.035]} s={[0.17, 0.155, 0.18]} /><TM geo={GEO.sph} c={c} mk="skin" p={[0, 0.03, 0.02]} s={[0.165, 0.17, 0.2]} noOl />
    {D.map(([x, z, r], n) => <group key={n} position={[x * (1 + 0.28 * abre), -0.035, z - 0.035]} rotation={[-0.55 * abre + 0.9 * enc, 0, 0]}><TM geo={GEO.sph} c={c} mk="skin" p={[0, 0, 0.035]} s={[r, r * 0.92, r * 1.25]} ol={0.8} /></group>)}
    {/* a sola: rosa bem claro na frente e no calcanhar, uma covinha no arco */}<TM geo={GEO.sph} c="#ffbfc8" p={[0.006, -0.046, 0.14]} s={[0.178, 0.09, 0.126]} noOl /><TM geo={GEO.sph} c="#ffbfc8" p={[0, -0.054, -0.042]} s={[0.122, 0.1, 0.124]} noOl />{[0, 1].map((n) => <TM key={`v${n}`} geo={GEO.capo} c="#d9b8c8" p={[-0.034 + 0.016 * n, -0.08 + 0.004 * n, 0.045 - 0.014 * n]} r={[Math.PI / 2, 0, 0.3]} s={[0.005, 0.03 - 0.008 * n, 0.005]} noOl />)}
    {sola > 0.02 ? <><TM geo={GEO.sph} c="#3fae4a" p={[0, -0.052, 0.09]} s={[0.186 * sola, 0.1, 0.27 * sola]} noOl /><TM geo={GEO.sph} c="#3fae4a" p={[0, -0.056, -0.035]} s={[0.15 * sola, 0.115, 0.15 * sola]} noOl />{D.map(([x, z, r], n) => <TM key={n} geo={GEO.sph} c="#3fae4a" p={[x, -0.052, z]} s={[r * 0.86, r * 0.75, r * 1.05]} noOl />)}</> : null}</group>); };
