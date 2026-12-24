// Capas do TP11 «VOLTAR 60 SEGUNDOS… e só a sua MÃE percebesse»: ela está pendurada no ponteiro do relógio da torre, com cara de quem já esteve ali sessenta vezes; ele, em pânico, fecha a mão. O filme abre neste quadro.
import * as THREE from "three";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { PI, V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Cx, NuvemFofa } from "../v4/mundo";
import { GEO, TM, toonM } from "../v4/malha";
import { Ceu7, Luz7, Predio } from "../v4/lugar-rua";
import { Pombo } from "../v4/coisas-l1";
import { HEROI } from "../elenco/gente";
import { Mae } from "../elenco/objetos-adultos";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** o relógio novo da torre: zero no centro do mostrador, raio 1; ponteiros por fora, para alguém se pendurar */
export const RelogioNovo: React.FC<{ p: V3; r: number; h: number; m: number }> = ({ p, r, h, m }) => { const am = -(m / 60) * 2 * PI, ah = -(h / 12) * 2 * PI; return (<group position={p}>
  <TM geo={GEO.cyl} c="#ffb52e" r={[PI / 2, 0, 0]} s={[2.3 * r, 0.5, 2.3 * r]} p={[0, 0, -0.26]} /><mesh material={toonM("#fff8e6", "skin")} position={[0, 0, 0.01]} receiveShadow><circleGeometry args={[r, 96]} /></mesh>
  <mesh position={[0, 0, 0.014]} material={toonM("#ffe3ad", "skin")}><ringGeometry args={[0.6 * r, 0.63 * r, 96]} /></mesh>{Array.from({ length: 60 }, (_, i) => i % 5 ? <Cx key={`m${i}`} s={[0.016 * r, 0.05 * r, 0.02]} p={[Math.sin((i * PI) / 30) * 0.92 * r, Math.cos((i * PI) / 30) * 0.92 * r, 0.02]} r={[0, 0, -(i * PI) / 30]} c="#8d86b8" noOl /> : null)}
  {Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6, g = i % 3 === 0; return <Cx key={i} s={[g ? 0.14 * r : 0.07 * r, (g ? 0.2 : 0.13) * r, 0.05]} p={[Math.sin(a) * 0.84 * r, Math.cos(a) * 0.84 * r, 0.04]} r={[0, 0, -a]} c={g ? "#e2453a" : "#3b3560"} rd={0.02} />; })}
  <group rotation={[0, 0, ah]} position={[0, 0, 0.16]}><Cx s={[0.13 * r, 0.62 * r, 0.09]} p={[0, 0.25 * r, 0]} c="#2b2764" rd={0.04} /></group>
  <group rotation={[0, 0, am]} position={[0, 0, 0.3]}><Cx s={[0.11 * r, 1.12 * r, 0.12]} p={[0, 0.42 * r, 0]} c="#2b2764" rd={0.05} /></group>
  <TM geo={GEO.sphM} c="#ffb52e" p={[0, 0, 0.36]} s={[0.22 * r, 0.22 * r, 0.16]} /></group>); };
const Fundo: React.FC = () => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-7, 5.6, -24]} s={2.2} n={2} /><NuvemFofa p={[-10.5, 1.2, -22]} s={2} n={4} /><NuvemFofa p={[11, 7, -26]} s={2.4} n={3} />
  <Predio p={[-7.4, -9.4, -14]} n={3} w={5} d={6} c="#ff9fc0" /><Predio p={[-2.4, -10.2, -16]} n={3} w={5} d={6} c="#8fd3ff" /><Predio p={[-12.4, -9.8, -17]} n={3} w={5} d={6} c="#ffd27a" /><Predio p={[9.5, -10, -15]} n={3} w={5} d={6} c="#8be0b4" /></>);
/** seta de voltar no tempo, em volta do punho: chapada, com contorno de tinta */
const setaG = (r: number, w: number, m: number) => { const a0 = -2.3 - m / r, a1 = 2.0, N = 48, S = new THREE.Shape(), P = (a: number, q: number): [number, number] => [Math.cos(a) * q, Math.sin(a) * q], h = w * 1.35 + m * 2.3, f = 0.74 + (m / r) * 3.4;
  for (let i = 0; i <= N; i++) { const [x, y] = P(a0 + ((a1 - a0) * i) / N, r + w / 2 + m); if (i) S.lineTo(x, y); else S.moveTo(x, y); }
  const b = a1 - m / r; S.lineTo(...P(b, r + h)); S.lineTo(...P(b + f, r)); S.lineTo(...P(b, r - h)); for (let i = N; i >= 0; i--) S.lineTo(...P(a0 + ((a1 - a0) * i) / N, r - w / 2 - m)); S.closePath(); return new THREE.ShapeGeometry(S); };
const Volta: React.FC<{ p: V3; r: number }> = ({ p, r }) => (<group position={p}><mesh geometry={setaG(r, r * 0.34, 0.024)} position={[0, 0, -0.012]}><meshBasicMaterial color="#1a1530" side={THREE.DoubleSide} fog={false} /></mesh><mesh geometry={setaG(r, r * 0.34, 0)}><meshBasicMaterial color="#2fc8ff" side={THREE.DoubleSide} fog={false} /></mesh></group>);
const pendura = (v: number) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.5, 5.6], l: [0, 1.5, 0], fov: 32 }, R = 1.95, C: V3 = [1.02, 2.12, -1.2], K = 0.86;
  const G: V3 = [C[0] + 1.02, C[1] + 0.02, C[2] + 0.5];
  const mae = { p: P0({ ...F.tedio, ...seco, bags: 0.5, o0: 0.55, o1: 0.66, b0: -0.12, b1: 0.6, gx: -0.8, gy: -0.1, ny: -0.3, nr: 0.12, np: 0.02, m1: [0.12, 0.99, 0.1], h1: "punho", m0: [0.62, -0.12, 0.42], h0: "aberta", cr: 0.16, sh: 0.25, rol: 0.07, f0: [0.1, 0.1, 0.16], f1: [-0.04, 0.02, -0.08] }), w: { pos: [G[0] - 0.52, G[1] - 2.0, G[2] - 0.02] as V3, ry: -0.16, k: K, w1: [G, 1] as [V3, number] } };
  const FI: V3 = [-0.24, 0.93, 2.3];
  const he = { p: P0({ ...F.panico, ...seco, sweat: 1, gx: 0.6, gy: 0.35, ny: 0.24, nr: -0.08, np: -0.06, m1: [0.3, 0.2, 0.85], h1: "punho", m0: [0.55, 0.05, 0.4], h0: "aberta", sh: 0.5, tu: -0.1 }), w: { pos: [-1.42, -0.66, 1.3] as V3, ry: 0.26, k: 1.26, w1: [FI, 1] as [V3, number] } };
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.4, 0]} r={3.8} k={1} dir={[-0.4, 0.8, 1]} />, foco: 4.6, faixa: 6, boke: 0.8, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.06, nevoa: ["#bfe6ff", 14, 60],
    nos: <><Fundo /><Cx s={[4.5, 12, 1]} p={[C[0], C[1] - 3.2, C[2] - 0.98]} c="#ff9f6b" rd={0.05} /><RelogioNovo p={C} r={R} h={10.25} m={15} />
      <Mae at={() => mae} t={c.t} t0={0} cam={cam.p} q={1800} seed={2} vida={0} a={() => ({ vida: 0 })} />
      <Vivo d={HEROI} at={() => he} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.95} />{!v ? <Volta p={[FI[0], FI[1], FI[2] + 0.02]} r={0.33} /> : null}
      <Pombo p={[-0.36, 1.86, 0.3]} ry={0.7} rz={0.3} s={0.95} t={1} voa={1} /><Pombo p={[-2.55, 2.75, -0.2]} ry={-0.7} rz={-0.35} s={0.8} t={1.4} voa={1} /><Pombo p={[0.55, 0.35, 0.6]} ry={0.9} rz={0.5} rx={0.3} s={0.9} t={1.2} voa={1} /></>, dom: null };
};
const CAPAS = [pendura(0), pendura(1)];
export const N_CAPAS11 = CAPAS.length;
export const Capas11: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }); f.load().then((x) => { document.fonts.add(x); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp11${i}`} w={width} h={height} /> : <AbsoluteFill />; };
