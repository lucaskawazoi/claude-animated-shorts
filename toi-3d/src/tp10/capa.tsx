// Capas do TP10 «Nesta cidade, é PROIBIDO DORMIR… e só você tem SONO»: ele dorme em pé, em paz, e a cidade inteira grita na cara dele. O filme abre neste quadro.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { Cano, P, Torno, geo } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, solve } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import type { V3 } from "../v4/num";
import { P0, both, mundo } from "../v4/util-l2";
import { NuvemFofa } from "../v4/mundo";
import { GEO, Seg, TM, Traco, toonM } from "../v4/malha";
import { Ceu7, Hora7, Luz7, Predio } from "../v4/lugar-rua";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import { VELHO } from "../tp7/velho-corpo";

type Quem = [React.FC<any> | Def, V3, number, PoseP, any?];
const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, w], i) => { const q = { p: P0(ex), w: { pos: p, ry, ...w } }, C = typeof d === "function" ? d : null; return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1600} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1600} seed={i} semMola vida={0} />; })}</>;
const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
const berra = (gx: number, o: PoseP = {}): PoseP => ({ ...F.grito, ...seco, gx, gy: 0, sh: 0.45, cp: 0.16, ...both([0.34, 0.34, 0.5], "aberta"), ...o });

/** sino de mão: zero no cabo, boca para baixo */
export const SinoMao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => (<group position={p} rotation={r} scale={s}>
  <Torno pts={[[0, -0.17], [0.05, -0.17], [0.056, -0.13], [0.036, -0.09], [0.044, -0.02], [0.046, 0.04], [0.034, 0.1], [0.05, 0.13], [0.042, 0.17], [0, 0.182]]} rd={0.006} m="madeira" c="#a8602f" o={{ gasto: 1 }} /><Torno pts={[[0, -0.2], [0.075, -0.2], [0.07, -0.165], [0.05, -0.15], [0, -0.15]]} rd={0.006} m="latao" c="#e2ad42" />
  <P geo={sinoMaoG()} m={mat("cobre", "#ffbe52", { lado: THREE.DoubleSide, gasto: 0.8, mancha: 1, sob: "#ffe7a2", m: 0.3, varia: 0.2 })} />{[[-0.6, 0.262, 0.009], [-0.57, 0.244, 0.006], [-0.32, 0.158, 0.006]].map(([y, q, e]) => <P key={y} geo={geo(`sm-friso${y}`, () => new THREE.TorusGeometry(q, e, 10, 72).rotateX(Math.PI / 2))} p={[0, y, 0]} m="cobre" c="#ffd67a" />)}
  <Cano pts={[[0, -0.2, 0], [0.01, -0.45, 0], [0.035, -0.64, 0]]} d={0.02} m="ferro" c="#6a6272" /><P geo={GEO.sph} p={[0.04, -0.68, 0]} s={0.095} m="ferro" c="#6a6272" /></group>);
const sinoMaoG = () => geo("p10-sinomao", () => new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0.001, -0.18], [0.07, -0.185], [0.115, -0.22], [0.146, -0.29], [0.166, -0.38], [0.19, -0.47], [0.222, -0.55], [0.27, -0.625], [0.284, -0.65], [0.272, -0.655], [0.24, -0.6]].map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(80).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y)), 72));
/** bolha de sono que sai do nariz */
export const Bolha: React.FC<{ p: V3; s: number }> = ({ p, s }) => (<group position={p}><mesh geometry={GEO.esf} material={toonM("#a9e4ff", "skin", undefined, { op: 0.62 })} scale={s} renderOrder={6} /><mesh geometry={GEO.torF} material={toonM("#1a1530")} scale={[s * 1.0, s * 1.0, s * 0.3]} renderOrder={7} /><TM geo={GEO.sph} c="#ffffff" noOl p={[-s * 0.2, s * 0.24, s * 0.4]} s={[s * 0.2, s * 0.13, s * 0.06]} /></group>);

const LUA = new THREE.MeshBasicMaterial({ color: "#ffe98a", fog: false }), CRATERA = new THREE.MeshBasicMaterial({ color: "#f7d35e", fog: false });
/** a avenida da capa; `apagada` = a mesma, na última imagem do filme */
export const Rua: React.FC<{ hora: Hora7; apagada?: boolean }> = ({ hora, apagada }) => { const n = hora === "madruga", L = n && !apagada ? 1 : 0; return (<><Ceu7 hora={hora} t={2} nuvens={false} />{n ? <><mesh geometry={GEO.esf} material={LUA} position={[0.95, 7.4, -30]} scale={14.5} />{[[-3.4, 9.4, 1.5], [4.2, 5.4, 2.2], [0.2, 11.6, 1.1]].map(([x, y, q], i) => <mesh key={i} geometry={GEO.esf} material={CRATERA} position={[x, y, -22.5]} scale={[q, q, 0.1]} />)}</> : <><NuvemFofa p={[-3, 9, -26]} s={2.4} n={2} /><NuvemFofa p={[5, 10, -30]} s={2.6} n={4} /></>}
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color={n ? "#8c8ad2" : "#8fb4f2"} /></mesh>
  <Predio p={[-8.6, -1, -10]} n={4} w={7} d={6} c="#ff9f7a" luz={L} /><Predio p={[9.0, -1, -10]} n={4} w={7} d={6} c="#ffd27a" luz={L} /><Predio p={[-4.4, -5.4, -19]} n={3} w={7} d={6} c="#c9a6ff" luz={L} /><Predio p={[3.0, -6.6, -20]} n={3} w={7} d={6} c="#ff9fc0" luz={L} />
  {n && !apagada ? <><pointLight position={[-6.5, 4.5, -4.5]} color="#ffcf7d" intensity={26} distance={12} /><pointLight position={[7, 4.5, -4.5]} color="#ffcf7d" intensity={26} distance={12} /><pointLight position={[-0.5, 3.5, -13]} color="#ffcf7d" intensity={30} distance={14} /></> : null}</>); };
/** a gente da capa, sem o lugar: os sete gritando, o avô com o sino em cima e ele dormindo no meio */
export const GenteCapa: React.FC<{ c: Ctx; cam: Cam }> = ({ c, cam }) => {
  const h = { p: P0({ ...F.dormindo, ...seco, nr: 0.2, np: 0.1, ny: 0.05, mo: 0.24, mc: 0.35, m0: [0.12, -0.96, 0.12], m1: [0.12, -0.96, 0.12], h0: "solta", h1: "solta", cr: 0.05, sh: -0.2, tu: 0.62, blush: 0.35 }), w: { pos: [0, 0, 0.75] as V3, ry: 0.06, k: 1.0 } };
  const MAO: V3 = [-0.78, 2.26, 0.8];
  const v = { p: P0(berra(0.6, { m1: [0.42, 0.98, 0.35], h1: "punho", m0: [0.2, -0.8, 0.1], h0: "aberta", nr: -0.12, ny: 0.05 })), w: { pos: [-1.3, -0.04, 0.35] as V3, ry: 0.55, k: 0.88, w1: [MAO, 1] as [V3, number] } }, sv = mundo(solve(VELHO, v.p, v.w), 1, 0.02);
  const G: Quem[] = [
    [TEO, [1.2, 0, 0.2], -0.5, berra(-0.6, { nr: 0.12, np: 0.05, m1: [0.2, -0.7, 0.2] }), { k: 0.76 }],
    [LIA, [-0.72, 0, 1.45], 0.55, berra(0.5, { np: -0.22, gy: 0.35 }), {}],
    [NoraE, [0.98, 0.0, 1.4], -0.6, berra(-0.5, { np: -0.12, gy: 0.3 }), { k: 0.5 }],
    [DUDA, [1.86, 0, 0.55], -0.65, berra(-0.6, both([0.42, 0.02, 0.55], "aberta")), { k: 0.8 }],
    [GilE, [0.52, 0.42, -0.9], -0.25, berra(-0.3, { np: 0.1, gy: -0.2 }), {}],
    [AvoE, [-1.72, 0.05, 1.0], 0.6, berra(0.6, { gy: 0.2 }), { k: 0.58 }]];
  return <><Povo G={G} cam={cam.p} t={c.t} /><Vivo d={VELHO} at={() => v} t={c.t} t0={0} cam={cam.p} q={1800} seed={3} semMola vida={0} /><Traco.Provider value={0.012}><SinoMao p={sv} r={[0.35, 0, 0.75]} s={0.86} /></Traco.Provider>
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.95} /><Bolha p={[0.2, 1.42, 1.5]} s={0.34} /></>; };
const emPe = (hora: Hora7) => (c: Ctx): Saida => { const n = hora === "madruga", cam: Cam = { p: [0, 1.34, 4.5], l: [0, 1.42, 0], fov: 36 };
  return { cam, luz: <><Luz7 hora={hora} alvo={[0, 1.4, 0.4]} r={4} k={n ? 1.9 : 1} dir={[-0.4, 0.8, 1]} />{n ? <pointLight position={[0.2, 1.9, 3.6]} color="#ffe3d0" intensity={6} distance={6} /> : null}</>, foco: 3.8, faixa: 6, boke: 0.8, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.06, nevoa: n ? ["#3b3fb0", 12, 60] : ["#bfe6ff", 14, 60], nos: <><Rua hora={hora} /><GenteCapa c={c} cam={cam} /></>, dom: null }; };
const CAPAS = [emPe("madruga"), emPe("manha")];
export const N_CAPAS10 = CAPAS.length;
export const Capas10: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }); f.load().then((x) => { document.fonts.add(x); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp10${i}`} w={width} h={height} /> : <AbsoluteFill />; };
