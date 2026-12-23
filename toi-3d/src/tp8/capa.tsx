// Capas do TP8 «E se cada MEDO que você vence passasse a LUTAR do seu lado?». Um conceito por quadro; o quadro 0 é a folha dos medos.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, solve } from "../v4/cena-util";
import type { V3 } from "../v4/num";
import { P0, mundo } from "../v4/util-l2";
import { NuvemFofa } from "../v4/mundo";
import { Seg } from "../v4/malha";
import { Ceu7, Hora7, Luz7, Predio } from "../v4/lugar-rua";
import { HEROI, LIA } from "../tp2b/gente";
import { Aranha, Elevador, Escuro, Olhos, Ralo, Trovao } from "./medos";

const Chao = ({ c = "#8fb4f2" }: { c?: string }) => <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 60, 18, 12]} /><meshToonMaterial color={c} /></mesh>;
const folha = (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.7, 13], l: [0, 1.55, 0], fov: 28 };
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.4, 0]} r={7} k={1} dir={[-0.4, 0.8, 1]} />, foco: 13, faixa: 20, boke: 0, ao: 0.16, sat: 0.14, contraste: 0.08, vin: 0.05,
    nos: (<><Ceu7 hora="manha" t={2} nuvens={false} /><Chao /><Escuro p={[-4.6, 0, 0]} ry={0.15} t={c.t} /><Trovao p={[-2.7, 0, 0.6]} ry={0.35} t={c.t} /><Ralo p={[-1.0, 0, 0]} ry={0.1} t={1} /><Elevador p={[1.0, 0, 0]} ry={-0.12} t={c.t} /><Olhos p={[3.2, 0, 0]} ry={-0.15} t={c.t} /><Aranha p={[5.1, 0, 0.3]} ry={-0.35} t={c.t} />
      <Vivo d={HEROI} at={() => ({ p: P0(F.sagaz), w: { pos: [-3.5, 0, 1.6] as V3, ry: 0.1 } })} t={c.t} t0={0} cam={cam.p} q={1000} seed={1} semMola vida={0} /></>) };
};
/** o exército atrás dele, todo mundo olhando para quem vê a capa; o escuro segura a mão dele, e a Lia, no fim da fila, segura a mão do último */
const de = (p: V3, o: V3, ry: number, s = 1): V3 => { const x = p[0] - o[0], z = p[2] - o[2]; return [(x * Math.cos(ry) - z * Math.sin(ry)) / s, (p[1] - o[1]) / s, (x * Math.sin(ry) + z * Math.cos(ry)) / s]; };
const exercito = (hora: Hora7) => (c: Ctx): Saida => {
  const noite = hora === "madruga", cam: Cam = { p: [0, 0.6, 7.4], l: [0, 1.98, 0], fov: 40 };
  const h = { p: P0(F.sagaz, { m0: [0.72, -0.12, 0.2], h0: "punho", m1: [0.34, -0.2, 0.62], h1: "punho", np: -0.06, nr: 0.05, ny: 0.04, gx: 0.05, gy: 0.05, sh: 0.2, tu: -0.05, sweat: 0 }), w: { pos: [0.02, 0.0, 3.3] as V3, ry: 0.05, k: 1.16 } }, mao = mundo(solve(HEROI, h.p, h.w), 0, 0.02);
  const l = { p: P0(F.esperanca, { m1: [0.72, 0.2, 0.1], h1: "punho", m0: [0.1, -0.35, 0.55], h0: "punho", ny: -0.5, gx: -0.8, gy: 0.2, nr: -0.08 }), w: { pos: [1.98, 0.0, 3.1] as V3, ry: -0.2, k: 0.8 } }, maoL = mundo(solve(LIA, l.p, l.w), 1, 0.02);
  const D: V3 = [-1.95, -0.1, 0.2], E: V3 = [2.2, -0.1, -0.1];
  return { cam, luz: <><Luz7 hora={hora} alvo={[0, 1.6, 1]} r={5.5} k={noite ? 1.9 : 1} dir={[-0.4, 0.8, 1]} />{noite ? <pointLight position={[0.3, 1.6, 5.4]} color="#ffe3d0" intensity={5} distance={5} /> : null}</>, foco: 3.2, faixa: 9, boke: 0.4, ao: 0.14, sat: 0.18, contraste: 0.1, vin: 0.08, nevoa: noite ? ["#3b3fb0", 12, 60] : ["#bfe6ff", 16, 70],
    nos: (<><Ceu7 hora={hora} t={2} nuvens={false} />{noite ? null : <><NuvemFofa p={[-9, 11, -26]} s={2.2} n={2} /><NuvemFofa p={[8, 13, -30]} s={2.6} n={4} /></>}<Chao c={noite ? "#5c62d6" : "#8fb4f2"} />
      <Predio p={[-12.5, -1, -16]} n={3} w={7} d={6} c="#ff9f7a" luz={noite ? 1 : 0} /><Predio p={[12.6, -1, -16]} n={3} w={7} d={6} c="#ffd27a" luz={noite ? 1 : 0} /><Predio p={[-4.4, -3, -24]} n={3} w={8} d={6} c="#c9a6ff" luz={noite ? 1 : 0} /><Predio p={[5.2, -3, -24]} n={3} w={8} d={6} c="#ff9fc0" luz={noite ? 1 : 0} />
      <Olhos p={[-4.55, 2.75, -1.2]} ry={0.3} t={c.t} ol={[0.5, -0.5]} ab={0.95} br={-0.35} bo={0.9} s={1.2} m0={[-1.3, 0.75, 0.3]} m1={[1.2, 0.5, 0.2]} />
      <Escuro p={D} ry={0.14} t={c.t} s={1.42} ol={[0.3, -0.45]} ab={0.85} br={-0.45} m1={de(mao, D, 0.14, 1.42)} h1="punho" km={[0.8, 0.55]} m0={[-0.98, 1.0, 0.5]} h0="punho" />
      <Elevador p={E} ry={-0.16} t={c.t} s={1.45} ol={[-0.2, -0.45]} ab={0.85} br={-0.55} bo={0.95} m0={[-1.0, 1.95, 0.8]} m1={de(maoL, E, -0.16, 1.45)} km={[0.85, 0.42]} />
      <Ralo p={[-3.95, 0.0, 0]} ry={0.35} t={1} ol={[0.35, -0.25]} ab={0.85} br={-0.5} m0={[-0.7, 1.9, 0.2]} m1={[0.75, 1.9, 0.3]} s={1.5} />
      <Trovao p={[-1.72, 0, 2.9]} ry={0.35} t={c.t} ol={[0.25, 0.05]} ab={0.9} br={-0.6} bo={1} s={0.86} />
      <Seg a={[4.35, 3.6, 0]} b={[4.3, 9, 0]} r={0.02} c="#ffffff" ol={0.5} /><Aranha p={[4.35, 2.1, 0]} ry={-0.35} t={c.t} ol={[-0.3, -0.3]} ab={0.9} br={-0.4} bo={0.8} s={1.25} />
      <Vivo d={LIA} at={() => l} t={c.t} t0={0} cam={cam.p} q={1400} seed={2} semMola vida={0} />
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} /></>) };
};
const CAPAS = [folha, exercito("manha"), exercito("madruga")];
export const N_CAPAS8 = CAPAS.length;
export const Capas8: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp8${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
