// Quem é do TP5: você de saco (`Eu`), você como os outros veem (`visto`), os perdidos de cada um, e a pasta de dente no queixo.
import { TM } from "./prim5";
import React from "react";
import { Vivo } from "../v4/palco";
import * as THREE from "three";
import { Def, Pose, World, solve, viva } from "../v4/atuar";
import { GEO, desenho, toonM } from "../v4/malha";
import { P, superficie } from "../pecas/formas";
import { arte2 } from "../pecas/arte";
import { V3, cl, ns } from "../v4/num";
import { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, TEO, TURMA } from "../elenco/gente";
import { CARAS, Cara, Saco } from "./saco";

type At = (t: number) => { p: Pose; w: World };
type PV = React.ComponentProps<typeof Vivo>;
/** o corpo dele, sem cabelo nem extras do rosto: quem põe o topete é o saco */
export const DE_SACO: Def = { ...HEROI, id: "heroi-saco", hair: "nenhum" as any, face: { ...HEROI.face, plaster: false } as any, pessoa: HEROI.pessoa ? { ...HEROI.pessoa, Cabelo: () => null, Extras: undefined } : undefined };
/** você de saco. O desenho (`cara`) só muda quando ele desenha; olhos, dobra da testa e sopro vêm da pose. `sac` = ajustes à mão (sobe, tomba, sopro…) */
export const Eu: React.FC<Omit<PV, "d" | "cabeca"> & { cara?: Cara; sac?: Partial<React.ComponentProps<typeof Saco>>; extra?: React.ReactNode }> = ({ cara = CARAS.comum, sac, extra, ...r }) => {
  const s = r.at(r.t), p = viva(s.p, r.t, r.seed ?? 1, r.vida ?? 1), bravo = cl(-0.5 * (p.a0 + p.a1) + 0.4 * p.sweat), pi = cl(Math.min(p.o0, p.o1) + (p.fe > 0.5 ? -1 : 0));
  const c: Cara = { ...cara, gx: p.gx, gy: p.gy, pi, franze: bravo };
  return <Vivo {...r} d={DE_SACO} cabeca={<><Saco cara={c} t={r.t} seed={1 + (cara.bc * 10) % 5} sopro={cl(0.35 * p.mo + 0.12 * (0.5 + 0.5 * Math.sin(r.t * 2.3 + (r.seed ?? 0) * 3.7)) + 0.5 * p.sh * 0.3, -1, 1)} tomba={[0.02 * ns(r.t, 3), 0]} tu={p.tu} {...sac} />{extra}</>} />; };
/** você pelos olhos de alguém: o moletom, as mãos e o tamanho são os seus; a cabeça é a da pessoa que falta */
export const visto = (q: Def, o: Partial<Def> = {}): Def => ({ ...HEROI, id: `visto-${q.id}`, skin: q.skin, hair: q.hair, hairC: q.hairC, hairD: q.hairD, band: q.band, capC: q.capC, capD: q.capD, glasses: q.glasses, torta: q.torta, face: q.face, headK: q.headK, pessoa: { ...HEROI.pessoa, forma: q.pessoa?.forma, perfil: q.pessoa?.perfil, Cabelo: q.pessoa?.Cabelo, Extras: q.pessoa?.Extras }, ...o });
const velho = (id: string, i: number, o: any): Def => ({ ...TURMA[i], ...o, id, hood: false, cord: undefined, paint: "liso", face: { ...TURMA[i].face, ...o.face }, pessoa: TURMA[i].pessoa ? { ...TURMA[i].pessoa, Cabelo: undefined } : undefined });
/** o Osvaldo: bigode farto, boina xadrez, bochecha de quem ri fácil. Vive no medalhão da dona Nora */
export const OSVALDO = velho("osvaldo", 9, { k: 0.62, hair: "topo", hairC: "#d9dce8", hairD: "#a8aec4", kind: "sweater", top: "#8a5a3c", topD: "#5f3b26", legs: "#4a4a6a", girth: 1.02, face: { stache: "#e9ebf4", wr: true, brow: "#c3c8da", blush: 0.85, bags: 0.1, nose: 1.3 } });
/** os irmãos da escada: o mesmo bigode */
export const BIGODE_A = velho("bigode-a", 1, { k: 0.63, hair: "topo", hairC: "#4a2c1c", hairD: "#2e1a10", kind: "shirt", top: "#ffd23f", topD: "#d69c1c", legs: "#3b5aa8", girth: 1.1, face: { stache: "#4a2c1c", bw: 0.05, blush: 0.4, nose: 1.2 } });
export const BIGODE_B: Def = { ...BIGODE_A, id: "bigode-b", kind: "sweater", top: "#57b36a", topD: "#37804a", legs: "#6a4a34", k: 0.6 };
/** a senhora e o marido da bolsa; `MARIDO_MOCO` é como ela lembra dele */
export const SENHORA = velho("senhora", 0, { k: 0.56, hair: "coque", hairC: "#c98a5a", hairD: "#9a5f38", kind: "dress", top: "#ff7f9f", topD: "#d05575", legs: "#ffe3ea", girth: 1.0, glasses: "gatinho", face: { lashes: true, blush: 0.6, wr: true } });
export const MARIDO = velho("marido", 9, { k: 0.62, hair: "topo", hairC: "#bfc4d6", hairD: "#8f95ad", kind: "sweater", top: "#6f8fd0", topD: "#4a66a0", legs: "#7a6a5a", girth: 0.95, face: { bags: 0.7, brow: "#9aa0b5", blush: 0.15, nose: 1.35, wr: true } });
export const MARIDO_MOCO = velho("marido-moco", 9, { hair: "topo", hairC: "#6a3f22", hairD: "#46280f", face: { bags: 0, brow: "#4a2a14", blush: 0.9, nose: 1.35 } });
/** a moça da carteira de motorista e a avó dela */
export const MOCA = velho("moca", 0, { k: 0.57, hair: "rabo", hairC: "#3a2a5a", hairD: "#241a3c", kind: "sweater", top: "#4fc2b4", topD: "#2f8f84", legs: "#3b5aa8", girth: 0.8, face: { lashes: true, blush: 0.5 } });
export const VOZINHA = velho("vozinha", 0, { hair: "coque", hairC: "#eef0f8", hairD: "#c2c8dc", glasses: "redondo", face: { wr: true, blush: 0.9, lashes: true, brow: "#c2c8dc" } });
/** a Rosinha que alguém grita da janela: tranças ruivas, sardas de menina */
export const ROSINHA = velho("rosinha", 0, { hair: "rabo", hairC: "#e0633f", hairD: "#a8412a", face: { lashes: true, blush: 0.95, gap: true, brow: "#a8412a" } });
/** o professor Gil aos sete: os mesmos óculos, enormes */
export const GIL_MENINO = velho("gil-menino", 5, { hair: "topo", hairC: "#8a7a5a", hairD: "#5f5238", glasses: "redondo", face: { blush: 0.8, gap: true, bags: 0, brow: "#6a5a3c" } });
/** o Pipoca, caramelo: focinho, orelhas moles, língua. A cabeça é a do menino pintada de pelo; o resto vai em `cabeca` */
export const PIPOCA = velho("pipoca", 1, { skin: "#e2a45a", hair: "nenhum", face: { blush: 0, brow: "#a8692c", plaster: false } });
export const Pipoca: React.FC<{ t: number; ofega?: number }> = ({ t, ofega = 1 }) => { const h = 0.5 + 0.5 * Math.sin(t * 13) * ofega; return (<>
  {[-1, 1].map((s) => <group key={s} position={[s * 0.36, 0.34, 0.02]} rotation={[0.1, 0, -s * (0.55 + 0.05 * Math.sin(t * 6 + s))]}><TM geo={GEO.sph} c="#a8692c" p={[s * 0.1, -0.16, 0]} s={[0.26, 0.52, 0.12]} /></group>)}
  <TM geo={GEO.sph} c="#fff1dc" mk="skin" p={[0, -0.2, 0.42]} s={[0.46, 0.34, 0.36]} /><TM geo={GEO.sphM} c="#2a1a24" p={[0, -0.1, 0.6]} s={[0.17, 0.12, 0.1]} /><TM geo={GEO.sph} c="#ff7f8f" p={[0.05, -0.36 - 0.03 * h, 0.5]} r={[0.5, 0, 0.1]} s={[0.15, 0.22 + 0.05 * h, 0.05]} ol={0.8} />
  <TM geo={GEO.sph} c="#c9822f" p={[0.22, 0.13, 0.36]} s={[0.26, 0.28, 0.12]} noOl /></>); };
/** a pasta de dente que ninguém sabe que tem: onde, no rosto (graus de azimute, altura) */
/** a pasta de dente na arte 2: um borrão de espuma chato, colado na pele, longe da boca (de perfil, o fio gordo de antes lia como cigarro) */
const RP = 0.552, lobos = (a: number) => 1 + 0.2 * Math.sin(3 * a + 0.6) + 0.13 * Math.sin(5 * a + 2.1) + 0.06 * Math.sin(9 * a);
const pastaG = () => superficie("tp5-pasta-e1", (u, v) => { const a = -u * 2 * Math.PI, r = 0.098 * v * (1 + (lobos(a) - 1) * v), h = 0.03 * Math.sqrt(Math.max(0, 1 - v ** 6)) * (1 + 0.16 * Math.sin(a * 2 + v * 9) * v) - (v > 0.97 ? 0.008 : 0), x = r * Math.cos(a) * 1.25, y = r * Math.sin(a), R = RP + h, q = Math.sqrt(Math.max(0.01, 1 - (x * x + y * y) / (RP * RP))); return [x * (R / RP), y * (R / RP), q * R - RP]; }, 56, 16);
const espumaT = () => desenho("tp5-pasta-espuma", 1, 1, 256, (g: any) => { g.fillStyle = "#fbfffd"; g.fillRect(-0.5, -0.5, 1, 1); g.lineCap = "round"; for (const [d, w, c] of [[0, 0.12, "#7fe0d0"], [0.33, 0.07, "#ff9aa6"], [0.66, 0.1, "#7fe0d0"]] as [number, number, string][]) for (const k of [-1, 0, 1]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-0.5, -0.5 + d + k); g.lineTo(0.5, 0.5 + d + k); g.stroke(); } }, 512);
export const PastaQueixo: React.FC<{ az?: number; y?: number; s?: number; r?: number }> = (o) => { if (!arte2()) return <PastaQueixoV {...o} />; const { az = 12, s = 1, r = 0.3 } = o, l = az < 0 ? -1 : 1, a = (l * (33 + 0.35 * Math.abs(az)) * Math.PI) / 180, Y = -0.27 + 0.02 * Math.sin(az), k = Math.sqrt(RP * RP - Y * Y); return <group position={[Math.sin(a) * k, Y, Math.cos(a) * k]} rotation={[0, a, 0]}><group rotation={[-Math.asin(Y / RP), 0, r]} scale={s}><P geo={pastaG()} m="cera" o={{ map: espumaT(), uv: [1, 1], r: [0.35, 0.5] }} traco={0.4} />{[[0.15, 0.05, 0.017], [0.165, 0.005, 0.01], [-0.135, -0.075, 0.013]].map(([x, y, q], i) => <P key={i} geo={GEO.sphL} p={[x, y, -(x * x + y * y) / (2 * RP) + 0.004]} s={[q * 2, q * 2, q * 1.6]} m="cera" c="#fbfffd" />)}</group></group>; };
const PastaQueixoV: React.FC<{ az?: number; y?: number; s?: number; r?: number }> = ({ az = 12, y = -0.34, s = 1, r = 0.3 }) => { const a = (az * Math.PI) / 180, k = Math.sqrt(Math.max(0.02, 0.262 - y * y)), P = (dx: number, dy: number, q: number): [V3, V3] => [[Math.sin(a + dx) * k * 1.0, y + dy, Math.cos(a + dx) * k * 1.0], [0.1 * q * s, 0.075 * q * s, 0.045 * s]];
  return <>{[[0, 0, 1], [0.17, 0.035, 0.7], [-0.12, -0.045, 0.6]].map(([x, h, q], i) => { const [p, sc] = P(x, h, q); return <mesh key={i} geometry={GEO.sphL} material={toonM(i ? "#eafaff" : "#ffffff", "skin", undefined, { em: "#cfeeff", ei: 0.25 })} position={p} rotation={[0, a, r]} scale={sc} />; })}<TM geo={GEO.sphL} c="#dff5ff" p={P(0, 0, 1)[0]} s={[0.115 * s, 0.09 * s, 0.03]} r={[0, a, r]} ol={0.5} /></>; };
/** prende qualquer coisa na cabeça de quem não aceita `cabeca` (mãe, avó, Gil, dona Nora): mesmos `d`, `at`, `t`, `seed`, `vida` do boneco. Unidades da cabeça (raio 0,5) */
export const NaCabeca: React.FC<{ d: Def; at: At; t: number; seed?: number; vida?: number; children: React.ReactNode }> = ({ d, at, t, seed = 0, vida = 1, children }) => { const s = at(t), p = viva(s.p, t, seed, vida), j = solve(d, p, s.w); return <group matrixAutoUpdate={false} matrix={j.root.clone().multiply(new THREE.Matrix4().compose(j.head, j.qh, new THREE.Vector3(d.headK, d.headK, d.headK)))}>{children}</group>; };
export type Pessoas = Record<string, [Def, number, number]>;
/** onde cada um tem a mancha (o mesmo lugar o filme inteiro) */
export const MANCHA: Record<string, [number, number]> = { [NORA.id]: [-16, -0.33], [GIL.id]: [20, -0.36], [MAE.id]: [8, -0.37], [AVO.id]: [-22, -0.34], osvaldo: [0, 9], "bigode-a": [26, -0.35], "bigode-b": [-26, -0.35], senhora: [-14, -0.35], marido: [16, -0.36], moca: [12, -0.35] };
export const mancha = (id: string, i = 0): React.ReactNode => { const m = MANCHA[id] ?? [((i * 37) % 50) - 25, -0.32 - 0.05 * ((i * 13) % 10) / 10]; return m[1] > 1 ? null : <PastaQueixo az={m[0]} y={m[1]} r={0.3 - 0.1 * (i % 5)} />; };
export { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, TEO };
export type { At, Def as Def5 };
