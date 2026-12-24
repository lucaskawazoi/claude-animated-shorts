// A LUZ da cozinha (arte 2): o lustre de verdade em cima da mesa, a janela fria atrás, o rosto sempre legível.
//   <LuzCozinha alvo={[0, 0.8, -0.5]} r={1.9} k={1} frio={1} dia={0} />
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../v4/num";
import { Dir } from "../../v4/luz";
import { Ambiente } from "../luz";

/** o lustre de verdade: cone largo, sombra que abre com a distância, cai com a distância */
const Foco: React.FC<{ p: V3; alvo: V3; c: string; i: number; ang?: number; tam?: number; map?: number }> = ({ p, alvo, c, i, ang = 1.2, tam = 0.22, map = 2048 }) => { const L = React.useMemo(() => { const l = new THREE.SpotLight(); l.castShadow = true; l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.012; l.penumbra = 0.7; l.decay = 1.35; return l; }, [map]); const n = 0.1, f = 6; L.color.set(c); L.intensity = i; L.angle = ang; L.distance = 0; L.position.set(...p); L.target.position.set(...alvo); L.target.updateMatrixWorld(); L.shadow.camera.near = n; L.shadow.camera.far = f; L.shadow.radius = tam / (2 * Math.tan(ang) * ((f * n) / (f - n))); return <><primitive object={L} /><primitive object={L.target} /></>; };
/** luz do jantar (arte 2). Mesma assinatura da `LuzCoz`: `alvo`/`r` = onde está a ação · `k` = força do lustre · `frio` = força da janela · `dir` = de onde vem a luz do rosto */
export const LuzCozinha: React.FC<{ alvo?: V3; r?: number; k?: number; frio?: number; dir?: V3; dia?: number }> = ({ alvo = [0, 0.8, -0.5], r = 1.9, k = 1, frio = 1, dir = [0.32, 1, 0.75], dia = 0 }) => (<><hemisphereLight args={[dia > 0.5 ? "#dfe9ff" : "#a9a6e0", "#a8604e", mix(0.5, 0.95, dia) * (0.6 + 0.4 * k)]} />
  <Foco p={[0, 1.86, -0.1]} alvo={[0, 0, -0.1]} c="#ffc98c" i={4.6 * k} />
  <Dir dir={[dir[0] * 1.2, dir[1] * 0.55, dir[2] * 1.3]} alvo={alvo} c="#ffdfb8" i={0.62 * k} r={r} far={12} />
  <Dir dir={[-0.15, 0.42, -1]} alvo={alvo} c={dia > 0.5 ? "#ffe9c8" : "#8c9bff"} i={mix(0.6, 1.6, dia) * frio} /><Ambiente a={dia > 0.5 ? "manha" : "noite"} i={0.5} /></>);
