// TP8 · os medos. Cada um é feito da coisa que assusta: o escuro (o casaco pendurado no corredor), o trovão (um tambor), o ralo, o elevador, os trinta olhos da turma, a aranha de chinelos.
// Metros, chão em 0, frente = +z. Tudo é função pura das props: `ol` olhar [x, y] −1..1, `ab` pálpebra 0..1,2, `br` sobrancelha (− brava, + aflita), `bo` boca 0..1, `m0`/`m1` = lugar das mãos (0 = direita dele, −x).
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho, dobra, toonM, useTubo } from "../v4/malha";
import { Mao, Raio } from "../v4/ator";
import { Cx } from "../v4/mundo";
import { arte2 } from "../pecas/arte";
import { CabideVazio } from "../pecas/casa/corredor";
import { Escuro2, RoupaNoCabide } from "./medos-arte";
import { Elevador2, Ralo2, Trovao2 } from "./medos-arte2";
import { Aranha2, Olhos2 } from "./medos-arte3";

export type MedoP = { p?: V3; ry?: number; r?: V3; s?: number; t?: number; ol?: [number, number]; ab?: number; br?: number; bo?: number; m0?: V3; m1?: V3; h0?: any; h1?: any; /** tamanho de cada mão, em fração do normal */ km?: [number, number]; treme?: number };
const V = (a: V3) => new THREE.Vector3(...a);
const Base: React.FC<MedoP & { traco: number; children: React.ReactNode }> = ({ p = [0, 0, 0], ry = 0, r, s = 1, t = 0, treme = 0, traco, children }) => (
  <group position={[p[0] + 0.02 * treme * Math.sin(t * 61), p[1], p[2]]} rotation={r ?? [0, ry, 0]} scale={s}><Traco.Provider value={traco * s}>{children}</Traco.Provider></group>);
/** braço de tubo com mão: `lado` = para onde o cotovelo abre; `costas` = para onde as costas da mão olham; `ate` < 1 = só a manga */
export const Braco: React.FC<{ a: V3; c: V3; r?: [number, number]; cor: string; pele?: string; h?: any; k?: number; lado: 1 | -1; abre?: number; desce?: number; costas?: V3; mat?: THREE.Material; semMao?: boolean; ate?: number }> = ({ a, c, r = [0.1, 0.08], cor, pele, h = "aberta", k = 1.3, lado, abre = 0.35, desce = 0.12, costas = [0, 0, 1], mat, semMao, ate = 1 }) => {
  const tb = useTubo(18, 16), A = V(a), C = V(c), L = A.distanceTo(C), M = A.clone().lerp(C, 0.5).add(new THREE.Vector3(lado * abre * L, -desce * L, 0.02));
  const P = dobra(A, M, C, 60, 0.45), fim = Math.max(6, Math.round(59 * ate)), pts = Array.from({ length: 18 }, (_, i) => { const x = (i / 17) * fim, j = Math.min(58, Math.floor(x)); return P[j].clone().lerp(P[j + 1], x - j); }), T = C.clone().sub(P[52]).normalize();
  tb.set(pts, (u) => { const q = mix(r[0], r[1], u); return [q, q]; }, new THREE.Vector3(0, 0, 1));
  const Z = V(costas); Z.sub(T.clone().multiplyScalar(Z.dot(T))); if (Z.lengthSq() < 1e-3) Z.set(0, 1, 0).sub(T.clone().multiplyScalar(T.y)); Z.normalize();
  const X = new THREE.Vector3().crossVectors(T, Z), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, T, Z));
  return <><TM geo={tb.g} c={cor} mat={mat} />{semMao ? null : <group position={c} quaternion={q}><Mao h={h} s={lado} c={pele ?? cor} k={k} lod={0} /></group>}</>;
};
/** olho redondo com pupila que olha e pálpebra da cor da pele */
export const Olho: React.FC<{ p: V3; r: number; g?: [number, number]; ab?: number; br?: number; lado?: number; pele: string; iris?: string; branco?: string; pu?: number; rot?: V3; brilho?: boolean }> = ({ p, r, g = [0, 0], ab = 1, br = 0, lado = 0, pele, iris = INK, branco = "#ffffff", pu = 1, rot, brilho }) => {
  const lim = (x: number) => Math.max(-1, Math.min(1, x)), px = lim(g[0]) * 0.42 * r, py = lim(g[1]) * 0.42 * r, pz = 0.62 * r, luz = toonM("#ffffff", "skin", undefined, { em: "#ffffff", ei: 1 });
  return (<group position={p} rotation={rot}><TM geo={GEO.sphM} c={branco} mk="skin" s={[2 * r, 2 * r, 1.3 * r]} mat={brilho ? toonM(branco, "skin", undefined, { em: branco, ei: 0.6 }) : undefined} />
    <mesh geometry={GEO.sphM} material={toonM(iris, "skin")} position={[px, py, pz * 0.8]} scale={[1.12 * r * pu, 1.2 * r * pu, 0.42 * r]} />
    <mesh geometry={GEO.sphL} material={luz} position={[px - 0.2 * r, py + 0.26 * r, pz * 1.1]} scale={[0.36 * r, 0.42 * r, 0.16 * r]} /><mesh geometry={GEO.sphL} material={luz} position={[px + 0.2 * r, py - 0.22 * r, pz * 1.1]} scale={0.17 * r} />
    <group rotation={[0, 0, lado * br * 0.85]}><group rotation={[mix(1.15, -0.75, cl(ab / 1.2)), 0, 0]}><TM geo={GEO.hemi} c={pele} mat={toonM(pele, "body", undefined, { side: THREE.DoubleSide })} s={[2.14 * r, 2.14 * r, 1.5 * r]} ol={0.8} /></group></group></group>);
};
/** boca escura com dentes e língua, colada numa superfície que olha para +z */
export const Boca: React.FC<{ p: V3; w: number; h: number; dentes?: number; lingua?: string; z?: number; rot?: V3 }> = ({ p, w, h, dentes = 5, lingua = "#ff5f7d", z = 0.12, rot }) => (<group position={p} rotation={rot}><TM geo={GEO.sphM} c="#3a1030" mk="skin" s={[w, h, z]} ol={1.1} />
  <mesh geometry={GEO.sphM} material={toonM(lingua, "skin")} position={[0, -h * 0.24, z * 0.32]} scale={[w * 0.56, h * 0.42, z * 0.6]} />
  {Array.from({ length: dentes }, (_, i) => { const u = dentes > 1 ? (i / (dentes - 1)) * 2 - 1 : 0, x = u * w * 0.36, y = 0.5 * h * Math.sqrt(1 - (u * 0.72) ** 2) - h * 0.1; return <TM key={i} geo={GEO.cone} c="#fffbe8" mk="skin" p={[x, y, z * 0.42]} r={[PI, 0, 0]} s={[w * 0.17, h * 0.3, z * 0.5]} ol={0.45} />; })}</group>);

// ---------------- 1 · O ESCURO: o casaco da avó e o gorro no cabide do corredor. Não fala. Três metros de timidez. ----------------
const NOITE = "#3a2c8a", NOITE2 = "#5a49bd", CASACO = "#b92f58", LA = "#fff0d2";
const torno = (pts: [number, number][], n: number, m: number, a0 = 0, a1 = 2 * PI) => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(n).map((q) => q.setX(Math.max(0.001, q.x))), m, a0, a1);
const deforma = (g: THREE.BufferGeometry, f: (x: number, y: number, z: number, a: number) => V3) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); P.setXYZ(i, ...f(x, y, z, Math.atan2(x, z))); } g.computeVertexNormals(); return g; };
const barraG = deforma(torno([[0.66, 0], [0.6, 0.25], [0.54, 0.7], [0.5, 1.2], [0.52, 1.7], [0.5, 2.05], [0.34, 2.3], [0.001, 2.36]], 48, 72), (x, y, z, a) => { const k = Math.max(0, 1 - y / 0.7), q = 1 + 0.1 * k * Math.sin(a * 7); return [x * q, y + 0.09 * k * k * Math.sin(a * 5 + 1), z * q]; });
const casacoG = torno([[0.74, 0.86], [0.69, 1.0], [0.62, 1.35], [0.6, 1.7], [0.585, 2.0], [0.42, 2.29], [0.34, 2.33]], 40, 72, 0.3, 2 * PI - 0.6);
const risca = (g: G, n: number, f: (i: number) => void) => { g.lineCap = "round"; for (let i = 0; i < n; i++) { g.beginPath(); f(i); g.stroke(); } };
const noiteT = () => desenho("tp8-noite", 1, 1, 512, (g) => { const q = g.createLinearGradient(0, 0.5, 0, -0.5); q.addColorStop(0, "#241a63"); q.addColorStop(0.45, NOITE); q.addColorStop(1, "#4a3aa6"); g.fillStyle = q; g.fillRect(-0.5, -0.5, 1, 1);
  risca(g, 170, (i) => { const x = rnd(i) - 0.5, y = rnd(i * 3) - 0.5, L = 0.05 + 0.14 * rnd(i * 5); g.strokeStyle = rnd(i * 7) > 0.5 ? "rgba(150,132,240,0.20)" : "rgba(20,12,60,0.24)"; g.lineWidth = 0.004 + 0.005 * rnd(i * 9); g.moveTo(x, y); g.quadraticCurveTo(x + 0.012, y + L / 2, x, y + L); }); });
const casacoT = () => desenho("tp8-casaco", 1, 1, 640, (g) => { g.fillStyle = CASACO; g.fillRect(-0.5, -0.5, 1, 1);
  risca(g, 1500, (i) => { const x = rnd(i) - 0.5, y = rnd(i * 3) - 0.5; g.strokeStyle = rnd(i * 5) > 0.5 ? "rgba(255,150,176,0.26)" : "rgba(96,8,44,0.24)"; g.lineWidth = 0.004; g.moveTo(x, y); g.lineTo(x + 0.012, y + 0.014); });
  risca(g, 2, (i) => { g.strokeStyle = "rgba(110,14,52,0.55)"; g.lineWidth = 0.006; g.moveTo(i ? 0.25 : -0.25, -0.5); g.lineTo(i ? 0.25 : -0.25, 0.5); }); });
const gorroT = () => desenho("tp8-gorro", 1, 1, 512, (g) => { g.fillStyle = LA; g.fillRect(-0.5, -0.5, 1, 1); risca(g, 40, (i) => { g.lineWidth = 0.007; g.strokeStyle = i % 2 ? "rgba(190,140,90,0.45)" : "rgba(255,255,255,0.8)"; g.moveTo(-0.5 + i / 40, -0.5); g.lineTo(-0.5 + i / 40, 0.5); }); g.fillStyle = "#ff8f3d"; g.fillRect(-0.5, 0.06, 1, 0.07); g.fillStyle = "#38c0a8"; g.fillRect(-0.5, -0.06, 1, 0.05); });
/** rolo de lã em volta (gola, barra, punho) */
const Rolo: React.FC<{ r: number; y: number; n?: number; k?: number; c?: string; vao?: number }> = ({ r, y, n = 15, k = 0.2, c = LA, vao = 0.25 }) => <>{Array.from({ length: n }, (_, i) => { const a = vao + (i / (n - 1)) * (2 * PI - 2 * vao); return <TM key={i} geo={GEO.sphM} c={c} p={[Math.sin(a) * r, y + 0.012 * Math.sin(i * 2.4), Math.cos(a) * r]} s={k * (0.92 + 0.16 * rnd(i * 7))} ol={0.8} />; })}</>;
/** as cores com que a avó emenda a manga, uma por dia */
export const LAS = ["#ff8fc0", "#ff9f43", "#38c0a8", "#ffd23f", "#8f82e0", "#ff5f6d"];
/** `enc` 0..1 = encolhido (cabe no corredor); `manga` = quantos palmos de tricô a manga já ganhou (0 a 6); `cab` = [de lado, para cima, para a frente] */
const EscuroV: React.FC<MedoP & { cab?: V3; semCasaco?: boolean; enc?: number; manga?: number }> = (q) => {
  const { t = 0, ol = [0, 0], ab = 1, br = 0.25, m0 = [-0.95, 1.05, 0.35], m1 = [0.95, 1.05, 0.35], h0 = "solta", h1 = "solta", cab = [0, 0, 0], enc = 0, manga = 0 } = q, resp = 0.012 * Math.sin(t * 1.5), ky = 1 - 0.34 * enc, larga = 1 + 0.12 * enc;
  const mn = toonM("#ffffff", "body", noiteT(), { em: "#20146a", ei: 0.35 }), mc = toonM("#ffffff", "body", casacoT(), { side: THREE.DoubleSide }), ombro = (k: number): V3 => [k * 0.45 * larga, 2.03 * ky + resp, 0.02];
  return (<Base {...q} traco={0.022}><TM geo={barraG} c={NOITE} mat={mn} s={[larga, ky, larga]} />
    {([[m0, h0, -1], [m1, h1, 1]] as const).map(([m, h, k]) => <React.Fragment key={k}><Braco a={ombro(k)} c={m} lado={k} cor={NOITE2} pele={NOITE2} h={h} k={2.5 * (q.km?.[k < 0 ? 0 : 1] ?? 1)} r={[0.12, 0.1]} abre={0.22} desce={0.1} /><Braco a={ombro(k)} c={m} lado={k} cor={CASACO} mat={mc} r={[0.215, 0.2]} abre={0.22} desce={0.1} ate={0.56} semMao />{Array.from({ length: Math.ceil(manga) }, (_, i) => <Braco key={i} a={ombro(k)} c={m} lado={k} cor={LAS[i % LAS.length]} r={[0.21 - 0.004 * i, 0.195 - 0.005 * i]} abre={0.22} desce={0.1} ate={0.56 + 0.062 * Math.min(i + 1, manga)} semMao />)}</React.Fragment>)}
    {q.semCasaco ? null : <group position={[0, resp, 0]} scale={[larga, ky, larga]}><TM geo={casacoG} c={CASACO} mat={mc} /><Rolo r={0.72} y={0.88} n={23} k={0.17} vao={0.32} />{[1.18, 1.5, 1.82].map((y) => <TM key={y} geo={GEO.cyl} c="#ffd04a" p={[0.27, y, 0.555]} r={[PI / 2, 0, -0.35]} s={[0.13, 0.05, 0.13]} />)}</group>}
    <group position={[cab[0], 2.62 - 2.36 * (1 - ky) + resp + cab[1], 0.06 + 0.35 * enc]} rotation={[0.1 + 0.2 * cab[2], 0.25 * ol[0], -0.12 * cab[0]]}><TM geo={GEO.esf} c={NOITE} mat={mn} s={[0.98, 0.84, 0.86]} />
      {[-1, 1].map((k) => <Olho key={k} p={[k * 0.215, 0.0, 0.37]} r={0.165} g={ol} ab={ab} br={br} lado={-k} pele={NOITE} branco="#fff6a8" brilho rot={[0, k * 0.3, 0]} />)}
      <TM geo={GEO.hemi} c={LA} mat={toonM("#ffffff", "body", gorroT())} p={[0, 0.1, -0.03]} r={[-0.16, 0, 0]} s={[1.05, 1.0, 0.94]} /><TM geo={GEO.tor} c="#ffe2b0" p={[0, 0.13, -0.01]} r={[PI / 2 - 0.16, 0, 0]} s={[0.98, 0.88, 1.35]} />
      <TM geo={GEO.sphM} c={CASACO} p={[0.03, 0.66, -0.13]} s={0.28} />{Array.from({ length: 9 }, (_, i) => <TM key={i} geo={GEO.sphL} c={CASACO} p={[0.03 + 0.12 * Math.cos(i * 2.4), 0.66 + 0.1 * Math.sin(i * 1.7), -0.13 + 0.12 * Math.sin(i * 2.4)]} s={0.12} ol={0.7} />)}</group>
    <group position={[0, resp - 2.36 * (1 - ky), 0.12 * enc]}><Rolo r={0.4} y={2.27} n={17} k={0.26} vao={0.12} /></group></Base>);
};
export const Escuro: typeof EscuroV = (q) => arte2() ? <Escuro2 {...q} /> : <EscuroV {...q} />;
/** o cabide do corredor: de dia é só isto. `vazio` = o casaco saiu; `perto` = o quanto «ele» já se mexeu (gira devagar) */
export const Cabide: React.FC<{ p?: V3; ry?: number; s?: number; t?: number; vazio?: boolean; balanca?: number }> = ({ p = [0, 0, 0], ry = 0, s = 1, t = 0, vazio, balanca = 0 }) => { const mc = toonM("#ffffff", "body", casacoT(), { side: THREE.DoubleSide }), b = 0.12 * balanca * Math.sin(t * 5);
  return (<Base p={p} ry={ry} s={s} traco={0.02}>{arte2() ? <CabideVazio s={1} /> : <><Seg a={[0, 0, -0.05]} b={[0, 2.95, -0.05]} r={0.05} c="#a8622c" />{[0, 1, 2].map((i) => <Seg key={i} a={[0, 0.16, -0.05]} b={[0.42 * Math.sin(i * 2.09 + 0.5), 0.03, -0.05 + 0.42 * Math.cos(i * 2.09 + 0.5)]} r={0.045} c="#8a4a20" />)}{[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[0, 2.55, -0.05]} b={[k * 0.3, 2.66, 0.05]} r={0.035} c="#8a4a20" /><TM geo={GEO.sph} c="#ffd04a" p={[k * 0.32, 2.7, 0.06]} s={0.1} /></React.Fragment>)}</>}
    {vazio ? (arte2() ? null : <TM geo={GEO.sph} c="#a8622c" p={[0, 3.0, -0.05]} s={0.16} />) : arte2() ? <RoupaNoCabide t={t} b={b} /> : <group rotation={[0, 0, 0.02]}><TM geo={casacoG} c={CASACO} mat={mc} s={[0.8, 1.02, 0.62]} /><group scale={[0.8, 1.02, 0.62]}><Rolo r={0.72} y={0.88} n={23} k={0.17} vao={0.32} />{[1.18, 1.5, 1.82].map((y) => <TM key={y} geo={GEO.cyl} c="#ffd04a" p={[0.27, y, 0.555]} r={[PI / 2, 0, -0.35]} s={[0.13, 0.05, 0.13]} />)}</group>
      {([-1, 1] as const).map((k) => <Braco key={k} a={[k * 0.4, 2.05, 0.02]} c={[k * 0.62 + b, 0.98, 0.1 + b]} lado={k} cor={CASACO} mat={mc} r={[0.2, 0.17]} abre={0.1} desce={0} semMao />)}{([-1, 1] as const).map((k) => <TM key={`p${k}`} geo={GEO.sphM} c={LA} p={[k * 0.62 + b, 0.96, 0.1 + b]} s={[0.4, 0.2, 0.38]} />)}
      <group scale={[0.86, 1, 0.8]}><Rolo r={0.4} y={2.3} n={17} k={0.26} vao={0.12} /></group><group position={[0, 2.72, 0]} scale={0.86}><TM geo={GEO.hemi} c={LA} mat={toonM("#ffffff", "body", gorroT())} r={[-0.1, 0, 0]} s={[1.0, 1.0, 0.94]} /><TM geo={GEO.tor} c="#ffe2b0" p={[0, 0.02, 0]} r={[PI / 2 - 0.1, 0, 0]} s={[0.96, 0.88, 1.35]} /><TM geo={GEO.sphM} c={CASACO} p={[0.02, 0.56, -0.08]} s={0.3} /></group></group>}</Base>); };

// ---------------- 2 · O TROVÃO: um tambor do tamanho de um cachorro, com juba de nuvem e baquetas de orelha ----------------
const AZ = "#2f5ff0", NUV = "#eef1ff", TEMP = "#7466c9", TEMP2 = "#8f82e0";
const couroT = () => desenho("tp8-couro", 1, 1, 512, (g) => { g.fillStyle = "#fff1cf"; g.fillRect(-0.5, -0.5, 1, 1); risca(g, 240, (i) => { g.strokeStyle = rnd(i) > 0.5 ? "rgba(214,160,96,0.28)" : "rgba(255,255,255,0.5)"; g.lineWidth = 0.004; const a = rnd(i * 3) * 6.28; g.arc(0, 0, 0.48 * Math.sqrt(rnd(i * 5)), a, a + 0.3); }); g.strokeStyle = "rgba(196,120,60,0.5)"; g.lineWidth = 0.012; g.beginPath(); ell(g, 0, 0, 0.455, 0.455); g.stroke(); });
/** `luz` 0..1 = a juba acende por dentro (o clarão do latido) */
const TrovaoV: React.FC<MedoP & { pula?: number; luz?: number }> = (q) => {
  const { t = 0, ol = [0, 0], ab = 1, br = -0.6, bo = 0.8, pula = 0, luz = 0 } = q, lz = Math.round(luz * 8) / 8, ov = 0.03 * Math.sin(t * 13) * bo, B = (a: number, z: number): V3 => [Math.cos(a) * 0.49, Math.sin(a) * 0.49, z];
  return (<Base {...q} traco={0.017}><group position={[0, 0.02 + pula, 0]}>
    {([[-0.26, 0.26], [0.26, 0.26], [-0.24, -0.34], [0.24, -0.34]] as const).map(([x, z], i) => <group key={i} position={[x, 0, z]}><TM geo={GEO.capo} c={AZ} p={[0, 0.2, 0]} s={[0.15, 0.16, 0.15]} /><TM geo={GEO.sphM} c={NUV} p={[0, 0.09, 0.03]} s={[0.25, 0.18, 0.29]} /></group>)}
    <group position={[0, 0.66, 0]}><TM geo={GEO.cyl} c={AZ} r={[PI / 2, 0, 0]} s={[0.96, 0.9, 0.96]} />{[0.43, -0.43].map((z) => <TM key={z} geo={GEO.tor} c="#ffc531" p={[0, 0, z]} s={[0.97, 0.97, 0.9]} />)}
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI; return <React.Fragment key={i}><Seg a={B(a, 0.42)} b={B(a + PI / 12, -0.42)} r={0.017} c="#fff1cf" ol={0.5} /><Seg a={B(a + PI / 12, -0.42)} b={B(a + PI / 6, 0.42)} r={0.017} c="#fff1cf" ol={0.5} /></React.Fragment>; })}
      <TM geo={GEO.sph} c="#fff1cf" mat={toonM("#ffffff", "skin", couroT())} p={[0, 0, 0.44 + ov]} s={[0.94, 0.94, 0.16]} noOl />
      {[[-0.52, 0.12, 0.34], [-0.5, 0.42, 0.42], [-0.24, 0.62, 0.46], [0.08, 0.68, 0.5], [0.38, 0.56, 0.44], [0.54, 0.26, 0.38], [0.55, -0.04, 0.28], [-0.55, -0.14, 0.28]].map(([x, y, k], i) => <TM key={i} geo={GEO.sphM} c={i % 2 ? TEMP : TEMP2} mat={lz > 0 ? toonM(i % 2 ? TEMP : TEMP2, "body", undefined, { em: "#fff0a0", ei: 1.1 * lz }) : undefined} p={[x + 0.012 * Math.sin(t * 2 + i), y, 0.22 - 0.05 * (i % 2)]} s={[k * 1.12, k, k]} ol={0.95} />)}
      {([[-0.66, 0.1, 0.5], [0.68, 0.06, -0.5]] as const).map(([x, y, r], i) => <Raio key={i} p={[x, y - 0.42, 0.34]} r={[0, 0, r]} s={[1.0, 1.25, 1]} c="#ffd21f" />)}
      {[-1, 1].map((k) => <Olho key={k} p={[k * 0.17, 0.15, 0.5 + ov]} r={0.125} g={ol} ab={ab} br={br} lado={-k} pele="#ffdf9a" />)}
      {[-1, 1].map((k) => <Cx key={k} s={[0.24, 0.06, 0.05]} p={[k * 0.18, 0.31 + 0.02 * br, 0.55]} r={[0, 0, k * -0.5 * br]} c="#1f3fb4" rd={0.02} />)}
      <Boca p={[0, -0.15, 0.5 + ov]} w={0.42 + 0.1 * bo} h={0.1 + 0.3 * bo} dentes={4} z={0.12} />
      {[-1, 1].map((k) => <group key={k} position={[k * 0.3, 0.7, 0.12]} rotation={[-0.15, 0, -k * (0.36 + 0.1 * Math.sin(t * 9 + k))]}><Seg a={[0, 0, 0]} b={[0, 0.5, 0]} r={0.034} c="#e08a3c" /><TM geo={GEO.sphM} c="#ff5a4a" p={[0, 0.56, 0]} s={[0.17, 0.2, 0.17]} /></group>)}
      <group position={[0, 0.1, -0.5]} rotation={[0.2, PI, 0.5 * Math.sin(t * 11)]}><Raio p={[0, 0, 0]} r={[0, 0, 0.2]} s={[1.5, 1.9, 1.4]} c="#ffd21f" /></group></group></group></Base>);
};

// ---------------- 3 · O RALO: a grade do chuveiro com um redemoinho embaixo; a arma é a tampinha na corrente ----------------
const AGUA = "#27c4e8", AGUA2 = "#9cecff", CROMO = "#d7e0f2";
const rodaG = deforma(torno([[0.02, 0], [0.12, 0.05], [0.2, 0.25], [0.3, 0.5], [0.44, 0.75], [0.52, 0.95], [0.46, 1.1], [0.001, 1.14]], 60, 96), (x, y, z, a) => { const k = 1 + 0.12 * Math.sin(a * 3 + y * 11); return [x * k + 0.06 * Math.sin(y * 6), y, z * k]; });
const aguaT = () => desenho("tp8-agua", 1, 1, 512, (g) => { g.fillStyle = AGUA; g.fillRect(-0.5, -0.5, 1, 1); risca(g, 26, (i) => { const y = -0.5 + rnd(i), x = rnd(i * 3) - 0.5; g.strokeStyle = i % 3 ? "rgba(214,250,255,0.75)" : "rgba(10,110,176,0.5)"; g.lineWidth = 0.008 + 0.012 * rnd(i * 5); g.moveTo(x, y); g.quadraticCurveTo(x + 0.16, y - 0.05, x + 0.34, y - 0.16); }); });
const RaloV: React.FC<MedoP> = (q) => {
  const { t = 0, ol = [0, 0], ab = 1, br = -0.5, m0 = [-0.85, 1.2, 0.4], m1 = [0.85, 1.5, 0.4], h0 = "punho", h1 = "punho" } = q, corda = (x: number) => Math.sqrt(0.5 ** 2 - x * x);
  return (<Base {...q} traco={0.018}><group rotation={[0, t * 5, 0]}><TM geo={rodaG} c={AGUA} mat={toonM("#ffffff", "body", aguaT())} /></group>
    {([[m0, h0, -1], [m1, h1, 1]] as const).map(([m, h, k]) => <Braco key={k} a={[k * 0.42, 1.25, 0]} c={m} lado={k} cor={AGUA2} pele={AGUA2} h={h} k={1.7} r={[0.11, 0.085]} />)}
    <group position={[0, 1.42, 0.05]}><TM geo={GEO.cyl} c={CROMO} r={[PI / 2, 0, 0]} s={[1.3, 0.24, 1.3]} mk="skin" /><TM geo={GEO.tor} c="#b9c6e4" p={[0, 0, 0.12]} s={[1.24, 1.24, 1.5]} mk="skin" /><mesh geometry={GEO.cyl} material={toonM("#20124a", "skin")} position={[0, 0, 0.125]} rotation={[PI / 2, 0, 0]} scale={[1.06, 0.02, 1.06]} />
      {[-0.32, -0.11, 0.11, 0.32].map((x) => <Seg key={x} a={[x, -corda(x), 0.16]} b={[x, 0.12, 0.16]} r={0.042} c={CROMO} ol={0.8} mk="skin" />)}{[-0.3, -0.08].map((y) => <Seg key={y} a={[-corda(y), y, 0.15]} b={[corda(y), y, 0.15]} r={0.042} c={CROMO} ol={0.8} mk="skin" />)}
      {[-1, 1].map((k) => <Olho key={k} p={[k * 0.24, 0.27, 0.2]} r={0.2} g={ol} ab={ab} br={br} lado={-k} pele="#9fb2dc" />)}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI + t; return <TM key={i} geo={GEO.sphL} c={AGUA2} p={[Math.cos(a) * 0.72, -0.62 + 0.08 * Math.sin(a * 3), 0.3 * Math.sin(a)]} s={0.1 + 0.08 * rnd(i)} ol={0.7} />; })}</group>
    <group position={m1}>{Array.from({ length: 7 }, (_, i) => <TM key={i} geo={GEO.tor} c="#c9d3ea" p={[0.06 * i, 0.2 + 0.1 * i, 0.02]} r={[0, i % 2 ? PI / 2 : 0, 0]} s={[0.09, 0.13, 0.12]} ol={0.6} />)}<TM geo={GEO.cyl} c="#2b2348" p={[0.46, 0.98, 0.02]} r={[0.3, 0, -0.5]} s={[0.34, 0.16, 0.34]} /></group></Base>);
};

// ---------------- 4 · O ELEVADOR: a porta é a boca, os botões são os olhos, o tapete é a língua ----------------
const LAR = "#ff6a35", METAL = "#dfe6f5";
const chapaT = () => desenho("tp8-chapa", 1.6, 2.7, 300, (g) => { g.fillStyle = LAR; g.fillRect(-0.8, -1.35, 1.6, 2.7); g.fillStyle = "rgba(255,190,120,0.5)"; g.fillRect(-0.76, -1.31, 1.52, 0.06); g.strokeStyle = "rgba(150,36,10,0.5)"; g.lineWidth = 0.02; g.strokeRect(-0.7, -1.26, 1.4, 2.5);
  risca(g, 24, (i) => { g.strokeStyle = "rgba(255,220,170,0.4)"; g.lineWidth = 0.007; const x = rnd(i) * 1.5 - 0.75, y = rnd(i * 3) * 2.6 - 1.3; g.moveTo(x, y); g.lineTo(x + 0.1 * rnd(i * 5), y + 0.14); }); });
const ElevadorV: React.FC<MedoP> = (q) => {
  const { ol = [0, 0], ab = 1, br = -0.4, bo = 0.7, m0 = [-1.25, 1.2, 0.4], m1 = [1.25, 1.2, 0.4], h0 = "punho", h1 = "punho" } = q, v = 0.04 + 0.4 * bo, y0 = 1.02, H = 1.5, w = 0.56 - v * 0.62;
  const dente = (x: number, y: number, k: number) => <TM geo={GEO.cone} c="#fffbe8" mk="skin" p={[x, y, 0.62]} r={[k > 0 ? 0 : PI, 0, 0]} s={[0.2, 0.24, 0.1]} ol={0.6} />;
  return (<Base {...q} traco={0.021}><TM geo={GEO.cyl} c="#7d6bd0" p={[0, 2.98, 0]} r={[0, 0, PI / 2]} s={[0.4, 0.16, 0.4]} /><Seg a={[0.0, 3.1, 0]} b={[0.05, 5.2, -0.1]} r={0.035} c="#56508a" />
    {([[m0, h0, -1], [m1, h1, 1]] as const).map(([m, h, k]) => <Braco key={k} a={[k * 0.74, 1.75, 0]} c={m} lado={k} cor="#7a86b4" pele="#ffd9a8" h={h} k={2.3 * (q.km?.[k < 0 ? 0 : 1] ?? 1)} r={[0.075, 0.07]} abre={0.3} />)}
    {[-0.45, 0.45].map((x) => <TM key={x} geo={GEO.sphM} c="#56508a" p={[x, 0.08, 0.2]} s={[0.42, 0.24, 0.62]} />)}
    <Cx s={[1.6, 2.7, 1.1]} p={[0, 1.47, 0]} c={LAR} rd={0.1} mk="body" /><mesh position={[0, 1.47, 0.556]} material={toonM("#ffffff", "body", chapaT())}><planeGeometry args={[1.5, 2.6]} /></mesh>
    <Cx s={[1.26, H + 0.16, 0.06]} p={[0, y0, 0.55]} c={METAL} rd={0.03} mk="skin" /><mesh position={[0, y0, 0.585]} material={toonM("#2a0f3c", "skin")}><planeGeometry args={[1.12, H]} /></mesh>
    <mesh position={[0, y0 - H * 0.36, 0.59]} material={toonM("#ff4668", "body")}><planeGeometry args={[v * 1.5, H * 0.28]} /></mesh>{bo > 0.3 ? <TM geo={GEO.capo} c="#ff4668" p={[0, y0 - H / 2 - 0.02, 0.72]} r={[0.9, 0, 0]} s={[v * 1.4, 0.2, 0.09]} /> : null}
    {[-1, 1].map((k) => <React.Fragment key={k}><Cx s={[w, H, 0.05]} p={[k * (0.56 - w / 2), y0, 0.6]} c="#a9b8dc" rd={0.015} mk="skin" /><Cx s={[0.03, H * 0.8, 0.02]} p={[k * (0.56 - w * 0.5), y0, 0.632]} c="#e9efff" rd={0.008} mk="skin" noOl />
      <TM geo={GEO.cyl} c={METAL} p={[k * 0.37, 2.32, 0.56]} r={[PI / 2, 0, 0]} s={[0.58, 0.08, 0.58]} mk="skin" /><Olho p={[k * 0.37, 2.32, 0.6]} r={0.23} g={ol} ab={ab} br={br} lado={-k} pele="#ffb03a" branco="#fff7c9" /></React.Fragment>)}
    {bo > 0.2 ? [-1, 0, 1].map((i) => <React.Fragment key={i}>{dente(i * v * 0.5, y0 + H / 2 - 0.11, -1)}{i ? dente(i * v * 0.42, y0 - H / 2 + 0.11, 1) : null}</React.Fragment>) : null}</Base>);
};

// ---------------- 5 · OS TRINTA OLHOS: a turma inteira virando a cabeça quando o professor chama o seu nome ----------------
const PINK = "#ef4a9f", PINK2 = "#c92f80", PINK3 = "#ff86c4";
const OlhosV: React.FC<MedoP> = (q) => {
  const { t = 0, ol = [0, 0], ab = 1, br = 0, bo = 0.3, m0 = [-1.05, 0.9, 0.5], m1 = [1.05, 0.9, 0.5], h0 = "aberta", h1 = "aberta" } = q, N = 30;
  return (<Base {...q} traco={0.02}><group position={[0, 1.2 + 0.05 * Math.sin(t * 1.8), 0]}><TM geo={GEO.esf} c={PINK} s={[1.75, 1.6, 1.6]} />
    {Array.from({ length: N }, (_, i) => { const y = 0.98 - (i / (N - 1)) * 1.12, rr = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + 0.4, d = new THREE.Vector3(Math.sin(a) * rr, y, Math.cos(a) * rr); if (d.z < -0.15) d.z = Math.abs(d.z) * 0.9; if (Math.abs(d.x) < 0.42 && d.y < 0.05 && d.z > 0.6) return null; d.normalize();
      const alt = 1.0 + 0.3 * rnd(i * 7) * (d.y > 0.2 ? 1 : 0.35), P: V3 = [d.x * 0.88 * alt, d.y * 0.8 * alt, d.z * 0.8 * alt];
      return <React.Fragment key={i}><Seg a={[d.x * 0.8, d.y * 0.74, d.z * 0.72]} b={P} r={0.05} c={PINK2} /><Olho p={P} r={0.13 + 0.07 * rnd(i * 3)} g={[ol[0] - d.x * 0.8, ol[1] - d.y * 0.7]} ab={ab * (0.85 + 0.35 * rnd(i * 11))} br={br} lado={d.x > 0 ? -1 : 1} pele={PINK3} pu={0.85} /></React.Fragment>; })}
    <Boca p={[0, -0.36, 0.72]} w={0.5} h={0.1 + 0.36 * bo} dentes={5} z={0.16} rot={[0.35, 0, 0]} /></group>
    {([[m0, h0, -1], [m1, h1, 1]] as const).map(([m, h, k]) => <Braco key={k} a={[k * 0.72, 0.9, 0.1]} c={m} lado={k} cor={PINK2} pele={PINK3} h={h} k={1.9} r={[0.1, 0.085]} />)}</Base>);
};

// ---------------- 6 · A ARANHA: oito patas, oito chinelos, nenhum par ----------------
const CHIN = ["#ff5f7d", "#ffd04a", "#3d6cf5", "#ff8f3d", "#38c0a8", "#c76bff", "#ffffff", "#e2352f"];
const Pata: React.FC<{ a: V3; c: V3; k: number; cor: string; alt?: number }> = ({ a, c, k, cor, alt = 0.75 }) => { const tb = useTubo(16, 12), A = V(a), C = V(c), M = A.clone().lerp(C, 0.52).add(new THREE.Vector3(k * 0.12, alt, 0)); tb.set(dobra(A, M, C, 16, 0.36), (u) => [mix(0.075, 0.045, u), mix(0.075, 0.045, u)], new THREE.Vector3(0, 0, 1));
  return <><TM geo={tb.g} c="#5f9b12" /><group position={c} rotation={[0, k * 0.5, 0]}><TM geo={GEO.capo} c={cor} p={[0, -0.02, 0.07]} r={[PI / 2, 0, 0]} s={[0.17, 0.13, 0.05]} />{[-1, 1].map((i) => <Seg key={i} a={[i * 0.06, 0, 0.05]} b={[0, 0.06, 0.13]} r={0.014} c={INK} noOl />)}</group></>; };
const AranhaV: React.FC<MedoP> = (q) => {
  const { t = 0, ol = [0, 0], ab = 1, br = -0.3, bo = 0.4 } = q, y = 0.85 + 0.03 * Math.sin(t * 5);
  return (<Base {...q} traco={0.017}><TM geo={GEO.sph} c="#7cbf1c" p={[0, y + 0.22, -0.55]} s={[1.0, 0.95, 1.05]} /><TM geo={GEO.sph} c="#a5e22e" p={[0, y, 0.05]} s={[0.92, 0.8, 0.82]} />
    {[-1, 1].flatMap((k) => [0, 1, 2, 3].map((i) => <Pata key={`${k}${i}`} a={[k * 0.36, y - 0.04, 0.2 - 0.16 * i]} c={[k * (0.8 + 0.16 * Math.sin(i * 1.4 + 0.5)), 0.06 + 0.07 * Math.max(0, Math.sin(t * 7 + i * 1.9 + k)), 0.72 - 0.42 * i]} k={k} cor={CHIN[i + (k > 0 ? 4 : 0)]} />))}
    {([[-0.17, 0.08, 0.17], [0.17, 0.08, 0.17], [-0.37, 0.2, 0.095], [0.37, 0.2, 0.095]] as const).map(([x, dy, r], i) => <Olho key={i} p={[x, y + dy, 0.05 + 0.41 * Math.sqrt(1 - (x / 0.5) ** 2)]} r={r} g={ol} ab={ab} br={br} lado={x > 0 ? -1 : 1} pele="#cdf56a" rot={[0, x * 1.4, 0]} />)}
    <Boca p={[0, y - 0.18, 0.41]} w={0.34} h={0.08 + 0.2 * bo} dentes={2} z={0.1} rot={[0.3, 0, 0]} /></Base>);
};

// ---------------- as cascas: com a chave da arte 2, o mesmo medo feito de matéria (`medos-arte*.tsx`) ----------------
export const Trovao: typeof TrovaoV = (q) => (arte2() ? <Trovao2 {...q} /> : <TrovaoV {...q} />);
export const Ralo: typeof RaloV = (q) => (arte2() ? <Ralo2 {...q} /> : <RaloV {...q} />);
export const Elevador: typeof ElevadorV = (q) => (arte2() ? <Elevador2 {...q} /> : <ElevadorV {...q} />);
export const Olhos: typeof OlhosV = (q) => (arte2() ? <Olhos2 {...q} /> : <OlhosV {...q} />);
export const Aranha: typeof AranhaV = (q) => (arte2() ? <Aranha2 {...q} /> : <AranhaV {...q} />);
