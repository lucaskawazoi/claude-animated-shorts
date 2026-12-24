// Luz da v4: sol forte com sombra dura e comprida, sombra do cenário puxada para o azul-violeta, e uma luz de frente fraca para o branco
// das cabeças nunca virar cinza. `alvo` = onde está a ação (o mapa de sombra anda com ela, por isso fica nítido).
import React from "react";
import * as THREE from "three";
import { V3 } from "./num";
import { Ambiente } from "../pecas/luz";
import { arte2 } from "../pecas/arte";

const Dir: React.FC<{ dir: V3; alvo: V3; c: string; i: number; r?: number; far?: number; sombra?: boolean; map?: number; bias?: number; /** arte 2: quanto a sombra abre com a distância (0.05 = sol, 0.3 = lustre, 0.6 = janela) */ mole?: number }> = ({ dir, alvo, c, i, r = 8, far = 60, sombra, map = 4096, bias = -0.0004, mole = 0.22 }) => {
  const L = React.useMemo(() => { const l = new THREE.DirectionalLight(); l.castShadow = !!sombra; if (sombra) { l.shadow.mapSize.set(map, map); l.shadow.bias = bias; l.shadow.normalBias = 0.012; l.shadow.radius = 1.6; } return l; }, [sombra, map, bias]);
  const n = Math.hypot(...dir), D = far * 0.45; L.color.set(c); L.intensity = i; L.position.set(alvo[0] + (dir[0] / n) * D, alvo[1] + (dir[1] / n) * D, alvo[2] + (dir[2] / n) * D); L.target.position.set(...alvo); L.target.updateMatrixWorld();
  if (sombra) { L.shadow.radius = arte2() ? (mole * far) / (2 * r) : 1.6; const s = L.shadow.camera; s.left = -r; s.right = r; s.top = r; s.bottom = -r; s.near = 0.02 * far; s.far = far; s.updateProjectionMatrix(); }
  return <><primitive object={L} /><primitive object={L.target} /></>;
};
/** dia: `dir` = de onde vem o sol (padrão: alto, da esquerda e da frente), sombra cai para trás e para a direita */
type SolP = { alvo: V3; r?: number; dir?: V3; i?: number; far?: number; ceu?: string; chao?: string; amb?: number; cor?: string; frente?: V3 };
/** arte 2: a matéria nova já devolve luz do ambiente; o hemisfério forte do desenho estourava branco e cor. Sol um pouco mais forte, céu mais baixo, reflexo de rua */
const SolNovo: React.FC<SolP> = ({ alvo, r = 8, dir = [-0.62, 0.95, 0.62], i = 2.35, far = 60, ceu = "#d5defa", chao = "#d9ab86", amb = 1.62, cor = "#fff5e0", frente }) => (<>
  <Ambiente a="rua" i={0.2 * amb} /><hemisphereLight args={[ceu, chao, amb * 0.5]} />
  <Dir dir={dir} alvo={alvo} c={cor} i={i * 1.12} r={r} far={far} sombra mole={0.06} />{frente ? <Dir dir={frente} alvo={alvo} c="#ffffff" i={0.3} /> : null}</>);
export const Sol: React.FC<SolP> = (p) => (arte2() ? <SolNovo {...p} /> : <SolVelho {...p} />);
const SolVelho: React.FC<SolP> = ({ alvo, r = 8, dir = [-0.62, 0.95, 0.62], i = 2.35, far = 60, ceu = "#d5defa", chao = "#c3b4e6", amb = 1.62, cor = "#fff5e0", frente }) => (<>
  <hemisphereLight args={[ceu, chao, amb]} />
  <Dir dir={dir} alvo={alvo} c={cor} i={i} r={r} far={far} sombra mole={0.06} />
  {frente ? <Dir dir={frente} alvo={alvo} c="#ffffff" i={0.5} /> : null}
</>);
export { Dir };
