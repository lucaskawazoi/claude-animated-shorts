// A LUZ da cozinha (arte 2): uma lâmpada só, quente e baixa, em cima da mesa; o luar que entra pela janela; o rosto sempre legível. De manhã, o sol da janela na mesa e na parede.
//   <LuzCozinha alvo={[0, 0.8, -0.5]} r={1.9} k={1} frio={1} dia={0} />
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../v4/num";
import { Ambiente } from "../luz";
import { LUME, PELE } from "../materia";

const RAPIDO = !!(globalThis as any).__rapido, G = Math.PI / 180, liso = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** desenho que um foco projeta: `f(x, y)` de −1 a 1 no quadro do foco, devolve quanta luz passa (pode ser mais que 1) */
const moldes = new Map<string, THREE.DataTexture>();
const molde = (k: string, f: (x: number, y: number) => number) => { const ja = moldes.get(k); if (ja) return ja; const n = 192, D = new Uint16Array(n * n * 4), um = THREE.DataUtils.toHalfFloat(1); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = THREE.DataUtils.toHalfFloat(f(((i + 0.5) / n) * 2 - 1, ((j + 0.5) / n) * 2 - 1)), o = (j * n + i) * 4; D[o] = D[o + 1] = D[o + 2] = v; D[o + 3] = um; }
  const t = new THREE.DataTexture(D, n, n, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; moldes.set(k, t); return t; };
/** o palco: a mesa recebe `x` vezes mais que o resto; `x` até `a` graus do eixo, 1 a partir de `b` */
const palco = (x: number, a: number, b: number, meia: number) => molde(`p${x}|${a}|${b}|${meia}`, (u, v) => 1 + (x - 1) * (1 - liso(a, b, Math.atan(Math.hypot(u, v) * Math.tan(meia)) / G)));
/** sol de janela: quatro vidros com a sombra da folhagem; fora deles, nada */
const vidraca = (l: number, h: number, borda: number) => molde(`v${l}|${h}|${borda}`, (x, y) => { const c = (a: number, m: number) => 1 - liso(m - borda, m + borda, Math.abs(a)), barra = (a: number, m: number) => liso(m, m + borda, Math.abs(a)); let v = c(x, l) * c(y, h) * barra(x, 0.03) * barra(y - h * 0.18, 0.022); for (const [a, b, r, e] of [[-0.42, 0.34, 0.17, 0.6], [-0.2, 0.47, 0.12, 0.9], [-0.5, 0.05, 0.1, 0.5], [0.1, 0.5, 0.09, 0.7], [0.46, -0.44, 0.1, 0.6]]) v *= 1 - 0.55 * (1 - liso(0.55, 1.15, Math.hypot((x - a) / r, (y - b) / (r * e)))); return v; });

type FocoP = { p: V3; alvo: V3; c: string; i: number; /** meia abertura do cone (rad) e quanto da borda é macia */ ang?: number; pen?: number; /** queda com a distância */ dec?: number; /** some nesta distância */ ate?: number; /** tamanho da lâmpada (m): quanto a sombra abre longe do contato */ tam?: number; map?: number; perto?: number; longe?: number; /** parte do cone que o mapa de sombra cobre */ foca?: number; sombra?: boolean; /** o que o foco projeta (`molde`) */ tela?: THREE.Texture };
/** um foco de luz. Com `sombra`, ela é nítida no contato e larga longe. `perto` alto = o mapa enxerga milímetros: é o que segura a sombra do prato na mesa */
export const Foco: React.FC<FocoP> = ({ p, alvo, c, i, ang = 1.2, pen = 0.6, dec = 1, ate = 0, tam = 0.16, map = RAPIDO ? 2048 : 4096, perto = 0.35, longe = 6, foca = 1, sombra = true, tela }) => {
  const L = React.useMemo(() => { const l = new THREE.SpotLight(); l.castShadow = sombra; if (sombra) { l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0001; l.shadow.normalBias = 0.004; } return l; }, [map, sombra]);
  L.color.set(c); L.intensity = i; L.angle = ang; L.penumbra = pen; L.decay = dec; L.distance = ate; L.position.set(...p); L.target.position.set(...alvo); L.target.updateMatrixWorld(); L.map = tela ?? null;
  if (sombra) { L.shadow.focus = foca; L.shadow.camera.near = perto; L.shadow.camera.far = longe; L.shadow.radius = tam / (2 * Math.tan(ang * foca) * ((longe * perto) / (longe - perto))); }
  return <><primitive object={L} /><primitive object={L.target} /></>; };

/** onde a lâmpada está e de onde vem a luz do rosto de manhã; a cor do sol */
const LAMPADA: V3 = [0, 1.88, -0.1], CLARAO: V3 = [-0.6, 2.6, 2.2], SOL = "#ffe2ae", MEIA = 1.42;
/** as duas receitas: ambiente (céu, chão, força), banho de frente, azul do alto da parede, reflexo, exposição da pele */
const NOITE = { ceu: "#6f9cd1", chao: "#ffdaad", amb: 0.7, frente: "#ffe9cc", banho: 1.2, alto: "#8fb4ff", altoI: 1, refl: 0.5, pele: 0.88 };
const MANHA: typeof NOITE = { ceu: "#e4edff", chao: "#e6c49c", amb: 1.15, frente: "#fff6e8", banho: 0.9, alto: "#fff4e0", altoI: 0.5, refl: 0.4, pele: 1.15 };
const cor = (a: string, b: string, k: number) => k <= 0 ? a : k >= 1 ? b : `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
/** luz do jantar (arte 2). Mesma assinatura da `LuzCoz`: `alvo` = onde está a ação (`r` fica na assinatura, sem uso) · `k` = força do lustre · `frio` = força da janela (luar, ou sol se `dia`) · `dir` = de onde vem a luz do rosto · `dia` = 1 é manhã de sol, com a janela desenhada na mesa e na parede */
export const LuzCozinha: React.FC<{ alvo?: V3; r?: number; k?: number; frio?: number; dir?: V3; dia?: number }> = ({ alvo = [0, 0.8, -0.5], k = 1, frio = 1, dir = [0.32, 1, 0.75], dia = 0 }) => { const N = NOITE, M = MANHA, D = 4, d: V3 = [dir[0] * 1.2, dir[1] * 0.55, dir[2] * 1.3], n = Math.hypot(...d) / D, ka = 0.6 + 0.4 * k, frente = cor(N.frente, M.frente, dia);
  PELE.value.set(mix(N.pele, M.pele, dia), 1, 1 - dia); LUME.value.set(mix(LAMPADA[0], CLARAO[0], dia), mix(LAMPADA[1], CLARAO[1], dia), mix(LAMPADA[2], CLARAO[2], dia), 1);
  return (<><hemisphereLight args={[cor(N.ceu, M.ceu, dia), cor(N.chao, M.chao, dia), mix(N.amb * ka, M.amb, dia)]} />
    {/* banho de frente, em poça: claro na ação, some nos cantos (de dia a poça é larga). Sem direcional: ela vinha do mesmo lado */}<Foco p={[alvo[0] + d[0] / n, alvo[1] + d[1] / n, alvo[2] + d[2] / n]} alvo={alvo} c={frente} i={mix(N.banho * (0.4 + 0.6 * k), M.banho, dia)} ang={Math.atan(mix(2.1, 3.6, dia) / D)} pen={1} dec={0} sombra={false} />
    {/* a lâmpada: cone largo que a aba do lustre corta na parede, com o miolo 2,6 vezes mais forte em cima da mesa (acaba antes dos rostos). De dia está apagada */}{dia < 1 ? <Foco p={LAMPADA} alvo={[LAMPADA[0], 0, LAMPADA[2]]} c="#ffe0b0" i={1.75 * k * (1 - dia)} ang={MEIA} pen={0.35} dec={0.6} foca={0.87} tela={palco(2.6, 28, 40, MEIA * 0.87)} /> : null}
    {/* o que sobra no alto das paredes */}<pointLight position={[0, 2.45, 0.2]} color={cor(N.alto, M.alto, dia)} intensity={mix(N.altoI, M.altoI, dia) * ka} decay={1} />
    {/* o luar: parapeito, pia e azulejo; morre antes da mesa */}{dia < 1 ? <Foco p={[1, 3.4, -2.75]} alvo={[0.1, 0.85, -1.6]} c="#6f8dff" i={12 * frio * (1 - dia)} ang={0.38} pen={0.7} dec={0} ate={3.7} sombra={false} /> : null}
    {/* o sol: a janela na mesa (com sombra) e na parede ao lado; nenhum dos dois passa pela cabeça de quem está sentado */}{dia > 0 ? <><Foco p={[-2.89, 3.47, -1.09]} alvo={[0.25, 0.52, 0.2]} c={SOL} i={5.4 * frio * dia} ang={0.16} pen={0.05} dec={0} tam={0.1} perto={2} longe={8} tela={vidraca(0.55, 0.62, 0.035)} /><Foco p={[-1.6, 3.4, 3.6]} alvo={[1.28, 1.72, -1.9]} c={SOL} i={4.2 * frio * dia} ang={0.085} pen={0.05} dec={0} tela={vidraca(0.55, 0.62, 0.05)} sombra={false} /></> : null}
    {/* o reflexo troca de foto em 0,5: some perto da troca para o amanhecer não pular num quadro */}<Ambiente a={dia > 0.5 ? "manha" : "noite"} i={mix(N.refl, M.refl, dia) * Math.min(1, Math.abs(dia - 0.5) / 0.3)} /></>); };
