// TP6 · a Lia bebê na arte nova: a mesma cara dela, menor e mais cabeçuda, de macacão; e o pé descalço de perto
import React from "react";
import * as THREE from "three";
import { F, solve } from "../../v4/cena-util";
import { PI, V3, mix, sm } from "../../v4/num";
import { P0, SENTA } from "../../v4/util-l2";
import type { PoseP } from "../../v4/atuar";
import { Vivo } from "../../v4/palco";
import { P, geo, superficie } from "../../pecas/formas";
import { CLI } from "../../pecas/quarto/medidas";
import { LID } from "../gente6";

const HK = 1.22, BEBE = { ...LID, id: "lia-bebe6", headK: HK, leg: 0.26, torso: 0.5, arm: 0.46, girth: LID.girth * 1.08, sh: LID.sh * 0.9 };
/** `p` = meio da cabeça e `r` = giro dela, no sistema do berço; `s` = largura da cabeça em metros; `cam` = câmera no mundo. O corpo senta para baixo e some no colchão. `bate` = fase dos bracinhos */
export const BebeN: React.FC<{ p: V3; r: V3; s: number; gx?: number; pisca?: number; cam?: V3; cara?: PoseP; bate?: number }> = ({ p, r, s, gx = 0, pisca = 1, cam = [1.4, 1.2, 0.6], cara, bate }) => { const k = s / (HK * 0.97), d = { ...BEBE, k }, pose = P0(cara ?? F.neutro, SENTA, bate === undefined ? { m0: [0.1, -0.5, 0.35], m1: [0.1, -0.5, 0.35], gx: 0.5 * gx, gy: 0.25, mc: 0.35, mw: 0.3 } : { m0: [0.45, 0.35 + 0.4 * Math.sin(bate), 0.4], m1: [0.45, 0.35 + 0.4 * Math.sin(bate + 1.4), 0.4], h0: "aberta", h1: "aberta", gx: 0.5 * gx });
  if (pisca < 1) { pose.o0 *= pisca; pose.o1 *= pisca; }
  const h = solve(d, pose, { pos: [0, 0, 0], ry: 0, k }).head.multiplyScalar(k), C = new THREE.Vector3(cam[0] - CLI.p[0] - p[0], cam[1] - CLI.p[1] - p[1], cam[2] - CLI.p[2] - p[2]).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)).invert());
  return <group position={p} rotation={r}><Vivo d={d} at={() => ({ p: pose, w: { pos: [-h.x, -h.y, -h.z], ry: 0, k } })} t={0} t0={0} cam={[C.x, C.y, C.z]} q={1024} seed={2} semMola vida={0} /></group>; };

// ---------------- pé de bebê: gordo, dobra no tornozelo, cinco dedinhos com unha ----------------
const peG = () => superficie("t6-pebebe", (u, v) => { const a = u * 2 * PI, z = mix(-0.36, 0.62, v), pe = Math.sqrt(Math.max(0, 1 - Math.abs(2 * v - 1) ** 2.7)), w = pe * (0.185 + 0.07 * sm(0.3, 0.8, v)), hh = pe * (0.24 - 0.09 * sm(0.35, 0.95, v)), c = Math.cos(a), s = Math.sin(a), arco = 0.05 * sm(0.2, 0.45, v) * (1 - sm(0.55, 0.8, v)) * (c < 0 ? 1 : 0.3); return [w * Math.sign(c) * Math.abs(c) ** 0.9, s < 0 ? hh * 0.62 * s + arco * -s : hh * s, z]; }, 56, 48);
const canelaG = () => superficie("t6-canela", (u, v) => { const a = u * 2 * PI, y = v * 2.6, r = 0.185 + 0.09 * sm(0.03, 0.25, v) - 0.022 * Math.exp(-(((v - 0.038) / 0.015) ** 2)) - 0.014 * Math.exp(-(((v - 0.16) / 0.012) ** 2)) - 0.016 * Math.exp(-(((v - 0.42) / 0.014) ** 2)) * (0.5 + 0.5 * Math.cos(a)); return [r * Math.cos(a), y, -r * 0.95 * Math.sin(a)]; }, 48, 110);
const PELE = { em: "#ffd9c8", ei: 0.1, r: [0.42, 0.62] as [number, number], varia: 0.05 };
/** origem no tornozelo, dedos para +z; 1 de comprimento ≈ `s` metros */
export const PeBebeN: React.FC<{ p: V3; r: V3; s?: number }> = ({ p, r, s = 0.085 }) => (<group position={p} rotation={r} scale={s}><P geo={peG()} m="pele" c="#fff1e8" o={PELE} /><P geo={canelaG()} p={[0, 0.04, -0.16]} r={[-0.18, 0, 0]} m="pele" c="#fff1e8" o={PELE} />
  {[-0.17, -0.075, 0.01, 0.088, 0.158].map((x, i) => { const q = i ? 0.105 - 0.008 * i : 0.155, z = 0.585 - [0, 0.0, 0.02, 0.05, 0.09][i]; return <group key={i} position={[x, -0.01 + (i ? 0 : 0.012), z]} rotation={[0.12, 0.05 * (2 - i), 0]}><P geo={geo("t6-dedinho", () => new THREE.SphereGeometry(0.5, 28, 20))} s={[q, q * 0.95, q * 1.35]} m="pele" c="#ffe6da" o={PELE} /><P geo={geo("t6-unhinha", () => new THREE.SphereGeometry(0.5, 20, 10, 0, 2 * PI, 0, PI * 0.34))} s={[q * 0.72, q * 0.5, q * 0.8]} p={[0, q * 0.285, q * 0.34]} r={[0.5, 0, 0]} m="louca" c="#ffd2cc" o={{ r: [0.15, 0.3] }} /></group>; })}</group>);
