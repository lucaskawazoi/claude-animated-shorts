// O COLO: o Quase gigante de barriga para cima nos braços dele, no tamanho de verdade (1 = 1 metro), para câmera que anda. A pata de trás desce e pisa no chão atrás: só a cena 10 mostra.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";
import { Membro as MembroN, PataQ, pernaT, QUASE, QuaseP } from "../pecas/cachorro/quase";
import { Escala } from "../pecas/cachorro/pelo";
import { Gigante, base, feliz } from "./capa";

/** `s` tamanho dele; `sobe` 0 deitado no chão .. 1 no colo; `cara` para onde olha; `pes` treme das patas de trás; `ar` 0 na pontinha, no chão .. 1 as patas de trás penduradas, balançando: só antes da avenida (10j) */
export const Colo: React.FC<{ s?: number; t: number; f?: QuaseP["f"]; olha?: V3; y?: number; treme?: number; rabo?: number; gasta?: number; lingua?: number; ar?: number }> = ({ s = 5.4, t, f = feliz, olha = [-0.16, -0.1, 1], y = 1.02, treme = 0, rabo = 0.5, gasta = 1, ar = 0 }) => {
  const alto: V3 = [0, 0.62, -0.78], corpo = base([1, 0.1, 0.08], alto), p: V3 = [-0.42 * s, y + 0.33 * s, -0.2 * s], resp = 0.006 * s * Math.sin(t * 1.7);
  const pe = (k: number): { a: V3; b: V3 } => { const q0 = new THREE.Vector3(k * 0.24, 0.12, -0.72).multiplyScalar(s).applyQuaternion(corpo), a: V3 = [q0.x + p[0], q0.y + p[1], q0.z + p[2]]; const b: V3 = [a[0] - 0.1 * s + 0.02 * s * k, 0.17 * s + 0.004 * s * treme * Math.sin(t * 31 + k), a[2] - 0.06 * s * k], w = Math.sin(t * 4.6 + k * 0.9), n: V3 = [a[0] - (0.06 - 0.05 * w) * s, (0.33 - 0.04 * k + 0.015 * w) * s, a[2] + 0.05 * s]; return { a, b: [0, 1, 2].map((i) => b[i] + (n[i] - b[i]) * ar) as V3 }; };
  return (<><Gigante p={[p[0], p[1] + resp, p[2]]} s={s} corpo={corpo} cara={base(olha, [0.3, 0.95, 0])} q={{ t, pose: "deita", idade: 0, f, maos: [[-0.3, -0.5, 0.3], [-0.05, -0.35, 0.65]], rabo, topete: 0.5, cabP: [0, 0.06, 0.18] }} />
    <Escala.Provider value={s}><group scale={s}>{[-1, 1].map((k) => { const { a, b } = pe(k), d = (v: V3): V3 => [v[0] / s, v[1] / s, v[2] / s]; return <React.Fragment key={k}><MembroN a={d(a)} b={d([b[0], b[1] + 0.05 * s, b[2]])} polo={[-0.06, 0.05, 0.03]} raio={(u) => 0.15 - 0.055 * u} map={pernaT(QUASE)} L={0.05} tufo={11} cai={[0, -0.9, 0]} /><PataQ p={d(b)} s={0.28} c={QUASE.neve} r={[0.7 - 0.2 * ar, 0, 0]} gasta={gasta} /></React.Fragment>; })}</group></Escala.Provider></>);
};
