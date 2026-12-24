// TP11, cena 6 · a mesa do dominó da praça e a roda dos velhinhos, o chapéu que sai da cabeça, o aperto de mão, o violão no colo dele, o curativo do dedo, a janela da escola e o consultório do dentista.
// Praça: zero no meio da mesa, chão em 0; ele a oeste (−x), o seu Dorry a leste (+x), a lente em +z. Consultório: a parede da rua é z = 0, a rua é +z, a sala é −z.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { Def, F, Pose, PoseP, solve } from "../v4/atuar";
import { PI, V3, add3, cl, ease, kick, mix, mix3, nrm3, rnd, sm } from "../v4/num";
import { GEO, desenho } from "../v4/malha";
import { MAO, PoseMao, mixMao, qMao } from "../v4/mao-gigante";
import { HEROI } from "../elenco/gente";
import { BROGY, CARTEIRO, DORRY, PASSANTES, VELHINHO } from "../cidade/moradores";
import { Boina, Chapeu } from "../pecas/parque/multidao";
import { Vaso } from "../v4/mundo";
import { Caixa, Cano, Chapa, Copias, P, Torno } from "../pecas/formas";
import { MaoFecha, MaoFechaP, dedos } from "./coisas-02";
import { S, leva, naCara } from "./coisas-04";
import { SEGURA } from "./maos";

export const dq = (u: number, a: number, w = 24, d = 8) => kick(u - a, w, d);
const vai = (ry: number, o: V3): V3 => [o[0] * Math.cos(ry) + o[2] * Math.sin(ry), o[1], -o[0] * Math.sin(ry) + o[2] * Math.cos(ry)];

// ================================================================ a praça ================================================================
export const MESA_Y = 0.56, SENTA_Y = 0.32, R_MESA = 0.47;
const raiz = (d: Def, y: number) => y + 0.115 * d.girth * (d.k / 0.55) * 0.55 - (d.foot + d.leg * 0.985) * d.k;
/** sentado num banquinho de pedra, os pés no chão */
export const sentaEm = (d: Def, x: number, z: number, ry: number, p: Pose, y = SENTA_Y, chao = 0): S => { const r = raiz(d, y), up = (chao - r) / (d.k * d.leg); return { p: { ...p, ag: 0, f0: [0.12, up, 0.52], f1: [0.12, up, 0.42], k0: 0.2, k1: 0.2 }, w: { pos: [x, r, z], ry } }; };

const DL = 0.15, DW = 0.075, DH = 0.022, PIPS: [number, number][][] = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1]]];
/** uma pedra de dominó: marfim em cima, vermelha embaixo. Zero no meio dela, deitada, o comprido em x */
export const Pedra: React.FC<{ p: V3; r?: V3; a: number; b: number }> = ({ p, r = [0, 0, 0], a, b }) => (<group position={p} rotation={r}><Caixa s={[DL, DH * 0.62, DW]} p={[0, DH * 0.19, 0]} rd={0.006} m="cera" c="#fff3da" o={{ gasto: 0.5 }} /><Caixa s={[DL, DH * 0.42, DW]} p={[0, -DH * 0.3, 0]} rd={0.005} m="madeiraPintada" c="#d9483f" /><Caixa s={[0.004, 0.003, DW * 0.8]} p={[0, DH * 0.5, 0]} m="cera" c="#c9a56a" />
  {a + b > 0 ? <Copias geo={GEO.sph} m="plasticoBrilho" c="#2a2356" ms={[a, b].flatMap((n, h) => PIPS[n].map(([u, v]): [V3, V3, V3] => [[(h ? 1 : -1) * DL * 0.25 + u * 0.02, DH * 0.5, v * 0.021], [0, 0, 0], [0.0145, 0.005, 0.0145]]))} /> : null}</group>);
/** o jogo inteiro: cada ponta casa com a do vizinho; a última, a dele, fecha com o mesmo três da primeira */
const JOGO: [number, number, number, number, number][] = [[-0.29, -0.2, 0, 3, 6], [-0.135, -0.2, 0, 6, 4], [0.02, -0.2, 0, 4, 2], [0.175, -0.2, 0, 2, 5], [0.29, -0.162, -PI / 2, 5, 1], [0.29, -0.005, -PI / 2, 1, 0], [0.29, 0.152, -PI / 2, 0, 4], [0.175, 0.19, PI, 4, 1], [0.02, 0.19, PI, 1, 6], [-0.135, 0.19, PI, 6, 6]];
/** onde a dele cai */
export const ULTIMA: V3 = [-0.292, MESA_Y + DH / 2, 0.19];
/** a mesa de pedra com o jogo; `bate` = segundos desde a pancada (as pedras pulam); as três do seu Dorry ficam de pé, viradas para ele */
export const MesaDomino: React.FC<{ bate?: number; semMao?: boolean }> = ({ bate = -1, semMao }) => (<group>
  <Torno pts={[[0, -0.1], [2.1, -0.1], [2.1, -0.015], [2.08, 0], [0, 0]]} m="pedra" c="#d8c9ba" o={{ gasto: 0.8, mancha: 0.6 }} seg={48} /><Torno pts={[[1.52, 0.001], [1.52, 0.004], [1.6, 0.004], [1.6, 0.001]]} m="pedra" c="#e58b6a" o={{ gasto: 1 }} seg={48} />
  <Torno pts={[[0, 0], [0.22, 0], [0.2, 0.05], [0.1, 0.1], [0.085, 0.36], [0.15, 0.46], [0.2, 0.49], [0, 0.49]]} m="pedra" c="#b9b0c2" o={{ gasto: 1, mancha: 0.8 }} />
  <Torno pts={[[0, MESA_Y - 0.07], [R_MESA - 0.03, MESA_Y - 0.07], [R_MESA, MESA_Y - 0.05], [R_MESA, MESA_Y - 0.012], [R_MESA - 0.012, MESA_Y], [0, MESA_Y]]} m="pedra" c="#cfc7d8" o={{ gasto: 0.9, mancha: 0.5 }} seg={56} /><Torno pts={[[R_MESA - 0.034, MESA_Y - 0.001], [R_MESA - 0.034, MESA_Y + 0.0015], [R_MESA - 0.022, MESA_Y + 0.0015], [R_MESA - 0.022, MESA_Y - 0.001]]} m="pedra" c="#8f86a6" seg={56} />
  {[[-0.72, 0, 1], [0.78, 0, 2]].map(([x, z, k]) => <Torno key={k} p={[x, 0, z]} r={[0, k, 0]} pts={[[0, 0], [0.17, 0], [0.15, 0.04], [0.115, 0.14], [0.15, 0.25], [0.18, 0.27], [0.18, SENTA_Y - 0.01], [0.17, SENTA_Y], [0, SENTA_Y]]} m="pedra" c="#c3bacb" o={{ gasto: 1, mancha: 0.7 }} />)}
  {JOGO.map(([x, z, r, a, b], i) => { const y = 0.05 * Math.max(0, dq(bate, 0.02 + 0.006 * i, 20, 8)) * (0.6 + 0.8 * rnd(i * 3)); return <Pedra key={i} p={[x, MESA_Y + DH / 2 + y, z]} r={[y * 3 * (rnd(i) - 0.5), r + y * 2 * (rnd(i * 7) - 0.5), y * 3 * (rnd(i * 5) - 0.5)]} a={a} b={b} />; })}
  {semMao ? null : [[-0.12, 0, 5], [-0.035, 2, 2], [0.05, 4, 5]].map(([z, a, b], i) => <Pedra key={i} p={[0.4, MESA_Y + DL / 2, z]} r={[0, 0.05 * (i - 1), -PI / 2 - 0.05]} a={a} b={b} />)}
  {/* o cafezinho do seu Dorry, e a bengala encostada */}<Torno p={[0.12, MESA_Y, -0.36]} pts={[[0, 0], [0.026, 0], [0.034, 0.045], [0.037, 0.05], [0.031, 0.048], [0.022, 0.01], [0, 0.01]]} m="esmalte" c="#ffffff" /><Torno p={[0.12, MESA_Y, -0.36]} pts={[[0, 0], [0.05, 0.004], [0.052, 0.008], [0, 0.004]]} m="esmalte" c="#7fc6e8" />
  <Cano pts={[[0.98, 0, 0.42], [0.6, 0.62, 0.3], [0.56, 0.68, 0.29], [0.5, 0.67, 0.28], [0.5, 0.63, 0.28]]} d={0.024} m="madeira" c="#8a5a34" />
</group>);

// ---------------- os velhinhos
/** o seu Dorry de chapéu na cabeça (os tufos ficam presos) e sem ele (os tufos se levantam) */
export const DORRY_C = { ...DORRY, id: "m-velhinho~2", hair: "nenhum" } as unknown as Def, DORRY_S = { ...DORRY, id: "m-velhinho~2", hair: "topo" } as Def;
const veio = (d: Def, n: number, o: Partial<Def>): Def => ({ ...d, id: `m-velhinho~${n}`, ...o });
export type Velhinho = { d: Def; /** já sem chapéu */ s?: Def; ang: number; r?: number; chapeu?: (q?: any) => React.ReactNode };
const feltro = (c: string, seed: number) => () => <Chapeu k={0} c={c} seed={seed} />, boina = () => <Boina p={[0, 0, 0]} r={[0, 0, 0]} />;
export const CHAPEU_D = feltro("#7a5238", 0);
/** a roda, em volta da mesa: ângulo a partir do seu Dorry, para o fundo. O carteiro devia estar entregando carta */
export const RODA: Velhinho[] = [
  { d: BROGY, ang: 0.66, r: 1.16 },
  { d: veio(DORRY, 3, { hair: "nenhum" as any, top: "#4f9a6a", topD: "#33704a", glasses: undefined, girth: 0.92, leg: 0.8 }), s: veio(DORRY, 3, { hair: "topo", top: "#4f9a6a", topD: "#33704a", glasses: undefined, girth: 0.92, leg: 0.8 }), ang: 1.16, r: 1.14, chapeu: boina },
  { d: veio(VELHINHO, 4, { hair: "nenhum" as any, k: 0.55, leg: 0.8, top: "#d98a3a", topD: "#a8621f" }), s: veio(VELHINHO, 4, { hair: "topo", k: 0.55, leg: 0.8, top: "#d98a3a", topD: "#a8621f" }), ang: 1.72, r: 1.14, chapeu: feltro("#3f6f5a", 1) },
  { d: CARTEIRO, ang: 2.22, r: 1.18 },
  { d: VELHINHO, ang: -2.2, r: 1.42 }, { d: veio(BROGY, 5, { top: "#8a6fc0", topD: "#5f4a94", capC: "#4a8fd0", capD: "#2f6aa8", girth: 1.05 }), ang: -1.0, r: 1.42 },
];
export const lugarRoda = (i: number): { x: number; z: number; ry: number } => { const v = RODA[i], r = v.r ?? 1.1, x = r * Math.cos(v.ang), z = -r * Math.sin(v.ang); return { x, z, ry: Math.atan2(-x, -z) }; };
/** a mão vai à aba, o chapéu sobe e assenta no peito. `v` = segundos desde que ele sai da cabeça; `i` = a mão; devolve a pose e o chapéu (solto só depois do zero) */
export const tira = (d: Def, s: S, v: number, i: 0 | 1, chapeu: () => React.ReactNode, /** 1 = na mão, ao lado do corpo (a mesa está na frente do peito) */ lado = 0): { s: S; fora: boolean; no: React.ReactNode } => { const l = i ? 1 : -1, K = d.k * d.headK, ry = s.w.ry ?? 0, j = solve(d, s.p, s.w), w3 = (q: THREE.Vector3): V3 => { const x = q.clone().applyMatrix4(j.root); return [x.x, x.y, x.z]; }, peito = lado ? add3(w3(j.pel), vai(ry, [l * 0.38, -0.02, -0.2])) : add3(mix3(w3(j.pel), w3(j.neck), 0.62), vai(ry, [l * 0.05, 0, 0.34 * d.girth * d.k * 1.12 + 0.05]));
  const na = naCara(d, s, [0, 0.36, -0.02]), a = sm(0, 0.16, v), b = sm(0.16, 0.5, v), alto = add3(na, vai(ry, [l * 0.06, 0.2, 0.06])), p = mix3(mix3(na, alto, a), peito, b), rx = mix(-0.12, lado ? 0.1 : 1.35, b), rz = lado ? -l * 1.4 * b : 0, of = lado ? mix3([l * 0.34, 0.06, -0.4], [l * 0.04, 0.52, 0.1], b) : mix3([l * 0.5, 0.05, 0.24], [l * 0.4, -0.06, 0.12], b), m = add3(p, vai(ry, [of[0] * K, of[1] * K, of[2] * K])), k = sm(-0.32, -0.06, v);
  return { s: k > 0 ? leva(d, s, i, m, k, lado ? [l * 0.8, -0.3, mix(-0.7, 0, b)] : [l * 0.9, -0.4, 0.3]) : s, fora: v > 0, no: v > 0 ? <group position={p} rotation={[0, ry, 0]}><group rotation={[rx, 0, rz]} scale={K}>{chapeu()}</group></group> : null }; };
export const NaCabeca: React.FC<{ children: React.ReactNode }> = ({ children }) => <group position={[0, 0.36, -0.02]} rotation={[-0.12, 0, 0.05]}>{children}</group>;

// ================================================================ mãos ================================================================
/** a mão de close de outra pessoa: punho e pano dela, e o braço que vai até a borda do quadro */
export const MaoDe: React.FC<Omit<MaoFechaP, "manga"> & { pano: string; punho?: string; m?: "malha" | "algodao" }> = ({ pano, punho, m = "malha", children, ...r }) => <MaoFecha semRisco {...r} manga={[punho ?? pano, pano]}><Torno pts={[[0.44, -0.75], [0.5, -1.2], [0.56, -7]]} m={m} c={pano} rd={0.04} />{children}</MaoFecha>;
/** o braço dele até a borda do quadro */
export const Braco: React.FC = () => <Torno pts={[[0.44, -0.75], [0.48, -1.2], [0.52, -7]]} m="moletom" c={HEROI.top} rd={0.04} />;
/** o aperto: a dele pequena, na frente; a do seu Dorry enorme, atrás, o polegar por cima e os dedos passando por baixo do pulso dele. `junta` 0 longe … 1 palma com palma; `ap` 0..1 aperta */
export const Aperto: React.FC<{ p: V3; junta: number; ap: number }> = ({ p, junta, ap }) => { const k = cl(junta), des = 0.6, fa = 0.6 + 0.25 * ap, fb = 0.4 + 0.4 * ap, DA: V3 = nrm3([1, -des, -0.05]), DB: V3 = nrm3([-1, -des, 0.05]), N: V3 = nrm3([0, 0.3, 1]), s = 0.1, S_ = 0.145, w = cl((k - 0.55) / 0.45), l = 0.42 * (1 - sm(0, 0.8, k)), A = add3(add3(add3(p, DA, -0.62 * s - l), N, 0.24 * s), [0, 0.014, 0]), B = add3(add3(add3(p, DB, -0.5 * S_ - l * 1.2), N, -0.24 * S_), [0, 0.02, 0]);
  return <><MaoFecha semRisco u={0.1 * ap} abre={mixMao(MAO.aberta, SEGURA, fa * w)} p={A} q={qMao(DA, N)} s={s} lado={1}><Braco /></MaoFecha><MaoDe pano="#2f7df0" punho="#1c4fa8" u={0.14 * ap} abre={mixMao(MAO.aberta, SEGURA, fb * w)} p={B} q={qMao(DB, [-N[0], -N[1], -N[2]])} s={S_} lado={1} /></>; };
/** o curativo novo no dedo dele (só quem reparar). Vai dentro da `MaoFecha`, com a mesma pose */
export const Curativo: React.FC<{ po: PoseMao; lado?: 1 | -1; dedo?: number; j?: number }> = ({ po, lado = 1, dedo = 1, j = 12 }) => { const D = dedos(po, lado)[dedo], a = D.pts[j], b = D.pts[j + 2], q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()); return <group position={[a[0], a[1], a[2]]} quaternion={q}><P geo={GEO.cyl} s={[a[3] * 2.84, 0.24, a[3] * 2.84]} m="algodao" c="#f0a35e" traco={0.5} /><P geo={GEO.cyl} s={[a[3] * 2.94, 0.1, a[3] * 2.94]} m="algodao" c="#ffe4c6" traco={false} /></group>; };
/** o mesmo curativo visto de longe, preso na mão do boneco */
export const CurativoLonge: React.FC<{ p: V3; r?: V3 }> = ({ p, r = [0, 0, 0.4] }) => <group position={p} rotation={r}><Caixa s={[0.036, 0.04, 0.034]} rd={0.012} m="algodao" c="#f3a765" traco={0.5} /><Caixa s={[0.037, 0.016, 0.037]} rd={0.006} m="algodao" c="#ffe9cf" traco={false} /></group>;

// ================================================================ o violão ================================================================
export const noViolao = (p: V3, r: V3, l: V3, s = 0.62): V3 => { const v = new THREE.Vector3(...l).multiplyScalar(s).applyEuler(new THREE.Euler(...r)); return [p[0] + v.x, p[1] + v.y, p[2] + v.z]; };

// ================================================================ parede com vão ================================================================
type VaoP = { W: number; H: number; x0: number; x1: number; y0: number; y1: number; e?: number; c: string; m?: "parede" | "tijolo"; c2?: string };
/** parede em z de −e a 0 com um vão; batente e peitoril para fora */
export const Vao: React.FC<VaoP> = ({ W, H, x0, x1, y0, y1, e = 0.18, c, m = "parede", c2 = "#fffaf0" }) => { const X = W / 2, o = { gasto: 0.5, mancha: 0.35 }; return <group position={[0, 0, -e / 2]}>
  <Caixa s={[x0 + X, H, e]} p={[(x0 - X) / 2, H / 2, 0]} m={m} c={c} o={o} traco={false} /><Caixa s={[X - x1, H, e]} p={[(x1 + X) / 2, H / 2, 0]} m={m} c={c} o={o} traco={false} /><Caixa s={[x1 - x0 + 0.01, y0, e]} p={[(x0 + x1) / 2, y0 / 2, 0]} m={m} c={c} o={o} traco={false} /><Caixa s={[x1 - x0 + 0.01, H - y1, e]} p={[(x0 + x1) / 2, (H + y1) / 2, 0]} m={m} c={c} o={o} traco={false} />
  {[x0, x1].map((x) => <Caixa key={x} s={[0.1, y1 - y0 + 0.12, e + 0.08]} p={[x, (y0 + y1) / 2, 0.02]} rd={0.015} m="madeiraPintada" c={c2} o={{ gasto: 0.8 }} />)}<Caixa s={[x1 - x0 + 0.26, 0.12, e + 0.1]} p={[(x0 + x1) / 2, y1 + 0.02, 0.03]} rd={0.015} m="madeiraPintada" c={c2} o={{ gasto: 0.8 }} /><Caixa s={[x1 - x0 + 0.3, 0.07, e + 0.26]} p={[(x0 + x1) / 2, y0 - 0.02, 0.1]} rd={0.02} m="pedra" c="#e9e0ee" o={{ gasto: 1 }} /></group>; };
/** pano vivo: refeito a cada quadro */
const Pano: React.FC<{ f: (u: number, v: number) => V3; c: string; k: string }> = ({ f, c, k }) => { const g = React.useMemo(() => { const nu = 26, nv = 16, pos: number[] = [], uv: number[] = [], ix: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(ix); q.computeVertexNormals(); q.computeBoundingBox(); return q; }, [k]); React.useEffect(() => () => g.dispose(), [g]); return <P geo={g} m="algodao" c={c} o={{ lado: THREE.DoubleSide }} />; };
/** cortina de um lado da janela, presa em cima; `sopro` 0..1 empurra para fora */
export const Cortina: React.FC<{ x0: number; x1: number; y0: number; y1: number; z: number; sopro: number; t: number; c?: string; lado?: number }> = ({ x0, x1, y0, y1, z, sopro, t, c = "#fff1c9", lado = 1 }) => <Pano k={`${t.toFixed(3)}|${sopro.toFixed(3)}`} c={c} f={(u, v) => { const x = mix(x0, x1, u), q = v * v, on = 0.035 * Math.sin(u * 26 + 1) * (0.5 + 0.5 * v); return [x + lado * 0.34 * sopro * q + 0.03 * Math.sin(t * 6 + v * 4) * sopro * v, mix(y1, y0, v) + 0.3 * sopro * q * v, z + on + 0.95 * sopro * q + 0.06 * sopro * Math.sin(t * 9 - v * 5 + u * 3) * v]; }} />;

// ================================================================ o dentista ================================================================
/** o quadril dela na cadeira e para onde os pés apontam */
export const CAD: V3 = [0.02, 0.74, -1.3], RYC = PI / 2 - 0.42;
export const DENTISTA: Def = { ...PASSANTES[1], id: "m-p1", top: "#ffffff", topD: "#bfe3df", legs: "#7fb8c4" };
const FR = (ry: number): V3 => [Math.sin(ry), 0, Math.cos(ry)];
/** ela deitada na cadeira: `rec` = quanto o encosto desceu (rad); mãos juntas na barriga */
export const naCadeira = (d: Def, rec: number, cara: Pose): S => { const p: Pose = { ...cara, ag: 0, pit: -rec }, f = FR(RYC), l: V3 = [Math.cos(RYC), 0, -Math.sin(RYC)], j = solve(d, p, { pos: [0, 0, 0], ry: RYC }), q = j.pel.clone().applyMatrix4(j.root), pos: V3 = [CAD[0] - q.x, CAD[1] - q.y, CAD[2] - q.z], pe = (s: number): V3 => add3(add3(add3(CAD, f, 0.6), l, 0.1 * s), [0, -0.12, 0]);
  const w0 = { pos, ry: RYC, wf0: [pe(-1), 1] as [V3, number], wf1: [pe(1), 1] as [V3, number] }, j2 = solve(d, p, w0), m = (h: THREE.Vector3): V3 => { const x = h.clone().applyMatrix4(j2.root); return [x.x, x.y, x.z]; }, nrm: V3 = [f[0] * Math.cos(rec), Math.sin(rec), f[2] * Math.cos(rec)], b = add3(mix3(m(j2.pel), m(j2.neck), 0.42), nrm, 0.27);
  return { p: { ...p, h0: "solta", h1: "solta" }, w: { ...w0, w0: [add3(b, l, -0.07), 1], w1: [add3(add3(b, l, 0.05), nrm, 0.05), 1], pl0: [-0.95, -0.4, 0.2], pl1: [0.95, -0.4, 0.2] } }; };
export const rostoDela = (d: Def, s: S, o: V3 = [0, 0, 0.5]): V3 => naCara(d, s, o);
const dente: [number, number][] = [[-0.3, 0.32], [-0.12, 0.38], [0, 0.33], [0.12, 0.38], [0.3, 0.32], [0.36, 0.12], [0.27, -0.1], [0.24, -0.38], [0.14, -0.42], [0.07, -0.14], [0, -0.1], [-0.07, -0.14], [-0.14, -0.42], [-0.24, -0.38], [-0.27, -0.1], [-0.36, 0.12]];
const cartazT = () => desenho("tp11-cartaz-dente", 1, 1.3, 300, (g: G) => { g.fillStyle = "#fff7e2"; g.fillRect(-0.5, -0.65, 1, 1.3); g.fillStyle = "#8fd6d0"; g.fillRect(-0.44, -0.59, 0.88, 1.18); g.fillStyle = "#ffffff"; g.strokeStyle = "#2a2356"; g.lineWidth = 0.025; g.beginPath(); dente.forEach(([x, y], i) => (i ? g.lineTo(x * 0.95, -y * 0.95) : g.moveTo(x * 0.95, -y * 0.95))); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#2a2356"; for (const x of [-0.12, 0.12]) { g.beginPath(); g.arc(x, -0.12, 0.035, 0, 7); g.fill(); } g.beginPath(); g.arc(0, -0.04, 0.12, 0.25, 2.9); g.stroke(); });
/** a sala: azulejo, armário, cartaz, relógio parado na mesma hora, planta que ninguém rega; a cadeira que deita e a lâmpada de braço. `rec` = o encosto · `luz` = a lâmpada · `semFora` tira a rua */
export const Consultorio: React.FC<{ t: number; rec: number; luz: number; semFora?: boolean }> = ({ t, rec, luz, semFora }) => { const f = RYC, C = "#2fa79c", bal = 0.02 * Math.sin(t * 1.4); return (<>
  <Caixa s={[5.4, 0.1, 3.4]} p={[0, -0.05, -1.75]} m="granilite" c="#e9dfd2" traco={false} /><Caixa s={[5.4, 3.1, 0.1]} p={[0, 1.55, -3.3]} m="parede" c="#fff0d4" traco={false} /><Caixa s={[5.4, 1.12, 0.05]} p={[0, 0.56, -3.23]} m="esmalte" c="#9fd8d2" traco={false} /><Caixa s={[5.4, 0.06, 0.09]} p={[0, 1.14, -3.22]} m="esmalte" c="#3f9f98" />{[-2.1, -1.4, -0.7, 0, 0.7, 1.4, 2.1].map((x) => <Caixa key={x} s={[0.012, 1.1, 0.012]} p={[x, 0.56, -3.202]} m="esmalte" c="#7fc4be" traco={false} />)}<Caixa s={[5.4, 0.012, 0.012]} p={[0, 0.6, -3.202]} m="esmalte" c="#7fc4be" traco={false} />
  {[-1, 1].map((k) => <Caixa key={k} s={[0.1, 3.1, 3.4]} p={[k * 2.68, 1.55, -1.75]} m="parede" c="#ffe7bf" traco={false} />)}
  <mesh position={[1.05, 1.85, -3.24]} scale={[1, 1, 1]}><planeGeometry args={[0.72, 0.94]} /><meshStandardMaterial map={cartazT()} roughness={0.7} /></mesh><Caixa s={[0.78, 0.04, 0.03]} p={[1.05, 2.33, -3.23]} m="madeira" c="#a8683a" /><Caixa s={[0.78, 0.04, 0.03]} p={[1.05, 1.37, -3.23]} m="madeira" c="#a8683a" />
  {/* o relógio da parede: dez e quinze, sempre */}<Torno p={[-0.15, 2.3, -3.24]} r={[PI / 2, 0, 0]} pts={[[0, 0], [0.2, 0], [0.21, 0.02], [0.2, 0.05], [0.18, 0.05], [0.175, 0.035], [0, 0.035]]} m="plastico" c="#fff9ea" /><Caixa s={[0.014, 0.1, 0.008]} p={[-0.19, 2.32, -3.195]} r={[0, 0, 0.98]} m="plastico" c="#2a2356" /><Caixa s={[0.01, 0.15, 0.008]} p={[-0.075, 2.3, -3.19]} r={[0, 0, PI / 2]} m="plastico" c="#e8453b" />
  {/* o armário, os vidrinhos, a planta */}<group position={[-1.75, 0, -2.95]}><Caixa s={[1.3, 0.86, 0.5]} p={[0, 0.43, 0]} rd={0.03} m="metalPintado" c="#fffaf0" o={{ gasto: 0.5 }} /><Caixa s={[1.36, 0.05, 0.55]} p={[0, 0.88, 0]} rd={0.015} m="inox" c="#dfe6ee" />{[-0.42, 0, 0.42].map((x) => <React.Fragment key={x}><Caixa s={[0.38, 0.7, 0.02]} p={[x, 0.42, 0.255]} rd={0.02} m="metalPintado" c="#d9f0ec" /><Caixa s={[0.12, 0.02, 0.025]} p={[x, 0.68, 0.28]} m="inox" c="#c3ccd8" /></React.Fragment>)}{[["#ff8fae", -0.45], ["#ffd23f", -0.3], ["#7fc6e8", -0.16]].map(([c, x], i) => <Torno key={i} p={[x as number, 0.905, 0.02]} pts={[[0, 0], [0.045, 0], [0.045, 0.1], [0.02, 0.125], [0.02, 0.15], [0, 0.15]]} m="plasticoBrilho" c={c as string} />)}</group><Vaso p={[2.2, 0, -2.75]} s={1.5} flor="#ff7fae" />
  {/* a cadeira */}<group position={CAD} rotation={[0, f, 0]}><Torno pts={[[0, -0.74], [0.34, -0.74], [0.33, -0.69], [0.12, -0.64], [0.1, -0.3], [0.16, -0.2], [0, -0.2]]} m="metalPintado" c="#fffaf0" /><Caixa s={[0.52, 0.12, 0.56]} p={[0, -0.17, 0.14]} rd={0.05} m="plasticoBrilho" c={C} /><Caixa s={[0.44, 0.09, 0.56]} p={[0, -0.25, 0.64]} r={[0.12, 0, 0]} rd={0.04} m="plasticoBrilho" c={C} />
    <group position={[0, -0.14, -0.14]} rotation={[-rec, 0, 0]}><Caixa s={[0.5, 0.74, 0.11]} p={[0, 0.36, -0.1]} rd={0.05} m="plasticoBrilho" c={C} /><Caixa s={[0.36, 0.2, 0.1]} p={[0, 0.84, -0.13]} rd={0.045} m="plasticoBrilho" c="#38bdb0" />{[-0.12, 0.12].map((x) => <Caixa key={x} s={[0.012, 0.66, 0.012]} p={[x, 0.36, -0.042]} m="plasticoBrilho" c="#1f7f76" traco={false} />)}</group>
    {[-1, 1].map((k) => <group key={k}><Cano pts={[[k * 0.27, -0.22, 0.06], [k * 0.33, -0.1, 0.06], [k * 0.33, 0.04, 0.04]]} d={0.03} m="inox" c="#cfd6e0" /><Caixa s={[0.08, 0.045, 0.36]} p={[k * 0.33, 0.06, 0.08]} rd={0.02} m="plasticoBrilho" c="#1f7f76" /></group>)}</group>
  {/* a lâmpada de braço */}<Cano pts={[[-0.9, 3.1, -2.2], [-0.9, 2.62, -2.2], [-0.35, 2.4, -1.5 + bal], [-0.42, 2.18, -1.36 + bal]]} d={0.035} m="metalPintado" c="#fffaf0" /><group position={[-0.44, 2.12, -1.34 + bal]} rotation={[0.2, 0, -0.3]}><Torno pts={[[0, 0.06], [0.08, 0.05], [0.2, -0.04], [0.22, -0.07], [0.2, -0.065], [0.07, 0.03], [0, 0.03]]} m="metalPintado" c="#ffc42e" /><mesh position={[0, -0.02, 0]} scale={[0.17, 0.05, 0.17]} geometry={GEO.sph}><meshBasicMaterial color={luz > 0.5 ? "#fff6d2" : "#d9cfae"} toneMapped={false} /></mesh></group>{luz > 0.02 ? <pointLight position={[-0.4, 1.98, -1.2]} color="#ffe9b8" intensity={1.5 * luz} distance={2.6} decay={1.6} /> : null}
  {semFora ? null : <><Vao W={9} H={3.5} x0={-1.3} x1={1.3} y0={0.82} y1={2.45} c="#ff9f86" m="parede" /><Caixa s={[9, 0.5, 0.06]} p={[0, 0.25, 0.03]} m="tijolo" c="#c9654e" traco={false} />
    {/* o vidro, com o brilho torto da rua */}<mesh position={[0, 1.63, -0.04]}><planeGeometry args={[2.6, 1.63]} /><meshBasicMaterial color="#dff4ff" transparent opacity={0.07} depthWrite={false} /></mesh>{[[-0.75, 0.2], [-0.42, 0.08]].map(([x, w], i) => <mesh key={i} position={[x + 0.02 * Math.sin(t), 1.63, -0.035]} rotation={[0, 0, -0.42]}><planeGeometry args={[w, 1.5]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.1} depthWrite={false} /></mesh>)}
    {/* toldo, floreira, o dente pendurado que range */}<group position={[0, 2.72, 0.02]} rotation={[0.42, 0, 0]}>{Array.from({ length: 10 }, (_, i) => <React.Fragment key={i}><Caixa s={[0.31, 0.025, 0.8]} p={[-1.4 + i * 0.31, 0, 0.4]} m="algodao" c={i % 2 ? "#fff9f2" : "#2fa79c"} traco={false} /><Caixa s={[0.3, 0.16, 0.02]} p={[-1.4 + i * 0.31, -0.07, 0.8 + 0.01 * Math.sin(t * 1.7 + i)]} r={[-0.42, 0, 0]} rd={0.01} torta={1} m="algodao" c={i % 2 ? "#fff9f2" : "#2fa79c"} traco={0.4} /></React.Fragment>)}</group>
    {[-1.08, 1.1].map((x, i) => <Vaso key={x} p={[x, 0.84, 0.13]} s={0.34} flor={["#ffd23f", "#ff7fae"][i]} />)}
    <Cano pts={[[1.95, 2.62, 0], [1.95, 2.62, 0.62]]} d={0.03} m="ferro" c="#4a4560" /><group position={[1.95, 2.6, 0.42]} rotation={[0, PI / 2 - 0.5, 0.07 * Math.sin(t * 1.9)]}><Chapa pts={dente.map(([x, y]) => [x * 0.86, y * 0.86 - 0.4] as [number, number])} e={0.09} ch={0.02} rd={0.05} m="esmalte" c="#ffffff" p={[0, 0, -0.045]} /></group>
    <Caixa s={[9, 0.12, 1.7]} p={[0, -0.06, 0.85]} m="concreto" c="#dccdbb" o={{ gasto: 0.8, mancha: 0.6 }} traco={false} /><Caixa s={[9, 0.16, 0.16]} p={[0, -0.06, 1.75]} rd={0.03} m="concreto" c="#c7bba9" /><mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.13, 8]} receiveShadow><planeGeometry args={[40, 12.6, 16, 6]} /><meshStandardMaterial color="#8f93a3" roughness={0.95} /></mesh></>}
</>); };
/** o espelhinho: cabo fino e o disco. Zero onde a mão segura; aponta para +y */
export const Espelhinho: React.FC<{ s?: number }> = ({ s = 1 }) => <group scale={s}><P geo={GEO.capo} s={[0.09, 1.5, 0.09]} p={[0, 0.75, 0]} m="inox" c="#dfe6ee" /><Torno p={[0, 1.72, 0.03]} r={[PI / 2 - 0.5, 0, 0]} pts={[[0, 0], [0.26, 0], [0.28, 0.03], [0.26, 0.06], [0.24, 0.06], [0.23, 0.045], [0, 0.045]]} m="inox" c="#f4f9ff" /></group>;
void F; void ease; type _q = PoseP; export type { _q };
