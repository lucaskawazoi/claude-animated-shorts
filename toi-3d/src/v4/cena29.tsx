// CENA 29 · pode fechar (968,92–980,83 s). Direção: ep1/v4/direcao-cenas-05-31.md. Rima com 6.1, 6.3, 6.4 e 6.18, plano por plano.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { F, P, Pose, PoseP, World, anda, seq } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, sm, sub3, win } from "./num";
import { GEO, INK, Seg, TM, Traco, toonM } from "./malha";
import { Cx } from "./mundo";
import { Despertador, Halo, casa, emis } from "./coisas";
import { edreT } from "./quarto";
import { Cobertor, Corpo, Manta, altura, noPano } from "./cobertor";
import { At, both, qY } from "./util-l2";
import { MaoG, maoPinca } from "./coisas-l2";
import { Lia, NOZ, S, T0, cama, deitaL } from "./cena06";
import { AbajurPato, CLX, CLY, CascaNoz, LuzLia, MES, PORTA, Petala, PortaLia, QuartoLia, colchaT } from "./lugar-lia";

/** o relógio na mesa dela: apertado entre a casca de noz e o abajur */
const REL: V3 = [0.305, T0, -1.35];
const Mesa29: React.FC<{ t: number; cam: V3; noz?: V3; emb?: number; pet?: number; rel?: boolean; pon?: number; br?: number }> = ({ t, cam, noz = NOZ, emb = 0, pet = 0, rel = true, pon = 3, br = 0.55 }) => (<><AbajurPato cam={cam} acesa={0} p={[0.445, MES[1], -1.42]} s={0.8} /><CascaNoz p={noz} r={[0, PI / 2, 0]} emb={emb} /><Petala p={[noz[0], T0 + 0.0165, noz[2] + 0.0035 + 0.007 * pet]} s={1 + 0.1 * pet} curva={0.002} />
  {[[0.236, -1.15, 0.5], [0.249, -1.158, 1.9]].map(([x, z, r], i) => <Traco.Provider key={i} value={0.0006}><TM geo={GEO.capo} c="#fffdf4" mk="skin" p={[x, T0 + 0.0018, z]} r={[0, r, PI / 2]} s={[0.0036, 0.0046, 0.0036]} /></Traco.Provider>)}<Traco.Provider value={0.0022}><TM geo={GEO.cyl} c="#d6f0ff" p={[0.15, T0 + 0.045, -1.42]} s={[0.056, 0.09, 0.056]} /><TM geo={GEO.cyl} c="#ffffff" p={[0.15, T0 + 0.034, -1.42]} s={[0.05, 0.064, 0.05]} noOl /></Traco.Provider>
  {rel ? <Despertador p={REL} r={[0, -0.12, 0]} s={0.088} t={t} ponteiro={casa(pon)} brilho={br} noite cam={cam} /> : null}</>);
const noite = (alvo: V3, r = 1.4, k = 1) => <LuzLia hora="noite" alvo={alvo} r={r} k={k} />;
const amarela = (i = 0.5) => <pointLight position={[1.45, 1.1, -0.3]} color="#ffd98a" intensity={i} distance={2.6} decay={1.4} />;
const verde = (p: V3, i: number, d = 1.1) => <pointLight position={p} color="#4dffa0" intensity={i} distance={d} decay={1.4} />;

// ---------------- a colcha de pano ----------------
/** ela deitada: peito, pernas e os dois pés; `pe` mexe os dedos */
const deitada = (pe = 0): Corpo[] => [[0, -1.0, 0, -0.74, 0.18, 0.29], [-0.07, -0.72, -0.08, -0.54, 0.1, 0.28], [0.07, -0.72, 0.08, -0.54, 0.1, 0.28], [-0.085, -0.47, -0.085, -0.45, 0.075, 0.33 + 0.03 * pe], [0.085, -0.47, 0.085, -0.45, 0.075, 0.33 - 0.03 * pe]];
/** ela sentada: colo e joelhos virados para a porta */
const sentadaC: Corpo[] = [[0.02, -0.98, 0.14, -0.76, 0.18, 0.1], [0.19, -0.68, 0.24, -0.52, 0.08, 0.13], [0.05, -0.62, 0.1, -0.46, 0.08, 0.13], [0.25, -0.46, 0.25, -0.45, 0.06, 0.17], [0.11, -0.4, 0.11, -0.39, 0.06, 0.17]];
const Pano29: React.FC<{ cs: Corpo[]; z0: number }> = ({ cs, z0 }) => <Cobertor p={[CLX, CLY, 0]} cs={cs} z0={z0} mapa={colchaT()} />;
/** a faixa amarela da porta: anda no chão, sobe a lateral da cama e deita na colcha. Mesma luz de 6.3 */
const Faixa29: React.FC<{ ab: number; cs: Corpo[]; z0: number; op?: number; zA?: number }> = ({ ab, cs, z0, op = 0.85, zA = -0.8 }) => { const L = 0.1 + 0.44 * ab, zi = (PORTA.z0 + PORTA.z1) / 2 + 0.2, KL = 8, pos: number[] = [], idx: number[] = []; let n = 0;
  const linha = (f: (q: number) => V3) => { for (let k = 0; k <= KL; k++) pos.push(...f((k / KL) * 2 - 1)); if (n) for (let k = 0; k < KL; k++) { const q = (n - 1) * (KL + 1) + k, r = q + KL + 1; idx.push(q, q + 1, r, q + 1, r + 1, r); } n++; };
  for (let i = 0; i <= 8; i++) { const v = i / 8, w = mix(1, 0.8, v) * L * 0.5; linha((q) => [mix(PORTA.x, CLX + 0.53, v), 0.006, mix(zi, -0.42, v) + q * w]); } linha((q) => [CLX + 0.515, 0.2, -0.42 + q * 0.39 * L]);
  for (let i = 0; i <= 26; i++) { const v = i / 26, w = mix(0.78, 0.5, v) * L * 0.5; linha((q) => { const m = noPano({ cs, z0 }, mix(0.68, 0.06, v), mix(-0.42, zA, v) + q * w, 0.01); return [CLX + m[0], CLY + m[1], m[2]]; }); }
  const g = React.useMemo(() => new THREE.BufferGeometry(), []); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffd35e", transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), []); m.opacity = op * 0.62; return ab <= 0.01 ? null : <mesh geometry={g} material={m} renderOrder={3} />; };
/** grilo de 2 cm: canta esfregando as asas e pula quando a mão chega */
const Grilo: React.FC<{ p: V3; ry?: number; t: number; pulo?: number }> = ({ p, ry = 0, t, pulo = 0 }) => (<group position={[p[0] - 0.09 * pulo, p[1] + 0.16 * pulo * (1.35 - pulo), p[2] - 0.05 * pulo]} rotation={[0, ry, 0.5 * pulo]} scale={1.5}><Traco.Provider value={0.0009}><TM geo={GEO.sph} c="#6fce5a" p={[0, 0.0085, 0]} r={[0, 0, 0.12]} s={[0.022, 0.0085, 0.0085]} /><TM geo={GEO.sph} c="#8be06c" p={[0.0115, 0.011, 0]} s={[0.0095, 0.0095, 0.0095]} />{[-1, 1].map((k) => <React.Fragment key={k}><mesh geometry={GEO.sphL} material={toonM(INK)} position={[0.0145, 0.0125, k * 0.0032]} scale={0.0024} /><Seg a={[-0.004, 0.009, k * 0.004]} b={[-0.009, 0.019, k * 0.006]} r={0.0013} c="#4fae45" ol={0.6} /><Seg a={[-0.009, 0.019, k * 0.006]} b={[-0.013, 0.0, k * 0.007]} r={0.0009} c="#4fae45" ol={0.6} /><Seg a={[0.0155, 0.0145, k * 0.002]} b={[0.026, 0.022 + 0.001 * Math.sin(t * 9 + k), k * 0.006]} r={0.0004} c="#3a7a35" ol={0.4} /></React.Fragment>)}<TM geo={GEO.sph} c="#b6f08a" p={[-0.004, 0.0132, 0]} r={[0.25 * Math.sin(t * 60) * (Math.sin(t * 5) > 0 ? 1 : 0), 0, 0.1]} s={[0.018, 0.003, 0.009]} ol={0.5} /></Traco.Provider></group>);
/** manga de pijama que enruga perto do punho, com bolinhas */
const MangaPij: React.FC<{ a: V3; b: V3; r: number }> = ({ a, b, r }) => { const d = nrm3(sub3(b, a)), q = qY(d), X = new THREE.Vector3(1, 0, 0).applyQuaternion(q), Z = new THREE.Vector3(0, 0, 1).applyQuaternion(q); return (<>{[1.25, 2.2, 3.3].map((k, i) => <TM key={k} geo={GEO.sph} c="#8fd3ff" p={add3(a, d, r * k)} q={q} s={[r * (2.34 - 0.06 * i), r * 0.95, r * (2.34 - 0.06 * i)]} ol={0.7} />)}{Array.from({ length: 22 }, (_, i) => { const k = 1.1 + i * 0.42, w = i * 2.4, R = r * 1.02; return <mesh key={i} geometry={GEO.sphL} material={toonM("#ffffff", "soft")} position={[a[0] + d[0] * r * k + (X.x * Math.cos(w) + Z.x * Math.sin(w)) * R, a[1] + d[1] * r * k + (X.y * Math.cos(w) + Z.y * Math.sin(w)) * R, a[2] + d[2] * r * k + (X.z * Math.cos(w) + Z.z * Math.sin(w)) * R]} scale={r * 0.13} />; })}</>); };
// ---------------- 29.1 · pronta para usar ----------------
const p291 = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 2.28, larga = 2.56, estica = 2.86, v = ease("io", (tt - 0.3) / 1.45), cam: Cam = { p: mix3([NOZ[0] + 0.1, T0 + 0.013, -1.19], [0.23, 0.66, -0.6], v), l: mix3([NOZ[0], T0 + 0.02, -1.196], [0.262, 0.585, -1.3], v), fov: mix(47, 34, v), near: 0.004 };
  const dx = 0.022 * ease("io", (tt - pega) / (larga - pega)), noz: V3 = [NOZ[0] + dx, NOZ[1], NOZ[2] - 0.012 * (dx / 0.022)], emb = tt > larga ? 0.3 * Math.sin((tt - larga) * 13) * Math.exp(-(tt - larga) * 3.4) : 0, pet = ease("io", (tt - estica) / 0.24);
  const G = kf3(tt, [[1.86, [0.02, 0.66, -1.06]], [pega - 0.04, add3(NOZ, [0, 0.016, 0]), "io"], [larga, add3(noz, [0, 0.016, 0])], [larga + 0.14, [NOZ[0] + 0.02, T0 + 0.034, NOZ[2] + 0.01], "sm"], [estica, [NOZ[0] + 0.02, T0 + 0.017, NOZ[2] + 0.006], "sm"], [estica + 0.24, [NOZ[0] + 0.02, T0 + 0.017, NOZ[2] + 0.018], "io"], [3.64, [0.06, 0.62, -1.06], "io"]]);
  const mp = maoPinca(G, 0.0035, -1);
  const li = (u: number) => ({ p: seq(u, [[0, [F.esperanca, cama({ np: 0.34, ny: 0.9, mc: 0.3, gx: 0.6, gy: -0.2 })]], [0.7, { o0: 0.6, o1: 0.6 }, 0.3]]), w: deitaL() });
  return S(cam, (<><QuartoLia t={t} hora="noite" cam={cam.p} porta={0.42} faixa={0.7} casaco={false} semAbajur fino={v < 0.7} />{v < 0.92 ? <Lia at={li} t={tt} cam={cam.p} q={512} /> : null}<Mesa29 t={t} cam={cam.p} noz={noz} emb={emb} pet={pet} />{tt < 2.5 ? <Grilo p={[0.15, T0 + 0.0905, -1.42]} ry={-0.7} t={t} pulo={cl((tt - 1.98) / 0.34)} /> : null}{tt > 1.84 ? <Traco.Provider value={0.0014}><MaoG {...mp} ol={0.0016} /><MangaPij a={mp.braco[0]} b={mp.braco[1]} r={mp.rb ?? 0.028} /></Traco.Provider> : null}</>),
    { luz: <>{noite([0.25, 0.55, -1.2], mix(0.12, 0.6, v))}{verde([0.3, 0.66, -1.16], 0.16, 0.8)}</>, foco: v < 0.5 ? NOZ : [0.28, 0.58, -1.28], faixa: mix(0.05, 0.35, v), boke: 1.7, ao: mix(0.012, 0.06, v), vin: 0.46 });
};
// ---------------- 29.2 · quem escolhe é ela ----------------
const OLHO: [number, number, number][] = [[0.12, -0.75, -0.7], [0.3, -0.95, 0.1], [0.46, 0, 0.75], [0.62, 0.95, 0.1], [0.78, 0.75, -0.7], [1.0, 0.75, -0.7], [1.12, 0.95, 0.1], [1.24, 0, 0.75], [1.36, -0.95, 0.1], [1.5, 0.3, 0.7]];
const p292 = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.4 + 0.01 * tt, 1.2, -0.34 - 0.03 * tt], l: [-0.44, 0.79, -1.14], fov: 38 }, gx = kf(tt, [[0, -0.75], ...OLHO.map(([a, x]) => [a, x, "io"] as [number, number, "io"])]), gy = kf(tt, [[0, -0.7], ...OLHO.map(([a, , y]) => [a, y, "io"] as [number, number, "io"])]), acha = 1.56, br = 0.9 + 0.1 * Math.sin(t * 8), esc = 1 - ease("back", (tt - acha + 0.04) / 0.22);
  const li = (u: number) => { const p = seq(u, [[0, [F.neutro, cama({ np: 0.62, ny: 0.0, o0: 1.05, o1: 1.05, mc: 0.1, mw: 0.36, m0: [0.12, -0.9, -0.34], m1: [0.12, -0.9, -0.34] })]], [0.62, { b0: 0.7, b1: 0.2 }, 0.14], [1.12, { b0: 0.1, b1: 0.7, nr: 0.08 }, 0.14], [acha, [F.sagaz, { np: 0.6, o0: 0.62, o1: 0.62, mc: 0.85, ms: 0.3, mw: 0.5, la: 0.2, b0: 0.2, b1: 0.6, nr: -0.06 }], 0.12], [acha + 0.32, { o0: 0, o1: 0, fe: 1 }, 0.08], [acha + 0.44, { o0: 0.7, o1: 0.7, fe: 0, ny: 0.24 }, 0.1]]); return { p: { ...p, ...(tt < acha + 0.3 ? { gx, gy } : { gx: 0.7, gy: 0.2 }) }, w: deitaL(-0.06) }; };
  const cs: Corpo[] = [...deitada(Math.sin(tt * 22) * win(tt, 0.7, 1.4, 0.1)), [-0.17, -1.0, 0.17, -1.0, 0.12, 0.3 + 0.13 * esc]], z0 = -1.0 - 0.06 * esc;
  return S(cam, (<><QuartoLia t={t} hora="noite" cam={cam.p} porta={0.42} casaco={false} semAbajur colcha={false} /><Lia at={li} t={tt} cam={cam.p} q={1400} vida={0.15} ol={0.8} /><Pano29 cs={cs} z0={z0} />{[-0.16, 0.16].map((x) => { const q = noPano({ cs, z0 }, x, z0 + 0.002, 0.0); return <React.Fragment key={x}><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[CLX + q[0], CLY + q[1] + 0.012, q[2] - 0.026]} s={[0.118, 0.062, 0.062]} />{[-0.042, -0.014, 0.014, 0.042].map((d, i) => { const l = 0.046 - 0.007 * Math.abs(i - 1.5), A = noPano({ cs, z0 }, x + d, z0 + 0.004, 0.016), B = noPano({ cs, z0 }, x + d, z0 + l, 0.02); return <Seg key={d} a={[CLX + A[0], CLY + A[1], A[2]]} b={[CLX + B[0], CLY + B[1], B[2]]} r={0.0145} c="#ffffff" />; })}</React.Fragment>; })}</>),
    { luz: <>{noite([-0.45, 0.7, -1.0], 0.8, 0.82)}{verde([-0.45, 1.0, -0.7], 0.34 * br, 1.0)}</>, foco: [-0.45, 0.82, -1.02], faixa: 0.5, boke: 1.6, vin: 0.5 });
};
// ---------------- 29.3 · o palmo de sempre ----------------
/** ele no vão da porta, mão na maçaneta */
const naPorta = (o: Partial<World> = {}): World => ({ pos: [1.5, 0, -0.36], ry: -PI / 2 + 0.16, k: 0.58, ...o });
const Quarto29: React.FC<{ t: number; cam: V3; porta: number; ate?: number; faixa?: number; casaco?: number | false; cs?: Corpo[]; z0?: number }> = ({ t, cam, porta, ate = 1, faixa = 0.85, casaco = false, cs, z0 = -1.0 }) => <><QuartoLia t={t} hora="noite" cam={cam} porta={porta} casaco={casaco} semAbajur colcha={!cs} />{cs ? <><Pano29 cs={cs} z0={z0} /><Faixa29 ab={porta * ate} cs={cs} z0={z0} op={faixa} /></> : null}<Mesa29 t={t} cam={cam} rel={false} noz={[NOZ[0] + 0.022, NOZ[1], NOZ[2] - 0.012]} pet={1} /></>;
const macaneta = (ab: number): V3 => { const th = 1.75 * ab, w = PORTA.z1 - PORTA.z0 - 0.09; return [PORTA.x + 0.02 + Math.sin(th) * w - 0.05 * Math.cos(th), 0.98, PORTA.z0 + Math.cos(th) * w + 0.05 * Math.sin(th)]; };
const luzPorta = (<><pointLight position={[2.0, 1.5, 0.1]} color="#ffd98a" intensity={0.9} distance={2} decay={1.3} /></>);
const p293a = (c: Ctx): Saida => {
  const { t, tt } = c, fecha = 0.62, ab = kf(tt, [[0, 1.0], [fecha, 0.5, "io"], [9, 0.5]]), m = macaneta(ab), cam: Cam = { p: [0.02 + 0.03 * tt, 1.02, -0.18], l: [1.6, 1.0, -0.36], fov: 36 };
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, { mc: 0.2, gx: 0.5, gy: -0.1, ny: 0.5, np: 0.02 }]], [0.3, { ny: 0.1, gx: 0.1, gy: -0.3 }, 0.18], [fecha, [F.sorriso, { ny: -0.06, np: 0.02, gx: 0, o0: 0.9, o1: 0.9, sh: 0.2 }], 0.14], [fecha + 0.24, { nr: 0.16, b0: 0.6, b1: 0.6 }, 0.14]]), w: naPorta({ pos: [mix(1.56, 1.5, ease("io", u / fecha)), 0, -0.36], w0: [m, 1] }) }), ate = (u: number) => { const q = at(u), v = sm(fecha - 0.12, fecha + 0.1, u), o = q.p.m1; return { ...q, p: { ...q.p, h1: v > 0.5 ? "aberta" : q.p.h1, m1: [mix(o[0], 0.42 + 0.1 * Math.sin(u * 19) * v, v), mix(o[1], 0.16, v), mix(o[2], 0.42, v)] } as Pose }; };
  return S(cam, (<><Quarto29 t={t} cam={cam.p} porta={ab} /><Vivo d={{ ...HEROI, arm: 1.0 }} at={ate} t={tt} t0={0} cam={cam.p} q={1152} seed={1} /></>), { luz: <>{noite([1.4, 0.9, -0.3], 1.5)}{amarela(0.7)}{luzPorta}</>, foco: [1.45, 1.0, -0.35], faixa: 0.8, boke: 1.6, vin: 0.46 });
};
/** sentada na cama, pernas debaixo da colcha */
const sentadaL = (): World => ({ pos: [CLX, CLY - 0.05, -1.12], ry: 0.42, k: 0.455 });
const pernas: PoseP = { ag: 0.92, f0: [0.1, 0.1, 0.7], f1: [0.1, 0.1, 0.7] };
const Colo29: React.FC<{ t: number; cam: V3; b?: number }> = ({ t, cam, b = 1 }) => <><Despertador p={[CLX + 0.1, CLY + altura(0.1, -0.8, sentadaC) + 0.004, -0.8]} r={[0.32, PI + 0.42, 0]} s={0.088} t={t} ponteiro={casa(3)} brilho={0.5 * b} noite cam={cam} /></>;
const p293b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.92, 0.98, -0.24], l: [-0.34, 0.7, -0.92], fov: 34 };
  const li: At = (u) => ({ p: seq(u, [[0, [F.neutro, pernas, { ny: 0.35, np: 0.2, gx: 0.5, gy: -0.8, mc: 0.1, mw: 0.36, m0: [0.1, -0.5, 0.55], m1: [0.3, -0.3, 0.6], h0: "solta", h1: "aberta" }]], [0.3, [F.sorriso, { ny: 0.42, np: 0.0, gx: 0.6, gy: 0.2, mc: 0.7 }], 0.16]]), w: sentadaL() });
  return S(cam, (<><Quarto29 t={t} cam={cam.p} porta={0.5} cs={sentadaC} z0={-1.0} /><Lia at={li} t={tt} cam={cam.p} q={1024} ol={0.8} /><Colo29 t={t} cam={cam.p} /></>), { luz: <>{noite([-0.35, 0.7, -0.9], 1.1)}{amarela(0.7)}{verde([-0.36, 0.84, -0.72], 0.3)}</>, foco: [-0.4, 0.85, -0.95], faixa: 0.7, boke: 1.7, vin: 0.46 });
};
// ---------------- 29.4 · «Pode fechar.» ----------------
const p294a = (c: Ctx): Saida => {
  const { t, tt } = c, bate = 0.42, cam: Cam = { p: [0.36, 1.0, -0.16], l: [-0.36, 0.8, -1.0], fov: 32 }, T = c.t - c.tt, h = (u: number) => mix(0.42, -0.28, ease("io", (u - 0.16) / (bate - 0.16)));
  const li: At = (u) => ({ p: seq(u, [[0, [F.sorriso, pernas, { ny: 0.12, np: 0, gx: 0.3, o0: 0.95, o1: 0.95 }]], [bate, { np: 0.1, sh: 0.2 }, 0.08], [bate + 0.16, [F.sorriso, { np: -0.02, sh: 0, o0: 0.55, o1: 0.55, nr: 0.12 }], 0.16]]), w: sentadaL() }), com: At = (u) => { const s = li(u); return { ...s, p: { ...s.p, m0: [h(u), 0.02, 0.72], m1: [h(u), 0.02, 0.72], h0: "aberta", h1: "aberta" } as Pose }; };
  return S(cam, (<><Quarto29 t={t} cam={cam.p} porta={0.5} cs={sentadaC} z0={-1.0} /><Lia at={(x) => com(x - T)} t={t} t0={T} cam={cam.p} q={1280} ol={0.8} diz={[976.41, 977.35]} /><Colo29 t={t} cam={cam.p} /></>), { luz: <>{noite([-0.4, 0.75, -0.95], 1.0)}{amarela(0.45)}{verde([-0.36, 0.84, -0.7], 0.42)}</>, foco: [-0.42, 0.88, -0.98], faixa: 0.6, boke: 1.8, vin: 0.46 });
};
const p294b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.42 + 0.05 * tt, 1.08, -0.22], l: [1.6, 1.07, -0.37], fov: 34 }, m = macaneta(0.5);
  const at: At = (u) => ({ p: seq(u, [[0, [F.espanto, { mo: 0.08, mw: 0.28, o0: 1.05, o1: 1.05, b0: 0.7, b1: 0.3 }]], [0.2, [F.esperanca, { mc: 0.9, mw: 0.6, sh: 0.3, np: -0.04 }], 0.14, "back"], [0.4, [F.sorriso, { np: 0.14, sh: -0.1, mc: 0.95, o0: 0.75, o1: 0.75 }], 0.12]]), w: naPorta({ w0: [m, 1] }) });
  return S(cam, (<><Quarto29 t={t} cam={cam.p} porta={0.5} /><Vivo d={{ ...HEROI, arm: 1.0 }} at={at} t={tt} t0={0} cam={cam.p} q={1280} seed={3} /></>), { luz: <>{noite([1.4, 1, -0.3], 1.3)}{amarela(0.7)}{luzPorta}{verde([0.9, 0.9, -0.5], 0.1, 1.4)}</>, foco: [1.45, 1.05, -0.3], faixa: 0.6, boke: 1.8, vin: 0.44 });
};
// ---------------- 29.5 · o fio verde ----------------
const p295a = (c: Ctx): Saida => {
  const { t, tt } = c, some = 0.72, ab = 0.5 * (1 - ease("sm", tt / some)), esc = sm(some - 0.25, some + 0.05, tt), cam: Cam = { p: [0.5, 1.72, 1.0], l: [0.0, 0.42, -0.62], fov: 44 };
  const li: At = (u) => ({ p: seq(u, [[0, [F.sorriso, cama({ np: 0.3, ny: -0.5, mc: 0.6 })]], [0.4, [F.dormindo, { mo: 0, mc: 0.7, mw: 0.4, fe: 1, np: 0.1, ny: -0.6 }], 0.2]]), w: deitaL() });
  return S(cam, (<><Quarto29 t={t} cam={cam.p} porta={Math.max(0.0001, ab)} faixa={0.9} cs={deitada(0)} z0={-0.98} /><Lia at={li} t={tt} cam={cam.p} q={640} />{tt > 0.1 ? <Halo p={[CLX + 0.05, 0.86, -0.7]} s={0.8 + 0.5 * esc} c="#25e07c" op={0.22 + 0.4 * esc} cam={cam.p} /> : null}</>), { luz: <>{noite([0, 0.5, -0.5], 2, 1 - 0.62 * esc)}{amarela(0.8 * (ab / 0.5))}{verde([CLX + 0.05, 1.0, -0.72], 0.2 + 0.4 * esc, 1.6)}</>, foco: 2.1, faixa: 2, boke: 0.8, vin: 0.5 + 0.2 * esc });
};
/** a luz dela por baixo da porta: linha no vão e a poça que anda no chão do corredor */
const FioVerde: React.FC<{ q: number; poca: number; t: number }> = ({ q, poca, t }) => { const zc = (PORTA.z0 + PORTA.z1) / 2, L = (PORTA.z1 - PORTA.z0) * q, b = 0.9 + 0.1 * Math.sin(t * 5); if (q <= 0) return null;
  const g = React.useMemo(() => { const k = new THREE.BufferGeometry(), P2: number[] = [], C: number[] = [], I: number[] = []; for (let i = 0; i <= 12; i++) { const u = i / 12; for (const s of [-1, 1]) { P2.push(u, 0, s * (0.5 + 0.34 * u)); const f = (1 - u) ** 1.6; C.push(0.15 * f, 0.88 * f, 0.5 * f); } if (i < 12) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } k.setAttribute("position", new THREE.Float32BufferAttribute(P2, 3)); k.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); k.setIndex(I); return k; }, []);
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), []); m.opacity = 0.85 * b;
  return (<><mesh material={emis("#b8ffd6")} position={[PORTA.x + 0.055, 0.009, zc]}><boxGeometry args={[0.012, 0.02, L]} /></mesh><mesh geometry={g} material={m} position={[PORTA.x + 0.06, 0.006, zc]} scale={[Math.max(0.01, 0.95 * poca), 1, L]} renderOrder={4} /></>); };
/** o fim do corredor: parede, janelinha redonda com a lua e o corrimão da escada (sem isto sobrava céu azul liso) */
const FimCorredor: React.FC = () => (<Traco.Provider value={0.011}><mesh position={[2.6, 1.2, -1.95]} receiveShadow><planeGeometry args={[2.4, 2.6]} /><meshToonMaterial color="#7fc9b8" /></mesh><mesh position={[3.55, 1.2, -0.6]} rotation={[0, -PI / 2, 0]}><planeGeometry args={[3, 2.6]} /><meshToonMaterial color="#7fc9b8" /></mesh><Cx s={[2.4, 0.12, 0.03]} p={[2.6, 0.06, -1.93]} c="#b7aef6" rd={0.01} />
  <group position={[2.28, 1.02, -1.93]}><TM geo={GEO.cyl} c="#ffffff" r={[PI / 2, 0, 0]} s={[0.5, 0.05, 0.5]} /><mesh position={[0, 0, 0.028]}><circleGeometry args={[0.2, 40]} /><meshBasicMaterial color="#2c3690" /></mesh><mesh position={[0.05, 0.05, 0.031]}><circleGeometry args={[0.07, 32]} /><meshBasicMaterial color="#fff6c8" /></mesh>{[[-0.1, -0.06], [-0.05, 0.12], [0.1, -0.1]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.031]}><circleGeometry args={[0.009, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>)}<Cx s={[0.02, 0.42, 0.03]} p={[0, 0, 0.03]} c="#ffffff" rd={0.005} /><Cx s={[0.42, 0.02, 0.03]} p={[0, 0, 0.03]} c="#ffffff" rd={0.005} /></group>
  <mesh position={[2.6, 0.001, -1.2]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.2, 1.6]} /><meshToonMaterial color="#f0c78c" /></mesh><Seg a={[2.95, 0, -1.7]} b={[2.95, 0.62, -1.7]} r={0.035} c="#c9803f" /><TM geo={GEO.sph} c="#ffd23f" p={[2.95, 0.68, -1.7]} s={0.11} /></Traco.Provider>);
const p295b = (c: Ctx): Saida => {
  const { t, tt } = c, sai = 0.3, anda_ = 0.62, cobre = 1.22, dorme = 1.7, cam: Cam = { p: [3.16 - 0.05 * tt, 0.46, 0.6], l: [1.86, 0.53, -0.36], fov: 43 }, q = ease("io", (tt - sai) / 0.34), po = ease("io", (tt - anda_) / 0.7), ab = sm(sai, sai + 0.5, tt);
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, { ag: 0.96, cp: 0.05, np: 0.0, ny: 0.1, o0: 0.95, o1: 0.95, f0: [0.12, 0.34, 0.72], f1: [0.12, 0.26, 0.82], m0: [-0.24, -0.3, 0.55], m1: [-0.24, -0.3, 0.55], h0: "punho", h1: "punho" }]], [sai + 0.1, [F.espanto, { mo: 0.06, mw: 0.28, np: 0.36, gy: -0.8 }], 0.12], [anda_ + 0.42, [F.esperanca, { mc: 0.8, mw: 0.5, np: 0.3, gy: -0.8 }], 0.18], [cobre, { m0: [-0.3, 0.0, 0.5], m1: [-0.3, 0.0, 0.5], sh: 0.7, np: 0.16 }, 0.2], [dorme, [F.dormindo, { mo: 0, mc: 0.75, mw: 0.42, fe: 1, np: 0.3, nr: 0.24, sh: 0.3 }], 0.3, "sm"]]), w: { pos: [1.93, -0.03, -0.52], ry: PI / 2 - 0.34, k: 0.56 } });
  return S(cam, (<><PortaLia ab={0} acesa={false} /><Cx s={[0.03, 0.12, 6]} p={[PORTA.x + 0.07, 0.06, 0.05 + 3.05]} c="#b7aef6" rd={0.01} /><Cx s={[0.03, 0.12, 2]} p={[PORTA.x + 0.07, 0.06, -0.8 - 1.02]} c="#b7aef6" rd={0.01} /><mesh position={[2.4, 0.004, -0.3]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[1.1, 2.6]} /><meshToonMaterial color="#ff9a7d" /></mesh>
    <FioVerde q={q} poca={po} t={t} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1152} seed={5} vida={0.6} /><Manta p={[1.93, 0, -0.52]} ry={PI / 2 - 0.34} s={0.9} mapa={edreT()} sobe={ease("back", (tt - cobre) / 0.26)} t={t} /><FimCorredor /></>),
    { luz: <>{noite([1.95, 0.5, -0.3], 1.3, 0.3 + 0.16 * ab)}{verde([PORTA.x + 0.32, 0.1, -0.3], 0.5 * ab, 1.5)}</>, foco: [1.95, 0.75, -0.48], faixa: 0.8, boke: 1.6, vin: 0.55 });
};
export const CENA29: Plano[] = [
  { id: "29.1", t0: 968.92, f: p291 }, { id: "29.2", t0: 972.56, f: p292 }, { id: "29.3a", t0: 974.67, f: p293a }, { id: "29.3b", t0: 975.72, f: p293b }, { id: "29.4a", t0: 976.41, f: p294a }, { id: "29.4b", t0: 977.16, f: p294b }, { id: "29.5a", t0: 977.69, f: p295a }, { id: "29.5b", t0: 978.74, f: p295b },
];
void P; void anda; void cl; void win; void Seg; void both;
