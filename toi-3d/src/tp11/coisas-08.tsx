// TP11, cena 8 · a festa do Dia das Mães: a cantina da escola vira salão (`Salao`: casca, forro, porta vaivém e varais da cantina + o palco da festa), as fileiras de cadeirinhas (`PlateiaFesta`), a caixa de som, a flor de papel de cada mãe e as mãos dela batendo palma.
// Zero no chão, no meio do salão. O palco fica no fundo (−z, beira em z = −1,95, tablado a 0,6) e olha para +z; a plateia olha para −z; a porta fica em x = 1,6, z = 4,95.
// NA CENA 10 (a mãe em pé, batendo palma, nove cortes):
//   <Traco.Provider value={0.009}><Salao t={c.t} /><PlateiaFesta c={c} cam={cam} mae={dePe((u) => bate(u))} /></Traco.Provider>  com `cam = CAM_LADO` e `luz: <LuzFesta alvo={[-0.38, 1.3, -0.7]} r={2} lado={-1} />`
//   de perto: <PalmasDela p={[x, y, z]} fecha={bate(u)} verm={0..1} />  (a palma vai ficando vermelha)
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { G } from "../paint";
import { Def, F, M, Pose, PoseP, W3, blend, seq, solve, soma } from "../v4/atuar";
import { Ease, PI, V3, add3, cl, kf, kf3, mix, mix3, nrm3, rnd, sm, sub3 } from "../v4/num";
import { GEO, Traco, desenho, toonM } from "../v4/malha";
import { Dir } from "../v4/luz";
import { Arbusto, Arvore, Ceu, Vaso } from "../v4/mundo";
import { P0, olha } from "../v4/util-l2";
import { CachoBaloes } from "../v4/gente-fila";
import { qMao } from "../v4/mao-gigante";
import { MAE } from "../elenco/adultos";
import { DUDA, HEROI, TEO, TURMA } from "../elenco/gente";
import { Mae, Preso, palma } from "../elenco/objetos-adultos";
import { Multidao } from "../cidade/gente";
import { DONA_GATO, DONA_PEDALINHO, MAE_BEBE, MAE_TEO, PASSANTES, VARAL_ELA, VARAL_ELE, CORREDORA } from "../cidade/moradores";
import { Caixa, Cano, P, Torno, geo, junta } from "../pecas/formas";
import { CascaCantina } from "../pecas/cantina/casca";
import { LuzNova } from "../pecas/cantina/luz";
import { MesaComprida } from "../pecas/cantina/mesa";
import { FrenteNova } from "../pecas/cantina/porta";
import { TetoCantina, VaralNovo } from "../pecas/cantina/teto";
import { Carteira } from "../pecas/dobro/carteira";
import { Microfone } from "../pecas/torre/microfone";
import { Palco } from "../pecas/torre/palco";
import { MaoFecha } from "./coisas-02";
import { BANCO, BRENO_TOCA, BancoComprido, Gente, S } from "./coisas-04";
import { BIA, NINA, TITA } from "./coisas-05";
import { sentaEm } from "./coisas-06";

const [, , , , CORA, LEO, MEL, , YUKI] = TURMA;
/** câmera que anda: [segundo, de onde, para onde, lente, curva] */
export const via = (tt: number, L: [number, V3, V3, number, Ease?][]): Cam => ({ p: kf3(tt, L.map(([a, p, , , e]) => [a, p, e])), l: kf3(tt, L.map(([a, , l, , e]) => [a, l, e])), fov: kf(tt, L.map(([a, , , f, e]) => [a, f, e])) });

// ================================================================ o salão ================================================================
/** centro do palco, altura do tablado, onde ele fala (o microfone fica 0,4 m adiante, abaixo do queixo) */
export const PALCO8: V3 = [0, 0, -3.25], ALTO8 = 0.6, FALA8: V3 = [0, ALTO8, -2.6], MIC8: V3 = [0, ALTO8, -2.2];
export const CAIXA8: V3 = [-3.28, 0, -1.75];
/** luz da vidraça; `lado` 1 = a câmera olha para o palco, −1 = a câmera olha para a plateia */
export const LuzFesta: React.FC<{ alvo: V3; r?: number; lado?: 1 | -1; k?: number }> = ({ alvo, r = 3, lado = 1, k = 1 }) => <><LuzNova alvo={alvo} r={r} k={k} dir={lado > 0 ? [-0.55, 1, 0.75] : [-0.6, 1, -0.85]} /><Dir dir={[0.5, 0.35, lado]} alvo={alvo} c="#ffe6cf" i={0.55 * k} /></>;
const redeT = () => desenho("tp118-rede", 0.4, 0.4, 700, (g: G) => { g.fillStyle = "#3a3458"; g.fillRect(-0.2, -0.2, 0.4, 0.4); g.fillStyle = "#1f1b36"; for (let i = 0; i < 26; i++) for (let j = 0; j < 26; j++) { g.beginPath(); g.arc(-0.2 + (i + 0.5 * (j % 2)) * 0.0156, -0.2 + j * 0.0156, 0.005, 0, 7); g.fill(); } });
/** a caixa de som no banquinho; `fala` 0..1 = a energia da voz (o cone salta). Alguém colou um coração de papel nela */
export const CaixaSom: React.FC<{ p?: V3; ry?: number; fala?: number }> = ({ p = CAIXA8, ry = 0.55, fala = 0 }) => { const f = 0.035 * fala, cone = (y: number, r: number, k: number) => <group position={[0, y, 0.163 + f * k]}><P geo={geo(`tp118-cone${r}`, () => new THREE.LatheGeometry([[0.0001, -0.02], [r * 0.32, -0.012], [r * 0.36, -0.05], [r * 0.82, 0], [r * 0.92, 0.016], [r, 0]].map(([a, b]) => new THREE.Vector2(a, b)), 40).rotateX(PI / 2))} m="papel" c="#4a4468" o={{ lado: THREE.DoubleSide, gasto: 0.6 }} /></group>;
  return <group position={p} rotation={[0, ry, 0]}>{[[-0.17, -0.13], [0.17, -0.13], [-0.17, 0.13], [0.17, 0.13]].map(([x, z], i) => <Cano key={i} pts={[[x * 1.25, 0, z * 1.25], [x, 0.44, z]]} d={0.035} m="madeira" c="#c98a4a" />)}<Caixa s={[0.46, 0.04, 0.38]} p={[0, 0.46, 0]} rd={0.015} m="madeira" c="#d99a56" />
    <group position={[0, 0.48, 0]} scale={[1 + 0.03 * fala, 1 - 0.02 * fala, 1 + 0.03 * fala]}><Caixa s={[0.44, 0.7, 0.32]} p={[0, 0.35, 0]} rd={0.03} m="madeiraPintada" c="#2f8f96" o={{ gasto: 0.9, lasca: 0.3, sob: "#d9a866" }} /><Caixa s={[0.38, 0.62, 0.012]} p={[0, 0.35, 0.158]} rd={0.01} m="madeiraPintada" c="#241f40" />{cone(0.24, 0.155, 1)}{cone(0.53, 0.075, 0.5)}
      <mesh position={[0, 0.24, 0.166 + f]}><sphereGeometry args={[0.045, 20, 12]} /><meshStandardMaterial map={redeT()} roughness={0.6} /></mesh><P geo={coracaoG()} p={[0.13, 0.62, 0.17]} r={[0, 0, -0.2]} s={0.075} m="papel" c="#ff5f7e" /><Cano pts={[[-0.05, 0.1, -0.16], [-0.1, -0.2, -0.24], [0.05, -0.47, -0.3], [0.6, -0.475, -0.7]]} d={0.014} m="borracha" c="#3d385c" /></group></group>; };
const coracaoG = () => geo("tp118-coracao", () => { const s = new THREE.Shape(); s.moveTo(0, -0.45); s.bezierCurveTo(-0.65, 0.05, -0.45, 0.55, 0, 0.25); s.bezierCurveTo(0.45, 0.55, 0.65, 0.05, 0, -0.45); return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); });
/** a mesa do lanche: bolo de dois andares com coração, vasinhos feitos em aula */
const Lanche: React.FC = () => <group position={[4.62, 0, 0.75]} rotation={[0, PI / 2, 0]}><MesaComprida p={[0, 0]} c="#ff8fb4" /><group position={[0.1, 0.665, 0]}><Torno pts={[[0, 0], [0.27, 0.005], [0.28, 0.02], [0, 0.012]]} m="esmalte" c="#ffffff" /><Torno p={[0, 0.02, 0]} pts={[[0, 0], [0.22, 0], [0.225, 0.02], [0.22, 0.15], [0.2, 0.165], [0, 0.165]]} rd={0.012} m="cera" c="#ff9fbd" /><Torno p={[0, 0.18, 0]} pts={[[0, 0], [0.14, 0], [0.145, 0.02], [0.14, 0.12], [0.12, 0.135], [0, 0.135]]} rd={0.012} m="cera" c="#fff6e6" /><P geo={coracaoG()} p={[0, 0.39, 0]} s={0.13} m="cera" c="#e8453b" /></group>{[-0.85, -0.5, 0.72].map((x, i) => <Vaso key={i} p={[x, 0.66, 0.02 * i]} s={0.34} flor={["#ffd23f", "#ff7fae", "#8f6fe0"][i]} />)}</group>;
/** a fatia de luz que a porta deixa entrar atrás dela */
const clarT = () => desenho("tp118-clarao", 1, 1, 256, (g: G) => { const x = g as unknown as CanvasRenderingContext2D, q = x.createRadialGradient(0, 0, 0, 0, 0, 0.5); q.addColorStop(0, "rgba(255,240,196,1)"); q.addColorStop(0.4, "rgba(255,226,160,0.5)"); q.addColorStop(1, "rgba(255,214,140,0)"); x.fillStyle = q; x.fillRect(-0.5, -0.5, 1, 1); });
export type SalaoP = { t: number; /** as duas folhas da porta, em radianos (positivo abre para dentro) */ abre?: [number, number]; cortina?: number; mic?: { h?: number; incl?: number; treme?: number } | null; som?: number; clarao?: number; semTeto?: boolean; children?: React.ReactNode };
export const Salao: React.FC<SalaoP> = ({ t, abre, cortina = 1, mic = {}, som = 0, clarao = 0, semTeto, children }) => (<>
  <Ceu t={t} nuvens={false} /><mesh rotation={[-PI / 2, 0, 0]} position={[4, -0.06, -16]} material={toonM("#8fd07a", "soft")}><planeGeometry args={[44, 22]} /></mesh><Arvore p={[3.4, -0.1, -9.6]} s={1.0} n={1} t={t} /><Arvore p={[8.2, -0.1, -11]} s={1.25} n={2} t={t} /><Arbusto p={[5.0, -0.1, -6.8]} s={1.7} flor="#ffd23f" />
  <CascaCantina hora="manha" t={t} />{semTeto ? null : <TetoCantina t={t} />}<FrenteNova abre={abre} />
  {([[-5.6, 0.1, 3.3, 3.35, -0.6, -0.9, 0], [0.1, 5.6, 3.35, 3.3, -0.9, -0.5, 1], [-5.6, 0, 3.3, 3.3, 1.7, 1.4, 1], [0, 5.6, 3.3, 3.3, 1.4, 1.8, 0], [-5.6, 0, 3.3, 3.3, 3.7, 3.5, 3], [0, 5.6, 3.3, 3.25, 3.5, 3.8, 2]] as number[][]).map(([a, b, y0, y1, z0, z1, k], i) => <VaralNovo key={i} a={[a, y0, z0]} b={[b, y1, z1]} t={t + i} cor={k} />)}
  <Palco p={PALCO8} cortina={cortina}>{mic ? <Microfone p={[0, 0, MIC8[2] - PALCO8[2]]} h={Math.round((mic.h ?? 0.62) * 100) / 100} incl={mic.incl} treme={mic.treme} /> : null}{children}</Palco>
  <CachoBaloes p={[-2.7, 2.35, -2.85]} n={7} alto={0.55} r={0.3} s={0.27} t={t} seed={1} /><CachoBaloes p={[2.7, 2.35, -2.85]} n={7} alto={0.55} r={0.3} s={0.27} t={t} seed={4} /><CaixaSom fala={som} /><Lanche />
  {clarao > 0 ? <mesh position={[1.6, 1.2, 4.86]} rotation={[0, PI, 0]} scale={[3.6, 3.4, 1]}><planeGeometry /><meshBasicMaterial map={clarT()} transparent opacity={0.85 * clarao} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh> : null}</>);

// ================================================================ as fileiras ================================================================
const muda = (d: Def, top: string, topD: string, hairC: string, hairD: string): Def => ({ ...d, top, topD, hairC, hairD });
const [P_0, P_1, P_2, P_3, P_4, P_5, P_6, P_7] = PASSANTES;
/** o lugar dela, na primeira fila: a cadeira, e onde fica de pé */
export const DELA: V3 = [-0.38, 0, -0.35], EM_PE: V3 = [-0.38, 0, -0.74];
/** assento da cadeirinha (é de criança: gente grande fica com o joelho alto) */
const YC = 0.275, EC = 0.81;
export type Lugar = { k: string; d: Def; x: number; z: number; ry: number; y: number; chao: number; flor?: string; enf?: number };
const F0: (Def | null)[] = [DONA_PEDALINHO, MAE_TEO, VARAL_ELA, null, MAE_BEBE, P_2, DONA_GATO, P_0], F1: Def[] = [P_3, P_6, CORREDORA, P_7, P_4, VARAL_ELE, muda(P_0, "#ff8a5f", "#d4602f", "#d9a441", "#a8761f"), P_1], F2: Def[] = [muda(P_4, "#7fd06a", "#4f9a3f", "#5a3018", "#3b1d0d"), P_5, muda(P_2, "#4fb4ff", "#2a7fc4", "#2a2140", "#4a4070"), muda(P_3, "#f4eee0", "#cfc3a8", "#8a4a22", "#5a2c12"), muda(P_6, "#9a7bea", "#6b4ebb", "#3a2c24", "#1f1712"), muda(P_1, "#ffd23f", "#d69c1c", "#a35a2a", "#6d3616"), muda(P_4, "#e8453b", "#a82a22", "#2a2140", "#4a4070"), muda(P_5, "#ff9ac0", "#d9608f", "#4a2812", "#2f180a")];
const FLOR = ["#ff5f8f", "#ffd23f", "#ffffff", "#ff8a3c", "#b06be0"];
/** quem está no banco comprido, encostado na parede oeste, do palco para a porta: a turma do recreio */
export const BANCO8: Def[] = [CORA, MEL, TITA, LEO, BRENO_TOCA, BIA, YUKI, NINA, TEO, DUDA], XB8 = -4.55, zB8 = (i: number) => -1.34 + 0.52 * i, RB8 = PI / 2 + 0.38;
export const LUGARES: Lugar[] = [
  ...[F0, F1, F2].flatMap((L, f) => L.flatMap((d, i) => (d ? [{ k: `${f}${i}`, d, x: (i - 3.5) * 0.76 + (f === 1 ? 0.3 : 0), z: DELA[2] + 0.97 * f, ry: PI, y: YC, chao: 0, flor: f === 0 || rnd(i * 3 + f) > 0.35 ? FLOR[(i * 3 + f) % 5] : undefined, enf: f < 2 && [1, 4, 6].includes(i + f) ? 1 + ((i + f) % 2) : undefined }] : []))),
  ...BANCO8.map((d, i) => ({ k: `b${i}`, d, x: XB8, z: zB8(i), ry: RB8, y: 0.38, chao: 0.05 })),
];
export const lugar = (k: string) => LUGARES.find((l) => l.k === k)!;
const LAP: PoseP[] = [{ m0: [-0.12, -0.52, 0.55], m1: [-0.12, -0.52, 0.55], h0: "solta", h1: "solta" }, { m0: [-0.2, -0.45, 0.55], m1: [-0.02, -0.6, 0.5], h0: "solta", h1: "solta" }, { m0: [0.08, -0.7, 0.42], m1: [-0.14, -0.5, 0.56], h0: "solta", h1: "solta" }];
export const COLO8 = LAP[0];
/** sentado e atento, cada um do seu jeito */
export const calma = (i: number, u: number): Pose => soma(P0([F.sorriso, F.esperanca, F.sorriso, F.prosa, F.neutro][(i * 7) % 5], LAP[i % 3], { blush: 0.25 }), { cr: 0.04 * Math.sin(u * 1.1 + i), nr: 0.06 * Math.sin(u * 0.9 + i * 2) });
/** riso de festa: olho fechado, ombro que sacode, mão na barriga, no joelho, no ombro da vizinha */
export const rindo = (i: number, u: number): Pose => { const v = Math.abs(Math.sin(u * (4.8 + 0.9 * rnd(i)) * 2 + i * 1.7)), j = i % 4; return P0([F.gargalha, F.alegre, F.gargalha, F.alegre, F.alegre][(i * 3) % 5], ([{ m0: [-0.34, -0.4, 0.5], m1: [-0.3, -0.5, 0.5], h0: "aberta", h1: "aberta" }, { m0: [-0.12, -0.52, 0.55], m1: [0.2, -0.62, 0.52], h0: "solta", h1: "aberta" }, { m0: [0.62, -0.05, 0.3], m1: [-0.3, -0.45, 0.5], h0: "aberta", h1: "aberta" }, { m0: [-0.22, -0.32 + 0.12 * v, 0.6], m1: [-0.22, -0.32 + 0.12 * v, 0.6], h0: "aberta", h1: "aberta" }] as PoseP[])[j], { y: 0.03 * v, cp: [0.12, -0.12, 0.2, -0.04][j] + 0.06 * v, np: [-0.12, 0.1, 0.02, -0.2][j] - 0.07 * v, cr: 0.09 * Math.sin(u * 2.7 + i), nr: 0.12 * Math.sin(u * 2.2 + i * 2.1), sh: 0.4 * v, blush: 0.5 }); };
const florG = () => geo("tp118-flor", () => junta(Array.from({ length: 6 }, (_, i) => { const a = (i * PI) / 3, g = new THREE.SphereGeometry(0.5, 12, 8); g.scale(0.15, 0.15, 0.05); g.translate(0.085 * Math.cos(a), 0.085 * Math.sin(a), 0); return g; })));
/** a flor de papel que cada criança fez (só a mãe dele chega depois da entrega, e a dela ficou na cadeira) */
export const Flor: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; c?: string }> = ({ p, r, q, s = 1, c = "#ff5f8f" }) => <group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })} scale={s}><P geo={florG()} m="papel" c={c} /><P geo={GEO.sph} m="papel" c={c === "#ffd23f" ? "#ff8a3c" : "#ffd23f"} p={[0, 0, 0.025]} s={[0.1, 0.1, 0.06]} /><P geo={GEO.sph} m="papel" c="#5cb45a" p={[0.05, -0.17, -0.01]} r={[0, 0, 0.6]} s={[0.08, 0.17, 0.03]} /></group>;
/** no cabelo: flor ou laço de fita */
const Enfeite: React.FC<{ k: number; c: string }> = ({ k, c }) => <group position={[0.36, 0.36, 0.2]} rotation={[-0.5, 0.8, -0.3]}>{k === 1 ? <Flor s={1.25} c={c} /> : <>{[-1, 1].map((s) => <P key={s} geo={GEO.sph} m="algodao" c={c} p={[s * 0.12, 0.02, 0]} r={[0, 0, s * 0.4]} s={[0.24, 0.17, 0.1]} />)}<P geo={GEO.sph} m="algodao" c={c} s={0.09} /></>}</group>;
/** alguém da festa: boneco + flor no peito */
const DaFesta: React.FC<{ c: Ctx; cam: V3; l: Lugar; i: number; f: (u: number) => S; q: number; lod: number }> = ({ c, cam, l, i, f, q, lod }) => <><Gente c={c} cam={cam} d={l.d} f={f} seed={i + 5} q={q} lod={lod} cabeca={l.enf ? <Enfeite k={l.enf} c={l.flor ?? "#ff5f8f"} /> : undefined} />{l.flor && lod < 2 ? <Preso d={l.d} at={(T) => f(T - c.t + c.tt)} t={c.t} seed={i + 5}>{(j) => { const p = j.pel.clone().lerp(j.neck, 0.74).add(new THREE.Vector3(0.17, 0, 0.43 * l.d.girth * (l.d.depth ?? 0.8) + 0.05).applyQuaternion(j.qc)); return <Flor p={[p.x, p.y, p.z]} q={j.qc} c={l.flor} s={0.95} />; }}</Preso> : null}</>;
/** está dentro do quadro? (com folga `r`) */
const vista = (cam: Cam) => { const f = nrm3(sub3(cam.l, cam.p)), d = nrm3([-f[2], 0, f[0]]), dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], T = Math.tan((cam.fov * PI) / 360); return (p: V3, r = 0.45): number => { const v = sub3(p, cam.p), z = dot(v, f); return z > 0.25 && Math.abs(dot(v, d)) < T * 1.78 * z + r ? z : -1; }; };
export type PlateiaP = { c: Ctx; cam: Cam; /** quanto cada um ri, 0..1 */ ri?: (l: Lugar, u: number) => number; /** para onde olham */ alvo?: (l: Lugar, u: number) => V3; /** por cima da pose de alguém: chave = fila+lugar («02») ou b+lugar («b4» o Breno, «b5» a Bia, «b8» o Teo) */ muda?: Record<string, (u: number, s: S) => S>; /** o que a mãe faz (`dePe(...)`, `sentada(...)`); null = a cadeira vazia */ mae?: ((u: number) => S) | null; qMae?: number; bolso?: number; verm?: number; /** só estas pessoas */ quem?: (l: Lugar) => boolean; /** bonecos inteiros no quadro; o resto vira multidão leve */ max?: number; q?: number; banco?: boolean; semCadeiras?: boolean; florNaCadeira?: boolean };
/** as três fileiras de cadeirinhas (24 lugares) e o banco da turma. Só entra quem está no quadro; os mais longe viram gente leve */
export const PlateiaFesta: React.FC<PlateiaP> = ({ c, cam, ri = () => 0, alvo = () => [0, 1.6, -2.6], muda: M8 = {}, mae = sentada(), qMae = 1100, bolso, verm = 0, quem = () => true, max = 17, q = 700, banco = true, semCadeiras, florNaCadeira }) => { const z = vista(cam), L = LUGARES.map((l, i) => ({ l, i, z: quem(l) && (banco || l.k[0] !== "b") ? z([l.x, 1, l.z]) : -1 })), dentro = L.filter((x) => x.z > 0).sort((a, b) => a.z - b.z), cheio = new Set(dentro.slice(0, max).map((x) => x.i)), leve = new Set(dentro.slice(max).map((x) => x.i));
  const f = (l: Lugar, i: number) => (u: number): S => { const k = cl(ri(l, u)), o = olha(l.x, l.z, l.ry, 1.2, alvo(l, u)), a = k < 1 ? { ...calma(i, u), ...o } : null, r = k > 0 ? rindo(l.k === "02" ? 3 : i, u) : null /* a vizinha não apoia a mão nela: atravessava o corpo */, p = !r ? (a as Pose) : { ...(a ? blend(a, r, k) : r), ny: o.ny! * 0.8, gx: o.gx!, np: r.np * k + o.np! * (1 - 0.5 * k) }, s = sentaEm(l.d, l.x, l.z, l.ry, p as Pose, l.y, l.chao); return M8[l.k] ? M8[l.k](u, s) : s; };
  return <>{[...cheio].map((i) => { const l = LUGARES[i], d = L[i].z; return <DaFesta key={l.k} c={c} cam={cam.p} l={l} i={i} f={f(l, i)} q={d < 1.9 ? Math.max(q, 1000) : d < 4 ? q : 400} lod={d < 1.7 ? 0 : d < 4.2 ? 1 : 2} />; })}
    {leve.size ? <Multidao n={LUGARES.length} t={c.t} cam={cam.p} v={0.01} perto={0} semente={44} blusa={(i) => LUGARES[i]?.d.top ?? "#ffffff"} anda={(i) => { if (!leve.has(i)) return null; const l = LUGARES[i], a = alvo(l, c.tt), k = cl(ri(l, c.tt)); return { p: [l.x, -0.24 + 0.05 * k * Math.abs(Math.sin(c.t * 10 + i)), l.z], ry: mix(l.ry, Math.atan2(a[0] - l.x, a[2] - l.z), 0.6), fase: 0, anda: 0 }; }} /> : null}
    {semCadeiras ? null : <>{LUGARES.map((l, i) => (l.k[0] !== "b" && z([l.x, 0.3, l.z], 0.3) > 0 ? <group key={l.k} position={[l.x, 0, l.z]} rotation={[0, l.ry, 0]} scale={EC}><Carteira semMesa i={i + 1} /></group> : null))}<group position={DELA} rotation={[0, PI, 0]} scale={EC}><Carteira semMesa i={30} /></group>{florNaCadeira ? <Flor p={[DELA[0], 0.31, DELA[2] - 0.02]} r={[-PI / 2 + 0.12, 0, 0.5]} s={0.6} c="#ff5f8f" /> : null}</>}
    {banco && z([XB8, 0.6, 1], 3) > 0 ? <group position={[XB8 - BANCO.z, -0.035, 1]} rotation={[0, PI / 2, 0]}><BancoComprido /></group> : null}
    {mae ? <MaeFesta c={c} cam={cam.p} f={mae} q={qMae} bolso={bolso} verm={verm} /> : null}</>; };

// ================================================================ ela ================================================================
/** a mãe na festa; `graxa` 0..1 espalha a mancha da orelha para a bochecha; `verm` = a palma vermelha */
export const MaeFesta: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; bolso?: number; verm?: number; graxa?: number }> = ({ c, cam, f, q = 1100, bolso, verm = 0, graxa = 0 }) => { const at = (T: number) => f(T - c.t + c.tt); return <><Mae at={at} t={c.t} t0={c.t - c.tt} cam={cam} q={q} seed={2} a={() => ({ bolso })} /><Preso d={MAE} at={at} t={c.t} seed={2}>{(j) => { const na = (o: V3, s: V3, k: string, rz = 0) => { const n = new THREE.Vector3(...nrm3(o)), e = 0.5 * (MAE.headK ?? 1) + 0.004, p = n.clone().multiplyScalar(e).applyQuaternion(j.qh).add(j.head), qq = j.qh.clone().multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rz)); return <mesh key={k} geometry={GEO.sph} material={toonM("#6d6685", "skin")} position={p} quaternion={qq} scale={s} />; };
  return <>{na([0.44, -0.1, 0.24], [0.15, 0.1, 0.02], "a", 0.5)}{na([0.47, -0.02, 0.1], [0.09, 0.07, 0.02], "b")}{na([-0.4, -0.18, 0.3], [0.1, 0.06, 0.02], "c", -0.5)}{graxa > 0.02 ? na([mix(0.44, 0.36, graxa), mix(-0.1, -0.2, graxa), mix(0.24, 0.38, graxa)], [0.15 + 0.12 * graxa, 0.08, 0.02], "d", 0.5) : null}
    {verm > 0.02 ? [0, 1].map((i) => { const m = palma(j, i as 0 | 1); return <mesh key={i} geometry={GEO.sph} position={m} scale={0.3}><meshBasicMaterial color="#ff4a3a" transparent opacity={0.5 * verm} depthWrite={false} /></mesh>; }) : null}</>; }}</Preso></>; };
/** sentada no lugar dela. `ks` = mudanças [segundo do plano, pose, duração] */
export const sentada = (ks: any[] = []) => (u: number): S => sentaEm(MAE, DELA[0], DELA[2], PI, seq(u, [[-9, [F.sorriso, { bags: 0.5, o0: 0.75, o1: 0.75, mc: 0.6 }, LAP[1], { np: -0.12, gy: 0.35 }]], ...ks] as any), YC);
/** de pé, na frente da cadeira, batendo palma: `bate(u)` 0 = abertas … 1 = encostadas (null = os braços da pose) */
export const dePe = (bate: ((u: number) => number) | null, ks: any[] = []) => (u: number): S => { const p = seq(u, [[-9, [F.alegre, { bags: 0.45, o0: 0.55, o1: 0.55, te: 0.3, mo: 0.35, np: -0.1, cp: -0.08, sq: 0.03 }]], ...ks] as any), b = bate?.(u); return { p: b == null ? p : ({ ...p, m0: [mix(0.16, -0.17, b), 0.2, 0.62], m1: [mix(0.16, -0.17, b), 0.2, 0.62], h0: "aberta", h1: "aberta", y: p.y + 0.012 * b } as Pose), w: { pos: EM_PE, ry: PI } }; };
/** da cadeira para o pé (k 0..1), com o corpo indo à frente antes de subir */
export const levanta = (a: S, b: S, k: number): S => ({ p: soma(blend(a.p, b.p, k), { cp: 0.4 * Math.sin(PI * k), np: -0.2 * Math.sin(PI * k) }), w: { pos: mix3(a.w.pos, b.w.pos, k), ry: PI } });
/** a câmera de lado, na altura dela, do lado do palco: ela, a cadeira e a fileira que ri atrás */
export const CAM_LADO: Cam = { p: [-1.75, 1.42, -1.95], l: [-0.34, 1.24, -0.62], fov: 40 };
/** as duas mãos dela de perto, batendo. `fecha` 0 abertas … 1 encostadas; `verm` = a palma vermelha. Ela de frente para −z */
/** graxa da oficina na palma (z −) e nas costas (z +) */
const SUJO = [[0.1, 0.32, -0.21, 0.34, 0.2, 0.5], [-0.16, 0.58, -0.19, 0.2, 0.13, -0.4], [-0.06, 0.4, 0.21, 0.32, 0.17, -0.5], [0.16, 0.6, 0.19, 0.18, 0.12, 0.6]];
/** `vira` 1 = vistas por ela: o par fica de viés, uma mostra a palma e a outra as costas (de perfil parecia um dedo só em pé) */
export const PalmasDela: React.FC<{ p: V3; fecha: number; verm?: number; s?: number; vira?: number }> = ({ p, fecha, verm = 0, s = 0.12, vira = 0 }) => { const g = mix(0.17, 0.026, fecha), t = 0.16 * (1 - fecha), th = 0.95 * vira, cs = Math.cos(th), sn = Math.sin(th); return <>{([1, -1] as const).map((k) => <MaoFecha key={k} mae semRisco u={0.03} p={add3(p, [k * g * mix(1, cs, fecha), -0.05 + (k > 0 ? 0.012 : -0.012), (k > 0 ? 0 : 0.012) + k * g * sn * fecha])} q={qMao([k * (0.1 + t) - k * 0.24, 1, -0.32], [k * cs, 0.12, 0.1 * (1 - vira) + k * sn])} s={s} lado={k}>{SUJO.map(([x, y, z, a, b, r], i) => <mesh key={`g${i}`} geometry={GEO.sph} position={[x * k, y, z]} rotation={[0, 0, r]} scale={[a, b, 0.09]} material={toonM(i % 2 ? "#7d7492" : "#5d5570", "skin")} />)}{verm > 0.02 ? <>{[[0, 0.42, -0.2], [0, 0.42, 0.2]].map((o, i) => <mesh key={i} geometry={GEO.sph} position={o as V3} scale={[0.72, 0.86, 0.1]}><meshBasicMaterial color="#ff5a48" transparent opacity={(i ? 0.25 : 0.6) * verm} depthWrite={false} /></mesh>)}</> : null}</MaoFecha>)}</>; };

// ================================================================ ele no microfone ================================================================
export const SOLTO: PoseP = { m0: [0.12, -0.9, 0.12], m1: [0.12, -0.9, 0.12], h0: "solta", h1: "solta" };
/** ele de frente para a plateia. `o` = passo para o lado, para a frente, giro */
export const noMic = (u: number, ks: any[], o: { x?: number; z?: number; ry?: number } = {}): S => ({ p: seq(u, [[-9, [F.neutro, { sweat: 0, tears: 0, shk: 0 }, SOLTO]], ...ks] as any), w: { pos: [FALA8[0] + (o.x ?? 0), FALA8[1], FALA8[2] + (o.z ?? 0)], ry: o.ry ?? 0 } });
/** a mão direita dele de perto, no fim do antebraço de verdade: `P` = onde o pulso chega, `nor` = para onde olham as costas da mão, `ergue` 0..1 = o punho dobra e os dedos sobem */
export const maoDele = (s: S, P: V3, u: number, est: number, nor: V3, ergue = 0): { s: S; no: React.ReactNode } => { const q: S = { p: { ...s.p, h0: "punho" }, w: { ...s.w, w0: [P, 1], pl0: [-0.7, -0.5, -0.45] } as any }, j = solve(HEROI, q.p, q.w), a = W3(j, j.wri[0]), b = W3(j, j.elb[0]), d0 = nrm3(sub3(a, b)), d = nrm3(mix3(d0, [-0.1, 1, 0], ergue)); return { s: q, no: <MaoFecha u={u} estala={est} p={add3(a, d, 0.012)} q={qMao(d, nor)} s={0.1} /> }; };
void M; void sm;
