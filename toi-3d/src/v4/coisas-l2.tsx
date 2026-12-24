// Lote 2 · gente e objetos da cozinha: a avó, a Lia de pijama, o Hajrudin, o retrato, o café da manhã. Não conhece o lugar (quem conhece é lugar-cozinha).
import React from "react";
import * as THREE from "three";
import { G, ell as ell0, rrect as rrect0, txt } from "../paint";
import { Def, Pose, solve, viva } from "./atuar";
import { GIL, LIA, NORA } from "./elenco";
import { Vivo } from "./palco";
import { GEO, INK, Seg, TM, Traco, desenho, dobra, toonM, useTubo } from "./malha";
import { Cx } from "./mundo";
import { emis } from "./coisas";
import { PI, V3, add3, cl, mix, nrm3, rnd, sm, sub3 } from "./num";
import { arte2 } from "../pecas/arte";
import { ColherNova } from "../pecas/comida/talher";
import { JarraNova, TigelaNova } from "../pecas/comida/servir";

/** as formas de paint não abrem caminho; estas abrem (uma forma por vez) */
export const ell = (g: G, ...a: [number, number, number, number, number?]) => { g.beginPath(); ell0(g, ...a); };
export const rrect = (g: G, ...a: [number, number, number, number, number]) => { g.beginPath(); rrect0(g, ...a); };
/** contorno que nunca passa de `v` (m): objeto pequeno não vira mancha quando a câmera chega perto */
export const Fino: React.FC<{ v: number; children: React.ReactNode }> = ({ v, children }) => <Traco.Provider value={Math.min(v, React.useContext(Traco))}>{children}</Traco.Provider>;
type J = ReturnType<typeof solve>;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const lathe = (pts: [number, number][], n = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
export const once = <T,>(f: () => T) => { let v: T | undefined; return () => (v ??= f()); };

// ---------------- roupa que anda com o corpo ----------------
/** boneco com roupa presa ao corpo: `corpo(j, p)` recebe as juntas já com respiração, no espaço do boneco */
export type GenteP = React.ComponentProps<typeof Vivo> & { corpo?: (j: J, p: Pose) => React.ReactNode };
export const Gente: React.FC<GenteP> = ({ corpo, ...r }) => {
  const s = r.at(r.t), p = viva(s.p, r.t, r.seed ?? 0, r.vida ?? 1), j = solve(r.d, p, s.w), k = s.w.k ?? r.d.k;
  return <><Vivo {...r} />{corpo ? <Traco.Provider value={0.0195 * k * (r.ol ?? 1)}><group matrixAutoUpdate={false} matrix={j.root}>{corpo(j, p)}</group></Traco.Provider> : null}</>;
};
/** saia: da cintura até a barra (`bainha` 0 = joelho, 1 = tornozelo); dobra junto quando a pessoa senta. Textura com a frente em x = 0 */
export const Saia: React.FC<{ d: Def; j: J; c?: string; map?: THREE.Texture; bainha?: number; larg?: number; bal?: [number, number]; cai?: number }> = ({ d, j, c = "#ffffff", map, bainha = 0.72, larg = 0.5, bal = [0, 0], cai = 0 }) => {
  const tb = useTubo(9, 32); tb.c0 = 0;
  const cint = j.pel.clone().addScaledVector(V(0, 1, 0).applyQuaternion(j.qp), 0.22 * d.torso), jo = j.kne[0].clone().add(j.kne[1]).multiplyScalar(0.5), to = j.ank[0].clone().add(j.ank[1]).multiplyScalar(0.5), barra = (bainha < 0 ? jo.clone().lerp(cint, -bainha) : jo.clone()).add(to.clone().sub(jo).normalize().lerp(V(0, -1, 0), cai).normalize().multiplyScalar(Math.max(0, bainha) * to.distanceTo(jo))).add(V(bal[0], 0, bal[1])); // `bainha` < 0 = para antes do joelho; `cai` 1 = a barra pende sempre para baixo (saia curta: a canela dobrada virava a barra e abria a saia)
  const abre = Math.min(0.22, j.ank[0].distanceTo(j.ank[1]) * 0.3), rB = larg + abre * 0.5, rC = 0.4 * d.girth;
  const g = tb.set(dobra(barra, jo, cint, 9, 0.45), (u) => { const r = mix(rC, rB, (1 - u) ** 1.25); return [r, r * mix(d.depth, 0.88, 1 - u)]; }, V(0, 0, -1));
  return <TM geo={g} c={c} map={map} />;
};
const pontinhos = (g: G, c: string, sx: number, passo = 0.13, r = 0.017) => { g.fillStyle = c; for (let i = -9; i <= 9; i++) for (let j = -5; j <= 5; j++) { ell(g, (i + (j % 2 ? 0.5 : 0)) * passo * sx, j * passo * 0.8, r * sx, r); g.fill(); } };

// ---------------- a avó ----------------
export const AVO: Def = { ...NORA, id: "avo", k: 0.53, leg: 0.44, torso: 0.8, sh: 0.3, arm: 0.82, aR: 0.088, lR: 0.088, girth: 1.04, depth: 0.84, hair: "nenhum" as any, glasses: undefined, top: "#c8434f", topD: "#8f2438", legs: "#d9a98c", shoe: "#6fa3f0", shoeD: "#3d6cc4", face: { ...NORA.face, rx: 0.064, ry: 0.098, th: 0.32, ey: 0.045, my: 0.262, bags: 0.2, brow: "#8b90ad", lashes: false } };
const avental = (g: G, pol: [number, number][], bolso?: [number, number, number, number], av = "#fff3d8") => {
  g.fillStyle = av; g.strokeStyle = INK; g.lineWidth = 0.013; g.lineJoin = "round"; g.beginPath(); pol.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke();
  if (bolso) { g.fillStyle = "#ffe3a8"; rrect(g, ...bolso, 0.03); g.fill(); g.stroke(); }
};
const roupaAvo = (id: string, top: string, bola: string, esc: string, fundo: string, flor: string, av = "#fff3d8") => {
  for (const q of [640, 256]) desenho(`roupa-${id}-${top}`, 2, 1, q, (g) => {
    g.fillStyle = top; g.fillRect(-1, -0.5, 2, 1); pontinhos(g, bola, 1); avental(g, [[-0.19, -0.2], [0.19, -0.2], [0.23, 0.1], [0.36, 0.2], [0.36, 0.5], [-0.36, 0.5], [-0.36, 0.2], [-0.23, 0.1]], undefined, av);
    g.strokeStyle = av; g.lineWidth = 0.06; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.155, -0.18); g.lineTo(s * 0.13, -0.5); g.stroke(); }
    g.fillStyle = flor; for (const a of [0, 1, 2, 3, 4]) { ell(g, 0.045 * Math.cos(a * 1.257), 0.02 + 0.045 * Math.sin(a * 1.257), 0.03, 0.03); g.fill(); } g.fillStyle = "#ffd23f"; ell(g, 0, 0.02, 0.024, 0.024); g.fill(); // flor bordada
  });
  return desenho(`saia-${id}`, 2, 1, 640, (g) => {
    g.fillStyle = top; g.fillRect(-1, -0.5, 2, 1); pontinhos(g, bola, 0.62); g.fillStyle = esc; g.fillRect(-1, 0.285, 2, 0.05); g.fillStyle = fundo; g.fillRect(-1, 0.4, 2, 0.1);
    avental(g, [[-0.27, -0.5], [0.27, -0.5], [0.3, 0.14], [0.24, 0.22], [-0.24, 0.22], [-0.3, 0.14]], [0.03, -0.16, 0.17, 0.2], av);
    g.fillStyle = flor; for (let i = -7; i <= 7; i++) { ell(g, i * 0.036, 0.2, 0.013, 0.02); g.fill(); }
  });
};
const saiaAvo = roupaAvo(AVO.id, AVO.top, "#ffd9d2", "#8f2438", "#5e1526", "#e58a94"), saiaRet = roupaAvo("avo-ret", "#a87850", "#c9a57a", "#7a5232", "#5a3a22", "#b9803f", "#f6e6c4");
const DOMO_AVO = new THREE.SphereGeometry(0.532, 80, 40, 0, PI * 2, 0, 1.4), FIO_AVO = new THREE.TorusGeometry(0.534, 0.007, 6, 48, 1.15), ARO = new THREE.TorusGeometry(0.5, 0.062, 14, 64);
const conta = (s: number, u: number, y: number): V3 => [s * mix(0.545, 0.34, u * u), y - 0.02 - 0.42 * Math.sin(u * 1.4), mix(0.1, -0.2, u)];
/** cabelo com coque, óculos de cordinha (entra em `cabeca`); `oculos` desce o aro no nariz (0 no lugar, 1 na ponta) */
export const CabecaAvo: React.FC<{ oculos?: number; c?: string; d?: string; aro?: string; cc?: [string, string] }> = ({ oculos = 0, c = "#c3c6da", d = "#8b90b3", aro = "#2f6fc9", cc = ["#ffd23f", "#ff7f6a"] }) => {
  const ex = 0.5 * Math.sin(0.32), ez = 0.5 * Math.cos(0.32) + 0.04, y = -0.055 - oculos * 0.07;
  return (<><TM geo={DOMO_AVO} c={c} r={[-0.44, 0, 0]} p={[0, 0.012, -0.01]} /><TM geo={GEO.esf} c={c} p={[0, -0.03, -0.085]} s={[1.075, 0.98, 0.98]} />
    {[-1, 1].map((s) => <TM key={s} geo={GEO.sphM} c={c} p={[s * 0.255, 0.335, 0.325]} s={[0.4, 0.2, 0.17]} r={[-0.55, 0, -s * 0.52]} ol={0.8} />)}
    {[-0.62, -0.2, 0.24, 0.66].map((a, i) => <mesh key={i} geometry={FIO_AVO} material={toonM(d)} position={[0, 0.012, -0.012]} rotation={[0, PI / 2 + a, 0.42]} />)}
    <TM geo={GEO.sph} c={c} p={[0, 0.6, -0.17]} s={[0.42, 0.37, 0.42]} /><TM geo={GEO.tor} c={cc[1]} p={[0, 0.475, -0.14]} r={[PI / 2 - 0.2, 0, 0]} s={[0.29, 0.29, 0.5]} ol={0.8} />
    <mesh geometry={FIO_AVO} material={toonM(d)} position={[0, 0.6, -0.17]} rotation={[0.3, 0.5, 0.3]} scale={0.405} /><mesh geometry={FIO_AVO} material={toonM(d)} position={[0, 0.6, -0.17]} rotation={[-0.2, -0.7, 1.4]} scale={0.405} />
    {[-1, 1].map((s) => <group key={s}><TM geo={ARO} c={aro} p={[s * ex, y, ez]} r={[0, s * 0.3, 0]} s={0.285} ol={0.55} />
      <Seg a={[s * (ex + 0.135), y + 0.01, ez - 0.05]} b={[s * 0.525, y + 0.05, 0.06]} r={0.011} c={aro} ol={0.5} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <React.Fragment key={i}><TM geo={GEO.sphL} c={cc[(i + 1) % 2]} p={conta(s, i / 6, y)} s={0.044} ol={0.45} />{i ? <Seg a={conta(s, (i - 1) / 6, y)} b={conta(s, i / 6, y)} r={0.009} c={d} noOl /> : null}</React.Fragment>)}</group>)}
    <Seg a={[-0.045, y + 0.01, ez + 0.012]} b={[0.045, y + 0.01, ez + 0.012]} r={0.013} c={aro} ol={0.5} /></>);
};
const Pantufa: React.FC<{ c?: string }> = ({ c = "#6fa3f0" }) => (<><TM geo={GEO.sph} c={c} p={[0, -0.01, 0.08]} s={[0.27, 0.21, 0.43]} /><TM geo={GEO.sph} c="#f7ecd6" p={[0, -0.075, 0.085]} s={[0.29, 0.07, 0.46]} ol={0.8} /><TM geo={GEO.sphM} c="#ffffff" p={[0, 0.095, 0.17]} s={0.13} ol={0.8} /></>);
const PANTUFAS: [React.ReactNode, React.ReactNode] = [<Pantufa key={0} />, <Pantufa key={1} />], PANTUFAS_R: [React.ReactNode, React.ReactNode] = [<Pantufa key={0} c="#7a5232" />, <Pantufa key={1} c="#7a5232" />];
const fitaT = desenho("fita-tracos", 0.4, 4, 256, (g) => { g.fillStyle = "#ffd23f"; g.fillRect(-0.2, -2, 0.4, 4); g.fillStyle = "#3a2550"; for (let i = 0; i < 64; i++) { const y = -2 + i / 16, l = i % 5 ? 0.07 : 0.16; g.fillRect(0.0 - l / 2 + 0.05, y, l, 0.014); g.fillRect(-0.2, y, l * 0.5, 0.014); } });
/** fita métrica amarela no pescoço: duas pontas na frente do peito. `puxa` = ponta direita esticada até este ponto (espaço do boneco) */
export const FitaPescoco: React.FC<{ j: J; bal?: number; c?: string; puxa?: V3 }> = ({ j, bal = 0, puxa }) => {
  const tb = useTubo(17, 10); tb.c0 = 0.2; tb.c1 = 0.2; const P = (x: number, y: number, z: number) => V(x, y, z).applyQuaternion(j.qc).add(j.neck);
  const lado = (s: number) => [P(s * 0.175 + bal * 0.12, -0.66, 0.37), P(s * 0.172 + bal * 0.08, -0.55, 0.37), P(s * 0.17 + bal * 0.04, -0.44, 0.355), P(s * 0.165, -0.33, 0.335), P(s * 0.16, -0.22, 0.29), P(s * 0.155, -0.12, 0.215), P(s * 0.15, -0.055, 0.1), P(s * 0.12, -0.035, -0.06)];
  const esq = lado(-1), dir = lado(1).reverse(); if (puxa) { const a = dir[3], b = V(...puxa); for (let i = 4; i < 8; i++) dir[i] = a.clone().lerp(b, (i - 3) / 4); }
  const g = tb.set([...esq, P(0, -0.03, -0.15), ...dir], () => [0.042, 0.011], V(0, 0, 1).applyQuaternion(j.qc));
  return <TM geo={g} c="#ffffff" map={fitaT} ol={0.7} />;
};
export type AvoP = Omit<GenteP, "d" | "corpo" | "oculos"> & { d?: Def; oculos?: number; bal?: number; semFita?: boolean; puxa?: (j: J) => V3 | undefined };
export const Avo: React.FC<AvoP> = ({ d, oculos, bal, semFita, puxa, ...r }) => <Gente {...r} d={d ?? AVO} pes={d?.pessoa?.Pe ? undefined : PANTUFAS} cabeca={<>{<CabecaAvo oculos={oculos} />}{r.cabeca}</>} corpo={(j) => <><Saia d={d ?? AVO} j={j} map={saiaAvo} bainha={0.6} larg={0.46} />{semFita ? null : <FitaPescoco j={j} bal={bal} puxa={puxa?.(j)} />}</>} />;

/** ponta da fita vista na escala de 2 cm: `de` em cima, `ate` embaixo (mundo) */
const fitaG = once(() => desenho("fita-grande", 0.25, 2, 900, (g) => { g.fillStyle = "#ffd23f"; g.fillRect(-0.125, -1, 0.25, 2); g.fillStyle = "#3a2550"; for (let i = 0; i < 50; i++) { const y = 0.96 - i * 0.04, l = i % 5 ? 0.045 : 0.085; g.fillRect(-0.125, y, l, 0.005); } for (let i = 0; i < 10; i++) txt(g, String(i + 1), 0.045, 0.94 - i * 0.2 - 0.09, 0.075, { color: "#3a2550" }); g.fillStyle = "#b9c0d4"; g.fillRect(-0.125, 0.94, 0.25, 0.06); g.strokeStyle = INK; g.lineWidth = 0.006; g.strokeRect(-0.125, 0.94, 0.25, 0.06); }));
export const FitaCaida: React.FC<{ pts: V3[]; larg?: number; cam: V3 }> = ({ pts, larg = 0.016, cam }) => { const n = 9, tb = useTubo(n, 10); tb.c0 = 0.1; tb.c1 = 0.1; const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), q = Array.from({ length: n }, (_, i) => c.getPoint(1 - i / (n - 1))); return <Fino v={larg * 0.02}><TM geo={tb.set(q, () => [larg / 2, larg * 0.05], V(...cam).sub(q[0]).normalize())} c="#ffffff" map={fitaG()} /></Fino>; };

// ---------------- a Lia desta cozinha ----------------
/** pijama azul de bolinhas (o mesmo da cena 4), braço comprido o bastante para alcançar os coques */
export const LIAP: Def = { ...LIA, id: "lia-pj", top: "#8fd3ff", topD: "#5fb0ea", legs: "#8fd3ff", shoe: "#ff9ac0", shoeD: "#ff7fae", paint: "bolinhas", arm: 0.86, maoMin: 0.36 };

// ---------------- o retrato ----------------
const SEP = { skin: "#f6e3c0", ink: INK };
const AVO_R: Def = { ...AVO, id: "avo-ret", ...SEP, top: "#a87850", topD: "#7a5232", legs: "#c9a57a", shoe: "#7a5232", shoeD: "#5a3a22", face: { ...AVO.face, wr: false, bags: 0, lashes: true, brow: "#6b472c" } };
const AVO_H: Def = { ...GIL, id: "avoh-ret", ...SEP, k: 0.5, leg: 0.42, torso: 0.86, girth: 1.1, neck: 0, arm: 0.8, top: "#8a6242", topD: "#5e4029", legs: "#6e4d33", shoe: "#4a3120", shoeD: "#33200f", kind: "jacket", hair: "topo", hairC: "#6b472c", hairD: "#4a3120", glasses: undefined, paint: "liso", face: { ...GIL.face, stache: "#5e3d26", brow: "#5e3d26", wr: false, bags: 0, nose: 0 } };
const retF = desenho("ret-fundo", 0.6, 0.76, 900, (g) => { const gr = g.createRadialGradient(0, -0.1, 0.05, 0, 0, 0.5); gr.addColorStop(0, "#f3dcae"); gr.addColorStop(1, "#c79a62"); g.fillStyle = gr; g.fillRect(-0.3, -0.38, 0.6, 0.76); g.fillStyle = "#a87a48"; g.fillRect(-0.3, 0.2, 0.6, 0.18); g.fillStyle = "#e8c48c"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.3, -0.38); g.quadraticCurveTo(s * 0.12, -0.16, s * 0.24, 0.12); g.lineTo(s * 0.3, 0.12); g.fill(); } });
/** retrato 0,30 × 0,38 na parede: a avó e um senhor de bigode, peito estufado, da altura dela… em cima de um caixote de laranja */
export const Retrato: React.FC<{ p: V3; poses: [Pose, Pose]; cam: V3; t: number; q?: number; giro?: number }> = ({ p, poses, cam, t, q = 256, giro = 0 }) => (<group position={p} rotation={[0, 0, giro]}><Traco.Provider value={0.0045}>
  <Cx s={[0.34, 0.42, 0.03]} c="#b9803f" rd={0.012} p={[0, 0, 0.012]} /><mesh position={[0, 0, 0.0285]}><planeGeometry args={[0.285, 0.365]} /><meshBasicMaterial map={retF} /></mesh>
  {[[0, 0.197, 0.33, 0.03], [0, -0.197, 0.33, 0.03]].map(([x, y, w], i) => <Cx key={i} s={[w, 0.026, 0.05]} c="#e0a24e" rd={0.01} p={[x, y, 0.032]} />)}{[-1, 1].map((s) => <Cx key={s} s={[0.026, 0.42, 0.05]} c="#e0a24e" rd={0.01} p={[s * 0.157, 0, 0.032]} />)}
  <group position={[0.066, -0.142, 0.05]}><Cx s={[0.115, 0.052, 0.024]} c="#e8963c" rd={0.004} /><mesh position={[0, 0.006, 0.0128]}><planeGeometry args={[0.1, 0.008]} /><meshBasicMaterial color="#8a4f1c" /></mesh><mesh position={[0, -0.012, 0.0128]}><planeGeometry args={[0.1, 0.006]} /><meshBasicMaterial color="#8a4f1c" /></mesh>{[-0.034, 0, 0.034].map((x, i) => <TM key={i} geo={GEO.sphL} c="#ff8a1f" p={[x, 0.029, 0.004]} s={[0.028, 0.028, 0.018]} ol={0.6} />)}</group>
  <group position={[0, 0, 0.047]} scale={[1, 1, 0.2]}><Gente d={AVO_R} at={() => ({ p: poses[0], w: { pos: [-0.07, -0.168, 0], k: 0.112, ry: 0.12 } })} t={t} t0={t} cam={cam} q={q} seed={3} vida={0} pes={PANTUFAS_R} cabeca={<CabecaAvo c="#8a6242" d="#5e4029" aro="#4a3120" cc={["#c9a57a", "#a87850"]} />} corpo={(j) => <Saia d={AVO_R} j={j} map={saiaRet} bainha={0.6} larg={0.46} />} />
    <Vivo d={AVO_H} at={() => ({ p: poses[1], w: { pos: [0.066, -0.114, 0], k: 0.1, ry: -0.12 } })} t={t} t0={t} cam={cam} q={q} seed={4} vida={0} /></group>
</Traco.Provider></group>);

// ---------------- café da manhã ----------------
const anelT = desenho("anel-cereal", 2, 1, 512, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 1); for (let i = 0; i < 150; i++) { const x = rnd(i) * 2 - 1, y = rnd(i + 400) - 0.5, r = 0.008 + 0.016 * rnd(i + 90); g.fillStyle = i % 3 ? "rgba(120,60,20,.32)" : "rgba(255,255,255,.9)"; ell(g, x, y, r * 0.6, r); g.fill(); } });
export const COR_ANEL = ["#f2a33c", "#ff7f5a", "#ffc83a", "#e98a3a", "#ff9db0"];
const ANEL = new THREE.TorusGeometry(0.5, 0.2, 20, 56);
/** anel de cereal: `s` = diâmetro do eixo (0,0143 = 2 cm de fora a fora); `mordida` 0..1 */
export const Anel: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number; c?: string; ol?: number }> = ({ p, r, q, s = 0.0143, c = "#f2a33c", ol }) => <Fino v={0.03 * s}><TM geo={ANEL} c={c} map={anelT} p={p} r={r} q={q} s={s} ol={ol} rs /></Fino>;
const mord = new Map<number, [THREE.BufferGeometry, THREE.BufferGeometry]>();
/** o anel-boia mordido na beirada (−y local): casca com três dentadas + miolo claro */
const anelMordido = (m: number) => {
  const k = Math.round(m * 6) / 6; let r = mord.get(k); if (r) return r;
  const g = new THREE.TorusGeometry(0.5, 0.2, 28, 160), P = g.attributes.position as THREE.BufferAttribute, ix = g.index!, foi: boolean[] = [];
  const borda = (x: number) => { let f = -9; for (const [ax, ay, rr] of [[-0.2, -0.64, 0.15], [0.01, -0.61, 0.16], [0.21, -0.65, 0.14]]) { const d = (rr * k) ** 2 - (x - ax) ** 2; if (d > 0) f = Math.max(f, ay + Math.sqrt(d)); } return f; };
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), f = borda(x); foi[i] = y < f; if (foi[i]) { const d = Math.hypot(x, f) - 0.5, h = Math.sqrt(Math.max(0, 0.04 - d * d)); P.setXYZ(i, x, f, h * (z / 0.2)); } }
  const a: number[] = [], b: number[] = []; for (let i = 0; i < ix.count; i += 3) { const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; (t.every((v) => foi[v]) ? b : a).push(...t); }
  const parte = (id: number[]) => { const o = new THREE.BufferGeometry(); o.setAttribute("position", P); o.setAttribute("uv", g.attributes.uv); o.setIndex(id); const l = o.toNonIndexed(); l.computeVertexNormals(); return l; };
  const casca = new THREE.BufferGeometry(); casca.setAttribute("position", P); casca.setAttribute("uv", g.attributes.uv); casca.setAttribute("normal", g.attributes.normal); casca.setIndex(a);
  r = [casca, parte(b)]; mord.set(k, r); return r;
};
export const AnelMordido: React.FC<{ p: V3; q?: THREE.Quaternion; r?: V3; s?: number; c?: string; m: number }> = ({ p, q, r, s = 0.0143, c = "#ff8a3c", m }) => <Fino v={0.03 * s}>{m > 0 ? <group position={p} quaternion={q} rotation={r} scale={s}><TM geo={anelMordido(m)[0]} c={c} map={anelT} rs /><TM geo={anelMordido(m)[1]} c="#ffe9b8" mk="soft" noOl rs /></group> : <TM geo={ANEL} c={c} map={anelT} p={p} q={q} r={r} s={s} rs />}</Fino>;

const TIG_B = lathe([[0.0699, 0.0445], [0.0733, 0.0565]], 64);
const TIG_F = lathe([[0.001, 0.0], [0.03, 0.0], [0.033, 0.004], [0.033, 0.008], [0.052, 0.018], [0.068, 0.04], [0.0755, 0.066], [0.0755, 0.07], [0.0725, 0.0705], [0.071, 0.066]], 64), TIG_D = lathe([[0.0722, 0.069], [0.064, 0.036], [0.048, 0.018], [0.02, 0.0125], [0.001, 0.012]], 64), DISCO = new THREE.CircleGeometry(1, 72);
/** tigela (Ø 15 cm × 7 cm). `leite` = altura do leite (m, 0 = vazia; cheia ≈ 0,052); `aneis` boiando; `onda` = tempos (s) desde cada pancada */
export const RLEITE = (y: number) => mix(0.045, 0.0705, sm(0.012, 0.066, y));
const TigelaV: React.FC<{ p: V3; c: string; faixa?: string; leite?: number; aneis?: number; seed?: number; ondas?: number[]; s?: number; t?: number; semAneis?: number[] }> = ({ p, c, faixa = "#ffffff", leite = 0, aneis = 0, seed = 1, ondas = [], s = 1, t = 0, semAneis = [] }) => { const R = RLEITE(leite);
  return (<Fino v={0.0042 * s}><group position={p} scale={s}><TM geo={TIG_F} c={c} rs /><mesh geometry={TIG_D} material={toonM("#fff8ea", "soft")} receiveShadow /><mesh geometry={TIG_B} material={toonM(faixa)} /><TM geo={GEO.torF} c="#fff8ea" p={[0, 0.0702, 0]} r={[PI / 2, 0, 0]} s={[0.148, 0.148, 0.06]} ol={0.6} />
    {leite > 0 ? <group position={[0, leite, 0]}><mesh geometry={DISCO} rotation={[-PI / 2, 0, 0]} scale={R} material={toonM("#ffffff", "skin")} receiveShadow /><mesh geometry={GEO.torF} rotation={[PI / 2, 0, 0]} scale={[R * 1.94, R * 1.94, 0.02]} material={toonM("#cfe2fb", "skin")} />
      {ondas.map((u, i) => (u > 0 && u < 0.9 ? <mesh key={i} geometry={GEO.torF} rotation={[PI / 2, 0, 0]} scale={[R * 2 * cl(0.12 + u * 1.15, 0, 0.97), R * 2 * cl(0.12 + u * 1.15, 0, 0.97), 0.07 * (1 - u / 0.9)]} material={toonM("#c3daf8", "skin")} /> : null))}</group> : null}
    {Array.from({ length: aneis }, (_, i) => { if (semAneis.includes(i)) return null; const a = i * 2.4 + seed, r = 0.013 + 0.046 * Math.sqrt(rnd(i + seed * 7)), y = Math.max(leite, 0.016) + 0.0012 + 0.0006 * Math.sin(t * 2.1 + i) + (leite > 0 ? 0 : rnd(i + 5) * 0.012); return <Anel key={i} p={[Math.cos(a) * r, y, Math.sin(a) * r]} r={[PI / 2 + (rnd(i) - 0.5) * 0.5, (rnd(i + 3) - 0.5) * 0.5, 0]} c={COR_ANEL[i % 5]} ol={0.6} />; })}</group></Fino>); };
export const Tigela: typeof TigelaV = (x) => (arte2() ? <TigelaNova {...x} /> : <TigelaV {...x} />);
/** coroa de leite da queda: `u` 0..1 (sobe e some em 6 quadros) */
export const CoroaLeite: React.FC<{ p: V3; u: number; s?: number }> = ({ p, u, s = 0.02 }) => { if (u <= 0 || u >= 1) return null; const h = Math.sin(PI * Math.min(1, u * 1.15)) , a = 0.6 + u * 0.7; return (<Fino v={0.08 * s}><group position={p} scale={s}>{Array.from({ length: 11 }, (_, i) => { const g = (i / 11) * PI * 2, hh = h * (0.75 + 0.5 * rnd(i + 11)); return (<group key={i} rotation={[0, -g, 0]}><TM geo={GEO.mecha} c="#ffffff" mk="skin" p={[a + hh * 0.14, hh * 0.42, 0]} r={[0, 0, -0.32]} s={[0.36, Math.max(0.02, hh), 0.36]} ol={0.8} /><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[a + 0.2 + u * 0.75 * (0.7 + rnd(i)), hh * 1.15 + 0.2 * Math.sin(PI * u), 0]} s={0.17 * (1 - u * 0.5)} ol={0.8} /></group>); })}</group></Fino>); };

/** perfil de torno sem quina */
export const liso = (pts: [number, number][], m = 5) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, "centripetal").getPoints(pts.length * m).map((q) => [Math.max(0.001, q.x), q.y] as [number, number]);
const COL_C = lathe(liso([[0.001, -0.5], [0.2, -0.47], [0.36, -0.36], [0.46, -0.18], [0.5, 0], [0.475, 0.02], [0.44, -0.14], [0.33, -0.3], [0.18, -0.4], [0.001, -0.43]]), 96);
/** colher: a concha centrada na origem (Ø 3,6 × 5 cm, borda em y = 0), cabo indo para −x. `leite` 0..1 enche a concha */
const ColherV: React.FC<{ p?: V3; r?: V3; s?: number; leite?: number; cabo?: number; c?: string }> = ({ p, r, s = 1, leite = 0, cabo = 0.13, c = "#cdd8ee" }) => { const tb = useTubo(9, 12); tb.c0 = 0.4;
  const g = tb.set(Array.from({ length: 9 }, (_, i) => { const u = i / 8; return V(-0.023 - cabo * u, 0.0005 + 0.018 * Math.sin(Math.min(1, u * 1.5) * PI * 0.5) - 0.008 * u * u, 0); }), (u) => [mix(0.0048, 0.0072, u * u), 0.0021], V(0, 1, 0));
  return (<Fino v={0.0026 * s}><group position={p} rotation={r} scale={s}><TM geo={COL_C} c={c} s={[0.052, 0.022, 0.037]} mk="body" rs /><TM geo={g} c={c} />{leite > 0 ? <mesh geometry={DISCO} rotation={[-PI / 2, 0, 0]} position={[0, mix(-0.006, -0.0006, leite), 0]} scale={[mix(0.018, 0.0245, leite), mix(0.012, 0.0173, leite), 1]} material={toonM("#ffffff", "skin")} receiveShadow /> : null}</group></Fino>); };
/** arte 2: `src/pecas/comida/talher.tsx` */
export const Colher: typeof ColherV = (x) => (arte2() ? <ColherNova p={x.p} r={x.r} s={x.s} leite={x.leite} cabo={x.cabo} /> : <ColherV {...x} />);
const paoT = desenho("pao", 1, 1, 400, (g) => { g.fillStyle = "#f6c878"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(200,130,50,.4)"; for (let i = 0; i < 60; i++) { ell(g, rnd(i) - 0.5, rnd(i + 60) - 0.5, 0.008 + 0.018 * rnd(i + 7), 0.008 + 0.012 * rnd(i + 9)); g.fill(); } g.fillStyle = "#ffe08a"; g.beginPath(); g.ellipse(0.02, 0.0, 0.27, 0.22, 0.3, 0, 7); g.fill(); });
/** torrada 10 cm; `mord` = mordidas no canto */
export const Torrada: React.FC<{ p?: V3; r?: V3; s?: number; mord?: number }> = ({ p, r, s = 1, mord = 0 }) => (<Fino v={0.0028 * s}><group position={p} rotation={r} scale={s}><Cx s={[0.1, 0.1, 0.015]} c="#b8692a" rd={0.007} /><mesh position={[0, 0, 0.0078]}><planeGeometry args={[0.086, 0.086]} /><meshToonMaterial map={paoT} gradientMap={toonM("#ffffff", "soft").gradientMap} /></mesh>{[0, 1, 2].slice(0, mord).map((i) => <TM key={i} geo={GEO.sphM} c="#fff3da" p={[0.03 + i * 0.016 - (i === 2 ? 0.03 : 0), 0.05 - i * 0.012, 0]} s={[0.03, 0.03, 0.017]} noOl />)}</group></Fino>);
const cxT = desenho("cereal-caixa", 0.8, 1.2, 500, (g) => { g.fillStyle = "#18a79a"; g.fillRect(-0.4, -0.6, 0.8, 1.2); g.fillStyle = "#ffd23f"; g.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * PI * 2, r = i % 2 ? 0.27 : 0.37; g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, -0.1 + Math.sin(a) * r); } g.fill(); g.strokeStyle = INK; g.lineWidth = 0.014; g.stroke(); for (const [x, y, r, c] of [[-0.09, -0.16, 0.12, "#ff7f5a"], [0.11, -0.03, 0.11, "#ff9db0"]] as [number, number, number, string][]) { g.strokeStyle = INK; g.lineWidth = 0.1; g.beginPath(); g.arc(x, y, r * 0.72, 0, 7); g.stroke(); g.strokeStyle = c; g.lineWidth = 0.075; g.beginPath(); g.arc(x, y, r * 0.72, 0, 7); g.stroke(); } g.fillStyle = "#fff"; rrect(g, -0.28, 0.33, 0.56, 0.14, 0.05); g.fill(); g.fillStyle = "#ff5f6d"; for (let i = 0; i < 4; i++) { ell(g, -0.18 + i * 0.12, 0.4, 0.035, 0.035); g.fill(); } });
/** caixa de cereal (16 × 24 cm), sem letra nenhuma; a boca é em cima */
export const CaixaCereal: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<Fino v={0.005 * s}><group position={p} rotation={r} scale={s}><Cx s={[0.16, 0.24, 0.06]} c="#138a80" rd={0.006} /><mesh position={[0, 0, 0.0305]}><planeGeometry args={[0.156, 0.236]} /><meshToonMaterial map={cxT} gradientMap={toonM("#ffffff", "soft").gradientMap} /></mesh>{[-1, 1].map((s) => <Cx key={s} s={[0.15, 0.03, 0.004]} c="#0f6f68" rd={0.0015} p={[0, 0.13, s * 0.036]} r={[s * 0.6, 0, 0]} />)}</group></Fino>);
/** jarra de leite de vidro com a mão por fora */
const JAR = lathe([[0.001, 0], [0.045, 0], [0.05, 0.01], [0.05, 0.1], [0.036, 0.135], [0.036, 0.15], [0.041, 0.158]], 40), JAR_L = lathe([[0.001, 0.006], [0.044, 0.006], [0.0465, 0.014], [0.0465, 0.09], [0.001, 0.09]], 40);
const JarraV: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<Fino v={0.0035 * s}><group position={p} rotation={r} scale={s}><TM geo={JAR_L} c="#ffffff" mk="skin" noOl /><TM geo={JAR} c="#e4f6ff" mat={toonM("#bfe6ff", "skin", undefined, { op: 0.35, em: "#cfeeff", ei: 0.55 })} o={4} /><TM geo={GEO.torF} c="#9fd3f0" p={[0, 0.156, 0]} r={[PI / 2, 0, 0]} s={0.082} ol={0.6} /><TM geo={GEO.tor} c="#9fd3f0" p={[0.058, 0.075, 0]} s={[0.05, 0.08, 0.05]} ol={0.6} /></group></Fino>);
export const Jarra: typeof JarraV = (x) => (arte2() ? <JarraNova {...x} /> : <JarraV {...x} />);
const jorT = desenho("jornal", 1.6, 1.1, 640, (g) => { g.fillStyle = "#f4eee0"; g.fillRect(-0.8, -0.55, 1.6, 1.1); g.strokeStyle = "#6b6478"; g.fillStyle = "#6b6478"; const l = (x: number, y: number, w: number) => g.fillRect(x, y, w, 0.014); for (const [x0, y0, n] of [[-0.74, -0.1, 14], [-0.36, 0.12, 9], [0.06, -0.42, 9], [0.42, -0.02, 13]] as V3[]) for (let i = 0; i < n; i++) l(x0, y0 + i * 0.034, 0.3 - 0.08 * rnd(i + x0 * 9)); g.fillStyle = "#d9d0bd"; g.fillRect(-0.74, -0.48, 0.68, 0.34); g.fillRect(0.06, 0.0, 0.32, 0.46); g.fillRect(0.42, -0.42, 0.32, 0.34); g.lineWidth = 0.016; g.strokeStyle = "#4b4560"; // cachorro, sol, bolo: só desenho
  g.beginPath(); g.arc(-0.42, -0.3, 0.1, 0, 7); g.moveTo(-0.5, -0.36); g.lineTo(-0.55, -0.24); g.moveTo(-0.34, -0.36); g.lineTo(-0.29, -0.24); g.stroke(); g.fillStyle = "#4b4560"; ell(g, -0.42, -0.27, 0.03, 0.022); g.fill(); g.beginPath(); g.arc(0.22, 0.2, 0.08, 0, 7); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.moveTo(0.22 + 0.1 * Math.cos(a), 0.2 + 0.1 * Math.sin(a)); g.lineTo(0.22 + 0.14 * Math.cos(a), 0.2 + 0.14 * Math.sin(a)); } g.stroke(); g.strokeRect(0.5, -0.26, 0.16, 0.12); g.beginPath(); g.moveTo(0.58, -0.26); g.lineTo(0.58, -0.34); g.stroke(); });
/** jornal aberto só de desenho e risquinhos (0,42 × 0,29 m). `abre` = ângulo das folhas; `vira` 0..1 vira uma folha */
export const Jornal: React.FC<{ p: V3; r?: V3; abre?: number; vira?: number; s?: number }> = ({ p, r, abre = 0.35, vira = 0, s = 1 }) => { const g = React.useMemo(() => [0, 1].map((i) => { const q = new THREE.PlaneGeometry(0.21, 0.29); q.translate(i ? 0.105 : -0.105, 0, 0); const u = q.attributes.uv as THREE.BufferAttribute; for (let k = 0; k < u.count; k++) u.setX(k, u.getX(k) * 0.5 + i * 0.5); return q; }), []); const m = toonM("#ffffff", "soft", jorT, { side: THREE.DoubleSide });
  return (<Fino v={0.003 * s}><group position={p} rotation={r} scale={s}><mesh geometry={g[0]} material={m} rotation={[0, abre, 0]} castShadow /><mesh geometry={g[1]} material={m} rotation={[0, -abre, 0]} castShadow />{vira > 0 && vira < 1 ? <mesh geometry={g[1]} material={m} rotation={[0, -abre - vira * (PI - 2 * abre), 0]} castShadow /> : null}<Seg a={[0, -0.146, 0]} b={[0, 0.146, 0]} r={0.0012} c="#8f879c" ol={0.4} /></group></Fino>); };
/** lápis: ponta na origem, corpo subindo em +y (Ø 8 mm × 15 cm) */
const LAP_M = lathe([[0.0001, 0], [0.0011, 0.004], [0.0012, 0.0042]], 14), LAP_P = lathe([[0.0011, 0.004], [0.004, 0.015], [0.0001, 0.0152]], 14);
export const Lapis: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number; c?: string; ol?: number }> = ({ p, r, q, s = 1, c = "#ffb52e", ol }) => (<Fino v={0.0014 * s}><group position={p} rotation={r} quaternion={q} scale={s}><TM geo={LAP_P} c="#ffe2b0" ol={ol} /><TM geo={LAP_M} c="#2b2440" ol={ol} /><TM geo={GEO.cyl} c={c} p={[0, 0.075, 0]} s={[0.008, 0.12, 0.008]} ol={ol} rs /><mesh geometry={GEO.cyl} material={toonM("#e8901c")} position={[0.0026, 0.075, 0.0012]} scale={[0.0035, 0.1195, 0.0061]} /><TM geo={GEO.cyl} c="#b9c0d4" p={[0, 0.14, 0]} s={[0.0084, 0.012, 0.0084]} ol={ol} /><TM geo={GEO.sphM} c="#ff8fb0" p={[0, 0.149, 0]} s={[0.0084, 0.014, 0.0084]} ol={ol} /></group></Fino>);
/** migalhas de verdade em volta de um ponto (não some no desfoque de perto) */
export const Migalhas: React.FC<{ p: V3; r?: number; n?: number; s?: number; c?: string; seed?: number; longe?: number }> = ({ p, r = 0.03, n = 14, s = 0.0016, c = "#ffd98a", seed = 1, longe = 0 }) => (<Fino v={0.22 * s}><group position={p}>{Array.from({ length: n }, (_, i) => { const a = rnd(i + seed) * PI * 2, d = longe + (r - longe) * Math.sqrt(rnd(i + seed + 31)), k = s * (0.5 + rnd(i + seed + 60)); return <TM key={i} geo={GEO.sphL} c={c} mk="soft" p={[Math.cos(a) * d, k * 0.3, Math.sin(a) * d]} r={[a, a * 2, 0]} s={[k, k * 0.7, k * 0.85]} ol={0.35} rs />; })}</group></Fino>);

// ---------------- a Lia de coque puxado (5.1) ----------------
/** as chiquinhas com os coques que sobem na mão: `alto` 0 caídos, 1 puxados para cima; `b` balanço. Usar com LIAPC (sem cabelo próprio) em `cabeca` */
const DOMO_L = new THREE.SphereGeometry(0.518, 80, 40, 0, PI * 2, 0, 1.42), NUCA_L = new THREE.SphereGeometry(0.5135, 80, 40, 0, PI * 2, 0, 1.55);
const lado = (v: number | [number, number], s: number) => (typeof v === "number" ? v : v[s < 0 ? 0 : 1]);
export const LIAPC: Def = { ...LIAP, hair: "nenhum" as any };
export const CabeloLia: React.FC<{ alto?: number | [number, number]; b?: number | [number, number] }> = ({ alto = 0, b = 0 }) => (<><TM geo={DOMO_L} c="#8a431d" r={[-0.42, 0, 0]} /><TM geo={NUCA_L} c="#8a431d" r={[-0.76, 0, 0]} />
  {[-0.3, -0.15, 0, 0.15, 0.3].map((x, i) => <TM key={i} geo={GEO.sphM} c="#8a431d" p={[x, 0.285 - x * x * 0.55, Math.sqrt(0.215 - x * x)]} r={[-0.45, 0, x * 1.1]} s={[0.18, 0.2, 0.1]} ol={0.9} pz={1.7} />)}
  {[-1, 1].map((s) => <group key={s} position={[s * 0.47, 0.2, -0.06]} rotation={[0, 0, s * (0.35 + lado(alto, s) * 1.95 + lado(b, s))]}><TM geo={GEO.tor} c="#ffd23f" p={[s * 0.07, -0.005, 0]} r={[0, 0, s * 0.55 + PI / 2]} s={[0.17, 0.17, 0.62]} /><TM geo={GEO.sph} c="#8a431d" p={[s * 0.19, -0.13, 0]} s={[0.24, 0.42, 0.24]} r={[0, 0, s * 0.32]} /><TM geo={GEO.mecha} c="#8a431d" p={[s * 0.25, -0.35, 0]} s={[0.15, 0.22, 0.15]} r={[PI, 0, -s * 0.25]} /></group>)}</>);
// ---------------- mãos e boca gigantes (2 cm = um dedo) ----------------
/** dedo = [base, dobra, ponta] em metros do mundo; `n` = para onde olha a unha */
export type DedoG = { p: [V3, V3, V3]; r?: number; n?: V3 };
const DedoGg: React.FC<DedoG> = ({ p, r = 0.0085, n = [0, 1, 0] }) => { const tb = useTubo(11, 16), [a, b, c] = p.map((q) => V(...q)), T = c.clone().sub(b).normalize(), N = V(...n); N.addScaledVector(T, -N.dot(T)).normalize();
  const u = c.clone().addScaledVector(T, -r * 0.35).addScaledVector(N, r * 0.86), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(T, N), T, N));
  return <><TM geo={tb.set(dobra(a, b, c, 11, 0.5), (k) => [r * (1.06 - 0.1 * k), r * (1.06 - 0.1 * k)], N)} c="#ffffff" mk="skin" /><TM geo={GEO.esf} c="#ffffff" mk="skin" p={[c.x - T.x * r * 0.25, c.y - T.y * r * 0.25, c.z - T.z * r * 0.25]} s={r * 1.95} /><TM geo={GEO.sphM} c="#ffd9dc" mk="skin" p={[u.x, u.y, u.z]} q={q} s={[r * 1.15, r * 1.35, r * 0.35]} ol={0.5} /></>; };
export type MaoGP = { dedos: DedoG[]; palma: V3; tam?: V3; rot?: V3; braco: [V3, V3]; rb?: number; manga?: string; punho?: string; ol?: number };
/** mão gigante em medidas de gente (mundo, m); manga da Lia por padrão (avó: #c8434f / #8f2438) */
export const MaoG: React.FC<MaoGP> = ({ dedos, palma, tam = [0.06, 0.034, 0.062], rot, braco, rb = 0.028, manga = "#8fd3ff", punho = "#5fb0ea", ol = 0.0011 }) => (<Traco.Provider value={ol}><TM geo={GEO.esf} c="#ffffff" mk="skin" p={palma} s={tam} r={rot} />{dedos.map((d, i) => <DedoGg key={i} {...d} />)}<Seg a={braco[0]} b={braco[1]} r={rb} c={manga} /><Seg a={braco[0]} b={add3(braco[0], nrm3(sub3(braco[1], braco[0])), rb * 0.5)} r={rb * 1.12} c={punho} /></Traco.Provider>);
const rel = (g: V3, lado: number) => (x: number, y: number, z: number): V3 => [g[0] + lado * x, g[1] + y, g[2] + z];
/** pinça medindo um vão: indicador deitado por cima (barriga em g.y + vao), polegar no tampo; g = tampo embaixo da ponta do indicador; lado 1 = a mão vem da direita */
export const maoPinca = (g: V3, vao: number, lado = 1): MaoGP => { const X = rel(g, lado), r = 0.0085; return { dedos: [{ p: [X(0.078, vao + 0.05, -0.008), X(0.04, vao + 0.022, -0.002), X(0.004, vao + r, 0)], r, n: [0, 1, 0.25] }, { p: [X(0.082, 0.032, 0.012), X(0.055, 0.012, 0.012), X(0.027, r, 0.006)], r: 0.0095, n: [0, 0.6, 1] }, { p: [X(0.085, vao + 0.052, -0.022), X(0.06, vao + 0.034, -0.03), X(0.066, vao + 0.012, -0.026)], r }, { p: [X(0.09, vao + 0.045, -0.036), X(0.068, vao + 0.028, -0.044), X(0.073, vao + 0.008, -0.04)], r }], palma: X(0.098, 0.05 + vao * 0.6, -0.012), tam: [0.062, 0.05, 0.06], rot: [0, 0, lado * 0.5], braco: [X(0.13, 0.072 + vao * 0.6, -0.022), X(0.3, 0.16, -0.12)] }; };
/** um dedo apontando para baixo (carinho 5.7, 19.12…): `t` = ponto que a ponta toca */
export const maoToque = (t: V3, lado = 1): MaoGP => { const X = rel(t, lado); return { dedos: [{ p: [X(0.036, 0.075, -0.03), X(0.012, 0.045, -0.01), X(0, 0.0062, 0)], n: [0, 0.2, 1] }, { p: [X(0.05, 0.078, -0.034), X(0.034, 0.052, -0.03), X(0.04, 0.062, -0.052)] }, { p: [X(0.064, 0.078, -0.038), X(0.05, 0.054, -0.036), X(0.056, 0.064, -0.056)] }, { p: [X(0.03, 0.082, -0.046), X(0.01, 0.066, -0.05), X(0, 0.05, -0.044)], r: 0.0095 }], palma: X(0.052, 0.092, -0.036), tam: [0.058, 0.046, 0.05], rot: [0.3, 0, lado * 0.5], braco: [X(0.075, 0.115, -0.046), X(0.16, 0.27, -0.14)] }; };
/** mão deitada no ar, «desta altura» (5.7, 15.17, 19.6): `c` = meio da palma, face de baixo em c.y */
export const maoPlana = (c: V3, lado = 1): MaoGP => { const X = rel(c, lado); return { dedos: [...[0.02, 0, -0.02].map((z, i): DedoG => ({ p: [X(-0.018, 0.012, z), X(-0.045, 0.014, z * 1.15), X(-0.07 + 0.008 * Math.abs(i - 1), 0.0095, z * 1.25)], n: [0, 1, 0] })), { p: [X(0.018, 0.01, 0.024), X(0, 0.008, 0.044), X(-0.02, 0.008, 0.052)], n: [0, 1, 0] }], palma: X(0.006, 0.013, 0), tam: [0.066, 0.028, 0.06], braco: [X(0.038, 0.014, -0.002), X(0.24, 0.03, -0.03)], rb: 0.026 }; };
/** mindinho empurrando (5.12): ponta em `t`, dedo deitado */
export const maoMindinho = (t: V3, lado = 1): MaoGP => { const X = rel(t, lado); return { dedos: [{ p: [X(0.05, 0.03, -0.01), X(0.026, 0.021, -0.003), X(0.0034, 0.0062, 0)], r: 0.0062, n: [0, 1, 0.35] }, { p: [X(0.062, 0.036, -0.004), X(0.038, 0.032, 0.004), X(0.043, 0.014, 0.004)], r: 0.0085 }, { p: [X(0.066, 0.044, -0.022), X(0.041, 0.041, -0.016), X(0.046, 0.022, -0.014)], r: 0.0088 }, { p: [X(0.072, 0.05, -0.038), X(0.047, 0.048, -0.034), X(0.052, 0.028, -0.032)], r: 0.0088 }], palma: X(0.074, 0.036, -0.02), tam: [0.058, 0.052, 0.064], braco: [X(0.1, 0.05, -0.03), X(0.28, 0.14, -0.12)] }; };
/** ponta de dois dedos segurando um lápis em `p` (5.6): a mão vem de cima e da direita */
export const maoLapis = (p: V3, lado = 1): MaoGP => { const X = rel(p, lado); return { dedos: [{ p: [X(0.05, 0.058, -0.022), X(0.026, 0.034, -0.02), X(0.006, 0.004, -0.0095)], n: [0.2, 1, -0.6] }, { p: [X(0.056, 0.036, 0.018), X(0.032, 0.018, 0.022), X(0.006, 0.0, 0.0105)], r: 0.0095, n: [0, 0.3, 1] }, { p: [X(0.06, 0.054, -0.03), X(0.036, 0.022, -0.034), X(0.013, -0.012, -0.012)], n: [0, 1, -0.4] }], palma: X(0.07, 0.056, -0.012), tam: [0.06, 0.05, 0.058], rot: [0, 0, lado * 0.6], braco: [X(0.09, 0.08, -0.022), X(0.2, 0.25, -0.09)] }; };
/** calça puxada: canela branca + barra, dentro de `corpo` da Gente; h 0 = tornozelo, 1 = joelho */
export const Canela: React.FC<{ d: Def; j: J; i: 0 | 1; h: number; c?: string }> = ({ d, j, i, h, c = "#5fb0ea" }) => { if (h < 0.04) return null; const a = j.ank[i].clone(), b = a.clone().lerp(j.kne[i], cl(h)), q = b.clone().add(b.clone().sub(a).normalize().multiplyScalar(0.045)), A = (v: THREE.Vector3): V3 => [v.x, v.y, v.z]; return <><Seg a={A(a)} b={A(b)} r={d.lR * 1.1} c="#ffffff" mk="skin" /><Seg a={A(b)} b={A(q)} r={d.lR * 1.3} c={c} /></>; };
/** boca gigante aberta do enquadramento «um dedo» (5.11, 23.8, 24.6): p = centro da abertura; ry = para onde abre (0 câmera, PI/2 direita); abre 0..1 */
const BOCA_G = new THREE.SphereGeometry(1, 48, 48, PI / 2 - 0.2, 0.4, PI / 2 - 0.2, 0.4);
const bocaM = once(() => new THREE.MeshBasicMaterial({ transparent: true, map: desenho("boca-gigante", 0.106, 0.106, 16000, (g) => { const gr = g.createRadialGradient(0, -0.004, 0.002, 0, 0, 0.03); gr.addColorStop(0, "#4a1030"); gr.addColorStop(0.55, "#b8395f"); gr.addColorStop(1, "#ff8fa6"); g.fillStyle = gr; ell(g, 0, 0, 0.0265, 0.0285); g.fill(); g.lineWidth = 0.0022; g.strokeStyle = INK; g.stroke(); }) }));
export const BocaG: React.FC<{ p: V3; ry?: number; abre?: number }> = ({ p, ry = 0.95, abre = 1 }) => { const A = mix(0.5, 1, abre); return (<Fino v={0.0011}><group position={p} rotation={[0, ry, 0]}><TM geo={GEO.esf} c="#ffffff" mk="skin" p={[0, 0, -0.265]} s={0.53} /><mesh geometry={BOCA_G} material={bocaM()} position={[0, 0, -0.265]} scale={[0.2656, 0.2656 * A, 0.2656]} /><TM geo={GEO.torF} c="#ffffff" mk="skin" s={[0.056, 0.06 * A, 0.06]} />{[-1, 1].map((k) => <Cx key={k} s={[0.0125, 0.0085, 0.006]} c="#ffffff" p={[k * 0.0068, 0.0215 * A, 0.0012]} rd={0.003} />)}<TM geo={GEO.sph} c="#ff7f93" p={[0, -0.0145 * A, 0.0005]} s={[0.034, 0.014, 0.02]} /></group></Fino>); };
/** mundo que põe o CENTRO DA CABEÇA em `c` (cabeça gigante deitada, `soCabeca`) */
export const naPos = (d: Def, p: Pose, c: V3, ry = 0, k?: number) => { const j = solve(d, p, { pos: [0, 0, 0], ry, k }), h = j.head.clone().applyMatrix4(j.root); return { pos: [c[0] - h.x, c[1] - h.y, c[2] - h.z] as V3, ry, k }; };

// ---------------- Hajrudin, o cachorrão do vizinho ----------------
const PELO = "#cf8a3f", PELO_E = "#7a4524", CREME = "#fff0d6";
export type CaoP = { p: V3; ry?: number; s?: number; t: number; pose?: "pe" | "quatro" | "sentado"; /** 0 fechada .. 1 latido */ boca?: number; olho?: number; /** + bravo, − triste */ sobr?: number; olhar?: [number, number]; cab?: [number, number, number]; orelha?: number; rabo?: number; sus?: number; chapeu?: React.ReactNode; pata?: V3; soCabeca?: boolean; /** pintas e bigodes no focinho, para close */ bigode?: boolean };
export const Cao: React.FC<CaoP> = ({ p, ry = 0, s = 1, t, pose = "pe", boca = 0, olho = 1, sobr = 0, olhar = [0, 0], cab = [0, 0, 0], orelha = 0, rabo = 0, sus = 0, chapeu, pata, soCabeca, bigode }) => {
  const pe = pose === "pe", sen = pose === "sentado", hy = pe ? 1.72 : sen ? 1.28 : 1.12, hz = pe ? 0.24 : sen ? 0.2 : 0.62, e = Math.max(0.05, olho);
  const cabecaN = (<group position={soCabeca ? [0, 0, 0] : [0, hy + sus * 0.08, hz]} rotation={[cab[0], cab[1], cab[2]]}>
    <TM geo={GEO.esf} c={PELO} s={[1, 0.94, 0.94]} />
    <TM geo={GEO.sphM} c={PELO_E} p={[0.2, 0.17, 0.3]} s={[0.42, 0.46, 0.34]} noOl />{/* mancha no olho */}
    <group position={[0, -0.17, 0.16]} rotation={[boca * 0.62, 0, 0]}><TM geo={GEO.sph} c="#f1d9b4" p={[0, -0.09, 0.26]} s={[0.46, 0.22, 0.56]} /><mesh geometry={GEO.sphM} material={toonM("#7c1f3a")} position={[0, -0.02, 0.27]} scale={[0.4, 0.2, 0.5]} />{boca > 0.05 ? <><TM geo={GEO.sph} c="#ff7f93" p={[0.02, 0.045, 0.36 + boca * 0.05]} s={[0.26, 0.07, 0.42]} r={[0.12, 0, 0]} ol={0.6} />{[-1, 1].map((k) => <TM key={k} geo={GEO.cone} c="#ffffff" mk="skin" p={[k * 0.15, 0.07, 0.42]} s={[0.05, 0.1, 0.05]} ol={0.6} />)}</> : null}</group>
    <TM geo={GEO.sph} c={CREME} p={[0, -0.1, 0.42]} s={[0.6, 0.38, 0.6]} />{[-1, 1].map((k) => <TM key={k} geo={GEO.sph} c={CREME} p={[k * 0.155, -0.2, 0.54]} s={[0.33, 0.34, 0.36]} r={[0, 0, k * 0.2]} />)}
    {[-1, 1].map((k) => <group key={k}>{[0, 1, 2].map((i) => <mesh key={i} geometry={GEO.sphL} material={toonM("#a9713a")} position={[k * (0.15 + 0.05 * (i % 2)), -0.17 - i * 0.045, 0.705 - i * 0.012]} scale={0.02} />)}{boca > 0.25 ? <TM geo={GEO.cone} c="#ffffff" mk="skin" p={[k * 0.14, -0.345, 0.55]} r={[PI, 0, 0]} s={[0.05, 0.1, 0.05]} ol={0.6} /> : null}{bigode ? <>{([[0.3, 0.2, 0.93], [0.62, 0.0, 0.79], [0.25, -0.3, 0.92], [0.6, -0.42, 0.68]] as V3[]).map(([x, y, z], i) => <TM key={`p${i}`} geo={GEO.sphL} c={PELO_E} p={[k * (0.155 + 0.166 * x), -0.2 + 0.171 * y, 0.54 + 0.181 * z]} s={[0.036, 0.036, 0.022]} noOl />)}{[0.07, 0.0, -0.08].map((y, i) => <Seg key={`b${i}`} a={[k * 0.285, -0.19 + 0.5 * y, 0.62]} b={[k * 0.62, -0.17 + 1.7 * y, 0.66]} r={0.0085} r2={0.003} c={INK} noOl />)}</> : null}</group>)}
    <TM geo={GEO.esf} c="#2a2038" p={[0, 0.03, 0.72]} s={[0.27, 0.2, 0.2]} ol={0.7} /><mesh geometry={GEO.sphM} material={emis("#ffffff")} position={[-0.045, 0.085, 0.79]} rotation={[0, 0, 0.4]} scale={[0.08, 0.035, 0.03]} />
    {[-1, 1].map((k) => <group key={k} position={[k * 0.19, 0.155, 0.405]} rotation={[-0.2, k * 0.36, 0]}><mesh geometry={GEO.sph} material={toonM("#17112b")} scale={[0.115, 0.17 * e, 0.09]} />{olho > 0.3 ? <><mesh geometry={GEO.sphM} material={emis("#ffffff")} position={[-0.018 + olhar[0] * 0.02, 0.035 * e + olhar[1] * 0.02, 0.043]} scale={[0.045, 0.055 * e, 0.02]} /><mesh geometry={GEO.sphL} material={emis("#ffffff")} position={[0.022 + olhar[0] * 0.02, -0.03 * e, 0.043]} scale={0.02} /></> : null}
      <TM geo={GEO.sphM} c={PELO_E} p={[0, 0.15 - Math.max(0, sobr) * 0.03, 0.02]} r={[0, 0, k * (-sobr * 0.45)]} s={[0.17, 0.055, 0.07]} ol={0.6} /></group>)}
    {[-1, 1].map((k) => <group key={k} position={[k * 0.4, 0.27, -0.04]} rotation={[orelha * 0.3, 0, k * (0.32 + orelha * 0.9)]}><TM geo={GEO.sph} c={PELO_E} p={[k * 0.06, -0.27, 0]} s={[0.17, 0.66, 0.4]} /></group>)}
    {chapeu}</group>);
  if (soCabeca) return <Traco.Provider value={0.017 * s}><group position={p} rotation={[0, ry, 0]} scale={s}>{cabecaN}</group></Traco.Provider>;
  const patas: V3[] = pe ? [[-0.2, 1.02, 0.52], pata ?? [0.2, 1.02, 0.52]] : sen ? [[-0.17, 0.05, 0.3], [0.17, 0.05, 0.3]] : [[-0.2, 0.05, 0.42], [0.2, 0.05, 0.42]], ombro: V3[] = pe ? [[-0.26, 1.12, 0.1], [0.26, 1.12, 0.1]] : sen ? [[-0.19, 0.72, 0.16], [0.19, 0.72, 0.16]] : [[-0.2, 0.66, 0.36], [0.2, 0.66, 0.36]];
  return (<Traco.Provider value={0.017 * s}><group position={p} rotation={[0, ry, 0]} scale={s}>{pe ? <><TM geo={GEO.sph} c={PELO} p={[0, 0.62, -0.02]} s={[0.78, 0.86, 0.7]} /><TM geo={GEO.sph} c={PELO} p={[0, 1.08 + sus * 0.03, 0.06]} s={[0.74, 0.8, 0.62]} /><TM geo={GEO.sph} c={CREME} p={[0, 0.94, 0.16]} s={[0.5, 0.9, 0.5]} noOl /></> : <><TM geo={GEO.sph} c={PELO} p={[0, sen ? 0.5 : 0.62, sen ? -0.1 : -0.02]} r={[sen ? -0.5 : 0, 0, 0]} s={[0.66, 0.66, sen ? 0.95 : 1.15]} /></>}
    <TM geo={GEO.tor} c="#2f6fc9" p={pe ? [0, 1.4, 0.13] : [0, hy - 0.36, hz - 0.12]} r={[PI / 2 - (pe ? 0.15 : 0.5), 0, 0]} s={[0.6, 0.58, 0.8]} /><TM geo={GEO.sphM} c="#ffd23f" p={pe ? [0, 1.33, 0.45] : [0, hy - 0.44, hz + 0.2]} s={0.12} ol={0.7} />
    {(pe ? [[-0.22, 0.32], [0.22, 0.32]] : [[-0.24, 0.2], [0.24, 0.2]]).map(([x], i) => <group key={i}><TM geo={GEO.sph} c={PELO} p={[x, pe ? 0.34 : 0.3, sen ? 0.02 : pe ? 0 : -0.42]} s={[0.36, pe ? 0.62 : 0.5, 0.42]} /><TM geo={GEO.sph} c={CREME} p={[x * 1.1, 0.07, (sen ? 0.2 : pe ? 0.12 : -0.34)]} s={[0.27, 0.16, 0.38]} /></group>)}
    {ombro.map((o, i) => <group key={i}><Seg a={o} b={patas[i]} r={0.1} r2={0.095} c={PELO} /><TM geo={GEO.sph} c={CREME} p={[patas[i][0], patas[i][1], patas[i][2] + 0.05]} s={[0.25, 0.17, 0.3]} />{bigode ? [-1, 1].map((k) => { const D = (x: number, y: number): V3 => [patas[i][0] + x * k, patas[i][1] + y, patas[i][2] + 0.054 + 0.15 * Math.sqrt(1 - (x / 0.125) ** 2 - (y / 0.085) ** 2)], L = [D(0.038, 0.008), D(0.042, -0.032), D(0.048, -0.068)]; /* os dedos, da borda de baixo ao meio: sem eles a pata em primeiro plano lia como ovo */ return <React.Fragment key={k}><Seg a={L[0]} b={L[1]} r={0.0065} c={INK} noOl /><Seg a={L[1]} b={L[2]} r={0.0065} c={INK} noOl /></React.Fragment>; }) : null}</group>)}
    <group position={[0, 0.42, -0.34]} rotation={[-0.5, Math.sin(t * 13) * 0.6 * rabo, 0]}><TM geo={GEO.capo} c={PELO} p={[0, 0.2, -0.05]} s={[0.12, 0.26, 0.12]} /><TM geo={GEO.sph} c={CREME} p={[0, 0.42, -0.05]} s={0.13} /></group>{cabecaN}</group></Traco.Provider>);
};
/** casinha com dois chifres de viking (o canto do vizinho); abre para +z */
export const Casinha: React.FC<{ p: V3; ry?: number; s?: number }> = ({ p, ry = 0, s = 1 }) => (<group position={p} rotation={[0, ry, 0]} scale={s}><Cx s={[1.3, 0.95, 1.2]} p={[0, 0.475, 0]} c="#3f86d8" rd={0.05} />{[-1, 1].map((k) => <Cx key={k} s={[1.06, 0.1, 1.42]} p={[k * 0.4, 1.17, 0]} r={[0, 0, -k * 0.62]} c="#ff6b57" rd={0.04} />)}<mesh position={[0, 1.02, 0.6]} rotation={[0, 0, PI / 4]}><planeGeometry args={[0.62, 0.62]} /><primitive object={toonM("#3f86d8", "soft")} attach="material" /></mesh><mesh position={[0, 0.4, 0.606]}><circleGeometry args={[0.32, 40]} /><meshBasicMaterial color="#1d2a55" /></mesh><mesh position={[0, 0.2, 0.606]}><planeGeometry args={[0.64, 0.4]} /><meshBasicMaterial color="#1d2a55" /></mesh>
  {[-1, 1].map((k) => <group key={k} position={[k * 0.24, 1.38, 0.5]} rotation={[0, 0, -k * 0.35]}><TM geo={GEO.capo} c="#fff3d8" p={[k * 0.12, 0.02, 0]} r={[0, 0, PI / 2 - k * 0.2]} s={[0.15, 0.14, 0.15]} /><TM geo={GEO.mecha} c="#fff3d8" p={[k * 0.27, 0.2, 0]} r={[0, 0, k * 0.12]} s={[0.17, 0.42, 0.17]} /></group>)}</group>);
void cl;
/** pegada branca de açúcar no pano (20.2, 21.8): sola redonda e calcanhar. `ry` = rumo de quem andou */
const PEGADA = desenho("pegada", 0.6, 1, 256, (g) => { g.fillStyle = "#ffffff"; ell(g, 0, -0.16, 0.2, 0.3); g.fill(); ell(g, 0, 0.33, 0.145, 0.14); g.fill(); });
const PEGADAM = new THREE.MeshBasicMaterial({ map: PEGADA, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -12, polygonOffsetUnits: -12 });
export const Pegada: React.FC<{ p: V3; ry: number; s?: number }> = ({ p, ry, s = 0.0045 }) => <mesh material={PEGADAM} renderOrder={3} position={p} rotation={[-Math.PI / 2, 0, ry + Math.PI]} scale={[s * 0.6, s, 1]}><planeGeometry args={[1, 1]} /></mesh>;
