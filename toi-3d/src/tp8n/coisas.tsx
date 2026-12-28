// TP8 refeito · o que a cena da feira tem de novo: o Ralo do tamanho da praça (a mesma peça, deitada no buraco), a roupa que voa, as quatrocentas laranjas, o véu do Escuro.
import React from "react";
import * as THREE from "three";
import { HEROI } from "../elenco/gente";
import type { Def } from "../v4/atuar";
import { GEO, Seg, TM, toonM } from "../v4/malha";
import { PI, V3, mix, rnd } from "../v4/num";
import type { Cam } from "../v4/palco";
import { Altura8 } from "../tp8/coisas-c08";
import { Olhos7 } from "../tp8/coisas-c07";
import { Escuro, Ralo, Trovao } from "../tp8/medos";
import { EU_CASA } from "../tp8/roupas";

const v3 = (a: V3) => new THREE.Vector3(...a), arr = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
export type RP = { t: number; s: number; c?: V3; /** quanto a cara levanta do chão (rad): 0 = em pé, 1,57 = virada para o céu */ a?: number; /** altura do meio da cara */ y?: number; ol?: [number, number]; ab?: number; br?: number; /** onde as mãos pegam, no mundo: a da direita da tela de quem olha do norte é `e` */ e?: V3; d?: V3; h?: any; buraco?: number; treme?: number };
/** o Ralo no buraco da praça, com a cara virada para o norte (−z), de onde ele vem */
export const RaloP: React.FC<RP> = ({ t, s, c = [0, 0, 0], a = 0.85, y = 0.2 * s, ol = [0, 0], ab = 1, br = -0.5, e, d, h = "aberta", buraco = 0.7 * s, treme = 0 }) => {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(a, PI, 0)), qi = q.clone().invert(), p = v3([c[0] + 0.05 * treme * Math.sin(t * 43), c[1] + y + 0.04 * treme * Math.sin(t * 31), c[2]]).sub(v3([0, 1.42, 0.05]).multiplyScalar(s).applyQuaternion(q)), loc = (w: V3) => arr(v3(w).sub(p).applyQuaternion(qi).divideScalar(s)), R = buraco;
  return <><Buraco c={c} R={R} t={t} /><Ralo t={t} p={arr(p)} r={[a, PI, 0]} s={s} ol={ol} ab={ab} br={br} m0={loc(e ?? [c[0] + 0.9 * R, c[1] + 0.12, c[2] - 0.35 * R])} m1={loc(d ?? [c[0] - 0.9 * R, c[1] + 0.12, c[2] - 0.35 * R])} h0={h} h1={h} /></>; };
/** o buraco com a água rodando para dentro */
export const Buraco: React.FC<{ c?: V3; R: number; t: number }> = ({ c = [0, 0, 0], R, t }) => R < 0.02 ? null : <group position={[c[0], c[1] + 0.05, c[2]]} rotation={[-PI / 2, 0, 0]}><mesh material={toonM("#1a1040", "skin")}><circleGeometry args={[R, 48]} /></mesh>{Array.from({ length: 14 }, (_, i) => { const k = 1 - ((t * 0.35 + i / 14) % 1), r = R * k; return r < 0.06 * R ? null : <mesh key={i} position={[0, 0, 0.004 + 0.001 * i]} material={toonM(i % 3 ? "#4fc3ee" : "#dff6ff", "skin")}><ringGeometry args={[r * 0.95, r, 20, 1, i * 2.4 - t * 4.2, 1.5]} /></mesh>; })}</group>;
/** quem segura: um de cada, só os que vierem */
export type Quatro = { E?: any; T?: any; A?: any; O?: any };
export const Os4: React.FC<{ t: number } & Quatro> = ({ t, E, T, A, O }) => <>{E ? <Escuro t={t} manga={5} br={0.3} {...E} /> : null}{T ? <Trovao t={t} {...T} /> : null}{A ? <Altura8 t={t} olhos={[0.9, 0.9]} medo={0} {...A} /> : null}{O ? <Olhos7 t={t} meio={0.95} {...O} /> : null}</>;
/** tudo escuro, menos o que brilha: um pano na frente da lente */
export const Veu: React.FC<{ cam: Cam; op: number; c?: string }> = ({ cam, op, c = "#120b33" }) => { if (op < 0.01) return null; const f = v3(cam.l).sub(v3(cam.p)).normalize(), m = new THREE.Matrix4().lookAt(new THREE.Vector3(), f, new THREE.Vector3(0, 1, 0)), q = new THREE.Quaternion().setFromRotationMatrix(m), p = v3(cam.p).addScaledVector(f, 0.3); return <mesh position={arr(p)} quaternion={q} scale={[2.4, 1.4, 1]} renderOrder={40}><planeGeometry args={[1, 1]} /><meshBasicMaterial color={c} transparent opacity={op} depthWrite={false} /></mesh>; };
/** você com um tênis só: o pé esquerdo (+x) está de meia */
const PeT = HEROI.pessoa!.Pe!, PeM = EU_CASA.pessoa!.Pe!;
export const EU_1PE: Def = { ...HEROI, get shorts() { return HEROI.shorts; }, id: "heroi-1pe", pessoa: { ...HEROI.pessoa!, Pe: (q) => (q.i === 1 ? <PeM {...q} d={EU_CASA} /> : <PeT {...q} />) } } as Def;

// ---------------- roupa do varal ----------------
const forma = (k: number) => { const s = new THREE.Shape(), P = k === 0 ? [[-0.3, -0.42], [0.3, -0.42], [0.28, 0.16], [0.5, 0.02], [0.6, 0.2], [0.26, 0.42], [0.1, 0.36], [-0.1, 0.36], [-0.26, 0.42], [-0.6, 0.2], [-0.5, 0.02], [-0.28, 0.16]] : k === 1 ? [[-0.28, 0.42], [0.28, 0.42], [0.32, -0.42], [0.07, -0.42], [0, 0.1], [-0.07, -0.42], [-0.32, -0.42]] : k === 2 ? [[-0.62, -0.5], [0.62, -0.5], [0.62, 0.5], [-0.62, 0.5]] : [[-0.09, 0.22], [0.09, 0.22], [0.1, -0.05], [0.26, -0.12], [0.24, -0.24], [-0.06, -0.24]]; s.moveTo(P[0][0], P[0][1]); for (const q of P.slice(1)) s.lineTo(q[0], q[1]); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };
const G: Record<number, THREE.BufferGeometry> = {}, geoR = (k: number) => (G[k] ??= forma(k));
const COR = ["#ff7a4d", "#4fb4ff", "#fff4e2", "#ffd23f", "#8a5fd0", "#5fd06a", "#ff8fc0"];
export const RoupaV: React.FC<{ i: number; p: V3; r?: V3; s?: number }> = ({ i, p, r = [0, 0, 0], s = 1 }) => <TM geo={geoR(i % 4)} c={COR[i % 7]} mat={toonM(COR[i % 7], "body", undefined, { side: THREE.DoubleSide })} p={p} r={r} s={s} />;
export const Pregador: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}>{[-1, 1].map((k) => <TM key={k} geo={GEO.cyl} c="#d99a55" p={[0.012 * k, 0, 0]} r={[0, 0, 0.1 * k]} s={[0.02, 0.11, 0.03]} />)}</group>;

// ---------------- laranjas ----------------
const matL = () => toonM("#ff9a2e", "body");
export const Laranjas: React.FC<{ n: number; r?: number; f: (i: number) => V3 }> = ({ n, r = 0.075, f }) => { const m = React.useMemo(() => { const q = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), matL(), n); q.frustumCulled = false; q.castShadow = true; return q; }, [n]), M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const p = f(i), s = r * (0.85 + 0.3 * rnd(i * 3)); m.setMatrixAt(i, M.makeScale(s, s, s).setPosition(p[0], p[1], p[2])); } m.instanceMatrix.needsUpdate = true; return <primitive object={m} dispose={null} />; };
export const Poste: React.FC<{ p: V3; h?: number }> = ({ p, h = 2.6 }) => <Seg a={p} b={[p[0], p[1] + h, p[2]]} r={0.045} c="#e8744a" />;
void mix;
