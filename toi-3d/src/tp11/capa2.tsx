// A capa do TP11 na arte 2, na cidade de verdade: ela pendurada no ponteiro, entediada; ele, esperto, fechando a mão com a seta de voltar. Foto: ALVO=src/tp11/fotocapa.ts … capa@0.5
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import type { SaidaC } from "../cidade/cena";
import { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { Mae } from "../elenco/objetos-adultos";
import { RelogioGrande } from "../pecas/torre/relogio";
import { NA_TORRE, REL, RR, Plano11 } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** seta de voltar no tempo, em volta do punho: chapada, com contorno de tinta */
const setaG = (r: number, w: number, m: number) => { const a0 = -2.3 - m / r, a1 = 2.0, N = 48, S = new THREE.Shape(), P = (a: number, q: number): [number, number] => [Math.cos(a) * q, Math.sin(a) * q], h = w * 1.35 + m * 2.3, f = 0.74 + (m / r) * 3.4;
  for (let i = 0; i <= N; i++) { const [x, y] = P(a0 + ((a1 - a0) * i) / N, r + w / 2 + m); if (i) S.lineTo(x, y); else S.moveTo(x, y); }
  const b = a1 - m / r; S.lineTo(...P(b, r + h)); S.lineTo(...P(b + f, r)); S.lineTo(...P(b, r - h)); for (let i = N; i >= 0; i--) S.lineTo(...P(a0 + ((a1 - a0) * i) / N, r - w / 2 - m)); S.closePath(); return new THREE.ShapeGeometry(S); };
const Volta: React.FC<{ p: V3; r: number }> = ({ p, r }) => (<group position={p}><mesh geometry={setaG(r, r * 0.34, 0.02)} position={[0, 0, -0.01]}><meshBasicMaterial color="#1a1530" side={THREE.DoubleSide} fog={false} toneMapped={false} /></mesh><mesh geometry={setaG(r, r * 0.34, 0)}><meshBasicMaterial color="#2fc8ff" side={THREE.DoubleSide} fog={false} toneMapped={false} /></mesh></group>);
const o = (x: number, y: number, z: number): V3 => [REL[0] + x * 0.83, REL[1] + y * 0.83, REL[2] + z * 0.83];
const capa = (cara: PoseP, dela: PoseP) => (c: Ctx): SaidaC => { const cam: Cam = { p: o(-1.02, -0.62, 6.8), l: o(-1.02, -0.62, 1.2), fov: 32 }, G = o(1.02, 0.02, 0.5), FI = o(-1.26, -1.19, 3.5), KE = 1.26 * 0.83, KM2 = 0.86 * 0.83;
  const mae = { p: P0({ ...F.tedio, ...seco, bags: 0.4, o0: 0.55, o1: 0.66, b0: -0.12, b1: 0.6, gx: -0.8, gy: -0.1, ny: -0.3, nr: 0.12, np: 0.02, m1: [0.12, 0.99, 0.1], h1: "punho", m0: [0.62, -0.12, 0.42], h0: "aberta", cr: 0.16, sh: 0.25, rol: 0.07, f0: [0.1, 0.1, 0.16], f1: [-0.04, 0.02, -0.08], ...dela }), w: { pos: [G[0] - 0.43, G[1] - 1.66, G[2] - 0.02] as V3, ry: -0.16, k: KM2, w1: [G, 1] as [V3, number] } };
  const he = { p: P0({ ...cara, ...seco, gx: 0.45, gy: 0.3, ny: 0.24, nr: -0.08, np: -0.06, m1: [0.3, 0.2, 0.85], h1: "punho", m0: [0.4, -0.3, 0.4], h0: "aberta", sh: 0.3, tu: -0.1 }), w: { pos: o(-2.44, -2.78, 2.5), ry: 0.26, k: KE, w1: [FI, 1] as [V3, number] } };
  return { arte: 2, cam, ao: 0.16, vin: 0.06, sat: 0.36, exp: 1.12, foco: [REL[0], REL[1], REL[2] + 1.6], faixa: 6, boke: 0.6, sombra: { p: [REL[0] - 0.8, REL[1] - 0.6, 1.2], r: 4 }, nos: <><RelogioGrande p={REL} r={RR} h={10.25} m={15} seg={0} />
    <Mae at={() => mae} t={c.t} t0={0} cam={cam.p} q={2048} seed={2} vida={0} a={() => ({ vida: 0, solta: 0.2 })} /><Vivo d={HEROI} at={() => he} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} /><Volta p={[FI[0], FI[1], FI[2] + 0.02]} r={0.275} /></> }; };
export const CAPA2: Plano11[] = [["capa1", { ...F.determinado, sweat: 0, o0: 1.05, o1: 1.05, mo: 0.42, mw: 0.62, te: 0.5 }, {}], ["capa2", { ...F.espanto, b0: -0.1, b1: 0.35, mo: 0.5, mw: 0.5 }, { ny: -0.5 }], ["capa3", { ...F.sagaz, o0: 0.85, o1: 0.95, b1: 0.75, mc: 0.95, mw: 0.7 }, { ...F.sagaz, bags: 0.4, gx: -0.8, ny: -0.4 }]].map(([id, a, b], i) => ({ id: id as string, t0: 1000 + i * 4, f: capa(a as PoseP, b as PoseP), ...NA_TORRE, sem: ["passeio-oeste", "estacao-plataforma", "casa", "casa-dele", "mercado", "lago", "transito"] }));
