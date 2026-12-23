// Capas do TP6 «E se o MONSTRO debaixo da sua cama voltasse toda noite 1 CENTÍMETRO maior?»: o monstro enorme por cima da parede do quarto,
// ele de chinelo na mão pedindo silêncio, e a Lia dormindo.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, naCabeca, solve } from "../v4/cena-util";
import { V3 } from "../v4/num";
import { P0, mundo } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import { Sol } from "../v4/luz";
import { GEO, TM, Traco, Tubo, toonM } from "../v4/malha";
import { Ceu, Cx } from "../v4/mundo";
import { Brinquedos, Janela, Parede, ParedeVao, Poster, Prateleira, QD, QH, QW, Tapete, edreT } from "../v4/quarto";
import { Cobertor } from "../v4/cobertor";
import { HEROI, LIA } from "../tp2b/gente";
import { Bicho, CARA, COR } from "./bicho";
import { Chinelo } from "./coisas";

const Lua: React.FC<{ p: V3; s: number }> = ({ p, s }) => <group position={p}><mesh geometry={GEO.sphL} scale={[s, s, 0.1]} material={new THREE.MeshBasicMaterial({ color: "#fff6c8", toneMapped: false })} /></group>;
/** a cama da Lia, de lado para a câmera, com ela dormindo: `p` = chão no centro da cama */
const CamaDela: React.FC<{ p: V3; ry?: number; cam: V3; t: number }> = ({ p, ry = 0, cam, t }) => {
  const Y = 0.52, li = { p: P0(F.dormindo, { fx: -Math.PI / 2, np: 0.18, ny: -1.0, nr: 0.08, mo: 0, mc: 0.75, mw: 0.42, fe: 1, m0: [0.35, -0.55, 0.3], m1: [0.35, -0.55, 0.3], h0: "solta", h1: "solta" }), w: { pos: [-0.34, Y - 0.02, 0] as V3, ry: Math.PI / 2, k: LIA.k } };
  return (<group position={p} rotation={[0, ry, 0]}><Traco.Provider value={0.012}><Cx s={[2.0, 0.2, 0.96]} p={[0, 0.25, 0]} c="#ff9fc0" rd={0.04} mk="body" /><Cx s={[1.92, 0.24, 0.9]} p={[0, 0.4, 0]} c="#fff6ea" rd={0.09} mk="body" /><Cx s={[0.09, 1.02, 1.0]} p={[-1.03, 0.51, 0]} c="#ff7fae" rd={0.05} mk="body" /><Cx s={[0.09, 0.6, 1.0]} p={[1.03, 0.3, 0]} c="#ff7fae" rd={0.05} mk="body" />
    <TM geo={GEO.sph} c="#ffffff" mk="skin" p={[-0.7, 0.58, 0]} s={[0.5, 0.2, 0.76]} /></Traco.Provider>
    <Vivo d={LIA} at={() => li} t={t} t0={0} cam={cam} q={1536} seed={2} semMola vida={0} bolha={0.42} />
    <group rotation={[0, Math.PI / 2, 0]}><Cobertor p={[0, Y, 0]} cs={[[0, -0.3, 0, 0.0, 0.2, 0.26], [-0.08, 0.02, -0.08, 0.3, 0.12, 0.2], [0.08, 0.02, 0.08, 0.3, 0.12, 0.2]]} z0={-0.32} z1={0.98} mapa={edreT()} /></group></group>);
};
/** o quarto da capa: papel amarelo de abajur aceso contra a noite lá fora (amarelo × roxo lê de longe) */
const QuartoCapa: React.FC<{ t: number }> = ({ t }) => (<Traco.Provider value={0.012}><Parede w={QW + 3} h={QD + 3} p={[0, 0, 0.6]} rx={-Math.PI / 2} tipo="madeira" /><ParedeVao x0={-QW / 2} x1={QW / 2} h={QH} z={-QD / 2} vao={[1.15, 1.42, 1.1, 1.2]} /><Parede w={QD + 3} h={QH} p={[-QW / 2, QH / 2, 0.6]} ry={Math.PI / 2} /><Parede w={QD + 3} h={QH} p={[QW / 2, QH / 2, 0.6]} ry={-Math.PI / 2} />
  <Cx s={[QW, 0.12, 0.05]} p={[0, 0.06, -QD / 2 + 0.03]} c="#ffffff" rd={0.01} /><Cx s={[QW + 0.1, 0.12, 0.16]} p={[0, QH + 0.02, -QD / 2]} c="#fff6ea" rd={0.03} mk="body" />{[-1, 1].map((k) => <Cx key={k} s={[0.16, 0.12, QD + 3]} p={[k * QW / 2, QH + 0.02, 0.6]} c="#fff6ea" rd={0.03} mk="body" />)}
  <Janela p={[1.15, 1.42, -QD / 2]} hora="noite" t={t} /><Prateleira p={[-0.62, 1.72, -QD / 2 + 0.14]} /><Poster p={[0.18, 1.5, -QD / 2 + 0.02]} k={0} s={0.5} rz={0.03} /><Tapete p={[0.3, 0.004, 0.6]} s={1.2} /><Brinquedos /></Traco.Provider>);
type Op = { rot: React.ReactNode; k?: number; bx?: number; by?: number; bz?: number; mini?: boolean };
const quarto = ({ rot, k = 7.6, bx = 0.22, by = -1.5, bz = -5.45 }: Op) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0.15, 1.0, 3.7], l: [0.15, 1.78, -1.0], fov: 47 }, H: V3 = [-0.92, -0.02, 0.75];
  const h = { p: P0(F.nervoso, { m0: [0.6, 0.72, 0.3], h0: "punho", m1: [0.36, 0.06, 0.8], h1: "aberta", ny: 0.12, nr: -0.08, np: -0.02, gx: 0.75, gy: 0.35, sh: 0.6, sweat: 1, tu: 0.1 }), w: { pos: H, ry: 0.12, k: 0.78 } }, j = solve(HEROI, h.p, h.w), mao = mundo(j, 0, 0.02), TOP = naCabeca(HEROI, j, [0.02, 0.62, 0]);
  return { cam, luz: <><Sol alvo={[0, 1, 0]} r={4.5} far={40} dir={[-0.45, 0.85, 0.9]} i={2.1} amb={1.55} cor="#fff0d2" ceu="#e2dcff" chao="#c79ad0" /></>, foco: 3.4, faixa: 14, boke: 0.5, ao: 0.16, sat: 0.22, contraste: 0.1, vin: 0.12,
    nos: (<><Ceu alto="#2a2f9e" baixo="#8f7bff" nuvens={false} t={2} /><Lua p={[cam.p[0] + (TOP[0] - cam.p[0]) * 9, cam.p[1] + (TOP[1] - cam.p[1]) * 9, cam.p[2] + (TOP[2] - cam.p[2]) * 9]} s={5.6} />{[[-6, 12.5], [-3.5, 9.6], [9.5, 12], [12, 8.5], [6.8, 13.5], [-12.5, 6.5]].map(([x, y], i) => <TM key={i} geo={GEO.sphL} c="#fff6c8" noOl p={[x, y, -25]} s={0.16 + 0.07 * (i % 3)} mat={toonM("#fff6c8", "skin", undefined, { em: "#fff6c8", ei: 1 })} />)}
      <QuartoCapa t={c.t} />
      <Bicho k={k} p={[bx, by, bz]} t={0} cara={{ ...CARA.espia, o0: 0.98, o1: 0.98, gx: 0.3, gy: -0.75, a: -0.6, b: 0.0, mo: 0.5, mw: 0.95, mc: 0.75, te: 1, lingua: 0 }} orelha={[0.95, 0.55]} m0={[-0.4, 0.1, 0.1]} m1={[0.4, 0.1, 0.1]} h0="gancho" h1="gancho" meia={0.13} rm={0.1} ol={0.8} />
      <Dedos x={1.62} topo={2.58} z={-1.62} s={0.92} /><CamaDela p={[1.25, -0.12, 0.35]} ry={0.18} cam={cam.p} t={c.t} />
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} /><Chinelo p={[mao[0] + 0.02, mao[1] + 0.18, mao[2] + 0.05]} r={[0.05, 0.3, 0.16]} s={0.54} /></>), dom: rot };
};
/** os dedos dele agarrando a beira da parede: `x` = centro, `topo` = altura da parede, `z` = face de dentro */
const Dedos: React.FC<{ x: number; topo: number; z: number; s?: number; lado?: -1 | 1 }> = ({ x, topo, z, s = 1, lado = 1 }) => { const ts = React.useMemo(() => [0, 1, 2].map(() => new Tubo(12, 16)), []); return (<Traco.Provider value={0.016}>{ts.map((t, i) => { const X = x + (i - 1) * 0.27 * s, L = [0.3, 0.38, 0.31][i] * s, v = (y: number, dz: number, dx = 0) => new THREE.Vector3(X + dx * lado, y, z + dz), P = new THREE.CatmullRomCurve3([v(topo + 0.02, -0.7), v(topo + 0.15 * s, -0.32), v(topo + 0.17 * s, 0.02), v(topo - 0.02, 0.2), v(topo - L, 0.17, 0.02)]).getPoints(11), g = t.set(P, () => [0.125 * s, 0.115 * s], new THREE.Vector3(1, 0, 0)), e = P[11];
  return <React.Fragment key={i}><TM geo={g} c={COR.pelo} /><TM geo={GEO.mecha} c={COR.unha} p={[e.x, e.y - 0.06 * s, e.z + 0.075 * s]} r={[Math.PI - 0.12, 0, 0]} s={[0.12 * s, 0.24 * s, 0.09 * s]} ol={0.8} /></React.Fragment>; })}</Traco.Provider>); };
const CAPAS = [
  quarto({ rot: <Rotulo x={1300} y={262} num="+1" un="cm" tom="verm" s={0.93} rot={-4} /> }),
  quarto({ rot: null }),
];
export const N_CAPAS6 = CAPAS.length;
export const Capas6: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp6${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
