// A LUZ da cozinha (arte 2): uma lâmpada só, quente e baixa, em cima da mesa; o luar que entra pela janela; o rosto sempre legível.
//   <LuzCozinha alvo={[0, 0.8, -0.5]} r={1.9} k={1} frio={1} dia={0} />
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../v4/num";
import { Dir } from "../../v4/luz";
import { Ambiente } from "../luz";

const RAPIDO = !!(globalThis as any).__rapido, G = Math.PI / 180;
/** o palco: a mesa recebe `x` vezes mais que o resto. Textura que o foco projeta: `x` até `a` graus do eixo, 1 a partir de `b` */
const palcos = new Map<string, THREE.DataTexture>();
const palco = (x: number, a: number, b: number, meia: number) => { const k = `${x}|${a}|${b}|${meia}`, ja = palcos.get(k); if (ja) return ja; const n = 128, D = new Uint16Array(n * n * 4), t1 = Math.tan(meia); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const g = Math.atan(Math.hypot((i + 0.5) / n * 2 - 1, (j + 0.5) / n * 2 - 1) * t1) / G, u = Math.min(1, Math.max(0, (g - a) / (b - a))), v = 1 + (x - 1) * (1 - u * u * (3 - 2 * u)); for (let c = 0; c < 4; c++) D[(j * n + i) * 4 + c] = THREE.DataUtils.toHalfFloat(c < 3 ? v : 1); }
  const t = new THREE.DataTexture(D, n, n, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; palcos.set(k, t); return t; };

type FocoP = { p: V3; alvo: V3; c: string; i: number; /** meia abertura do cone (rad) e quanto da borda é macia */ ang?: number; pen?: number; /** queda com a distância */ dec?: number; /** some nesta distância */ ate?: number; /** tamanho da lâmpada (m): quanto a sombra abre longe do contato */ tam?: number; map?: number; perto?: number; longe?: number; /** parte do cone que o mapa de sombra cobre */ foca?: number; sombra?: boolean; /** [vezes, de, até]: o miolo do cone mais forte, em graus */ miolo?: [number, number, number] };
/** um foco de luz. Com `sombra`, ela é nítida no contato e larga longe. `perto` alto = o mapa enxerga milímetros: é o que segura a sombra do prato na mesa */
export const Foco: React.FC<FocoP> = ({ p, alvo, c, i, ang = 1.2, pen = 0.6, dec = 1, ate = 0, tam = 0.16, map = RAPIDO ? 2048 : 4096, perto = 0.35, longe = 6, foca = 1, sombra = true, miolo }) => {
  const L = React.useMemo(() => { const l = new THREE.SpotLight(); l.castShadow = sombra; if (sombra) { l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0001; l.shadow.normalBias = 0.004; } return l; }, [map, sombra]);
  L.color.set(c); L.intensity = i; L.angle = ang; L.penumbra = pen; L.decay = dec; L.distance = ate; L.position.set(...p); L.target.position.set(...alvo); L.target.updateMatrixWorld(); L.map = miolo ? palco(...miolo, ang * foca) : null;
  if (sombra) { L.shadow.focus = foca; L.shadow.camera.near = perto; L.shadow.camera.far = longe; L.shadow.radius = tam / (2 * Math.tan(ang * foca) * ((longe * perto) / (longe - perto))); }
  return <><primitive object={L} /><primitive object={L.target} /></>; };

const N = { hc: "#9cc4ff", hg: "#c8a860", hi: 0.42, lc: "#ffe0b0", li: 2.26, lp: [0, 1.88, -0.1] as V3, ang: 1.42, pen: 0.35, dec: 0.6, tam: 0.16, foca: 0.87, mio: [1.92, 36, 47] as [number, number, number], fc: "#fff0dc", fi: 1.35, fr: 2.1, di: 0.25, cc: "#8fb4ff", ci: 1.0, mc: "#6f8dff", mi: 9, ei: 0.5 };
/** luz do jantar (arte 2). Mesma assinatura da `LuzCoz`: `alvo`/`r` = onde está a ação · `k` = força do lustre · `frio` = força da janela · `dir` = de onde vem a luz do rosto · `dia` = 1 é manhã de sol pela janela */
export const LuzCozinha: React.FC<{ alvo?: V3; r?: number; k?: number; frio?: number; dir?: V3; dia?: number }> = ({ alvo = [0, 0.8, -0.5], r = 1.9, k = 1, frio = 1, dir = [0.32, 1, 0.75], dia: dia0 = 0 }) => { const q = { ...N, ...((globalThis as any).__luz ?? {}) } as typeof N, dia = (q as any).dia ?? dia0, D = 4, d: V3 = [dir[0] * 1.2, dir[1] * 0.55, dir[2] * 1.3], n = Math.hypot(...d) / D, ka = 0.6 + 0.4 * k, sol = dia > 0.5;
  return (<><hemisphereLight args={[sol ? "#e4edff" : q.hc, sol ? "#e3bd92" : q.hg, mix(q.hi * ka, 1.5, dia)]} />
    {/* a primeira direcional também diz à pele de onde vem a luz */}<Dir dir={d} alvo={alvo} c={q.fc} i={mix(q.di * ka, 0.7, dia)} r={r} far={12} />
    <Foco p={[alvo[0] + d[0] / n, alvo[1] + d[1] / n, alvo[2] + d[2] / n]} alvo={alvo} c={q.fc} i={mix(q.fi * (0.4 + 0.6 * k), 0.9, dia)} ang={Math.atan(q.fr / D)} pen={1} dec={0} sombra={false} />
    <Foco p={q.lp} alvo={[q.lp[0], 0, q.lp[2]]} c={q.lc} i={q.li * k * (1 - 0.9 * dia)} ang={q.ang} pen={q.pen} dec={q.dec} tam={q.tam} foca={q.foca} miolo={q.mio} sombra={!sol} />
    <pointLight position={[0, 2.45, 0.2]} color={sol ? "#fff4e0" : q.cc} intensity={mix(q.ci, 1.2, dia) * ka} decay={1} />
    {sol ? <Foco p={[-1.9, 4.3, -6]} alvo={[0, 1.7, -1.9]} c="#ffe2ae" i={9 * frio} ang={0.21} pen={0.08} dec={0} tam={0.3} perto={2.5} longe={11} /> : <Foco p={[1, 3.4, -2.75]} alvo={[0.1, 0.85, -1.6]} c={q.mc} i={q.mi * frio} ang={0.38} pen={0.7} dec={0} ate={3.7} sombra={false} />}<Ambiente a={sol ? "manha" : "noite"} i={q.ei} /></>); };
