// TP6 · cena 4, falas novas: a porta da escolinha. A escola inteira puxa e cai; ele passa dormindo e leva a porta com batente e tudo. É aqui que nasce o Teo (e a luzinha que ele confessa na cena 6).
import React from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EU3 } from "./gente6";
import { Def, F, Pose, PoseP, seq, solve, soma } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, ring, rnd, sm } from "../v4/num";
import { Cam, Saida } from "../v4/palco";
import { At, J } from "../v4/util-l2";
import { Estalo, Impacto, Poeira, tremor } from "../v4/efeitos";
import { TEO, TURMA } from "../elenco/gente";
import { GIL } from "../elenco/adultos";
import { CorredorBanho, LuzCorredor, LuzDoVao, PortaB } from "../tp2b/lugar-banheiro";
import { Caixa, Copias, geo } from "../pecas/formas";
import { A, C6, DIZ, PAL, Plano6, Z, pl } from "./t6";
import { foto6, kEle, sentado } from "./cena03";
import { Luazinha, Ursinho } from "./coisas6";
import { Ele, leva, palma6, rumo } from "./u6";

const L = (id: string, d = -0.12) => A(id) + d, K4N = kEle(90), parado = (...a: PoseP[]): Pose => seq(0, [[0, a]]);
/** a mesma pessoa com quatro anos a menos */
export const peq = (d: Def): Def => ({ ...d, id: `${d.id}-p`, k: d.k * 0.76, headK: (d.headK ?? 1) * 1.12, maoMin: 0.26 });
export const TEO4 = peq(TEO);
/** a maçaneta, no mundo */
const MC: V3 = [0.372, 1.035, 0.1];
type OC = Partial<Saida> & { alvo?: V3; r?: number; k?: number; escuro?: number };
/** plano no corredor da escola, de dia */
const cor = (cam: Cam, nos: React.ReactNode, o: OC = {}): Saida => { const { alvo = [cam.l[0], 0.6, 0.8], r = 2.8, k = 1, escuro = 0, ...s } = o; return { cam, nos, luz: <LuzCorredor alvo={alvo} r={r} k={k} escuro={escuro} />, faixa: 2.4, boke: 1.0, ao: 0.16, sat: 0.1, vin: 0.22, ...s }; };
const passo = (ph: number, am: number): PoseP => { const l = Math.sin(ph); return { f0: [0, 0.16 * am * Math.max(0, l), 0.42 * am * Math.cos(ph)], f1: [0, 0.16 * am * Math.max(0, -l), -0.42 * am * Math.cos(ph)], rol: 0.09 * am * l, bob: 0.03 * am * Math.abs(l) }; };

// ---------------- o banheiro no escuro, e o buraco que sobra ----------------
const AZ = "#5b6fc4", AZE = "#46549c";
/** chão e três paredes de azulejo, atrás da porta */
export const EscuroN: React.FC = () => (<><Caixa s={[2.9, 0.06, 2.6]} p={[0, -0.03, -1.42]} rd={0.004} m="azulejo" c={AZE} />{[-1, 1].map((s) => <Caixa key={s} s={[0.06, 2.9, 2.6]} p={[s * 1.46, 1.45, -1.42]} rd={0.004} m="azulejo" c={AZ} />)}<Caixa s={[2.96, 2.9, 0.06]} p={[0, 1.45, -2.74]} rd={0.004} m="azulejo" c={AZ} /></>);
/** a parede da porta vista de dentro */
const ParedeDentroN: React.FC = () => (<>{[-1, 1].map((s) => <Caixa key={s} s={[0.9, 2.9, 0.05]} p={[s * 0.99, 1.45, -0.15]} rd={0.004} m="azulejo" c={AZ} />)}<Caixa s={[1.1, 0.86, 0.05]} p={[0, 2.47, -0.15]} rd={0.004} m="azulejo" c={AZ} /></>);
const tijoloG = () => geo("t6-tijolo", () => new RoundedBoxGeometry(1, 1, 1, 2, 0.09));
/** tijolo mordido em volta do vão, onde o batente estava */
const BordaN: React.FC = () => (<Copias geo={tijoloG()} ms={Array.from({ length: 34 }, (_, i): [V3, V3, V3] => { const la = i < 15 ? -1 : i < 30 ? 1 : 0, y = la ? 0.07 + 0.13 * (i % 15) : 2.0, x = la ? la * (0.545 - 0.03 * rnd(i * 3.1)) : -0.36 + 0.24 * (i - 30); return [[x, y, -0.05], [0.2 * (rnd(i) - 0.5), 0.3 * (rnd(i * 5) - 0.5), 0.12 * (rnd(i * 7) - 0.5)], la ? [0.09 + 0.05 * rnd(i * 2.3), 0.105, 0.13] : [0.2, 0.1 + 0.03 * rnd(i), 0.13]]; })} m="barro" c="#e58a5a" />);
/** migalhas de parede no chão */
const CacosN: React.FC<{ n?: number }> = ({ n = 16 }) => (<Copias geo={tijoloG()} ms={Array.from({ length: n }, (_, i): [V3, V3, number] => [[(rnd(i * 3.7) - 0.5) * 1.5, 0.02, 0.1 + 0.55 * rnd(i * 5.1)], [rnd(i) * 3, rnd(i * 2) * 3, rnd(i * 4) * 3], 0.022 + 0.04 * rnd(i * 9.1)])} m="barro" c="#ef9d6c" />);
const PortaSolta: React.FC<{ p: V3; ry?: number; rz?: number }> = ({ p, ry = 0, rz = 0 }) => <group position={p} rotation={[0, ry, rz]}><PortaB /></group>;

// ---------------- a corrente: quatro pequenos e o professor ----------------
const DIR: V3 = [0.86, 0, 0.5], FILA: Def[] = [peq(TURMA[0]), peq(TURMA[4]), peq(TURMA[1]), peq(TURMA[7]), GIL];
const lugar = (i: number, e = 0): V3 => { const s = 0.36 + 0.42 * i + (i === 4 ? 0.12 : 0) + e; return [MC[0] + DIR[0] * s, 0, 0.12 + DIR[2] * s]; };
/** quem está no lugar i. `solta` = segundo em que a mão escorrega: a fila cai para trás. `boca` = quando o queixo cai */
export const naFila = (i: number, solta: number, boca = 99): At => (u) => {
  const d = FILA[i], g = i === 4, so = solta + 0.045 * i, cai = ease("in", cl((u - so) / 0.24)), pux = u < so ? Math.max(0, Math.sin(u * 7.4 - 0.35 * i)) : 0, me = lugar(i, 0.34 * cai), ant = i ? lugar(i - 1) : MC, y = i ? (g ? 0.4 : 0.36) : MC[1], w = 1 - cl((u - so) / 0.06), ry = rumo(lugar(i), [MC[0], 0, MC[2]]), lad: V3 = [Math.cos(ry), 0, -Math.sin(ry)], a = i ? 0.075 : 0.015;
  const chao: PoseP = { ...sentado(d), cp: -0.22, m0: [0.45, -0.45, -0.45], m1: [0.45, -0.45, -0.45], h0: "aberta", h1: "aberta" }, Y = chao.y ?? 0;
  const p = seq(u, [[0, [i % 2 ? F.forcaUm : F.forca, { ag: g ? 0.3 : 0.2, pit: -0.3, h0: "punho", h1: "punho", f0: [0.14, 0, 0.35], f1: [0.14, 0, -0.1], np: -0.05 }]], [so, [F.susto, chao, { ag: 0, pit: 0, np: -0.2, y: Y + 0.5 }], 0.1, "out"], [so + 0.12, [{ np: 0.1, y: Y }], 0.12, "in"], [so + 0.36, [[F.tonto, F.vesgo, F.tonto, F.dor, F.tonto][i], { nr: 0.2 * (i % 2 ? 1 : -1) }], 0.12],
    ...(boca < 90 ? ([[boca, [F.espanto, { o0: 1.25, o1: 1.25, mo: 0.2, mr: 0.8, nr: 0, np: -0.1 }], 0.16], [boca + 0.7 + 0.09 * i, [{ mo: 0.95, mr: 0.9, b0: 1, b1: 1 }], 0.1]] as [number, PoseP[], number][]) : [])]);
  return { p: soma(p, { pit: -0.13 * pux, y: 0.07 * ring(u - so - 0.24, 14, 6) }), w: { pos: me, ry, w0: [[ant[0] - lad[0] * a, y, ant[2] - lad[2] * a], w], w1: [[ant[0] + lad[0] * a, y - (i ? 0 : 0.03), ant[2] + lad[2] * a], w] } }; };
/** `mais` = segundos que já se passaram para eles quando o plano começa */
const Fila4: React.FC<{ c: C6; cam: Cam; solta: number; boca?: number; q?: number; mais?: number }> = ({ c, cam, solta, boca, q = 760, mais = 0 }) => <>{FILA.map((d, i) => { const at = naFila(i, solta, boca); return <Ele key={i} d={d} at={(u) => at(u + mais)} c={c} cam={cam} q={q} seed={i + 3} vida={0.6} />; })}</>;

// ---------------- 4n1 · a porta emperrou ----------------
/** pendurado na maçaneta, com os dois pés na porta */
const pend: At = (u) => { const g = Math.max(0, Math.sin(u * 8.2)); return { p: soma(parado(F.forca, { pit: -0.75, cp: 0.2, np: 0.35, h0: "punho", h1: "punho" }), { pit: -0.12 * g, nr: 0.06 * Math.sin(u * 31), ny: -0.75 }), w: { pos: [MC[0] + 0.02, 0.42, 0.62 + 0.03 * g], ry: PI - 0.12, w0: [[MC[0] + 0.03, MC[1] - 0.02, MC[2] + 0.02], 1], w1: [[MC[0] - 0.03, MC[1] + 0.02, MC[2] + 0.02], 1], wf0: [[MC[0] + 0.17, 0.6, 0.03], 1], wf1: [[MC[0] - 0.17, 0.66, 0.03], 1] } }; };
const bate: At = (u) => { const b = Math.abs(Math.sin(u * 7)); return { p: soma(parado(F.panico, { cp: 0.12, m0: [-0.05, 0.25, 0.75], h0: "punho", m1: [-0.05, 0.25, 0.75], h1: "punho", ny: 0.15 }), { m0: [0, 0.1 * b, 0.12 * b], m1: [0, 0.1 * (1 - b), 0.12 * (1 - b)], cp: 0.05 * b }), w: { pos: [-0.62, 0, 0.98], ry: 1.75 } }; };
const p4n1 = (c: C6): Saida => { const { tt, t, x } = c, E = x(PAL("4.0a", "emperrou")), g = Math.max(0, Math.sin(tt * 8.2)), cam: Cam = leva(cl(tt / c.d), { p: [1.95, 0.98, 1.95], l: [0.06, 0.8, 0.3], fov: 42, roll: -0.02 }, { p: [1.72, 0.92, 1.72], l: [0.04, 0.8, 0.3], fov: 41, roll: 0.02 });
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} treme={0.5 * Math.sin(tt * 33) * (0.4 + g)} estufa={0.25 * g} vivo={null} dentro={false} janelas /><Ele d={FILA[0]} at={pend} c={c} cam={cam} q={1100} seed={3} /><Ele d={FILA[1]} at={bate} c={c} cam={cam} q={1000} seed={4} /><Poeira p={[0.1, 1.98, 0.08]} t={tt - E} s={0.09} n={9} dur={0.7} c="#ffe9c4" dir={[0, -0.12, 0.04]} /></>), { foco: [0.2, 0.9, 0.3], alvo: [0.1, 0.7, 0.3], r: 1.7, tremor: tremor(tt, [[E, 0.012]]) }); };

// ---------------- 4n2 · do lado de dentro ----------------
const TE: V3 = [0.06, 0, -0.78];
export const teoEscuro: At = (u) => { const k = Math.max(0, Math.sin(u * 8.2)); return { p: soma(seq(u, [[0, [F.susto, sentado(TEO4, { f0: [0.1, 0.62, 0.62], f1: [0.1, 0.62, 0.62] }), { cp: 0.2, sh: 0.8, np: 0.12, mo: 0.3, tears: 0.5, h0: "aberta", h1: "aberta" }]], [0.7, [F.nervoso, { ny: 0.55, gx: 0.8, tears: 0.55, np: 0.02 }], 0.14], [1.35, [F.triste, { ny: -0.1, gx: -0.1, gy: -0.5, np: 0.22, tears: 0.6 }], 0.18]]), { nr: 0.02 * Math.sin(u * 41), sh: 0.1 * k, y: 0.012 * k }), w: { pos: TE, ry: PI - 0.12, w0: [[TE[0] + 0.05, 0.24, TE[2] - 0.2], 1], w1: [[TE[0] - 0.05, 0.24, TE[2] - 0.2], 1] } }; };
const p4n2 = (c: C6): Saida => { const { tt, t } = c, k = Math.max(0, Math.sin(tt * 8.2)), pi = 0.85 + 0.15 * Math.sin(tt * 23) * Math.sin(tt * 7), cam: Cam = leva(cl(tt / c.d), { p: [0.42, 0.62, -2.35], l: [0.02, 0.5, -0.7], fov: 42 }, { p: [0.3, 0.57, -2.06], l: [0.03, 0.5, -0.7], fov: 40 });
  return foto6(cam, (<><EscuroN /><ParedeDentroN /><PortaB treme={0.5 * Math.sin(tt * 33) * (0.4 + k)} /><LuzDoVao op={0.7} pes={[-0.34, -0.16, 0.2, 0.38]} L={0.8} /><pointLight position={[TE[0], 0.36, TE[2] - 0.34]} color="#ffb84a" intensity={1.1 * pi} distance={2.2} decay={1.5} /><Ele d={TEO4} at={teoEscuro} c={c} cam={cam} q={1400} seed={2} /><Luazinha p={[TE[0], 0.29, TE[2] - 0.235]} r={[0, PI, 0.1]} s={0.17} luz={pi} /><Poeira p={[0, 1.9, -0.3]} t={(tt * 1.1) % 0.9} s={0.05} n={6} dur={0.8} c="#cfd4ff" dir={[0, -0.12, -0.03]} /></>), { hora: "noite", foco: [0, 0.5, -0.8], faixa: 0.8, boke: 1.1, alvo: [0, 0.4, -0.9], r: 1.5, dir: [0.5, 0.8, -0.9], k: 0.8, porta: 0, tremor: tremor(tt % 0.766, [[0.02, 0.006]]) }); };

// ---------------- 4n3 · a escola inteira puxou (e caiu) ----------------
const p4n3 = (c: C6): Saida => { const { tt, t, x } = c, so = x(Z("4.0b")) + 0.02, q = so + 0.36, cam: Cam = leva(cl(tt / c.d), { p: [-0.85, 0.92, 3.0], l: [1.25, 0.62, 0.55], fov: 45 }, { p: [-0.72, 0.86, 2.95], l: [1.38, 0.52, 0.6], fov: 44 }), g = tt < so ? Math.max(0, Math.sin(tt * 7.4)) : 0;
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} treme={tt < so ? 0.4 * Math.sin(tt * 33) * g : 0} estufa={0.3 * g} vivo={null} dentro={false} janelas /><Fila4 c={c} cam={cam} solta={so} />{FILA.map((_, i) => <Poeira key={i} p={[lugar(i, 0.34)[0], 0.05, lugar(i, 0.34)[2]]} t={tt - so - 0.24 - 0.045 * i} s={0.16} n={9} dur={0.5} />)}<Estalo p={[MC[0], MC[1], MC[2] + 0.1]} t={tt - so} s={0.3} cam={cam.p} c="#fff6c0" /></>), { foco: [1.2, 0.6, 0.7], alvo: [1.2, 0.5, 0.7], r: 2.4, tremor: tremor(tt, [[q, 0.022], [q + 0.1, 0.014]]) }); };

// ---------------- 4n4 · passa um urso, dormindo, e leva a porta ----------------
const GA = 0.62, PU = 0.78;
const portaEm = (u: number): V3 => { const s = ease("io", cl((u - PU - 0.06) / 0.5)); return [-1.02 * s, 0.02 * Math.abs(ring(u - PU, 20, 8)), 0.5 * ease("out", cl((u - PU) / 0.14))]; };
export const ursoPorta: At = (u) => { const a = cl(u / GA), D = portaEm(u), px = u < PU ? mix(-2.15, -0.98, a) : -0.98 + D[0], an = u < GA ? 1 : u > PU && u < PU + 0.56 ? 0.8 : 0, ph = u < PU ? a * 8.5 : 8.5 - (u - PU) * 13;
  return { p: soma(seq(u, [[0, [F.dormindo, { np: 0.2, nr: 0.12, cp: 0.08, sh: -0.3, m0: [0.12, -0.9, 0.05], h0: "punho", m1: [0.1, -0.4, 0.7], h1: "solta" }]], [GA - 0.06, [{ h1: "punho" }], 0.08], [PU, [{ cp: -0.12, pit: -0.16, np: 0.05 }], 0.14], [PU + 0.6, [{ cp: 0.06, pit: 0, np: 0.14, nr: -0.1 }], 0.18]]), passo(ph, an)), w: { pos: [px, 0, 0.72], ry: mix(1.2, 0.7, sm(PU, PU + 0.6, u)), k: K4N, w1: [[-0.6 + D[0], 0.62, 0.02 + D[2]], sm(GA - 0.22, GA, u)] } }; };
const p4n4 = (c: C6): Saida => { const { tt, t } = c, D = portaEm(tt), fora = tt > PU, cam: Cam = leva(cl(tt / c.d), { p: [-0.35, 0.86, 3.05], l: [-0.55, 0.78, 0.1], fov: 46 }, { p: [-0.65, 0.84, 2.95], l: [-0.85, 0.78, 0.1], fov: 46 }), s = ursoPorta(tt), j = solve(EU3, s.p, s.w) as J, m = palma6(j, 0).p;
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} semPorta vivo={null} dentro={false} janelas /><EscuroN />{fora ? <><BordaN /><CacosN /></> : null}<PortaSolta p={D} ry={0.05 * ring(tt - PU, 9, 4)} rz={0.03 * ring(tt - PU - 0.5, 12, 5)} /><Fila4 c={c} cam={cam} solta={0} mais={2} boca={2 + PU} q={560} /><Ele d={EU3} at={ursoPorta} c={c} cam={cam} q={1200} vida={0.3} /><Ursinho p={[m.x - 0.05, Math.max(0, m.y - 0.27), m.z + 0.04]} ry={0.4} rz={0.3 + 0.2 * Math.sin(tt * 9)} s={0.27} />
    {[-0.55, 0.55].map((x) => [0.4, 1.1, 1.8].map((y) => <Poeira key={`${x}${y}`} p={[x, y, 0.1]} t={tt - PU} s={0.17} n={10} dur={0.6} c="#ffd9b8" dir={[0, -0.08, 0.14]} />))}<Impacto k="sol" at={[0, 1.0, 0.3]} cam={cam.p} fov={cam.fov} t={tt - PU} d={0.3} op={0.7} /></>), { foco: [-0.7, 0.7, 0.5], alvo: [-0.6, 0.6, 0.6], r: 2.6, tremor: tremor(tt, [[PU, 0.03], [PU + 0.52, 0.012]]) }); };

// ---------------- 4n5 · «eu sonhei que abria» ----------------
const H5: V3 = [-2.0, 0, 0.74];
export const ursoDiz4: At = (u) => { const V = Z("4.0c") - L("4.0c", -0.1) + 0.18; return { p: soma(seq(u, [[0, [F.dormindo, { np: 0.12, nr: -0.1, cp: 0.05, m0: [0.12, -0.9, 0.05], h0: "punho", h1: "punho" }]], [0.14, [F.sorriso, { o0: 0.22, o1: 0.3, np: -0.06, nr: 0.06 }], 0.2], [V, [F.dormindo, { np: 0.26, nr: 0.16, mc: 0.55 }], 0.24]]), { rol: 0.035 * Math.sin(u * 3.0), nr: 0.04 * Math.sin(u * 2.6) }), w: { pos: H5, ry: 0.3, k: K4N, w1: [[-1.62, 0.62, 0.52], 1] } }; };
/** três sentados no chão, de boca aberta: um depois do outro */
const pasmo = (i: number, q: number): { d: Def; at: At } => { const d = [FILA[1], FILA[3], FILA[0]][i]; return { d, at: (u) => ({ p: soma(seq(u, [[0, [F.espanto, sentado(d), { cp: -0.1, mo: 0.16, m0: [0.35, -0.6, -0.3], m1: [0.35, -0.6, -0.3], h0: "aberta", h1: "aberta", np: -0.14 }]], [q + 0.13 * i, [{ mo: 1, mr: 0.95, mw: 0.62, o0: 1.35, o1: 1.35, b0: 1.1, b1: 1.1, np: -0.24, sh: 0.4 }], 0.09, "out"]]), { np: 0.05 * ring(u - q - 0.13 * i, 16, 5) }), w: { pos: [[-1.12, -0.52, 0.1][i], 0, [1.12, 0.98, 1.18][i]], ry: [-0.75, -0.9, -1.0][i] } }) }; };
const p4n5 = (c: C6): Saida => { const { tt, t, x } = c, q = x(PAL("4.0c", "abria")) + 0.1, cam: Cam = leva(cl(tt / c.d), { p: [-1.05, 0.82, 3.1], l: [-0.86, 0.7, 0.4], fov: 46 }, { p: [-1.08, 0.8, 2.95], l: [-0.88, 0.7, 0.4], fov: 46 }), s = ursoDiz4(tt), j = solve(EU3, s.p, s.w) as J, m = palma6(j, 0).p;
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} semPorta vivo={null} dentro={false} janelas /><EscuroN /><BordaN /><CacosN /><PortaSolta p={[-1.02, 0, 0.5]} rz={0.006 * Math.sin(tt * 3)} />{[0, 1, 2].map((i) => { const k = pasmo(i, q); return <Ele key={i} d={k.d} at={k.at} c={c} cam={cam} q={900} seed={i + 5} />; })}<Ele d={EU3} at={ursoDiz4} c={c} cam={cam} q={1400} vida={0.5} diz={DIZ("4.0c")} /><Ursinho p={[m.x - 0.05, Math.max(0, m.y - 0.27), m.z + 0.04]} ry={0.3} rz={0.2 + 0.08 * Math.sin(tt * 4)} s={0.27} /></>), { foco: [-1.4, 0.7, 0.8], alvo: [-1.2, 0.6, 0.7], r: 2.0 }); };

// ---------------- 4n6 · o menino era o Teo ----------------
const T6: V3 = [0.04, 0, -0.95];
export const teoVe: At = (u) => ({ p: soma(seq(u, [[0, [F.dor, sentado(TEO4, { f0: [0.1, 0.62, 0.62], f1: [0.1, 0.62, 0.62] }), { cp: 0.22, np: 0.24, sh: 0.9, tears: 0.6, line: 0, mo: 0.1, h0: "aberta", h1: "aberta" }]], [0.34, [{ o0: 0, o1: 0.55, np: 0.06, sh: 0.6 }], 0.12], [0.72, [F.espanto, { o0: 1.3, o1: 1.3, mo: 0.24, np: -0.12, cp: 0, sh: 0.2, tears: 0.5 }], 0.14], [1.15, [F.fofo, { mo: 0.3, mc: 0.9, mw: 0.6, tears: 0.55, np: -0.16, b0: 0.7, b1: 0.7 }], 0.16]]), { y: 0.03 * ring(u - 0.74, 14, 5) }), w: { pos: T6, ry: 0.06, w0: [[T6[0] - 0.05, 0.25, T6[2] + 0.2], 1], w1: [[T6[0] + 0.05, 0.25, T6[2] + 0.2], 1] } });
const p4n6 = (c: C6): Saida => { const { tt, t } = c, cam: Cam = leva(cl(tt / c.d), { p: [0.2, 0.72, 1.25], l: [0.03, 0.5, -0.95], fov: 38 }, { p: [0.12, 0.64, 0.75], l: [0.03, 0.49, -0.95], fov: 35 });
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} semPorta vivo={null} dentro={false} /><EscuroN /><BordaN /><Ele d={TEO4} at={teoVe} c={c} cam={cam} q={1536} seed={2} /><Luazinha p={[T6[0], 0.3, T6[2] + 0.235]} r={[0, 0, -0.1]} s={0.17} luz={1} /><Poeira p={[0, 1.7, -0.4]} t={tt + 0.15} s={0.1} n={10} dur={1.5} c="#ffe9c4" dir={[0, -0.14, 0]} /></>), { foco: [0, 0.5, -0.9], faixa: 0.9, alvo: [0, 0.4, -0.8], r: 1.4 }); };

// ---------------- 4n7 · o melhor amigo ----------------
const andaX = (u: number) => 3.2 + 1.05 * u, desvia = (u: number) => kf(u, [[0, 1.3], [0.55, 1.02], [1.05, 1.42], [2.4, 1.36]]);
export const ursoVai: At = (u) => ({ p: soma(parado(F.dormindo, { np: 0.22, cp: 0.08, sh: -0.3, m0: [0.14, -0.9, 0.05], h0: "solta", m1: [0.12, -0.9, 0.05], h1: "punho", mc: 0.4 }), { ...passo(u * 9.5, 1), nr: 0.12 * Math.sin(u * 4.7) + 0.22 * ring(u - 0.72, 7, 3), ny: 0.1 * Math.sin(u * 2.2) }), w: { pos: [andaX(u), 0, desvia(u)], ry: PI / 2 + kf(u, [[0, 0.3], [0.5, 0.32], [0.95, -0.3], [1.3, 0]]), k: K4N } });
/** o ombro dele do lado do Teo, no mundo */
const ombroU = (u: number): V3 => { const s = ursoVai(u), j = solve(EU3, s.p, s.w) as J, q = j.sho[1].clone().applyMatrix4(j.root); return [q.x + 0.02, q.y + 0.05, q.z]; };
export const teoGuia = (me: number): At => (u) => { const z = Math.max(1.78, desvia(u) + 0.42); return { p: soma(seq(u, [[0, [F.esperanca, { ny: 0.6, gx: 0.6, m0: [0.05, -0.35, 0.6], h0: "aberta", h1: "aberta", np: 0.02 }]], [0.5, [F.susto, { sweat: 0, ny: 0.7, mo: 0.4 }], 0.08], [0.8, [F.sorriso, { ny: 0.35, gx: 0.3 }], 0.16], [me, [F.alegre, { ny: 0.06, gx: 0, np: -0.12, nr: 0.14 }], 0.14]]), passo(u * 9.5 + PI, 1)), w: { pos: [andaX(u) + 0.02, 0, z], ry: PI / 2, w1: [ombroU(u), sm(0.42, 0.62, u)] } }; };
const p4n7 = (c: C6): Saida => { const { tt, t, x } = c, te = teoGuia(x(PAL("4.0d", "melhor"))), X = andaX(tt), cam: Cam = { p: [X + 2.35 - 0.12 * tt, 0.86, 1.95], l: [X - 0.2, 0.68, 1.58], fov: 43 }, s = ursoVai(tt), m = palma6(solve(EU3, s.p, s.w) as J, 1).p, st = te(tt), mt = palma6(solve(TEO4, st.p, st.w) as J, 0).p;
  return cor(cam, (<><CorredorBanho t={t} cam={cam.p} semPorta vivo={null} dentro={false} janelas /><EscuroN /><BordaN /><PortaSolta p={[-1.02, 0, 0.5]} /><Fila4 c={c} cam={cam} solta={0} mais={6} boca={1} q={420} /><Ele d={EU3} at={ursoVai} c={c} cam={cam} q={1200} vida={0.4} /><Ursinho p={[m.x, Math.max(0, m.y - 0.27), m.z - 0.04]} ry={PI / 2} rz={0.25 * Math.sin(tt * 9)} s={0.27} /><Ele d={TEO4} at={te} c={c} cam={cam} q={1300} seed={2} /><Luazinha p={[mt.x + 0.04, mt.y + 0.07, mt.z]} r={[0, PI / 2, 0.1]} s={0.17} luz={0.8} /></>), { foco: [X, 0.6, 1.55], faixa: 1.3, boke: 1.2, alvo: [X, 0.5, 1.5], r: 1.8 }); };

export const C04N: Plano6[] = [pl("4n1", L("4.0a"), p4n1), pl("4n2", PAL("4.0a", "com") - 0.08, p4n2), pl("4n3", L("4.0b", -0.1), p4n3), pl("4n4", Z("4.0b") + 0.42, p4n4), pl("4n5", L("4.0c", -0.1), p4n5), pl("4n6", L("4.0d", -0.12), p4n6), pl("4n7", PAL("4.0d", "Ele") - 0.12, p4n7)];
