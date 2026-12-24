// TP11, cena 4 · as coisas do recreio: o banco comprido, o Breno marcado (`BrenoB`), violão, banana, mosca, canudo, pentinho e a queimada (as catorze bolas são UMA função só: `bola(i, s)`).
// Zero no meio da quadra do pátio (`lugar: "patio"`); +x leste, +z escola, -z casas e serra. A sala fica a leste, ele a oeste, o banco no lado norte.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { Ctx, Vivo } from "../v4/palco";
import { Def, F, Pose, PoseP, World, seq, soma, solve } from "../v4/atuar";
import { PI, V3, add3, cl, kf, kick, len3, mix, mix3, rnd, sm, sub3 } from "../v4/num";
import { GEO, Placa, TM, desenho } from "../v4/malha";
import { P0, mundo, qY } from "../v4/util-l2";
import { DUDA, HEROI, TURMA } from "../elenco/gente";
import { Arbusto, Arvore, Casa, Ceu, Gol, Morro, NuvemFofa, Patio, Vaso, chaoM } from "../v4/mundo";
import { CestoPao } from "../pecas/lojas/padaria";
import { Sol } from "../v4/luz";
import { Ambiente } from "../pecas/luz";
import { Caixa, Cano, Chapa, Copias, P, Torno, geo, superficie } from "../pecas/formas";

export type S = { p: Pose; w: World };
/** chão da quadra e da grama */
/** SOLTO = o `Patio` da v4 e a padaria de papelão, 30 s de processador por quadro, para o dia em que a cidade não couber. `false` = a cidade: `lugar: "patio"` e `"padaria"`, nas mesmas coordenadas */
export const SOLTO = false;
export const YQ = 0.072, YG = SOLTO ? YQ : 0.045;

/** o pátio solto: a mesma quadra, com o banco encostado na abertura da cerca e a escola atrás */
export const PatioSolto: React.FC<{ t: number }> = ({ t }) => <group position={[0, YQ, -1.3]}><Patio t={t} semBanco gol={<Gol s={1} />} /></group>;
export const luzPatio = (alvo: V3, r: number) => <><Sol alvo={alvo} r={r} dir={[0.42, 1, 0.8]} far={60} /><Ambiente a="manha" /></>;

// ================================================================ gente ================================================================
/** o olho chega 3 quadros antes da cabeça e a sobrancelha 1,5 */
export const Gente: React.FC<Omit<React.ComponentProps<typeof Vivo>, "at" | "t" | "t0" | "cam"> & { c: Ctx; cam: V3; f: (u: number) => S }> = ({ c, cam, f, ...r }) => <Vivo {...r} at={(T) => { const u = T - (c.t - c.tt), s = f(u), o = f(u + 0.12).p, b = f(u + 0.06).p; return { ...s, p: { ...s.p, gx: o.gx, gy: o.gy, b0: b.b0, b1: b.b1 } }; }} t={c.t} t0={c.t - c.tt} cam={cam} />;
/** luz de frente, sem sombra: tira o rosto do azul */
export const LuzCara: React.FC<{ de: V3; a: V3; c?: string; k?: number }> = ({ de, a, c = "#ffe9cf", k = 0.6 }) => { const l = React.useMemo(() => new THREE.DirectionalLight(), []); l.color.set(c); l.intensity = k; l.position.set(...de); l.target.position.set(...a); l.target.updateMatrixWorld(); return <><primitive object={l} /><primitive object={l.target} /></>; };
/** ponto preso à cabeça (raio 0,5, frente +z) no mundo */
export const naCara = (d: Def, s: S, o: V3): V3 => { const j = solve(d, s.p, s.w), v = new THREE.Vector3(...o).multiplyScalar(d.headK).applyQuaternion(j.qh).add(j.head).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
export const mao = (d: Def, s: S, i: 0 | 1, dy = 0): V3 => mundo(solve(d, s.p, s.w), i, dy);
/** leva o MEIO da mão (e não o pulso) até o ponto; `k` = quanto obedece */
export const leva = (d: Def, s: S, i: 0 | 1, alvo: V3, k = 1, pl?: V3): S => { let t = alvo; const com = (q: V3, m: number): S => ({ p: s.p, w: { ...s.w, [i ? "w1" : "w0"]: [q, m], ...(pl ? { [i ? "pl1" : "pl0"]: pl } : {}) } }); for (let n = 0; n < 3; n++) { const h = mao(d, com(t, 1), i, 0); t = [t[0] + alvo[0] - h[0], t[1] + alvo[1] - h[1], t[2] + alvo[2] - h[2]]; } return com(t, k); };

const [, DAVI, , RAVI, CORA, LEO, MEL, GUI, YUKI, BETO] = TURMA;
// ---------------- BRENO (o do time: rosto dele em `elenco/rosto/breno`, corpo e roupa em `pecas/roupa/rivais`)
import { BRENO as BRENO_B } from "../elenco/rivais";
import { ROUPA_BRENO, Violao as VBreno } from "../pecas/roupa/rivais";
export { BRENO_B };
/** o mesmo Breno com o violão no colo: o das costas sai */
const Sobre0 = ROUPA_BRENO.Sobre as any;
const SemViolao = (sp: any) => { const e = Sobre0(sp); return <>{React.Children.toArray(e.props.children).filter((c: any) => c.props?.children?.props?.children?.type !== VBreno)}</>; };
export const BRENO_TOCA: Def = { ...BRENO_B, pessoa: { ...BRENO_B.pessoa!, roupa2: { ...ROUPA_BRENO, Sobre: SemViolao } } as any };
export const BrenoB: React.FC<Omit<React.ComponentProps<typeof Gente>, "d">> = (p) => <Gente seed={17} q={1100} {...p} d={BRENO_B} />;

const muda = (d: Def, top: string, topD: string, hairC: string, hairD: string, k = 1): Def => ({ ...d, top, topD, hairC, hairD, k: d.k * k });
/** a sala: catorze, a Duda no meio da frente. A Bia não está (ele só a conhece na terça) */
export const SALA: Def[] = [YUKI, GUI, MEL, DUDA, DAVI, RAVI, LEO, BETO, CORA, muda(RAVI, "#ff7f4d", "#c9502a", "#2a2140", "#4a4070", 1.05), muda(MEL, "#ffd23f", "#d99a14", "#1f1a2c", "#4a4060", 1.06), muda(DAVI, "#e8487f", "#a82a58", "#8a4a22", "#5a2c12", 0.96), muda(YUKI, "#5fb0ea", "#2f78b8", "#b5642a", "#7a3e14", 1.08), muda(GUI, "#8a5fd0", "#5f3aa0", "#f0c060", "#b88524", 1.02)];
/** onde cada um fica: duas fileiras em arco, viradas para ele (-x) */
export const LUGAR_SALA: V3[] = SALA.map((_, i) => { const f = i < 7 ? 0 : 1, j = f ? i - 7 : i, z = f ? -3.5 + 1.16 * j : -3.75 + 1.25 * j; return [2.35 + 1.35 * f + 0.045 * z * z * -1 + 0.62, YQ, z + 0.12 * (rnd(i * 3.7) - 0.5)]; });
const ryPara = (de: V3, a: V3) => Math.atan2(a[0] - de[0], a[2] - de[2]);

// ================================================================ a queimada ================================================================
/** onde ele joga; olha para a sala (+x) */
export const HJ: V3 = [-4, YQ, 0], RB = 0.142;
/** [quem joga, segundo em que passa por ele, altura, lado z, quanto sobe no caminho, x] */
const TIRO: [number, number, number, number, number, number?][] = [
  [3, 0.72, 1.16, 0.02, 0.35], [4, 0.77, 1.15, -0.05, 0.3], // deita para trás: as duas passam por cima do nariz
  [1, 1.06, 0.2, 0.02, 0.6], [6, 1.13, 0.22, 0.1, 0.8], // pula
  [5, 1.36, 1.1, 0.05, 1.0], [0, 1.43, 1.0, -0.05, 1.1], // abaixa; a segunda raspa o topete
  [8, 1.61, 0.86, 0.23, 1.3], [2, 1.84, 0.8, -0.26, 1.4], // inclina para um lado, inclina para o outro
  [10, 2.02, 0.2, 0.72, 1.5], [9, 2.04, 1.7, -0.22, 1.7], [7, 2.11, 0.2, -0.8, 1.8], // a estrela no ar: uma por baixo, uma por cima, outra por baixo
  [11, 2.34, 0.98, 0.56, 2.0], [12, 2.42, 0.88, -0.56, 2.1], // duas, uma de cada lado, e ele já de costas
  [13, 2.62, 1.0, 0.13, 2.3, 0.5], // a última, na nuca
];
export const N_BOLAS = TIRO.length, T_BOLA = TIRO.map((x) => x[1]);
export const alvoBola = (i: number): V3 => [HJ[0] + (TIRO[i][5] ?? 0), YQ + TIRO[i][2], HJ[2] + TIRO[i][3]];
export const quemJoga = (i: number) => TIRO[i][0];
export const bolaDe = (quem: number) => TIRO.findIndex((x) => x[0] === quem);
/** a pose de quem joga: segura, arma o braço (-0,42 s), solta no zero, fica olhando. `medo` 0..1 = o que a cara vira depois */
export const lanca = (k: number, s: number): S => { const p = LUGAR_SALA[k], ry = ryPara(p, HJ), j = 0.03 * (rnd(k * 5.3) - 0.5), alto = k % 3 === 1, cara = [F.determinado, F.fogo, F.sagaz, F.determinado][k % 4];
  const base: PoseP = k === 3 ? { ...F.tedio, bags: 0 } : cara;
  return { p: seq(s, [
    [-9, [base, { ag: 0.12, m1: [0.24, -0.1, 0.62], h1: "aberta", m0: [0.02, -0.12, 0.72], h0: "aberta", f0: [0.12, 0, 0.12], f1: [0.12, 0, -0.18], np: 0.04 }]],
    [-0.44 + j, [{ m1: alto ? [0.2, 0.95, -0.45] : [0.55, 0.62, -0.6], m0: [0.3, 0.25, 0.8], cy: -0.5, cp: -0.16, pit: -0.14, ag: 0.2, f0: [0.12, 0.1, 0.45] }], 0.28, "back"],
    [-0.1 + j * 0.3, [{ m1: [-0.1, 0.5, 0.98], h1: "aberta", m0: [0.35, -0.4, -0.35], cy: 0.42, cp: 0.24, pit: 0.2, ag: 0.12, f0: [0.12, 0, 0.62], f1: [0.12, 0, -0.5], p1: 0.6 }], 0.11, "out"],
    [0.14, [{ m1: [-0.42, -0.4, 0.75], cp: 0.34, cy: 0.55 }], 0.2],
    [0.62 + 0.1 * rnd(k), [k === 3 ? F.neutro : F.esperanca, { m1: [0.1, -0.7, 0.4], m0: [0.1, -0.7, 0.3], h0: "solta", h1: "solta", cp: 0.05, cy: 0, pit: 0.02, f0: [0.05, 0, 0.1], f1: [0.05, 0, -0.05], p1: 0 }], 0.3],
    [1.02 + 0.25 * rnd(k * 3), [k === 3 ? { ...F.neutro, o0: 1.05, o1: 1.05, b0: 0.3, b1: 0.5 } : k % 3 ? F.espanto : F.susto, { sweat: 0, m0: k % 4 ? [0.1, -0.7, 0.3] : M_CABECA, m1: k % 4 ? [0.1, -0.7, 0.3] : M_CABECA, h0: "aberta", h1: "aberta", cp: -0.06, sh: 0.4 }], 0.16],
  ]), w: { pos: p, ry } }; };
const M_CABECA: V3 = [0.02, 0.62, 0.42];
const naPalma = (k: number, s: number): V3 => { const st = lanca(k, s), a = mao(SALA[k], st, 1, 0.13); return a; };
let SOLTA: V3[] | null = null;
const solta = (i: number): V3 => { SOLTA ??= TIRO.map(([k]) => naPalma(k, 0)); return SOLTA[i]; };
/** voo com quique no chão */
const voo = (p0: V3, v0: V3, g: number, dt: number, piso = YQ + RB): V3 => { let p = p0, v = v0, t = dt; for (let n = 0; n < 5; n++) { const h = Math.max(0, p[1] - piso), tc = (v[1] + Math.sqrt(Math.max(0, v[1] * v[1] + 2 * g * h))) / g; if (t <= tc || tc < 1e-4) { return [p[0] + v[0] * t, Math.max(piso, p[1] + v[1] * t - 0.5 * g * t * t), p[2] + v[2] * t]; } p = [p[0] + v[0] * tc, piso, p[2] + v[2] * tc]; v = [v[0] * 0.72, Math.abs(v[1] - g * tc) * 0.55, v[2] * 0.72]; t -= tc; } return [p[0] + v[0] * Math.min(t, 0.8), piso, p[2] + v[2] * Math.min(t, 0.8)]; };
const lei = (i: number) => { const [, T, , , sobe] = TIRO[i], R = solta(i), C = alvoBola(i), g = (8 * sobe) / (T * T), v0: V3 = [(C[0] - R[0]) / T, (C[1] - R[1]) / T + 0.5 * g * T, (C[2] - R[2]) / T]; return { R, C, T, g, v0, vT: [v0[0], v0[1] - g * T, v0[2]] as V3 }; };
/** onde está a bola `i`, `s` segundos (de verdade) depois de todos soltarem. Antes do zero, na mão */
export const bola = (i: number, s: number): V3 => { if (s <= 0) return naPalma(TIRO[i][0], s); const { R, C, T, g, v0, vT } = lei(i); if (s <= T) return [R[0] + v0[0] * s, R[1] + v0[1] * s - 0.5 * g * s * s, R[2] + v0[2] * s]; return voo(C, vT, Math.max(g, 7), s - T); };
/** a rapidez dela, para o risco e o giro */
export const velBola = (i: number, s: number): V3 => (s <= 0.01 ? [0, 0, 0] : (sub3(bola(i, s + 0.01), bola(i, s - 0.01)).map((x) => x / 0.02) as V3));

const HR = 0.44;
/** o monte: nove em volta, quatro em cima, uma no alto. Na ordem em que chegam */
const MONTE: V3[] = [...Array.from({ length: 9 }, (_, i): V3 => { const a = 0.5 + (i * 4 * 2 * PI) / 9; return [HR * Math.cos(a), RB, HR * Math.sin(a)]; }), ...Array.from({ length: 4 }, (_, i): V3 => { const a = 0.35 + (i * PI) / 2; return [0.245 * Math.cos(a), RB + 0.235, 0.245 * Math.sin(a)]; }), [0.0, RB + 0.43, 0.02]];
/** na primeira vez as catorze acertam: mesma bola até o instante dela; depois, o monte */
export const bolaMonte = (i: number, s: number): V3 => { const T = T_BOLA[i]; if (s <= T) return bola(i, s); const C = alvoBola(i), M = add3([HJ[0], YQ, HJ[2]], MONTE[i]), u = (s - T) / 0.34, k = cl(u), rec: V3 = [0.34 * Math.sin(k * PI), 0.3 * Math.sin(k * PI), 0.25 * Math.sin(k * PI) * (i % 2 ? 1 : -1)], q = u > 1 ? 0.05 * Math.abs(Math.sin(Math.min(PI, (u - 1) * 4.5))) * Math.exp(-(u - 1) * 1.5) : 0; const p = mix3(C, M, k * k * (3 - 2 * k)); return [p[0] + rec[0], Math.max(YQ + RB, p[1] + rec[1] + q), p[2] + rec[2]]; };

const CORES: [string, string, string][] = [["#ff4f3f", "#fff6e6", "#2f7df0"], ["#2f7df0", "#fff6e6", "#ffc42e"], ["#ffc42e", "#fff6e6", "#ff4f3f"], ["#ff5f9a", "#fff6e6", "#38b86a"], ["#38b86a", "#fff6e6", "#ff8a2e"], ["#ff8a2e", "#fff6e6", "#2f9fd0"], ["#8f6fe0", "#fff6e6", "#ffc42e"]];
const bolaT = (k: number) => desenho(`tp11-bola-${k}`, 1, 0.5, 300, (g: G) => { const c = CORES[k], L = [c[0], c[1], c[2], c[0], c[1], c[2]]; L.forEach((x, i) => { g.fillStyle = x; g.fillRect(-0.5 + i / 6, -0.25, 1 / 6 + 0.002, 0.5); }); g.fillStyle = c[1]; g.fillRect(-0.5, -0.25, 1, 0.05); g.fillRect(-0.5, 0.2, 1, 0.05); g.fillStyle = "rgba(90,60,70,0.16)"; for (let i = 0; i < 40; i++) g.fillRect(-0.5 + rnd(i + k), -0.2 + 0.4 * rnd(i * 3 + k), 0.02 + 0.05 * rnd(i * 7), 0.004); });
const bolaG = () => geo("tp11-bola", () => new THREE.SphereGeometry(1, 32, 22));
/** a bola de borracha da escola. `v` = rapidez: estica no rumo e deixa um risco de ar atrás */
export const BolaQ: React.FC<{ p: V3; r?: number; k: number; giro?: number; v?: V3; risco?: number }> = ({ p, r = RB, k, giro = 0, v = [0, 0, 0], risco = 0 }) => { const L = len3(v), e = cl(L * 0.012, 0, 0.16) * (risco ? 1 : 0), q = qY(L > 0.1 ? v : [0, 1, 0]), Lr = Math.min(0.95, L * 0.085) * risco;
  return (<group position={p}><group quaternion={q}><group scale={[1 - e * 0.4, 1 + e, 1 - e * 0.4]}><group rotation={[giro, k * 1.3, giro * 0.3]}><P geo={bolaG()} s={r} m="borracha" c="#ffffff" o={{ map: bolaT(k % 7), r: [0.32, 0.55], cf: 0.16 }} /></group></group>
    {Lr > 0.1 ? <mesh position={[0, -Lr / 2 - r * 0.15, 0]} rotation={[PI, 0, 0]} scale={[r * 1.8, Lr, r * 1.8]} geometry={rastroG()} material={riscoM()} renderOrder={6} /> : null}</group></group>); };
let RI: THREE.Material | null = null; const riscoM = () => (RI ??= new THREE.MeshBasicMaterial({ map: desenho("tp11-rastro", 1, 1, 128, (g: G) => { const q = g.createLinearGradient(0, 0.5, 0, -0.5); q.addColorStop(0, "rgba(255,255,255,0.42)"); q.addColorStop(0.35, "rgba(255,255,255,0.18)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(-0.5, -0.5, 1, 1); }), transparent: true, depthWrite: false, fog: false }));
const rastroG = () => geo("tp11-rastro", () => new THREE.CylinderGeometry(0.16, 0.5, 1, 28, 1, true));
/** todas as bolas de uma vez. `f` = `bola` ou `bolaMonte` */
export const Bolas: React.FC<{ s: number; f?: (i: number, s: number) => V3; sem?: number[]; risco?: number }> = ({ s, f = bola, sem = [], risco = 1 }) => (<>{TIRO.map(([, T], i) => { if (sem.includes(i)) return null; const v = f === bola || s < T ? velBola(i, s) : ([0, 0, 0] as V3); return <BolaQ key={i} p={f(i, s)} k={i} giro={s > 0 ? Math.min(s, f === bola ? 9 : T + 0.4) * (7 + 5 * rnd(i)) : i} v={v} risco={s > 0.03 && s < T + 0.7 ? risco : 0} />; })}</>);

// ================================================================ o banco ================================================================
export const BANCO = { x0: -2.62, x1: 2.62, z: -8.3, y: 0.415 };
/** a lixeira na ponta ruim */
export const LIXO: V3 = [3.06, YG, -8.5];
/** altura da raiz para sentar com o quadril em `y` */
const raiz = (d: Def, y: number) => y + 0.115 * d.girth * (d.k / 0.55) * 0.55 - (d.foot + d.leg * 0.985) * d.k;
/** sentado no banco em `x`; perna curta balança. `o` por cima da pose */
export const senta = (d: Def, x: number, u: number, p: Pose, i = 0, dz = 0): S => { const curto = d.leg < 0.85, a = curto ? 0.07 * Math.sin(u * 2.6 + i * 1.9) : 0.01 * Math.sin(u * 2 + i); return { p: { ...p, ag: 0, f0: curto ? [0.03, 0.46 + a * 0.5, 0.56 + a] : [0.05, 0.3, 0.6], f1: curto ? [0.03, 0.46 - a * 0.5, 0.56 - a] : [0.05, 0.3, 0.6], p0: curto ? 0.35 : 0, p1: curto ? 0.35 : 0, k0: 0.1, k1: 0.1 }, w: { pos: [x, raiz(d, BANCO.y), BANCO.z + 0.02 + dz], ry: 0 } }; };
/** sentado no chão, pernas para a frente */
export const noChao = (d: Def, x: number, z: number, ry: number, p: Pose, y = YG): S => { const r = raiz(d, y), s = (y + d.foot * d.k * 0.9 - r) / d.k - d.foot; return { p: { ...p, ag: 0, f0: [0.2, s / d.leg, 0.8], f1: [0.2, s / d.leg, 0.8], p0: -0.5, p1: -0.5 }, w: { pos: [x, r, z], ry } }; };
const Metade: React.FC<{ x: number; L: number; sem: number; calco?: boolean }> = ({ x, L, sem, calco }) => (<group position={[x, 0, 0]} rotation={[0, 0, calco ? 0.004 : -0.002]}>
  {[-1, 0, 1].map((k) => <Caixa key={k} s={[L - 0.012 + 0.01 * rnd(sem + k), 0.036, 0.112]} p={[0.004 * k, BANCO.y - 0.018 + 0.002 * rnd(sem * 3 + k), k * 0.122]} r={[0.01 * (rnd(sem * 5 + k) - 0.5), 0.002 * k, 0]} rd={0.012} m="madeiraPintada" c={["#ef9a3a", "#f2a647", "#ea9030"][k + 1]} o={{ gasto: 1.3, lasca: 0.2, sob: "#e6bf86", mancha: 0.5, sem: sem + k * 3 }} />)}
  {[-L / 2 + 0.26, L / 2 - 0.26].map((q, i) => <group key={i} position={[q, 0, 0]}><Cano pts={[[0, YG - 0.01, 0.185], [0, 0.3, 0.165], [0, BANCO.y - 0.045, 0.12], [0, BANCO.y - 0.045, -0.12], [0, 0.3, -0.165], [0, YG - 0.01, -0.185]]} d={0.036} m="metalPintado" c="#1f8f9e" o={{ gasto: 1, lasca: 0.35, sob: "#c9d2dc" }} /><Caixa s={[0.05, 0.012, 0.35]} p={[0, BANCO.y - 0.04, 0]} m="metalPintado" c="#1f8f9e" o={{ gasto: 0.8 }} />{[-0.122, 0, 0.122].map((z) => <Torno key={z} pts={[[0, 0], [0.011, 0.001], [0.008, 0.005], [0, 0.006]]} p={[0, BANCO.y - 0.001, z]} seg={14} m="aluminio" c="#dfe3ea" />)}</group>)}
</group>);
/** dois bancos emendados com uma chapa e um calço; no meio, o verniz foi embora de tanto sentarem; na pontinha do lixo, chiclete por baixo e a farpa */
export const BancoComprido: React.FC = () => { const L = (BANCO.x1 - BANCO.x0) / 2; return (<group position={[0, 0, BANCO.z]}><Metade x={BANCO.x0 + L / 2} L={L} sem={2} /><Metade x={BANCO.x1 - L / 2} L={L} sem={7} calco />
  {/* a emenda */}<Caixa s={[0.2, 0.006, 0.34]} p={[0, BANCO.y + 0.002, 0]} m="metalPintado" c="#ffd23f" o={{ gasto: 1.2, lasca: 0.4, sob: "#c9d2dc" }} />{[-0.07, 0.07].flatMap((x) => [-0.12, 0.12].map((z) => <Torno key={`${x}${z}`} pts={[[0, 0], [0.01, 0.001], [0.007, 0.005], [0, 0.006]]} p={[x, BANCO.y + 0.005, z]} seg={12} m="ferro" c="#8f97a8" />))}
  {/* o calço: um caderno velho dobrado debaixo do pé */}<Caixa s={[0.16, 0.014, 0.12]} p={[0.26, YG + 0.006, 0.19]} r={[0, 0.3, 0]} m="papel" c="#e8574c" o={{ gasto: 1 }} /><Caixa s={[0.15, 0.012, 0.11]} p={[0.265, YG + 0.018, 0.188]} r={[0, 0.34, 0.01]} m="papel" c="#fff3d6" o={{ gasto: 1 }} />
  {[[2.35, 0.09], [2.46, -0.1], [1.9, 0.12]].map(([x, z], i) => <P key={i} geo={GEO.sphL} s={[0.03, 0.014, 0.026]} p={[x, BANCO.y - 0.04, z]} m="borracha" c={["#ff8fc0", "#8fe0c0", "#ff8fc0"][i]} />)}</group>); };

// ================================================================ violão ================================================================
/** o violão do Breno, o mesmo que ele leva nas costas: zero no meio do corpo, braço para +x, tampo para +z. `vibra` 0..1 = cordas. A corda laranja é a que ele trocou (a outra rebentou às três da manhã, ensaiando) */
export const Violao: React.FC<{ p?: V3; r?: V3; s?: number; vibra?: number; t?: number }> = ({ p, r, s = 0.62, vibra = 0, t = 0 }) => (<group position={p} rotation={r} scale={s}><group rotation={[0, 0, -PI / 2]}><VBreno />
  <P geo={geo("tp11-corda", () => new THREE.CylinderGeometry(1, 1, 1, 8))} s={[0.0062 * (1 + 0.8 * vibra), 0.95, 0.0062]} p={[-0.0065 + vibra * 0.008 * Math.sin(t * 120), 0.33, 0.1365]} m="plasticoBrilho" c="#ff6a1f" sh={false} /></group></group>);
const notaT = (c: string) => desenho(`tp11-nota-${c}`, 1, 1, 200, (g: G) => { g.fillStyle = c; g.strokeStyle = "#2a2356"; g.lineWidth = 0.05; g.lineJoin = "round"; g.beginPath(); g.moveTo(0.02, 0.22); g.lineTo(0.02, -0.38); g.quadraticCurveTo(0.3, -0.32, 0.3, -0.02); g.quadraticCurveTo(0.22, -0.18, 0.11, -0.18); g.lineTo(0.11, 0.25); g.closePath(); g.stroke(); g.fill(); g.beginPath(); g.ellipse(-0.06, 0.27, 0.19, 0.14, -0.35, 0, 7); g.stroke(); g.fill(); });
/** a nota que sai da corda, sobe e some encolhendo. `u` = segundos desde a batida */
export const Nota: React.FC<{ p: V3; u: number; cam: V3; c: string; lado?: number; s?: number }> = ({ p, u, cam, c, lado = 1, s = 0.17 }) => (u < 0 || u > 1.3 ? null : <Placa t={notaT(c)} p={[p[0] + lado * (0.12 + 0.24 * u) + 0.03 * Math.sin(u * 9), p[1] + 0.12 + 0.62 * Math.sqrt(u), p[2]]} s={s * sm(0, 0.12, u) * (1 - sm(0.95, 1.3, u))} cam={cam} rot={0.16 * Math.sin(u * 8)} o={14} />);

// ================================================================ banana, mosca, canudo, pente ================================================================
const EIXO = (v: number): V3 => { const a = (v - 0.5) * 1.05; return [0.03 * (1 - Math.cos(a)) * 2.6 - 0.012, 0.19 * v, 0]; };
const tubinho = (k: string, v0: number, v1: number, raio: (v: number) => number, quina = 0) => superficie(k, (u, v) => { const q = v0 + (v1 - v0) * v, c = EIXO(q), a = u * 2 * PI, r = raio(q) * (1 + quina * Math.pow(Math.abs(Math.cos(2.5 * a)), 6)); return [c[0] + r * Math.cos(a), c[1], r * Math.sin(a)]; }, 30, 26);
const corpo = (v: number) => 0.0175 * Math.pow(Math.sin(PI * cl(0.06 + 0.88 * v)), 0.45);
const tira = (j: number, ab: number) => superficie(`tp11-tira${j}|${ab.toFixed(2)}`, (u, v) => { const a0 = (j / 3) * 2 * PI + 0.4, a = a0 + (u - 0.5) * 1.9 * (1 - 0.72 * v), q = 0.42 + 0.56 * v, c = EIXO(q), r = corpo(q) * 1.13, dentro: V3 = [c[0] + r * Math.cos(a), c[1], r * Math.sin(a)]; if (ab <= 0) return dentro;
  /* aberta: sai para fora em arco e cai */ const L = 0.115 * v, th = Math.min(2.5, L * 25) * ab, R = L > 0 ? L / Math.max(0.01, th) : 0, fora = th > 0.01 ? R * (1 - Math.cos(th)) : 0, sobe = th > 0.01 ? R * Math.sin(th) : L, b = EIXO(0.42), w = (u - 0.5) * 0.031 * (1 - 0.7 * v), rr = corpo(0.42) * 1.13 + fora, ca = Math.cos(a0), sa = Math.sin(a0); const f: V3 = [b[0] + rr * ca - w * sa, b[1] + sobe, rr * sa + w * ca]; return mix3(dentro, f, Math.min(1, ab * 1.6)); }, 10, 18, 0.0022);
/** banana: zero no pé dela (onde a mão segura), cresce para +y. `abre` = quanto cada uma das três tiras desceu; `morde` 0, 1, 2 mordidas */
export const Banana: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number; abre?: V3; morde?: number }> = ({ p, q, r, s = 1.35, abre = [1, 1, 1], morde = 0 }) => { const topo = [0.97, 0.78, 0.6][morde], CASCA = { r: [0.4, 0.55] as [number, number], cf: 0.1, lado: THREE.DoubleSide };
  return (<group position={p} {...(q ? { quaternion: q } : { rotation: r })} scale={s}><P geo={tubinho("tp11-ban-pe", 0, 0.45, (v) => (v < 0.09 ? 0.0065 + 0.02 * v : corpo(v) * 1.13), 0.05)} m="cera" c="#ffd32e" o={CASCA} /><P geo={GEO.sphL} s={[0.015, 0.012, 0.015]} p={EIXO(0)} m="madeira" c="#5a4020" />
    <P geo={tubinho(`tp11-ban-miolo${morde}`, 0.36, topo, (v) => corpo(v) * (morde ? 1 : v > 0.93 ? Math.sqrt(Math.max(0, (0.975 - v) / 0.045)) : 1))} m="cera" c="#fff2c4" o={{ r: [0.5, 0.7], lado: THREE.DoubleSide }} />{morde ? <P geo={GEO.sphL} s={[0.033, 0.012, 0.033]} p={EIXO(topo - 0.006)} m="cera" c="#fff8dc" /> : null}
    {[0, 1, 2].map((j) => <P key={j} geo={tira(j, Math.round(abre[j] * 14) / 14)} m="cera" c={j === 1 ? "#ffc91f" : "#ffd32e"} o={CASCA} />)}</group>); };
/** a mosca da lixeira: dá voltas em oito. `pousa` = ponto e quanto (0..1) */
export const Mosca: React.FC<{ c: V3; t: number; r?: number; s?: number; pousa?: [V3, number] }> = ({ c, t, r = 0.2, s = 1, pousa }) => { const onde = (q: number): V3 => { const p: V3 = [c[0] + r * Math.sin(q * 4.1) + 0.04 * Math.sin(q * 23), c[1] + 0.09 * Math.sin(q * 7.3) + 0.02 * Math.sin(q * 31), c[2] + r * 0.7 * Math.sin(q * 5.9 + 1)]; return pousa ? mix3(p, pousa[0], sm(0, 1, pousa[1])) : p; }; const p = onde(t), a = onde(t + 0.03), parada = pousa && pousa[1] >= 0.98, ry = parada ? 0.4 : Math.atan2(a[0] - p[0], a[2] - p[2]), b = parada ? 0.15 : 0.9 * Math.sin(t * 190);
  return (<group position={p} rotation={[0, ry, 0]} scale={s}><P geo={GEO.sphL} s={[0.022, 0.02, 0.034]} m="plasticoBrilho" c="#2b2a3f" /><P geo={GEO.sphL} s={0.019} p={[0, 0.004, 0.02]} m="plasticoBrilho" c="#3c3a58" />{[-1, 1].map((k) => <React.Fragment key={k}><P geo={GEO.sphL} s={0.011} p={[k * 0.008, 0.008, 0.026]} m="plasticoBrilho" c="#e8453b" /><group position={[k * 0.007, 0.01, 0]} rotation={[0, k * 0.5, k * (0.3 + b)]}><mesh position={[k * 0.018, 0, -0.012]} scale={[0.036, 0.003, 0.024]} geometry={GEO.sphL}><meshStandardMaterial color="#eaf6ff" transparent opacity={0.72} roughness={0.2} /></mesh></group></React.Fragment>)}</group>); };
/** o canudo no canto da boca dela (para `cabeca=`; cabeça de raio 0,5) */
export const CanudoBoca: React.FC<{ sobe?: number; lado?: number }> = ({ sobe = 0, lado = -1 }) => (<group position={[lado * 0.115, -0.225, 0.47]} rotation={[1.25 - sobe, lado * 0.62, 0]}><P geo={GEO.capo} s={[0.036, 0.19, 0.036]} p={[0, 0.14, 0]} m="plastico" c="#ffffff" traco={0.4} />{[0.05, 0.12, 0.19, 0.26].map((y) => <P key={y} geo={GEO.cyl} s={[0.0375, 0.026, 0.0375]} p={[0, y, 0]} r={[0.12, 0, 0]} m="plastico" c="#ff5f6d" />)}</group>);
export const Pentinho: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => (<group position={p} rotation={r}><Caixa s={[0.11, 0.016, 0.008]} rd={0.004} m="plasticoBrilho" c="#ffc42e" p={[0, 0.012, 0]} /><Copias geo={geo("tp11-dente", () => new THREE.BoxGeometry(0.003, 0.02, 0.005))} ms={Array.from({ length: 15 }, (_, i): [V3] => [[-0.049 + i * 0.007, -0.004, 0]])} m="plasticoBrilho" c="#ffc42e" /></group>);
/** bochecha cheia de banana */
export const Bochecha: React.FC<{ d: Def; k: number; lado?: number }> = ({ d, k, lado = 1 }) => (k < 0.05 ? null : <TM geo={GEO.sph} c={d.skin} mk="skin" p={[lado * 0.29, -0.165, 0.325]} s={[0.25 * k, 0.21 * k, 0.2 * k]} ol={0.6} />);

// ================================================================ o casaco ================================================================
/** o casaco da Duda. `u` 0 = dobrado no banco com a manga caída; 1 = na mão dela. `mao` = onde ela segura; `bal` balança */
export const Casaco: React.FC<{ base: V3; mao: V3; u: number; bal?: number }> = ({ base, mao: m, u, bal = 0 }) => { const CO = "#f2557f", FO = "#ffe6b4", k = sm(0, 1, u), O = { lado: THREE.DoubleSide, m: 0.2, cf: 0.3, gasto: 0.3 } as const;
  /* corpo: pano grosso entre o gancho (gola) e a barra */ const g = superficieViva(26, 14, (a, v) => { const w = (a - 0.5), dob = 0.012 * Math.sin(a * 19 + v * 5) * v, deit: V3 = [base[0] + 0.26 * w * 1.5 + 0.02 * Math.sin(v * 7), base[1] + 0.02 + 0.012 * Math.sin(a * 9 + v * 4) - (v > 0.72 ? 0.34 * (v - 0.72) ** 1 : 0), base[2] - 0.12 + 0.34 * v], pend: V3 = [m[0] + 0.36 * w * (0.45 + 0.55 * sm(0, 0.3, v)) + bal * 0.18 * v * v, m[1] - 0.02 - 0.46 * v + 0.05 * w * w, m[2] + 0.05 * Math.cos(w * 5) * 0.8 + dob + bal * 0.05 * v]; return mix3(deit, pend, k); });
  const manga = (l: number): V3[] => { const d: V3[] = l > 0 ? [[base[0] + 0.12, base[1] + 0.03, base[2] - 0.02], [base[0] + 0.3, base[1] + 0.04, base[2] - 0.02], [base[0] + 0.385, base[1] - 0.07, base[2] - 0.01], [base[0] + 0.39, base[1] - 0.31, base[2] + 0.01]] : [[base[0] - 0.14, base[1] + 0.03, base[2]], [base[0] - 0.05, base[1] + 0.045, base[2] + 0.1], [base[0] + 0.04, base[1] + 0.045, base[2] + 0.12], [base[0] + 0.1, base[1] + 0.03, base[2] + 0.14]], q: V3[] = [[m[0] + l * 0.12, m[1] - 0.05, m[2] + 0.04], [m[0] + l * 0.2, m[1] - 0.16, m[2] + 0.05], [m[0] + l * 0.21 + bal * 0.12, m[1] - 0.3, m[2] + 0.06], [m[0] + l * 0.2 + bal * 0.22, m[1] - 0.44, m[2] + 0.06]]; return d.map((x, i) => mix3(x, q[i], k)); };
  return (<><P geo={g} m="brim" c={CO} o={O} />{[-1, 1].map((l) => { const L = manga(l); return <React.Fragment key={l}><P geo={mangaG(L, k, 0, 0.86, 1)} m="brim" c={CO} o={O} /><P geo={mangaG(L, k, 0.84, 1, 1.12)} m="malha" c={FO} o={O} /></React.Fragment>; })}
    {[0.3, 0.55, 0.8].map((v) => { const p = mix3([base[0] + 0.02, base[1] + 0.038 - (v > 0.72 ? 0.03 : 0), base[2] - 0.12 + 0.34 * v], [m[0] + bal * 0.18 * v * v, m[1] - 0.02 - 0.46 * v, m[2] + 0.06 + bal * 0.05 * v], k); return <P key={v} geo={GEO.sphL} s={[0.024, 0.024, 0.012]} p={p} r={[mix(-PI / 2, 0, k), 0, 0]} m="plastico" c="#ffc42e" />; })}</>); };
/** a manga vazia: tubo achatado ao longo de quatro pontos, largo no sentido do banco (k 0) ou do corpo (k 1), com as dobras do pano */
const mangaG = (L: V3[], k: number, v0: number, v1: number, e: number) => { const cv = new THREE.CatmullRomCurve3(L.map((q) => new THREE.Vector3(...q))), W0 = new THREE.Vector3(0.2, 0.1, 1).lerp(new THREE.Vector3(1, 0, 0.1), k).normalize(); return superficieViva(18, 22, (a, v) => { const q = v0 + (v1 - v0) * v, p = cv.getPoint(q), T = cv.getTangent(q), larg = W0.clone().addScaledVector(T, -W0.dot(T)).normalize(), esp = T.clone().cross(larg), t = a * 2 * PI, w = 0.056 * e * (1 - 0.12 * q) * (1 + 0.05 * Math.sin(q * 31)), h = 0.021 * e * (1 + 0.3 * Math.sin(q * 23 + 1)); p.addScaledVector(larg, w * Math.cos(t)).addScaledVector(esp, h * Math.sin(t)); return [p.x, p.y, p.z]; }); };
/** pano que muda a cada quadro: geometria refeita, sem cache */
const superficieViva = (nu: number, nv: number, f: (u: number, v: number) => V3) => { const pos: number[] = [], uv: number[] = [], ix: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, c = a + nu + 1; ix.push(a, c, a + 1, a + 1, c, c + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); g.computeBoundingBox(); return g; };

/** o braço que sai do monte e fecha a mão. `fecha` 0..1 */
export const BracoSai: React.FC<{ p: V3; ry?: number; fecha: number; sobe: number }> = ({ p, ry = 0, fecha, sobe }) => { const M = HEROI.pessoa?.Mao, K = 0.62; return sobe <= 0.02 || !M ? null : (<group position={[p[0], p[1] - 0.34 * (1 - sobe), p[2]]} rotation={[0.1, ry, -0.12]} scale={K * 1.12}><P geo={GEO.capo} m="malha" c={HEROI.top} o={{ m: 0.12, cf: 0.5 }} p={[0, -0.16, 0]} s={[0.17, 0.28, 0.17]} /><TM geo={GEO.cyl} c={HEROI.topD} p={[0, 0.02, 0]} s={[0.185, 0.08, 0.185]} /><group position={[0, 0.06, 0]}><M h={fecha > 0.72 ? "punho" : fecha > 0.25 ? "solta" : "aberta"} s={1} k={1.25} lod={0} /></group></group>); };
/** a orelha do vento: folha seca que cruza o duelo */
export const alvoroco = (t: number, a: number) => kick(t - a, 26, 8);
export const PRETO = kf; void soma; void P0; void Copias;

// ================================================================ a ação: a pose dele em cada instante é a resposta àquela bola ================================================================
const LARGA: PoseP = { h0: "aberta", h1: "aberta" };
/** `s` = o mesmo relógio das bolas. Ele olha para +x; ao cair da estrela já está de costas para a sala */
export const ginga = (s: number): S => { const fz = 2 * PI * sm(1.89, 2.23, s), yaw = PI * sm(2.06, 2.26, s);
  const p = seq(s, [
    [-9, [F.sagaz, { ag: 0.12, m0: [0.42, -0.55, 0.34], m1: [0.42, -0.55, 0.34], h0: "solta", h1: "solta", np: 0.1, gy: 0.2, tu: -0.1, f0: [0.22, 0, 0.12], f1: [0.22, 0, -0.18], nr: 0.06 }]],
    [0.52, [F.sagaz, { pit: -1.08, ag: 0.4, np: -0.95, gy: -0.1, m0: [1.0, 0.1, 0.3], m1: [1.0, 0.1, 0.3], ...LARGA, f0: [0.35, 0, 0.42], f1: [0.35, 0, 0.42], tu: 0.25 }], 0.17, "out"],
    [0.915, [F.determinado, { pit: 0.05, ag: 0, np: 0.12, gy: -0.3, y: 1.0, f0: [0.2, 0.42, 0.35], f1: [0.2, 0.52, -0.3], p0: 0.5, p1: 0.6, m0: [0.72, 0.42, 0.1], m1: [0.72, 0.42, 0.1], tu: 0 }], 0.13, "out"],
    [1.175, [F.sagaz, { y: 0, ag: 0.98, cp: 0.95, pit: 0.3, np: 0.42, gy: 0.75, f0: [0.3, 0, 0.35], f1: [0.3, 0, -0.45], p0: 0, p1: 0.7, m0: [0.75, -0.2, 0.35], m1: [0.75, 0.1, -0.5], tu: 0.7 }], 0.13, "out"],
    [1.475, [F.prosa, { ag: 0.22, cp: 0, cr: 0.3, pit: 0, rol: 0.52, np: 0, nr: 0.22, gx: -0.7, gy: 0, f0: [0.45, 0, 0], f1: [0.1, 0, 0], p1: 0, m0: [0.8, 0.1, 0.2], m1: [0.45, 0.5, 0.2], tu: 0.05 }], 0.12, "out"],
    [1.68, [F.sagaz, { rol: -0.55, cr: -0.3, nr: -0.22, gx: 0.7, m0: [0.45, 0.5, 0.2], m1: [0.8, 0.1, 0.2], f0: [0.1, 0, 0], f1: [0.45, 0, 0] }], 0.1, "out"],
    [1.87, [F.alegre, { rol: 0, cr: 0, nr: 0, gx: 0, ag: 0, y: 1.05, o0: 0.85, o1: 0.85, fe: 0, mo: 0.3, m0: [0.62, 0.7, 0.05], m1: [0.62, 0.7, 0.05], f0: [0.62, 0.18, 0], f1: [0.62, 0.18, 0], p0: 0.6, p1: 0.6 }], 0.13, "out"],
    [2.18, [F.determinado, { y: 0, ag: 0.72, cp: 0.35, np: 0.05, f0: [0.3, 0, 0.2], f1: [0.3, 0, -0.3], p0: 0, p1: 0.4, m0: [0.7, -0.3, 0.5], m1: [0.85, 0.2, -0.3], tu: 0.4 }], 0.09, "in"],
    [2.28, [F.sagaz, { ag: 0.06, cp: -0.08, np: 0.04, gy: 0, f0: [0.1, 0, 0.05], f1: [0.12, 0, -0.05], p1: 0, m0: [0.3, -0.62, 0.2], m1: [0.3, -0.62, 0.2], h0: "punho", h1: "punho", nr: 0.08, tu: -0.12 }], 0.17, "back"],
  ]);
  const dz = kf(s, [[1.46, 0], [1.6, -0.16], [1.7, -0.16], [1.8, 0.18], [1.9, 0.12], [2.1, 0]]), dx = kf(s, [[0.5, 0], [0.72, 0.18], [0.95, 0.12], [1.15, 0]]);
  return { p: { ...p, fz, yaw: p.yaw + yaw }, w: { pos: [HJ[0] + dx, HJ[1], HJ[2] + dz], ry: PI / 2 } }; };

// ================================================================ a padaria solta ================================================================
/** a calçada da padaria sem a cidade em volta: a frente em z 7 (parede rosa, saia de tijolo, toldo listrado, vitrine), a calçada até z 15,6, a rua e o bairro a oeste. Mesmas coordenadas de `lugar: "padaria"` */
const LAJES = () => geo("tp11-laje", () => new THREE.BoxGeometry(0.985, 0.06, 0.985));
export const PadariaSolta: React.FC<{ t: number }> = ({ t }) => { const X = -3.4, L = 14.6; return <><Ceu t={t} nuvens={false} /><NuvemFofa p={[-40, 15, 4]} s={2.6} n={1} /><NuvemFofa p={[-48, 19, 24]} s={3.2} n={2} />
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.06, 0]} material={chaoM("#8f93a3")} receiveShadow><planeGeometry args={[240, 240, 24, 24]} /></mesh>
  <Copias geo={LAJES()} ms={Array.from({ length: 9 * 18 }, (_, i): [V3, V3] => [[-13.5 + (i % 18), -0.003 + 0.006 * rnd(i), 7.1 + Math.floor(i / 18)], [0.006 * (rnd(i * 3) - 0.5), 0, 0.006 * (rnd(i * 5) - 0.5)]])} m="concreto" c="#e2d3bf" o={{ gasto: 0.7, mancha: 0.6 }} /><Caixa s={[18.4, 0.15, 0.22]} p={[-5, -0.045, 15.72]} m="concreto" c="#cfc3b4" o={{ gasto: 1 }} />
  <Caixa s={[L, 3.9, 0.3]} p={[X, 1.95, 6.85]} m="parede" c="#ffc3d2" o={{ gasto: 0.4 }} /><Caixa s={[L + 0.05, 0.62, 0.36]} p={[X, 0.31, 6.85]} m="tijolo" c="#d6765a" /><Caixa s={[L + 0.1, 0.07, 0.42]} p={[X, 0.65, 6.87]} rd={0.02} m="madeiraPintada" c="#fff6e8" /><Caixa s={[L + 0.2, 0.24, 0.5]} p={[X, 3.95, 6.9]} rd={0.05} m="madeiraPintada" c="#fff6e8" />
  {[-3.9, -7.2].map((x, i) => <group key={x} position={[x, 1.62, 7.02]}><Caixa s={[2.3, 1.62, 0.1]} m="madeiraPintada" c="#2f9c94" rd={0.02} /><Caixa s={[2.08, 1.4, 0.03]} p={[0, 0, 0.05]} m="esmalte" c="#7a4a2a" rd={0.01} />{[-0.52, 0, 0.52].map((q, k) => <P key={k} geo={geo("tp11-paov", () => new THREE.SphereGeometry(0.5, 20, 14))} s={[0.5, 0.3, 0.12]} p={[q, -0.42 + (k % 2) * 0.03, 0.09]} m="pao" c={["#e8a04a", "#d98a38", "#f0b25e"][(k + i) % 3]} />)}<Caixa s={[2.08, 0.05, 0.12]} p={[0, -0.6, 0.09]} m="madeira" c="#c98a4a" /><Caixa s={[0.05, 1.4, 0.05]} p={[0, 0, 0.09]} m="madeiraPintada" c="#2f9c94" /></group>)}
  <group position={[-3.2, 2.98, 7]} rotation={[0.36, 0, 0]}>{Array.from({ length: 24 }, (_, i) => { const x = -6.9 + i * 0.6, c = i % 2 ? "#fff9f2" : "#ff8fae", b = 0.02 * Math.sin(t * 1.7 + i * 0.5); return <React.Fragment key={i}><Caixa s={[0.6, 0.03, 1.95]} p={[x, 0, 0.97]} rd={0.008} m="algodao" c={c} traco={false} /><Caixa s={[0.58, 0.24, 0.025]} p={[x, -0.1, 1.95 + b]} r={[-0.36 + b * 2, 0, 0]} rd={0.012} torta={1} m="algodao" c={c} traco={0.4} /></React.Fragment>; })}</group>
  <CestoPao p={[-1.98, 1.13, 8.92]} ry={0.35} /><Vaso p={[-2.75, 0.03, 7.6]} s={1.1} flor="#ffd23f" /><Vaso p={[-5.6, 0.03, 7.6]} s={1.1} flor="#ff7fae" />
  <Arvore p={[-10.4, 0, 14.4]} s={1.25} n={2} t={t} /><Arvore p={[-15, 0, 9.6]} s={1.5} n={5} t={t} c="#58b33f" /><Arbusto p={[-11.6, 0, 8.2]} s={1.2} flor="#ff8fc0" /><Arbusto p={[-13.4, 0, 12.2]} s={1.4} flor="#ffffff" />
  {[["#ffe98f", 5.2, 0], ["#bfe3ff", 10.6, 1], ["#ffb3a1", 16, 0], ["#c9f0c4", 21.4, 1]].map(([c, z, k], i) => <Casa key={i} p={[-23 - 1.4 * (k as number), 0, z as number]} s={1.5} c={c as string} tel={k ? "#c9553c" : "#e8694a"} ry={PI / 2 - 0.1 * i} />)}<Morro p={[-120, -8, 30]} s={1.1} seed={3} casas={10} /></>; };
