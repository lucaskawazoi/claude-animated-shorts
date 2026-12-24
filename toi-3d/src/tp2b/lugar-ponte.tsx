// TP2 · a ponte à noite: vão de 62 m em x, sobre o rio que corre em z; pilar do meio com um degrau na frente, onde ele segura a viga. Cidade acesa nas duas margens.
// Medidas: água y 0 · topo do pilar PISO · face de baixo da viga VIGA · asfalto PISTA. Ele fica em [0, PISO, 0], de frente para +z.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, mix } from "../v4/num";
import { GEO, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Ceu, Cx } from "../v4/mundo";
import { emis } from "../v4/coisas";
import { Predio } from "../v4/lugar-rua";
import { Sol } from "../v4/luz";
import { Fita, Halo } from "./fios";
import { arte2 } from "../pecas/arte";
import { PilarNovo, PonteNova } from "../pecas/ferro/ponte";
import { RioNovo } from "../pecas/ferro/rio";

export const PISO = 8.03, VIGA = 9.2, PISTA = 9.96, ZF = -0.36, ZT = -5.2;
export const rnd = (n: number) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const CORES = ["#6f63d8", "#8a5fd0", "#5a74da", "#a06ad2", "#4f66c8", "#7a55c4"];
type Pr = { p: V3; n: number; w: number; d: number; c: string; ry: number };
/** prédios das margens: x de ±34 a ±84, z de −62 a 30 */
export const PREDIOS: Pr[] = [-1, 1].flatMap((s) => Array.from({ length: 24 }, (_, i) => { const fila = Math.floor(i / 6), k = i % 6, w = 7 + 4 * rnd(i + s * 9); return { p: [s * (37 + fila * 13 + 2.5 * rnd(i * 3 + s)), 3, -56 + k * 15 + 5 * rnd(i * 7 + s)] as V3, n: 3 + fila + Math.floor(3.4 * rnd(i * 5 + s * 2)) + (rnd(i * 21 + s) > 0.8 ? 4 : 0), w: rnd(i * 23 + s) > 0.8 ? w * 0.6 : w, d: 7, c: CORES[(i + (s > 0 ? 2 : 0)) % 6], ry: 0 }; }));
/** a janela de onde sai o fio i */
export const janela = (i: number): V3 => { const q = PREDIOS[Math.floor(rnd(i * 2.3) * PREDIOS.length)], s = -Math.sign(q.p[0]), lado = rnd(i * 9.1) < 0.45; return lado ? [q.p[0] + s * q.w / 2, 3 + q.n * 3 * (0.08 + 0.88 * rnd(i * 4.7)), q.p[2] + (rnd(i * 6.1) - 0.5) * q.d] : [q.p[0] + (rnd(i * 6.1) - 0.5) * q.w, 3 + q.n * 3 * (0.08 + 0.88 * rnd(i * 4.7)), q.p[2] + q.d / 2]; };
/** os fios da cidade até o topete `T`. `resta` 0..1 = quantos ainda acreditam; `onda` 0..1 = os que acabaram de arrebentar encolhem de volta */
export const fiosCidade = (n: number, T: V3, w: [number, number] = [0.02, 0.09], resta = 1, solta = 1): Fita[] => { const L: Fita[] = []; for (let i = 0; i < n; i++) { const r = rnd(i * 13.9), vivo = r < resta, mal = !vivo && r < resta + 0.22 * solta; if (!vivo && !mal) continue; const a = janela(i), lon = Math.hypot(a[0] - T[0], a[2] - T[2]); L.push({ a, b: [T[0] + (rnd(i * 3) - 0.5) * 0.08, T[1] + (rnd(i * 5) - 0.5) * 0.06, T[2] + (rnd(i * 7) - 0.5) * 0.08], m: [mix(a[0], T[0], 0.55) + (rnd(i * 8) - 0.5) * 8, Math.max(a[1], T[1]) + lon * (0.08 + 0.32 * rnd(i * 11)), mix(a[2], T[2], 0.6) + 6 * rnd(i * 12)], w: mix(w[0], w[1], rnd(i * 17) ** 3), u1: vivo ? 1 : 0.75 * (1 - (r - resta) / 0.22) }); } return L; };

const aguaT = () => { const t = desenho("tp2b-agua", 16, 16, 64, (g: G) => { g.fillStyle = "#1c2f8e"; g.fillRect(-8, -8, 16, 16); for (let i = 0; i < 260; i++) { g.fillStyle = ["rgba(120,150,255,0.35)", "rgba(255,214,120,0.34)", "rgba(20,24,90,0.5)"][i % 3]; const x = (rnd(i) - 0.5) * 16, y = (rnd(i * 3) - 0.5) * 16, w = 0.3 + 1.1 * rnd(i * 5); g.beginPath(); g.ellipse(x, y, w, 0.035 + 0.05 * rnd(i * 7), 0, 0, PI * 2); g.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
let AG: THREE.Texture | null = null;
export const Rio: React.FC<{ t: number }> = ({ t }) => { if (arte2()) return <RioNovo t={t} noite={1} />; AG ??= (() => { const c = aguaT().clone(); c.repeat.set(5, 14); c.needsUpdate = true; return c; })(); AG.offset.set(0.004 * Math.sin(t), t * 0.012); return <mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[70, 260, 14, 40]} /><primitive object={toonM("#ffffff", "soft", AG)} attach="material" /></mesh>; };

/** treliça de um lado, em z */
const Trelica: React.FC<{ z: number; fina?: boolean }> = ({ z, fina }) => (<>
  <Cx s={[62, 0.44, 0.3]} p={[0, VIGA + 0.22, z]} c="#8d3f8f" rd={0.03} /><Cx s={[62, 0.14, 0.5]} p={[0, VIGA + 0.5, z]} c="#c25fb0" rd={0.03} /><Cx s={[62, 0.26, 0.3]} p={[0, 13.2, z]} c="#c25fb0" rd={0.04} />
  {Array.from({ length: 20 }, (_, i) => { const x = -30 + i * 3; return <React.Fragment key={i}><Seg a={[x, VIGA + 0.5, z]} b={[x + 1.5, 13.1, z]} r={0.11} c="#a64ea0" /><Seg a={[x + 1.5, 13.1, z]} b={[x + 3, VIGA + 0.5, z]} r={0.11} c="#a64ea0" />{fina ? null : <><TM geo={GEO.sphL} c="#ffd9a0" p={[x, VIGA + 0.22, z + 0.17]} s={0.13} /><TM geo={GEO.sphL} c="#ffd9a0" p={[x + 1.5, VIGA + 0.22, z + 0.17]} s={0.13} /></>}<mesh geometry={GEO.sphL} material={emis("#fff3b0")} position={[x + 1.5, 13.42, z]} scale={0.2} /></React.Fragment>; })}</>);
const PilarVelho: React.FC<{ racha?: number }> = ({ racha = 0 }) => (<group><Cx s={[5.2, PISO + 2, 6.6]} p={[0, (PISO - 2) / 2, -2.2]} c="#8f88c0" rd={0.12} /><Cx s={[5.8, 0.42, 7.2]} p={[0, PISO - 0.21, -2.2]} c="#b9b2e0" rd={0.1} /><Cx s={[1.7, VIGA - PISO, 1.0]} p={[-1.75, (VIGA + PISO) / 2 - 0.1, -3.4]} c="#a59dd4" rd={0.08} /><Cx s={[1.7, VIGA - PISO, 1.0]} p={[1.75, (VIGA + PISO) / 2 - 0.1, -3.4]} c="#a59dd4" rd={0.08} />
  {racha > 0.02 ? [[-0.5, 0.9, -0.24, 0.5], [-0.24, 0.5, -0.42, 0.1], [0.4, 0.95, 0.62, 0.45], [0.62, 0.45, 0.4, 0.05], [0.62, 0.45, 0.95, 0.2]].map(([a, b, c, d], i) => <Seg key={i} a={[a * 1.6 * racha, PISO + 0.002, b]} b={[c * 1.6 * racha, PISO + 0.002, d]} r={0.013} c="#4a3f86" noOl />) : null}</group>);
/** a ponte inteira. `cai` = metros que o vão desceu; `semFrente` tira a treliça da frente (câmera na janela do ônibus) */
const PonteVelho: React.FC<{ cai?: number; semFrente?: boolean; rol?: number; children?: React.ReactNode }> = ({ cai = 0, semFrente, rol = 0, children }) => (<Traco.Provider value={0.03}><group position={[0, -cai, 0]} rotation={[0, 0, rol]}>
  {semFrente ? null : <Trelica z={ZF} />}<Trelica z={ZT} fina /><Cx s={[62, 0.3, 4.9]} p={[0, PISTA - 0.15, (ZF + ZT) / 2]} c="#5f5aa0" rd={0.03} />{Array.from({ length: 15 }, (_, i) => <Cx key={i} s={[1.5, 0.02, 0.14]} p={[-28 + i * 4, PISTA + 0.012, (ZF + ZT) / 2]} c="#ffe9a8" rd={0.005} noOl />)}
  {[-3, -1, 1, 3].map((i) => <Seg key={i} a={[i * 7.5, 13.2, ZF]} b={[i * 7.5, 13.2, ZT]} r={0.1} c="#a64ea0" />)}{children}</group></Traco.Provider>);
// na arte 2, a ponte e o pilar vêm de `src/pecas/ferro/ponte.tsx`
export const Pilar: React.FC<React.ComponentProps<typeof PilarNovo>> = (p) => (arte2() ? <PilarNovo {...p} /> : <PilarVelho {...p} />);
export const Ponte: React.FC<React.ComponentProps<typeof PonteNova>> = (p) => (arte2() ? <PonteNova {...p} /> : <PonteVelho {...p} />);
export const Cidade: React.FC<{ t: number; luz?: number; semRio?: boolean }> = ({ t, luz = 1, semRio }) => (<><Ceu alto="#171056" baixo="#5a3fb0" nuvens={false} t={t} />
  {Array.from({ length: 70 }, (_, i) => <mesh key={i} geometry={GEO.sphL} material={emis("#dfe3ff")} position={[(rnd(i) - 0.5) * 420, 70 + 120 * rnd(i * 3), -210 + 30 * rnd(i * 5)]} scale={0.5 + 0.7 * rnd(i * 7)} />)}
  {[[-120, -150, 90], [-30, -190, 120], [80, -170, 100], [150, -120, 80]].map(([x, z, w], i) => <mesh key={i} geometry={GEO.sph} material={toonM(["#2d2478", "#251d68", "#2f267c", "#2a2172"][i], "soft")} position={[x, 0, z]} scale={[w * 1.6, w * 0.42, 50]} />)}
  {semRio ? null : <Rio t={t} />}{[-1, 1].map((s) => <React.Fragment key={s}><mesh position={[s * 91, 1.5, -40]} receiveShadow><boxGeometry args={[120, 3, 240]} /><primitive object={toonM("#4a4296", "soft")} attach="material" /></mesh>{arte2() ? null : <Cx s={[0.8, 1, 240]} p={[s * 31.2, 3.1, -40]} c="#7a70c4" rd={0.05} />}</React.Fragment>)}
  {PREDIOS.map((q, i) => <Predio key={i} p={q.p} n={q.n} w={q.w} d={q.d} c={q.c} luz={luz} />)}</>);
export const LuzPonte: React.FC<{ alvo: V3; r?: number; k?: number; T?: V3; brilho?: number }> = ({ alvo, r = 3, k = 1, T, brilho = 1 }) => (<><Sol alvo={alvo} r={r} far={90} dir={[-0.4, 0.75, 0.9]} cor="#c9ccff" i={1.7 * k} amb={1.45 * k} ceu="#a9b0ff" chao="#7a66e0" />{T ? <pointLight position={[T[0], T[1] + 0.35, T[2] + 0.75]} color="#ffc94a" intensity={3.4 * brilho} distance={5} /> : null}</>);
export { Halo };
void THREE;
