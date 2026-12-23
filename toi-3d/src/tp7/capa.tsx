// Capas do TP7 «o seu AVÔ fosse VOCÊ do futuro»: o mesmo rosto duas vezes, com sessenta anos no meio.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import type { V3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import { NuvemFofa } from "../v4/mundo";
import { Ceu7, Luz7, Predio } from "../v4/lugar-rua";
import { DUDA, HEROI, TEO } from "../elenco/gente";
import { AvoE } from "../elenco/objetos-adultos";
import { VELHO } from "./velho-corpo";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { TM } from "../v4/malha";

const TABUA = new RoundedBoxGeometry(0.29, 1.5, 0.05, 3, 0.02);

type Quem = [React.FC<any> | Def, V3, number, PoseP, any?];
const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, w], i) => { const q = { p: P0(ex), w: { pos: p, ry, ...w } }, C = typeof d === "function" ? d : null; return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1600} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1600} seed={i} semMola vida={0} />; })}</>;
const Rua: React.FC = () => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-8, 9, -26]} s={2.4} n={2} /><NuvemFofa p={[13.5, 8.2, -30]} s={2.6} n={4} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color="#8fd07a" /></mesh>
  <Predio p={[-9.5, -3, -14]} n={3} w={6} d={6} c="#ff9fc0" /><Predio p={[-3, -4, -18]} n={3} w={6} d={6} c="#ffd27a" /><Predio p={[3.6, -4.5, -18]} n={3} w={6} d={6} c="#c9a6ff" /><Predio p={[10.5, -2, -15]} n={3} w={6} d={6} c="#8fd3ff" /></>);
const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** 1 · lado a lado, o velho com a mão aberta ao lado da boca («não conta»), o menino com a mão no próprio curativo; no meio, lá atrás, quem não pode saber */
const Cerca: React.FC<{ z: number; y: number }> = ({ z, y }) => <>{Array.from({ length: 23 }, (_, i) => <TM key={i} geo={TABUA} c={i % 3 ? "#ffcf7d" : "#f7bd62"} p={[(i - 11) * 0.31, y - 0.75 + 0.03 * Math.sin(i * 2.7), z]} r={[0, 0, 0.012 * Math.sin(i * 5.1)]} />)}</>;
const segredo = (rotulo: boolean) => (c: Ctx): Saida => { const cam: Cam = { p: [0, 1.6, 5.0], l: [0, 1.62, 0], fov: 29 };
  const G: Quem[] = [
    [HEROI, [-0.86, -0.02, 0.7], 0.36, { ...F.espanto, ...seco, gx: 0.8, gy: 0.05, ny: 0.32, nr: 0.06, mo: 0.55, m0: [0.42, 0.18, 0.5], h0: "aberta", m1: [0.5, 0.2, 0.55], h1: "aberta", tu: -0.1 }, { k: 0.98 }],
    [VELHO, [0.84, -0.16, 0.6], -0.24, { ...F.sagaz, ...seco, la: 0, o0: 1, o1: 1, gx: -0.06, gy: 0.02, ny: 0.3, nr: -0.1, mc: 0.9, mw: 0.62, b0: 0.12, b1: 0.42, a0: 0, a1: 0, m0: [0.34, 0.3, 0.55], h0: "aberta", m1: [0.12, -0.42, 0.4], h1: "solta", fg: 0 }, { k: 0.93 }],
    [AvoE, [-0.13, 0.66, -1.3], 0.1, { ...F.susto, ...seco, ...both([0.4, 0.5, 0.4], "aberta") }, {}],
    [TEO, [-2.1, 0.45, -1.5], 0.5, { ...F.espanto, ...seco, gx: 0.6, ...both([-0.1, -0.1, 0.4], "punho") }, {}], [DUDA, [2.0, 0.6, -1.3], -0.5, { ...F.espanto, ...seco, gx: -0.6 }, {}]];
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.4, 0]} r={3.4} k={1} dir={[-0.4, 0.8, 1]} />, foco: 4.2, faixa: 5, boke: 1.0, ao: 0.16, sat: 0.18, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 14, 60],
    nos: <><Rua /><Cerca z={-1.0} y={1.32} /><Povo G={G} cam={cam.p} t={c.t} /></>, dom: rotulo ? <><Rotulo x={56} y={250} num="11" un="" tom="verm" s={0.82} /><Rotulo x={1560} y={250} num="71" un="" tom="verm" s={0.82} rot={4} /></> : null }; };
const CAPAS = [segredo(false), segredo(true)];
export const N_CAPAS7 = CAPAS.length;
export const Capas7: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp7${i}`} w={width} h={height} /> : <AbsoluteFill />; };
