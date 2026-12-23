// Capas do TP5 «ninguém NUNCA viu o seu ROSTO… nem VOCÊ»: o saco de papel com um sorriso torto subindo no vento, e a cidade espiando por baixo.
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
import { COLEGAS, DUDA, LIA, TEO } from "../tp2b/gente";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import { Halo } from "../tp2b/fios";
import { CARAS, SACO, Saco } from "./saco";

type Quem = [React.FC<any> | Def, V3, number, PoseP, number?];
const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, k], i) => { const q = { p: P0(ex), w: { pos: p, ry, k } }, C = typeof d === "function" ? d : null;
  return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} semMola vida={0} />; })}</>;
const Fundo: React.FC<{ chao?: string }> = ({ chao = "#8fb4f2" }) => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-9, 11, -26]} s={2.4} n={2} /><NuvemFofa p={[9, 12, -30]} s={2.8} n={4} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color={chao} /></mesh>
  <Predio p={[-8.4, 0, -11]} n={4} w={6} d={6} c="#ff9f7a" /><Predio p={[8.8, 0, -11]} n={4} w={6} d={6} c="#ffd27a" /><Predio p={[0.4, 0, -19]} n={3} w={9} d={6} c="#c9a6ff" /><Predio p={[-17, 0, -21]} n={5} w={8} d={6} c="#8fd3ff" /><Predio p={[17, 0, -21]} n={5} w={8} d={6} c="#ff9fc0" /></>);
/** olhar para o saco (à esquerda da tela) */
const V = (f: PoseP, ny: number, gx: number, o: PoseP = {}): PoseP => ({ ...f, ny, gx, gy: 0.1, sweat: 0, tears: 0, ...o });

// 1 · ele grande à esquerda segurando o saco que o vento levanta; à direita, a cidade tentando ver por baixo. Só a Lia tapa os olhos: ela está contando
const espiam = (luzinha: boolean) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0.1, 1.45, 4.5], l: [0.1, 1.7, 0], fov: 31.5 };
  const h = { p: P0(F.nervoso, { m0: [0.32, 0.4, 0.5], m1: [0.5, 0.5, 0.42], h0: "punho", h1: "punho", ny: 0.2, nr: -0.06, np: -0.04, sh: 0.7, cp: -0.05, cr: -0.08, sweat: 0 }), w: { pos: [-0.64, -0.3, 0.95] as V3, ry: 0.18, k: 0.98 } };
  const G: Quem[] = [
    [TEO, [0.48, 0.55, -0.1], -0.4, V(F.espanto, -0.3, -0.75, { nr: 0.34, cr: 0.2 })],
    [DUDA, [1.02, 0.78, 0.25], -0.5, V(F.espanto, -0.5, -0.8, { nr: 0.24, cr: 0.14 })],
    [AvoE, [0.5, 0.02, 0.85], -0.55, V(F.susto, -0.4, -0.7, { ...both([0.5, 0.62, 0.35], "aberta"), nr: 0.2, cr: 0.1 })],
    [GilE, [1.5, 0.52, -0.35], -0.5, V(F.susto, -0.35, -0.7, { nr: 0.18, cr: 0.12 })],
    [NoraE, [1.72, 0.5, 0.45], -0.6, V(F.espanto, -0.45, -0.8, { nr: 0.24, cr: 0.1 })],
    [COLEGAS[1], [-1.82, 0.62, -0.3], 0.5, V(F.espanto, 0.35, 0.8, { nr: -0.24 })],
    [COLEGAS[4], [-2.2, 1.05, -0.9], 0.5, V(F.susto, 0.35, 0.8)],
    [COLEGAS[5], [0.86, 1.4, -0.9], -0.35, V(F.grito, -0.25, -0.6, { nr: 0.2 })],
    [COLEGAS[0], [2.0, 1.32, -0.9], -0.45, V(F.espanto, -0.3, -0.7, { nr: 0.2 })],
    [COLEGAS[3], [1.42, 1.5, -1.3], -0.4, V(F.susto, -0.3, -0.7, { nr: 0.16 })],
    [LIA, [1.12, 0.3, 1.25], -0.25, { ...F.alegre, mo: 0.12, mc: 0.6, mw: 0.4, m0: [0.0, 0.74, 0.62], m1: [0.0, 0.74, 0.62], h0: "aberta", h1: "aberta", sweat: 0, sh: 0.4 }],
  ];
  return { cam, luz: <><Luz7 hora="manha" alvo={[0, 1.2, 0]} r={3.5} k={0.98} dir={[-0.4, 0.8, 1]} />{luzinha ? <pointLight position={[-0.35, 1.0, 1.25]} color="#ffd04a" intensity={0.6} distance={2.4} /> : null}</>, foco: 3.8, faixa: 6, boke: 1.0, ao: 0.16, sat: 0.16, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 14, 60],
    nos: (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-9, 9, -26]} s={2.4} n={2} /><NuvemFofa p={[5, 10.5, -30]} s={3} n={4} /><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color="#8fb4f2" /></mesh>
      <Predio p={[-9.5, -3, -14]} n={3} w={6} d={6} c="#ff9fc0" /><Predio p={[-3, -4, -18]} n={3} w={6} d={6} c="#ffd27a" /><Predio p={[3.6, -4.5, -18]} n={3} w={6} d={6} c="#c9a6ff" /><Predio p={[10.5, -2, -15]} n={3} w={6} d={6} c="#ff9f7a" />
      {luzinha ? <Halo p={[-0.62, 1.12, 1.18]} s={0.62} cam={cam.p} c="#fff2a0" op={0.6} o={3} /> : null}<Povo G={G} cam={cam.p} t={c.t} />
      <Vivo d={SACO} at={() => h} t={c.t} t0={0} cam={cam.p} q={1400} seed={1} semMola vida={0} ol={0.9} cabeca={<Saco cara={CARAS.torto} t={c.t} sobe={0.14} tomba={[-0.1, 0.24]} raio={1.5} ol={1.9} />} /></>), dom: null };
};
// 2 · de frente, ele no centro, a cidade inteira atrás na ponta do pé (a semente)
const atras = (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.15, 4.6], l: [0, 1.22, 0], fov: 32 };
  const h = { p: P0(F.nervoso, { m0: [0.2, 0.42, 0.6], m1: [0.2, 0.42, 0.6], h0: "aberta", h1: "aberta", nr: 0.04, sh: 0.7, sweat: 0 }), w: { pos: [0, -0.5, 0.9] as V3, ry: 0, k: 0.94 } };
  const L: (React.FC<any> | Def)[] = [TEO, AvoE, DUDA, GilE, LIA, NoraE, COLEGAS[1], COLEGAS[4], COLEGAS[5], COLEGAS[7] ?? COLEGAS[0]], X = [-1.0, -1.55, 1.0, 1.6, -0.62, 2.15, -2.2, 0.62, -0.3, 0.3], Y = [0.25, 0.1, 0.3, 0.1, 0.15, 0.2, 0.3, 0.75, 0.9, 0.95], Z = [-0.2, 0.2, -0.2, 0, 0.3, 0.2, -0.3, -0.7, -1, -1];
  const G: Quem[] = L.map((d, i) => { const s = X[i] < 0 ? 1 : -1; return [d, [X[i], Y[i], Z[i]] as V3, s * 0.3, V([F.espanto, F.susto, F.espanto, F.susto, F.alegre][i % 5], s * 0.25, s * 0.7, { nr: -s * 0.18 })]; });
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1, 0]} r={3.5} k={1.02} dir={[-0.4, 0.8, 1]} />, foco: 3.6, faixa: 6, boke: 1.0, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 14, 60],
    nos: (<><Fundo /><Povo G={G} cam={cam.p} t={c.t} /><Vivo d={SACO} at={() => h} t={c.t} t0={0} cam={cam.p} q={1400} seed={1} semMola vida={0} ol={0.9} cabeca={<Saco cara={CARAS.torto} t={c.t} sobe={0.08} tomba={[-0.04, 0.06]} />} /></>), dom: <Rotulo x={60} y={250} num="11" un="ANOS" tom="verm" s={0.62} /> };
};
const CAPAS = [espiam(true), espiam(false), atras];
export const N_CAPAS5 = CAPAS.length;
export const Capas5: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp5${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
