// Ferramentas e objetos das cenas 4, 5 e 6 do TP13: gente em lista, cachorro no colo, a fila da praça, a turma da sala, e as coisas miúdas (saco do Canudo, casaco de pelo, caminha…). Tudo função do tempo.
import React from "react";
import * as THREE from "three";
import { Vivo } from "../v4/palco";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, Key, PoseP, World, seq, solve } from "../v4/atuar";
import { P0, both } from "../v4/util-l2";
import { PI, V3, add3, cl, mix, rnd } from "../v4/num";
import { GEO, desenho } from "../v4/malha";
import { ancora } from "../cidade/mapa";
import type { SaidaC } from "../cidade/cena";
import { Raca, Quase as Cao, QuaseP } from "../pecas/cachorro/quase";
import { Caixa, Cano, Copias, P, Torno, superficie } from "../pecas/formas";
import { CasacoCrianca } from "../pecas/aula/detalhes";
import { ColeiraNova, GuiaNova } from "../pecas/oficio/coleira";
import { Carteira } from "../pecas/dobro/carteira";
import { senta, LUGAR } from "../v4/lugar-sala";
import { comum } from "../v4/gente-fila";
import { HEROI, TEO, TURMA } from "../elenco/gente";
import { frases } from "./util";

/** ele com 8 anos (o mesmo tamanho da cena 2) e a Lia com 5 */
export const KE = 0.5, KL = 0.37;
/** segundo do plano em que passa a fração `u` da frase `i`: `em("04e", 1, 0.71)` */
export const em = (id: string, i = 0, u = 0) => { const [a, b] = frases(id)[i]; return a + (b - a) * u; };
export const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };

// ---------------- gente em lista ----------------
export type Fig = { d: any; p: V3 | ((u: number) => V3); ry?: number | ((u: number) => number); ks: Key[] | ((u: number) => any); k?: number; w?: Partial<World> | ((u: number) => Partial<World>); q?: number; seed?: number; vida?: number; [x: string]: any };
const val = <T,>(f: T | ((u: number) => T), u: number): T => (typeof f === "function" ? (f as any)(u) : f);
export const atDe = ({ p, ry = 0, ks, k, w }: Fig) => (u: number) => ({ p: typeof ks === "function" ? P0(ks(u)) : seq(u, ks), w: { pos: val(p, u), ry: val(ry, u), k, ...(val(w ?? {}, u) as any) } as World });
export const Um: React.FC<{ f: Fig; t: number; cam: V3; i?: number }> = ({ f, t, cam, i = 0 }) => { const { d, p, ry, ks, k, w, q = 700, seed = i + 2, ...r } = f, at = atDe(f); return typeof d === "function" ? React.createElement(d, { at, t, t0: 0, cam, q, seed, ...r }) : <Vivo d={d} at={at} t={t} t0={0} cam={cam} q={q} seed={seed} {...r} />; };
/** uma linha por pessoa; `t` = segundos do plano */
export const Gente: React.FC<{ L: (Fig | null | false | undefined)[]; t: number; cam: V3 }> = ({ L, t, cam }) => <>{L.map((f, i) => (f ? <Um key={i} f={f} t={t} cam={cam} i={i} /> : null))}</>;

/** a boca de quem fala entre `a` e `b` (s do plano), por cima das chaves: `ks: diz([[0, F.sorriso]], 0.1, 2)` */
export const diz = (ks: Key[], a: number, b: number, k = 1) => (u: number): PoseP => { const p = seq(u, ks); return u < a || u > b ? p : { ...p, mo: k * (0.14 + 0.36 * Math.abs(Math.sin(u * 11) * Math.sin(u * 4.3 + 1))), mr: 0.4 }; };
/** adulto mentindo: queixo e olho no teto, a mão na nuca. O gesto é o mesmo em todos (04e a 04g; volta na 18) */
export const MENTE: PoseP = { ...F.neutro, gy: 0.95, gx: 0.12, np: -0.5, ny: 0.1, nr: -0.06, mc: 0.35, mw: 0.46, ms: 0.5, b0: 0.55, b1: 0.55, a0: 0.35, a1: 0.35, cp: -0.1, sh: 0.25, m1: [0.2, 0.62, -0.12], h1: "aberta" };
/** agachado, um joelho para a frente */
export const AGACHA: PoseP = { ag: 0.62, pit: 0.3, k0: 0.5, k1: 0.5 };

// ---------------- o colo ----------------
/** onde fica o cachorro sentado de tamanho `s` no colo de `d` (em pé em `p`, virado para `ry`), e onde vão as mãos: um braço embaixo, outro atrás, a cabeça no ombro. `lado` 1 = à esquerda da pessoa (direita da tela, de frente); `alto` 0 no chão .. 1 no colo */
export const colo = (d: Def, p: V3, ry: number, s: number, o: { k?: number; lado?: 1 | -1; alto?: number; dy?: number; perto?: number } = {}) => {
  const { k = d.k, lado = 1, alto = 1, dy = 0, perto = 1 } = o, pesc = (d.foot + d.leg + d.torso) * k * 0.95, x0 = lado * (0.05 + 0.6 * s) * perto, z0 = 0.09 + 0.44 * s, y0 = mix(0, Math.max(0.1, pesc - 1.1 * s) + dy, alto), c = Math.cos(ry), n = Math.sin(ry);
  const M = ([x, y, z]: V3): V3 => [p[0] + x * c + z * n, p[1] + y, p[2] - x * n + z * c], atras: [V3, number] = [M([x0 + lado * 0.2 * s, y0 + 0.62 * s, z0 - 0.38 * s]), 1], baixo: [V3, number] = [M([x0 - lado * 0.3 * s, y0 + 0.24 * s, z0 + 0.2 * s]), 1];
  return { cao: M([x0, y0, z0]), ry: ry - lado * 0.3, cab: [0.04, 0, lado * 0.2] as V3, w: (lado > 0 ? { w0: baixo, w1: atras } : { w0: atras, w1: baixo }) as Partial<World> };
};
export type ComCaoP = { f: Fig; def?: Def; s: number; t: number; T?: number; cam: V3; raca?: Raca; lado?: 1 | -1; alto?: number | ((u: number) => number); dy?: number; perto?: number; cao?: Partial<QuaseP> | ((u: number) => Partial<QuaseP>) };
/** pessoa com o cachorro no colo; `f` como em `Gente`, `def` = a ficha quando `f.d` é um componente (`Mae`, `GilE`) */
export const ComCao: React.FC<ComCaoP> = ({ f, def, s, t, T = t, cam, raca, lado = 1, alto = 1, dy = 0, perto = 1, cao = {} }) => { const D = def ?? (f.d as Def), at = (u: number) => { const p = val(f.p, u), ry = val(f.ry ?? 0, u); return colo(D, p, ry, s, { k: f.k, lado, alto: val(alto, u), dy, perto }); }, c = at(t), extra = val(cao as any, t) as Partial<QuaseP>;
  return <><Um f={{ ...f, w: (u: number) => ({ ...at(u).w, ...(val(f.w ?? {}, u) as any) }) }} t={t} cam={cam} i={(f.seed ?? 3) + 1} /><Cao p={c.cao} ry={c.ry} s={s} t={T} raca={raca} pose="senta" cab={c.cab} rabo={0.6} f={FELIZ} {...extra} /></>; };
export const FELIZ: QuaseP["f"] = { sorri: 1, abre: 0.4, baixo: 0.25 };
/** pose de quem está com o cachorro no colo sem fazer força; `forca` = fazendo */
export const LEVA: PoseP = { ...both([0.05, -0.4, 0.6], "aberta"), cp: -0.08 };
export { Cao };

// ---------------- lugares ----------------
/** o largo da prefeitura: zero ao lado da roda de pedra, +z avenida, −z prefeitura. Livre de x −5,8 a 7 */
export const LARGO = ancora([-52, 0.09, -20], 0);
export const NO_LARGO = { cidade: true, hora: 9.2, lugar: LARGO, sem: ["transito", "passeio"], semGente: ["passeio-oeste"] } as const;
export const noLargo = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ arte: 2, cam, foco: cam.l, sombra: { p: cam.l, r: 7 }, nos, ...o });
/** a fila, da frente (o professor Gil) para trás: atravessa a frente da prefeitura, desce o passeio e dá a volta na roda de pedra */
export const GILP: V3 = [-2.2, 0, -4.2], VEZ: V3 = [-3.55, 0, -4.15], EU: V3 = [-4.85, 0, -4.05], ATRAS: V3 = [-5.95, 0, -3.95];
const CAMINHO = new THREE.CatmullRomCurve3(([[-3.55, -4.15], [-4.85, -4.05], [-5.35, -2.9], [-5.1, -1.2], [-4.7, 0.6], [-4.2, 2.2], [-3.3, 3.8], [-1.8, 5.3], [0.2, 6.4], [2.4, 6.7], [4.6, 6.2], [6.4, 4.9], [7.3, 3.0], [7.4, 0.9], [6.8, -1.1], [5.4, -2.7], [3.3, -3.3], [1.0, -3.0]] as const).map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
/** lugar `m` metros atrás do primeiro, e para onde ele olha (quem está na frente) */
export const naFila = (m: number): { p: V3; ry: number } => { const L = CAMINHO.getLength(), u = cl(m / L), a = CAMINHO.getPointAt(u), t = CAMINHO.getTangentAt(u); return { p: [a.x, 0, a.z], ry: Math.atan2(-t.x, -t.z) }; };
export const FILA_L = CAMINHO.getLength();
/** o largo visto da altura de gente: de quem está na fila até o Gil, com a prefeitura atrás */
export const CAM_FILA: Cam = { p: [-2.7, 1.3, 0.75], l: [-3.55, 0.92, -4.2], fov: 36 };

// ---------------- a sala de aula ----------------
/** a turma sentada: a Duda é o lugar 8, ele é o 6, o Teo o 13. `ks(i)` dá as chaves; `sem` tira gente (a carteira fica) */
export const DUDA_L = 8, ELE_L = 6, TEO_L = 13;
const COR = ["#ff9f6e", "#6fc4ff", "#ffd86b", "#8fdc9a", "#c9a4ff"], CAB = ["#5a3a2e", "#2f2a4a", "#a8623a", "#d8a24a", "#3a3f5c"];
export const aluno = (i: number): Def => { if (i === ELE_L) return HEROI; if (i === TEO_L) return TEO; const b = TURMA[((i === 7 ? 8 : i === 8 ? 7 : i) * 3 + 1) % 10]; return i < 10 ? b : ({ ...b, id: `${b.id}-tp13`, top: COR[i % 5], topD: "#3a3560", hairC: CAB[(i * 2) % 5], hairD: "#2a2036", glasses: undefined } as Def); };
export const NA_MESA: PoseP = both([-0.12, -0.42, 0.62], "solta");
export const sentaEm = (i: number, t: number, ry = PI): World => { const [x, z] = LUGAR(i); return { ...senta(x, z, ry, { t, i, y: i === TEO_L ? -0.03 : i === ELE_L ? 0.17 : 0.14 }), ...(i === ELE_L ? { k: KE } : {}) }; };
export const Turma: React.FC<{ t: number; cam: V3; ks: (i: number) => Key[]; sem?: number[]; vazias?: number[]; q?: number; w?: (i: number, u: number) => Partial<World>; perto?: number[] }> = ({ t, cam, ks, sem = [], vazias = [], q = 420, w, perto = [] }) => <>{Array.from({ length: 15 }, (_, i) => { if (sem.includes(i)) return null; const [x, z] = LUGAR(i), n = perto.includes(i) || i === DUDA_L || i === ELE_L; return <group key={i}><Carteira p={[x, 0, z]} ry={PI} i={i === ELE_L ? 0 : i + 1} />{vazias.includes(i) ? null : <Vivo d={aluno(i)} at={(u) => ({ p: seq(u, ks(i)), w: { ...sentaEm(i, t), ...w?.(i, u) } })} t={t} t0={0} cam={cam} q={n ? 1300 : q} lod={n ? 0 : 1} seed={i * 1.7 + 1} />}</group>; })}</>;

// ---------------- objetos ----------------
/** a guia vazia que sai da mão e arrasta a coleira no chão */
export const GuiaVazia: React.FC<{ a: V3; b: V3; cor?: string }> = ({ a, b, cor = "#e2352f" }) => <><GuiaNova a={a} b={b} cor={cor} d={0.022} chao={b[1] - 0.04} comp={Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) + 0.12} /><ColeiraNova cor={cor} p={add3(b, [0.1, 0.0, 0])} r={[PI / 2 - 0.12, 0, 0.3]} raio={0.12} larg={0.045} /></>;
/** folha com linhas de risco (nada legível); `u` 0..1 = quanto do último risco já saiu do lápis */
const PAL = (u: number, k: number): [number, number] => [-0.115 + 0.2 * u, 0.006 * Math.sin(u * 46 + k) + 0.005 * Math.sin(u * 21 + k * 2)];
const pagT = () => desenho("tp13-pagina", 0.3, 0.4, 1600, (g) => { g.fillStyle = "#fffaf0"; g.fillRect(-0.15, -0.2, 0.3, 0.4); g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#b9d2ef"; g.lineWidth = 0.0016; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-0.14, -0.165 + i * 0.03); g.lineTo(0.14, -0.165 + i * 0.03); g.stroke(); } g.strokeStyle = "#474a5e"; g.lineWidth = 0.0042; for (let i = 0; i < 7; i++) { g.beginPath(); for (let j = 0; j <= 60; j++) { const [x, y] = PAL((j / 60) * (0.55 + 0.4 * rnd(i)), i * 3.1); g.lineTo(x, -0.168 + i * 0.03 + y); } g.stroke(); } });
/** origem no meio da folha, deitada, de cabeça para +z; `risca` = o risco novo, na linha do meio */
export const Pagina: React.FC<{ p?: V3; r?: V3; s?: number; risca?: number }> = ({ p, r, s = 1, risca = 0 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.31, 0.02, 0.41]} rd={0.006} p={[0, -0.012, 0]} m="couro" c="#e8574c" /><Caixa s={[0.3, 0.012, 0.4]} rd={0.003} p={[0, 0.001, 0]} m="papel" c="#fffaf0" /><mesh position={[0, 0.0078, 0]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[0.3, 0.4]} /><meshStandardMaterial map={pagT()} roughness={0.9} /></mesh>
  <Copias geo={GEO.sphL} m="papel" c="#34364a" ms={Array.from({ length: Math.max(1, Math.floor(80 * cl(risca))) }, (_, i) => { const [x, y] = PAL(i / 80, 21); return [[x, 0.0082, 0.045 + y], [0, 0, 0], [0.0052, 0.0016, 0.0052]] as [V3, V3, V3]; })} /></group>;
/** a ponta do lápis em cima do risco novo, no espaço da página */
export const pontaRisco = (u: number): V3 => { const [x, y] = PAL(cl(u), 21); return [x, 0.01, 0.045 + y]; };
/** lápis de verdade: `p` = a ponta, `r` = inclinação do corpo a partir da vertical */
export const LapisP: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [-0.5, 0, -0.45], s = 1 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.0022, 0.004], [0.0125, 0.034], [0.0125, 0.21], [0, 0.21]]} rd={0.001} seg={6} m="madeiraPintada" c="#ffc02f" o={{ gasto: 0.5, sob: "#e9c28e" }} /><Torno pts={[[0, 0], [0.0025, 0.004], [0.0078, 0.0205], [0, 0.0206]]} rd={0.0006} m="borracha" c="#2b2a38" /><Torno pts={[[0.0118, 0.021], [0.0131, 0.034], [0.0128, 0.0345], [0.0072, 0.021]]} rd={0.0005} m="madeiraCrua" c="#efcf9c" /><Torno pts={[[0, 0.21], [0.0135, 0.21], [0.0135, 0.232], [0, 0.232]]} rd={0.001} m="aluminio" c="#cfd4dd" /><Torno pts={[[0, 0.232], [0.0125, 0.232], [0.012, 0.25], [0, 0.254]]} rd={0.004} m="borracha" c="#ff8fa8" /></group>;
/** aviãozinho de linha, redondo; nariz para +x */
export const Aviao: React.FC<{ p: V3; ry?: number; rz?: number; s?: number; t: number }> = ({ p, ry = 0, rz = 0, s = 1, t }) => <group position={p} rotation={[0, ry, rz]} scale={s}><P geo={GEO.capo} r={[0, 0, PI / 2]} s={[0.62, 1.5, 0.62]} m="esmalte" c="#fff6e6" /><P geo={GEO.sph} p={[1.15, 0.08, 0]} s={[0.5, 0.34, 0.5]} m="vidro" c="#6fc4ff" /><P geo={GEO.sphM} p={[0.05, -0.1, 0]} s={[0.75, 0.1, 3.4]} m="esmalte" c="#ff6f5e" /><P geo={GEO.sphM} p={[-1.35, 0.1, 0]} s={[0.42, 0.08, 1.3]} m="esmalte" c="#ff6f5e" /><P geo={GEO.sphM} p={[-1.4, 0.42, 0]} s={[0.46, 0.8, 0.1]} m="esmalte" c="#ffc42e" />{[-1, 1].map((k) => <group key={k} position={[0.35, -0.12, k * 0.85]}><P geo={GEO.capo} r={[0, 0, PI / 2]} s={[0.2, 0.3, 0.2]} m="esmalte" c="#5a4fb8" /><P geo={GEO.sphL} p={[0.3, 0, 0]} r={[t * 31, 0, 0]} s={[0.03, 0.62, 0.07]} m="aluminio" c="#e6e2f2" /></group>)}{[-0.5, -0.1, 0.3, 0.7].map((x) => <P key={x} geo={GEO.sphL} p={[x, 0.08, 0.3]} s={[0.17, 0.2, 0.05]} m="vidro" c="#4d8df0" />)}</group>;
const PELOS = ["#e7a13c", "#8d8579", "#fff1d8", "#7a3418", "#3a3440"];
/** o casaco do professor Gil no gancho, peludo de cinco cores. `sai` 0..1 = quanto do pelo a escova levou da frente (e volta) */
export const CasacoGil: React.FC<{ p: V3; r?: V3; s?: number; sai?: number; t: number; n?: number }> = ({ p, r, s = 1.9, sai = 0, t, n = 460 }) => <group position={p} rotation={r} scale={s}><CasacoCrianca c="#4f7a52" forro="#c98a4c" />
  {PELOS.map((c, k) => <Copias key={c} geo={GEO.mecha} m="algodao" c={c} ms={Array.from({ length: n / 5 }, (_, j) => { const i = j * 5 + k, x = (rnd(i) - 0.5) * 0.3, y = -0.1 - 0.42 * rnd(i * 3.3), z = 0.066 + 0.02 * Math.cos(x * 9), fora = sai > 0 && rnd(i * 7) < 0.75 ? sai : 0, a = rnd(i * 5) * 6.28 + t * (1 + rnd(i)), q = fora * (0.16 + 0.24 * rnd(i * 11)); return [[x + q * Math.cos(a) * 0.9, y + q * (0.55 + 0.5 * Math.sin(a * 1.3)), z + q * (0.7 + 0.4 * Math.sin(a))], [1.1 + 0.8 * (rnd(i * 2) - 0.5) + fora * a, 0, 2.8 * (rnd(i * 13) - 0.5) + fora * a], [0.009, 0.019 + 0.016 * rnd(i * 17), 0.009]] as [V3, V3, V3]; })} />)}</group>;
export const Escova: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => <group position={p} rotation={r}><Caixa s={[0.24, 0.05, 0.085]} rd={0.022} m="madeira" c="#a8612c" /><Copias geo={GEO.capo} m="palha" c="#f3dcae" ms={Array.from({ length: 60 }, (_, i) => [[-0.1 + 0.022 * (i % 10), 0, -0.05 - 0.004 * rnd(i)] as V3, [PI / 2, 0, 0] as V3, [0.007, 0.03, 0.007] as V3]).map(([a, b, c], i) => [[a[0], -0.028 + 0.011 * Math.floor(i / 10), a[2]], b, c] as [V3, V3, V3])} /></group>;
/** lata de lixo da cozinha com pedal; `aberta` 0..1 */
export const LataLixo: React.FC<{ p: V3; aberta?: number; children?: React.ReactNode }> = ({ p, aberta = 0, children }) => <group position={p}><Torno pts={[[0, 0], [0.17, 0], [0.18, 0.02], [0.2, 0.42], [0.205, 0.44], [0.19, 0.44], [0.17, 0.03], [0, 0.03]]} rd={0.006} m="metalPintado" c="#3fa79a" o={{ gasto: 0.8, lasca: 0.2, sob: "#d9dde4", lado: THREE.DoubleSide }} />{children}<group position={[0, 0.445, -0.2]} rotation={[-1.75 * aberta, 0, 0]}><group position={[0, 0, 0.2]}><Torno pts={[[0, 0.055], [0.1, 0.045], [0.19, 0.015], [0.212, 0], [0.2, -0.012], [0.19, 0], [0, 0.03]]} rd={0.004} m="metalPintado" c="#e8f4ee" o={{ gasto: 0.6, lado: THREE.DoubleSide }} /><P geo={GEO.sphM} p={[0, 0.075, 0]} s={0.05} m="madeira" c="#a8612c" /></group></group></group>;
/** o bolo que ninguém mais fez: a forma redonda, virada dentro do lixo, com um pedaço ainda grudado */
export const FormaBolo: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => <group position={p} rotation={r}><Torno pts={[[0, 0], [0.12, 0], [0.145, 0.075], [0.152, 0.078], [0.14, 0.078], [0.116, 0.008], [0, 0.008]]} rd={0.002} m="aluminio" c="#d3d8e2" o={{ gasto: 0.7, lado: THREE.DoubleSide }} /><P geo={superficie("tp13-bolo-resto", (u, v) => { const a = u * PI * 1.3, q = 0.112 * Math.sqrt(v); return [q * Math.cos(a), 0.012 + 0.045 * (1 - v ** 6) * (0.7 + 0.3 * Math.sin(a * 5) ** 2), q * Math.sin(a)]; }, 40, 14)} m="pao" c="#a8612c" o={{ lado: THREE.DoubleSide }} /></group>;
/** o saquinho de pano do Canudo: origem na base, boca franzida por uma fita. `cheio` 0..1 */
export const Saco: React.FC<{ p: V3; r?: V3; s?: number; cheio?: number; aberto?: number }> = ({ p, r, s = 1, cheio = 0.8, aberto = 0 }) => { const q = Math.round(cheio * 10) / 10, ab = Math.round(aberto * 10) / 10; return <group position={p} rotation={r} scale={s}><P geo={superficie(`tp13-saco${q}|${ab}`, (u, v) => { const a = u * 2 * PI, prega = Math.sin(a * 9), corpo = v < 0.7 ? Math.sin((v / 0.7) * PI * 0.86 + 0.22) ** 0.6 : 0, g = v < 0.7 ? (0.055 + 0.018 * q) * corpo : mix(0.016 + 0.03 * ab, 0.05, (v - 0.7) / 0.3) * (1 + 0.16 * prega); return [g * Math.sin(a) * (v < 0.02 ? 0 : 1), v * 0.17, g * Math.cos(a) * (v < 0.02 ? 0 : 0.86)]; }, 72, 40, 0)} m="algodao" c="#7ecdc0" o={{ lado: THREE.DoubleSide, m: 0.08 }} /><P geo={GEO.tor} p={[0, 0.119, 0]} r={[PI / 2, 0, 0]} s={[0.05 + 0.05 * ab, 0.045 + 0.04 * ab, 0.03]} m="corda" c="#e2352f" />{[-1, 1].map((k) => <Cano key={k} pts={[[0, 0.119, 0.024], [0.03 * k, 0.135, 0.034], [0.045 * k, 0.115, 0.036], [0.03 * k, 0.095, 0.036]]} d={0.006} m="corda" c="#e2352f" />)}
  {[0, 1, 2, 3].map((i) => { const a = i * 1.57; return <P key={i} geo={GEO.sphL} p={[0.021 * Math.cos(a) * (i < 4 ? 1 : 0), 0.055 + 0.018 * Math.sin(a) + 0.004, 0.061 + 0.012 * q]} s={[0.013, 0.013, 0.006]} m="algodao" c="#fff6e6" />; })}<P geo={GEO.sphL} p={[0, 0.05, 0.063 + 0.012 * q]} s={[0.026, 0.021, 0.007]} m="algodao" c="#fff6e6" /></group>; };
/** meio biscoito, com a beira quebrada: origem no meio dele, o lado quebrado para −z. `r2` raio do biscoito inteiro */
export const Meio: React.FC<{ p: V3; r?: V3; r2?: number; lado?: 1 | -1 }> = ({ p, r, r2 = 0.1, lado = 1 }) => <group position={p} rotation={r} scale={[r2 * lado, r2, r2]}><P geo={superficie("tp13-meio-biscoito", (u, v) => { const a = u * 2 * PI, x = Math.cos(a), z = Math.sin(a), arco = -0.42 * z + Math.sqrt(Math.max(0, 0.1764 * z * z + 0.8236)), reta = z < -0.05 ? (0.42 + 0.05 * Math.sin(a * 23) + 0.03 * Math.sin(a * 41)) / -z : 9, q = Math.min(arco, reta) * (0.985 + 0.02 * Math.sin(a * 17)), b = v * PI, f = Math.sin(b) ** 0.45; return [q * f * x, 0.13 * Math.sign(Math.cos(b)) * Math.abs(Math.cos(b)) ** 0.7, q * f * z]; }, 96, 28, 0)} m="pao" c="#d99a4e" o={{ lado: THREE.DoubleSide }} /><Copias geo={GEO.sphL} m="comida" c="#5a3018" ms={[[0.1, 0.35], [-0.42, 0.1], [0.45, 0.02], [-0.12, -0.15], [0.3, -0.24], [-0.5, -0.2], [-0.2, 0.42]].map(([x, z]) => [[x, 0.12, z], [0, x * 9, 0], [0.13, 0.07, 0.11]] as [V3, V3, V3])} /></group>;
/** a caminha do primeiro dia: almofada redonda de borda fofa, com remendo. Origem no chão */
export const Caminha: React.FC<{ p: V3; ry?: number; s?: number; amassa?: number }> = ({ p, ry = 0, s = 1, amassa = 0 }) => <group position={p} rotation={[0, ry, 0]} scale={s}><P geo={superficie(`tp13-caminha${Math.round(amassa * 10)}`, (u, v) => { const a = u * 2 * PI, b = v * 2 * PI, g = 1 + 0.05 * Math.sin(a * 13), fr = 1 - 0.55 * amassa * Math.max(0, Math.cos(a)) ** 3; return [(0.24 + 0.07 * g * Math.cos(b)) * Math.sin(a), 0.072 * fr + 0.07 * g * fr * Math.sin(b), (0.21 + 0.07 * g * Math.cos(b)) * Math.cos(a)]; }, 120, 24, 0)} m="veludo" c="#e8604f" o={{ m: 0.1 }} /><P geo={superficie("tp13-colchaozinho", (u, v) => { const a = u * 2 * PI, q = Math.sqrt(v); return [0.235 * q * Math.sin(a), 0.052 + 0.016 * Math.cos(q * 9 + a) * (1 - q) + 0.02 * q, 0.205 * q * Math.cos(a)]; }, 48, 14)} m="toalha" c="#ffe2b0" o={{ m: 0.08 }} /><Caixa s={[0.07, 0.05, 0.006]} rd={0.002} p={[0.2, 0.1, 0.222]} r={[-0.5, 0.75, 0.1]} m="brim" c="#4d8df0" /></group>;
/** termômetro de vidro: `p` = a ponta (na boca), corpo para +y local */
export const Termometro: React.FC<{ p: V3; r?: V3; s?: number; febre?: number }> = ({ p, r, s = 1, febre = 1 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.006, 0.004], [0.008, 0.02], [0.0095, 0.03], [0.0095, 0.15], [0, 0.156]]} rd={0.002} seg={24} m="plasticoBrilho" c="#e6f6ff" /><P geo={GEO.capo} p={[0, 0.02 + 0.055 * febre, 0.0072]} s={[0.006, 0.055 * febre, 0.006]} m="plasticoBrilho" c="#e2352f" />{[0, 1, 2, 3, 4].map((i) => <Caixa key={i} s={[0.007, 0.0016, 0.001]} rd={0.0003} p={[0.003, 0.05 + 0.02 * i, 0.0098]} m="borracha" c="#474a5e" />)}</group>;
/** chuva na frente da lente, em riscos: para o `dom` do plano */
export const ChuvaTela: React.FC<{ t: number; op?: number; n?: number }> = ({ t, op = 0.5, n = 90 }) => op <= 0.01 ? null : <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: op }}>{Array.from({ length: n }, (_, i) => { const v = 2.1 + 1.5 * rnd(i * 3), y = ((t * v + rnd(i)) % 1.25) * 1080 - 160, x = 2100 * rnd(i * 7) - 60 - y * 0.12, L = 60 + 90 * rnd(i * 5); return <line key={i} x1={x} y1={y} x2={x - L * 0.12} y2={y + L} stroke="#eaf6ff" strokeWidth={2 + 2.4 * rnd(i * 11)} strokeLinecap="round" />; })}</svg>;
/** riscos de contar dias: grupos de cinco, em pé na parede (x, y); `n` = quantos */
export const Riscos: React.FC<{ p: V3; n: number; c?: string; s?: number }> = ({ p, n, c = "#5a3a8c", s = 1 }) => <group position={p} scale={s}><Copias geo={GEO.capo} m="papel" c={c} ms={Array.from({ length: Math.max(1, n) }, (_, i) => { const g = Math.floor(i / 5), k = i % 5, gx = (g % 6) * 0.2, gy = -Math.floor(g / 6) * 0.16, t = 0.06 * (rnd(i) - 0.5); return (k === 4 ? [[gx + 0.05, gy, 0.002], [0, 0, 1.15 + t], [0.009, 0.145, 0.004]] : [[gx + k * 0.032, gy + 0.008 * (rnd(i * 3) - 0.5), 0], [0, 0, t], [0.009, 0.09, 0.004]]) as [V3, V3, V3]; })} /></group>;
/** figurante da fila, sempre o mesmo por número */
export const figura = (i: number): Def => comum(i);
export type { Cam, Ctx };
export { F };
