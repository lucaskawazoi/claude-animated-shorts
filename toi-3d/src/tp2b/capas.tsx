// Capas do episódio 2 «mais FORTE a cada pessoa que ACREDITA em você» (composição TP2Bcapa, um conceito por quadro). Régua: as capas do TOI de dois rótulos, lidas a 168 px.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, naCabeca, solve } from "../v4/cena-util";
import { HEROI, LIA } from "../v4/elenco";
import { V3, add3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import { Raio } from "../v4/ator";
import { GEO, Seg, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Ceu7, Luz7, Predio, Rua7 } from "../v4/lugar-rua";
import { Alunos, JAN, OnibusA } from "../v4/coisas-10";
import { Lia } from "../v4/cena06";
import { Mochila } from "../v4/mundo";
import { Fitas, Halo, OURO, ROSA, leque } from "./fios";

/** topete aceso: o mesmo raio, maior e de luz, por cima do dele */
const Aceso: React.FC<{ s?: number; c?: string }> = ({ s = 2.1, c = "#fff04a" }) => <group><Raio p={[0.0, 0.4, 0.02]} r={[0, 0, -0.1]} s={[s, s * 1.12, 1.2]} c={c} b={0.2} /></group>;
const CIDADE: [number, number, number, number, string][] = [[-15, -20, 5, 7, "#7f7bd8"], [-8, -24, 7, 8, "#8d6fd0"], [0, -27, 6, 9, "#6f86dc"], [9, -23, 8, 8, "#9a7ad6"], [17, -20, 5, 8, "#7c8ae0"]];

// 1 · a mochila e o ônibus
const mochilaOnibus = (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.2, 5.5], l: [0, 1.44, 0], fov: 31 };
  const f = { p: P0(F.sagaz, both([0.5, 0.86, 0.02], "aberta"), { cp: -0.1, np: -0.04, ny: -0.12, nr: -0.04, sh: 0.3, gx: -0.5, f0: [0.25, 0, 0], f1: [0.25, 0, 0] }), w: { pos: [0.95, -0.27, 0.45] as V3, ry: -0.12, k: 1.12 } }, T = naCabeca(HEROI, solve(HEROI, f.p, f.w), [0.03, 0.72, 0.05]);
  const m = { p: P0(F.panico, both([0.8, 0.0, 0.6], "aberta"), { fx: 1.42, np: -1.12, ny: 0.12, y: -0.3, tu: 1.7 }), w: { pos: [-1.36, 0.03, 0.62] as V3, ry: 0.16, k: 0.98 } }, t0 = naCabeca(HEROI, solve(HEROI, m.p, m.w), [0.02, 0.56, 0]);
  const L = React.useMemo(() => leque(1100, [[-16, 0.5, -16], [17, 9, -7]], add3(T, [0, 0.05, -0.3]), [0.008, 0.032], 1.6, 0.04), []), R = React.useMemo(() => [{ a: [-4.5, 0.4, 0.5] as V3, m: [-2.6, 1.7, 0.6] as V3, b: t0, w: 0.075 }], []);
  return { cam, luz: <><Luz7 hora="madruga" alvo={[0, 1, 0]} r={3.5} k={2.1} dir={[-0.25, 0.6, 1.1]} /><pointLight position={[-1.5, 1.2, 3]} color="#ffe3d0" intensity={6} distance={5} /><pointLight position={add3(T, [0, 0.35, 0.7])} color="#ffc94a" intensity={3.2} distance={4} /></>, foco: 4.8, faixa: 6, boke: 1.4, ao: 0.3, sat: 0.12, contraste: 0.12, vin: 0.22, nevoa: ["#1f2788", 7, 34],
    nos: (<><mesh position={[0, 6, -34]}><planeGeometry args={[120, 40]} /><meshBasicMaterial color="#1f2590" fog={false} toneMapped={false} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 70]} /><meshToonMaterial color="#7f78e0" /></mesh>{CIDADE.map(([x, z, n, w, k], i) => <Predio key={i} p={[x, -2, z]} n={n} w={w} d={7} c={k} luz={1} />)}
      <Halo p={[T[0], T[1] + 0.3, -3]} s={9} cam={cam.p} c="#ffb52e" op={0.5} o={2} />
      <group position={[0.78, 1.78, -0.35]} rotation={[0.08, -0.2, -0.05]} scale={0.4}><OnibusA p={[0, 0, 0]} olho={1} cor={["#f0483e", "#b92a2c", "#ff7a66"]} /></group>
      <Fitas L={L} cam={cam.p} c={OURO} op={0.55} /><Halo p={T} s={1.5} cam={cam.p} op={0.7} o={12} /><Fitas L={R} cam={cam.p} c={ROSA} op={1} o={11} />
      <Vivo d={HEROI} at={() => f} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} cabeca={<Aceso />} />
      <group position={[-1.5, 0.66, -0.12]} rotation={[0.1, 0.24, -0.12]} scale={3.05}><Mochila p={[0, 0, 0]} c="#ff5f9e" ry={0} />{([[-0.1, 0.45, 0.02, 0.13], [0.02, 0.46, 0.03, 0.15], [0.12, 0.45, 0.0, 0.12]] as const).map(([x, y, z, r], i) => <TM key={i} geo={GEO.sphM} c={["#c9cbe0", "#b3b6d2", "#dcdcf0"][i]} p={[x, y, z]} r={[0.3 * i, i, 0.4]} s={[r, r * 0.8, r * 0.9]} ol={2.4} />)}</group>
      <Vivo d={HEROI} at={() => m} t={c.t} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} ol={0.9} /></>),
    dom: <><Rotulo x={40} y={186} num="1" un="PESSOA" tom="verm" s={0.6} /><Rotulo x={1020} y={1016} num="1" un="MILHÃO" tom="verde" s={0.8} rot={-3} /></> };
};

/** o pote da cantina: vidro com azeitonas e a tampa que ninguém abre. Base em y = 0, 0,34 m de altura */
export const Pote: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#a7cf4b" p={[0, 0.13, 0]} s={[0.25, 0.26, 0.25]} />
  {Array.from({ length: 16 }, (_, i) => { const a = -1.25 + (i % 4) * 0.83 + (i % 8 > 3 ? 0.4 : 0), y = 0.05 + Math.floor(i / 4) * 0.055; return <group key={i} position={[Math.sin(a) * 0.118, y, Math.cos(a) * 0.118]}><TM geo={GEO.sph} c="#5f8f22" s={[0.058, 0.05, 0.03]} ol={0.5} /><TM geo={GEO.sphL} c="#e8402f" p={[Math.sin(a) * 0.012, 0, Math.cos(a) * 0.014]} s={0.018} noOl /></group>; })}
  <TM geo={GEO.cyl} c="#ffd23f" p={[0, 0.295, 0]} s={[0.265, 0.07, 0.265]} />{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI; return <TM key={i} geo={GEO.sphL} c="#e0a21a" p={[Math.sin(a) * 0.132, 0.295, Math.cos(a) * 0.132]} r={[0, a, 0]} s={[0.018, 0.06, 0.012]} noOl />; })}</group>);

// 2 · o pote e a ponte (quadro dividido)
const poteD = (c: Ctx): Saida => {
  const cam: Cam = { p: [0.97, 1.24, 3.05], l: [0.97, 1.3, 0], fov: 34 }, g = { p: P0(F.forcaUm, { m0: [-0.13, -0.42, 0.72], m1: [-0.2, -0.16, 0.72], h0: "punho", h1: "punho", cp: 0.18, sh: 0.8, nr: 0.16, np: 0.05, tu: 1.7, sweat: 1, blush: 1 }), w: { pos: [0, 0, 0] as V3, ry: 0.1, k: 1 } };
  const H = naCabeca(HEROI, solve(HEROI, g.p, g.w), [0.05, 0.56, 0]), R = React.useMemo(() => [{ a: [-1.6, 1.0, 0.1] as V3, m: [-0.9, 1.75, 0] as V3, b: H, w: 0.035 }], []);
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 0.9, 0]} r={2} dir={[-0.4, 0.8, 1]} />, foco: 2.1, faixa: 2, boke: 1, ao: 0.1, sat: 0.2, contraste: 0.1, vin: 0.1,
    nos: (<><mesh position={[0, 1, -1.4]}><planeGeometry args={[9, 6]} /><meshBasicMaterial color="#ff9a3d" toneMapped={false} /></mesh>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI, b = a + Math.PI / 16, r = 5, v = new Float32Array([0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(b) * r, Math.sin(b) * r, 0]); return <mesh key={i} position={[0.1, 1.05, -1.38]}><bufferGeometry><bufferAttribute attach="attributes-position" args={[v, 3]} /></bufferGeometry><meshBasicMaterial color="#ffb35c" toneMapped={false} side={2} /></mesh>; })}
      <Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} ol={0.9} /><Pote p={[-0.02, 0.6, 0.5]} r={[0.1, 0, -0.14]} s={1.15} /><Fitas L={R} cam={cam.p} c={ROSA} op={1} o={11} /></>) };
};
const ponteD = (c: Ctx): Saida => {
  const cam: Cam = { p: [-0.8, 0.95, 4.1], l: [-0.8, 1.7, 0], fov: 34 }, g = { p: P0(F.forca, both([0.42, 0.9, 0.06], "aberta"), { np: -0.12, nr: 0.05, sh: 0.7, f0: [0.35, 0, 0], f1: [0.35, 0, 0], ag: 0.16, sweat: 1 }), w: { pos: [0, 0, 0] as V3, ry: -0.08, k: 1.05 } }, T = naCabeca(HEROI, solve(HEROI, g.p, g.w), [0.03, 0.62, 0.1]);
  const L = React.useMemo(() => leque(1300, [[-15, -1, -20], [15, 7, -9]], add3(T, [0, 0.05, -0.3]), [0.008, 0.03], 0.7, 0.05), []), Y = 1.86;
  return { cam, luz: <><Luz7 hora="madruga" alvo={[0, 1.2, 0]} r={3.5} k={1.75} dir={[-0.25, 0.55, 1]} /><pointLight position={add3(T, [0, 0.1, 0.9])} color="#ffc94a" intensity={3} distance={4.5} /></>, foco: 4, faixa: 5, boke: 1.3, ao: 0.25, sat: 0.12, contraste: 0.12, vin: 0.2, nevoa: ["#1b1a5e", 8, 40],
    nos: (<><mesh position={[0, 6, -34]}><planeGeometry args={[140, 50]} /><meshBasicMaterial color="#1c1a66" fog={false} toneMapped={false} /></mesh>{CIDADE.map(([x, z, n, w, k], i) => <Predio key={i} p={[x, -4, z]} n={n} w={w} d={7} c={k} luz={1} />)}
      <Halo p={[T[0], T[1] + 0.2, -3]} s={9} cam={cam.p} c="#ffb52e" op={0.55} o={2} />
      <group position={[0, 0.0, -0.95]} rotation={[0, 0, -0.035]}><Traco.Provider value={0.02}><Cx s={[14, 0.34, 1.7]} p={[0, Y + 0.17, 0]} c="#8d3f8f" rd={0.03} /><Cx s={[14, 0.12, 1.9]} p={[0, Y + 0.4, 0]} c="#c25fb0" rd={0.03} />{Array.from({ length: 15 }, (_, i) => <React.Fragment key={i}><Seg a={[-7 + i, Y + 0.46, 0.88]} b={[-6.5 + i, Y + 1.3, 0.88]} r={0.045} c="#8d3f8f" /><Seg a={[-6.5 + i, Y + 1.3, 0.88]} b={[-6 + i, Y + 0.46, 0.88]} r={0.045} c="#8d3f8f" /></React.Fragment>)}<Cx s={[14, 0.12, 0.12]} p={[0, Y + 1.32, 0.88]} c="#c25fb0" rd={0.03} />{Array.from({ length: 28 }, (_, i) => <TM key={i} geo={GEO.sphL} c="#ffd9a0" p={[-6.9 + i * 0.5, Y + 0.17, 0.87]} s={0.07} ol={0.5} />)}</Traco.Provider></group>
      <Fitas L={L} cam={cam.p} c={OURO} op={0.55} /><Halo p={T} s={1.3} cam={cam.p} op={0.3} o={12} />
      <Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} cabeca={<Aceso s={1.7} />} /></>) };
};
// 3 · a mochila e o ônibus cheio, com a Lia torcendo no meio (a do episódio com mais gente)
const turmaOnibus = (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.2, 5.5], l: [0, 1.44, 0], fov: 31 };
  const f = { p: P0(F.sagaz, both([0.5, 0.86, 0.02], "aberta"), { cp: -0.1, np: -0.04, ny: -0.12, nr: -0.04, sh: 0.3, gx: -0.5, f0: [0.25, 0, 0], f1: [0.25, 0, 0] }), w: { pos: [1.02, -0.3, 0.45] as V3, ry: -0.12, k: 1.08 } }, T = naCabeca(HEROI, solve(HEROI, f.p, f.w), [0.03, 0.72, 0.05]);
  const m = { p: P0(F.forcaUm, both([0.8, 0.0, 0.6], "aberta"), { fx: 1.42, np: -1.12, ny: 0.16, y: -0.3, tu: 1.7, sweat: 1, blush: 1 }), w: { pos: [-1.42, 0.03, 0.62] as V3, ry: 0.16, k: 0.98 } }, t0 = naCabeca(HEROI, solve(HEROI, m.p, m.w), [0.02, 0.56, 0]);
  const li = { p: P0(F.alegre, both([0.5, 0.9, 0.12], "punho"), { cp: -0.1, np: -0.05, ny: -0.42, nr: -0.08 }), w: { pos: [-0.36, 0.05, 1.05] as V3, ry: -0.42, k: 0.62 } };
  const L = React.useMemo(() => leque(900, [[-16, 0.5, -16], [17, 9, -7]], add3(T, [0, 0.05, -0.3]), [0.01, 0.036], 1.6, 0.04), []), R = React.useMemo(() => [{ a: [-0.42, 0.62, 1.2] as V3, m: [-0.7, 0.98, 1.6] as V3, b: add3(t0, [0.06, 0.02, 0.4]), w: 0.085 }], []);
  const CARA = [F.susto, F.grito, F.alegre, F.espanto, F.panico, F.grito, F.gargalha, F.susto, F.espanto, F.alegre];
  return { cam, luz: <><Luz7 hora="manha" alvo={[0, 1, 0]} r={3.5} k={0.92} dir={[-0.35, 0.8, 1]} /><pointLight position={add3(T, [0, 0.35, 0.7])} color="#ffc94a" intensity={2.4} distance={4} /></>, foco: 4.8, faixa: 6, boke: 1.2, ao: 0.2, sat: 0.2, contraste: 0.12, vin: 0.08, nevoa: ["#3f8ff0", 14, 60],
    nos: (<><mesh position={[0, 6, -34]}><planeGeometry args={[120, 40]} /><meshBasicMaterial color="#0f5fd6" fog={false} toneMapped={false} /></mesh><mesh position={[0, 0.4, -33.5]}><planeGeometry args={[120, 9]} /><meshBasicMaterial color="#2f86ea" fog={false} toneMapped={false} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 70]} /><meshToonMaterial color="#9fb2f2" /></mesh>
      {CIDADE.map(([x, z, n, w], i) => <Predio key={i} p={[x * 1.25, -4.2, z - 6]} n={3 + (i % 2)} w={w} d={7} c={["#e8703f", "#8f63e0", "#e0486a", "#2fae86", "#e8973a"][i]} luz={0} />)}
      <Halo p={[T[0], T[1] + 0.3, -3]} s={8} cam={cam.p} c="#fff08a" op={0.55} o={2} />
      <group position={[0.8, 1.7, -0.45]} rotation={[0.1, -0.2, -0.07]} scale={0.44}><OnibusA p={[0, 0, 0]} olho={1} cor={["#f0483e", "#b92a2c", "#ff7a66"]}><Alunos n={10} tt={c.t} cam={cam.p} q={512} at={(i) => () => ({ p: P0(CARA[i], both(i % 3 ? [0.42, 0.42, 0.62] : [0.5, 0.9, 0.3], "aberta"), { ny: 0.1, tears: 0 }), w: { pos: [JAN(Math.floor(i / 2)) + (i % 2 ? 0.27 : -0.25), 0.74 + 0.03 * (i % 3), 0.5], ry: 0.1, k: 0.56 } })} /></OnibusA></group>
      <Fitas L={L} cam={cam.p} c={OURO} op={0.5} /><Halo p={T} s={1.3} cam={cam.p} op={0.6} o={12} /><Fitas L={R} cam={cam.p} c={ROSA} op={1} o={11} />
      <Vivo d={HEROI} at={() => f} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} cabeca={<Aceso />} />
      <Lia d={{ ...LIA, hair: "nenhum" as any }} at={() => li} t={c.t} cam={cam.p} q={2048} vida={0} alto={0.6} ol={0.8} />
      <group position={[-1.56, 0.66, -0.12]} rotation={[0.1, 0.24, -0.12]} scale={3.05}><Mochila p={[0, 0, 0]} c="#ff5f9e" ry={0} />{([[-0.1, 0.45, 0.02, 0.13], [0.02, 0.46, 0.03, 0.15], [0.12, 0.45, 0.0, 0.12]] as const).map(([x, y, z, r], i) => <TM key={i} geo={GEO.sphM} c={["#c9cbe0", "#b3b6d2", "#dcdcf0"][i]} p={[x, y, z]} r={[0.3 * i, i, 0.4]} s={[r, r * 0.8, r * 0.9]} ol={2.4} />)}</group>
      <Vivo d={HEROI} at={() => m} t={c.t} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} ol={0.9} /></>),
    dom: <><Rotulo x={34} y={176} num="1" un="PESSOA" tom="verm" s={0.6} /><Rotulo x={1080} y={1020} num="1" un="MILHÃO" tom="verde" s={0.76} rot={-3} /></> };
};
const DIV = [860, 700]; // x da linha que divide, em cima e embaixo
const CAPAS = [mochilaOnibus, turmaOnibus];
export const N_CAPAS2 = CAPAS.length + 1;
const Uma: React.FC<{ i: number }> = ({ i }) => { const { width, height } = useVideoConfig(); return <Tela s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp2b${i}`} w={width} h={height} />; };
const Dupla: React.FC = () => { const { width: w, height: h } = useVideoConfig(), k = w / 1920, C = { t: 3, tt: 3, d: 6, f: 75 }, pol = (p: number[][]) => `polygon(${p.map(([x, y]) => `${x * k}px ${y * k}px`).join()})`;
  return (<AbsoluteFill><AbsoluteFill style={{ clipPath: pol([[0, 0], [DIV[0], 0], [DIV[1], 1080], [0, 1080]]) }}><Tela s={poteD(C)} chave="pote" w={w} h={h} /></AbsoluteFill><AbsoluteFill style={{ clipPath: pol([[DIV[0], 0], [1920, 0], [1920, 1080], [DIV[1], 1080]]) }}><Tela s={ponteD(C)} chave="ponte" w={w} h={h} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" }}><svg width={1920} height={1080} style={{ position: "absolute" }}><path d={`M${DIV[0]} -10 L${DIV[1]} 1090`} stroke="#fff" strokeWidth={18} /></svg><Rotulo x={30} y={1050} num="1" un="PESSOA" tom="verm" s={0.54} /><Rotulo x={1080} y={1016} num="1" un="MILHÃO" tom="verde" s={0.76} rot={-3} /></div></AbsoluteFill>); };
export const Capas2: React.FC = () => {
  const fr = useCurrentFrame(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? (fr >= CAPAS.length ? <Dupla /> : <Uma key={i} i={i} />) : <AbsoluteFill />;
};
void LIA;
