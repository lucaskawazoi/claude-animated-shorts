// Capas do TP6 «E se o MONSTRO debaixo da sua cama voltasse toda noite 1 CENTÍMETRO maior?»: o monstro enorme por cima da parede do quarto,
// ele de chinelo na mão pedindo silêncio, e a Lia dormindo.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, PoseP, naCabeca, solve } from "../v4/cena-util";
import { V3 } from "../v4/num";
import { P0, mundo } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import { Sol } from "../v4/luz";
import { GEO, TM, toonM } from "../v4/malha";
import { Ceu } from "../v4/mundo";
import { HEROI } from "../elenco/gente";
import { POSES } from "../elenco/rosto/caretas";
import { CARETAS } from "../v4/careta";
import { CLI, LiaCama, Quarto6 } from "./quarto6";
import { Noitinha } from "./coisas6";
import { Bicho, CARA, MaoBicho } from "./bicho";
import { Chinelo } from "./coisas";

const Lua: React.FC<{ p: V3; s: number }> = ({ p, s }) => <group position={p}><mesh geometry={GEO.sphL} scale={[s, s, 0.1]} material={new THREE.MeshBasicMaterial({ color: "#fff6c8", toneMapped: false })} /></group>;
/** a cama nova da Lia trazida para perto e girada, para a cabeça ficar à esquerda e o rosto virado para nós */
const CamaPerto: React.FC<{ p: V3; ry: number; cam: V3; t: number }> = ({ p, ry, cam, t }) => { const c = Math.cos(-ry), s = Math.sin(-ry), dx = cam[0] - p[0], dz = cam[2] - p[2], L: V3 = [dx * c + dz * s + CLI.p[0], cam[1] - p[1], -dx * s + dz * c + CLI.p[2]]; return <group position={p} rotation={[0, ry, 0]}><group position={[-CLI.p[0], 0, -CLI.p[2]]}><LiaCama t={t} cam={L} vira={0.62} q={1536} /></group></group>; };
type Op = { rot: React.ReactNode; k?: number; bx?: number; by?: number; bz?: number; pose: PoseP };
const quarto = ({ rot, k = 7.6, bx = 0.22, by = -1.42, bz = -5.45, pose }: Op) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0.12, 1.02, 3.6], l: [0.12, 1.86, -1.0], fov: 43 }, H: V3 = [-0.72, -0.02, 0.95];
  const h = { p: P0(F.neutro, pose), w: { pos: H, ry: 0.12, k: 0.78 } }, j = solve(HEROI, h.p, h.w), mao = mundo(j, 0, 0.02), TOP = naCabeca(HEROI, j, [0.02, 0.62, 0]);
  return { cam, arte: 2, luz: <Sol alvo={[0, 1, 0]} r={4.5} far={40} dir={[-0.45, 0.85, 0.9]} i={2.0} amb={1.35} cor="#fff0d2" ceu="#e2dcff" chao="#c79ad0" />, foco: 3.4, faixa: 14, boke: 0.4, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.12,
    nos: (<><Ceu alto="#2a2f9e" baixo="#8f7bff" nuvens={false} t={2} /><Lua p={[cam.p[0] + (TOP[0] - cam.p[0]) * 9, cam.p[1] + (TOP[1] - cam.p[1]) * 9, cam.p[2] + (TOP[2] - cam.p[2]) * 9]} s={5.6} />{[[-6, 12.5], [-3.5, 9.6], [9.5, 12], [12, 8.5], [6.8, 13.5], [-12.5, 6.5]].map(([x, y], i) => <TM key={i} geo={GEO.sphL} c="#fff6c8" noOl p={[x, y, -25]} s={0.16 + 0.07 * (i % 3)} mat={toonM("#fff6c8", "skin", undefined, { em: "#fff6c8", ei: 1 })} />)}
      <Quarto6 t={c.t} hora="manha" sem={["teto"]} fora={<Noitinha />} luar={0} ciscos={0} camaLia={<></>} vaso={null} lustre={null} />
      <Bicho k={k} p={[bx, by, bz]} t={0} cara={{ ...CARA.espia, o0: 0.98, o1: 0.98, gx: 0.3, gy: -0.75, a: -0.6, b: 0.0, mo: 0.5, mw: 0.95, mc: 0.75, te: 1, lingua: 0 }} orelha={[0.95, 0.55]} m0={[-0.4, 0.1, 0.1]} m1={[0.4, 0.1, 0.1]} h0="gancho" h1="gancho" meia={0.13} rm={0.1} ol={0.8} />
      <group position={[1.62, 2.86, -1.98]} rotation={[2.5, 0, 0.06]}><MaoBicho h="gancho" lado={1} s={0.72} /></group><CamaPerto p={[1.12, -0.06, 0.42]} ry={Math.PI + 0.16} cam={cam.p} t={c.t} />
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} /><Chinelo p={[mao[0] + 0.02, mao[1] + 0.18, mao[2] + 0.05]} r={[0.05, 0.3, 0.16]} s={0.54} /></>), dom: rot };
};
const BRACO: PoseP = { m0: [0.6, 0.72, 0.3], h0: "punho", m1: [0.36, 0.06, 0.8], h1: "aberta", ny: 0.12, nr: -0.08, np: -0.02, sh: 0.5 }, UM = <Rotulo x={1300} y={262} num="+1" un="cm" tom="verm" s={0.93} rot={-4} />;
/** o susto sem os tracinhos de impacto, que na capa caem em cima do chinelo e da boca do monstro */
CARETAS.sustoCapa = { ...CARETAS.choque, casca: (g, ...r) => { g.save(); g.beginPath(); g.rect(-0.57, -2, 1.14, 4); g.clip(); CARETAS.choque.casca!(g, ...r); g.restore(); } };
/** A: o silêncio nervoso (a aprovada) · B: olhos esbugalhados, boca em O · C: esperto, de quem já fez isso três mil vezes */
export const CAPAS = [quarto({ rot: UM, pose: { ...F.nervoso, gx: 0.75, gy: 0.35, sweat: 1, tu: 0.1, ...BRACO } }), quarto({ rot: UM, pose: { ...POSES.choque, ct: "sustoCapa", ...BRACO } }), quarto({ rot: UM, pose: { ...F.sagaz, gx: 0.5, gy: 0.3, ...BRACO } })];
export const N_CAPAS6 = CAPAS.length;
/** as capas como planos, para a prévia sem luz (`MOD=capa`) */
export const PLANOS_CAPA = CAPAS.map((f, i) => ({ id: `capa${i}`, t0: i * 6, f }));
export const Capas6: React.FC<{ lista?: number[] }> = ({ lista }) => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(lista ? lista[Math.min(fr, lista.length - 1)] : fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp6${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
