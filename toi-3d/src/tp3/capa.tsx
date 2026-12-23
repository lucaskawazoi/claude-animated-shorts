// Capa do TP3: o pé a um palmo do chão; em cima, a cidade inteira com a mão na boca. Um conceito por quadro (composição TP3capa).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, M, naCabeca, solve } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { V3, add3, rnd } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import * as THREE from "three";
import { GEO, Seg, TM, Traco, useTubo } from "../v4/malha";
import { Bola, Cx, NuvemFofa } from "../v4/mundo";
import { Tenis } from "../v4/ator";
import { GuardaChuva } from "../v4/gente-fila";
import { Ceu7, Luz7, Predio } from "../v4/lugar-rua";
import { COLEGAS, DUDA, HEROI, LIA, TEO } from "../tp2b/gente";
import { AvoE, GilE, Mae, NoraE } from "../elenco/objetos-adultos";
import { FlorSolta, Prado } from "./prado";
import { PeNu } from "./pe";
void LIA; void COLEGAS; void rnd; void naCabeca; void solve; void M;

/** passarela de tábuas entre dois pontos, com corda dos dois lados */
export const Tabuas: React.FC<{ a: V3; b: V3; l?: number; n?: number; corda?: number }> = ({ a, b, l = 1, n, corda = 0.7 }) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), N = n ?? Math.round(L / 0.24), ry = -Math.atan2(b[2] - a[2], b[0] - a[0]), P = (u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 0.1 * L * 0.12 * Math.sin(u * Math.PI), a[2] + (b[2] - a[2]) * u], C = ["#d6924a", "#c67f3a", "#e2a45a", "#b9713a"];
  const lado = (k: number): V3 => [Math.sin(ry) * k * l * 0.5, 0, Math.cos(ry) * k * l * 0.5]; return (<>{Array.from({ length: N }, (_, i) => <Cx key={i} s={[0.2, 0.07, l * (0.96 + 0.1 * rnd(i))]} p={P((i + 0.5) / N)} r={[0.03 * (rnd(i * 3) - 0.5), ry, 0.05 * (rnd(i * 5) - 0.5)]} c={C[i % 4]} rd={0.02} mk="body" />)}
    {[-1, 1].map((k) => Array.from({ length: 8 }, (_, i) => <React.Fragment key={`${k}${i}`}><Seg a={add3(add3(P(i / 8), lado(k)), [0, corda - 0.09 * Math.sin((i / 8) * 25.13) ** 2, 0])} b={add3(add3(P((i + 1) / 8), lado(k)), [0, corda - 0.09 * Math.sin(((i + 1) / 8) * 25.13) ** 2, 0])} r={0.022} c="#edca86" ol={0.7} /><Seg a={add3(P(i / 8), lado(k))} b={add3(add3(P(i / 8), lado(k)), [0, corda, 0])} r={0.018} c="#edca86" ol={0.7} /></React.Fragment>))}</>); };

const TAMPA: PoseP = { ...both([-0.33, 0.44, 0.64], "aberta"), e0: 0.3, e1: 0.3 };
type Gente = [React.FC<any> | Def, V3, number, PoseP?];
/** a plateia: quem está em cima, com a mão na boca. Adulto = componente com corpo próprio */
const Plateia: React.FC<{ G: Gente[]; cam: V3; alvo: V3; t: number }> = ({ G, cam, alvo, t }) => <>{G.map(([d, p, ry, ex], i) => { const dx = alvo[0] - p[0], q = { p: P0(i % 3 === 1 ? F.susto : F.espanto, TAMPA, { mo: 0.05, sweat: 0, shk: 0, np: 0.34, cp: 0.24, gy: -0.55, gx: Math.max(-0.6, Math.min(0.6, dx * 0.25)), sh: 0.5 }, ex ?? {}), w: { pos: p, ry } }, C = typeof d === "function" ? d : null;
  return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} semMola vida={0} />; })}</>;

/** folha de capim larga e curva, vista de perto */
const Lamina: React.FC<{ a: V3; b: V3; m: V3; w: number; c: string }> = ({ a, b, m, w, c }) => { const tb = useTubo(9, 8), v = (p: V3) => new THREE.Vector3(...p), A = v(a), B = v(b), C = v(m).multiplyScalar(2).sub(A.clone().add(B).multiplyScalar(0.5)); tb.c1 = 0; const pts = Array.from({ length: 9 }, (_, i) => { const u = i / 8, k = 1 - u; return A.clone().multiplyScalar(k * k).add(C.clone().multiplyScalar(2 * u * k)).add(B.clone().multiplyScalar(u * u)); }); return <TM geo={tb.set(pts, (u) => [w * (0.25 + 0.75 * Math.sin(Math.PI * Math.min(1, 0.25 + u * 0.75))) * (1 - 0.96 * u * u), w * 0.18], v([a[0], 0, a[2]]).normalize())} c={c} />; };
/** céu, prédios e chão comuns às duas capas */
const Fundo: React.FC = () => (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-9, 11, -26]} s={2.4} n={2} /><NuvemFofa p={[8, 13, -30]} s={2.8} n={4} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color="#3f9f42" /></mesh>
  <Predio p={[-7.2, 0, -8]} n={4} w={6} d={6} c="#ff9f7a" /><Predio p={[7.6, 0, -7]} n={4} w={6} d={6} c="#ffd27a" /><Predio p={[0.4, 0, -15]} n={3} w={8} d={6} c="#c9a6ff" /><Predio p={[-14, 0, -18]} n={5} w={8} d={6} c="#8fd3ff" /><Predio p={[14, 0, -18]} n={5} w={8} d={6} c="#ff9fc0" /></>);
const KG = (d: any) => 1.16 * (typeof d === "function" ? (d === AvoE ? 0.53 : d === GilE ? 0.56 : d === NoraE ? 0.52 : 0.55) : d.k);
const HER: Def = { ...HEROI, lR: HEROI.lR };
// 1 · ele pendurado à esquerda, o pé grande na frente, a fila de caras em cima
const pePerto = (c: Ctx): Saida => {
  const cam: Cam = { p: [0.5, 0.62, 3.0], l: [0.34, 1.02, 0], fov: 44 }, K = 0.92, HX = -0.78, Y = 1.52, Z = -0.95;
  const g = { p: P0(F.panico, { m0: [0.1, 0.98, 0.1], m1: [0.05, 0.98, 0.1], h0: "punho", h1: "punho", f0: [0.02, 0.5, 0.2], p0: 0.5, p1: -0.12, ny: 0.34, nr: 0.05, np: 0.16, gx: 0.5, gy: -0.9, sh: 0.7, cp: -0.08, cr: -0.1, pr: -0.18, tu: 0.7, sweat: 1 }), w: { pos: [HX, 0.18, 0.1] as V3, ry: 0.42, k: K, wf1: [[0.02, 0.4, 1.12], 1] as [V3, number] } };
  const G: Gente[] = [[AvoE, [-0.02, Y - 0.35, Z + 0.1], -0.05], [TEO, [0.58, Y - 0.62, Z - 0.1], -0.15], [Mae, [1.14, Y - 0.62, Z], -0.25], [DUDA, [1.66, Y - 0.42, Z + 0.1], -0.3], [GilE, [2.16, Y - 0.74, Z - 0.1], -0.4], [NoraE, [-1.72, Y - 0.36, Z + 0.05], 0.3]];
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1, 0]} r={3.5} k={1.02} dir={[-0.4, 0.8, 1]} />, foco: 2.6, faixa: 8, boke: 0.9, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.08, nevoa: ["#bfe6ff", 14, 60],
    nos: (<><Fundo /><Traco.Provider value={0.012}><Tabuas a={[-3.2, Y, Z + 0.42]} b={[3.6, Y, Z + 0.42]} l={0.5} corda={0} /></Traco.Provider><Plateia G={G} cam={cam.p} alvo={[0, 0, 0.8]} t={c.t} />
      <Traco.Provider value={0.012}>{[-0.2, 0.2].map((x) => <Seg key={x} a={[HX + x, 1.5, 0.0]} b={[HX + x, 3.4, -0.25]} r={0.026} c="#edca86" />)}{[0, 1, 2, 3].map((i) => <Seg key={i} a={[HX - 0.3, 1.86 + 0.36 * i, -0.04 - 0.05 * i]} b={[HX + 0.3, 1.86 + 0.36 * i, -0.04 - 0.05 * i]} r={0.034} c="#c67f3a" />)}</Traco.Provider>
      <Vivo d={HER} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} pes={[<PeNu key={0} d={HEROI} i={0} enc={0.4} />, <group key={1} scale={1.5}><PeNu d={HEROI} i={1} abre={0.9} /></group>]} />
      <Prado t={c.t} c={{ x: [-9, 9], z: [-12, -1.0], flores: 900, capim: 2600, alt: [0.35, 0.72], seed: 3 }} /><Prado t={c.t} c={{ x: [-2.6, 2.8], z: [-1.0, 1.9], flores: 190, capim: 1700, alt: [0.18, 0.36], clareira: [[0.1, 1.2, 0.62], [0.5, 2.3, 0.7]], seed: 9 }} /></>),
    dom: <Rotulo x={1130} y={900} num="10" un="cm" tom="verm" s={0.74} rot={-4} seta={[1100, 850, 985, 800, 0.15]} /> };
};
// 2 · do ponto de vista do chão: a sola, a cara dele, e a cidade em volta olhando para baixo
const doChao = (o: { px: number; pz: number; py: number; hx: number; lado: number; hz?: number; tu?: number }) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 0.03, 0.3], l: [0, 1.6, 0.14], fov: 66 }, K = 0.86, Y = 1.86, EX = 1.92, EZ = 0.92, cz = 0.2;
  const g = { p: P0(F.panico, { m0: [0.42, 0.9, 0.0], m1: [0.42, 0.9, 0.0], h0: "punho", h1: "punho", f0: [0.16, 0.42, 0.1], p0: 0.5, p1: -0.1, np: 1.0, ny: 0.1 * o.lado, gx: 0.35, gy: -0.45, sh: 0.6, cp: 0.42, cr: -0.12, sweat: 1, tu: o.tu ?? 0.5 }), w: { pos: [o.hx, 0.42, o.hz ?? -0.42] as V3, ry: 0.12, k: K, wf1: [[o.px, o.py, o.pz], 1] as [V3, number] } };
  // deitados de bruços na beira: cabeça para dentro do vão, corpo escondido pelas tábuas. [quem, x, z, para onde o corpo aponta]
  const S = Math.PI, R: [React.FC<any> | Def, number, number, number][] = [[AvoE, 0.1, cz + EZ, S], [TEO, 0.96, cz + EZ, S], [GilE, -0.76, cz + EZ, S], [Mae, 1.86, cz + EZ - 0.26, S * 1.26], [COLEGAS[1], -1.66, cz + EZ - 0.2, S * 0.76], [DUDA, 1.92, cz - 0.34, S * 1.55], [NoraE, -1.9, cz - 0.36, S * 0.45]];
  const TB: [V3, V3, string][] = []; const C = ["#c67f3a", "#b9713a", "#d6924a", "#a8632f"]; for (let i = 0; i < 26; i++) { const x = -3.1 + i * 0.25; for (const k of [-1, 1]) TB.push([[x, Y, cz + k * (EZ + 0.62) + 0.03 * (rnd(i * 3 + k) - 0.5)], [0.23, 0.06, 1.24], C[(i + (k > 0 ? 1 : 0)) % 4]]); } for (let i = 0; i < 7; i++) for (const k of [-1, 1]) TB.push([[k * (EX + 0.8), Y, cz - EZ + 0.115 + i * 0.235], [1.6 + 0.05 * rnd(i), 0.06, 0.215], C[(i * 3 + (k > 0 ? 2 : 0)) % 4]]);
  const A: V3 = [0, 0.03, 0.3], FL: [V3, V3, number, string][] = [[[-0.62, 0.5, -0.0], [-0.8, 0, -0.1], 0.46, "#ff4f7b"], [[-0.42, 0.58, -0.17], [-0.6, 0, -0.3], 0.3, "#ffd23f"], [[-0.78, 0.66, 0.36], [-0.95, 0, 0.4], 0.4, "#a56bff"], [[0.68, 0.5, 0.0], [0.9, 0, -0.1], 0.46, "#ffd23f"], [[0.5, 0.6, -0.17], [0.6, 0, -0.3], 0.3, "#ff7fc0"], [[0.86, 0.72, 0.38], [1.0, 0, 0.4], 0.38, "#ffffff"], [[0.28, 0.6, -0.2], [0.4, 0, -0.35], 0.2, "#5fb8ff"], [[-0.62, 0.52, 0.66], [-0.8, 0, 0.75], 0.3, "#ff8a2a"], [[0.66, 0.52, 0.68], [0.8, 0, 0.8], 0.3, "#ff4f7b"]], CAP = Array.from({ length: 26 }, (_, i) => { const k = i % 2 ? 1 : -1, b = i % 4 < 2 ? -1 : 1, x = k * (0.5 + 0.42 * rnd(i * 3)), z = b < 0 ? -0.18 + 0.22 * rnd(i * 5) : 0.66 + 0.14 * rnd(i * 5), h = 0.42 + 0.16 * rnd(i * 7); return { a: [x * 1.25, 0, z + 0.12 * b] as V3, b: [x, h, z] as V3, m: [x * 1.02, h * 0.62, z + 0.02 * b] as V3, w: 0.04 + 0.02 * rnd(i) }; });
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1, 0]} r={3.5} k={1.3} dir={[0.3, -0.25, 1]} />, foco: 1.2, faixa: 8, boke: 0.5, ao: 0.1, sat: 0.2, contraste: 0.1, vin: 0.1,
    nos: (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-5, 22, 5]} s={2.2} n={2} /><NuvemFofa p={[8, 26, 3]} s={2.6} n={4} />
      <Traco.Provider value={0.01}>{TB.map(([p, s, k], i) => <Cx key={i} s={s} p={p} c={k} rd={0.02} mk="body" />)}{[-1, 1].map((k) => <Cx key={k} s={[6.2, 0.07, 0.09]} p={[0, Y - 0.06, cz + k * (EZ + 0.06)]} c="#8a4d22" rd={0.02} mk="body" />)}
        {[-0.16, 0.16].map((x) => <Seg key={x} a={[o.hx + x - 0.02, 1.2, -0.42]} b={[o.hx + x, Y, cz - EZ]} r={0.022} c="#edca86" />)}</Traco.Provider>
      {R.map(([d, x, z, ry], i) => { const df = typeof d === "function" ? null : (d as Def), H = (df ? df.k * (df.foot + df.leg) : 0.34), q = { p: P0(i % 3 === 1 ? F.susto : F.espanto, both([-0.36, 0.4, 0.66], "aberta"), { fx: 1.42, mo: 0.05, sweat: 0, shk: 0, np: -0.1, gy: 0, gx: 0, sh: 0.4, e0: 0.4, e1: 0.4 }), w: { pos: [x - Math.sin(ry) * 0.42, Y + 0.34 - H, z - Math.cos(ry) * 0.42] as V3, ry, k: KG(d) } }, D = df ? null : (d as React.FC<any>); return D ? <D key={i} at={() => q} t={c.t} t0={0} cam={cam.p} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={df!} at={() => q} t={c.t} t0={0} cam={cam.p} q={1400} seed={i} semMola vida={0} />; })}
      <Vivo d={HER} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.9} pes={[<PeNu key={0} d={HEROI} i={0} enc={0.4} />, <group key={1} scale={1.35}><PeNu d={HEROI} i={1} abre={0.9} /></group>]} />
      <Traco.Provider value={0.004}>{FL.map(([p, pe, s, k], i) => <FlorSolta key={i} p={p} pe={pe} alvo={A} s={s} c={k} gira={i} />)}{CAP.map((q, i) => <Lamina key={i} {...q} c={["#4fb548", "#6fd05e", "#3f9f42"][i % 3]} />)}</Traco.Provider>
      </>), dom: null };
};
// 4 · de lado (pedido da Central): o dedão a um palmo da grama com as coisas perdidas; em cima, a cidade pendurada nos cabos, gritando de rosto à mostra
const Caido: React.FC<{ p: V3; r?: V3; s?: number; children: React.ReactNode }> = ({ p, r = [0, 0, 0], s = 1, children }) => <group position={p} rotation={r} scale={s}>{children}</group>;
const deLado = (o: { fx: number; fy: number; fz: number; fk: number; hx: number }) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0.1, 0.42, 3.25], l: [0.1, 1.04, 0], fov: 47 }, K = 0.96, HY = 0.4;
  const g = { p: P0(F.panico, { m0: [0.1, 0.98, 0.1], m1: [0.05, 0.98, 0.1], h0: "punho", h1: "punho", f0: [0.0, 0.5, 0.35], p0: 0.6, p1: 0.45, ny: 0.32, nr: 0.06, np: 0.24, gx: 0.6, gy: -0.9, sh: 0.7, cp: -0.05, cr: -0.14, tu: -0.4, sweat: 0 }), w: { pos: [o.hx, HY, 0] as V3, ry: 0.3, k: K, wf1: [[o.fx, o.fy, o.fz], 1] as [V3, number] } };
  const Zc = -1.0, YC = (x: number) => 2.5 + 0.03 * (x - 0.4) ** 2;
  const G: [React.FC<any> | Def, number, number, any, number][] = [[AvoE, 0.1, 0.05, F.grito, 0.1], [TEO, 0.74, -0.1, F.grito, -0.15], [GilE, 1.36, -0.15, F.grito, 0.12], [DUDA, 1.95, -0.25, F.grito, -0.12], [NoraE, -2.12, 0.4, F.grito, 0.15]];
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1, 0]} r={3.5} k={1.08} dir={[-0.25, 1, 0.75]} />, foco: 2.6, faixa: 8, boke: 0.6, ao: 0.16, sat: 0.2, contraste: 0.1, vin: 0.06, nevoa: ["#bfe6ff", 14, 60],
    nos: (<><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[0.5, 8.5, -26]} s={2.6} n={2} /><NuvemFofa p={[9, 13, -30]} s={2.8} n={4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60, 16, 12]} /><meshToonMaterial color="#46ad48" /></mesh>
      <Predio p={[-8.0, 0, -9]} n={4} w={6} d={6} c="#ff9f7a" /><Predio p={[9.6, 0, -9]} n={4} w={6} d={6} c="#ffd27a" /><Predio p={[-12, 0, -20]} n={3} w={8} d={6} c="#c9a6ff" /><Predio p={[13, 0, -22]} n={3} w={8} d={6} c="#ff9fc0" />
      <Traco.Provider value={0.012}>{Array.from({ length: 16 }, (_, i) => { const x = (n: number) => -4 + n * 0.55; return <Seg key={i} a={[x(i), YC(x(i)), Zc]} b={[x(i + 1), YC(x(i + 1)), Zc]} r={0.034} c="#3a3560" />; })}</Traco.Provider>
      {G.map(([d, x, ry, f, tomb], i) => { const df = typeof d === "function" ? null : (d as Def), k = KG(d) * 1.06, mao = (l: number): [V3, number] => [[x + l * 0.24, YC(x + l * 0.24) - 0.04, Zc + 0.02], 1], q = { p: P0(f, { h0: "punho", h1: "punho", f0: [0.15 + 0.2 * (i % 2), 0.1 + 0.25 * (i % 2), 0.15], f1: [0.2, 0.3 * ((i + 1) % 2), -0.1], p0: 0.5, p1: 0.3, np: 0.2, cp: 0.05, cr: tomb, gy: -0.55, gx: Math.max(-0.6, -0.25 * x), sh: 0.8, sweat: 0, shk: 0 }), w: { pos: [x, YC(x) - (df ? 1.32 : 1.3), Zc] as V3, ry, k, w0: mao(-1), w1: mao(1) } }, D = df ? null : (d as React.FC<any>);
        return D ? <D key={i} at={() => q} t={c.t} t0={0} cam={cam.p} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={df!} at={() => q} t={c.t} t0={0} cam={cam.p} q={1400} seed={i} semMola vida={0} />; })}
      <Traco.Provider value={0.012}><Seg a={[o.hx + 0.04, 1.4, 0.02]} b={[o.hx + 0.12, 3.6, -0.3]} r={0.034} c="#edca86" /></Traco.Provider>
      <Vivo d={HER} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.95} pes={[<PeNu key={0} d={HEROI} i={0} enc={0.5} />, <group key={1} scale={o.fk} rotation={[0, 0.75, 0]}><group rotation={[0.5, 0, 0]}><PeNu d={HEROI} i={1} abre={0.9} /></group></group>]} />
      <Traco.Provider value={0.009}>
        <Caido p={[-0.78, 0.23, 0.7]} r={[0, 1.25, 0.12]} s={1.75}><Tenis d={{ ...TEO, shoe: "#ff5a36", shoeD: "#fff3dc" }} lod={0} /></Caido>
        <Bola p={[1.72, 0.24, 0.1]} r={0.26} giro={[0.4, 0.6, 0.2]} />
        <Caido p={[1.28, 0.19, 0.62]} r={[-0.5, -0.35, 0.14]}><Cx s={[0.42, 0.28, 0.02]} p={[0, 0, 0]} c="#fff6e0" rd={0.02} mk="body" /><Seg a={[-0.2, 0.13, 0.014]} b={[0, -0.01, 0.018]} r={0.009} c="#d9a45a" /><Seg a={[0.2, 0.13, 0.014]} b={[0, -0.01, 0.018]} r={0.009} c="#d9a45a" /><TM geo={GEO.sph} c="#ff4f7b" p={[0, -0.015, 0.02]} s={[0.08, 0.08, 0.03]} /></Caido>
        <Caido p={[-1.95, 0.36, -0.5]} r={[1.0, 0.2, 0.5]} s={0.8}><GuardaChuva abre={0.95} c="#4f7df0" /></Caido>
      </Traco.Provider>
      <Prado t={c.t} c={{ x: [-9, 9], z: [-12, -2.0], flores: 420, capim: 2000, alt: [0.24, 0.44], seed: 3 }} /><Prado t={c.t} c={{ x: [-3, 3.2], z: [-2.0, 1.2], flores: 60, capim: 3000, alt: [0.16, 0.26], clareira: [[o.fx, 0.2, 1.05], [-0.5, 0.62, 0.8], [1.5, 0.5, 0.8]], seed: 11 }} /></>),
    dom: null };
};
const CAPAS = [pePerto, doChao({ px: 0.41, pz: 0.17, py: 0.6, hx: -0.27, hz: -0.53, lado: 1, tu: -0.6 }), doChao({ px: 0.4, pz: 0.14, py: 0.5, hx: -0.3, hz: -0.53, lado: 1, tu: -1.1 }), deLado({ fx: 0.42, fy: 0.68, fz: 0.75, fk: 2.2, hx: -0.78 })];
export const N_CAPAS3 = CAPAS.length;
export const Capas3: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp3${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
void Rotulo; void GEO; void TM;
