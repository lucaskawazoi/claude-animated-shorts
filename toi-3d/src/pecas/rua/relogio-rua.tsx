// O relógio da esquina (arte 2): poste de ferro torneado, tambor com chapéu e duas caras do relógio da torre, só com ponteiro (o antigo tinha folhas com número). `u` 0..1 = o ponteiro grande dá um passo.
import React from "react";
import { PI, V3 } from "../../v4/num";
import { Cano, Torno } from "../formas";
import { RelogioGrande } from "../torre/relogio";
const T = "#2f7f6e", O = { sob: "#4a332d", gasto: 0.5, lasca: 0.25, mancha: 0.5 }, R = 0.42;
export const RelogioDaEsquina: React.FC<{ p: V3; ry?: number; s?: number; h?: number; m?: number; u?: number }> = ({ p, ry = 0, s = 1, h = 6, m = 51, u = 0 }) => { const e = u < 1 ? 1.25 * u * (2 - u) : 1; return (<group position={p} rotation={[0, ry, 0]} scale={s}>
  <Torno pts={[[0, 0], [0.24, 0], [0.24, 0.07], [0.2, 0.1], [0.17, 0.12], [0.15, 0.3], [0.16, 0.33], [0.13, 0.37], [0.085, 0.42], [0.068, 0.6], [0.062, 1.2], [0.08, 1.22], [0.08, 1.28], [0.06, 1.3], [0.052, 2.18], [0.085, 2.22], [0.1, 2.3], [0.06, 2.36], [0.05, 2.46], [0, 2.46]]} m="metalPintado" c={T} o={O} seg={24} />
  <Torno pts={[[0, -0.13], [0.49, -0.13], [0.525, -0.11], [0.53, -0.07], [0.5, -0.05], [0.5, 0.05], [0.53, 0.07], [0.525, 0.11], [0.49, 0.13], [0, 0.13]]} p={[0, 2.93, 0]} r={[PI / 2, 0, 0]} m="metalPintado" c="#38b4a6" o={O} seg={48} />
  <Torno pts={[[0.2, 0], [0.21, 0.03], [0.12, 0.08], [0.05, 0.12], [0.035, 0.17], [0.055, 0.21], [0.04, 0.25], [0, 0.28]]} p={[0, 3.42, 0]} m="metalPintado" c="#ff6f5e" o={O} seg={24} />
  {[-1, 1].map((k) => <Cano key={k} pts={[[k * 0.05, 2.2, 0], [k * 0.24, 2.18, 0], [k * 0.34, 2.32, 0], [k * 0.26, 2.42, 0], [k * 0.2, 2.34, 0]]} d={0.028} m="metalPintado" c={T} o={O} />)}
  {[0, PI].map((a) => <group key={a} position={[0, 2.93, 0]} rotation={[0, a, 0]}><RelogioGrande p={[0, 0, 0.15]} r={R} h={h} m={m + e} /></group>)}
</group>); };
