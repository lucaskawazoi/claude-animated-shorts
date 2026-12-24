// TP2 · objetos do episódio usados por mais de uma cena.
import React from "react";
import * as THREE from "three";
import { GEO, TM } from "../v4/malha";
import { V3 } from "../v4/num";
import { Raio } from "../v4/ator";
import { Fino } from "../v4/coisas-l2";
import { arte2 } from "../pecas/arte";
import { PoteNovo } from "../pecas/roupa/Pote";
/** o pote da cantina: vidro com azeitonas e a tampa que ninguém abre. Base em y = 0, 0,34 m de altura */
const PoteVelho: React.FC<{ p: V3; r?: V3; s?: number; /** a tampa: `sobe` metros acima do lugar, `gira` radianos */ sobe?: number; gira?: number }> = ({ p, r, s = 1, sobe = 0, gira = 0 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#a7cf4b" p={[0, 0.13, 0]} s={[0.25, 0.26, 0.25]} />
  {Array.from({ length: 16 }, (_, i) => { const a = -1.25 + (i % 4) * 0.83 + (i % 8 > 3 ? 0.4 : 0), y = 0.05 + Math.floor(i / 4) * 0.055; return <group key={i} position={[Math.sin(a) * 0.118, y, Math.cos(a) * 0.118]}><TM geo={GEO.sph} c="#5f8f22" s={[0.058, 0.05, 0.03]} ol={0.5} /><TM geo={GEO.sphL} c="#e8402f" p={[Math.sin(a) * 0.012, 0, Math.cos(a) * 0.014]} s={0.018} noOl /></group>; })}
  <group position={[0, sobe, 0]} rotation={[0, gira, 0]}><TM geo={GEO.cyl} c="#ffd23f" p={[0, 0.295, 0]} s={[0.265, 0.07, 0.265]} />{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI; return <TM key={i} geo={GEO.sphL} c="#e0a21a" p={[Math.sin(a) * 0.132, 0.295, Math.cos(a) * 0.132]} r={[0, a, 0]} s={[0.018, 0.06, 0.012]} noOl />; })}</group></group>);

/** na arte 2, o pote vem de `src/pecas/roupa/Pote.tsx` */
export const Pote: React.FC<React.ComponentProps<typeof PoteNovo>> = (p) => (arte2() ? <PoteNovo {...p} /> : <PoteVelho {...p} />);
/** o topete aceso: raio de luz por cima do dele. Vai em `cabeca` do herói; `s` cresce com o número de pessoas */
export const Aceso: React.FC<{ s?: number; c?: string; r?: number }> = ({ s = 1.7, c = "#fff04a", r = 0 }) => (s < 0.05 ? null : <group rotation={[0, 0, r]}><Raio p={[0.0, 0.4, 0.02]} r={[0, 0, -0.1]} s={[s, s * 1.12, 1.2]} c={c} b={0.2} /></group>);
/** a caneta do professor Gil (a narração diz «caneta»). Ponta na origem, corpo em +y, medidas do `Lapis` de coisas-l2 */
export const Caneta: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number; c?: string }> = ({ p, r, q, s = 1, c = "#3f86e0" }) => (<Fino v={0.0014 * s}><group position={p} rotation={r} quaternion={q} scale={s}><TM geo={GEO.cone} c="#e4e8f4" p={[0, 0.0085, 0]} r={[Math.PI, 0, 0]} s={[0.0078, 0.017, 0.0078]} /><TM geo={GEO.cyl} c={c} p={[0, 0.065, 0]} s={[0.0092, 0.098, 0.0092]} /><TM geo={GEO.cyl} c="#ffd23f" p={[0, 0.022, 0]} s={[0.0098, 0.006, 0.0098]} noOl /><TM geo={GEO.cyl} c="#27327e" p={[0, 0.13, 0]} s={[0.0104, 0.034, 0.0104]} /><TM geo={GEO.cyl} c="#e4e8f4" p={[0.0068, 0.121, 0.001]} s={[0.0026, 0.04, 0.0026]} /></group></Fino>);
