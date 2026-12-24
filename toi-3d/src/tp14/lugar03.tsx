// CENA 3 · a sala de aula do TP14: quem senta onde, o lápis dele no ar, os dois passarinhos, a xícara que não sai da altura, o que gruda nele e o copinho de clipes da Duda.
import React from "react";
import * as THREE from "three";
import { Ctx, voz } from "../v4/palco";
import { Def, F, J, PoseP, fala as mexeBoca, seq, solve } from "../v4/atuar";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { TM, Traco } from "../v4/malha";
import { both, olha } from "../v4/util-l2";
import { Caderno, Lapis, MAPA, Sala, SalaP, TAB, senta } from "../v4/lugar-sala";
import { Fora } from "../pecas/aula/bancada";
import { Carteira } from "../pecas/dobro/carteira";
import { Ave, AveDef } from "../pecas/bichos/aves";
import type { Cara } from "../pecas/bichos/rosto-bicho";
import { Xicara } from "../pecas/comida/servir";
import { Caixa, Cano, Copias, Torno, geo } from "../pecas/formas";
import { PortinhaNova } from "../pecas/ferro/robo";
import { DUDA, HEROI, TEO } from "../elenco/gente";
import { GilE, mira, palma, rumo } from "../elenco/objetos-adultos";
import { Adulto, Gente, NasCostas, S } from "./util14";
import { COLEGAS } from "./salao";

// ---------------- quem senta onde (a turma olha para −z; janelas em x −5: a Duda está do lado da parede, o mais longe possível delas) ----------------
export const ELE: [number, number] = [1.9, 0.75], DUD: [number, number] = [2.56, 0.75], MESA_D: [number, number] = [2.72, 0.75], TEO_L: [number, number] = [1.22, 1.88], VAZIA: [number, number] = [-3.75, 0.15];
/** quem senta em cada lugar da turma (o Léo fica de fora: a blusa dele tem um número) */
const QUEM = [1, 3, 2, 5, 6, 7, 8];
const COL: [number, number][] = [[-1.5, 0.78], [0.3, 0.78], [-3.95, 2.35], [-2.65, 2.5], [-1.3, 2.4], [0.0, 2.55], [2.95, 2.4]];
export const N_COL = COL.length, colega = (i: number): Def => COLEGAS[QUEM[i]], onde = (i: number) => COL[i];
export const TOPO = 0.6775;
/** o professor, em pé no tablado, e a xícara dele: fica parada no ar do mundo, faça ele o que fizer */
export const GIL_P: V3 = [0.6, TAB, -3.15], GIL_R = 0.3;
const gl = (o: V3): V3 => [GIL_P[0] + o[0] * Math.cos(GIL_R) + o[2] * Math.sin(GIL_R), o[1], GIL_P[2] - o[0] * Math.sin(GIL_R) + o[2] * Math.cos(GIL_R)];
export const XIC = gl([-0.24, 1.13, 0.42]), XIC_M = gl([-0.35, 1.13, 0.36]);
export const NA_MESA: PoseP = both([-0.12, -0.17, 0.82], "solta");

export const senta3 = (l: [number, number], t: number, i = 0, y?: number) => senta(l[0], l[1], PI, { t, i, y });
/** cabeça e olho de quem está sentado em `l` para um ponto */
export const mira3 = (l: [number, number], alvo: V3, f = 1, y = 1.15) => olha(l[0], l[1], PI, y, alvo, f);

// ---------------- o lápis ----------------
/** +y do lápis = a ponta. `k` 0 escrevendo … 1 no ar, deitado para fora, bom de pousar; `cede` = quanto a ponta de fora baixa (rad) */
const rumoLapis = (k: number, cede = 0) => new THREE.Vector3(-0.18, -0.8, 0.42).lerp(new THREE.Vector3(0.93, 0.3 - cede, 0.12), k).normalize();
const FORA = 0.235; // metros da mão até o poleiro
/** onde o passarinho põe o pé: em cima do lápis, no mundo. Só vale com ele parado (`vida` 0) */
export const poleiro = (s: S, cede = 0): V3 => { const j = solve(HEROI, s.p, s.w), d = rumoLapis(1, cede), v = palma(j, 1, 0.03).addScaledVector(d, FORA / HEROI.k).applyMatrix4(j.root); return [v.x, v.y + 0.018, v.z]; };

// ---------------- o que gruda ----------------
/** clipe de papel, em metros (5 cm), deitado no plano xy */
const CLIPE: V3[] = [[0.0045, 0.006, 0.001], [0.0045, -0.011, 0.001], [0, -0.0165, 0.001], [-0.0045, -0.011, 0.001], [-0.0045, 0.015, 0], [0.0012, 0.0215, 0], [0.0075, 0.015, 0], [0.0075, -0.016, -0.001], [0.0005, -0.0245, -0.001], [-0.0075, -0.016, -0.001], [-0.0075, 0.008, -0.001]];
export const Clipe: React.FC<{ p?: V3; r?: V3; s?: number; c?: string }> = ({ p, r, s = 1, c = "#c9ced6" }) => <group position={p} rotation={r} scale={s}><Cano pts={CLIPE} d={0.0024} seg={90} m={c === "#c9ced6" ? "aluminio" : "metalPintado"} c={c} o={{ m: 0.1, gasto: 0.2 }} /></group>;
/** o zíper que saiu do casaco de alguém: duas fitas, os dentes e o puxador, que balança. Origem na ponta de cima */
export const Ziper: React.FC<{ s?: number; c?: string; bal?: number }> = ({ s = 1, c = "#ff9a2e", bal = 0 }) => <group scale={s} rotation={[0, 0, bal]}>{[-1, 1].map((k) => <Caixa key={k} s={[0.012, 0.15, 0.0022]} rd={0.001} p={[k * 0.0085, -0.07, 0]} m="brim" c={c} />)}
  <Copias geo={geo("tp14-dente", () => new THREE.BoxGeometry(0.0075, 0.0032, 0.0042))} m="latao" c="#ffd27a" ms={Array.from({ length: 24 }, (_, i) => [[(i % 2 ? 1 : -1) * 0.0022, -0.004 - i * 0.0058, 0.0008], [0, 0, 0], 1] as [V3, V3, number])} o={{ m: 0.05 }} />
  <group position={[0, -0.03, 0.004]}><Caixa s={[0.017, 0.02, 0.007]} rd={0.003} m="latao" c="#f0bc3a" /><group rotation={[0.25, 0, -bal * 1.6]}><Caixa s={[0.009, 0.034, 0.0028]} rd={0.0013} p={[0, -0.02, 0.006]} m="latao" c="#ffd98a" /></group></group></group>;
const naNuca = (d: Def, j: J, dir: V3, f = 0.55) => { const v = new THREE.Vector3(...dir).normalize(); return { p: v.clone().multiplyScalar(f * d.headK).applyQuaternion(j.qh).add(j.head), q: j.qh.clone().multiply(mira(v)) }; };
export const DIR_CLIPE: V3 = [-0.2, -0.36, -0.9];
/** onde a mão dela pega o clipe, no mundo */
export const pontoClipe = (s: S): V3 => { const j = solve(HEROI, s.p, s.w), v = naNuca(HEROI, j, DIR_CLIPE, 0.6).p.applyMatrix4(j.root); return [v.x, v.y, v.z]; };

/** ele, na carteira: o lápis, a portinha, e o que grudou desde ontem */
export const Ele: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; vida?: number; k?: number; cede?: number; q?: number; diz?: [number, number]; clipe?: boolean; ziper?: boolean; lapis?: boolean; porta?: number; giro?: number; luz?: number; bate?: number }> = ({ c, cam, f, vida = 1, k = 0, cede = 0, q = 1200, diz, clipe, ziper = true, lapis = true, porta = 0.04, giro = 0, luz = 0.9, bate = 0 }) => (<>
  <Gente c={c} cam={cam} d={HEROI} f={f} seed={1} vida={vida} q={q} diz={diz} />
  <NasCostas c={c} f={f} n={0} vida={vida} filhos={(j) => (<>
    {clipe ? (() => { const g = naNuca(HEROI, j, DIR_CLIPE); return <group position={g.p} quaternion={g.q}><Clipe s={3.4} r={[0, 0, 0.7]} c="#4fc3f7" /></group>; })() : null}
    {ziper ? (() => { const g = naNuca(HEROI, j, [0.36, -0.12, -0.9], 0.545); return <group position={g.p} quaternion={g.q}><Ziper s={2.5} bal={0.35 + 0.05 * Math.sin(c.t * 3)} /></group>; })() : null}
    {(() => { const g = naNuca(HEROI, j, [-0.42, -0.02, -0.9], 0.64); return <group position={g.p} quaternion={g.q} scale={[1, 1, 0.5]}><PortinhaNova s={0.19} abre={porta} giro={giro} luz={luz} bate={bate} /><Torno pts={[[0.98, 0.02], [1.06, -0.08], [1.16, -1.1]]} rd={0.03} r={[PI / 2, 0, 0]} s={0.19} m="ferro" c="#3a3170" o={{ m: 1.4, lado: THREE.DoubleSide }} sh={false} /></group>; })() /* rasa e um dedo para fora: na altura do couro cabeludo o cabelo entrava pela porta e tapava a luz de dentro */}
    {lapis ? (() => { const p = palma(j, 1, 0.03), d = rumoLapis(k, cede); return <group position={p.addScaledVector(d, 0.05 + 0.1 * k)} quaternion={rumo(d)}><Lapis p={[0, 0, 0]} s={2.5} /></group>; })() : null}</>)} />
  </>);

// ---------------- os passarinhos ----------------
export const AZULAO: AveDef = { id: "tp14-azul", c: "#4fa8ee", d: "#2466b0", barriga: "#ffd75e", asa: "#2f7fd0", bico: ["#5a4238", 0.13, 0.15], iris: ["#1d1420", "#6a4a3a"], crista: "#7cc6ff", gordo: 1.14 };
export const CANARIO: AveDef = { id: "tp14-canario", c: "#ffcf4a", d: "#e0962a", barriga: "#fff3c4", asa: "#f2a93c", bico: ["#ff7a3a", 0.13, 0.15], iris: ["#1d1420", "#6a4a3a"], crista: "#ffe68a", gordo: 1.14 };
/** `voa` 1 no ar … 0 pousado; no pouso a cauda baixa e as asas fecham */
export const Passaro: React.FC<{ e?: AveDef; p: V3; ry?: number; s?: number; t: number; voa?: number; cab?: V3; f?: Cara; pula?: number; bico?: number }> = ({ e = AZULAO, p, ry = 0, s = 0.088, t, voa = 0, cab = [0, 0, 0], f = {}, pula = 0 }) => { const v = cl(voa), inc = 0.1 + 0.45 * v; return <group position={[p[0], p[1] + 0.1 * s * Math.sin(t * 24) * v + pula * s * 0.6, p[2]]} rotation={[0, ry, 0]}><group rotation={[inc, 0, 0]}><Ave e={e} s={s} t={t} f={{ sorri: 0.15, ...f }} cab={[cab[0] - inc * 0.8, cab[1], cab[2]]} asas={[0.72 * v, 0.72 * v]} bate={1.6 * v} /></group></group>; };
/** voo de `de` até `a`: desce, freia, pousa em u = 1 */
export const rota = (de: V3, a: V3, u: number, alto = 0.12): V3 => { const k = 1 - (1 - cl(u)) ** 1.8; return [mix(de[0], a[0], k), mix(de[1], a[1], k) + alto * Math.sin(PI * k), mix(de[2], a[2], k)]; };

// ---------------- a turma ----------------
/** cada um na sua: escreve, sonha, olha a janela */
export const aula = (i: number, t: number): PoseP => { const e = Math.sin(t * (7 + rnd(i)) + i); switch (i % 5) {
  case 0: return { ...F.sorriso, ...NA_MESA, np: 0.24, gy: -0.6, m1: [-0.14 + 0.03 * e, -0.17, 0.8], h1: "pinca" };
  case 1: return { ...F.neutro, ...NA_MESA, np: 0.02, gx: 0.2, m0: [-0.2, 0.12, 0.62], h0: "punho", nr: -0.1 };
  case 2: return { ...F.sagaz, ...NA_MESA, np: 0.22, gy: -0.5, m1: [-0.12, -0.17 + 0.01 * e, 0.8], h1: "pinca" };
  case 3: return { ...F.tedio, ...NA_MESA, np: 0.05, m1: [-0.22, 0.16, 0.6], h1: "punho", nr: 0.14 };
  default: return { ...F.sorriso, ...NA_MESA, np: 0.12, gy: -0.3 }; } };
export type AulaP = { c: Ctx; cam: V3; q?: number; /** `null` = não está no plano */ gil?: ((u: number) => S) | null; teo?: ((u: number) => S) | null; duda?: ((u: number) => S) | null; turma?: (i: number, u: number) => PoseP | PoseP[]; mundo?: (i: number, u: number) => Partial<S["w"]>; sem?: number[]; cad?: number[]; sala?: Partial<SalaP>; dizGil?: [number, number]; dizTeo?: [number, number]; dizDuda?: [number, number]; qGil?: number; qTeo?: number; qDuda?: number; vidaTeo?: number; mesaD?: boolean; cadD?: number; clipeD?: boolean; clipes?: number; children?: React.ReactNode };
export const gilOlha = (x: PoseP[] = []) => (_u: number): S => ({ p: seq(1, [[0, [F.sorriso, { m1: [0.14, -0.86, 0.12], h1: "solta", ...olha(GIL_P[0], GIL_P[2], GIL_R, 1.8, [ELE[0], 1.15, ELE[1]]), o0: 0.95, o1: 0.95 }, ...x]]]), w: wGil() });
export const wGil = (y = 0): S["w"] => ({ pos: [GIL_P[0], GIL_P[1] + y, GIL_P[2]], ry: GIL_R, w0: [XIC_M, 1] });
/** ele dá a volta na xícara, que fica onde está: `q` 0 = de frente para a turma … 1 = do outro lado dela, de frente para a lousa */
export const wGilVolta = (q: number, y = 0): S["w"] => { const a = PI * q, em = (p: V3): V3 => { const x = p[0] - XIC[0], z = p[2] - XIC[2]; return [XIC[0] + x * Math.cos(a) + z * Math.sin(a), p[1], XIC[2] - x * Math.sin(a) + z * Math.cos(a)]; }, o = em(GIL_P); return { pos: [o[0], o[1] + y, o[2]], ry: GIL_R + a, w0: [em(XIC_M), 1] }; };
export const teoOuve = (u: number): S => ({ p: seq(1, [[0, [F.neutro, NA_MESA, { np: 0.05, gx: -0.15, nr: 0.06 * Math.sin(u * 1.3) }]]]), w: senta3(TEO_L, u, 4, -0.03) });
export const dudaOuve = (u: number): S => ({ p: seq(1, [[0, [F.neutro, NA_MESA, { np: 0.04, gx: 0.1, sh: 0.2 }]]]), w: senta3(DUD, u, 7) });
/** as carteiras, os cadernos e quem senta nelas. A cadeira da Duda não fica no lugar da mesa dela: está encostada na dele */
export const Aula: React.FC<AulaP> = ({ c, cam, q = 420, gil, teo = teoOuve, duda = dudaOuve, turma, mundo, sem = [], cad = [], sala, dizGil, dizTeo, dizDuda, qGil = 900, qTeo = 900, qDuda = 1000, vidaTeo = 1, cadD = 0, clipeD, clipes = 4, children }) => (<Sala t={c.t} e={MAPA} fora={<Fora />} {...sala}>
  {COL.map(([x, z], i) => { if (sem.includes(i)) return null; return <group key={i}>{cad.includes(i) ? null : <Carteira p={[x, 0, z]} ry={PI} i={1 + (i % 3)} />}<Traco.Provider value={0.009}><group position={[x, 0, z]} rotation={[0, PI, 0]}><Caderno p={[0.03, TOPO, 0.45]} r={[0, 0.2 * (rnd(i) - 0.5), 0]} aberto={i % 3 > 0} c={["#ff8a5c", "#5cc48a", "#6fa8ff", "#ffd23c"][i % 4]} /></group></Traco.Provider>
    <Gente c={c} cam={cam} d={colega(i)} q={q} lod={1} seed={i * 1.9 + 3} f={(u) => { const p = turma?.(i, u) ?? aula(i, u + c.t - c.tt); return { p: seq(1, [[0, Array.isArray(p) ? p : [p]]]), w: { ...senta3(COL[i], c.t, i), ...mundo?.(i, u) } }; }} /></group>; })}
  <Carteira p={[VAZIA[0], 0, VAZIA[1]]} ry={PI + 0.06} i={2} />
  <Carteira p={[ELE[0], 0, ELE[1]]} ry={PI} i={0} /><Carteira p={[MESA_D[0], 0, MESA_D[1]]} ry={PI} i={1} semCadeira /><Carteira p={[DUD[0] + cadD, 0, DUD[1]]} ry={PI} i={1} semMesa />
  <Traco.Provider value={0.009}><Caderno p={[ELE[0] - 0.02, TOPO, ELE[1] - 0.44]} r={[0, PI + 0.06, 0]} aberto /><Caderno p={[MESA_D[0] - 0.1, TOPO, MESA_D[1] - 0.44]} r={[0, PI - 0.05, 0]} aberto /><CopinhoClipes p={[MESA_D[0] + 0.2, TOPO, MESA_D[1] - 0.52]} n={clipes} /></Traco.Provider>
  {teo ? <><Carteira p={[TEO_L[0], 0, TEO_L[1]]} ry={PI} i={3} /><Traco.Provider value={0.009}><Caderno p={[TEO_L[0], TOPO, TEO_L[1] - 0.44]} r={[0, PI, 0]} c="#ffd23c" /></Traco.Provider><Gente c={c} cam={cam} d={TEO} f={teo} seed={4} q={qTeo} diz={dizTeo} vida={vidaTeo} /></> : null}
  {duda ? <Gente c={c} cam={cam} d={DUDA} f={duda} seed={7} q={qDuda} diz={dizDuda} mao1={clipeD ? <Clipe p={[0, 0.2, 0.05]} s={3.4} c="#4fc3f7" /> : undefined} /> : null}
  {gil ? <><Adulto de={GilE as any} c={c} cam={cam} f={(u) => { const s = gil(u), T = u + c.t - c.tt; return dizGil && T >= dizGil[0] && T <= dizGil[1] ? { ...s, p: mexeBoca(s.p, voz(T), T * 21) } : s; }} seed={5} q={qGil} a={() => ({ vida: 0.35 })} /><Traco.Provider value={0.006}><Xicara p={[XIC[0], XIC[1] - 0.07, XIC[2]]} ry={PI + GIL_R + 0.3} s={1.45} pires={false} c="#2f7fd0" t={c.t} fumaca /></Traco.Provider></> : null}
  {children}</Sala>);
/** o copinho em que ela guarda, em segredo, o que tira dele todo dia */
export const CopinhoClipes: React.FC<{ p: V3; n?: number; s?: number }> = ({ p, n = 5, s = 1.3 }) => <group position={p} scale={s}><mesh position={[0, 0.034, 0]}><cylinderGeometry args={[0.03, 0.026, 0.068, 40, 1, true]} /><meshPhysicalMaterial color="#e8f6ff" transparent opacity={0.32} roughness={0.08} side={THREE.DoubleSide} depthWrite={false} /></mesh><TM geo={geo("tp14-fundo", () => new THREE.CylinderGeometry(0.026, 0.026, 0.004, 32))} c="#cfe6f5" p={[0, 0.003, 0]} noOl />
  {Array.from({ length: n }, (_, i) => <Clipe key={i} p={[0.011 * Math.cos(i * 2.4), 0.018 + 0.0075 * i, 0.011 * Math.sin(i * 2.4)]} r={[0.5 + rnd(i), i * 1.7, 0.6 * rnd(i + 3)]} s={0.95} c={["#c9ced6", "#ff9a2e", "#c9ced6", "#6cc06a", "#ffd23f", "#4fc3f7"][i % 6]} />)}</group>;
