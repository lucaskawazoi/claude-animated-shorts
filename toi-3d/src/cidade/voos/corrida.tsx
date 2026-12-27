// A CORRIDA PELOS TELHADOS (cena 9 do episódio 2): do muro à ponte, com a câmera de luta. Rascunho: a folha é a lista de apoios, as tomadas e o tempo que quase para.
import { BASE } from "./passeio";
import React from "react";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { HEROI } from "../../tp2b/gente";
import { Clarao, Estrelas, Riscos, tremor } from "../../v4/efeitos";
import { F } from "../../v4/atuar";
import { P } from "../../pecas/formas";
import { Cx } from "../../v4/mundo";
import { V3, add3, sm } from "../../v4/num";
import { TelaCidade } from "../ar";
import { Cidade } from "../Cidade";
import { Alguem } from "../gente";
import { hora } from "../horas";
import { Pancadas, Riscos3, camera, percurso, relogio } from "../luta";
const CABECA = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 6), ROSCA = new THREE.CylinderGeometry(0.09, 0.09, 0.5, 14), PI = Math.PI, TR = 10.375, ZV = -0.36;
/** segundos do MUNDO */
export const C = percurso([
  { t: -0.7, p: [-162, 0.14, 21.6] }, { t: 0.5, p: [-146.4, 0.14, 22], salta: 0.7 }, { t: 0.84, p: [-142.4, 2.2, 22], salta: 1.0 }, { t: 1.28, p: [-133, 4.36, 22], salta: 0.8 }, { t: 1.72, p: [-124.8, 4.1, 20.2], salta: 2.2 }, { t: 2.36, p: [-107.4, 4.41, 23.4], salta: 2.6 }, { t: 3.0, p: [-91, 7.08, 22.4] },
  { t: 3.36, p: [-85.7, 9.67, 22.4], salta: 1.6 }, { t: 4.06, p: [-72.4, 16.6, 27.6] }, { t: 4.36, p: [-67.4, 16.6, 25.6], salta: 4.6, gira: 1 }, { t: 5.3, p: [-60, 25.8, 14] }, { t: 5.62, p: [-54.2, 26.46, 6.42], salta: 1.6 }, { t: 6.74, p: [-26.5, TR, ZV], salta: 1.5 }, { t: 7.22, p: [0, TR, ZV], salta: 1.5 }, { t: 7.7, p: [26.5, TR, ZV], para: true }, { t: 9.6, p: [26.8, TR, ZV] }], F.determinado); // sem dente cerrado: só o nojo pode ser feio
/** segundos do FILME */
export const RELOGIO = relogio([[4.78, 5.34, 0.2], [8.2, 8.62, 0.12]]), DUR = 9.4;
/** segundo do MUNDO em que a corrida começa: logo depois do voo 2 (`voo2.ts`); o voo 3 começa onde ela para */
export const BASE3 = BASE + RELOGIO(DUR);
export const olho = camera(C, [
  { t: 0, az: PI * 0.94, el: 0.04, d: 3.2, fov: 46, mira: 0.95, folga: 0.1 }, { t: 0.66, az: PI * 0.6, el: -0.1, d: 4.2, fov: 56, chicote: 0.16, roll: 0.06 }, { t: 1.2, az: -PI * 0.16, el: 0.5, d: 6.4, fov: 60, chicote: 0.24, roll: -0.05, folga: 0.6 }, { t: 2.0, az: PI * 0.86, el: 0.1, d: 4.4, fov: 54, chicote: 0.26, roll: 0.05, folga: 0.2 }, { t: 2.86, az: PI * 0.1, el: 0.2, d: 3.4, fov: 66, mira: 0.9, chicote: 0.24, folga: 0.2 },
  { t: 3.5, az: PI * 0.42, el: 0.16, d: 4.4, fov: 60, chicote: 0.22, roll: 0.1 }, { t: 4.0, az: -PI * 0.28, el: 0.36, d: 4.4, fov: 66, chicote: 0.36, roll: -0.1, folga: 0.4 }, { t: 5.34, az: -PI * 0.12, el: 0.32, d: 4.6, fov: 62, chicote: 0.4 }, { t: 6.12, az: 0.03, el: 0.2, d: 2.7, fov: 76, chicote: 0.18, mira: 0.7, folga: 0.1 }, { t: 7.16, az: -PI * 0.42, el: -0.02, d: 7.4, fov: 52, chicote: 0.2, mira: 0.5, folga: 0.5 }, { t: 8.02, az: -PI * 0.62, el: 0.12, d: 2.5, fov: 50, chicote: 0.12, mira: 0.5, folga: 0.05 }]);
export const Muro: React.FC = () => (<group position={[-142.4, 0, 22]}>{Array.from({ length: 9 }, (_, i) => <Cx key={i} p={[0, 1.08, (i - 4) * 1.6]} s={[0.5, 2.16, 1.56]} c={i % 2 ? "#f6e3c4" : "#fbeed6"} />)}</group>);
/** ele e o que é da corrida, para os dois voos vizinhos emendarem: `t` = segundo do mundo da corrida (negativo = antes de ela começar) */
export const Ele: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (<><Muro />{t > -0.7 && <Alguem d={HEROI} at={C.at} t={t} cam={cam} seed={1} lod={0} q={1024} />}<Parafuso u={t - 7.72} /></>);
/** o parafuso que pula no terceiro passo: para trás dele, senão cruza o pescoço e parece espetado */
const B0: V3 = [26.3, TR + 0.1, ZV - 0.12], Parafuso: React.FC<{ u: number }> = ({ u }) => { if (u < 0) return null; const p: V3 = [B0[0] - 0.35 - 1.9 * u, B0[1] + 4.6 * u - 4.2 * u * u, B0[2] - 1.9 * u]; return (<group position={p} rotation={[u * 9, 0.4, u * 13]} scale={0.62}><P geo={CABECA} p={[0, 0.2, 0]} m="latao" c="#ffcf4a" /><P geo={ROSCA} p={[0, -0.12, 0]} m="aluminio" c="#d8dcea" /></group>); };
export const CorridaFilme: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const q = useCurrentFrame(), { width: w, height: h, fps } = useVideoConfig(), f = lista ? lista[Math.min(q, lista.length - 1)] : q / fps, t = RELOGIO(f), v = Math.hypot(...C.vel(t)), hh = 16.6;
  const treme = tremor(t, C.batidas.map((b) => [b.t, 0.05 + 0.09 * b.f] as [number, number])), ver = (x: number) => olho(RELOGIO(x), Math.max(0, x)), cam0 = ver(f), cam = { ...cam0, p: add3(cam0.p, [treme[0], treme[1], 0]), roll: (cam0.roll ?? 0) + treme[2], near: 0.06 }, antes = { ...ver(f - 0.018), near: 0.06 };
  const risco = sm(15, 24, v) * (C.pos(t)[1] > 4 ? 1 : 0.5), ub = t - 7.72, flash = Math.exp(-Math.max(0, f - 8.18) * 26) * (f >= 8.18 ? 0.5 : 0);
  return <TelaCidade w={w} h={h} leve={leve} chave="CORRIDA" q={{ arte: 2, cam, antes, hora: hh, t, sombra: { p: C.pos(t), r: 16 }, borra: 0.55, ao: 0.6, foco: Math.hypot(...add3(cam.p, C.pos(t).map((n) => -n) as V3)), faixa: 6, boke: 0.5, dom: <>{risco > 0.35 && <Riscos t={f} op={0.2 * risco} />}<Clarao op={flash} /></>,
    nos: <><Cidade cam={cam.p} t={t + BASE} hora={hh} noite={hora(hh).noite} desde={() => -9} /><Muro /><Alguem d={HEROI} at={C.at} t={t} cam={cam.p} seed={1} lod={0} q={1024} /><Riscos3 C={C} t={t} k={risco} n={18} /><Pancadas C={C} t={t} /><Parafuso u={ub} />{ub > 0 && ub < 0.12 && <Estrelas p={B0} t={ub * 4} s={0.3} cam={cam.p} />}</> }} />; };
