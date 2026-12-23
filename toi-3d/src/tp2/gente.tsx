// TP2 «E se você pudesse escolher a sua idade toda manhã?» — o elenco do episódio: o herói em cada idade, a Rosa (a avó com 11) e quem veio da foto antiga.
// Quem já existe (herói, Teo, Lia, Nora, Gil, avó, turma) vem da v4 sem mexer. O topete em raio é a assinatura: ele aparece em TODAS as idades do herói.
import React from "react";
import * as THREE from "three";
import { G, ell as ell0, rrect as rrect0 } from "../paint";
import { Def, Pose, World } from "../v4/atuar";
import { HEROI, LIA, NORA, TURMA, crianca } from "../v4/elenco";
import { AVO, Avo, CabecaAvo, FitaPescoco, Gente, Saia } from "../v4/coisas-l2";
import { Ctx } from "../v4/palco";
import { GEO, INK, Seg, TM, desenho, toonM } from "../v4/malha";
import { PI, V3 } from "../v4/num";

const ell = (g: G, ...a: [number, number, number, number, number?]) => { g.beginPath(); ell0(g, ...a); }, rrect = (g: G, ...a: [number, number, number, number, number]) => { g.beginPath(); rrect0(g, ...a); };
/** troca a textura do tronco de um boneco (a chave é a mesma de `roupa`) */
const veste = (d: Def, f: (g: G) => void) => { for (const q of [640, 256, 512]) desenho(`roupa-${d.id}-${d.top}`, 2, 1, q, f); return d; };
const raio = (g: G, x: number, y: number, s: number, c = "#f5892a") => { g.beginPath(); [[-0.3, 0.05], [0.12, -0.5], [0.06, -0.08], [0.3, -0.08], [-0.12, 0.5], [-0.03, 0.05]].forEach(([a, b], i) => (i ? g.lineTo(x + a * s, y + b * s) : g.moveTo(x + a * s, y + b * s))); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.013; g.lineJoin = "round"; g.stroke(); };
const barra = (g: G, c: string, y = 0.4) => { g.fillStyle = c; g.fillRect(-1, y, 2, 0.2); g.strokeStyle = INK; g.lineWidth = 0.012; g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y); g.stroke(); };

// ---------------- o herói por idade ----------------
/** 0 anos: cabeça enorme, body verde-água com o raio, fralda azul, chupeta */
export const BEBE: Def = veste({ ...HEROI, id: "tp2-bebe", k: 0.44, leg: 0.24, torso: 0.46, arm: 0.44, sh: 0.2, hip: 0.13, aR: 0.075, lR: 0.092, girth: 0.72, depth: 0.86, headK: 1.24, foot: 0.09, legs: "#ffffff", hood: false, cord: undefined, kind: "sweater", hand: 0.86, face: { ...HEROI.face, rx: 0.084, ry: 0.132, th: 0.34, ey: 0.055, my: 0.262, bw: 0.034, bl: 0.11, plaster: true, blush: 0.55 } },
  (g) => { g.fillStyle = HEROI.top; g.fillRect(-1, -0.5, 2, 1); barra(g, HEROI.topD, 0.3); raio(g, 0, -0.06, 0.42); });
export const CINCO: Def = { ...crianca(HEROI, 0.74), id: "heroi-cinco" };
/** 12 anos: é ele com um fio de bigode */
export const DOZE: Def = { ...HEROI, id: "heroi-doze", k: 0.575, leg: 0.5 };
/** 40 anos: o terno marrom do avô, curto na manga, barba e bigode */
export const QUARENTA: Def = { ...HEROI, id: "tp2-quarenta", k: 0.61, leg: 0.9, torso: 1.0, sh: 0.34, arm: 0.98, aR: 0.09, lR: 0.1, girth: 0.98, neck: 0.05, top: "#8a5a3c", topD: "#5f3a24", legs: "#5f3a24", shoe: "#3a2418", shoeD: "#24150d", hood: false, cord: undefined, kind: "jacket", paint: "gil", face: { ...HEROI.face, ry: 0.108, my: 0.27, bw: 0.056, bl: 0.18, stache: "#2b2764", bags: 0.3, nose: 0.9 } };
/** 72 anos: topete branco, óculos redondos, bigode, o mesmo moletom com o raio, só que por dentro da calça */
export const SETENTA: Def = veste({ ...HEROI, id: "tp2-setenta", k: 0.53, leg: 0.5, torso: 0.84, sh: 0.3, arm: 0.86, aR: 0.084, lR: 0.09, girth: 1.0, depth: 0.88, legs: "#8d7a5c", shoe: "#6b4a34", shoeD: "#402a1c", hairC: "#eceefa", hairD: "#b4bad6", glasses: "redondo", hood: false, cord: undefined, kind: "sweater", face: { ...HEROI.face, rx: 0.064, ry: 0.098, my: 0.285, wr: true, bags: 0.5, stache: "#e4e7f4", brow: "#c3c8dd", bw: 0.052, nose: 1.0 } },
  (g) => { g.fillStyle = HEROI.top; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#8d7a5c"; g.fillRect(-1, 0.22, 2, 0.3); g.fillStyle = "#4a3524"; g.fillRect(-1, 0.18, 2, 0.07); g.strokeStyle = INK; g.lineWidth = 0.012; for (const y of [0.18, 0.25]) { g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y); g.stroke(); } g.fillStyle = "#ffd23f"; rrect(g, -0.05, 0.17, 0.1, 0.09, 0.02); g.fill(); g.stroke(); raio(g, 0.16, -0.14, 0.26); });

const Fralda: React.FC<{ d: Def; j: any }> = ({ d, j }) => { const a = j.pel, b = j.hipJ; void b; return (<group position={[a.x, a.y + 0.015, a.z]} quaternion={j.qp}><TM geo={GEO.sph} c="#bfe0ff" s={[0.62 * d.girth / 0.72, 0.34, 0.56]} p={[0, -0.01, 0]} />{[-1, 1].map((s) => <TM key={s} geo={GEO.sphL} c="#ff9a3c" p={[s * 0.18, 0.05, 0.23]} s={[0.14, 0.07, 0.05]} r={[0, s * 0.5, 0]} ol={0.7} />)}</group>); };
export const Chupeta: React.FC<{ y?: number }> = ({ y = -0.235 }) => (<group position={[0, y, 0.455]} rotation={[0.42, 0, 0]}><TM geo={GEO.sphL} c="#ffd23f" s={[0.2, 0.13, 0.05]} ol={0.7} /><TM geo={GEO.sphL} c="#ff8a1f" p={[0, 0, 0.035]} s={[0.075, 0.075, 0.05]} ol={0.6} /><TM geo={GEO.tor} c="#ff8a1f" p={[0, -0.05, 0.07]} r={[0.5, 0, 0]} s={[0.12, 0.12, 0.2]} ol={0.6} /></group>);
const Meia: React.FC = () => (<><TM geo={GEO.sph} c="#ffd23f" p={[0, -0.015, 0.05]} s={[0.17, 0.15, 0.27]} /><TM geo={GEO.sphL} c="#ff8a1f" p={[0, -0.01, 0.165]} s={[0.12, 0.11, 0.08]} noOl /></>), MEIAS: [React.ReactNode, React.ReactNode] = [<Meia key={0} />, <Meia key={1} />];
/** barba curta: casca na metade de baixo do rosto, vazada na boca pelo próprio bigode */
const barbaG = new THREE.SphereGeometry(0.512, 48, 14, PI * 0.12, PI * 0.76, PI * 0.72, PI * 0.2);
const Barba: React.FC<{ c: string }> = ({ c }) => (<><TM geo={barbaG} c={c} ol={0.7} />{[-0.3, -0.15, 0, 0.15, 0.3].map((x, i) => <TM key={i} geo={GEO.mecha} c={c} p={[x, -0.44 + Math.abs(x) * 0.35, 0.29 - Math.abs(x) * 0.25]} r={[PI - 0.35, 0, x * 0.8]} s={[0.15, 0.16, 0.1]} ol={0.8} />)}</>);
const Fio: React.FC = () => <group position={[0.0, -0.222, 0.452]} rotation={[0.42, 0.06, 0]}>{([[0, 0, 0.06, -0.012, 0.0085], [0.06, -0.012, 0.115, 0.004, 0.0075], [0.115, 0.004, 0.145, 0.04, 0.006], [0.145, 0.04, 0.13, 0.065, 0.005]] as const).map(([a, b, x, y, r], i) => <Seg key={i} a={[a, b, 0.012 * i * 0.3]} b={[x, y, 0.004]} r={r} c={INK} noOl />)}</group>;

type AT = (tt: number) => { p: Pose; w: World };
export type BP = { c: Ctx; at: AT; cam: V3 } & Omit<React.ComponentProps<typeof Gente>, "t" | "t0" | "at" | "d" | "cam" | "corpo">;
const base = (c: Ctx, at: AT) => { const t0 = c.t - c.tt; return { t: c.t, t0, at: (x: number) => at(x - t0) }; };
const usa = (d: Def, o: { cabeca?: React.ReactNode; corpo?: (j: any) => React.ReactNode; pes?: [React.ReactNode, React.ReactNode] } = {}): React.FC<BP & { semChupeta?: boolean }> => ({ c, at, cabeca, pes, semChupeta: _s, ...r }) => <Gente {...r} {...base(c, at)} d={d} pes={pes ?? o.pes} cabeca={<>{o.cabeca}{cabeca}</>} corpo={o.corpo} />;
/** 0 anos. `chup` = de chupeta */
export const Bebe: React.FC<BP & { chup?: boolean }> = ({ c, at, cabeca, chup, ...r }) => <Gente {...r} {...base(c, at)} d={BEBE} pes={MEIAS} cabeca={<>{chup ? <Chupeta /> : null}{cabeca}</>} corpo={(j) => <Fralda d={BEBE} j={j} />} />;
export const Cinco = usa(CINCO), Doze = usa(DOZE, { cabeca: <Fio /> }), Quarenta = usa(QUARENTA, { cabeca: <Barba c="#2b2764" /> }), Setenta = usa(SETENTA);

// ---------------- a Rosa ----------------
const ROSTO_R = { ...HEROI.face, plaster: false, lashes: true, rx: 0.07, ry: 0.112, th: 0.32, ey: 0.045, my: 0.262, bw: 0.036, bl: 0.14, blush: 0.4, brow: "#4a2418" };
const pontos = (g: G, c: string) => { g.fillStyle = c; for (let i = -9; i <= 9; i++) for (let j = -5; j <= 5; j++) { ell(g, (i + (j % 2 ? 0.5 : 0)) * 0.13, j * 0.104, 0.017, 0.017); g.fill(); } };
const vestido = (id: string, top: string, esc: string, bola: string, gola: string) => desenho(`saia-${id}`, 2, 1, 640, (g) => { g.fillStyle = top; g.fillRect(-1, -0.5, 2, 1); pontos(g, bola); g.fillStyle = esc; g.fillRect(-1, 0.32, 2, 0.05); g.fillStyle = gola; g.fillRect(-1, 0.42, 2, 0.08); });
const gola = (top: string, bola: string, gl: string, faixa: string) => (g: G) => { g.fillStyle = top; g.fillRect(-1, -0.5, 2, 1); pontos(g, bola); g.fillStyle = gl; g.strokeStyle = INK; g.lineWidth = 0.012; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -0.33); g.quadraticCurveTo(s * 0.16, -0.24, s * 0.27, -0.36); g.lineTo(s * 0.27, -0.5); g.lineTo(0, -0.5); g.closePath(); g.fill(); g.stroke(); } g.fillStyle = faixa; g.fillRect(-1, 0.2, 2, 0.09); };
const CORPO_R = { k: 0.55, leg: 0.52, torso: 0.72, sh: 0.26, hip: 0.13, arm: 0.76, aR: 0.074, lR: 0.08, girth: 0.78, depth: 0.78, foot: 0.1, neck: 0, headK: 1 };
/** a avó com 11 anos: o mesmo coque e os mesmos óculos, agora enormes; vestido vermelho de bolinhas; meia-calça azul grossa (sempre: ela sobe em muro e árvore, e a câmera nunca olha a saia de baixo); tênis brancos */
export const ROSA: Def = veste({ ...AVO, ...CORPO_R, id: "tp2-rosa", legs: "#3563b8", shoe: "#ffffff", shoeD: "#f5892a", face: ROSTO_R as any }, gola("#d8323f", "#ffe1dc", "#fff6e6", "#8f1f30"));
/** a mesma menina, 61 anos antes: avental azul-cinza de oficina */
export const MENINA: Def = veste({ ...AVO, ...CORPO_R, id: "tp2-menina", top: "#7487b8", topD: "#4c5d8d", legs: "#4a4468", shoe: "#7a5232", shoeD: "#4a3120", face: ROSTO_R as any }, gola("#7487b8", "#8fa1cf", "#fff6e6", "#4c5d8d"));
const saiaR = vestido("tp2-rosa", "#d8323f", "#8f1f30", "#ffe1dc", "#8f1f30"), saiaM = vestido("tp2-menina", "#7487b8", "#4c5d8d", "#8fa1cf", "#4c5d8d");
type RP = BP & { semOculos?: boolean; semFita?: boolean; bal?: number; vento?: [number, number]; puxa?: (j: any) => V3 | undefined; /** [quanto passa do joelho, quanto a barra pende]: no rolimã, de joelho no alto, [0, 0] */ barra?: [number, number] };
const CAB = { c: "#6b3524", d: "#43190f", aro: "#2f6fc9" };
const menina = (d: Def, saia: THREE.Texture): React.FC<RP> => ({ c, at, cabeca, semFita, bal, vento, puxa, semOculos: _o, barra = [0.3, 0.9], ...r }) => <Gente {...r} {...base(c, at)} d={d} cabeca={<><CabecaAvo {...CAB} />{cabeca}</>} corpo={(j) => <><Saia d={d} j={j} map={saia} bainha={barra[0]} larg={0.4} bal={vento} cai={barra[1]} />{semFita ? null : <FitaPescoco j={j} bal={bal} puxa={puxa?.(j)} />}</>} />;
export const Rosa = menina(ROSA, saiaR), Menina = menina(MENINA, saiaM);
/** a avó, no jeito curto deste episódio */
export const Vo: React.FC<BP & { oculos?: number; bal?: number; semFita?: boolean; puxa?: (j: any) => V3 | undefined }> = ({ c, at, ...r }) => <Avo {...r} {...base(c, at)} />;

// ---------------- as dez moças da foto ----------------
const C60 = [["#b58a5a", "#7f5c36"], ["#7f9a86", "#566f5d"], ["#b0707a", "#7c4650"], ["#8a86b8", "#5f5b8c"], ["#c2a05a", "#8c7034"], ["#6f93a8", "#48697c"]], PENT = ["coque", "bob", "rabo", "liso", "coque", "cachos", "bob", "coque", "rabo", "liso"], CORC = ["#3d2a22", "#6b3a22", "#241d2e", "#8a5a30", "#4a3020", "#2e2432"];
export const MOCAS: Def[] = PENT.map((h, i) => { const [a, b] = C60[(i * 5) % 6]; return veste({ ...(TURMA[i % TURMA.length] as Def), id: `tp2-moca-${i}`, k: 0.6, leg: 0.8, torso: 0.86, arm: 0.86, girth: 0.86 + 0.12 * ((i * 7) % 3) / 2, hood: false, cord: undefined, kind: "sweater", hair: h, hairC: CORC[(i * 7) % 6], hairD: "#1c1626", band: "#e9dcc0", top: a, topD: b, legs: b, glasses: i % 5 === 2 ? "redondo" : undefined, face: { ...TURMA[i % TURMA.length].face, lashes: true, gap: false, plaster: false, freckles: false, brow: "#2a1c18", rx: 0.066, ry: 0.104 } }, gola(a, a, "#f6ecd8", b)); });
void LIA; void NORA; void Seg; void toonM;
