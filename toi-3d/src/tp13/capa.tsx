// Capas do TP13 «E se você carregasse o seu CACHORRO no colo todo dia… e ele nunca parasse de CRESCER?»: você, no meio da rua, com o Quase do tamanho de um prédio no colo.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { V3, rnd } from "../v4/num";
import { ell } from "../paint";
import { P0, both } from "../v4/util-l2";
import { NuvemFofa } from "../v4/mundo";
import { GEO, TM, Traco, desenho } from "../v4/malha";
import { Ceu7, Luz7, Predio } from "../v4/lugar-rua";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { GilE } from "../elenco/objetos-adultos";
import { MEL, NEVE, Quase as Velho, QuaseP } from "../tp4/quase";
import { Membro, Pata } from "../tp4/bichos";
import { arte2 } from "../pecas/arte";
import { Membro as MembroN, PataQ, QUASE, Quase as Novo, pernaT } from "../pecas/cachorro/quase";
import { Escala } from "../pecas/cachorro/pelo";
import { Rotulo } from "../v4/capa";

/** o Quase da arte nova, com a cara e as poses do de sempre */
export const Quase: React.FC<QuaseP> = (p) => (arte2() ? <Novo {...p} /> : <Velho {...p} />);
export type Quem = [React.FC<any> | Def, V3, number, PoseP, any?];
export const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, w], i) => { const q = { p: P0(ex), w: { pos: p, ry, ...w } }, C = typeof d === "function" ? d : null; return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1800} seed={i} semMola vida={0} />; })}</>;
export const Rua: React.FC = () => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-14, 13, -40]} s={3.4} n={2} /><NuvemFofa p={[15, 12, -44]} s={3.6} n={4} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[120, 90, 16, 12]} /><meshToonMaterial color="#8fb4f2" /></mesh>
  <Predio p={[-13, -3, -16]} n={3} w={7} d={6} c="#8fd3ff" /><Predio p={[-5, -4.5, -20]} n={3} w={7} d={6} c="#c9a6ff" /><Predio p={[4, -5, -20]} n={3} w={7} d={6} c="#8be0b4" /><Predio p={[13, -3, -16]} n={3} w={7} d={6} c="#ff9fc0" /></>);
export const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** base de um boneco com a frente (+z dele) apontando para `f` e o alto (+y dele) o mais perto possível de `u` */
export const base = (f: V3, u: V3) => { const z = new THREE.Vector3(...f).normalize(), x = new THREE.Vector3(...u).cross(z).normalize(), y = z.clone().cross(x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
export const eul = (q: THREE.Quaternion): V3 => { const e = new THREE.Euler().setFromQuaternion(q); return [e.x, e.y, e.z]; };
/** o Quase com o corpo deitado para qualquer lado e a cara virada para onde se quer (mundo), com a língua de fora */
export const Gigante: React.FC<{ corpo: THREE.Quaternion; cara: THREE.Quaternion; lingua?: number; q: Omit<QuaseP, "r" | "cab">; p: V3; s: number }> = ({ corpo, cara, lingua = 1, q, p, s }) => {
  const cab = eul(corpo.clone().invert().multiply(cara)), cP = q.cabP ?? [0, 0, 0], hp: V3 = q.pose === "senta" ? [cP[0], 1.24 + cP[1], 0.13 + cP[2]] : q.pose === "deita" ? [cP[0], 0.5 + cP[1], 0.8 + cP[2]] : [cP[0], 1.08 + cP[1], 0.66 + cP[2]];
  // deitado no colo, a coleira fica em pé no pescoço, atrás da cabeça, e a medalha pende do lado de trás (a de sempre corta o olho quando a cara vira para a câmera)
  const eixo = new THREE.Vector3(0, 0, 1), inv = corpo.clone().invert(), plano = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyQuaternion(inv).setZ(0).normalize(), chao = plano(0, -1, 0), preso = plano(0, -0.64, -0.77), lado = eixo.clone().cross(preso);
  const colar = q.pose === "deita" ? { p: [hp[0] * 0.5, hp[1] - 0.2, hp[2] - 0.48] as V3, r: eul(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(lado, eixo, preso))), cai: Math.PI / 2, gira: Math.asin(chao.dot(lado)), torce: 0.9 } : undefined;
  return (<><Quase {...q} {...(colar && arte2() ? { colar } : {})} p={p} s={s} r={eul(corpo)} cab={cab} />
    {lingua && !arte2() ? <Traco.Provider value={0.013 * s}><group position={p} quaternion={corpo} scale={s}><group position={hp} rotation={cab}><group position={[0.04, -0.33, 0.485]} rotation={[0.18, 0, 0.12]}><TM geo={GEO.sphM} c="#ff7f93" p={[0, -0.13 * lingua, 0]} s={[0.17, 0.36 * lingua, 0.07]} ol={0.9} /><mesh geometry={GEO.sphM} position={[0, -0.12 * lingua, 0.034]} scale={[0.018, 0.22 * lingua, 0.012]}><meshToonMaterial color="#d9506e" /></mesh></group></group></group></Traco.Provider> : null}</>);
};
export const feliz: QuaseP["f"] = { abre: 0.75, sorri: 1, sb: 0.6, si: -0.2, baixo: 0.35, gx: -0.1, iris: 1 };
export const forca: PoseP = { ...F.forca, ...seco, sweat: 0.7 };
export const cena = (cam: Cam, G: Quem[], bicho: React.ReactNode, alvo: V3, r = 6, dom: React.ReactNode = null) => (c: Ctx): Saida => ({ cam, luz: <Luz7 hora="manha" alvo={alvo} r={r} k={1} dir={[-0.4, 0.8, 1]} />, foco: [0, 2, 0.6], faixa: 9, boke: 0.7, ao: 0.14, sat: 0.2, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 22, 90], nos: <><Rua />{bicho}<Povo G={G} cam={cam.p} t={c.t} /></>, dom });
// de barriga para cima, atravessado nos braços, como um bebê. A pata de trás desce e some atrás da plateia: quem viu o filme sabe onde ela está pisando
export const S = 3.7, P: V3 = [-1.45, 3.36, -1.0];
export const Bebe: React.FC<{ alto: V3; z?: number }> = ({ alto, z = 0.12 }) => { const corpo = base([1, 0.1, 0.08], alto), q0 = new THREE.Vector3(-0.12, 0.3, -0.62).multiplyScalar(S).applyQuaternion(corpo), a: V3 = [q0.x + P[0], q0.y + P[1], q0.z + P[2]]; return (<>
  <Gigante p={P} s={S} corpo={corpo} cara={base([-0.16, -0.06, 1], [0.34, 0.94, 0])} q={{ t: 1.3, pose: "deita", idade: 0, f: feliz, maos: [[-0.3, -0.5, 0.3], [0.28, -0.46, 0.42]], rabo: 0.5, topete: 0.5, cabP: [0, 0.06, z] }} />
  {arte2() ? <Escala.Provider value={S}><group scale={S}><MembroN a={[a[0] / S, a[1] / S, a[2] / S]} b={[(a[0] - 1.15) / S, 0.35 / S, (a[2] + 0.2) / S]} polo={[-0.02, 0.1, 0.03]} raio={(u) => 0.14 - 0.05 * u} map={pernaT(QUASE)} L={0.05} tufo={11} cai={[0, -0.9, 0]} /><PataQ p={[(a[0] - 1.15) / S, 0.3 / S, (a[2] + 0.3) / S]} s={0.28} c={QUASE.neve} r={[0.5, 0, 0]} gasta={1} /></group></Escala.Provider> : <Traco.Provider value={0.017 * S}><Membro a={a} b={[a[0] - 1.15, 0.35, a[2] + 0.2]} polo={[-0.05, 0.35, 0.1]} r={0.12 * S} r2={0.09 * S} c={MEL} /><Pata p={[a[0] - 1.15, 0.3, a[2] + 0.3]} s={0.27 * S} c={NEVE} r={[0.75, 0, 0]} /></Traco.Provider>}</>); };
/** o asfalto: faixa de pedestre gasta, o chão rachado debaixo do pé dele e a sombra do gigante */
const Asfalto: React.FC = () => { const tx = desenho("tp13-chao", 16, 8, 130, (g) => { g.fillStyle = "rgba(24,26,92,0.42)"; g.beginPath(); ell(g, 0, 0.1, 5.6, 1.5); g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)"; for (let i = -4; i <= 4; i++) g.fillRect(i * 1.75 - 0.5, -2.0, 1.0, 1.9);
  g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#1c1f66"; for (let i = 0; i < 13; i++) { let a = (i / 13) * 6.283 + 0.3 * rnd(i), x = -0.75 + Math.cos(a) * 0.35, y = 0.95 + Math.sin(a) * 0.3; for (let k = 0; k < 5; k++) { g.lineWidth = 0.09 * (1 - k / 5.5); g.beginPath(); g.moveTo(x, y); a += (rnd(i * 7 + k) - 0.5) * 1.1; x += Math.cos(a) * 0.36; y += Math.sin(a) * 0.3; g.lineTo(x, y); g.stroke(); } } }), m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }), [tx]); return <mesh material={m} position={[0, 0.012, 0.8]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={[16, 8]} /></mesh>; };
export const olhaCima: PoseP = { gy: 0.6, np: -0.22 };
export const povo: Quem[] = [
  [TEO, [-3.95, -0.05, 1.5], 0.55, { ...F.espanto, ...seco, ...olhaCima, gx: 0.5, ...both([0.55, 0.62, 0.25], "aberta") }, { k: 0.86 }],
  // a única que olha para baixo
  [LIA, [-2.55, -0.05, 2.5], -0.75, { ...F.espanto, ...seco, gx: -0.5, gy: -0.7, np: 0.26, ny: -0.2 }, { k: 0.8 }],
  [DUDA, [3.0, -0.05, 1.9], -0.5, { ...F.alegre, ...seco, gx: -0.6, np: -0.2, ...both([0.42, 0.82, 0.2], "aberta") }, { k: 0.92 }],
  [GilE, [4.2, -0.05, 1.0], -0.5, { ...F.espanto, ...seco, ...olhaCima, gx: -0.5 }, { k: 0.95 }]];
const colo = (alto: V3, z: number, dom: React.ReactNode) => cena({ p: [0, 1.55, 10.2], l: [0, 2.62, 0], fov: 34 }, [[HEROI, [-0.75, -0.05, 2.1], 0.05, { ...forca, np: -0.06, ...both([0.66, 0.6, -0.02], "aberta"), sh: 0.4, tu: 0.1 }, { k: 1.32 }], ...povo], <><Asfalto /><Bebe alto={alto} z={z} /></>, [0, 2.4, 0], 6.5, dom);
const kg = <Rotulo x={60} y={215} num="1000" un="kg" tom="verm" s={0.78} rot={-5} />;
const CAPAS = [colo([0, 0.5, -0.87], 0.16, kg), colo([0, 0.62, -0.78], 0.2, null)];
export const N_CAPAS13 = CAPAS.length;
/** estúdio de fotos: 0 com o rótulo, 1 sem */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((id) => (o.hoje ? [1, 2] : [o.arte ?? 2]).map((v) => ({ id: `capa${id}-a${v}`, s: (): Saida => ({ ...CAPAS[Number(id)]({ t: 3, tt: 3, d: 6, f: 75 }), arte: v as 1 | 2 }) })));
export const Capas13: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={{ ...CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 }), arte: 2 }} chave={`tp13${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
