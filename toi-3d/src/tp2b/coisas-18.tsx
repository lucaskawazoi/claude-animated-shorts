// TP2 · peças das cenas 18 e 19: gente molhada, o canto que faz luz e onda, a corda da mãe, a gravata que boia, as marias-chiquinhas que sobem uma de cada vez, a luz que vaza pela fresta da tampa.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx } from "../v4/palco";
import { Def, F, Pose, World, crianca, naCabeca, seq, solve, soma } from "../v4/cena-util";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { P0, V } from "../v4/l1-util";
import { mundo } from "../v4/util-l2";
import { noPeito } from "../v4/coisas-l1";
import { GEO, Traco, desenho } from "../v4/malha";
import { P } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { MOLHADO, emEstado } from "../pecas/roupa/estado";
import { LIA_VESTIDO } from "../pecas/roupa/lia-vestido";
import { PASSANTES } from "../cidade/moradores";
import { COLEGAS, DUDA, GIL, HEROI } from "./gente";
import { AdGilCtx } from "../elenco/gil-corpo";
import type { AdGil } from "../elenco/gil";
import { Curativo } from "./coisas-c04";
import { FioVivo, curva } from "./coisas-c03";
import { Halo, ROSA, VERDE } from "./fios";
import { NO_TETO, RAIO_T } from "./tampa-onibus";
import { EM_CIMA, TETO_F } from "./lugar-18";

export type St = { p: Pose; w: World };
export const ABERTO = { pl0: [-0.79, -0.51, 0.34] as V3, pl1: [0.79, -0.51, 0.34] as V3 };
/** junta a postura de base com a 1ª tecla da cena quando ela também é no segundo 0 (senão o plano abre se mexendo da base para ela) */
export const soma0 = (base: any[], ks: any[]): any[] => (ks[0]?.[0] === 0 ? [[0, [...base, ...ks[0][1]]], ...ks.slice(1)] : [[0, base], ...ks]);
export const est = (u: number, ks: any[], w: Partial<World>): St => ({ p: seq(u, ks as any), w: { ...ABERTO, ...w } as World });
export const cab = (d: Def, s: St, q: V3 = [0, 0, 0]): V3 => naCabeca(d, solve(d, s.p, s.w), q);
/** câmera em volta da cabeça; `yaw` no mundo (0 = de +z) */
export const rosto = (d: Def, s: St, yaw: number, dist: number, o: { x?: number; y?: number; sobe?: number; fov?: number } = {}): Cam => { const h = cab(d, s), x = o.x ?? 0, l: V3 = [h[0] + Math.cos(yaw) * x, h[1] + (o.y ?? 0), h[2] - Math.sin(yaw) * x]; return { p: [l[0] + Math.sin(yaw) * dist, l[1] + (o.sobe ?? 0.04), l[2] + Math.cos(yaw) * dist], l, fov: o.fov ?? 36, near: 0.03 }; };

// ---------------- quem ----------------
const molha = (d: Def): Def => ({ ...d, id: `${d.id}-molhado`, pessoa: { ...d.pessoa!, roupa2: emEstado(d.pessoa!.roupa2!, MOLHADO) } });
/** ele, encharcado, sem as pulseiras (o rio levou). O topete do rosto novo quase não obedece a `tu`; aqui ele obedece: 0 em pé … 1 caído de verdade, pesado de água */
export const HER18: Def = (() => { const m = molha(HEROI), C = m.pessoa!.Cabelo as React.FC<any>; return { ...m, pessoa: { ...m.pessoa!, Cabelo: (p: any) => <C {...p} sx={(p.sx ?? 0) + 0.75 * cl(p.tu)} tu={0.05 * cl(p.tu)} p={{ ...p.p, ct: "alma", cf: cl(p.tu) }} /> } }; })();
export const GIL18: Def = molha(GIL);
export const MENOR_A: Def = { ...crianca(PASSANTES[0]), id: "menor-a18" } as Def;
export const MENOR_B: Def = { ...crianca(PASSANTES[3]), id: "menor-b18" } as Def;
const Chiq = React.createContext<[number, number] | null>(null);
/** a Lia do coral com as marias-chiquinhas soltas uma da outra: `<Lia18 ch={[amarela, azul]}>`, 0 caída … 1 em pé */
export const LIA18: Def = { ...LIA_VESTIDO, pessoa: { ...LIA_VESTIDO.pessoa!, Cabelo: (p: any) => { const q = React.useContext(Chiq), C = LIA_VESTIDO.pessoa!.Cabelo!; return q ? <C {...p} tu={(q[0] + q[1]) / 2} sx={p.sx * 0.4 + (0.95 * (q[0] - q[1])) / 2.2} /> : <C {...p} />; } } };
export const Lia18: React.FC<Omit<React.ComponentProps<typeof V>, "d"> & { ch?: [number, number] }> = ({ ch, ...r }) => <Chiq.Provider value={ch ?? null}><V {...r} d={LIA18} /></Chiq.Provider>;
export const Eu18: React.FC<Omit<React.ComponentProps<typeof V>, "d">> = (r) => <V {...r} d={HER18} mao1={<Curativo />} />;

/** as caras dele quando não há plateia: sem o meio sorriso que o rosto novo põe sozinho em toda cara parada (`mr` alto desliga) */
const SEM = { mr: 0.7, mo: 0, ms: 0, la: 0 };
export const CALMO: any = { ...F.neutro, ...SEM, mc: -0.06, mw: 0.42, o0: 1.04, o1: 1.04, a0: 0.9, a1: 0.9, b0: 0.2, b1: 0.2 }, ESPERA: any = { ...F.esperanca, ...SEM, mc: 0.12, mw: 0.42, a0: 1.1, a1: 1.1, b0: 0.3, b1: 0.3 }, TRISTE: any = { ...F.murcha, ...SEM, mc: -0.18, mw: 0.42, o0: 1.12, o1: 1.12, es: 1.04, a0: 1.1, a1: 1.1, b0: 0.25, b1: 0.25 }, FIRME: any = { ...F.determinado, ...SEM, mr: 0.55, mc: 0.05, a0: -0.3, a1: -0.3, b0: -0.1, b1: -0.1, la: 0.2 };

// ---------------- o canto ----------------
/** a pausa cantada (1.034,86 a 1.040,25): seis notas, as de `lia-longe.wav`, começando em `CANTO` */
export const CANTO = 1035.15, NOTAS = [0, 0.535, 1.07, 2.07, 2.605, 3.14].map((x) => CANTO + x);
export const toca = (t: number) => cl(NOTAS.reduce((a, n) => a + (t > n ? Math.exp(-(t - n) * 2.4) * Math.min(1, (t - n) * 30) : 0), 0));
/** anéis na água, um por nota, saindo de `p` */
export const aneis = (t: number, p: V3, k = 1): [number, number, number, number][] => NOTAS.map((n) => [p[0], p[2], t - n, k] as [number, number, number, number]).filter((o) => o[2] > 0 && o[2] < 4);
/** luz que corre pelo fio e chega à mão no instante da nota. `P` vai de longe para perto */
export const Notas18: React.FC<{ P: V3[]; t: number; cam: V3; s?: number; vai?: number }> = ({ P, t, cam, s = 0.34, vai = 0.55 }) => { const C = curva(P); return <>{NOTAS.map((n, i) => { const u = 1 + (t - n) / vai; if (u < 0 || u > 1.25) return null; const q = C.getPointAt(cl(u)), f = 1 - sm(1, 1.25, u); return <React.Fragment key={i}><Halo p={[q.x, q.y, q.z]} s={s * 2.2} cam={cam} c={ROSA} op={0.7 * f} o={11} /><Halo p={[q.x, q.y, q.z]} s={s * 0.7} cam={cam} c="#fff0f6" op={f} o={12} /></React.Fragment>; })}</>; };
/** boca de quem canta com medo: sílaba curta, respiro no meio; `f` = fase de cada um */
export const canto = (t: number, f = 0) => { const x = (((t + 0.02 * f) * 1.86) % 8) - 7; return x > 0 ? 0.03 : 0.14 + 0.34 * Math.abs(Math.sin((t * 1.86 + 0.06 * f) * PI)); };
export const CANTAM = [F.esperanca, F.nervoso, F.esperanca, F.neutro, F.esperanca, F.nervoso, F.neutro, F.esperanca];
const caraC = (t: number, i: number, o: any = {}): Pose => { const m = canto(t, i), q = Math.floor(t * 0.62 + i * 0.37), g = [-0.5, 0.35, 0, 0.6, -0.2][((q % 5) + 5) % 5]; return P0(CANTAM[i % 8], { sweat: 0, mv: 0, mo: m, mr: 0.75, mw: 0.4 + 0.06 * (i % 3), mc: -0.05, te: 0.12, tears: 0, a0: 0.9, a1: 0.9, b0: 0.35 + 0.2 * m, b1: 0.35 + 0.2 * m, o0: i % 5 === 3 ? 0 : 1.02, o1: i % 5 === 3 ? 0 : 1.02, fe: i % 5 === 3 ? -0.6 : 0, gx: g * 0.8, ny: 0.2 * g, np: -0.08 - 0.1 * m, sh: 0.22 + 0.12 * Math.sin(t * 2 + i), cr: 0.05 * Math.sin(t * 1.86 * PI * 0.5 + i * 0.5), tu: 0.3 }, o); };
const topo = new Map<string, number>(), alto = (d: Def) => { let a = topo.get(d.id); if (a === undefined) topo.set(d.id, (a = naCabeca(d, solve(d, P0({}), { pos: [0, 0, 0], ry: 0 } as World), [0, 0.5, 0])[1])); return a; };
/** onde cada um da turma fica: de pé no encosto, dois por banco, segurando no cano, no ombro do outro, no próprio boné */
const LUG: [number, number, number, any][] = [[-0.84, -4.05, 0.16, { m1: [0.12, 0.1, 0.5], h1: "aberta" }], [-0.33, -3.98, 0.08, { m0: [-0.1, -0.12, 0.6], m1: [-0.1, -0.12, 0.6], h0: "punho", h1: "punho" }], [0.2, -4.06, -0.08, { m0: [0.1, 0.8, 0.2], h0: "punho" }], [0.8, -4.3, -0.2, { m0: [0.3, 0.1, 0.45], h0: "aberta" }], [-0.45, -4.85, 0.14, { m0: [-0.12, -0.2, 0.5], h0: "aberta" }], [-0.06, -4.72, 0.04, { m1: [0.1, 0.8, 0.2], h1: "punho" }], [0.38, -4.85, -0.1, { m0: [-0.16, -0.08, 0.58], m1: [-0.16, -0.08, 0.58], h0: "punho", h1: "punho" }], [0.86, -5.5, -0.16, { m1: [-0.05, -0.3, 0.5], h1: "aberta" }]];
export const turmaSt = (i: number, t: number): St => { const [x, z, ry, o] = LUG[i], d = COLEGAS[i]; return { p: caraC(t, i, { m0: [0.05, -0.7, 0.2], m1: [0.05, -0.7, 0.2], ...o }), w: { pos: [x, Math.min(1.44, (i > 3 ? 2.64 : i === 1 || i === 2 ? 2.38 : 2.52) - alto(d)) + 0.008 * Math.sin(t * 1.9 + i), z], ry, ...ABERTO } as World }; };
export const Turma18: React.FC<{ c: Ctx; cam: V3; q?: number; so?: number[]; lod?: 0 | 1 | 2; escuro?: boolean }> = ({ c, cam, q = 700, so, lod }) => <>{COLEGAS.slice(0, 8).map((d, i) => (so && !so.includes(i) ? null : <V key={i} c={c} d={d} cam={cam} q={q} lod={(lod ?? (i > 3 ? 1 : 0)) as any} seed={i + 1} vida={0.5} at={(u) => turmaSt(i, c.t - c.tt + u)} />))}</>;
/** a Duda com os dois menores: o queixo em cima da cabeça de um */
const D0: V3 = [0.62, 1.24, -3.05];
export const dudaSt = (t: number, o: any = {}): St => ({ p: { ...caraC(t, 2, { o0: 0.95, o1: 0.95, fe: 0, gx: -0.35, gy: -0.1, ny: -0.12, np: -0.02, cp: 0.02, h0: "aberta", h1: "aberta", ...o }) }, w: { pos: [D0[0], D0[1] + 0.008 * Math.sin(t * 1.9), D0[2]], ry: -0.18, ...ABERTO, w0: [[D0[0] - 0.36, D0[1] + 0.5, D0[2] + 0.24], 1], w1: [[D0[0] + 0.3, D0[1] + 0.5, D0[2] + 0.28], 1], al0: 1.15, al1: 1.15 } as World });
const KA = 0.31, KB = 0.3;
export const menorSt = (k: 0 | 1, t: number, o: any = {}): St => { const d = k ? MENOR_B : MENOR_A, K = k ? KB : KA, h = (alto(d) * K) / d.k, y = k ? 2.02 : 2.03; return { p: caraC(t, k ? 5 : 0, { m0: [-0.2, 0.1, 0.45], m1: [-0.2, 0.1, 0.45], h0: "punho", h1: "punho", np: -0.02, ...o }), w: { pos: [D0[0] + (k ? 0.23 : -0.13), y - h + 0.008 * Math.sin(t * 1.9), D0[2] + (k ? 0.2 : 0.29)], ry: k ? -0.35 : 0.12, k: K, ...ABERTO } as World }; };
export const DudaTres: React.FC<{ c: Ctx; cam: V3; q?: number; oD?: any; oA?: (u: number) => any; oB?: (u: number) => any }> = ({ c, cam, q = 900, oD, oA, oB }) => { const T = c.t - c.tt; return <><V c={c} d={DUDA} cam={cam} q={q} seed={12} vida={0.5} at={(u) => dudaSt(T + u, typeof oD === "function" ? oD(u) : oD)} /><V c={c} d={MENOR_A} cam={cam} q={q} seed={13} vida={0.4} at={(u) => menorSt(0, T + u, oA?.(u))} /><V c={c} d={MENOR_B} cam={cam} q={q} seed={14} vida={0.4} at={(u) => menorSt(1, T + u, oB?.(u))} /></>; };
/** a Lia em pé no encosto, embaixo da tampa */
export const L0: V3 = [-0.52, 1.63, -3.2];
export const liaSt = (t: number, o: any = {}, w: Partial<World> = {}): St => ({ p: { ...caraC(t, 0, { fe: 0, m0: [-0.12, -0.15, 0.58], m1: [-0.12, -0.15, 0.58], h0: "punho", h1: "punho", tu: 0.1, ...o }) }, w: { pos: [L0[0], L0[1] + 0.006 * Math.sin(t * 1.9), L0[2]], ry: 0.18, ...ABERTO, ...w } as World });
/** o professor, de costas para o motorista, regendo para o fundo (−z) */
export const G0: V3 = [0.3, 0.64, -1.62];
export const regeSt = (t: number, o: any = {}, w: Partial<World> = {}): St => { const b = t * 1.86 * PI, x = Math.sin(b / 2), y = Math.abs(Math.sin(b / 2 + 0.6)); return { p: P0(F.esperanca, { mc: 0.25, sweat: 0, b0: 0.3, b1: 0.3, a0: 0.35, a1: 0.35, m0: [0.28 + 0.2 * x, 0.14 + 0.24 * y, 0.5], m1: [0.28 + 0.2 * x, 0.14 + 0.24 * y, 0.5], h0: "pinca", h1: "solta", np: 0.1 - 0.06 * y, cp: 0.03, cr: 0.05 * x, nr: 0.04 * x, ny: 0.16 * Math.sin(t * 0.9), gx: 0.4 * Math.sin(t * 0.9), gy: -0.15, mo: 0.6 * canto(t, 3), mr: 0.7 }, o), w: { pos: G0, ry: PI, ...ABERTO, ...w } as World }; };
/** `a(u)` = tufos, bigode etc. (`AdGil`) */
export const Gil18: React.FC<Omit<React.ComponentProps<typeof V>, "d"> & { a?: () => AdGil }> = ({ a, ...r }) => <AdGilCtx.Provider value={a?.() ?? { vida: 0.35 }}><V {...r} d={GIL18} /></AdGilCtx.Provider>;

// ---------------- a gravata que boia ----------------
const gravT = () => desenho("c18-gravata", 0.12, 0.9, 700, (g) => { const x = g as unknown as CanvasRenderingContext2D; x.fillStyle = "#ff9a3c"; x.fillRect(-0.06, -0.45, 0.12, 0.9); x.fillStyle = "#fff0d2"; for (let i = 0; i < 9; i++) { x.save(); x.translate(0, -0.42 + i * 0.105); x.rotate(-0.5); x.fillRect(-0.12, -0.012, 0.24, 0.024); x.restore(); } x.strokeStyle = "rgba(150,70,10,0.28)"; x.lineWidth = 0.0025; for (let j = 0; j < 80; j++) { x.beginPath(); const y = -0.45 + j * 0.0113; x.moveTo(-0.06, y); for (let k = 1; k <= 12; k++) x.lineTo(-0.06 + k * 0.01, y + (k % 2 ? 0.004 : 0)); x.stroke(); } });
/** sai do colarinho `a`, desce até a água e deita nela para o lado de `dir`, ondulando */
export const Gravata18: React.FC<{ a: V3; dir: V3; y: number; t: number; L?: number; s?: number }> = ({ a, dir, y, t, L = 0.6, s = 1 }) => { const n = 26, pos: number[] = [], uv: number[] = [], ix: number[] = [], h = Math.max(0.01, a[1] - y - 0.012), D = new THREE.Vector3(dir[0], 0, dir[2]).normalize(), N = new THREE.Vector3(-D.z, 0, D.x);
  for (let i = 0; i <= n; i++) { const u = (i / n) * L, na = Math.max(0, u - h * 1.1), k = sm(0, h * 1.25, u), des = 0.05 * Math.sin(na * 9 - t * 2.1) * Math.min(1, na * 5), yy = u < h * 1.1 ? mix(a[1], y + 0.012, k) : y + 0.012 + 0.009 * Math.sin(na * 16 - t * 3.4), an = 0.05 * k + na, w = s * mix(0.032, 0.052, i / n) * (i === n ? 0.12 : i === n - 1 ? 0.6 : 1), tw = 0.35 * Math.sin(na * 7 - t * 2.4) * Math.min(1, na * 4); for (const e of [-1, 1]) { pos.push(a[0] + D.x * an + N.x * (des + e * w), yy + e * w * tw * 0.4, a[2] + D.z * an + N.z * (des + e * w)); uv.push(e < 0 ? 0 : 1, 1 - i / n); } if (i < n) { const q = i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return <mesh geometry={g} material={mat("malha", "#ffffff", { map: gravT(), lado: THREE.DoubleSide, r: [0.3, 0.5] })} castShadow frustumCulled={false} />; };

// ---------------- fio, corda, pingo ----------------
/** o fio rosa, por pontos, com tremor de corda perto da mão. `P` de longe para perto */
export const Rosa18: React.FC<{ P: V3[]; cam: V3; t: number; w?: number; treme?: number; op?: number; n?: number; pulso?: number; aura?: number }> = ({ P, cam, t, w = 0.013, treme = 0, op = 1, n = 90, pulso, aura = 1 }) => { const C = curva(P), Q = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, q = C.getPointAt(u), a = treme * Math.sin(PI * u) * (Math.sin(u * 46) * Math.sin(t * 61) + 0.5 * Math.sin(u * 92) * Math.sin(t * 83)); return [q.x + 0.4 * a, q.y + a + 0.006 * Math.sin(u * 20 - t * 2), q.z] as V3; }); return <FioVivo P={Q} cam={cam} w={w} c={ROSA} op={op} ponta={0} pulso={pulso} aura={aura} add />; };
/** a corda da mãe: torcida, encharcada, pingando */
export const CordaMae: React.FC<{ P: V3[]; r?: number; t?: number }> = ({ P: A, r = 0.02 }) => { const C = curva(A), n = 120, L = C.getLength(), g = [0, 1, 2].map((k) => { const Q = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, q = C.getPointAt(u), a = u * L * 34 + (k * 2 * PI) / 3; return new THREE.Vector3(q.x + r * 0.55 * Math.cos(a), q.y + r * 0.55 * Math.sin(a), q.z + r * 0.3 * Math.sin(a + 1)); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Q), 240, r * 0.62, 6); }); return <Traco.Provider value={0.005}>{g.map((x, k) => <mesh key={k} geometry={x} material={mat("corda", ["#d8a45a", "#c8924a", "#e2b36c"][k])} castShadow frustumCulled={false} />)}</Traco.Provider>; };
/** volta da corda na cintura dele */
export const cintura = (s: St, q: V3 = [0.16, 0.12, -0.24]): V3 => { const j = solve(HER18, s.p, s.w), v = j.pel.clone().add(new THREE.Vector3(...q)).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** pingos que caem de um ponto (mão, topete, manga) */
export const Pinga: React.FC<{ p: V3; t: number; ate: number; n?: number; r?: number; s?: number; seed?: number }> = ({ p, t, ate, n = 5, r = 0.05, s = 0.02, seed = 0 }) => <>{Array.from({ length: n }, (_, i) => { const u = (t * 1.35 + rnd(i * 3 + seed)) % 1, y = p[1] - 2.6 * u * u; return y < ate ? null : <P key={i} geo={GEO.sphL} p={[p[0] + r * (rnd(i * 7 + seed) - 0.5) * 2, y, p[2] + r * (rnd(i * 11 + seed) - 0.5) * 2]} s={[s * 0.75, s * (1 + 0.8 * u), s * 0.75]} m="vidro" c="#d8ecff" sh={false} />; })}</>;
/** as gotas no rosto (choro ou rio?): descem da franja pela bochecha, do lado de fora do olho */
export const maoDe = (d: Def, s: St, i: 0 | 1, dy = 0): V3 => mundo(solve(d, s.p, s.w), i, dy);
export const topeteDe = (s: St): V3 => cab(HER18, s, [0.0, 0.5, 0.1]);
/** o pedaço do fio que sobe da mão ao topete por fora do rosto. `lado` +1 = lado +x do mundo */
export const sobeFio = (s: St, m: V3, lado = 1): V3[] => { const h = cab(HER18, s), T = topeteDe(s); return [m, [h[0] + lado * 0.42, mix(m[1], h[1], 0.55), mix(m[2], h[2], 0.6)], [h[0] + lado * 0.4, h[1] + 0.16, h[2]], T]; };
/** as duas mãos, a mais distante (−z) primeiro: o fio passa pelas duas */
export const duasMaos = (s: St): V3[] => [maoDe(HER18, s, 0), maoDe(HER18, s, 1)].sort((a, b) => a[2] - b[2]);
export const peitoDe = (d: Def, s: St, q: V3 = [-0.158, -0.312, 0.252]): V3 => noPeito(solve(d, s.p, s.w), q).p;

// ---------------- em cima do teto ----------------
/** ponto na borda da tampa, por cima: `ang` 0 = para a câmera (+z) */
export const naBorda = (ang: number, sobe = 0, sai = 0): V3 => [EM_CIMA[0] + (RAIO_T + 0.03 + sai) * Math.sin(ang), TETO_F + 0.105 + sobe, EM_CIMA[2] + (RAIO_T + 0.03 + sai) * Math.cos(ang)];
/** ele ajoelhado atrás da tampa, olhando para +z, as duas mãos nela. `g` = quanto as mãos já rodaram */
/** cabeça baixa por cima da tampa, como no pote */
export const noTeto = (u: number, ks: any[], g = 0, w: Partial<World> = {}): St => est(u, soma0([CALMO, { h0: "aberta", h1: "aberta", ag: 0.62, cp: 0.42, sh: 0.1, tu: 1 }], ks), { pos: [EM_CIMA[0], TETO_F - 0.1, EM_CIMA[2] - 0.52], ry: 0, w0: [naBorda(-(PI / 2 - 0.05) + g, 0, 0.02), 1], w1: [naBorda(PI / 2 - 0.05 + g, 0, 0.02), 1], al0: 1.3, al1: 1.3, pl0: [-0.9, 0.1, -0.2], pl1: [0.9, 0.1, -0.2], wf0: [[EM_CIMA[0] - 0.16, TETO_F + 0.05, EM_CIMA[2] - 0.98], 1], wf1: [[EM_CIMA[0] + 0.16, TETO_F + 0.05, EM_CIMA[2] - 0.98], 1], ...w });
/** a luz que escapa em volta da tampa inteira: anel deitado, metade rosa, metade verde, e raios que sobem. `k` 0..1 */
let RG: THREE.BufferGeometry | null = null;
const raioG = () => { if (RG) return RG; const n = 120, pos: number[] = [], col: number[] = [], ix: number[] = [], A = new THREE.Color(ROSA), B = new THREE.Color(VERDE), W = new THREE.Color("#ffffff"); for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * PI, k = 0.5 + 0.5 * Math.sin(a * 1 + 0.7), C = A.clone().lerp(B, sm(0.35, 0.65, k)), h = 0.6 + 0.4 * rnd(Math.round((i % n) / 3)); for (const [r, y, op, b] of [[0.29, 0, 1, 0.65], [0.315, 0.035 * h, 0.7, 0.15], [0.37, 0.16 * h, 0.2, 0], [0.45, 0.38 * h, 0, 0]] as const) { const c = C.clone().lerp(W, b); pos.push(r * Math.sin(a), y, r * Math.cos(a)); col.push(c.r, c.g, c.b, op); } if (i < n) for (let j = 0; j < 3; j++) { const q = i * 4 + j; ix.push(q, q + 4, q + 1, q + 4, q + 5, q + 1); } } RG = new THREE.BufferGeometry(); RG.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); RG.setAttribute("color", new THREE.Float32BufferAttribute(col, 4)); RG.setIndex(ix); return RG; };
const RM: THREE.MeshBasicMaterial[] = [];
export const Fresta18: React.FC<{ p?: V3; k: number; h?: number; o?: number }> = ({ p = [EM_CIMA[0], TETO_F + 0.032, EM_CIMA[2]], k, h = 1, o = 0 }) => { if (k < 0.01) return null; const m = (RM[o] ??= new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false, blending: THREE.AdditiveBlending })); m.opacity = k; return <mesh geometry={raioG()} material={m} position={p} scale={[1, h, 1]} renderOrder={12} frustumCulled={false} />; };
/** o fio verde dá a volta na tampa como linha no carretel: `u` 0..1 = quanto já andou; de `a` (peito dele) → volta → some na fresta */
export const VoltaVerde: React.FC<{ a: V3; u: number; cam: V3; t: number; w?: number; voltas?: number }> = ({ a, u, cam, t, w = 0.011, voltas = 1.35 }) => { const A0 = 0.35, R = RAIO_T + 0.012, n = 150, P: V3[] = [], b: V3 = [EM_CIMA[0] + R * Math.sin(A0), TETO_F + 0.15, EM_CIMA[2] + R * Math.cos(A0)], m: V3 = [mix(a[0], b[0], 0.5) + 0.05, Math.max(a[1], b[1]) + 0.05, mix(a[2], b[2], 0.6)]; const C = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)); const N = Math.max(3, Math.round(n * cl(u))); for (let i = 0; i <= N; i++) { const x = i / n; if (x < 0.22) { const q = C.getPoint(x / 0.22); P.push([q.x, q.y + 0.006 * Math.sin(x * 60 - t * 5), q.z]); } else { const v = (x - 0.22) / 0.78, g = A0 + v * voltas * 2 * PI; P.push([EM_CIMA[0] + (R + 0.004) * Math.sin(g), TETO_F + mix(0.15, 0.036, sm(0, 0.96, v)), EM_CIMA[2] + (R + 0.004) * Math.cos(g)]); } } return P.length < 3 ? null : <FioVivo P={P} cam={cam} w={w} c={VERDE} ponta={u < 1 ? 0.8 : 0.35} haloK={0.8} add />; };
/** por dentro: o fio verde desce da tampa até `b` (o peito dela). `u` 0..1 */
export const DesceVerde: React.FC<{ b: V3; u: number; cam: V3; t: number; w?: number; a?: V3 }> = ({ b, u, cam, t, w = 0.011, a = [NO_TETO[0] - 0.22, NO_TETO[1] - 0.04, NO_TETO[2] + 0.2] }) => { if (u < 0.02) return null; const C = curva([a, [b[0] + 0.4, a[1] - 0.16, b[2] - 0.02], [b[0] + 0.37, b[1] + 0.2, b[2] + 0.02], [b[0] + 0.16, b[1] + 0.01, b[2] + 0.05], b]), P = Array.from({ length: 61 }, (_, i) => { const x = (i / 60) * cl(u), q = C.getPointAt(x); return [q.x + 0.008 * Math.sin(x * 14 - t * 4), q.y, q.z] as V3; }); return <FioVivo P={P} cam={cam} w={w} c={VERDE} ponta={0.9} add />; };
