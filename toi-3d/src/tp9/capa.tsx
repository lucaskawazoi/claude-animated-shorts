// Capas do TP9 «PAGAR para RESPIRAR… e a sua irmã não parasse de RIR»: a Lia gargalha, o medidor do peito dela estoura em moedas, e você tenta segurar.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { rnd, V3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { NuvemFofa } from "../v4/mundo";
import { Traco } from "../v4/malha";
import { Moeda } from "../v4/coisas";
import { Ceu7, Luz7, Predio } from "../v4/lugar-rua";
import { Halo } from "../tp2b/fios";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { GilE, NoraE } from "../elenco/objetos-adultos";
import { comMedidor } from "./medidor";

type Quem = [React.FC<any> | Def, V3, number, PoseP, any?];
const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, w], i) => { const q = { p: P0(ex), w: { pos: p, ry, ...w } }, C = typeof d === "function" ? d : null; return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1800} seed={i} semMola vida={0} />; })}</>;
const Rua: React.FC = () => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-8, 9, -26]} s={2.4} n={2} /><NuvemFofa p={[11, 9, -30]} s={2.6} n={4} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color="#8fb4f2" /></mesh>
  <Predio p={[-9.5, -3, -14]} n={3} w={6} d={6} c="#8fd3ff" /><Predio p={[-3, -4, -18]} n={3} w={6} d={6} c="#c9a6ff" /><Predio p={[3.6, -4.5, -18]} n={3} w={6} d={6} c="#8be0b4" /><Predio p={[10.5, -2, -15]} n={3} w={6} d={6} c="#ff9fc0" /></>);
const seco: PoseP = { sweat: 0, tears: 0 };
const bez = (a: number, b: number, c: number, d: number, u: number) => a * (1 - u) ** 3 + 3 * b * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + d * u ** 3;
/** jorro de moedas: sai da fenda do medidor dela, sobe pelo vão entre os dois e cai em volta dele; um punhado espirra do outro lado. `fora` = rostos e topete (x, y, raio) */
const Moedas: React.FC<{ de: V3; n: number; fora: [number, number, number][] }> = ({ de, n, fora }) => <Traco.Provider value={0.009}>{Array.from({ length: n }, (_, i) => {
  const esq = i % 9 === 8, u = 0.02 + 0.98 * ((i + rnd(i)) / n), e = (k: number, q: number) => (rnd(i * k + q) - 0.5) * (0.06 + 0.62 * u * u);
  const x = esq ? de[0] - 0.95 * u - 0.1 : bez(de[0], de[0] + 0.72, de[0] + 0.62, 1.02, u) + 1.5 * e(5, 2), y = esq ? de[1] + 0.5 * u - 1.9 * u * u : bez(de[1], de[1] + 0.12, 2.75, 1.95, u) + e(7, 3), z = de[2] + 0.1 + 0.3 * u * (rnd(i * 11 + 4) - 0.2);
  if (fora.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)) return null;
  return <Moeda key={i} p={[x, y, z]} r={0.06 + 0.032 * rnd(i * 13)} rot={[(rnd(i * 17) - 0.5) * 1.5, (rnd(i * 19) - 0.5) * 1.7, rnd(i * 23) * 6]} />; })}</Traco.Provider>;
const chuva = (v: number) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.42, 5.0], l: [0, 1.5, 0], fov: 29 };
  const G: Quem[] = [
    [comMedidor(LIA, 1, 0.12, { fenda: 1, p: [0, -0.02, 0.01] }), [-0.72, -0.02, 0.75], 0.22, { ...F.gargalha, ...seco, np: -0.2, nr: 0.16, ny: 0.05, cp: -0.12, sh: 0.35, m0: [0.55, 0.5, 0.35], h0: "aberta", m1: [0.05, -0.62, 0.42], h1: "aberta" }, { k: 1.16 }],
    [comMedidor(HEROI, 0.12, 0.085), [0.98, -0.12, 0.85], -0.34, { ...F.panico, ...seco, shk: 0, gx: -0.55, gy: 0.05, ny: -0.12, nr: -0.1, m0: [0.5, 0.78, 0.3], m1: [0.62, 0.55, 0.3], h0: "aberta", h1: "aberta", tu: -0.1 }, { k: 0.95 }],
    [TEO, [-2.52, 0.62, -1.5], 0.5, { ...F.espanto, ...seco, gx: 0.7, ...both([-0.3, 0.3, 0.55], "aberta") }],
    [DUDA, [2.32, 0.55, -1.3], -0.5, { ...F.espanto, ...seco, gx: -0.7 }],
    [NoraE, [0.32, 0.5, -1.5], -0.1, { ...F.susto, ...seco, shk: 0, gx: -0.4 }],
    ...(v ? [[GilE, [-1.32, 0.72, -2.2], 0.3, { ...F.espanto, ...seco, gx: 0.5 }] as Quem] : [])];
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.4, 0]} r={3.4} k={1} dir={[-0.4, 0.8, 1]} />, foco: 4.2, faixa: 5, boke: 1.0, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 14, 60],
    nos: <><Rua /><Povo G={G} cam={cam.p} t={c.t} /><Halo p={[-0.66, 0.92, 1.3]} s={0.8} cam={cam.p} c="#ffe88a" op={0.7} o={3} /><Moedas de={[-0.6, 1.07, 1.22]} n={v ? 110 : 80} fora={[[-0.72, 1.62, 0.5], [0.95, 1.52, 0.58], [0.96, 2.05, 0.2]]} /></>, dom: null };
};
const CAPAS = [chuva(0), chuva(1)];
export const N_CAPAS9 = CAPAS.length;
export const Capas9: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp9${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
