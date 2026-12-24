// Lote 2 · a festa da Lia (cenas 19 a 21): o vestido de 2015, seu Dorry e seu Brogy, a coroa, o bolo, os biscoitos, o leite, o açucareiro, o tecladinho e os enfeites
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { Def, crianca } from "./cena-util";
import { GIL, LIA, TURMA } from "./elenco";
import { GEO, INK, Seg, TM, desenho, toonM } from "./malha";
import { Cx } from "./mundo";
import { Halo, emis } from "./coisas";
import { PI, V3, cl, mix, rnd, sm } from "./num";
import { CabeloLia, Fino, Gente, GenteP, Saia, V, ell, lathe, liso, once } from "./coisas-l2";
import { J } from "./util-l2";
import { MESA } from "./lugar-cozinha";
import { arte2 } from "../pecas/arte";
import { CopoNovo, PratoNovo } from "../pecas/comida/louca";
import { GarfoNovo } from "../pecas/comida/talher";
import { BoloAniversario, FatiaNova } from "../pecas/comida/bolo";

const Z1 = V(0, 0, 1), Y1 = V(0, 1, 0), COR5 = ["#ff5f7e", "#ffd23f", "#35c4b0", "#5aa2ff", "#ff9a3c"];
const vidro = (op = 0.3) => toonM("#bfe6ff", "skin", undefined, { op, em: "#cfeeff", ei: 0.55 });

// ---------------- o vestido (a mesma renda em duas cores) ----------------
const rendas = (g: G, a: string, b: string, n: number) => {
  const h = 1 / n; g.fillStyle = a; g.fillRect(-1, -0.5, 2, 1);
  for (let i = 0; i < n; i++) { const y = -0.5 + i * h; g.fillStyle = b; g.fillRect(-1, y, 2, h * 0.4); for (let k = -20; k <= 20; k++) { ell(g, k * 0.05, y + h * 0.4, 0.0255, h * 0.17); g.fill(); }
    g.fillStyle = a; for (let k = -20; k <= 20; k++) { ell(g, k * 0.05, y + h * 0.36, 0.009, h * 0.07); g.fill(); ell(g, k * 0.05 + 0.025, y + h * 0.14, 0.007, h * 0.06); g.fill(); } }
};
const vestido = (d: Def) => { for (const q of [640, 256]) desenho(`roupa-${d.id}-${d.top}`, 2, 1, q, (g) => rendas(g, d.top, d.topD, 4)); return desenho(`saia-${d.id}`, 2, 1, 640, (g) => rendas(g, d.top, d.topD, 5)); };
/** a Lia de festa: azul e preto (o que ele é) e branco e dourado (o que o seu Dorry vê) */
export const LIAV: Def = { ...LIA, id: "lia-vb", top: "#2f63d8", topD: "#17132c", legs: "#ffffff", shoe: "#2f63d8", shoeD: "#17132c", arm: 0.86, maoMin: 0.36, hair: "nenhum" as any };
export const LIAVW: Def = { ...LIAV, id: "lia-vw", top: "#fff8ea", topD: "#d99a2e", shoe: "#fff8ea", shoeD: "#d99a2e" };
const saiaVB = vestido(LIAV), saiaVW = vestido(LIAVW);
const Curativo: React.FC = () => (<><Cx s={[0.2, 0.065, 0.03]} p={[0, 0.07, -0.062]} r={[0, 0, 0.6]} c="#f4c9a0" rd={0.03} /><Cx s={[0.07, 0.06, 0.036]} p={[0, 0.07, -0.065]} r={[0, 0, 0.6]} c="#fff0d8" rd={0.014} /></>);
const AneisManga: React.FC<{ d: Def; j: J }> = ({ d, j }) => (<>{[0, 1].flatMap((i) => ([[j.sho[i], j.elb[i], 0.58], [j.elb[i], j.wri[i], 0.34], [j.elb[i], j.wri[i], 0.78]] as [THREE.Vector3, THREE.Vector3, number][]).map(([a, b, u], k) => { const D = b.clone().sub(a).normalize(), c = a.clone().lerp(b, u); return <TM key={`${i}${k}`} geo={GEO.tor} c={d.topD} p={[c.x, c.y, c.z]} q={new THREE.Quaternion().setFromUnitVectors(Z1, D)} s={[d.aR * 2.25, d.aR * 2.25, d.aR * 4]} ol={0.8} />; }))}</>);
export const LiaV: React.FC<Omit<GenteP, "d" | "corpo"> & { d?: Def; branco?: boolean; alto?: number | [number, number]; b?: number | [number, number]; semCurativo?: boolean; bal?: [number, number]; extra?: (j: J) => React.ReactNode }> = ({ d, branco, alto, b, semCurativo, bal, extra, ...r }) => { const D = d ?? (branco ? LIAVW : LIAV);
  return <Gente mao0={semCurativo ? undefined : <Curativo />} mao1={semCurativo ? undefined : <Curativo />} {...r} d={D} cabeca={<><CabeloLia alto={alto} b={b} />{r.cabeca}</>} corpo={(j) => <><Saia d={D} j={j} map={branco ? saiaVW : saiaVB} bainha={0.34} larg={0.52} bal={bal} /><AneisManga d={D} j={j} />{extra?.(j)}</>} />; };

// ---------------- seu Dorry e seu Brogy ----------------
const VELHO: Def = { ...GIL, k: 0.7, leg: 0.8, torso: 1.0, sh: 0.38, arm: 1.0, aR: 0.105, lR: 0.115, girth: 1.3, kind: "sweater", hair: "nenhum" as any, glasses: undefined, paint: undefined, legs: "#5b4a6e", shoe: "#7a4a2a", shoeD: "#4a2a14", face: { ...GIL.face, stache: undefined, my: 0.22, nose: 1.2, bw: 0.06 } };
export const DORRY: Def = { ...VELHO, id: "dorry", top: "#3f86e0", topD: "#2558a8", hairC: "#a9b1d0", face: { ...VELHO.face, brow: "#7f88ad" } };
export const BROGY: Def = { ...VELHO, id: "brogy", top: "#e8483f", topD: "#a5261f", hairC: "#d8763a", face: { ...VELHO.face, brow: "#9c4a1c" } };
const GORRO = new THREE.SphereGeometry(0.55, 72, 36, 0, PI * 2, 0, 1.3);
const la = (id: string, a: string, b: string) => desenho(`la-${id}`, 4, 1, 512, (g) => { g.fillStyle = a; g.fillRect(-2, -0.5, 4, 1); g.strokeStyle = b; g.lineWidth = 0.022; g.lineCap = "round"; for (let i = -24; i < 24; i++) for (let k = 0; k < 9; k++) { const x = (i + 0.5) / 12, y = -0.5 + (k + 0.4) / 9; g.beginPath(); g.moveTo(x - 0.03, y - 0.03); g.lineTo(x, y + 0.03); g.lineTo(x + 0.03, y - 0.03); g.stroke(); } });
const LA: Record<string, THREE.Texture> = { dorry: la("dorry", "#3f86e0", "#2c68bd"), brogy: la("brogy", "#e8483f", "#bd2f28") };
const LOBOS = [...Array.from({ length: 13 }, (_, i) => { const a = (i - 6) / 6, b = Math.abs(a); return { p: [0.5 * Math.sin(a * 1.5), -0.47 + 0.45 * b ** 1.6, 0.08 + 0.32 * Math.cos(a * 1.5)] as V3, s: mix(0.32, 0.2, b) }; }), ...Array.from({ length: 7 }, (_, i) => { const a = (i - 3) / 3, b = Math.abs(a); return { p: [0.34 * Math.sin(a * 1.4), -0.68 + 0.17 * b ** 1.5, 0.2 + 0.2 * Math.cos(a * 1.4)] as V3, s: mix(0.36, 0.28, b) }; }), { p: [0, -0.86, 0.36] as V3, s: 0.26 }];
/** cabeça de velhinho viking: gorro de lã com chifrinhos, barba de cachos e bigode */
export const CabecaViking: React.FC<{ d: Def; inc?: number }> = ({ d, inc = 0 }) => { const barba = d.hairC, escuro = d.topD; return (<>
  <group rotation={[-0.26 + inc, 0, 0]}><TM geo={GORRO} c="#ffffff" map={LA[d.id]} p={[0, 0.02, -0.01]} s={[1, 1.06, 1]} /><TM geo={GEO.tor} c={escuro} p={[0, 0.17, 0]} r={[PI / 2, 0, 0]} s={[1.04, 1.04, 1.25]} /><TM geo={GEO.sph} c="#fff3d8" p={[0, 0.64, 0]} s={0.2} />
    {[-1, 1].map((s) => <group key={s} position={[s * 0.46, 0.34, 0.02]} rotation={[0, 0, -s * 0.62]}><TM geo={GEO.mecha} c="#fff3d8" p={[0, 0.15, 0]} s={[0.17, 0.36, 0.17]} /><TM geo={GEO.tor} c="#e2c48a" r={[PI / 2, 0, 0]} s={[0.17, 0.17, 0.5]} ol={0.8} /></group>)}</group>
  {LOBOS.map((l, i) => <TM key={i} geo={GEO.sphM} c={barba} p={l.p} s={l.s} />)}{[-1, 1].map((s) => <TM key={s} geo={GEO.sphM} c={barba} p={[s * 0.1, -0.14, 0.475]} s={[0.25, 0.12, 0.12]} r={[0, 0, -s * 0.42]} />)}</>); };
export const Velho: React.FC<Omit<GenteP, "d" | "corpo"> & { quem: "dorry" | "brogy"; inc?: number }> = ({ quem, inc, ...r }) => { const d = quem === "dorry" ? DORRY : BROGY; return <Gente {...r} d={d} cabeca={<><CabecaViking d={d} inc={inc} />{r.cabeca}</>} />; };
/** as quatro crianças da festa (amigas da Lia, oito anos) */
export const AMIGOS: Def[] = [0, 5, 6, 8].map((i) => crianca(TURMA[i], 0.8));

// ---------------- em cima da mesa ----------------
const PRATO = lathe(liso([[0.001, 0.002], [0.058, 0.002], [0.066, 0.003], [0.086, 0.0105], [0.1, 0.0165], [0.1005, 0.0185], [0.098, 0.0186], [0.084, 0.0135], [0.066, 0.0062], [0.06, 0.0052], [0.001, 0.0052]], 4), 72);
/** prato de festa (Ø 20 cm; fundo em y = 0,0055) */
const PratoV: React.FC<{ p: V3; c?: string; s?: number }> = ({ p, c = "#ff7f9f", s = 1 }) => (<Fino v={0.0026 * s}><group position={p} scale={s}><TM geo={PRATO} c="#ffffff" rs /><mesh geometry={GEO.torF} rotation={[PI / 2, 0, 0]} position={[0, 0.0152, 0]} scale={[0.183, 0.183, 0.035]} material={toonM(c)} />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * PI * 2; return <mesh key={i} geometry={GEO.sphL} position={[Math.sin(a) * 0.0755, 0.0092, Math.cos(a) * 0.0755]} scale={[0.0066, 0.0026, 0.0066]} material={toonM(COR5[i % 5])} />; })}</group></Fino>);
/** arte 2: `src/pecas/comida/louca.tsx` */
export const Prato: typeof PratoV = (x) => (arte2() ? <PratoNovo p={x.p} s={x.s} c={x.c} des="bolinha" sem={1 + ((x.c ?? "").charCodeAt(2) || 0) % 5} /> : <PratoV {...x} />);
const COPO_P = lathe([[0.001, 0], [0.026, 0], [0.0275, 0.002], [0.0355, 0.082], [0.0375, 0.083], [0.0375, 0.0855], [0.035, 0.0855], [0.0268, 0.004], [0.001, 0.004]], 56);
/** copinho de papel com suco */
export const CopoPapel: React.FC<{ p: V3; c?: string; suco?: string; r?: V3 }> = ({ p, c = "#ffd23f", suco = "#ff9a3c", r }) => (<Fino v={0.0026}><group position={p} rotation={r}><TM geo={COPO_P} c={c} />{[0.026, 0.05].map((y) => <mesh key={y} geometry={GEO.torF} rotation={[PI / 2, 0, 0]} position={[0, y, 0]} scale={[0.0545 + y * 0.2, 0.0545 + y * 0.2, 0.09]} material={toonM("#ffffff")} />)}<mesh geometry={GEO.cyl} position={[0, 0.06, 0]} scale={[0.066, 0.022, 0.066]} material={toonM(suco, "skin")} /></group></Fino>);
/** garfo de 17 cm deitado: dentes para +x, cabo para −x; y = 0 é o tampo. DENTE(i) = ponta de cada dente */
export const DENTE = (i: number): V3 => [0.084, 0.0075, (i - 1.5) * 0.0058];
const GarfoV: React.FC<{ p: V3; r?: V3; s?: number; c?: string }> = ({ p, r, s = 1, c = "#d3dcf0" }) => (<Fino v={0.0011 * s}><group position={p} rotation={r} scale={s}>{[0, 1, 2, 3].map((i) => <React.Fragment key={i}><Seg a={DENTE(i)} b={[0.045, 0.0035, (i - 1.5) * 0.0056]} r={0.0013} r2={0.0019} c={c} /></React.Fragment>)}<TM geo={GEO.sph} c={c} p={[0.036, 0.0038, 0]} s={[0.032, 0.0046, 0.0235]} /><Seg a={[0.026, 0.004, 0]} b={[-0.03, 0.0062, 0]} r={0.0024} r2={0.002} c={c} /><Seg a={[-0.03, 0.0062, 0]} b={[-0.07, 0.003, 0]} r={0.002} r2={0.0034} c={c} /><TM geo={GEO.sph} c={c} p={[-0.074, 0.003, 0]} s={[0.026, 0.0055, 0.0125]} /></group></Fino>);
/** arte 2: `src/pecas/comida/talher.tsx` */
export const Garfo: typeof GarfoV = (x) => (arte2() ? <GarfoNovo p={x.p} r={x.r} s={x.s} /> : <GarfoV {...x} />);
/** bala embrulhada (4 cm de ponta a ponta) */
export const Bala: React.FC<{ p: V3; r?: V3; c?: string; s?: number }> = ({ p, r, c = "#ff5f7e", s = 1 }) => (<Fino v={0.0012 * s}><group position={p} rotation={r} scale={s}>{[-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.cone} c={c} p={[k * 0.0135, 0, 0]} r={[0, 0, k * PI / 2]} s={[0.018, 0.012, 0.007]} /></React.Fragment>)}<TM geo={GEO.sph} c={c} s={[0.02, 0.0165, 0.0165]} />{[-0.004, 0.004].map((x) => <mesh key={x} geometry={GEO.torF} position={[x, 0, 0]} rotation={[0, PI / 2, 0]} scale={[0.0154, 0.0154, 0.012]} material={toonM("#ffffff")} />)}</group></Fino>);
/** confetes no pano: moedinhas de papel de 7 mm */
export const Confetes: React.FC<{ p: V3; r?: [number, number]; n?: number; seed?: number }> = ({ p, r = [0.9, 0.42], n = 60, seed = 1 }) => (<group position={p}>{Array.from({ length: n }, (_, i) => <mesh key={i} geometry={GEO.cyl} position={[(rnd(i + seed) * 2 - 1) * r[0], 0.0006, (rnd(i + seed + 200) * 2 - 1) * r[1]]} rotation={[(rnd(i + 5) - 0.5) * 0.1, 0, (rnd(i + 9) - 0.5) * 0.1]} scale={[0.0072, 0.0006, 0.0072]} material={toonM(COR5[(i + seed) % 5])} receiveShadow />)}</group>);

// ---------------- a coroa de papel ----------------
const ARO_C = lathe([[0.1035, 0], [0.1065, 0], [0.1065, 0.068], [0.1035, 0.068], [0.1035, 0]], 96);
const ESTRELA = (() => { const s = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const a = (i / 10) * PI * 2 + PI / 2, r = i % 2 ? 0.45 : 1; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }); })();
/** coroa de papel (Ø 21 cm, aro 6,8 cm, pontas até 12 cm); frente em +z. Origem na base */
export const CoroaPapel: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number }> = ({ p, r, q, s = 1 }) => (<Fino v={0.0032 * s}><group position={p} rotation={r} quaternion={q} scale={s}><TM geo={ARO_C} c="#ffd23f" />{Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * PI * 2, x = Math.sin(a), z = Math.cos(a); return (<group key={i} position={[x * 0.105, 0, z * 0.105]} rotation={[0, a, 0]}><TM geo={GEO.cone} c="#ffd23f" p={[0, 0.088, 0]} s={[0.078, 0.06, 0.0075]} /><TM geo={GEO.sph} c={COR5[(i * 2) % 5 === 1 ? 0 : (i * 2) % 5]} p={[0, 0.121, 0]} s={0.0145} />{i ? <mesh geometry={GEO.sph} position={[0, 0.034, 0.0012]} scale={[0.019, 0.019, 0.004]} material={toonM(COR5[(i * 3) % 5 === 1 ? 2 : (i * 3) % 5])} /> : <TM geo={ESTRELA} c="#1fb7a4" p={[0, 0.034, 0.001]} s={[0.0185, 0.0185, 0.012]} />}</group>); })}</group></Fino>);

// ---------------- velas e bolo ----------------
const FOGO = once(() => ["#ff8a1e", "#ffc23c", "#fff8d0"].map((c, i) => new THREE.MeshBasicMaterial({ color: c, side: i < 2 ? THREE.BackSide : THREE.FrontSide, fog: false, toneMapped: false })));
/** chama de 3,6 cm com a base em `p`; f 0..1 (encolhe para apagar), deita −1..1 (para +x) */
export const Chama: React.FC<{ p: V3; f?: number; deita?: number; t: number; s?: number; seed?: number; cam?: V3; halo?: number }> = ({ p, f = 1, deita = 0, t, s = 1, seed = 0, cam, halo = 0.5 }) => { if (f <= 0.02) return null; const w = 0.07 * Math.sin(t * 9 + seed * 2.1) + 0.05 * Math.sin(t * 15.3 + seed), h = 1 + 0.08 * Math.sin(t * 12.1 + seed * 1.7), D = Math.abs(deita);
  return (<><group position={p} rotation={[0, 0, -deita * 1.4 - w * (1 + D)]} scale={s * f}>{([[0.0165, 0.0165 * (1 - 0.3 * D), 0.036 * (1 + 0.35 * D)], [0.0128, 0.0118 * (1 - 0.2 * D), 0.0268 * (1 + 0.3 * D)], [0.0092, 0.0074, 0.0168 * (1 + 0.2 * D)]] as V3[]).map(([y, r, H], i) => <mesh key={i} geometry={GEO.mecha} position={[0, y * h, 0]} scale={[r, H * h, r]} material={FOGO()[i]} />)}</group>{cam && halo > 0 ? <Halo p={[p[0], p[1] + 0.016 * s, p[2]]} s={0.16 * s * f} c="#ffb347" op={halo * f} cam={cam} /> : null}</>); };
/** vela de aniversário (6 cm; pavio até 0,066) com a base em `p` */
export const Vela: React.FC<{ p: V3; c?: string; f?: number; deita?: number; t?: number; seed?: number; cam?: V3; halo?: number }> = ({ p, c = "#5aa2ff", f = 0, deita = 0, t = 0, seed = 0, cam, halo }) => (<Fino v={0.0018}><group position={p}><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.03, 0]} s={[0.0108, 0.06, 0.0108]} />{[0.009, 0.024, 0.039, 0.054].map((y) => <mesh key={y} geometry={GEO.torF} position={[0, y, 0]} rotation={[PI / 2 + 0.35, 0, 0]} scale={[0.0104, 0.0112, 0.03]} material={toonM(c)} />)}<Seg a={[0, 0.059, 0]} b={[0.0006, f > 0.02 ? 0.0642 : 0.0665, 0]} r={0.0009} c="#2a1f3d" noOl /><Chama p={[0.0006, 0.0635, 0]} f={f} deita={deita} t={t} seed={seed} /></group>{cam && f > 0.02 && (halo ?? 0.45) > 0 ? <Halo p={[p[0], p[1] + 0.08, p[2]]} s={0.17 * f} c="#ffb347" op={(halo ?? 0.45) * f} cam={cam} /> : null}</Fino>);
const PE_B = lathe(liso([[0.001, 0], [0.058, 0], [0.064, 0.004], [0.05, 0.011], [0.02, 0.018], [0.015, 0.036], [0.022, 0.052], [0.07, 0.0585], [0.15, 0.0615], [0.168, 0.067], [0.169, 0.071], [0.165, 0.0715], [0.15, 0.0685], [0.001, 0.0685]], 4), 80);
const MASSA = lathe(liso([[0.135, 0], [0.1385, 0.006], [0.1385, 0.05], [0.1385, 0.09], [0.134, 0.1], [0.12, 0.104], [0.001, 0.105]], 5), 80), CALDA = lathe(liso([[0.1395, 0.07], [0.1425, 0.08], [0.142, 0.096], [0.135, 0.106], [0.12, 0.11], [0.001, 0.111]], 5), 80);
export const RVELA = 0.088, TOPO_BOLO = 0.0685 + 0.111;
/** onde nasce a vela i (0..7) em relação ao centro do bolo, em ordem da esquerda para a direita */
export const POSVELA = (i: number): V3 => { const a = PI * 1.5 + ((i % 2 ? 1 : -1) * (Math.floor(i / 2) + 0.5) * PI) / 4 * 1; return [Math.sin(a) * RVELA, TOPO_BOLO, Math.cos(a) * RVELA]; };
/** bolo cor-de-rosa no prato de pé (Ø 28 cm); origem no tampo. f(i) e deita(i) mandam nas 8 chamas; `falta` = sem os dois chantilis da ponta esquerda, a sacada onde o herói sobe */
const BoloV: React.FC<{ p: V3; velas?: number; f?: (i: number) => number; deita?: (i: number) => number; t?: number; cam?: V3; halo?: number; falta?: boolean; semVela?: number[] }> = ({ p, semVela = [], velas = 8, f = () => 0, deita = () => 0, t = 0, cam, halo, falta }) => (<><Fino v={0.004}><group position={p}><TM geo={PE_B} c="#bfe0ff" rs /><group position={[0, 0.0685, 0]}><TM geo={MASSA} c="#ffd0e2" rs /><TM geo={CALDA} c="#ff7fae" rs />
  {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * PI * 2 + 0.1 * rnd(i), l = 0.03 + 0.034 * rnd(i + 7); return <TM key={i} geo={GEO.sphM} c="#ff7fae" p={[Math.sin(a) * 0.1405, 0.082 - l * 0.38, Math.cos(a) * 0.1405]} r={[0, a, 0]} s={[0.032, l, 0.012]} ol={0.7} />; })}
  {Array.from({ length: 12 }, (_, i) => { const a = ((i + 0.5) / 12) * PI * 2, x = Math.sin(a) * 0.119, z = Math.cos(a) * 0.119; return falta && (i === 8 || i === 9) ? null : <React.Fragment key={i}><TM geo={GEO.sphM} c="#fff8f0" p={[x, 0.114, z]} s={[0.034, 0.02, 0.034]} ol={0.8} /><TM geo={GEO.mecha} c="#fff8f0" p={[x, 0.127, z]} s={[0.022, 0.026, 0.022]} ol={0.8} /></React.Fragment>; })}
  {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * PI * 2; return <TM key={i} geo={GEO.sphM} c="#fff8f0" p={[Math.sin(a) * 0.143, 0.008, Math.cos(a) * 0.143]} s={[0.034, 0.026, 0.026]} r={[0, a, 0]} ol={0.8} />; })}
  <TM geo={GEO.sphM} c="#fff8f0" p={[0, 0.113, 0]} s={[0.044, 0.022, 0.044]} ol={0.8} /><TM geo={GEO.sph} c="#d3203a" p={[0, 0.131, 0]} s={[0.03, 0.029, 0.03]} ol={0.8} /><mesh geometry={GEO.sphL} position={[-0.007, 0.138, 0.0095]} scale={[0.006, 0.0075, 0.004]} material={toonM("#ffd6de", "skin")} /><Seg a={[0, 0.143, 0]} b={[0.006, 0.158, 0]} r={0.0011} c="#5a8a3a" ol={0.6} /><Seg a={[0.006, 0.158, 0]} b={[0.017, 0.168, 0]} r={0.0011} r2={0.0016} c="#5a8a3a" ol={0.6} /></group></group></Fino>
  {Array.from({ length: velas }, (_, i) => { const q = POSVELA(i); return semVela.includes(i) ? null : <Vela key={i} p={[p[0] + q[0], p[1] + q[1] - 0.004, p[2] + q[2]]} c={["#5aa2ff", "#35c4b0", "#ff9a3c", "#8d6bff"][i % 4]} f={f(i)} deita={deita(i)} t={t} seed={i * 1.3} cam={cam} halo={halo} />; })}</>);
/** arte 2: `src/pecas/comida/bolo.tsx` */
export const Bolo: typeof BoloV = (x) => (arte2() ? <BoloAniversario {...x} /> : <BoloV {...x} />);
const SETOR = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 1, PI / 2 - 0.36, PI / 2 + 0.36, false); s.lineTo(0, 0); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 18 }).rotateX(-PI / 2); })();
/** fatia guardada (10,5 cm, 6 cm de altura) com uma vela só; ponta em `p`, fundo para −z. `f` = chama (0 = apagada) */
const FatiaBoloV: React.FC<{ p: V3; r?: V3; s?: number; vela?: boolean; f?: number; t?: number }> = ({ p, r, s = 1, vela = true, f = 0, t = 0 }) => (<Fino v={0.0026 * s}><group position={p} rotation={r} scale={s}>{([[0, 0.02, "#ffe2a0", 0.105], [0.02, 0.006, "#ff5f8a", 0.1035], [0.026, 0.02, "#ffe2a0", 0.105], [0.046, 0.011, "#ff7fae", 0.108]] as [number, number, string, number][]).map(([y, h, c, R], i) => <TM key={i} geo={SETOR} c={c} p={[0, y, 0]} s={[R, h, R]} rs />)}
  {[-0.027, -0.009, 0.009, 0.027].map((x, i) => <TM key={i} geo={GEO.sphM} c="#fff8f0" p={[x * 1.15, 0.061, -0.096 + Math.abs(x) * 0.12]} s={[0.022, 0.016, 0.022]} ol={0.8} />)}
  {vela ? <Vela p={[0, 0.052, -0.062]} c="#1fb7a4" f={f} t={t} /> : null}</group></Fino>);
/** arte 2: `src/pecas/comida/bolo.tsx` */
export const FatiaBolo: typeof FatiaBoloV = (x) => (arte2() ? <FatiaNova {...x} /> : <FatiaBoloV {...x} />);

// ---------------- biscoitos, leite e açúcar ----------------
/** homenzinho de gengibre de 2,1 cm, em pé, frente para +z, origem nos pés */
export const Biscoito: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number; semPerna?: boolean; c?: string }> = ({ p, r, q, s = 1, semPerna, c = "#c98242" }) => { const G1 = "#fff8f0", O = 0.8; return (<Fino v={0.00052 * s}><group position={p} rotation={r} quaternion={q} scale={s}>
  <TM geo={GEO.sph} c={c} p={[0, 0.0166, 0]} s={[0.0098, 0.0094, 0.0044]} ol={O} /><TM geo={GEO.sph} c={c} p={[0, 0.0092, 0]} s={[0.0096, 0.0122, 0.0046]} ol={O} />{[-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.sph} c={c} p={[k * 0.0062, 0.0112, 0]} s={[0.0096, 0.0048, 0.0042]} r={[0, 0, k * 0.16]} ol={O} />{semPerna && k > 0 ? null : <TM geo={GEO.sph} c={c} p={[k * 0.0029, 0.0036, 0]} s={[0.0052, 0.0088, 0.0043]} r={[0, 0, k * 0.24]} ol={O} />}
    <mesh geometry={GEO.sph} position={[k * 0.0017, 0.0176, 0.0021]} scale={[0.0011, 0.0013, 0.0008]} material={toonM("#2a1f3d")} /><Seg a={[k * 0.0088, 0.0092, 0.0014]} b={[k * 0.0084, 0.0136, 0.0014]} r={0.00034} c={G1} noOl />{semPerna && k > 0 ? null : <Seg a={[k * 0.0018, 0.0012, 0.0018]} b={[k * 0.0056, 0.0021, 0.0015]} r={0.00034} c={G1} noOl />}</React.Fragment>)}
  {[-2, -1, 0, 1].map((i) => <Seg key={i} a={[i * 0.0008, 0.0152 + 0.00022 * (i * i), 0.0022]} b={[(i + 1) * 0.0008, 0.0152 + 0.00022 * (i + 1) ** 2, 0.0022]} r={0.0003} c={G1} noOl />)}{[0.0122, 0.0096, 0.007].map((y) => <mesh key={y} geometry={GEO.sph} position={[0, y, 0.0023]} scale={[0.0015, 0.0015, 0.001]} material={toonM(G1)} />)}{semPerna ? <mesh geometry={GEO.sph} position={[0.0026, 0.0044, 0]} scale={[0.0036, 0.0022, 0.0038]} material={toonM("#f0b878")} /> : null}</group></Fino>); };
/** centro de cada um dos sete lugares na bandeja (o 7º é dele) */
export const LUGAR = (i: number): V3 => [(i - 3) * 0.0262, 0.0068, 0];
const BAND = lathe(liso([[0.001, 0], [0.09, 0], [0.098, 0.002], [0.108, 0.0085], [0.1095, 0.0105], [0.107, 0.0105], [0.097, 0.0045], [0.09, 0.0035], [0.001, 0.0035]], 4), 72);
/** bandeja oval com os biscoitos deitados (cabeça para −z); `sem` tira lugares; o sexto não tem uma perna */
export const Bandeja: React.FC<{ p: V3; sem?: number[]; s?: number }> = ({ p, sem = [6], s = 1 }) => (<Fino v={0.0022 * s}><group position={p} scale={s}><TM geo={BAND} c="#35c4b0" s={[1.12, 1, 0.46]} rs /><mesh geometry={GEO.cyl} position={[0, 0.0042, 0]} scale={[0.19, 0.0012, 0.072]} material={toonM("#fff8f0")} receiveShadow />{Array.from({ length: 7 }, (_, i) => { const l = LUGAR(i); return sem.includes(i) ? null : <Biscoito key={i} p={[l[0], l[1], l[2] + 0.0105]} r={[-PI / 2, 0, (rnd(i + 3) - 0.5) * 0.16]} semPerna={i === 5} />; })}</group></Fino>);
export const COPO_V = lathe(liso([[0.001, 0], [0.027, 0], [0.0305, 0.003], [0.0325, 0.03], [0.035, 0.1], [0.0355, 0.1025], [0.0343, 0.1025], [0.0335, 0.1]], 4), 64), LEITE_V = lathe([[0.001, 0.005], [0.0285, 0.005], [0.031, 0.03], [0.0332, 0.088], [0.0332, 0.0885]], 56), DISCO_F = new THREE.CircleGeometry(1, 72);
const DENTRO_V = lathe([[0.0333, 0.087], [0.0346, 0.1022]], 56);
export const YLEITE = 0.0885, RCOPO = 0.0332;
/** copo de leite (Ø 7 cm, 10 cm). `ondas` = segundos desde cada pancada; `sobe` levanta o leite no meio */
const CopoLeiteV: React.FC<{ p: V3; ondas?: number[]; s?: number }> = ({ p, ondas = [], s = 1 }) => (<Fino v={0.0024 * s}><group position={p} scale={s}><mesh geometry={DENTRO_V} material={toonM("#e3f3ff", "skin", undefined, { side: THREE.BackSide })} /><TM geo={LEITE_V} c="#ffffff" mk="skin" noOl /><group position={[0, YLEITE, 0]}><mesh geometry={DISCO_F} rotation={[-PI / 2, 0, 0]} scale={RCOPO} material={toonM("#ffffff", "skin")} receiveShadow /><mesh geometry={GEO.torF} rotation={[PI / 2, 0, 0]} scale={[RCOPO * 1.94, RCOPO * 1.94, 0.012]} material={toonM("#cfe2fb", "skin")} />
  {ondas.map((u, i) => (u > 0 && u < 0.8 ? <mesh key={i} geometry={GEO.torF} rotation={[PI / 2, 0, 0]} scale={[RCOPO * 2 * cl(0.1 + u * 1.3, 0, 0.96), RCOPO * 2 * cl(0.1 + u * 1.3, 0, 0.96), 0.05 * (1 - u / 0.8)]} material={toonM("#bcd6f8", "skin")} /> : null))}</group>
  <TM geo={COPO_V} c="#e4f6ff" mat={vidro(0.24)} o={4} ol={0.9} /><mesh geometry={GEO.torF} position={[0, 0.102, 0]} rotation={[PI / 2, 0, 0]} scale={[0.0705, 0.0705, 0.018]} material={toonM("#eefaff", "skin")} /></group></Fino>);
/** arte 2: `src/pecas/comida/louca.tsx` */
export const CopoLeite: typeof CopoLeiteV = (x) => (arte2() ? <CopoNovo p={x.p} s={x.s} ondas={x.ondas} liq="leite" cheio={1} /> : <CopoLeiteV {...x} />);
export const facetas = (pts: [number, number][], n = 8) => { const g = lathe(pts, n).toNonIndexed(); g.computeVertexNormals(); return g; };
const PF_A: [number, number][] = [[0.042, 0], [0.056, 0.012], [0.062, 0.045], [0.058, 0.078], [0.052, 0.085]], PF_T: [number, number][] = [[0.056, 0], [0.056, 0.006], [0.04, 0.02], [0.012, 0.027], [0.001, 0.028]];
const ACU = facetas([[0.001, 0], ...PF_A]), ACU_T = facetas(PF_T), ACU_S = facetas([[0.001, 0], [0.039, 0.0015], [0.0525, 0.013], [0.0572, 0.034]]);
/** o mesmo pote girado 22,5°: de perto, uma faceta inteira fica de frente e nenhuma quina corta o rosto dele */
export const [ACU_P, ACU_TP, ACU_SP] = [ACU, ACU_T, ACU_S].map((g) => g.clone().rotateY(PI / 8)), FIO_A = new THREE.TorusGeometry(0.5, 0.0055, 6, 72), BORDA_A = new THREE.TorusGeometry(0.5, 0.0125, 10, 72);
const brilhoM = once(() => new THREE.MeshBasicMaterial({ color: "#eef4ff", transparent: true, opacity: 0.34, depthWrite: false }));
/** vidro de perto: não grava profundidade, senão apaga o rosto (decalque) de quem está atrás dele */
const vidroPM = new Map<number, THREE.Material>();
export const vidroP = (op: number) => { let m = vidroPM.get(op); if (!m) { m = vidro(op).clone(); m.depthWrite = false; vidroPM.set(op, m); } return m; };
/** risco fino sem sombra e sem casca (quina de vidro) */
export const Linha: React.FC<{ a: V3; b: V3; r: number; c: string }> = ({ a, b, r, c }) => { const A = V(...a), d = V(...b).sub(A), L = d.length(); return <mesh geometry={GEO.cyl} position={A.addScaledVector(d, 0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.divideScalar(L))} scale={[2 * r, L, 2 * r]} material={toonM(c, "skin")} />; };
/** contorno de vidro facetado visto de `c` (câmera no espaço do pote): em tinta só as duas quinas da silhueta; as da frente são um fio claro, e a faceta à esquerda ganha um risco duplo de brilho. (A casca de tinta deixaria o fundo do pote preto.) */
const Quinas: React.FC<{ pts: [number, number][]; c: V3; risco?: boolean }> = ({ pts, c, risco }) => {
  const R = Math.max(...pts.map((q) => q[0])) * 0.924, fio = cl(0.0026 * Math.hypot(...c), 0.0004, 0.0009), vis = (k: number) => Math.sin((k * PI) / 4) * c[0] + Math.cos((k * PI) / 4) * c[2] > R, A = Math.atan2(c[0], c[2]), fac = (d: number) => (Math.round((A + d) / (PI / 4)) * PI) / 4;
  return (<>{Array.from({ length: 8 }, (_, i) => { const a0 = vis(i), b0 = vis(i + 1), a = ((i + 0.5) * PI) / 4, P3 = (q: [number, number]): V3 => [Math.sin(a) * q[0], q[1], Math.cos(a) * q[0]]; return a0 || b0 ? pts.slice(1).map((q, k) => <Linha key={`${i}-${k}`} a={P3(pts[k])} b={P3(q)} r={a0 !== b0 ? fio : fio * 0.5} c={a0 !== b0 ? INK : "#ffffff"} />) : null; })}
    {risco ? ([[-0.65, -0.0105, 0.0603, 0.0043, 0.025, -0.12], [-0.65, -0.0045, 0.0615, 0.0016, 0.018, -0.12], [0.65, 0.0125, 0.0285, 0.002, 0.017, 0.18]] as number[][]).map(([d, x, y, w, h, inc], i) => <group key={i} rotation={[0, fac(d), 0]}><mesh position={[x, y, (y > 0.045 ? mix(0.062, 0.058, (y - 0.045) / 0.033) : mix(0.056, 0.062, (y - 0.012) / 0.033)) * 0.924 + 0.0005]} rotation={[inc, 0, -0.16]} material={brilhoM()} renderOrder={6}><planeGeometry args={[w, h]} /></mesh></group>) : null}
    <mesh geometry={FIO_A} position={[0, pts[0][1] + 0.0004, 0]} rotation={[PI / 2, 0, 0]} scale={pts[0][0] * 2} material={toonM(INK, "skin")} /></>); };
/** torrão de açúcar */
export const Torrao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 0.018 }) => <Fino v={0.0012}><Cx s={[s, s, s]} p={p} r={r} c="#ffffff" rd={0.0028} /></Fino>;
/** açucareiro de vidro facetado (Ø 12,4 cm, 8,5 cm). `tampa` = [altura extra, giro, desvio em x] ou false. Com `op` (opacidade do vidro) vira o pote de PERTO: contorno fino pelas quinas, para ver quem está lá dentro; passe `cam` */
export const Acucareiro: React.FC<{ p: V3; tampa?: [number, number, number?] | false; acucar?: number; s?: number; semVidro?: boolean; semTorroes?: boolean; cam?: V3; op?: number }> = ({ p, tampa = [0, 0], acucar = 0.034, s = 1, semVidro, semTorroes, cam = [p[0], p[1] + 1, p[2] + 2], op }) => { const c = [(cam[0] - p[0]) / s, (cam[1] - p[1]) / s, (cam[2] - p[2]) / s] as V3, perto = op !== undefined; return (<Fino v={0.003 * s}><group position={p} scale={s}>{acucar > 0 ? <><mesh geometry={perto ? ACU_SP : ACU_S} position={[0, 0.003, 0]} scale={[1, acucar / 0.034, 1]} material={toonM("#ffffff", "skin")} /><mesh geometry={GEO.sph} position={[0, 0.003 + acucar, 0]} scale={[0.106, 0.018, 0.106]} material={toonM("#ffffff", "soft")} receiveShadow />
  {semTorroes ? null : [[0.024, 0.014, 0.4], [-0.026, 0.018, 1.1], [0.004, -0.028, 0.2]].map(([x, z, a], i) => <Torrao key={i} p={perto ? [x * 1.25, acucar + 0.0145, z > 0 ? z - 0.02 : z] : [x, acucar + 0.016, z]} r={[0.2 * i, a, 0.25]} />)}</> : null}
  {semVidro ? null : perto ? <><TM geo={ACU_P} c="#d9f1ff" mat={vidroP(op)} o={4} noOl sh={false} /><Quinas pts={PF_A} c={c} risco /><mesh geometry={BORDA_A} position={[0, 0.085, 0]} rotation={[PI / 2, 0, 0]} scale={0.105} material={toonM("#eefaff", "skin")} /><mesh geometry={FIO_A} position={[0, 0.0838, 0]} rotation={[PI / 2, 0, 0]} scale={0.1087} material={toonM(INK, "skin")} /></> : <><TM geo={ACU} c="#d9f1ff" mat={vidro(0.3)} o={4} /><mesh geometry={GEO.torF} position={[0, 0.085, 0]} rotation={[PI / 2, 0, 0]} scale={[0.105, 0.105, 0.05]} material={toonM("#eefaff", "skin")} /></>}
  {tampa ? <group position={[tampa[2] ?? 0, 0.086 + tampa[0], 0]} rotation={[0, 0, tampa[1]]}>{perto ? <><TM geo={ACU_TP} c="#d9f1ff" mat={vidroP(0.3)} o={5} noOl sh={false} /><Quinas pts={PF_T} c={c} /><mesh geometry={BORDA_A} position={[0, 0.0014, 0]} rotation={[PI / 2, 0, 0]} scale={0.1115} material={toonM("#eefaff", "skin")} /></> : <TM geo={ACU_T} c="#d9f1ff" mat={vidro(0.42)} o={5} />}<TM geo={GEO.sph} c="#ff7fae" p={[0, 0.036, 0]} s={0.02} /></group> : null}</group></Fino>); };
/** monte de açúcar ou canela derramado no pano */
export const Monte: React.FC<{ p: V3; s?: number; c?: string; h?: number }> = ({ p, s = 0.05, c = "#ffffff", h = 0.3 }) => (<Fino v={0.0012}><group position={p}><TM geo={GEO.sph} c={c} s={[s, s * h, s * 0.8]} rs /><TM geo={GEO.sph} c={c} p={[s * 0.42, 0, s * 0.1]} s={[s * 0.5, s * h * 0.5, s * 0.42]} rs /><TM geo={GEO.sph} c={c} p={[-s * 0.4, 0, -s * 0.08]} s={[s * 0.46, s * h * 0.42, s * 0.4]} rs /></group></Fino>);

// ---------------- o tecladinho ----------------
export const COR_TECLA = ["#ff5f7e", "#ff9a3c", "#ffd23f", "#6fd35a", "#35c4b0", "#5aa2ff", "#8d6bff", "#ff7fd0"];
/** topo da tecla branca i (0..7) no espaço do tecladinho */
export const TECLA = (i: number): V3 => [(i - 3.5) * 0.0415, 0.0365, 0.032];
/** tecladinho de brinquedo (36 × 15 cm), frente para +z, origem na base. `acesas[i]` 0..1 afunda e acende a tecla */
export const Tecladinho: React.FC<{ p: V3; r?: V3; acesas?: number[]; s?: number }> = ({ p, r, acesas = [], s = 1 }) => (<Fino v={0.0028 * s}><group position={p} rotation={r} scale={s}><Cx s={[0.38, 0.028, 0.155]} p={[0, 0.014, 0]} c="#ff6f5e" rd={0.012} /><Cx s={[0.35, 0.012, 0.045]} p={[0, 0.034, -0.05]} c="#ff8a78" rd={0.006} />
  {[-1, 1].map((k) => <group key={k} position={[k * 0.13, 0.0405, -0.05]}>{[-2, -1, 0, 1, 2].flatMap((x) => [-1, 0, 1].map((z) => <mesh key={`${x}${z}`} geometry={GEO.sphL} position={[x * 0.0085, 0, z * 0.0085]} scale={[0.0045, 0.002, 0.0045]} material={toonM("#a83a2e")} />))}</group>)}{["#ffd23f", "#35c4b0", "#5aa2ff"].map((c, i) => <TM key={c} geo={GEO.cyl} c={c} p={[(i - 1) * 0.034, 0.044, -0.05]} s={[0.018, 0.012, 0.018]} />)}
  {COR_TECLA.map((c, i) => { const a = cl(acesas[i] ?? 0), k = TECLA(i); return <group key={i} position={[k[0], -0.0045 * a, 0]}><Cx s={[0.0385, 0.014, 0.088]} p={[0, 0.0295, 0.032]} c={a > 0.25 ? c : "#ffffff"} rd={0.004} /></group>; })}
  {[0, 1, 3, 4, 5].map((i) => <Cx key={i} s={[0.021, 0.014, 0.05]} p={[(i - 3) * 0.0415, 0.039, 0.012]} c="#2a1f3d" rd={0.004} noOl />)}</group></Fino>);

// ---------------- enfeites ----------------
/** chapéu de festa no espaço da cabeça (r 0,5) */
export const ChapeuFesta: React.FC<{ c?: string; c2?: string; inc?: number; s?: number }> = ({ c = "#ff5f9a", c2 = "#ffd23f", inc = 0, s = 1 }) => (<group rotation={[-0.1, 0, inc]}><group position={[0, 0.43, 0]} scale={s}><TM geo={GEO.cone} c={c} p={[0, 0.31, 0]} s={[0.5, 0.66, 0.5]} />{[0.14, 0.3, 0.45].map((y) => <TM key={y} geo={GEO.tor} c={c2} p={[0, y, 0]} r={[PI / 2, 0, 0]} s={[0.5 * (1 - (y + 0.02) / 0.66) + 0.01, 0.5 * (1 - (y + 0.02) / 0.66) + 0.01, 0.35]} noOl />)}<TM geo={GEO.sph} c="#ffffff" p={[0, 0.66, 0]} s={0.17} /></group></group>);
export const Bandeirolas: React.FC<{ a: V3; b: V3; n?: number; cai?: number; t?: number; s?: number }> = ({ a, b, n = 11, cai = 0.26, t = 0, s = 0.17 }) => { const P = (u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u) - cai * 4 * u * (1 - u), mix(a[2], b[2], u)], ry = -Math.atan2(b[2] - a[2], b[0] - a[0]); return (<>{Array.from({ length: n * 2 }, (_, i) => <Seg key={i} a={P(i / (n * 2))} b={P((i + 1) / (n * 2))} r={0.006} c="#fff3d8" noOl />)}{Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, q = P(u); return <group key={i} position={q} rotation={[0.1 * Math.sin(t * 1.7 + i), ry, Math.atan2(cai * 4 * (2 * u - 1), Math.hypot(b[0] - a[0], b[2] - a[2]))]}><TM geo={GEO.cone} c={COR5[i % 5]} p={[0, -s * 0.5, 0]} r={[PI, 0, 0]} s={[s * 0.92, s, 0.014]} ol={0.8} /></group>; })}</>); };
const Balao: React.FC<{ p: V3; ate: V3; c: string; t: number; k: number }> = ({ p, ate, c, t, k }) => { const q: V3 = [p[0] + 0.02 * Math.sin(t * 1.1 + k), p[1] + 0.012 * Math.sin(t * 1.4 + k * 2), p[2]]; return (<><TM geo={GEO.sph} c={c} p={q} s={[0.29, 0.35, 0.29]} /><mesh geometry={GEO.sphL} position={[q[0] - 0.06, q[1] + 0.09, q[2] + 0.115]} scale={[0.05, 0.08, 0.02]} rotation={[-0.5, -0.4, 0.4]} material={toonM("#ffffff")} /><TM geo={GEO.cone} c={c} p={[q[0], q[1] - 0.185, q[2]]} s={[0.05, 0.04, 0.05]} ol={0.7} /><Seg a={[q[0], q[1] - 0.2, q[2]]} b={ate} r={0.0045} c="#fff3d8" noOl /></>); };
/** bandeirolas e balões da cozinha em festa */
export const Enfeites: React.FC<{ t: number; frente?: boolean }> = ({ t, frente }) => (<><Bandeirolas a={[-2.55, 2.32, -1.86]} b={[0.05, 2.36, -1.86]} n={10} t={t} /><Bandeirolas a={[0.05, 2.36, -1.86]} b={[2.55, 2.32, -1.86]} n={10} t={t + 3} /><Bandeirolas a={[2.5, 2.3, -1.7]} b={[2.5, 2.3, 1.6]} n={11} t={t + 1} />{frente ? <Bandeirolas a={[-2.5, 2.4, 0.9]} b={[2.5, 2.4, 0.7]} n={14} t={t + 5} cai={0.2} /> : null}
  {([[-2.25, 1.98, -1.35, "#ff5f7e"], [-1.98, 2.12, -1.5, "#ffd23f"], [-2.1, 1.82, -1.2, "#5aa2ff"], [2.36, 1.78, -1.16, "#ff9a3c"], [2.3, 2.02, -1.4, "#35c4b0"], [2.42, 1.62, -1.42, "#ff7fd0"]] as [number, number, number, string][]).map(([x, y, z, c], i) => <Balao key={i} p={[x, y, z]} ate={i < 3 ? [-2.1, 1.5, -1.45] : [2.45, 1.05, -1.3]} c={c} t={t} k={i} />)}</>);

// ---------------- a mesa posta ----------------
/** altura em que a coroa pousa na borda do prato dela */
export const YCOROA = 0.0185;
/** lugares no tampo: coroa (cadeira vazia, ponta esquerda), prato da Lia, bolo, bandeja, copo de leite, açucareiro, boné do Teo */
export const PC: V3 = [-0.78, MESA, 0.05], PL: V3 = [-0.5, MESA, -0.2], PBOLO: V3 = [0, MESA, -0.3], PBAND: V3 = [0.47, MESA, 0.02], PCOPO: V3 = [0.72, MESA, -0.06], PACU: V3 = [0.72, MESA, 0.2], PBONE: V3 = [0, MESA - 0.05, 0.19];
/** cadeiras da festa: a da Lia, a vazia (dele) e duas do outro lado */
export const CADF: [number, number, number, string?][] = [[-0.5, -0.85, 0], [-1.35, 0.05, PI / 2, "#35c4b0"], [1.4, 0.05, -PI / 2]];
const Guardanapo: React.FC<{ p: V3; ry?: number; c: string }> = ({ p, ry = 0, c }) => <group position={p} rotation={[0, ry, 0]}><Fino v={0.0018}><Cx s={[0.07, 0.003, 0.07]} p={[0, 0.0015, 0]} c={c} rd={0.001} /><Cx s={[0.05, 0.003, 0.07]} p={[-0.008, 0.0045, 0]} r={[0, 0, 0.03]} c={c} rd={0.001} /></Fino></group>;
/** tudo o que está no pano. `sem` tira peças: b bolo, c coroa, d prato da coroa, t bandeja, l leite, a açucareiro, i miudezas da esquerda (perto da Lia), y copo amarelo da direita */
export const MesaFesta: React.FC<{ t: number; sem?: string; velas?: number; f?: (i: number) => number; deita?: (i: number) => number; cam?: V3; ondas?: number[]; semBisc?: number[]; tampa?: [number, number, number?] | false; confete?: number; halo?: number; falta?: boolean; semVela?: number[]; vid?: number }> = ({ t, sem = "", velas = 8, f, deita, cam, ondas, semBisc, tampa, confete = 90, halo, falta, semVela, vid }) => (<>
  {sem.includes("b") ? null : <Bolo p={PBOLO} velas={velas} f={f} deita={deita} t={t} cam={cam} halo={halo} falta={falta} semVela={semVela} />}{sem.includes("d") ? null : <Prato p={PC} c="#1fb7a4" s={1.12} />}{sem.includes("c") ? null : <CoroaPapel p={[PC[0], PC[1] + YCOROA, PC[2]]} r={[0, PI / 2, 0]} />}<Prato p={PL} />
  {sem.includes("t") ? null : <Bandeja p={PBAND} sem={semBisc} />}{sem.includes("l") ? null : <CopoLeite p={PCOPO} ondas={ondas} />}{sem.includes("a") ? null : <Acucareiro p={PACU} tampa={tampa} cam={cam} op={vid} />}
  <Prato p={[0.46, MESA, -0.3]} c="#5aa2ff" /><Prato p={[0.84, MESA, -0.32]} c="#ffb52e" /><Prato p={[0.46, MESA, 0.34]} c="#35c4b0" />
  <CopoPapel p={[0.3, MESA, -0.4]} c="#35c4b0" suco="#ff5f7e" /><CopoPapel p={[0.62, MESA, -0.4]} c="#ff7f9f" /><CopoPapel p={[0.32, MESA, 0.42]} c="#5aa2ff" />{sem.includes("y") ? null : <CopoPapel p={[0.93, MESA, 0.02]} c="#ffd23f" suco="#ff5f7e" />}
  <Garfo p={[0.6, MESA, -0.24]} r={[0, 1.4, 0]} /><Garfo p={[0.34, MESA, 0.3]} r={[0, 1.7, 0]} /><Guardanapo p={[0.88, MESA, 0.38]} ry={0.3} c="#ff7f9f" /><Guardanapo p={[-0.24, MESA, 0.42]} ry={-0.4} c="#ffd23f" />
  {([[0.24, -0.12, 0.4, "#ff5f7e"], [0.3, -0.06, -0.7, "#35c4b0"], [0.62, 0.4, 1.2, "#ff9a3c"], [-0.2, -0.42, 0.3, "#8d6bff"], [0.9, 0.24, 2.2, "#5aa2ff"], [-0.28, -0.08, 0.9, "#ff9a3c"]] as [number, number, number, string][]).map(([x, z, a, c], i) => <Bala key={i} p={[x, MESA + 0.0084, z]} r={[0, a, 0]} c={c} />)}
  {sem.includes("i") ? null : <><CopoPapel p={[-0.34, MESA, -0.36]} c="#ffd23f" suco="#ff5f7e" /><CopoPapel p={[-0.92, MESA, -0.16]} c="#1fb7a4" /><Garfo p={[-0.36, MESA, -0.18]} r={[0, 1.5, 0]} /><Garfo p={[-0.78, MESA, 0.21]} r={[0, 3.05, 0]} /><Guardanapo p={[-0.62, MESA, -0.4]} ry={0.2} c="#ff9a3c" /></>}
  <Confetes p={[0, MESA, 0]} n={confete} /></>);
