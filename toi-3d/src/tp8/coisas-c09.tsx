// CENA 9 · a caixa de sapato da dona Nora e o rato (esboço: a arte dos objetos vai ser refeita).
import React from "react";
import { GEO, Seg, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import type { V3 } from "../v4/num";
import { arte2 } from "../pecas/arte";
import { Caixa9N, Rato2, Tampa9N } from "./miudos-arte2";
import { Olho } from "./medos";
import { Tb } from "./medos2";

/** caixa de sapato aberta em cima (centro em `p`; 34 × 13 × 22 cm) */
export const Caixa9: typeof Caixa9V = (p) => (arte2() ? <Caixa9N {...p} /> : <Caixa9V {...p} />);
const Caixa9V: React.FC<{ p: V3; ry?: number; r?: V3 }> = ({ p, ry = 0, r }) => <group position={p} rotation={r ?? [0, ry, 0]}><Cx s={[0.34, 0.014, 0.22]} p={[0, -0.058, 0]} c="#c98f4c" rd={0.004} />{([[0, 0.104, 0.34, 0.014], [0, -0.104, 0.34, 0.014], [0.164, 0, 0.014, 0.2], [-0.164, 0, 0.014, 0.2]] as const).map(([x, z, a, b], i) => <Cx key={i} s={[a, 0.13, b]} p={[x, 0, z]} c="#d9a566" rd={0.004} ol={0.7} />)}</group>;
/** a tampa */
export const Tampa9: typeof Tampa9V = (p) => (arte2() ? <Tampa9N {...p} /> : <Tampa9V {...p} />);
const Tampa9V: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => <group position={p} rotation={r}><Cx s={[0.37, 0.04, 0.25]} p={[0, 0, 0]} c="#e8694a" rd={0.01} ol={0.8} /></group>;
/** o rato: 14 cm, de pé, patas no peito. A frente é +z; ele não pisca e não vira */
export const Rato9: typeof Rato9V = (p) => (arte2() ? <Rato2 {...p} /> : <Rato9V {...p} />);
const Rato9V: React.FC<{ p: V3; ry?: number; sobe?: number; s?: number; t: number; ol?: [number, number] }> = ({ p, ry = 0, sobe = 0.35, s = 1, t, ol = [0, 0.55] }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}><Traco.Provider value={0.0045 * s}><TM geo={GEO.sph} c="#b9b2d6" p={[0, 0.042, -0.01]} s={[0.082, 0.1, 0.084]} /><TM geo={GEO.sph} c="#f1ecff" p={[0, 0.042, 0.012]} s={[0.054, 0.076, 0.056]} noOl /><Tb a={[0, 0.012, -0.045]} m={[0.06, 0.01 + 0.012 * Math.sin(t * 2.1), -0.09]} b={[0.095, 0.07 + 0.014 * Math.sin(t * 2.1), -0.05]} r={[0.007, 0.003]} c="#ff9fb8" />
    {([-1, 1] as const).map((k) => <TM key={k} geo={GEO.sphL} c="#ffc2d2" p={[k * 0.014, 0.058, 0.044]} s={0.017} ol={0.6} />)}
    <group position={[0, 0.098, 0]} rotation={[-sobe, 0, 0]}><TM geo={GEO.sph} c="#b9b2d6" p={[0, 0.012, 0.004]} s={[0.096, 0.084, 0.09]} /><TM geo={GEO.sph} c="#d6d0ec" p={[0, -0.002, 0.044]} s={[0.05, 0.038, 0.05]} noOl />{([-1, 1] as const).map((k) => <React.Fragment key={k}><group position={[k * 0.047, 0.055, -0.006]} rotation={[0, k * 0.25, -k * 0.35]}><TM geo={GEO.sph} c="#b9b2d6" s={[0.062, 0.066, 0.02]} /><TM geo={GEO.sph} c="#ff9fb8" p={[0, -0.002, 0.007]} s={[0.044, 0.048, 0.014]} noOl /></group><Olho p={[k * 0.022, 0.02, 0.032]} r={0.0185} g={ol} ab={1.1} br={0.5} lado={-k} pele="#b9b2d6" pu={1.1} />{[-1, 0, 1].map((i) => <Seg key={i} a={[k * 0.02, -0.004 + i * 0.003, 0.06]} b={[k * 0.062, -0.004 + i * 0.014 + 0.002 * Math.sin(t * 9), 0.052]} r={0.0011} c="#5a4f86" noOl />)}</React.Fragment>)}<TM geo={GEO.sphL} c="#ff6f8f" p={[0, 0.004 + 0.0012 * Math.sin(t * 17), 0.071]} s={0.015} ol={0.6} /></group></Traco.Provider></group>);
