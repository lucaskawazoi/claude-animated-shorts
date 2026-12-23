// TP2 · cena 1 (4,90 a 29,29 s): o bebê na prova de matemática. A turma olha para −z; quase tudo se vê da lousa para a turma (câmera em −z: +x do mundo = ESQUERDA da tela).
// A folha fica com a frente para a câmera e de cabeça para baixo para ele: é a mesma folha que o Gil larga em pé e que tomba em cima da mesa.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano } from "../v4/palco";
import { PI, V3, cl, ease, kf, mix, ns, sm, win } from "../v4/num";
import { Def, F, Pose, PoseP, P, World, naCabeca, seq, solve, viva } from "../v4/cena-util";
import { GEO, Placa, TM } from "../v4/malha";
import { TEO } from "../v4/elenco";
import { GIL8 as GILD, naMao } from "../v4/coisas-l1";
import { Carteira, Lampada, Lapis, Sala, TAB, aluno, senta } from "../v4/lugar-sala";
import { AT, Gil, S, V, W, both } from "../v4/l1-util";
import { luzSala } from "../v4/cena09";
import { Estalo, NaLente, Riscos, tremor } from "../v4/efeitos";
import { Halo } from "../v4/coisas";
import { BEBE, Bebe } from "./gente";
import { Baba } from "./coisas";
import { CadeiraVazada, FioBaba, FolhaP, FolhaZero, FraldaFofa, Mosca, PilhaLivros, Pingo, RelogioVolta, Splash, Teto, ZERO, solT } from "./coisas-c01";

// ---------------- lugares ----------------
/** a sala desta cena: 3 fileiras de 5, mais juntas que as da v4; o bebê no meio da primeira, o Teo ao lado */
export const LG = (i: number): [number, number] => [((i % 5) - 2) * 1.25, -0.9 + Math.floor(i / 5) * 1.5];
export const EU = 2, T3 = 3, TX = LG(T3)[0], TAMPO = 0.679, ZB = -1.0, Y0 = 0.45;
const PO: Partial<World> = { pl0: [-0.79, -0.51, 0.34], pl1: [0.79, -0.51, 0.34] };
/** o bebê em cima dos livros, mãos no tampo */
const noBanco = (o: Partial<World> = {}, y = Y0, z = ZB): World => ({ pos: [0, y, z], ry: PI, w0: [[0.12, TAMPO + 0.03, z - 0.2], 1], w1: [[-0.12, TAMPO + 0.03, z - 0.2], 1], ...PO, ...o });
const PES: PoseP = { f0: [0.3, 0.35, 0.8], f1: [0.3, 0.35, 0.8] };
/** lugar do Teo sentado */
const teoW = (c: Ctx, o: Partial<World> = {}): World => ({ ...senta(TX, -0.9, PI, { t: c.t, i: 3, y: -0.03 }), ...o });
/** junta calculada com a mesma vida que o boneco desenha */
const junta = (d: Def, at: AT, c: Ctx, seed = 0, vida = 1) => { const s = at(c.tt), p = viva(s.p, c.t, seed, vida); return solve(d, p, s.w); };
const labio = (d: Def, j: ReturnType<typeof solve>, x = 0, y = 0): V3 => naCabeca(d, j, [x, -d.face.my - y, 0.435]);
/** folha deitada no tampo, de frente para a câmera da lousa */
const DEITADA: V3 = [PI / 2, PI, 0];
const Posto: React.FC<{ bal?: number }> = ({ bal }) => (<><CadeiraVazada p={[0, 0, -0.98]} /><PilhaLivros p={[0, 0, -1.0]} bal={bal} /><Carteira p={[0, 0, -0.9]} i={EU} semCadeira vazia raio /></>);
/** quem escreve: cabeça na folha, a mão do lápis correndo */
const escreve = (i: number, s: number): PoseP => { const a = s * (8 + (i % 4)) + i * 1.7; return P([F.neutro, F.sorriso, F.tedio, F.neutro, F.desconfia][i % 5], { np: 0.4 + 0.05 * Math.sin(s * 1.3 + i), cp: 0.2, nr: 0.08 * Math.sin(i * 2.1), o0: 0.62, o1: 0.62, gy: -0.7, m0: [-0.08, -0.17, 0.8], h0: "solta", m1: [-0.1 + 0.05 * Math.sin(a), -0.15 + 0.012 * Math.sin(a * 2.3), 0.8], h1: "pinca" }); };
const LapisMao = <Lapis p={[0, 0.17, -0.06]} r={[-1.15, 0, 0.25]} s={1.5} c="#ffc93c" />;
/** a turma nas carteiras com a prova na frente */
const Classe: React.FC<{ c: Ctx; cam: Cam; sem?: number[]; at?: (i: number, s: number) => PoseP; q?: number; lod?: number; semTeo?: boolean }> = ({ c, cam, sem = [], at = escreve, q = 384, lod = 1, semTeo }) => (<>{Array.from({ length: 15 }, (_, i) => { if (sem.includes(i) || i === EU || (semTeo && i === T3)) return null; const [x, z] = LG(i), eu = i === T3; return <group key={i}><Carteira p={[x, 0, z]} i={i} vazia /><FolhaP p={[x - 0.02, TAMPO, z - 0.45]} r={eu ? DEITADA : [-PI / 2, 0, 0.1 * Math.sin(i * 3)]} s={eu ? 0.44 : 0.36} />
  <V c={c} d={eu ? TEO : aluno(i)} cam={cam.p} q={eu ? 640 : q} lod={eu ? 0 : lod} seed={i * 1.7 + 1} mao1={LapisMao} at={(s) => ({ p: seq(s, [[0, at(i, s)]]), w: senta(x, z, PI, { t: c.t, i, y: eu ? -0.03 : 0.14 }) })} /></group>; })}</>);
/** o fundo desta cena: a sala vista da lousa, com o relógio que anda para trás */
const Fundo: React.FC<{ c: Ctx }> = ({ c }) => <><Sala t={c.t} semFrente semMesa semTeto /><Teto /><RelogioVolta p={[1.62, 2.42, 4.42]} t={c.t} s={1.35} /></>;
const luz = (alvo: V3, r: number) => luzSala(alvo, r, "turma");

// ---------------- 1.1 o silêncio, e um bebê no meio ----------------
const p11 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [-0.28, 1.62 - 0.05 * t, -4.02 + 0.16 * t], l: [0.02, 1.02, -0.4], fov: 40 }, bal = 0.05 * Math.sin(t * 2.6);
  return S(cam, <><Fundo c={c} /><Posto />
    <Classe c={c} cam={cam} at={(i, s) => i === 1 ? seq(s, [[0, escreve(i, s)], [0.3, P(F.neutro, { np: 0.05, ny: -0.75, gx: -0.7, cp: 0.05, gy: 0, m1: [-0.1, -0.15, 0.8] }), 0.14], [0.62, P(F.tedio, { np: 0.38, ny: 0, gx: 0, cp: 0.2, gy: -0.7 }), 0.14], [0.86, P(F.espanto, { np: -0.02, ny: -0.8, gx: -0.7, gy: 0, sh: 0.4 }), 0.08]]) : i === T3 ? P(escreve(i, s), { ny: 0 }) : escreve(i, s)} />
    <Bebe c={c} cam={cam.p} q={900} seed={2} at={(s) => ({ p: seq(s, [[0, [F.neutro, PES, { np: -0.02, o0: 1.12, o1: 1.12, ny: 0.22, gx: 0.5, mw: 0.3 }]], [0.42, [{ ny: -0.24, gx: -0.5 }], 0.16], [0.86, [F.fofo, { ny: 0, gx: 0, np: 0.02, nr: 0.14 }], 0.16]]), w: noBanco() })} />
    <NaLente cam={cam} d={0.62}><group position={[-1.56, -0.95, 0]} rotation={[0, 0, 0.1 * bal]}><TM geo={GEO.sph} c="#ff5d55" p={[0, 0, 0]} s={0.62} /><TM geo={GEO.capo} c="#8a5636" p={[0.02, 0.36, 0]} r={[0, 0, -0.2]} s={[0.05, 0.12, 0.05]} /><TM geo={GEO.sph} c="#5cc46a" p={[0.15, 0.4, 0]} r={[0, 0, 0.5]} s={[0.26, 0.09, 0.14]} /></group></NaLente></>,
    { luz: luz([0, 0.8, -0.4], 4.2), foco: [0, 1.05, -1.2], faixa: 1.5, boke: 2.2, ao: 0.3 }); };

// ---------------- 1.2 por trás: a fralda, os livros e o lápis maior que o braço ----------------
const p12 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.86 - 0.05 * t, 0.6 + 0.1 * sm(0.3, 1.1, t), 0.34], l: [0.1, 0.8 + 0.11 * sm(0.3, 1.1, t), -1.02], fov: 46 };
  const tomba = kf(t, [[0, 0.12], [0.3, -0.14, "io"], [0.62, 0.34, "io"], [0.86, 0.95, "in"], [1.4, 1.02, "out"]]), mx = kf(t, [[0, 0.24], [0.62, 0.27], [0.86, 0.34, "in"], [1.4, 0.35]]), my = kf(t, [[0, 0.86], [0.2, 0.92, "out"], [0.62, 0.88], [0.86, 0.78, "in"]]);
  const at: AT = (s) => ({ p: seq(s, [[0, [F.determinado, PES, { np: 0.05, ny: -0.34, cr: 0, sq: -0.14, h0: "punho" }]], [0.1, [{ sq: 0.05 }], 0.1, "out"], [0.22, [{ sq: 0 }], 0.14], [0.6, [F.nervoso, { ny: -0.6, rol: -0.05, sweat: 0 }], 0.14], [0.84, [F.susto, { rol: -0.3, cr: -0.2, nr: -0.24, ny: -0.75, f0: [0.6, 0.75, 0.9], f1: [0.5, 0.5, 1.1], sweat: 0 }], 0.14], [1.1, [F.vergonha, { rol: -0.2, ny: -0.8 }], 0.2]]), w: noBanco({ w0: [[mx, my, -1.14], 1] }) }), j = junta(BEBE, at, c, 2), m = naMao(j, 0, 0.09), pv = j.pel.clone().applyMatrix4(j.root);
  return S(cam, <><Sala t={c.t} semFundo semTeto extra={(g) => { const x = g as unknown as CanvasRenderingContext2D; x.strokeStyle = "#ffffff"; x.lineWidth = 0.05; x.lineCap = "round"; x.beginPath(); x.arc(-0.55, -0.1, 0.5, 0, 7); x.stroke(); x.strokeStyle = "#ffe06a"; x.beginPath(); x.moveTo(-0.55, -0.1); x.lineTo(-0.55, -0.44); x.moveTo(-0.55, -0.1); x.lineTo(-0.31, 0.02); x.stroke(); }} /><Teto />
    <Posto bal={0.4 * Math.sin(t * 12) * win(t, 0.8, 1.3, 0.1)} /><Classe c={c} cam={cam} sem={[0, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]} />
    <Bebe c={c} cam={cam.p} q={640} seed={2} at={at} /><FraldaFofa p={[pv.x, pv.y + 0.012, pv.z + 0.01]} r={[0.05, PI, kf(t, [[0.8, 0], [0.98, 0.22, "out"], [1.3, 0.14]])]} sq={0.35 * Math.exp(-t * 7) * Math.cos(t * 26) + 0.12 * win(t, 0.96, 1.2, 0.08)} />
    <Lapis p={m} r={[0.1, 0, -tomba]} s={2.1} c="#ffc93c" /></>,
    { luz: luzSala([0, 0.6, -1], 2.4, [-0.35, 0.8, 0.9]), foco: [0, 0.7, -1.0], faixa: 0.9, boke: 2.0, ao: 0.2 }); };

// ---------------- 1.3 a folha do tamanho de um lençol ----------------
const lencol = (t: number, k = 1): ((x: number, y: number) => V3) => (x, y) => { const v = 0.5 - y; return [k * 0.02 * v * Math.sin(t * 6 + y * 5), 0, k * (0.075 * v * Math.sin(t * 7.5 - v * 6 + x * 3) + 0.03 * Math.sin(x * 9 + t * 4) * v)]; };
const p13 = (c: Ctx) => { const t = c.tt, gx = 0.66, cam: Cam = { p: [-0.06, 1.02, 0.78], l: [0.46, 1.17 + 0.03 * t, -1.6], fov: 40 };
  const y = kf(t, [[-0.1, 1.0], [0.26, 1.27, "out"], [0.46, 1.29], [0.96, 1.13, "io"], [1.3, 1.11]]), z = kf(t, [[0, -1.72], [0.5, -1.6], [1, -1.5]]);
  const at: AT = (s) => ({ p: seq(s, [[0, [F.neutro, { np: 0.06, gy: -0.5, ny: -0.3, o0: 0.9, o1: 0.9 }]], [0.5, [{ np: 0.3, cp: 0.12, o0: 0.75, o1: 0.75, gy: -0.7, gx: -0.5, ny: -0.42 }], 0.3, "io"]]), w: { ...W(gx + 0.02, -1.9, -0.12), w0: [[gx - 0.3, y - 0.03, z - 0.02], 1], w1: [[gx + 0.3, y - 0.03, z - 0.02], 1], pl0: [-0.9, -0.3, 0.2], pl1: [0.9, -0.3, 0.2] } });
  return S(cam, <><Sala t={c.t} semFundo semMesa semTeto /><Teto /><Posto /><Classe c={c} cam={cam} sem={[0, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]} semTeo />
    <Bebe c={c} cam={cam.p} q={640} seed={2} at={(s) => ({ p: seq(s, [[0, [F.espanto, PES, { np: -0.05, ny: 0.3 }]], [0.2, [{ np: -0.42, ny: 0.8, cp: -0.08 }], 0.2], [0.8, [{ np: -0.2, nr: 0.05 }], 0.4, "io"]]), w: noBanco() })} />
    <Gil c={c} cam={cam.p} q={1000} seed={4} at={at} />
    <FolhaP p={[gx, y - 0.41, z + 0.03]} r={[0, PI, 0]} s={0.84} onda={lencol(t, 1.0)} /></>,
    { luz: luzSala([0.3, 1, -1.5], 2.4, [-0.4, 0.8, 0.85]), foco: [0.6, 1.4, -1.75], faixa: 1.4, boke: 1.8, ao: 0.22 }); };

// ---------------- 1.4 desce, e ele some: sobra o topete ----------------
const p14 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0, 1.06, -2.62], l: [0, 1.06, -1.0], fov: 35 };
  const cy = kf(t, [[-0.1, 1.75], [0.62, 0.975, "io"], [0.74, 0.945, "out"], [0.9, 0.965, "io"]]), fica = sm(0.5, 0.95, t);
  return S(cam, <><Fundo c={c} /><Posto /><Classe c={c} cam={cam} />
    <Bebe c={c} cam={cam.p} q={900} seed={1} molas={{ g: 0.6 }} at={(s) => ({ p: seq(s, [[0, [F.espanto, PES, { np: -0.24, gy: 1, mo: 0.22 }]], [0.18, [{ np: 0.12, gy: -1 }], 0.42, "io"], [0.8, [{ ny: 0.9, np: 0, gy: 0 }], 0.12, "out"], [1.08, [{ ny: -0.9 }], 0.16, "out"], [1.34, [{ ny: 0, nk: 0.06 }], 0.1]]), w: noBanco() })} />
    <FolhaP p={[0.015 * Math.sin(t * 7) * (1 - fica), cy, -1.63]} r={[0, PI, 0.05 * Math.sin(t * 6 + 1) * (1 - fica)]} s={0.6} onda={(x, y) => { const a = lencol(t, 1.5 * (1 - fica) + 0.12)(x, y); return [a[0], a[1], a[2] + 0.05 * fica * Math.sin(PI * (0.5 - y))]; }} /></>,
    { luz: luz([0, 1, -1.2], 2.2), foco: [0, 1.1, -1.5], faixa: 1.1, boke: 2.2, ao: 0.22 }); };

// ---------------- 1.5 as dez continhas, e o sol nasce atrás da folha ----------------
const p15 = (c: Ctx) => { const t = c.tt, FY = 0.98, z0 = -1.5, y10 = FY + 0.6 * (0.35 - 0.765), y1 = FY + 0.6 * 0.35;
  const y = kf(t, [[0, y10], [0.12, y10 + 0.01, "lin"], [1.3, y1, "io"], [1.55, y1 + 0.02, "lin"], [2.1, 1.47, "io"]]), d = kf(t, [[0, 0.36], [1.3, 0.38, "lin"], [2.05, 1.6, "io"], [3.4, 1.5, "lin"]]), x = kf(t, [[0, 0.085], [1.45, 0.085], [2.1, 0, "io"]]);
  const cam: Cam = { p: [x, y, z0 - d], l: [x, y, z0], fov: 34 };
  const sobe = kf(t, [[1.35, 0.36], [1.8, 0.79, "back"], [2.14, 0.8], [2.42, 0.93, "back"]]), bate = [1.8, 2.42];
  const topo = FY + 0.3;
  return S(cam, <><Fundo c={c} /><Classe c={c} cam={cam} /><Carteira p={[0, 0, -0.9]} i={EU} semCadeira vazia raio />
    <Placa t={solT()} p={[0, sobe + 0.6, -0.6]} s={2.6 * sm(1.6, 2.1, t)} cam={cam.p} rot={t * 0.35} op={0.7 * sm(1.6, 2.0, t)} o={-1} />
    <Bebe c={c} cam={cam.p} q={1100} seed={4} at={(s) => ({ p: seq(s, [[0, [F.espanto, PES, { np: 0.05, gy: -0.4, mo: 0, mw: 0.22, es: 1.12 }]], [2.0, [{ gy: -1, gx: 0.5, np: 0.1 }], 0.1], [2.2, [{ gx: -0.5 }], 0.12], [2.46, [F.nervoso, { gy: 0, gx: 0, np: 0, o0: 1.28, o1: 1.28, es: 1.12, sweat: 0.9, mw: 0.4 }], 0.12]]), w: noBanco({ w0: [[0.185, topo - 0.03, z0 + 0.05], 1], w1: [[-0.185, topo - 0.03, z0 + 0.05], 1], al0: 1.5, al1: 1.5 }, sobe, -1.17) })} />
    <FolhaP p={[0, FY, z0]} r={[0, PI, 0.012 * bate.reduce((a, b) => a + (t > b ? Math.exp(-(t - b) * 9) * Math.sin((t - b) * 40) : 0), 0)]} s={0.6} onda={(_, y) => 0.012 * Math.sin(PI * (0.5 - y))} /></>,
    { luz: luz([0, 1.1, -1.3], 1.9), foco: [x, t < 1.6 ? y : 1.4, t < 1.6 ? z0 : mix(z0, -1.4, sm(1.6, 2, t))], faixa: 0.5, boke: 2.4, ao: 0.12 }); };

// ---------------- 1.6 «Você olha para a folha.» ----------------
/** a folha da questão 1 bem debaixo do queixo dele */
export const FZ = -1.4, FX = -0.1, FS = 0.46, Q1: V3 = [FX + 0.28 * FS, TAMPO + 0.003, FZ + 0.35 * FS];
const p16 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.2, 1.12 - 0.02 * t, -2.62 + 0.06 * t], l: [0.0, 1.06, -1.05], fov: 34 }, a = kf(t, [[-0.04, 0.12], [0.22, 1, "in"], [0.3, 0.94, "out"], [0.38, 1, "in"]]), th = (a * PI) / 2, hb: V3 = [FX, TAMPO, FZ - FS / 2];
  const tapa = win(t, 0.98, 1.1, 0.05) + win(t, 1.2, 1.32, 0.05);
  return S(cam, <><Fundo c={c} /><Posto /><Classe c={c} cam={cam} />
    <Bebe c={c} cam={cam.p} q={1200} seed={1} at={(s) => ({ p: seq(s, [[0, [F.espanto, PES, { np: 0 }]], [0.2, [F.neutro, { o0: 0, o1: 0, np: -0.12 }], 0.06], [0.42, [F.desconfia, { np: 0.36, cp: 0.16, gy: -0.9, o0: 0.86, o1: 0.92, mw: 0.28 }], 0.16], [0.78, [{ nr: 0.3, gx: 0.5 }], 0.16], [1.0, [F.espanto, { nr: 0.2, np: 0.34, gy: -1, gx: 0, mo: 0.1, mw: 0.25 }], 0.12], [1.36, [F.neutro, { np: 0.1, nr: 0, gy: 0.9, o0: 1.15, o1: 1.15, mw: 0.28 }], 0.14]]), w: noBanco({ w0: [[0.13, TAMPO + 0.035 + 0.09 * tapa, -1.22], 1] }) })} />
    <FolhaP p={[hb[0], hb[1] + (FS / 2) * Math.cos(th), hb[2] + (FS / 2) * Math.sin(th)]} r={[th, PI, 0]} s={FS} onda={(x, y) => 0.05 * (1 - sm(0.2, 0.6, t)) * Math.sin(PI * (0.5 - y)) + 0.02 * tapa * Math.exp(-((x + 0.1) ** 2 + (y - 0.2) ** 2) * 30)} /></>,
    { luz: luz([0, 1, -1.2], 1.9), foco: [0, 1.02, -1.25], faixa: 0.8, boke: 2.3, ao: 0.16, tremor: tremor(t, [[0.22, 0.012]]) }); };

// ---------------- 1.7 «Olha para ele.» o Gil do tamanho de um prédio ----------------
const p17 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.17, 0.8, -1.36], l: [0.0, 1.57 + 0.03 * t, -2.42], fov: 46, roll: 0.04 };
  return S(cam, <><Sala t={c.t} semFundo semMesa semTeto /><Teto />
    <Gil c={c} cam={cam.p} q={1400} seed={9} vida={0.35} cab={{ tufos: [0.15, 0.1] }} at={(s) => ({ p: seq(s, [[0, [F.neutro, { m0: [0.05, -0.7, -0.5], m1: [0.05, -0.7, -0.5], np: 0.1, gy: -0.2, cp: 0.05, o0: 0.8, o1: 0.8 }]], [0.16, [F.tedio, { np: 0.5, cp: 0.24, gy: -0.6, o0: 0.7, o1: 0.7, bags: 0 }], 0.3, "io"], [0.62, [{ b1: 0.75, a1: -0.2, b0: -0.15 }], 0.12]]), w: W(0, -2.42, 0.03, undefined, TAB) })} /></>,
    { luz: luzSala([0, 1.4, -2.4], 2.0, [-0.5, 0.7, 0.75]), foco: [0, 1.7, -2.2], faixa: 0.9, boke: 1.6, ao: 0.2 }); };
// ---------------- 1.8 ele, visto lá de cima ----------------
const p18 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.0, 1.78, -2.3], l: [0, 1.03, -1.0], fov: 33 };
  const at: AT = (s) => ({ p: seq(s, [[0, [F.fofo, PES, { np: -0.42, gy: 0.5, tears: 0, cp: -0.08 }]], [0.34, [{ nr: 0.2, mc: 0.9, mw: 0.42 }], 0.18], [0.58, [F.fofo, { mo: 0.16, mw: 0.34, mc: 0.6, tears: 0, nr: 0.12 }], 0.1]]), w: noBanco() }), j = junta(BEBE, at, c, 6), a = labio(BEBE, j, 0.03, 0.03), L = 0.03 * sm(0.55, 0.8, t);
  return S(cam, <><Fundo c={c} /><Posto /><Classe c={c} cam={cam} /><FolhaP p={[FX, TAMPO, FZ]} r={DEITADA} s={FS} />
    <Bebe c={c} cam={cam.p} q={1200} seed={6} at={at} />{L > 0.002 ? <FioBaba a={a} b={[a[0], a[1] - L, a[2] - 0.004]} r={0.006 + 0.2 * L} t={c.t} /> : null}</>,
    { luz: luz([0, 1, -1.2], 1.9), foco: [0, 1.1, -1.25], faixa: 0.7, boke: 2.2, ao: 0.16 }); };

// ---------------- 1.9 A BABA ----------------
/** a gota: quanto o fio já desceu (0..1 do lábio até a folha) */
export const CAI = 1.62;
const desce = (t: number) => kf(t, [[0, 0.1], [0.3, 0.2, "out"], [0.84, 0.62, "io"], [1.02, 0.44, "io"], [1.34, 0.76, "io"], [1.46, 0.7, "io"], [CAI, 1, "in"]]);
/** a plateia: quem sai da carteira para ver. [aluno, x, z, altura da cabeça no fim, atraso] */
const PLATEIA: [number, number, number, number, number][] = [[6, 0.74, -0.06, 0.86, 0.02], [8, -0.74, -0.04, 0.84, 0.07], [5, 1.24, 0.3, 0.98, 0.12], [9, -1.24, 0.28, 1.0, 0.04], [11, 0.74, 0.62, 1.2, 0.1], [13, -0.72, 0.6, 1.22, 0.16], [10, 1.5, 0.95, 1.22, 0.08], [14, -1.5, 0.95, 1.2, 0.13], [7, 0.02, 0.5, 1.42, 0.05]];
const Plateia: React.FC<{ c: Ctx; cam: Cam; q?: number }> = ({ c, cam, q = 640 }) => (<>{PLATEIA.map(([i, x, z, hy, a]) => <V key={i} c={c} d={aluno(i)} cam={cam.p} q={q} lod={1} seed={i * 2.3 + 1} at={(s) => { const u = desce(Math.max(0, s - a)), la = x < 0 ? -1 : 1, post = sm(CAI + 0.02, CAI + 0.16, s - a * 0.4), k = mix(cl(u * 1.05), 0.62, post), p = seq(s, [[0, [i % 2 ? F.espanto : F.susto, { shk: 0, sweat: 0, mo: 0.08 + 0.34 * u, mr: 1, mc: 0, mw: 0.42, o0: 1.2, o1: 1.2, gx: la * 0.7, gy: -0.2 - 0.6 * u, cp: 0.1 + 0.3 * k, np: 0.02 + 0.12 * k, cr: la * 0.3 * k, nr: la * 0.34 * k, ny: la * 0.42, ag: 0.05 + 0.2 * k, m0: [0.1, -0.5, 0.5], m1: [0.1, -0.5, 0.5], h0: "aberta", h1: "aberta" }], 0], [CAI + 0.04 + a * 0.3, [F.alegre, { gy: -0.6 }], 0.12]]), d = aluno(i), w = W(x, z, PI), h = solve(d, p, w).head.clone().applyMatrix4(solve(d, p, w).root).y; return { p, w: { ...w, pos: [x, (hy - h) * k, z] } }; }} />)}</>);
const p19 = (c: Ctx) => { const t = c.tt, u = desce(t), foi = t >= CAI, IN = 0.24, th = PI / 2 - IN, fx = -0.15, hz = FZ - FS / 2, q1: V3 = [fx + 0.28 * FS, TAMPO + 0.85 * FS * Math.cos(th) + 0.004, hz + 0.85 * FS * Math.sin(th)];
  const at: AT = (s) => ({ p: seq(s, [[0, [F.fofo, PES, { np: 0.06, cp: 0.12, mo: 0.14, mw: 0.32, mc: 0.5, gy: -0.5, tears: 0 }]], [0.3, [F.vesgo, { np: 0.16, cp: 0.24, gy: -0.8, mo: 0.16, mw: 0.32, mr: 0.6 }], 0.3, "io"], [0.86, [{ np: 0.1, b0: 1, b1: 1 }], 0.16], [1.06, [{ np: 0.18 }], 0.26, "io"], [CAI, [F.fofo, { np: 0.06, mo: 0, mc: 0.9, mw: 0.42, gy: -0.6, tears: 0 }], 0.12]]), w: noBanco({ w0: [[0.19, TAMPO + 0.03, -1.27], 1], w1: [[-0.2, TAMPO + 0.03, -1.27], 1], al0: 1.35, al1: 1.35 }, Y0 + 0.13, -1.02) });
  const j = junta(BEBE, at, c, 10, 0.4), a = labio(BEBE, j, 0.0, 0.035), r = mix(0.013, 0.028, sm(0, 1.2, t)), chao = q1[1] + r * 0.9, b: V3 = [mix(a[0], q1[0], sm(0.1, 1.3, t)) + 0.006 * Math.sin(t * 5.2) * (1 - u), mix(a[1] - 0.014, chao, u), mix(a[2] - 0.006, q1[2], sm(0.2, 1.4, t))];
  const cam: Cam = { p: [mix(0.14, 0.06, sm(0, 1.4, t)), kf(t, [[0, 1.26], [1.45, 0.985, "io"]]), kf(t, [[0, -2.62], [1.45, -1.94, "io"], [2.1, -1.91, "lin"]])], l: [mix(0, q1[0], sm(0, 1.4, t)), kf(t, [[0, 1.2], [1.45, 0.862, "io"], [CAI, 0.85], [CAI + 0.2, 0.858, "out"]]), -1.24], fov: 34 };
  return S(cam, <><Fundo c={c} /><Posto /><Plateia c={c} cam={cam} />{[5, 6, 8, 9, 10, 11, 12, 13, 14].map((i) => <Carteira key={i} p={[LG(i)[0], 0, LG(i)[1] + 0.9]} i={i} semCadeira />)}
    <FolhaP p={[fx, TAMPO + (FS / 2) * Math.cos(th) + 0.002, hz + (FS / 2) * Math.sin(th)]} r={[th, PI, 0]} s={FS} onda={(x, y) => foi ? 0.05 * Math.exp(-(t - CAI) * 8) * Math.sin((t - CAI) * 50) * Math.exp(-((x + 0.28) ** 2 + (y - 0.35) ** 2) * 14) : 0} />
    <group position={q1} rotation={[-IN, 0, 0]}><Baba p={[0, 0, 0]} u={foi ? ease("elas", (t - CAI) / 0.5) : 0} s={0.036} /><Splash p={[0, 0.006, 0]} u={t - CAI} s={0.034} n={11} /></group>
    <Bebe c={c} cam={cam.p} q={1400} seed={10} vida={0.4} at={at} />
    <FioBaba a={a} b={b} r={r} t={c.t} fino={mix(0.005, 0.0021, u)} treme={0.0008 + 0.0024 * sm(1.0, 1.5, t)} corta={foi ? cl((t - CAI) / 0.16) : 0} /></>,
    { luz: luz([0, 0.9, -1.1], 2.2), foco: foi ? q1 : b, faixa: mix(0.6, 0.34, sm(0.4, 1.4, t)), boke: 1.5, ao: 0.1, tremor: tremor(t, [[CAI, 0.02]]) }); };

// ---------------- 1.10 «nem pisca», e a mosca ----------------
const GZ = -2.42, GY = 1.78;
const p110 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.06, GY - 0.05, -1.02 - 0.03 * t], l: [0, GY - 0.03, GZ], fov: 33 }, at: AT = () => ({ p: seq(1, [[0, [F.neutro, { np: 0.1, m0: [0.05, -0.7, -0.5], m1: [0.05, -0.7, -0.5], o0: 0.86, o1: 0.86, gy: -0.12, mc: -0.12, mw: 0.42 }]]]), w: W(0, GZ, 0, undefined, TAB) });
  const j = solve(GILD, at(0).p, at(0).w), nariz = naCabeca(GILD, j, [0.012, -0.085, 0.5]), sai = 1.04, fl = kf(t, [[0.08, 0], [0.46, 1, "io"]]), v = cl((t - sai) / 0.42), em: V3 = t < 0.46 ? [mix(0.62, nariz[0], fl) + 0.05 * Math.sin(t * 26) * (1 - fl), mix(GY + 0.3, nariz[1] + 0.022, fl) + 0.05 * Math.cos(t * 21) * (1 - fl), mix(-1.8, nariz[2] + 0.01, fl)] : t < sai ? [nariz[0] + 0.004 * Math.sin(Math.floor(t * 8) * 2.1), nariz[1] + 0.022, nariz[2] + 0.01] : [nariz[0] - 0.75 * v, nariz[1] + 0.42 * v - 0.2 * v * v, nariz[2] + 0.25 * v];
  return S(cam, <><Sala t={c.t} semFundo semMesa semTeto /><Teto /><Gil c={c} cam={cam.p} q={1500} seed={9} vida={0} semMola at={at} cab={{ abre: 0.5 * win(t, 0.78, 0.98, 0.08) + 1.15 * win(t, sai - 0.03, sai + 0.16, 0.04), vib: 0.5 * win(t, 0.6, 1.0, 0.1), sobe: 0.5 * win(t, sai - 0.03, sai + 0.16, 0.04) }} />
    <Mosca p={em} r={[0.9, t < 0.46 ? -0.9 : t < sai ? 0.35 * Math.sin(Math.floor(t * 6) * 1.7) : 2.2 + 9 * v, t < sai ? 0 : 7 * v]} s={0.046} t={c.t} voa={t < 0.44 || t > sai} /></>,
    { luz: luzSala([0, 1.6, GZ], 2.0, [-0.55, 0.75, 0.75]), foco: [0, GY, GZ + 0.28], faixa: 0.8, boke: 2.0, ao: 0.16 }); };
// ---------------- 1.11 «Dispensado.» ----------------
const p111 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.28, 1.5, -0.62], l: [0.02, 1.5, GZ], fov: 36 };
  return S(cam, <><Sala t={c.t} semFundo semMesa semTeto /><Teto /><Gil c={c} cam={cam.p} q={1200} seed={9} vida={0.2} diz={[20.71, 21.66]} at={(s) => ({ p: seq(s, [[0, [F.neutro, { np: 0.1, m0: [0.05, -0.7, -0.5], m1: [0.05, -0.75, -0.2], o0: 0.8, o1: 0.8, gy: -0.3, mw: 0.42 }]], [0.02, [{ m1: [0.72, 0.1, 0.5], h1: "aberta", w1: 0.2, cy: 0.1 }], 0.16], [0.4, [{ m1: [0.86, 0.02, 0.4], np: 0.02, o0: 0.5, o1: 0.5 }], 0.14]]), w: W(0, GZ, 0, undefined, TAB) })} /></>,
    { luz: luzSala([0, 1.4, GZ], 2.0, [-0.55, 0.75, 0.75]), foco: [0, 1.7, GZ + 0.2], faixa: 1.0, boke: 1.8, ao: 0.2 }); };
// ---------------- 1.12 o punho da vitória ----------------
const p112 = (c: Ctx) => { const t = c.tt, z = kf(t, [[0, -2.72], [0.16, -2.44, "out"], [0.8, -2.38, "lin"]]), cam: Cam = { p: [0.26, 0.92, z], l: [0.0, 1.08, -1.0], fov: 37 };
  return S(cam, <><Fundo c={c} /><Posto /><Classe c={c} cam={cam} semTeo at={(i) => P([F.espanto, F.alegre, F.susto, F.alegre, F.espanto][i % 5], { sweat: 0, shk: 0, np: 0.05, m0: [-0.12, -0.17, 0.8], m1: [-0.12, -0.17, 0.8], ny: LG(i)[0] > 0 ? -0.35 : LG(i)[0] < 0 ? 0.35 : 0 })} />
    <FolhaP p={[FX, TAMPO, FZ]} r={DEITADA} s={FS} /><Baba p={[Q1[0], TAMPO + 0.002, Q1[2]]} u={1} s={0.034} />
    <Bebe c={c} cam={cam.p} q={1300} seed={3} at={(s) => ({ p: seq(s, [[0, [F.determinado, PES, { np: 0.1, cp: 0.1, h0: "punho", m0: [0.3, -0.4, 0.7], mc: 0.1, mw: 0.34 }]], [0.03, [{ np: -0.08, cp: -0.1, sq: 0.05, nr: -0.08, cr: 0.06, mc: 0.25, ms: 0.5, o0: 0.74, o1: 0.74 }], 0.12, "back"], [0.36, [{ np: -0.04, sq: 0 }], 0.1]]), w: noBanco({ w0: [[0.3, kf(s, [[0, 0.72], [0.05, 0.69, "out"], [0.17, 0.875, "out"], [0.26, 0.85]]), -1.2], 1], pl0: [-0.5, -1, 0.1], al0: 1.35 }) })} />
    <Estalo p={[0.3, 0.92, -1.1]} t={t - 0.13} s={0.34} cam={cam.p} c="#ffe06a" tras /></>,
    { luz: luz([0, 1, -1.1], 2.0), foco: [0, 1.02, -1.25], faixa: 0.7, boke: 2.4, ao: 0.16, tremor: tremor(t, [[0.15, 0.02]]), dom: <Riscos t={c.t} op={0.5 * win(t, 0.12, 0.42, 0.08)} n={40} r0={560} /> }); };

// ---------------- 1.13 o Teo tem uma ideia ----------------
const TFZ = -1.38, FolhaTeo: React.FC<{ onda?: (x: number, y: number) => number; children?: React.ReactNode }> = ({ onda, children }) => <FolhaP p={[TX - 0.02, TAMPO, TFZ]} r={DEITADA} s={0.44} onda={onda}>{children}</FolhaP>;
const p113 = (c: Ctx) => { const t = c.tt, ideia = 1.02, cam: Cam = { p: [0.66, 1.26, -3.42 + 0.05 * t], l: [0.66, 1.2, -1.0], fov: 35 }, ac = t > ideia ? (Math.sin((t - ideia) * 60) > -0.4 || t > ideia + 0.14 ? 1 : 0) : 0;
  const teo: AT = (s) => ({ p: seq(s, [[0, [F.murcha, { np: 0.34, cp: 0.16, gy: -0.8, m0: [-0.12, -0.17, 0.82], m1: [-0.12, -0.17, 0.82] }]], [0.36, [F.desconfia, { np: 0.12, ny: 0.75, gx: 0.6, gy: -0.3, cy: 0.18 }], 0.14], [0.72, [F.neutro, { np: 0.3, ny: 0.05, gx: 0, gy: -0.8, cy: 0 }], 0.14], [ideia, [F.espanto, { np: -0.12, ny: 0, gy: 0.3, sh: 0.4, mo: 0.14, mr: 1, mw: 0.3 }], 0.08], [ideia + 0.26, [F.sagaz, { sh: 0, np: 0.06, ny: 0.2, gx: 0.6, gy: -0.1 }], 0.14]]), w: teoW(c) });
  return S(cam, <><Fundo c={c} /><Posto /><Carteira p={[TX, 0, -0.9]} i={T3} vazia /><FolhaTeo /><Classe c={c} cam={cam} semTeo />
    <Lampada p={[TX, 3.4, -1.02]} L={1.36} acesa={ac} a={[0.03 * Math.sin(t * 3), 0]} />{ac ? <><pointLight position={[TX, 1.72, -1.12]} intensity={1.6} distance={1.6} decay={1.4} color="#ffe39a" /><Halo p={[TX, 1.82, -1.1]} s={1.1 + 0.1 * Math.sin(t * 9)} c="#ffd76a" op={0.55} cam={cam.p} /></> : null}
    <V c={c} d={TEO} cam={cam.p} q={1100} seed={12} at={teo} />
    <FolhaP p={[FX, TAMPO, FZ]} r={DEITADA} s={FS} /><Baba p={[Q1[0], TAMPO + 0.002, Q1[2]]} u={1} s={0.036} />
    <Bebe c={c} cam={cam.p} q={900} seed={3} at={(s) => ({ p: seq(s, [[0, [F.alegre, PES, { np: -0.05 }]], [0.6, [F.sorriso, { ny: -0.5, gx: -0.5, nr: -0.1 }], 0.2], [1.2, [F.alegre, { ny: -0.55, np: -0.08 }], 0.14]]), w: noBanco({ w1: [[-0.12, TAMPO + 0.04 + 0.08 * Math.abs(Math.sin(s * 9)), -1.2], 1], w0: [[0.12, TAMPO + 0.04 + 0.08 * Math.abs(Math.cos(s * 9)), -1.2], 1] }) })} /></>,
    { luz: luz([0.6, 1, -1.0], 2.6), foco: [0.8, 1.2, -1.2], faixa: 1.1, boke: 2.2, ao: 0.24 }); };
// ---------------- 1.14 força para babar ----------------
const p114 = (c: Ctx) => { const t = c.tt, fz = sm(0.05, 0.7, t), tr = 0.02 * fz * Math.sin(t * 70) * (t < 1.0 ? 1 : 0), cam: Cam = { p: [TX + 0.16, 1.22, -2.62 + 0.1 * t], l: [TX, 1.24, -1.0], fov: 33 };
  return S(cam, <><Fundo c={c} /><Carteira p={[TX, 0, -0.9]} i={T3} vazia /><FolhaTeo /><Posto /><Classe c={c} cam={cam} semTeo />
    <V c={c} d={TEO} cam={cam.p} q={1400} seed={11} vida={0.4} at={(s) => { const p = seq(s, [[0, [F.neutro, { np: 0.12, cp: 0.12, mo: 0.4, mr: 1, mw: 0.4, o0: 0.9, o1: 0.9, gy: -0.6, m0: [-0.08, -0.17, 0.8], m1: [-0.08, -0.17, 0.8], h0: "punho", h1: "punho" }]], [0.22, [F.forca, { np: 0.2, cp: 0.2, sh: 0.55, blush: 0.6, puff: 0.4 }], 0.16], [0.56, [F.forcaUm, { np: 0.26, cp: 0.26, sh: 0.8, blush: 1, vein: 1, puff: 1, nr: 0.16 }], 0.2], [0.98, [F.vesgo, { mo: 0.5, mr: 0.2, mw: 0.7, li: 1, te: 0, np: 0.3, sh: 0.9, vein: 1, blush: 1, nr: -0.16, line: 0 }], 0.14], [1.2, [{ mo: 0.62 }], 0.12]]); return { p: { ...p, x: p.x + tr, ny: p.ny + tr * 2 } as Pose, w: teoW(c, { w0: [[TX + 0.22, TAMPO + 0.05, -1.24], 1], w1: [[TX - 0.22, TAMPO + 0.05, -1.24], 1], ...PO }) }; }} />
    <Bebe c={c} cam={cam.p} q={640} seed={3} at={(s) => ({ p: seq(s, [[0, [F.neutro, PES, { ny: -0.75, gx: -0.6, o0: 1.1, o1: 1.1 }]], [0.7, [F.espanto, { ny: -0.8, nr: -0.12 }], 0.14]]), w: noBanco() })} /></>,
    { luz: luz([TX, 1, -1.1], 2.0), foco: [TX, 1.25, -1.25], faixa: 0.6, boke: 2.2, ao: 0.16 }); };
// ---------------- 1.15 a baba do Teo, feia e torta ----------------
const TC = 0.82;
const p115 = (c: Ctx) => { const t = c.tt, foi = t > TC, cam: Cam = { p: [TX + 0.05, 1.14, -2.92], l: [TX - 0.02, 1.08, -1.05], fov: 38 };
  const at: AT = (s) => { const g = 1 - sm(TC, TC + 0.2, s), p = seq(s, [[0, [F.vesgo, { mo: 0.62, mw: 0.72, li: 1, np: 0.22, cp: 0.34, sh: 0.8, blush: 1, vein: 1, nr: -0.2, m0: [0.3, -0.2, 0.7], m1: [0.3, -0.2, 0.7], h0: "punho", h1: "punho" }]], [0.3, [{ nr: 0.24, np: 0.26 }], 0.2, "io"], [0.58, [{ nr: -0.24 }], 0.2, "io"], [TC, [F.dor, { mo: 0.3, np: -0.12, cp: -0.05, sh: 0.6, vein: 0, line: 0, blush: 0.3, nr: 0 }], 0.08], [TC + 0.3, [F.sorriso, { np: 0.05, cp: 0.05, sh: 0, o0: 0.9, o1: 0.4, mw: 0.8, blush: 0.4 }], 0.14]]); return { p: { ...p, x: p.x + 0.012 * g * Math.sin(s * 60) } as Pose, w: teoW(c, { w0: [[TX + 0.27, TAMPO + 0.05, -1.24], 1], w1: [[TX - 0.27, TAMPO + 0.05, -1.24], 1], ...PO }) }; };
  const j = junta(TEO, at, c, 12, 0.3), a = labio(TEO, j, 0, 0.06), pen = 0.2 * Math.sin(t * 8.4) * sm(0.05, 0.5, t), L = kf(t, [[0, 0.02], [0.5, 0.2, "io"], [0.62, 0.14], [TC, 0.34, "in"]]), b: V3 = [mix(a[0] + pen * (0.5 + L), TX, foi ? 1 : 0), Math.max(TAMPO + 0.04, a[1] - L), mix(a[2], -1.42, sm(0.2, TC, t))], P0: V3 = [TX - 0.02, TAMPO + 0.004, TFZ + 0.03];
  return S(cam, <><Fundo c={c} /><Carteira p={[TX, 0, -0.9]} i={T3} vazia /><FolhaTeo onda={(x, y) => foi ? 0.03 * Math.exp(-(t - TC) * 7) * Math.sin(t * 60 + x * 9 + y * 5) : 0} /><Posto /><Classe c={c} cam={cam} semTeo at={(i, s) => foi ? P(F.susto, { np: -0.25, cp: -0.25, sh: 0.6, m0: [0.4, 0.05, 0.5], m1: [0.4, 0.05, 0.5], h0: "aberta", h1: "aberta" }) : P(i % 2 ? F.desconfia : F.espanto, { np: 0.05, cp: 0.2 + 0.1 * Math.sin(s * 3 + i), ny: LG(i)[0] > TX ? 0.3 : LG(i)[0] < TX ? -0.5 : 0, m0: [-0.12, -0.17, 0.8], m1: [-0.12, -0.17, 0.8] })} />
    <V c={c} d={TEO} cam={cam.p} q={1200} seed={12} vida={0.3} at={at} />
    <FioBaba a={a} b={b} r={mix(0.02, 0.048, sm(0, TC, t))} t={c.t} fino={0.007} larg={0.03} treme={0.004} barriga={[-pen * 0.5, 0, -0.02]} corta={foi ? cl((t - TC) / 0.14) : 0} />
    {foi ? [0, 1, 2].map((i) => <Baba key={i} p={[P0[0] + [0, 0.075, -0.07][i], P0[1], P0[2] + [0, -0.07, 0.08][i]]} u={ease("elas", (t - TC - 0.03 * i) / 0.5)} s={[0.085, 0.05, 0.055][i]} />) : null}
    <Splash p={P0} u={t - TC} s={0.085} n={16} seed={3} /><Splash p={P0} u={t - TC - 0.05} s={0.055} n={10} seed={9} />
    <Bebe c={c} cam={cam.p} q={700} seed={3} at={(s) => ({ p: seq(s, [[0, [F.espanto, PES, { ny: -0.75, gx: -0.6 }]], [TC + 0.06, [F.gargalha, { ny: -0.5, np: -0.15 }], 0.12]]), w: noBanco() })} /></>,
    { luz: luz([TX, 1, -1.1], 2.2), foco: [TX, 1.0, -1.3], faixa: 0.8, boke: 2.2, ao: 0.16, tremor: tremor(t, [[TC, 0.045]]) }); };

// ---------------- 1.16 «Zero», com a baba na lente ----------------
const p116 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.06, GY - 0.05, -1.05], l: [0, GY - 0.03, GZ], fov: 33 }, at: AT = (s) => ({ p: seq(s, [[0, [F.neutro, { np: 0.1, m0: [0.05, -0.7, -0.5], m1: [0.05, -0.7, -0.5], o0: 0.86, o1: 0.86, gy: -0.12, mc: -0.12, mw: 0.42 }]], [0.12, [{ o0: 0.6, o1: 0.6, b0: -0.2, b1: -0.2 }], 0.1], [0.66, [{ b1: 0.7 }], 0.1]]), w: W(0, GZ, 0, undefined, TAB) });
  const j = solve(GILD, at(t).p, at(t).w), y = -0.02 - 0.16 * sm(0.0, 0.9, t) - 0.01 * Math.sin(t * 9), g1 = naCabeca(GILD, j, [0.21, y, 0.56]), g2 = naCabeca(GILD, j, [-0.24, 0.3 - 0.05 * t, 0.42]);
  return S(cam, <><Sala t={c.t} semFundo semMesa semTeto /><Teto /><Gil c={c} cam={cam.p} q={1500} seed={9} vida={0} semMola diz={[26.74, 27.32]} at={at} cab={{ abre: 0.25 * win(t, 0.62, 0.8, 0.05) }} /><Pingo p={g1} r={0.021} L={0.05 + 0.07 * sm(0, 0.9, t)} /><Pingo p={g2} r={0.015} L={0.03} /></>,
    { luz: luzSala([0, 1.6, GZ], 2.0, [-0.55, 0.75, 0.75]), foco: [0, GY, GZ + 0.28], faixa: 0.8, boke: 2.0, ao: 0.16 }); };
// ---------------- 1.17 o zero vira janela ----------------
const p117 = (c: Ctx) => { const t = c.tt, risca = cl((t - 0.04) / 0.3), cai = t - 0.56, S0 = 1.36, FYZ = 1.26, FZZ = -1.95, vem = kf(t, [[0.5, -0.55], [0.8, 0, "back"]]);
  const cam: Cam = { p: [TX + 0.02, FYZ, kf(t, [[0, -3.72], [0.5, -3.66, "lin"], [1.45, -3.3, "io"], [1.9, -2.62, "in"]])], l: [TX, FYZ, FZZ], fov: 34 };
  return S(cam, <><Fundo c={c} /><Classe c={c} cam={cam} semTeo at={(i, s) => P(i % 2 ? F.alegre : F.gargalha, { np: 0.02 + 0.05 * Math.sin(s * 14 + i), m0: [-0.12, -0.17, 0.8], m1: [-0.12, -0.17, 0.8] })} />
    <FolhaZero p={[TX, FYZ, FZZ]} r={[0, PI, 0]} s={S0} u={risca} cai={cai} />
    <V c={c} d={TEO} cam={cam.p} q={1400} seed={13} at={(s) => ({ p: seq(s, [[0, [F.espanto, { np: 0.1, nr: 0.2 }]], [0.74, [F.neutro, { np: 0, nr: 0, o0: 1.15, o1: 1.15, gx: -0.7, mw: 0.3, mo: 0 }], 0.1], [1.0, [{ gx: 0.7 }], 0.1], [1.2, [F.vergonha, { blush: 0.7, mc: 0.6, mv: 0, mw: 0.6, gx: 0, gy: 0, nr: 0.12 }], 0.14]]), w: { ...W(TX, -1.42, PI, undefined, FYZ - 1.31 + vem) } })} /></>,
    { luz: luz([TX, 1.2, -1.7], 2.0), foco: [TX, FYZ, t < 0.7 ? FZZ : mix(FZZ, -1.7, sm(0.7, 0.9, t))], faixa: 0.5, boke: 2.0, ao: 0.12, tremor: tremor(t, [[0.06, 0.02], [0.34, 0.03]]) }); };

export const C01: Plano[] = [
  { id: "t1.1", t0: 4.9, f: p11 }, { id: "t1.2", t0: 6.3, f: p12 }, { id: "t1.3", t0: 7.7, f: p13 }, { id: "t1.4", t0: 8.95, f: p14 }, { id: "t1.5", t0: 10.5, f: p15 }, { id: "t1.6", t0: 13.75, f: p16 },
  { id: "t1.7", t0: 15.4, f: p17 }, { id: "t1.8", t0: 16.25, f: p18 }, { id: "t1.9", t0: 17.05, f: p19 }, { id: "t1.10", t0: 19.15, f: p110 }, { id: "t1.11", t0: 20.65, f: p111 }, { id: "t1.12", t0: 21.35, f: p112 },
  { id: "t1.13", t0: 22.05, f: p113 }, { id: "t1.14", t0: 23.75, f: p114 }, { id: "t1.15", t0: 25.15, f: p115 }, { id: "t1.16", t0: 26.6, f: p116 }, { id: "t1.17", t0: 27.42, f: p117 },
];
void ns; void both; void ZERO; void THREE;
