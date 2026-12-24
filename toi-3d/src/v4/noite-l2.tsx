// Lote 2 · a cozinha depois da festa (cena 21, serve à 22): a neve de açúcar, o açucareiro em cacos, o herói de 1,38 m com açúcar, a Lia descalça e o copo de água
import React from "react";
import * as THREE from "three";
import { Def } from "./cena-util";
import { HEROI } from "./elenco";
import { GEO, INK, Seg, TM, Traco, desenho, toonM, useTubo } from "./malha";
import { emis } from "./coisas";
import { PI, V3, cl, kf, mix, rnd, sm } from "./num";
import { Cam, Ctx } from "./palco";
import { Fino, Gente, GenteP, V, ell, lathe } from "./coisas-l2";
import { ACU_TP, BORDA_A, Bandeirolas, CADF, COPO_V, ChapeuFesta, Confetes, CopoPapel, CoroaPapel, FIO_A, FatiaBolo, Linha, Monte, PACU, PC, Prato, YCOROA, facetas, vidroP } from "./festa-l2";
import { Cozinha, Hora, MESA, Perto } from "./lugar-cozinha";
import { arte2 } from "../pecas/arte";
import { CopoNovo } from "../pecas/comida/louca";

/** instante do «puf» no filme: a neve, os cacos e o herói grande contam daqui */
export const T0 = 716.5;

// ---------------- a neve de açúcar ----------------
const GRAO = desenho("grao-neve", 1, 1, 64, (g) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); r.addColorStop(0, "#ffffff"); r.addColorStop(0.62, "#ffffff"); r.addColorStop(0.82, "rgba(196,210,255,1)"); r.addColorStop(1, "rgba(150,170,255,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); });
const Pontos: React.FC<{ n: number; k: number; pos: (i: number) => V3 }> = ({ n, k, pos }) => {
  const g = React.useMemo(() => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return q; }, [n]), m = React.useMemo(() => new THREE.PointsMaterial({ map: GRAO, size: k, sizeAttenuation: true, transparent: true, depthWrite: false, fog: false }), [k]);
  const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < n; i++) a.setXYZ(i, ...pos(i)); a.needsUpdate = true; return <points geometry={g} material={m} renderOrder={11} />;
};
/** onde está o grão i no instante t: sobe do açucareiro, para um instante lá em cima, desce feito neve e fica onde caiu */
export const grao = (i: number, t: number): V3 => {
  const [a, b, c, d] = [rnd(i + 1), rnd(i + 701), rnd(i + 1409), rnd(i + 2203)], u = Math.max(0, t - T0 - 0.12 * d), E = 1 - (1 - Math.min(1, u / 0.9)) ** 3, H = 0.95 + 1.45 * Math.sqrt(b), w = Math.max(0, u - 0.95 - 0.2 * d), q = 0.45 * E + 0.55 * sm(0.9, 3.4, u), s = 0.05 * Math.sin(u * 1.7 + i) * cl(w * 2);
  const x = mix(PACU[0], mix(-2.3, 2.4, a), q) + s, z = mix(PACU[2], mix(-1.8, 1.8, c), q) + 0.6 * s, y = mix(MESA + 0.05, H, E) - (0.34 + 0.26 * a) * ((w * w) / (w + 0.4)), chao = Math.abs(x) < 0.95 && Math.abs(z) < 0.5 ? MESA + 0.005 : 0.006;
  return [x, Math.max(y, chao), z];
};
/** a neve inteira; `t` = segundo do filme; com `cam`, some o grão colado na lente */
export const Neve: React.FC<{ t: number; n?: number; cam?: V3 }> = ({ t, n = 1, cam }) => { if (t < T0 || n <= 0) return null; const g = (i: number): V3 => { const q = grao(i, t); return cam && Math.hypot(q[0] - cam[0], q[1] - cam[1], q[2] - cam[2]) < 0.62 ? [0, -5, 0] : q; }; return (<><Pontos n={Math.round(620 * n)} k={0.016} pos={g} /><Pontos n={Math.round(300 * n)} k={0.032} pos={(i) => g(i + 5000)} /><Pontos n={Math.round(70 * n)} k={0.052} pos={(i) => g(i + 9000)} /></>); };
/** o «puf»: o talo sobe do açucareiro, abre em copa no teto e fica lá em cima um instante; embaixo, uma nuvem rasa cobre a mesa. As bolas encolhem até sumir */
export const Coluna: React.FC<{ u: number }> = ({ u }) => (u <= 0 || u > 1.6 ? null : <>{Array.from({ length: 62 }, (_, i) => {
  const k = i < 14 ? 0 : i < 40 ? 1 : 2, a = rnd(i + 3) * PI * 2, q = Math.sqrt(rnd(i + 21)), S = 1 - (1 - cl(u / 0.34)) ** 3, A = 1 - (1 - cl((u - (k === 1 ? 0.1 : 0)) / (k === 1 ? 0.8 : 0.55))) ** 3;
  const h = k === 0 ? (0.08 + 1.62 * (i / 14)) * S : k === 1 ? mix(0.2, 1.62 + 0.16 * rnd(i + 60) - 0.22 * q * A, S) : 0.05 + 0.12 * rnd(i + 60), R = k === 0 ? 0.05 + 0.05 * A : k === 1 ? 0.05 + 1.35 * q * A : 0.06 + 0.78 * q * A;
  const r = (k === 0 ? 0.2 + 0.1 * rnd(i + 40) : k === 1 ? 0.36 + 0.24 * rnd(i + 40) : 0.2 + 0.14 * rnd(i + 40)) * (k === 0 ? kf(u, [[0, 0.3], [0.1, 1, "out"], [0.34, 0.9], [0.62 + 0.3 * rnd(i + 9), 0, "io"]]) : kf(u, [[k === 1 ? 0.08 : 0, 0], [k === 1 ? 0.3 : 0.14, 1, "out"], [0.7, 0.95], [1.1 + 0.4 * rnd(i + 9), 0, "io"]]));
  return r < 0.004 ? null : <TM key={i} geo={GEO.sph} c="#f4f6ff" mk="soft" p={[mix(PACU[0], k === 1 ? 0.35 : 0.42, A) + Math.cos(a) * R, MESA + 0.03 + h, PACU[2] * (k === 1 ? 1 : 0.6) + Math.sin(a) * R * (k === 2 ? 0.55 : 0.8)]} s={k === 2 ? [r * 1.25, r * 0.7, r] : r} noOl sh={false} rs={false} />; })}</>);

// ---------------- açúcar derramado ----------------
const pontilho = (k: string, w: number, h: number, ppu: number, n: number, r: [number, number], den: (x: number, z: number) => number) => new THREE.MeshBasicMaterial({ color: "#e3e9ff", transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, map: desenho(k, w, h, ppu, (g) => { g.fillStyle = "#ffffff"; for (let i = 0; i < n; i++) { const x = (rnd(i + 11) - 0.5) * w, z = (rnd(i + 4801) - 0.5) * h; if (rnd(i + 9311) > den(x, z)) continue; const q = mix(r[0], r[1], rnd(i + 77) ** 2); ell(g, x, z, q, q * 0.9); g.fill(); } }) });
/** no pano: monte perto do açucareiro e um véu ralo; a faixa das pegadinhas (21.8) fica limpa */
const ACU_PANO = pontilho("acucar-pano", 1.88, 0.98, 1000, 5200, [0.0011, 0.0042], (x, z) => { const d = Math.exp(-((x - PACU[0]) ** 2 + (z - PACU[2]) ** 2) / 0.05) + 0.13; return Math.abs(x) < 0.62 && z > -0.36 && z < 0 ? d * 0.08 : d; });
const ACU_CHAO = pontilho("acucar-chao", 4.4, 3.4, 300, 2600, [0.003, 0.0085], (x, z) => 0.28 + 0.6 * Math.exp(-((x - 1.1) ** 2 + (z + 0.6) ** 2) / 1.4));
export const Acucar: React.FC<{ q?: number }> = ({ q = 1 }) => (<><mesh position={[0, MESA + 0.0014, 0]} rotation={[-PI / 2, 0, 0]} material={ACU_PANO} scale={[q, q, 1]}><planeGeometry args={[1.88, 0.98]} /></mesh><mesh position={[0, 0.006, 0]} rotation={[-PI / 2, 0, 0]} material={ACU_CHAO}><planeGeometry args={[4.4, 3.4]} /></mesh>
  {([[0.72, 0.2, 0.17], [0.6, 0.31, 0.08], [0.85, 0.3, 0.07], [0.64, 0.07, 0.06]] as V3[]).map(([x, z, s], i) => <Monte key={i} p={[x, MESA + 0.001, z]} s={s * q} h={0.32} />)}</>);

// ---------------- o açucareiro em cacos ----------------
const ACU_B = facetas([[0.001, 0], [0.042, 0], [0.056, 0.012], [0.06, 0.03]]).rotateY(PI / 8), VID = "#cfe6ff";
const CACO: V3[] = [[0.585, 0.33, 0.3], [0.5, 0.24, 1.4], [0.58, 0.14, 2.2], [0.7, 0.02, 0.8], [0.87, 0.37, 2.7], [0.9, 0.12, 1.9], [0.76, 0.42, 0.1], [0.46, 0.38, 2.4]];
/** pedaço de vidro redondo como bala */
const Caco: React.FC<{ p: V3; r: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.sph} c={VID} s={[0.052, 0.016, 0.04]} /><mesh geometry={GEO.sphL} position={[-0.009, 0.0072, -0.004]} rotation={[0, 0.5, 0]} scale={[0.02, 0.003, 0.007]} material={toonM("#ffffff")} /></group>;
/** `u` = segundos desde o «puf» (câmera lenta): os pedaços abrem em leque e pousam; a tampa vai mais alto e deita */
export const Cacos: React.FC<{ u: number }> = ({ u }) => { const v = (d: number) => cl(u / d); const qt = v(1.3), T: V3 = [mix(PACU[0], 0.47, qt), mix(MESA + 0.09, MESA + 0.052, qt) + 3.4 * qt * (1 - qt), mix(PACU[2], 0.1, qt)]; return (<Fino v={0.0026}>
  {CACO.map(([x, z, a], i) => { const q = v(0.8 + 0.08 * (i % 3)), g = (1 - q) * (6 + i); return <Caco key={i} p={[mix(PACU[0], x, q), mix(MESA + 0.05, MESA + 0.009, q) + (1.1 + 0.5 * rnd(i + 5)) * q * (1 - q), mix(PACU[2], z, q)]} r={[g, a, g * 0.6]} s={1 + 0.5 * Math.sin(PI * q)} />; })}
  <group position={PACU}><TM geo={ACU_B} c={VID} /><TM geo={GEO.sph} c="#ffffff" p={[0, 0.026, 0]} s={[0.112, 0.04, 0.112]} ol={0.6} />{[0.5, 2.5, 4.4].map((a, i) => <group key={i} rotation={[0, a, 0]}><group position={[0, 0.026, 0.058]} rotation={[0.42 * cl(u * 6), 0, 0.12 * (i - 1)]}><TM geo={GEO.sph} c={VID} p={[0, 0.02, 0]} s={[0.044, 0.056 - 0.01 * i, 0.009]} /><mesh geometry={GEO.sphL} position={[-0.008, 0.026, 0.0042]} rotation={[0, 0, 0.4]} scale={[0.006, 0.022, 0.002]} material={toonM("#ffffff")} /></group></group>)}</group>
  <group position={T} rotation={[0, 0.6, mix(0, 1.32, qt) + (1 - qt) * 5 * qt]}><TM geo={ACU_TP} c={VID} /><mesh geometry={BORDA_A} position={[0, 0.0014, 0]} rotation={[PI / 2, 0, 0]} scale={0.1115} material={toonM("#eefaff", "skin")} /><TM geo={GEO.sph} c="#ff7fae" p={[0, 0.036, 0]} s={0.022} /></group></Fino>); };

// ---------------- a cozinha depois da festa ----------------
/** retalho de lua no chão ou no pano: a janela de quatro vidros, torta */
export const Luar: React.FC<{ p: V3; s?: number; ry?: number; op?: number; vies?: number }> = ({ p, s = 1, ry = 0, op = 0.4, vies = 0.5 }) => { const g = React.useMemo(() => { const v: number[] = []; for (const [x, z] of [[-0.24, -0.25], [0.24, -0.25], [-0.24, 0.25], [0.24, 0.25]]) { const P = (a: number, b: number) => [x + a * 0.21 + (z + b * 0.22) * vies, 0, z + b * 0.22]; v.push(...P(-1, -1), ...P(-1, 1), ...P(1, 1), ...P(-1, -1), ...P(1, 1), ...P(1, -1)); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); return q; }, [vies]); return <mesh geometry={g} position={p} rotation={[0, ry, 0]} scale={s} material={emis("#9fb4ff", op)} />; };
const Serpentina: React.FC<{ p: V3; c: string; ry?: number; s?: number }> = ({ p, c, ry = 0, s = 1 }) => { const tb = useTubo(64, 6); tb.c0 = 0.1; tb.c1 = 0.1; return <group position={p} rotation={[0, ry, 0]} scale={s}><TM geo={tb.set(Array.from({ length: 64 }, (_, i) => { const u = i / 63, a = u * PI * 7; return V(-0.3 + 0.6 * u + 0.055 * Math.cos(a), 0.012 + 0.03 * (1 + Math.sin(a)) * (0.4 + 0.6 * Math.sin(PI * u)), 0.055 * Math.sin(a * 0.98)); }), () => [0.0035, 0.011], V(0, 1, 0))} c={c} ol={0.7} /></group>; };
const Murcho: React.FC<{ p: V3; c: string; r?: V3; ate?: V3 }> = ({ p, c, r = [0, 0, 1.3], ate }) => (<><group position={p} rotation={r}><TM geo={GEO.sph} c={c} s={[0.17, 0.215, 0.16]} />{[-0.35, 0.1, 0.5].map((a, i) => <mesh key={i} geometry={GEO.torF} rotation={[0, a, 0]} position={[0, -0.012, 0]} scale={[0.166, 0.21, 0.05]} material={toonM(INK, "skin", undefined, { op: 0.22 })} />)}<TM geo={GEO.cone} c={c} p={[0, -0.118, 0]} s={[0.05, 0.036, 0.05]} ol={0.7} /></group>{ate ? <Seg a={[p[0], p[1] + 0.12, p[2]]} b={ate} r={0.0045} c="#fff3d8" noOl /> : null}</>);
/** o que sobrou da festa: bandeirola solta, bexigas murchas, serpentina, confete e um chapéu no chão */
export const Sobras: React.FC<{ t: number }> = ({ t }) => (<><Bandeirolas a={[-2.55, 2.32, -1.86]} b={[0.05, 2.36, -1.86]} n={10} t={t * 0.4} /><Bandeirolas a={[2.55, 2.32, -1.86]} b={[2.1, 0.98, -1.84]} n={6} cai={0.05} t={t * 0.4} /><Bandeirolas a={[2.5, 2.3, -1.7]} b={[2.5, 2.3, 1.6]} n={11} t={t * 0.4 + 1} />
  <Murcho p={[-2.12, 1.2, -1.32]} c="#5aa2ff" r={[0, 0, PI]} ate={[-2.1, 1.5, -1.45]} /><Murcho p={[2.4, 0.76, -1.22]} c="#ff7fd0" r={[0, 0, PI]} ate={[2.45, 1.05, -1.3]} /><Murcho p={[-1.0, 0.085, 1.1]} c="#ff5f7e" r={[0.3, 0.5, 1.35]} /><Murcho p={[0.62, 0.085, 1.22]} c="#ffd23f" r={[0.2, -0.7, -1.4]} /><Murcho p={[1.72, 0.085, 0.55]} c="#35c4b0" r={[0.2, 0.2, 1.4]} />
  <Serpentina p={[-0.35, 0.004, 0.98]} c="#ff7fae" ry={0.5} /><Serpentina p={[1.12, 0.004, 0.86]} c="#ffd23f" ry={-0.7} s={1.1} /><Serpentina p={[-1.75, 0.004, 0.62]} c="#5aa2ff" ry={1.2} /><Confetes p={[0, 0.0035, 1.05]} r={[2, 0.55]} n={90} seed={4} /><group position={[1.3, 0.075, 1.35]} rotation={[0.2, 0.6, PI / 2 - 0.06]} scale={0.3}><ChapeuFesta c="#ff5f9a" c2="#ffd23f" /></group></>);
export const YPRATO = MESA + 0.0165;
/** ponta do pavio da vela do pedaço guardado */
export const PAVIO_FATIA: V3 = [PC[0] - 0.0164, YPRATO + 0.1155, PC[2] - 0.0063];
/** a cozinha às 11 da noite: lua, porta fechada, mesa arrumada com o prato da coroa e o pedaço guardado. `puf` = já estourou (açúcar e cacos); `coroa` = lugar e giro da coroa (padrão: em cima do prato); `hora` = "noite" com a lâmpada ainda acesa */
export type NoiteP = { c: Ctx; cam: V3; hora?: Hora; puf?: boolean; rel?: number; macro?: boolean; coroa?: { p?: V3; r?: V3; q?: THREE.Quaternion } | false; cad?: typeof CADF; luar?: boolean; lustre?: { bal?: number; acesa?: boolean } | false; /** false = câmera alta, que veria a surpresa por cima da coroa */ fatia?: boolean };
export const Noite: React.FC<NoiteP> = ({ c, cam, hora = "lua", puf = true, rel = 23.7, macro, coroa = {}, cad = CADF, luar = true, lustre = { acesa: false }, fatia = true }) => (<>
  <Cozinha t={c.t} hora={hora} cam={cam} mesa="toalha" cadeiras={cad} festa porta={0} novo={1} relogio={rel} traco={macro ? 0.0014 : undefined} semQuintal={macro} lustre={lustre} /><Sobras t={c.t} />
  <Prato p={[PC[0], MESA, PC[2]]} c="#ffd23f" />{fatia ? <FatiaBolo p={[PC[0] + 0.033, YPRATO, PC[2] + 0.029]} r={[0, 0.95, 0]} s={0.98} /> : null}{coroa ? <CoroaPapel p={coroa.p ?? [PC[0], MESA + YCOROA, PC[2]]} r={coroa.q ? undefined : coroa.r ?? [0, PI / 2, 0]} q={coroa.q} /> : null}
  <CopoPapel p={[0.66, MESA, -0.39]} c="#5aa2ff" /><CopoPapel p={[0.3, MESA + 0.034, 0.42]} c="#ffd23f" r={[PI / 2 - 0.1, 0, 0.9]} />
  {luar ? <><Luar p={[1.0, 0.0075, -1.2]} ry={0.35} s={1.35} op={0.34} /><Luar p={[-0.32, MESA + 0.0017, -0.14]} ry={0.35} s={0.5} op={0.3} /></> : null}{puf ? <><Acucar /><Cacos u={c.t - T0} /></> : null}<Neve t={c.t} n={macro ? 0 : 1} cam={cam} /></>);
/** a mesma cozinha a centímetros do pano: traço fino e o pano detalhado em cada ponto de `panos` */
export const MicroN: React.FC<Omit<NoiteP, "cam" | "macro"> & { cam: Cam; tr?: number; panos?: V3[]; children?: React.ReactNode }> = ({ cam, tr = 0.0012, panos, children, ...r }) => (<Traco.Provider value={tr}><Noite {...r} cam={cam.p} macro />{(panos ?? [cam.l]).map((q, i) => <Perto key={i} k="toalha" p={[q[0], MESA, q[2]]} />)}{children}</Traco.Provider>);

// ---------------- quem está na noite ----------------
const FLOCO: [number, number, number, number][] = [[0, 0.5, 0.12, 0.2], [0.17, 0.45, 0.08, 0.15], [-0.18, 0.45, 0.06, 0.16], [0.05, 0.5, -0.12, 0.16], [-0.1, 0.385, 0.32, 0.075], [0.33, 0.32, 0.04, 0.1], [-0.34, 0.3, 0.0, 0.11]];
/** o herói de 1,38 m com açúcar no cabelo, nos ombros e no capuz; `nariz` = o montinho no nariz */
export const HeroiG: React.FC<Omit<GenteP, "d" | "corpo" | "cabeca"> & { acucar?: number; nariz?: number; d?: Def }> = ({ acucar = 1, nariz = 0, d = HEROI, ...r }) => <Gente d={d} {...r} cabeca={<>{FLOCO.map(([x, y, z, s], i) => <TM key={i} geo={GEO.sph} c="#ffffff" p={[x, y, z]} s={[s * 1.2 * acucar, s * 0.55 * acucar, s * acucar]} ol={0.7} />)}{nariz > 0.02 ? <TM geo={GEO.sph} c="#ffffff" p={[0, 0, 0.5]} s={[0.12 * nariz, 0.075 * nariz, 0.1 * nariz]} ol={0.7} /> : null}</>} corpo={(j) => <>{[0, 1].map((i) => { const q = j.sho[i]; return <TM key={i} geo={GEO.sph} c="#ffffff" p={[q.x * 0.92, q.y + 0.085, q.z]} s={[0.24 * acucar, 0.085 * acucar, 0.19 * acucar]} ol={0.8} />; })}<TM geo={GEO.sph} c="#ffffff" p={[0, j.sho[0].y + 0.08, -0.2]} s={[0.34 * acucar, 0.12 * acucar, 0.2 * acucar]} ol={0.8} /></>} />;
const PE = <><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[0, -0.062, 0.05]} s={[0.17, 0.115, 0.3]} />{[-0.056, -0.018, 0.02, 0.056].map((x, i) => <TM key={i} geo={GEO.sph} c="#ffffff" mk="skin" p={[x, -0.078, 0.19 - 0.012 * i]} s={[0.05, 0.055, 0.075]} ol={0.6} />)}</>;
export const PES: [React.ReactNode, React.ReactNode] = [PE, PE];


// ---------------- o copo de água ----------------
const AGUA = lathe([[0.001, 0.0045], [0.0284, 0.0045], [0.0308, 0.03], [0.0324, 0.07]], 48), DISCO = new THREE.CircleGeometry(1, 56);
const AGUAM = (() => { const m = toonM("#58b0ff", "skin", undefined, { op: 0.78, em: "#5fb4ff", ei: 0.5 }).clone(); m.depthWrite = false; return m; })(), TOPOM = (() => { const m = toonM("#dff4ff", "skin", undefined, { op: 0.95, em: "#dff4ff", ei: 0.6 }).clone(); m.depthWrite = false; m.side = THREE.DoubleSide; return m; })();
/** copo de vidro com água; `r` = grossura do traço (0,0011 de perto; 0,002 a 1 m); `incl` = inclinação da superfície (x, z em rad), que balança e assenta */
const CopoAguaV: React.FC<{ p: V3; cam: V3; incl?: [number, number]; s?: number; r?: number }> = ({ p, cam, incl = [0, 0], s = 1, r = 0.0011 }) => { const dx = cam[0] - p[0], dz = cam[2] - p[2], L = Math.hypot(dx, dz) || 1, [ax, az] = [dz / L, -dx / L], P = (l: number, r: number, y: number): V3 => [ax * l * r, y, az * l * r]; return (<group position={p} scale={s}>
  <mesh geometry={AGUA} material={AGUAM} renderOrder={4} /><mesh geometry={DISCO} material={TOPOM} renderOrder={5} position={[0, 0.07, 0]} rotation={[-PI / 2 + incl[0], incl[1], 0]} scale={0.0322} />
  <mesh geometry={COPO_V} material={vidroP(0.24)} renderOrder={6} />{[-1, 1].map((l) => <React.Fragment key={l}><Linha a={P(l, 0.0298, 0.001)} b={P(l, 0.0325, 0.03)} r={r} c={INK} /><Linha a={P(l, 0.0325, 0.03)} b={P(l, 0.0353, 0.101)} r={r} c={INK} /></React.Fragment>)}
  <mesh geometry={BORDA_A} position={[0, 0.1022, 0]} rotation={[PI / 2, 0, 0]} scale={0.0705} material={toonM("#eefaff", "skin")} /><mesh geometry={FIO_A} position={[0, 0.1006, 0]} rotation={[PI / 2, 0, 0]} scale={0.0726} material={toonM(INK, "skin")} /><mesh geometry={FIO_A} position={[0, 0.0008, 0]} rotation={[PI / 2, 0, 0]} scale={0.0605} material={toonM(INK, "skin")} />
  <mesh geometry={GEO.sphL} position={[ax * -0.02 + (dx / L) * 0.027, 0.055, az * -0.02 + (dz / L) * 0.027]} rotation={[0, Math.atan2(dx, dz), 0]} scale={[0.0055, 0.05, 0.003]} material={toonM("#ffffff", "skin", undefined, { op: 0.8 })} renderOrder={7} /></group>); };
/** arte 2: `src/pecas/comida/louca.tsx` */
export const CopoAgua: typeof CopoAguaV = (x) => (arte2() ? <CopoNovo p={x.p} s={x.s} incl={x.incl} liq="agua" cheio={0.76} /> : <CopoAguaV {...x} />);
