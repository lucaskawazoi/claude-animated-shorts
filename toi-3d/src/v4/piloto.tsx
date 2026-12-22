// O herói DENTRO do boné, visto de fora: o pano fica transparente (raio-x) e ele aparece em pé na cabeça do Teo, com um fio em cada mão.
// Vai na prop `cabeca` do Teo, junto com `raiox`. Escala de desenho (≈ um terço da cabeça), não a de 2 cm de verdade.
import React from "react";
import * as THREE from "three";
import { Ator } from "./ator";
import { F, P, Pose, PoseP, solve, viva } from "./cena-util";
import { HEROI } from "./elenco";
import { V3 } from "./num";
import { TM, Traco, useTubo } from "./malha";

export const KP = 0.245; // tamanho dentro da cabeça de raio 0,5
/** um fio do couro até a mão `m`, com a ponta sobrando; `tenso` 0..1 estica. Sem `m`, um fio solto balançando */
const Redea: React.FC<{ a: V3; m?: V3; t: number; tenso: number; lado: number }> = ({ a, m, t, tenso, lado }) => { const tb = useTubo(20, 8), n = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), A = n(...a), k = 1 - tenso, s = 0.03 * Math.sin(t * 5 + lado); let p: THREE.Vector3[];
  if (m) { const H = n(...m); p = [A, A.clone().lerp(H, 0.35).add(n(lado * 0.06 * k, 0.17 * k, 0.02 + 0.01 * k * Math.sin(t * 9))), H, H.clone().add(n(lado * 0.004, 0.035, 0.0)), H.clone().add(n(lado * 0.02 + 0.008 * Math.sin(t * 11 + lado), 0.075, -0.01))]; } else p = [A, A.clone().add(n(-lado * 0.015, 0.13, 0.03)), A.clone().add(n(-lado * 0.05 + s * 0.5, 0.23, 0.07)), A.clone().add(n(-lado * 0.13 + s, 0.26, 0.12))];
  return <TM geo={tb.set(new THREE.CatmullRomCurve3(p, false, "centripetal").getSpacedPoints(19), (u) => { const r = 0.017 * (u < 0.6 ? 1 : 1 - 0.88 * ((u - 0.6) / 0.4)); return [r, r]; }, n(0, 0, 1))} c="#7a4526" />; };
/** `pose` = o que ele faz lá dentro; `puxa` [esquerda, direita] 0..1 estica cada fio; `solto` = fio que ele não segura */
export const Piloto: React.FC<{ pose: Pose; t: number; cam: V3; puxa?: [number, number]; solto?: [boolean, boolean]; semFio?: boolean; pos?: V3; vida?: number }> = ({ pose, t, cam, puxa = [0, 0], solto = [false, false], semFio, pos = [0, 0, 0], vida = 0.6 }) => {
  const p = viva(pose, t, 5, vida), w = { pos: [pos[0], 0.468 + pos[1], pos[2] - 0.02] as V3, ry: 0, k: KP }, j = solve(HEROI, p, w), mao = (i: number): V3 => { const T = j.wri[i].clone().sub(j.elb[i]).normalize(), q = j.wri[i].clone().addScaledVector(T, 0.08).applyMatrix4(j.root); return [q.x, q.y, q.z]; };
  return (<><Traco.Provider value={0.004}>{semFio ? null : [0, 1].map((i) => { const lado = i ? 1 : -1; return <Redea key={i} a={[lado * 0.36, 0.35, 0.12]} m={solto[i] ? undefined : mao(i)} t={t} tenso={solto[i] ? 0 : puxa[i]} lado={lado} />; })}</Traco.Provider>
    <Ator d={PIL} p={p} w={w} t={t} cam={cam} q={640} ol={0.7} /></>);
};
const PIL = { ...HEROI, id: "heroi-piloto" };
const fios = (m0: V3, m1: V3): PoseP => ({ m0, m1, h0: "punho", h1: "punho" });
/** poses prontas do piloto */
export const PILOTO: Record<string, PoseP> = {
  segura: P(F.sagaz, fios([0.5, 0.28, 0.5], [0.5, 0.28, 0.5]), { f0: [0.22, 0, 0], f1: [0.22, 0, 0], ag: 0.12 }),
  esquerda: P(F.forcaUm, fios([0.95, -0.25, 0.3], [-0.7, 0.05, 0.6]), { rol: -0.42, cr: -0.25, ag: 0.25, f0: [0.6, 0, 0], f1: [0.25, 0, 0] }),
  direita: P(F.forcaUm, fios([-0.7, 0.05, 0.6], [0.95, -0.25, 0.3]), { rol: 0.42, cr: 0.25, ag: 0.25, f1: [0.6, 0, 0], f0: [0.25, 0, 0] }),
  osDois: P(F.fogo, fios([0.42, 0.72, 0.1], [0.42, 0.72, 0.1]), { cp: -0.3, pit: -0.18, ag: 0.05, f0: [0.3, 0, 0.1], f1: [0.3, 0, 0.1] }),
};
