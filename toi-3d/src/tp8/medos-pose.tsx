// TP8 · o Trovão da cena 6 (perna que estica, peito que incha, sentado, caído) e a Altura da cena 8 (um olho de cada vez, boca que conta) na ARTE 2.
// Mesmas props dos velhos (`coisas-c06.tsx`, `coisas-c08.tsx`); o corpo é o dos medos da fila.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix } from "../v4/num";
import { GEO, Traco, toonM } from "../v4/malha";
import { BocaA, BracoA, K, NUVEM, OURO, OlhoA, RaioA, Tambor, nuvemG } from "./medos-arte2";
import { BoiaAltura, CabecaAltura, PernaA } from "./medos-arte3";
import { Risco8, type A8 } from "./coisas-c08";
import type { T6 } from "./coisas-c06";

const AZ = "#2f5ff0", PATAS: V3[] = [[-0.26, 0.09, 0.3], [0.26, 0.09, 0.3], [-0.24, 0.09, -0.3], [0.24, 0.09, -0.3]];
export const Trovao6N: React.FC<T6> = (q) => {
  const { p = [0, 0, 0], ry = 0, r, s = 1, t = 0, treme = 0, luz = 0, bo = 0.8, infla = 0, pitch = 0, rola = 0, y = 0.68, patas = [], ore = [0.36, 0.36], rabo, sy = 1, tremeB = 0 } = q;
  const lz = Math.round(luz * 8) / 8, ov = 0.03 * Math.sin(t * 13) * bo + 0.02 * tremeB * Math.sin(t * 60), E = new THREE.Euler(pitch, 0, rola), KI: V3 = [1 + 0.2 * infla, 1 + 0.16 * infla, 1 + 0.3 * infla], larg = s * (1 + 0.35 * (1 - sy));
  const quadril = (i: number): V3 => { const h = PATAS[i], v = new THREE.Vector3(h[0] * 0.86 * KI[0], -0.36 * KI[1], h[2] * 0.82).applyEuler(E); return [v.x, v.y + y, v.z]; };
  return <group position={[p[0] + 0.02 * s * treme * Math.sin(t * 61), p[1], p[2]]} rotation={r ?? [0, ry, 0]} scale={[larg, s * sy, larg]}><Traco.Provider value={0.0105 * s}>
    {PATAS.map((d, i) => { const f = patas[i] ?? d, a = quadril(i), c: V3 = [f[0], f[1] + 0.05, f[2]], v = new THREE.Vector3(...a).sub(new THREE.Vector3(...c)).normalize(); return <React.Fragment key={i}><BracoA a={a} c={c} lado={i % 2 ? 1 : -1} abre={0.05} desce={0} cor={AZ} m="borracha" o={{ vz: [0.6, 0.2] }} r={[0.09, 0.075]} k={0} />
      <K g={GEO.cyl} m={OURO()} p={[c[0] + 0.09 * v.x, c[1] + 0.09 * v.y, c[2] + 0.09 * v.z]} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v)} s={[0.18, 0.045, 0.18]} tr={0} /><K g={nuvemG(3 + i, 18, 11)} m={NUVEM("#e9ecff")} p={[f[0], f[1], f[2] + 0.03]} s={[0.28, 0.2, 0.32]} /></React.Fragment>; })}
    <group position={[0, y, 0]} rotation={[pitch, 0, rola]} scale={KI}><Tambor t={t} lz={lz} ov={ov} ol={q.ol} ab={q.ab} br={q.br} bo={bo} pu={q.pu} infla={infla} ore={[ore[0] + 0.05 * Math.sin(t * 9 - 1), ore[1] + 0.05 * Math.sin(t * 9 + 1)]} />
      {q.semRabo ? null : <group position={[0, 0.2, -0.5]} rotation={[-0.35, 0, rabo ?? 0.35 * Math.sin(t * 5)]}><RaioA p={[0, 0.42, 0]} r={[0, 0, 0.2]} s={[1.5, 1.9, 1.4]} lz={lz} /></group>}</group></Traco.Provider></group>;
};

export const Altura8N: React.FC<A8> = (q) => { const { p = [0, 0, 0], ry = 0, s = 1, t = 0, h, abre = 0.16, ol = [0, 0], olhos = [0, 0], bo = 0, conta = 0, medo = 1, treme = 0, m0 = [-0.42, 0.42, 0.18], m1 = [0.42, 0.42, 0.18], h0 = "punho", h1 = "punho", boia, ri } = q, w = 0.02 * Math.sin(t * 2.3), n = Math.floor(t * 4.4) % 4, bc = conta > 0.5 ? [0.34, 0, 0.5, 0.16][n] : bo;
  return <group position={[p[0], p[1], p[2] + 0.012 * treme * Math.sin(t * 61)]} rotation={[0, ry, 0]} scale={s}><Traco.Provider value={0.0105 * s}>{boia ? null : ([-1, 1] as const).map((k) => <React.Fragment key={k}><PernaA a={[k * 0.16, -0.62, 0]} b={[k * abre, -h, 0]} /><K g={GEO.sphM} m="borracha" c="#ff5f7d" p={[k * abre, -h + 0.07, 0.08]} s={[0.34, 0.18, 0.5]} /><K g={GEO.sphM} m="borracha" c="#fff4e2" p={[k * abre, -h + 0.02, 0.08]} s={[0.355, 0.07, 0.515]} tr={2} /></React.Fragment>)}
    <K g={GEO.sph} m="borracha" c="#ff8fa6" p={[0, -0.42 + w, 0]} s={[0.56, 0.62, 0.48]} /><BoiaAltura w={w} />
    {([[m0, h0, -1], [m1, h1, 1]] as const).map(([m, hh, k]) => <BracoA key={k} a={[k * 0.17, -0.29 + w, 0.02]} c={m} lado={k} cor="#ff8fa6" pele="#ffb3c2" m="borracha" h={hh} k={1.25} r={[0.075, 0.062]} abre={0.25} />)}
    <group position={[0, 0.12 + w, 0.1]} rotation={[-0.1 * ol[1], 0.3 * ol[0], 0.02 * treme * Math.sin(t * 57)]}><CabecaAltura />
      {([-1, 1] as const).map((k, i) => { const a = Math.max(0, olhos[i]), X = k * 0.148, Y = -0.065; return ri || a < 0.12 ? <React.Fragment key={k}><K g={GEO.sph} m="borracha" c="#ff9fb2" o={{ gasto: 0, mancha: 0 }} p={[X, Y, 0.262]} s={[0.225, 0.215, 0.15]} tr={2} w={0.6} />{ri ? <Risco8 ps={[-2, -1, 0, 1, 2].map((j): V3 => [X + j * 0.034, Y - 0.028 + 0.055 * (1 - (j / 2) ** 2), 0.337 - 0.005 * j * j])} /> : <Risco8 ps={[[X + k * 0.075, Y + 0.052, 0.325], [X + k * 0.01, Y + 0.02, 0.343], [X - k * 0.052, Y - 0.006, 0.336], [X + k * 0.01, Y - 0.03, 0.343], [X + k * 0.075, Y - 0.056, 0.325]]} />}</React.Fragment> : <OlhoA key={k} p={[X, Y, 0.27]} r={0.118} g={ol} ab={1.2 * cl(a)} br={0.38 * medo} lado={-k} pele="#ff9fb2" iris="#c93a5a" pu={mix(1, 0.72, medo)} />; })}
      {[-1, 1].map((k) => <mesh key={k} geometry={GEO.sph} material={toonM("#ff6f8f", "skin", undefined, { op: 0.45 })} position={[k * 0.25, -0.15, 0.235]} rotation={[0, k * 0.8, 0]} scale={[0.1, 0.06, 0.03]} />)}
      {ri ? <BocaA p={[0, -0.205, 0.285]} w={0.25} h={0.15 + 0.03 * Math.sin(t * 14)} dentes={0} z={0.07} /> : bc > 0.12 ? <BocaA p={[0, -0.215, 0.275]} w={mix(0.09, 0.22, bo)} h={0.07 + 0.2 * bc} dentes={0} z={0.07} /> : <Risco8 ps={[-3, -2, -1, 0, 1, 2, 3].map((k): V3 => [k * 0.029, -0.205 + (medo > 0.5 ? 0.013 * (k % 2 ? 1 : -1) + 0.004 * Math.sin(t * 17 + k) : -0.018 * (1 - (k / 3) ** 2)), 0.313 - 0.0028 * k * k])} r={0.0095} />}</group></Traco.Provider></group>; };
