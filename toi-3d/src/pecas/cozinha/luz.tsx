// A LUZ da cozinha (arte 2): uma lâmpada só, quente e baixa, em cima da mesa; o luar que entra pela janela; o rosto sempre legível.
//   <LuzCozinha alvo={[0, 0.8, -0.5]} r={1.9} k={1} frio={1} dia={0} />
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../v4/num";
import { Ambiente } from "../luz";

type FocoP = { p: V3; alvo: V3; c: string; i: number; /** meia abertura do cone (rad) e quanto da borda é macia */ ang?: number; pen?: number; /** queda com a distância */ dec?: number; /** tamanho da lâmpada (m): quanto a sombra abre longe do contato */ tam?: number; map?: number; perto?: number; longe?: number; /** parte do cone que o mapa de sombra cobre */ foca?: number; sombra?: boolean };
/** um foco de luz. Com `sombra`, ela é nítida no contato e larga longe. `perto` alto = o mapa enxerga milímetros: é o que segura a sombra do prato na mesa */
export const Foco: React.FC<FocoP> = ({ p, alvo, c, i, ang = 1.2, pen = 0.6, dec = 1, tam = 0.16, map = 2048, perto = 0.35, longe = 6, foca = 1, sombra = true }) => {
  const L = React.useMemo(() => { const l = new THREE.SpotLight(); l.castShadow = sombra; if (sombra) { l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0001; l.shadow.normalBias = 0.004; } return l; }, [map, sombra]);
  L.color.set(c); L.intensity = i; L.angle = ang; L.penumbra = pen; L.decay = dec; L.distance = 0; L.position.set(...p); L.target.position.set(...alvo); L.target.updateMatrixWorld();
  if (sombra) { L.shadow.focus = foca; L.shadow.camera.near = perto; L.shadow.camera.far = longe; L.shadow.radius = tam / (2 * Math.tan(ang * foca) * ((longe * perto) / (longe - perto))); }
  return <><primitive object={L} /><primitive object={L.target} /></>; };

const N = { hc: "#a4b8ff", hg: "#c0935c", hi: 0.85, lc: "#ffd09a", li: 4.4, lp: [0, 1.88, -0.1] as V3, ang: 1.35, pen: 0.6, dec: 1, tam: 0.16, foca: 0.88, fc: "#fff0dc", fi: 0.62, fr: 2.6, mc: "#7f9bff", mi: 1.0, ei: 0.5 };
/** luz do jantar (arte 2). Mesma assinatura da `LuzCoz`: `alvo`/`r` = onde está a ação · `k` = força do lustre · `frio` = força da janela · `dir` = de onde vem a luz do rosto · `dia` = 1 é manhã de sol pela janela */
export const LuzCozinha: React.FC<{ alvo?: V3; r?: number; k?: number; frio?: number; dir?: V3; dia?: number }> = ({ alvo = [0, 0.8, -0.5], k = 1, frio = 1, dir = [0.32, 1, 0.75], dia = 0 }) => { const q = { ...N, ...((globalThis as any).__luz ?? {}) } as typeof N, D = 4, d: V3 = [dir[0] * 1.2, dir[1] * 0.55, dir[2] * 1.3], n = Math.hypot(...d) / D;
  return (<><hemisphereLight args={[q.hc, q.hg, q.hi * (0.6 + 0.4 * k)]} />
    <Foco p={q.lp} alvo={[q.lp[0], 0, q.lp[2]]} c={q.lc} i={q.li * k} ang={q.ang} pen={q.pen} dec={q.dec} tam={q.tam} foca={q.foca} />
    <Foco p={[alvo[0] + d[0] / n, alvo[1] + d[1] / n, alvo[2] + d[2] / n]} alvo={alvo} c={q.fc} i={q.fi * (0.4 + 0.6 * k)} ang={Math.atan(q.fr / D)} pen={1} dec={0} sombra={false} />
    <Foco p={[-0.35, 3, -3.6]} alvo={[0, 0.9, -0.9]} c={dia > 0.5 ? "#ffe9c8" : q.mc} i={mix(q.mi, 2.2, dia) * frio} ang={0.42} pen={0.8} dec={0} sombra={false} /><Ambiente a={dia > 0.5 ? "manha" : "noite"} i={q.ei} /></>); };
