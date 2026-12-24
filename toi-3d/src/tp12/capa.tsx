// Capas do TP12 «E se o seu CACHORRO dorme o dia todo… porque salva o MUNDO toda noite?»: ele dorme na caminha, com a guia presa na pata; na outra ponta, um gigante em branco.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { PI, V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { GEO, TM, Tubo, desenho, toonM } from "../v4/malha";
import { Casa, Ceu } from "../v4/mundo";
import { Luz7, Predio } from "../v4/lugar-rua";
import { HEROI } from "../elenco/gente";
import { COLEIRA, Quase } from "../tp4/quase";
import { ARGOLA, Nada } from "./nada";

const grama = () => desenho("grama-tp12", 4, 4, 160, (g) => { g.fillStyle = "#4b9a5e"; g.fillRect(-2, -2, 4, 4); let s = 5; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; g.lineCap = "round"; for (let i = 0; i < 1500; i++) { const x = r() * 4 - 2, y = r() * 4 - 2; g.strokeStyle = r() > 0.5 ? "rgba(150,230,140,0.5)" : "rgba(20,70,60,0.45)"; g.lineWidth = 0.016; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.05 * (r() - 0.5), y + 0.1); g.stroke(); } });
const tapT = () => desenho("tapete-tp12", 2, 2, 256, (g) => { const c = ["#ff8a3d", "#ffd23f", "#ff5f7f", "#fff2d8", "#38c0a8"]; for (let i = 0; i < 5; i++) { g.fillStyle = c[i]; g.beginPath(); g.arc(0, 0, 1 - i * 0.19, 0, PI * 2); g.fill(); } });
/** a guia: do pulso dele até a argola da coleira do gigante, com barriga */
const Guia: React.FC<{ a: V3; b: V3; folga?: number; r?: number }> = ({ a, b, folga = 0.5, r = 0.05 }) => { const g = React.useMemo(() => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b), m = A.clone().lerp(D, 0.45); m.y -= folga; return new Tubo(60, 14).set(new THREE.CatmullRomCurve3([A, m, D]).getPoints(59), () => [r, r], new THREE.Vector3(0, 0, 1)); }, [a, b, folga, r]); return <TM geo={g} c={COLEIRA} />; };
const Estrelas: React.FC<{ n?: number }> = ({ n = 26 }) => <>{Array.from({ length: n }, (_, i) => { const a = Math.sin(i * 12.9) * 43758.5, b = Math.sin(i * 78.2) * 12543.1, x = (a - Math.floor(a) - 0.5) * 60, y = 6 + (b - Math.floor(b)) * 18; return <TM key={i} geo={GEO.sphL} c="#fff6c8" noOl p={[x, y, -34]} s={0.12 + 0.1 * (i % 3)} mat={toonM("#fff6c8", "skin", undefined, { em: "#fff6c8", ei: 1 })} />; })}</>;
/** a caminha dele: almofada redonda de beirada gorda */
const Caminha: React.FC<{ p: V3; s: number }> = ({ p, s }) => <group position={p} scale={s}><TM geo={GEO.cyl} c="#ffffff" map={tapT()} p={[0, 0.1, 0]} s={[2.5, 0.2, 2.3]} rs /><group position={[0, 0.17, 0]} rotation={[PI / 2, 0, 0]}><TM geo={GEO.tor} c="#38c0a8" s={[2.5, 2.3, 1.5]} /></group></group>;
/** a bolha de sono, presa no nariz */
const Bolha: React.FC<{ p: V3; r: number }> = ({ p, r }) => <group position={p}><mesh geometry={GEO.sphM} scale={r * 2.09}><meshBasicMaterial color="#1c1440" side={THREE.BackSide} toneMapped={false} /></mesh><mesh geometry={GEO.sphM} scale={r * 2}><meshBasicMaterial color="#a9ecff" transparent opacity={0.92} toneMapped={false} /></mesh><mesh geometry={GEO.sphM} position={[-r * 0.38, r * 0.42, r * 0.8]} rotation={[0, 0, 0.6]} scale={[r * 0.62, r * 0.36, 0.02]}><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh><mesh geometry={GEO.sphM} position={[r * 0.45, -r * 0.4, r * 0.78]} scale={[r * 0.22, r * 0.22, 0.02]}><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh></group>;
const lugarDe = (v: V3, p: V3, s: number, ry: number): V3 => { const w = new THREE.Vector3(...v).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); return [w.x + p[0], w.y + p[1], w.z + p[2]]; };
type Op = { alto?: string; baixo?: string; nx?: number; q?: V3; qs?: number; qr?: number; hx?: number; hk?: number };
const cena = ({ alto = "#161a86", baixo = "#8a55ff", nx = 0.25, q: Q = [-1.75, 0.3, 2.3], qs: QS = 1.5, qr = 0.5, hx = 2.3, hk = 1.08 }: Op) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.5, 7.6], l: [0, 2.05, 0], fov: 37 };
  const NP: V3 = [nx, -0.9, -6.4], NS = 1.4, NR = -0.06, arg: V3 = [NP[0] + 0.05, NP[1] + ARGOLA[1] * NS, NP[2] + ARGOLA[2] * NS];
  const maos: [V3, V3] = [[-0.34, 0.1, 1.12], [0.52, 0.14, 1.02]], pata = lugarDe([0.52, 0.2, 1.02], Q, QS, qr), nariz = lugarDe([0.2, 0.32, 1.42], Q, QS, qr);
  const h = { p: P0(F.espanto, { sweat: 1, m0: [0.42, 0.62, 0.35], m1: [0.5, 0.7, 0.3], h0: "aberta", h1: "aberta", ny: -0.3, np: -0.15, gx: -0.7, gy: 0.6, tu: 0.1 }), w: { pos: [hx, 0, 2.0] as V3, ry: -0.35, k: hk } };
  return { cam, luz: <><Luz7 hora="nasce" alvo={[0, 1.2, 1.0]} r={6} far={60} k={0.92} dir={[-0.35, 0.8, 1]} /></>, foco: 5.6, faixa: 14, boke: 0.4, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.1, nevoa: [baixo, 30, 120],
    nos: (<><Ceu alto={alto} baixo={baixo} nuvens={false} t={2} /><Estrelas />
      <mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 40]} /><meshToonMaterial color="#8fd38a" map={(() => { const t = grama(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(15, 10); return t; })()} /></mesh>
      <><Predio p={[-9.6, -1.5, -10]} n={3} w={6} d={5} c="#ff9fc0" luz={1} /><Predio p={[10.4, -1.5, -10]} n={3} w={6} d={5} c="#8fd3ff" luz={1} /><Casa p={[-5.1, 0, -4.6]} s={0.92} c="#ffe2ad" ry={0.14} /><Casa p={[5.6, 0, -4.6]} s={0.92} c="#c9e4ff" tel="#4f7df0" ry={-0.14} /><Nada p={NP} s={NS} ry={NR} ceu={alto} /></>
      <Caminha p={[Q[0] + 0.05, 0, Q[2] + 0.1]} s={QS * 0.82} />
      <Quase p={Q} s={QS} ry={qr} t={c.t} pose="deita" cab={[0.02, -qr * 0.75, 0.16]} cabP={[0, -0.02, 0.1]} f={{ palp: 1, sorri: 0.9, sb: 0.2, si: -0.35 }} maos={maos} ore={[0.15, 0.3]} rabo={0} topete={0.5} />
      <Bolha p={nariz} r={0.3} />
      <Guia a={pata} b={arg} folga={0.25} r={0.055} />
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} /></>) };
};
const CAPAS = [cena({}), cena({ q: [-0.75, 0.3, 2.6], qs: 1.55, qr: 0.3, nx: -0.5, hx: 2.35 })];
export const N_CAPAS12 = CAPAS.length;
export const Capas12: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp12${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
