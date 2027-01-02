// Coisas e gente da cena 1 do TP15 v12: o buraco do pé do Bigorna, os bancos que andam, o pano dobrado da lancheira, a cidade de boca cheia, a bicicleta ganha.
import React from "react";
import * as THREE from "three";
import { CAMPEAO } from "../elenco/campeao";
import { HEROI, TEO, TURMA } from "../elenco/gente";
import { IRIS } from "../elenco/rivais";
import { BOMBEIROS, CORREDORA, GOLEIRO, PADEIRO, PASSANTES, PIPOQUEIRO, VELHINHO } from "../cidade/moradores";
import { Bicicleta } from "../pecas/dobro/bicicleta";
import { Caixa, P, Torno, geo } from "../pecas/formas";
import { Multidao } from "../cidade/gente";
import { F } from "../v4/cena-util";
import type { PoseP } from "../v4/atuar";
import { Poeira } from "../v4/efeitos";
import { PI, mix, mix3, rnd, sm, type V3 } from "../v4/num";
import { ColherFe } from "../tp15/coisas";
import { FORCA_B, LARGO, POVO, Queda8, Torcida, atB, type Alguem } from "../tp15/coisas08";
import { DudaB, type Reage } from "../tp15/cena08";
import { FundoPatio, MAO_LIC } from "../tp15/duelo-patio";
import { O_PATIO, TAMPO_P } from "../tp15/patio";
import { Eu, P0, Pano, maoDe, type Cam, type Ctx } from "../tp15/util";
import { Sandu, TeoN } from "../tp15n/cena";

// ---------------- mesa ----------------
/** a colher de ferro na ponta da mesa, do lado dele: está ali desde o primeiro quadro */
export const COL: V3 = [-0.26, TAMPO_P + 0.022, 0.28];
export const ColherMesa: React.FC<{ y?: number }> = ({ y = 0 }) => <ColherFe p={[COL[0], COL[1] + y, COL[2]]} r={[-PI / 2, 0, -0.75]} s={1.6} />;
/** onde o pano da lancheira está dobrado, e onde a mão do Bigorna vai cair */
export const DOBRA: V3 = [-0.36, TAMPO_P + 0.006, -0.14], CAMA: V3 = [0.14, TAMPO_P + 0.006, 0.3];
/** o pano: `k` 0 = dobrado do lado dele, 1 = aberto debaixo das mãos */
export const panoEm = (k: number): V3 => { const q = mix3(DOBRA, CAMA, k); return [q[0], q[1] + 0.11 * Math.sin(PI * k), q[2]]; };
export const PanoL: React.FC<{ k?: number }> = ({ k = 0 }) => <group position={panoEm(k)} rotation={[0.25 * Math.sin(PI * k), 0.35 * (1 - k), 0]} scale={[mix(0.52, 1, sm(0.35, 1, k)), mix(3.2, 1.6, k), mix(0.6, 1, sm(0.35, 1, k))]}><Pano p={[0, 0, 0]} /></group>;

// ---------------- o buraco ----------------
/** onde o pé do Bigorna gira na pedra */
export const BUR: V3 = [0.74, 0, 0.43];
/** o tornozelo de quem cava: atrás do buraco, a ponta do pé dentro dele */
export const TORNO: V3 = [BUR[0] + 0.05, 0.02, BUR[2] - 0.12];
const LAJE = ["#d9c6a4", "#c9b48f", "#e6d6b6", "#bfa984"];
/** o buraco: fundo escuro, lascas de pedra levantadas em volta, pó. `k` 0..1 = aberto */
export const Buraco: React.FC<{ t: number; k?: number; gira?: number }> = ({ t, k = 1, gira = 0 }) => <group position={[BUR[0], 0.036, BUR[2]]}>
  <P geo={geo("tp15v-buraco", () => { const s = new THREE.Shape(); for (let i = 0; i < 22; i++) { const a = (i / 22) * 2 * PI, r = 0.25 * (0.82 + 0.36 * rnd(i * 3.3)); (i ? s.lineTo : s.moveTo).call(s, r * 1.15 * Math.cos(a), r * Math.sin(a)); } return new THREE.ShapeGeometry(s); })} r={[-PI / 2, 0, 0]} s={k} m="terra" c="#4a3424" sh={false} />
  {Array.from({ length: 15 }, (_, i) => { const a = (i / 15) * 2 * PI + 0.3 * rnd(i), r = 0.27 * k * (0.9 + 0.3 * rnd(i * 2)), s = 0.07 + 0.06 * rnd(i * 5); return <Caixa key={i} s={[s, 0.035, s * 0.8]} rd={0.006} torta={0.5} m="pedra" c={LAJE[i % 4]} p={[1.15 * r * Math.cos(a), 0.012 + 0.012 * rnd(i * 7), r * Math.sin(a)]} r={[0.5 * Math.sin(a) + 0.1 * Math.sin(t * 9 + i) * gira, -a, 0.5 * Math.cos(a)]} />; })}
  {gira > 0.05 ? Array.from({ length: 12 }, (_, i) => { const T = 0.5, u = ((t / T + rnd(i * 3.3)) % 1) * T, a = 6.28 * rnd(i * 7.7 + Math.floor(t / T + rnd(i * 3.3))), v = 0.35 + 0.5 * rnd(i * 5), h = (1.2 + 1.1 * rnd(i * 9)) * u - 4.9 * u * u; return <Caixa key={"l" + i} s={[0.03, 0.022, 0.026]} rd={0.004} m="pedra" c={LAJE[i % 4]} p={[v * u * Math.cos(a) + 0.14 * Math.cos(a), Math.max(0.01, h), v * u * Math.sin(a) + 0.14 * Math.sin(a)]} r={[t * 9 + i, i, 0]} />; }) : null}</group>;
/** os dois riscos que o banco deixa no chão ao andar `s` metros */
export const Riscos15: React.FC<{ x: number; s: number }> = ({ x, s }) => s < 0.02 ? null : <>{[-0.1, 0.1].map((z) => <mesh key={z} position={[x + s / 2 - 0.1, 0.037, z]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[s + 0.05, 0.035]} /><meshStandardMaterial color="#6d5640" roughness={1} /></mesh>)}</>;

// ---------------- a bicicleta que ele ganhou ----------------
export const BICI: V3 = [2.36, 0.02, -0.42];
export const Ganho: React.FC = () => <><Bicicleta p={BICI} r={[0, 1.2, 0.07]} s={0.82} /><Caixa s={[0.95, 0.46, 0.55]} p={[2.95, 0.23, -0.85]} r={[0, 0.15, 0]} rd={0.03} m="madeira" c="#c98a4a" /><Torno pts={[[0, 0], [0.12, 0], [0.12, 0.03], [0.03, 0.06], [0.03, 0.14], [0.13, 0.2], [0.15, 0.34], [0.13, 0.34], [0, 0.2]]} rd={0.01} p={[3.0, 0.46, -0.83]} s={1.1} m="ouro" c="#ffc531" /></>;

// ---------------- a cidade ----------------
export const T_TEO: V3 = [-1.3, 0, -0.42], PAD: V3 = [-2.02, 0, -0.7], IR: V3 = [-1.35, 0, -0.82];
/** quem está atrás da mesa. O Teo e a Duda entram pela cena; o vão do meio fica livre para as mãos, e a bicicleta livre à direita */
export const FUNDO: Alguem[] = [{ d: PADEIRO, x: -2.02, z: -0.92 }, { d: BOMBEIROS[0], x: -2.75, z: -0.62 }, { d: TURMA[8], x: -0.78, z: -0.98 }, { d: IRIS, x: -1.28, z: -1.02 }, { d: GOLEIRO, x: 3.6, z: -0.75 }, { d: TURMA[3], x: 1.66, z: -0.95 }, { d: VELHINHO, x: 3.35, z: 0.3 }, { d: CORREDORA, x: 4.1, z: -0.2 }];
/** a fileira do outro lado da mesa, de frente para quem joga */
export const FRENTE12: Alguem[] = [{ d: BOMBEIROS[1], x: -2.5, z: 3.7 }, { d: TURMA[4], x: -1.75, z: 3.3 }, { d: PASSANTES[0], x: -1.05, z: 3.75 }, { d: TURMA[1], x: -0.35, z: 3.3 }, { d: PIPOQUEIRO, x: 0.42, z: 3.75 }, { d: TURMA[9], x: 1.1, z: 3.3 }, { d: PASSANTES[2], x: 1.8, z: 3.75 }, { d: TURMA[7], x: 2.5, z: 3.4 }, { d: PASSANTES[3], x: -3.2, z: 4.2 }, { d: TURMA[0], x: 3.2, z: 4.1 }, { d: PASSANTES[1], x: 0.1, z: 4.7 }, { d: TURMA[6], x: -1.4, z: 4.7 }, { d: BOMBEIROS[2], x: 1.6, z: 4.8 }].map((g) => ({ ...g, ry: PI }));
/** os dois lados da roda, para a cidade fechar o círculo */
export const LADOS: Alguem[] = [[3.3, 1.5, 10], [3.9, 0.7, 24], [3.5, 2.5, 21], [4.2, 1.7, 17], [-3.5, 0.5, 13], [-3.6, 1.7, 25], [-3.1, 2.7, 22], [-4.2, 1.1, 28], [4.0, 3.3, 29], [-4.0, 3.5, 30]].map(([x, z, i]) => ({ d: POVO[i], x, z }));
/** a multidão de longe, em volta: bonecos simples */
export const LONGE = LARGO.map(([x, z]) => ({ x, z })).filter(({ x, z }) => Math.hypot(x, z) > 5.2 || (Math.abs(x) > 4 && z > 0.5));
export const Longe: React.FC<{ c: Ctx; cam: Cam; /** até quantos metros a pessoa é inteira: simples de perto lê como peão de jogo */ perto?: number; quieto?: boolean; /** por onde a câmera passa no plano: quem ela chega perto fica fora do plano inteiro, senão some ou troca de corpo no meio */ trilha?: V3[] }> = ({ c, cam, perto = 6.5, quieto, trilha }) => { const g = trilha ? LONGE.filter((q) => trilha.every((v) => Math.hypot(v[0] - q.x, v[1] - 0.8, v[2] - q.z) > 6.5)) : LONGE; return <Multidao n={g.length} t={c.t} cam={cam.p} perto={trilha ? 0 : perto} simples={!!trilha} v={40} semente={15} anda={(i) => ({ p: [g[i].x, quieto ? 0 : 0.1 * Math.abs(Math.sin(c.t * 6.4 + i * 1.7)), g[i].z], ry: Math.atan2(-g[i].x, 0.15 - g[i].z), anda: 0, fase: 0 }) as any} />; };
/** gente com lanche na mão: `boca(k)` 0..1 leva à boca; `masca(k)` 0..1 */
export const Comendo: React.FC<{ c: Ctx; cam: Cam; g: Alguem[]; pose: Reage; boca: (k: number) => number; masca: (k: number) => number; q?: number; lod?: 0 | 1 | 2 }> = ({ c, cam, g, pose, boca, masca, q = 700, lod = 0 }) => <>{g.map(({ d, x, z, ry }, k) => { const m = masca(k), b = boca(k), s = { p: P0(pose(k), { puff: 0.7, h0: "punho", m0: mix3([-0.2, -0.42, 0.62], [-0.3, 0.16, 0.66], b), h1: "solta", m1: [0.16, -0.95, 0.08], nr: 0.03 * m * Math.sin(c.t * 10 + k) }, m > 0.3 ? { mo: 0.08 * m * (1 + Math.sin(c.t * 10 + k)) } : {}), w: { pos: [x, 0, z], ry: ry ?? Math.atan2(-x, 0.15 - z) } as any }, h = maoDe(d, s, 0, 0.03); return <React.Fragment key={k}><Eu d={d} c={c} cam={cam} q={q} lod={lod} seed={k + 2} at={() => s} /><Sandu p={[h[0], h[1] + 0.045, h[2] - 0.05]} r={[0.15, (ry ?? 0) + 0.2, 0.1]} s={0.95} falta={0.3 + 0.4 * rnd(k)} /></React.Fragment>; })}</>;

// ---------------- o duelo ----------------
/** a cara dele: calmo, educado, curioso. A mesma do começo ao fim */
export const CALMO: PoseP = { ...F.neutro, o0: 1.03, o1: 1.03, la: -0.8, mr: 0.62, mc: 0.22, mw: 0.42, a0: 1, a1: 1, b0: 0.32, b1: 0.32, sweat: 0, tears: 0, h0: "solta", h1: "punho" };
/** sincero, nunca malandro (coordenação, 2/01): o rosto dele puxa sozinho um meio sorriso de lado e a pálpebra de quem sabe. Isto desliga: boca no meio, sobrancelhas iguais, pálpebra que cai para fora. Passe toda cara dele por aqui */
export const sinc = <T extends PoseP>(p: T): T => { const q: any = p, b = ((q.b0 ?? 0) + (q.b1 ?? 0)) / 2, rindo = (q.fe ?? 0) > 0.5 && (q.o0 ?? 1) < 0.2; return { ...q, ms: 0, mc: rindo ? q.mc : Math.min(q.mc ?? 0, 0.45), mr: Math.max(rindo ? 0 : 0.62 * (1 - sm(0.03, 0.14, q.mo ?? 0)), (q.mr ?? 0) * (rindo ? 0 : sm(1.05, 1.2, q.o0 ?? 1))), la: Math.min(q.la ?? 0, rindo ? 0 : -0.7), b0: b, b1: b }; };
/** ele: o `Eu` com a cara sincera */
export const Menino: React.FC<Omit<React.ComponentProps<typeof Eu>, "d">> = ({ at, ...r }) => <Eu d={HEROI} at={(u: number) => { const s = at(u) as any; return { ...s, p: sinc(s.p) }; }} {...(r as any)} />;
/** olha para as mãos no meio da mesa · olha para o Bigorna */
export const V_MAO: PoseP = { gx: 0.62, gy: -0.55, ny: 0.3, np: 0.14 }, V_BIG: PoseP = { gx: 0.72, gy: 0.42, ny: 0.34, np: -0.1 };
/** o Bigorna olha para: as mãos · o menino · a plateia */
export const B_MAO: PoseP = { gx: -0.5, gy: -0.75, ny: -0.2, np: 0.2 }, B_ELE: PoseP = { gx: -0.62, gy: -0.45, ny: -0.3, np: 0.1 }, B_POVO: PoseP = { gx: 0.55, gy: 0.05, ny: 0.3, np: -0.04 };
/** o sorriso de cartaz de quem finge que é fácil */
export const CARTAZ: PoseP = { ...F.sorriso, mc: 0.75, mw: 0.66, b0: 0.35, b1: 0.5, o0: 0.9, o1: 0.9, blush: 0.35, sweat: 0.35, cp: -0.02 };
export type X = { cai?: number; eu?: PoseP; big?: PoseP; /** 0 = uma mão e o sanduíche na outra; 1 = as duas mãos */ duas?: number; /** o sanduíche já caiu */ semPao?: boolean; /** quanto o banco dele andou, m: o corpo estica só um terço disso */ anda?: number; /** 0..1 = o corpo por cima da mesa */ corpo?: number; /** a mão livre do menino */ livre?: V3; r?: Reage; teo?: PoseP; semTeo?: boolean; semDuda?: boolean; pano?: number; fundo?: Alguem[]; q?: number; forca?: number; pe?: V3; gira?: number; oe?: V3; al?: number; ganho?: boolean; povo?: boolean; semGil?: boolean };
/** a outra mão do Bigorna: com o sanduíche, ou por cima das duas mãos */
const DESC: V3 = [1.42, 1.02, 0.46], POR_CIMA = (cai: number): V3 => [O_PATIO[0] + 0.25 + 0.05 * cai, TAMPO_P + 0.235 - 0.14 * Math.abs(cai), O_PATIO[2] + 0.14 + 0.16 * Math.abs(cai)]; // no punho da luva, não em cima das mãos: assim o cotovelo dobra (esticado, o braço lia tubo)
export const bigW = (x: X) => { const d = x.duas ?? 0, a = 0.3 * (x.anda ?? 0), co = x.corpo ?? 0; return { dx: mix(0.46, 0.29, Math.max(d, co)) + a, wd: { ry: mix(-0.5, -0.7, d), w1: [mix3(DESC, POR_CIMA(x.cai ?? 0), d), 1], pl1: [mix(0.7, 1, d), mix(-1, -0.75, d), mix(0.1, 0.35, d)], al1: mix(1.05, 1.42, d) + 0.2 * a, al0: (x.al ?? 1.12) + 0.45 * a, wf0: [x.pe ?? TORNO, 1], wf1: [[1.3 + a, 0.06, 0.26], 1] } }; };
export const Mesa12: React.FC<{ c: Ctx; cam: Cam; x: X; children?: React.ReactNode }> = ({ c, cam, x, children }) => { const { dx, wd } = bigW(x), pose: PoseP = { h1: "punho", pit: 0.3 + 0.1 * (x.corpo ?? 0), ...(x.big ?? CARTAZ) }; if (x.duas) pose.ny = (pose.ny ?? 0) + 0.3 * x.duas; /* de lado para empurrar, o rosto continua para a câmera */
  const mao = (() => { const s = atB(x.cai ?? 0, { dx, outra: wd.w1[0] as V3 }, { ...FORCA_B(c.tt, x.forca ?? 0), ...pose })(0) as any; return maoDe(CAMPEAO, { p: s.p, w: { ...s.w, ...wd } }, 1, 0.03); })();
  return <><FundoPatio c={c} cam={cam} so />{x.povo === false ? null : <Torcida c={c} cam={cam} g={x.fundo ?? FUNDO} pose={x.r ?? OLHA} q={520} />}{x.semTeo ? null : <TeoN c={c} cam={cam} p={T_TEO} ry={0.85} pose={{ ...F.esperanca, sweat: 0, ...(x.teo ?? {}) }} q={800} />}{x.semDuda ? null : <DudaB c={c} cam={cam} />}{x.ganho === false ? null : <Ganho />}
    <Queda8 c={c} cam={cam} cai={x.cai ?? 0} q={x.q ?? 1700} pano={false} forca={x.forca ?? 0} oe={x.oe ?? [-0.03, 0.01, 0.075]} esq={{ outra: x.livre ?? MAO_LIC, pose: sinc({ ...CALMO, ...(x.eu ?? {}) }) }} dir={{ dx, outra: wd.w1[0] as V3, pose }} wd={wd} />
    {x.semPao ? null : <Sandu p={[mao[0], mao[1] + 0.05, mao[2] + 0.04]} r={[0.2, 0.7, 0.15]} s={1.15} falta={0.35} />}<ColherMesa /><PanoL k={x.pano ?? 0} /><Buraco t={c.t} gira={x.gira ?? 0} />{(x.gira ?? 0) > 0.5 ? <Poeira p={[BUR[0], 0.06, BUR[2]]} s={0.3} dur={0.6} t={(c.t * 1.2) % 0.6} /> : null}{children}</>; };
/** a plateia com a atenção na mesa, de bom humor */
export const OLHA: Reage = (k) => ({ ...[F.sorriso, F.neutro, F.esperanca, F.sorriso][k % 4], sweat: 0, h0: "solta", h1: "solta" });
/** os bancos: o dele não anda nunca */
export const bancos = (a = 0): V3[] => [[-0.62, 0, 0], [1.0 + a, 0, -0.04]];
void HEROI; void TEO;
