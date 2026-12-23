// TP2 · fim da cena 2 (50,55 a 64,31 s): ele dorme com zero anos no colo do Gil e abre os olhos com onze. A sala vazia; a cadeira de balanço do Gil no tablado, a carteira dele na frente.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano } from "../v4/palco";
import { PI, V3, cl, ease, kf, mix, sm, win } from "../v4/num";
import { F, Pose, PoseP, World, naCabeca, seq, solve, viva } from "../v4/cena-util";
import { HEROI } from "../v4/elenco";
import { GIL8 } from "../v4/coisas-l1";
import { Carteira, Sala, TAB } from "../v4/lugar-sala";
import { AT, Gil, S, V } from "../v4/l1-util";
import { luzSala } from "../v4/cena09";
import { G } from "../paint";
import { Estalo, tremor } from "../v4/efeitos";
import { BEBE, Bebe } from "./gente";
import { Mamadeira } from "./coisas";
import { Balanco, BolhaLeite, Farelo, FolhaP, Gota, Palpebra, Teto, Touca } from "./coisas-c01";

/** a cadeira: origem no tablado. Tudo o que balança mora neste espaço (y 0 = tablado) */
const O: V3 = [0, TAB, -2.78];
const no = (v: V3): V3 => [v[0] - O[0], v[1] - O[1], v[2] - O[2]], mun = (v: V3): V3 => [v[0] + O[0], v[1] + O[1], v[2] + O[2]];
const balanco = (t: number) => 0.055 * Math.sin(t * 2.5);
const Cadeira: React.FC<{ a: number; children?: React.ReactNode }> = ({ a, children }) => <group position={O} rotation={[a, 0, 0]}><Balanco />{children}</group>;
/** a lousa que o Gil desenhou para ninar: lua, estrelas e três carneiros pulando a cerca */
const ninar = (g: G) => { const x = g as unknown as CanvasRenderingContext2D; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = 0.035; x.strokeStyle = "#ffe06a"; x.fillStyle = "#ffe06a"; x.beginPath(); x.arc(-1.85, -0.3, 0.33, 0.6, 5.2); x.quadraticCurveTo(-2.02, -0.28, -1.58, -0.12); x.fill();
  for (const [a, b, r] of [[-1.2, -0.55, 0.07], [-0.5, -0.62, 0.05], [0.6, -0.6, 0.07], [1.5, -0.5, 0.06], [2.2, -0.62, 0.05], [-2.35, 0.2, 0.05]]) { x.beginPath(); for (let i = 0; i < 10; i++) { const q = (i / 10) * 2 * PI - PI / 2, k = i % 2 ? r * 0.45 : r; x.lineTo(a + k * Math.cos(q), b + k * Math.sin(q)); } x.closePath(); x.fill(); }
  x.strokeStyle = "#ffffff"; x.lineWidth = 0.03; const carneiro = (a: number, b: number, k: number, inc: number) => { x.save(); x.translate(a, b); x.rotate(inc); x.scale(k, k); x.beginPath(); for (let i = 0; i <= 40; i++) { const q = (i / 40) * 2 * PI, r = 1 + 0.12 * Math.abs(Math.sin(q * 4.5)); x.lineTo(0.27 * r * Math.cos(q), 0.18 * r * Math.sin(q)); } x.stroke(); x.beginPath(); x.ellipse(0.33, -0.05, 0.09, 0.075, 0.3, 0, 7); x.fillStyle = "#ffffff"; x.fill(); x.beginPath(); for (const q of [-0.14, -0.05, 0.08, 0.16]) { x.moveTo(q, 0.18); x.lineTo(q + 0.03, 0.32); } x.stroke(); x.restore(); };
  carneiro(-0.95, 0.42, 1, 0); carneiro(0.02, -0.12, 1, -0.22); carneiro(1.75, 0.42, 1, 0.05); x.strokeStyle = "#ffb27a"; x.beginPath(); for (const a of [-0.25, 0.02, 0.29]) { x.moveTo(a, 0.28); x.lineTo(a, 0.78); } x.moveTo(-0.38, 0.42); x.lineTo(0.42, 0.42); x.moveTo(-0.38, 0.6); x.lineTo(0.42, 0.6); x.stroke(); };
const SalaV: React.FC<{ c: Ctx; frente?: boolean }> = ({ c, frente }) => <><Sala t={c.t} semFundo={!frente} semMesa semTeto semFrente={frente} extra={ninar} /><Teto /></>;
/** a carteira na frente dele: tampo de z −1,74 a −2,24 */
const CZ = -1.99, MX = 0.24, MesaBaixa = <Carteira p={[MX, 0, CZ + 0.46]} i={2} semCadeira vazia raio />;

// ---------------- quem está na cadeira (espaço da cadeira) ----------------
const GILW = (o: Partial<World> = {}): World => ({ pos: [0, -0.055, -0.06], ry: 0, wf0: [[-0.17, 0.065, 0.34], 1], wf1: [[0.17, 0.065, 0.34], 1], pl0: [-0.85, -0.5, 0.3], pl1: [0.85, -0.5, 0.3], ...o });
/** o de onze deitado de atravessado: cabeça à esquerda da tela, pernas por cima do braço da cadeira */
const HB: V3 = [0.2, 0.77, 0.17], HERW = (o: Partial<World> = {}, sw = 0): World => ({ pos: [HB[0], HB[1] - 0.3136, HB[2]], ry: 0, wf0: [[0.72, 0.6 + 0.03 * sw, 0.2], 1], wf1: [[0.7, 0.72 - 0.03 * sw, 0.06], 1], w0: [[-0.04, 0.86, 0.46], 1], w1: [[0.08, 0.93, 0.42], 1], pl0: [-0.5, -0.4, 0.8], pl1: [0.5, -0.4, 0.8], ...o });
const DEITA: PoseP = { fz: -1.38, nr: 0.62, k0: -2.4, k1: 2.4, h0: "solta", h1: "solta", tu: 0 };
/** mamadeira presa à boca: `d` = para onde ela sai (unitário) */
const eixo = (d: V3) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-d[0], -d[1], -d[2]).normalize());
const un = (d: V3): V3 => { const l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l]; };
const Leite: React.FC<{ boca: V3; d: V3; s?: number; cheia?: number; bolha?: number; fora?: number }> = ({ boca, d, s = 0.2, cheia = 0.7, bolha = 0, fora = 0 }) => { const u = un(d), k = 0.72 * s + fora, p: V3 = [boca[0] + u[0] * k, boca[1] + u[1] * k, boca[2] + u[2] * k], q = eixo(u), lado = new THREE.Vector3(0, 0, 1).applyQuaternion(q.clone().invert()), l = Math.hypot(lado.x, lado.z) || 1; return (<><group position={p} quaternion={q}><Mamadeira p={[0, 0, 0]} s={s} cheia={cheia} /></group><BolhaLeite p={p} q={q} s={s} u={bolha} lado={[lado.x / l, 0, lado.z / l]} /></>); };
const luzF = (alvo: V3, r: number) => luzSala(alvo, r, [-0.6, 0.85, 0.7]);

// ---------------- 2.20 a pálpebra pesa ----------------
const p1 = (c: Ctx) => { const t = c.tt, a = balanco(c.t), cam: Cam = { p: [-0.04, 1.46 - 0.02 * t, -1.0 - 0.06 * t], l: [-0.2, 1.24, -2.6], fov: 34 }, suga = Math.sin(t * 11) * (t < 1.35 ? 1 : 0.3);
  const w: World = { pos: [0.12, 0.74 - 0.145, 0.24], ry: 0, w0: [[0.0, 0.98, 0.44], 1], w1: [[0.1, 0.92, 0.42], 1], pl0: [-0.5, -0.4, 0.8], pl1: [0.5, -0.4, 0.8], wf0: [[0.33, 0.7, 0.34], 1], wf1: [[0.32, 0.8, 0.26], 1] };
  const at: AT = (s) => ({ p: { ...seq(s, [[0, [F.fofo, { tears: 0, fz: -1.2, nr: 0.55, np: 0.05, mo: 0.12, mr: 1, mw: 0.3, o0: 0.75, o1: 0.75, gy: 0.1, gx: 0.3 }]], [0.3, [{ o0: 0.3, o1: 0.34 }], 0.3, "io"], [0.62, [{ o0: 0.85, o1: 0.8, b0: 0.7, b1: 0.7 }], 0.12], [0.86, [{ o0: 0.2, o1: 0.26, b0: 0.2, b1: 0.2 }], 0.4, "io"], [1.22, [{ o0: 0.48, o1: 0.4 }], 0.1], [1.4, [F.dormindo, { mo: 0.1 }], 0.3, "io"]]), puff: 0.3 + 0.3 * suga } as Pose, w });
  const s0 = at(t), j = solve(BEBE, viva(s0.p, c.t, 3, 0.4), s0.w), b = naCabeca(BEBE, j, [0, -BEBE.face.my, 0.46]), cc = no(cam.p);
  return S(cam, <><SalaV c={c} />{MesaBaixa}<Cadeira a={a}><Gil c={c} cam={cc} q={900} seed={4} at={(s) => ({ p: seq(s, [[0, [F.sorriso, { np: 0.26, ny: -0.32, cp: 0, cr: 0.1, o0: 0.5, o1: 0.5, gx: -0.4, gy: -0.6, h1: "punho" }]], [0.7, [{ nr: -0.12 }], 0.4, "io"]]), w: GILW({ w0: [[-0.42, 0.6, 0.4], 1], w1: [[b[0] + 0.12, b[1] - 0.05, b[2] + 0.13], 1] }) })} />
    <Bebe c={c} cam={cc} q={1300} seed={3} vida={0.4} at={at} /><Leite boca={b} d={[0.62, -0.12, 0.72]} s={0.17} cheia={0.9 - 0.18 * t} /></Cadeira></>,
    { luz: luzF([-0.1, 1.1, -2.6], 1.9), foco: mun(b), faixa: 0.7, boke: 1.9, ao: 0.14, dom: <Palpebra u={kf(t, [[0.86, 0], [1.12, 0.42, "io"], [1.28, 0.2, "out"], [1.42, 0.24], [1.86, 1, "io"]])} /> }); };

// ---------------- 2.21 abre: o Gil do tamanho do céu ----------------
const p2 = (c: Ctx) => { const t = c.tt, a = balanco(c.t) * 0.4, olho: V3 = [-0.3, 1.0, 0.66], cam: Cam = { p: mun(olho), l: mun([0.03, 1.56, 0.04]), fov: 50, roll: 0.1 + 0.02 * Math.sin(t * 2.5) }, cai = 0.98;
  const u = kf(t, [[0.1, 1], [0.34, 0.5, "out"], [0.44, 0.56], [0.52, 1, "in"], [0.6, 1], [0.84, 0, "out"]]);
  return S(cam, <><SalaV c={c} /><Cadeira a={a}><Gil c={c} cam={olho} q={1700} seed={9} vida={0.3} at={(s) => ({ p: seq(s, [[0, [F.alegre, { blush: 0, np: 0.42, ny: -0.4, cp: 0.06, nr: -0.14, m1: [-0.1, 0.1, 0.8] }]], [0.5, [F.gargalha, { blush: 0, np: 0.44, nr: 0.1 }], 0.16], [cai, [F.neutro, { nr: 0, o0: 0.9, o1: 0.9, mc: 0.5, mw: 0.6 }], 0.12], [cai + 0.2, [{ o0: 1.02, o1: 1.02, mc: -0.15, mw: 0.4, b0: 0.2, b1: 0.2 }], 0.24, "io"]]), w: GILW({ w0: [[-0.42, 0.72, 0.3], 1], w1: [[0.12, 1.02 + 0.02 * Math.sin(s * 12), 0.4], 1] }) })} cab={{ sobe: 0.25 * (1 - sm(cai, cai + 0.3, t)), abre: 0.7 * (1 - sm(cai, cai + 0.35, t)) }} /></Cadeira></>,
    { luz: luzF([0, 1.5, -2.8], 1.8), foco: mun([0, 1.45, 0.25]), faixa: 0.8, boke: mix(6, 1.4, sm(0.6, 1.0, t)), ao: 0.12, dom: <Palpebra u={u} /> }); };

// ---------------- o par na cadeira ----------------
type PO = { c: Ctx; cam: Cam; a: number; heroi: AT; gil: AT; suga?: number; bolha?: number; q?: [number, number]; diz?: [number, number]; cab?: any; fora?: number; solta?: V3; cheia?: number; semLeite?: boolean; /** piscada: herói, Gil */ sd?: [number, number] };
const Par: React.FC<PO> = ({ c, cam, a, heroi, gil, bolha = 0, q = [900, 900], diz, cab, fora = 0, cheia = 0.55, semLeite, sd = [1, 9] }) => { const s0 = heroi(c.tt), j = solve(HEROI, viva(s0.p, c.t, sd[0], 0.35), s0.w), b = naCabeca(HEROI, j, [0, -HEROI.face.my, 0.47]), cc = no(cam.p), s1 = gil(c.tt), segura = b; return (<Cadeira a={a}>
  <Gil c={c} cam={cc} q={q[1]} seed={sd[1]} vida={0.25} diz={diz} cab={cab} at={(s) => { const x = gil(s); return { p: x.p, w: { ...GILW({ w0: [[-0.55, 0.67, 0.34], 1], w1: [[segura[0] + 0.21, segura[1] - 0.12, segura[2] + 0.1], 1] }), ...x.w, pos: GILW().pos, ry: 0 } }; }} />
  <V c={c} d={HEROI} cam={cc} q={q[0]} seed={sd[0]} vida={0.35} semMola at={heroi} cabeca={<Touca />} />
  {semLeite ? null : <Leite boca={b} d={[0.78, -0.42, 0.46]} s={0.2} cheia={cheia} bolha={bolha} fora={fora} />}{void s1}</Cadeira>); };
const semW = (p: Pose, w: Partial<World> = {}) => ({ p, w: w as World });
const suga = (t: number) => Math.max(0, Math.sin(t * 10));

// ---------------- 2.22 comprido demais ----------------
const p3 = (c: Ctx) => { const t = c.tt, v = ease("io", cl((t - 0.12) / 0.86)), cam: Cam = { p: [mix(0.86, 0.42, v), mix(1.12, 1.56, v), mix(-1.42, -0.42, v) + 0.1 * t], l: [mix(0.62, -0.02, v), mix(0.9, 1.25, v), -2.64], fov: 37 }, a = balanco(c.t);
  return S(cam, <><SalaV c={c} />{MesaBaixa}<Par c={c} cam={cam} a={a} q={[900, 900]} gil={(s) => semW(seq(s, [[0, [F.neutro, { np: 0.24, ny: -0.4, cp: 0, cr: 0.1, o0: 0.95, o1: 0.95, gx: -0.4, gy: -0.85, mc: -0.12, mw: 0.4, h1: "punho" }]]]))}
    heroi={(s) => ({ p: { ...seq(s, [[0, [F.dormindo, DEITA, { o0: 0.2, o1: 0.2 }]], [0.5, [F.fofo, { tears: 0, o0: 0.55, o1: 0.55, mo: 0.1, mr: 1, mw: 0.3 }], 0.3, "io"]]), puff: 0.7 * suga(s) } as Pose, w: HERW({}, 2.2 * Math.sin(s * 7)) })} /></>,
    { luz: luzF([0.1, 0.9, -2.5], 2.6), foco: [mix(0.65, -0.1, v), mix(0.85, 1.15, v), -2.5], faixa: 1.3, boke: 1.8, ao: 0.24 }); };
// ---------------- 2.23 a mamadeira na boca ----------------
const p4 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [-0.14 + 0.03 * t, 1.44, -1.0 - 0.05 * t], l: [-0.27, 1.13, -2.6], fov: 33 }, a = balanco(c.t);
  return S(cam, <><SalaV c={c} /><Par c={c} cam={cam} a={a} q={[1500, 900]} sd={[2, 9]} gil={() => semW(seq(1, [[0, [F.neutro, { np: 0.24, ny: -0.4, cp: 0, cr: 0.1, o0: 0.95, o1: 0.95, gx: -0.4, gy: -0.85, mc: -0.12, mw: 0.4, h1: "punho" }]]]))} cheia={0.6 - 0.05 * t}
    heroi={(s) => ({ p: { ...seq(s, [[0, [F.fofo, DEITA, { tears: 0, o0: 0.5, o1: 0.5, mo: 0.1, mr: 1, mw: 0.3, gx: 0.2, b0: 0.1, b1: 0.1 }]], [0.5, [F.neutro, DEITA, { o0: 0.9, o1: 0.7, mo: 0.1, mr: 1, mw: 0.3, gx: 0.9, gy: -0.6, b1: 0.6 }], 0.14], [0.98, [{ gx: 0.5, gy: 0.2, o0: 1.05, o1: 1.05, b0: 0.6 }], 0.12]]), puff: 0.8 * suga(s) } as Pose, w: HERW({}, Math.sin(s * 6)) })} /></>,
    { luz: luzF([-0.2, 1.1, -2.6], 1.9), foco: mun([-0.42, 1.0, 0.4]), faixa: 0.7, boke: 1.9, ao: 0.14 }); };
// ---------------- 2.24 «Ele olha para você.» ----------------
const p5 = (c: Ctx) => { const t = c.tt, para = 0.46, a = t < para ? balanco(c.t) : mix(balanco(c.t - (t - para)), 0.0, ease("elas", (t - para) / 0.5)), cam: Cam = { p: mun([0.12, 1.62, 1.62]), l: mun([0.0, 1.47, 0]), fov: 33 };
  return S(cam, <><SalaV c={c} /><Par c={c} cam={cam} a={a} q={[700, 1500]} cab={{ abre: -0.25 * sm(para, para + 0.3, t) }} gil={(s) => semW(seq(s, [[0, [F.neutro, { np: 0.24, ny: -0.36, cp: 0.06, o0: 0.9, o1: 0.9, gx: -0.5, gy: -0.6, mc: -0.1, mw: 0.4, h1: "punho" }]], [para, [{ o0: 1.1, o1: 1.1, shk: 0, b0: 0.35, b1: 0.35 }], 0.08], [0.95, [{ b0: -0.1, b1: 0.8, o0: 0.86, o1: 1.0 }], 0.16]]))}
    heroi={() => ({ p: seq(1, [[0, [F.neutro, DEITA, { mo: 0.1, mr: 1, mw: 0.3, gx: 0.6, gy: 0.4 }]]]), w: HERW() })} /></>,
    { luz: luzF([0, 1.5, -2.7], 1.8), foco: mun([0, 1.47, 0.26]), faixa: 0.6, boke: 2.1, ao: 0.14 }); };
// ---------------- 2.25 «Você olha para ele.» a bolha ----------------
const p6 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: mun([0.12, 1.36, 1.62]), l: mun([-0.32, 0.97, 0.18]), fov: 32 };
  return S(cam, <><SalaV c={c} /><Par c={c} cam={cam} a={0} q={[1600, 700]} sd={[2, 9]} bolha={cl((t - 0.62) / 0.62)} gil={() => semW(seq(1, [[0, [F.neutro, { np: 0.24, ny: -0.4, cp: 0, cr: 0.1, o0: 1, o1: 1, gx: -0.4, gy: -0.85, mc: -0.12, mw: 0.4, h1: "punho" }]]]))} cheia={0.5}
    heroi={(s) => ({ p: { ...seq(s, [[0, [F.neutro, DEITA, { mo: 0.1, mr: 1, mw: 0.3, o0: 0.95, o1: 0.95, gx: 0.2, gy: 0.2 }]], [0.24, [{ gx: 0.75, gy: 1, o0: 1.2, o1: 1.2, np: -0.12, b0: 0.6, b1: 0.6 }], 0.1], [1.1, [{ o0: 1.28, o1: 1.28, a0: 0.5, a1: 0.5, gx: 0.6 }], 0.1]]), puff: s < 0.3 ? 0.8 * suga(s + 0.1) : 0.9 * win(s, 1.08, 1.4, 0.06) } as Pose, w: HERW() })} /></>,
    { luz: luzF([-0.2, 1.1, -2.6], 1.8), foco: mun([-0.42, 1.0, 0.4]), faixa: 0.6, boke: 2.0, ao: 0.13 }); };

// ---------------- 2.26 a folha dura bate na mesa ----------------
const BATE = 0.98, FH = 0.46;
const dura = (t: number): ((x: number, y: number) => V3) => (x, y) => [0, 0, 0.018 * Math.sin(x * 21 + y * 9) + 0.022 * Math.sin(y * 13 - x * 6) + 0.05 * (0.25 - (x * 1.4) ** 2) + 0.014 * Math.sin(x * 40) * Math.cos(y * 31) + 0 * t];
const treme2 = (t: number) => (t < 0 ? 0 : 0.17 * Math.exp(-t * 4.6) * Math.sin(t * 46));
const p7 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [0.4, 1.4, -0.3 - 0.06 * t], l: [0.06, 1.22, -2.4], fov: 40 };
  const fp: V3 = [kf(t, [[0.3, 1.05], [0.66, 0.8, "io"], [0.8, 0.5, "out"], [BATE, MX + 0.07, "in"]]), kf(t, [[0.3, 1.15], [0.66, 1.42, "io"], [0.8, 1.44], [BATE, TAMPO2 + FH / 2, "in"]]), kf(t, [[0.3, -2.5], [0.8, -2.0, "io"], [BATE, -1.96]])], solta = sm(BATE + 0.08, BATE + 0.2, t), mao = no([fp[0] + 0.16 + 0.12 * solta, fp[1] + 0.12 + 0.12 * solta, fp[2] - 0.03 - 0.12 * solta]);
  return S(cam, <><SalaV c={c} />{MesaBaixa}<Par c={c} cam={cam} a={0} q={[900, 900]} sd={[1, 11]} fora={0} gil={(s) => semW(seq(s, [[0, [F.neutro, { np: 0.22, ny: -0.36, cp: 0, cr: 0.1, o0: 1, o1: 1, gx: -0.4, gy: -0.7, mc: -0.12, mw: 0.4, h1: "solta", b1: 0.6 }]], [0.24, [{ ny: 0.4, gx: 0.6, np: 0.1, cr: 0.12 }], 0.16], [0.72, [{ ny: 0.12, np: 0.2, cp: 0.16, gx: 0.2 }], 0.14], [BATE, [{ np: 0.3, o0: 0.7, o1: 0.7, b1: 0 }], 0.08]]), { w1: [mao, 1], al1: 1.3, w0: [[-0.55, 0.67, 0.34], 1] })}
    heroi={(s) => ({ p: seq(s, [[0, [F.neutro, DEITA, { mo: 0.1, mr: 1, mw: 0.3, o0: 1.2, o1: 1.2, gx: 0.6, gy: 0.8, b0: 0.5, b1: 0.5 }]], [0.4, [{ gx: 0.9, gy: 0.3 }], 0.12], [BATE, [F.susto, { sweat: 0, shk: 0, mo: 0.12, mr: 1, mw: 0.3, gx: 0.8, gy: -0.4, sh: 0.7, o0: 1.28, o1: 1.28 }], 0.07]]), w: HERW({}, t > BATE && t < BATE + 0.2 ? 5 : 0) })} />
    {t > 0.28 ? <FolhaP p={[fp[0], fp[1], fp[2]]} r={[treme2(t - BATE) * 0.5, PI + 0.16 + treme2(t - BATE), t < BATE ? 0.5 * (1 - cl((t - 0.3) / (BATE - 0.3))) : 0]} s={FH} seca onda={dura(0)} /> : null}
    <Estalo p={[fp[0], TAMPO2 + 0.03, -2.02]} t={t - BATE} s={0.5} cam={cam.p} tras /><Farelo p={[fp[0], TAMPO2, -1.95]} u={t - BATE} n={12} s={0.24} /></>,
    { luz: luzF([0.1, 1, -2.3], 2.2), foco: [0, 1.15, -2.3], faixa: 1.0, boke: 1.8, ao: 0.2, tremor: tremor(t, [[BATE, 0.05]]) }); };
const TAMPO2 = 0.679;
// ---------------- 2.27 do lado de quem vê: a questão um, craquelada ----------------
const p8 = (c: Ctx) => { const t = c.tt, cam: Cam = { p: [MX, 0.98 + 0.01 * t, -2.72 + 0.1 * t], l: [MX, 0.92, -1.98], fov: 38 };
  return S(cam, <><SalaV c={c} frente />{MesaBaixa}{[-1.25, 1.25].map((x) => [0.6, 2.1].map((z) => <Carteira key={`${x}${z}`} p={[x, 0, z]} i={Math.round(x + z * 3) + 5} vazia />))}<Carteira p={[0, 0, 0.9]} i={4} vazia /><Carteira p={[0, 0, 2.3]} i={1} vazia />
    <FolhaP p={[MX, TAMPO2 + FH / 2, -1.98]} r={[-0.05 + treme2(t + 0.1) * 0.35, PI + treme2(t + 0.06) * 0.8, 0]} s={FH} seca onda={dura(0)} />{[0.12, 0.5].map((q, i) => <Farelo key={i} p={[MX + 0.07 - 0.02 * i, 0.98 - 0.06 * i, -2.02]} u={t - q} n={5} s={0.08} />)}</>,
    { luz: luzSala([0, 0.9, -1.9], 2.0, [-0.6, 0.8, -0.75]), foco: [0, 0.95, -2.0], faixa: 0.3, boke: 2.4, ao: 0.1 }); };
// ---------------- 2.28 «A prova.» ----------------
const p9 = (c: Ctx) => { const t = c.tt, pop = 1.12, u = t - pop, cam: Cam = { p: [0.1, 1.52, -0.4 - 0.05 * t], l: [-0.06, 1.33, -2.6], fov: 37 };
  const voa: V3 | null = u > 0 ? [-0.17 + 1.35 * u, 0.93 + 0.55 * u - 4.9 * u * u, 0.62 + 0.7 * u] : null;
  return S(cam, <><SalaV c={c} />{MesaBaixa}<Par c={c} cam={cam} a={0} q={[1300, 1300]} sd={[1, 14]} diz={[62.45, 63.56]} semLeite={u > 0} gil={(s) => semW(seq(s, [[0, [F.neutro, { np: 0.2, ny: -0.26, cp: 0, cr: 0.1, o0: 0.9, o1: 0.9, gx: -0.4, gy: -0.7, mc: -0.12, mw: 0.42, h1: "punho" }]], [0.5, [{ np: 0.22, b1: 0.6 }], 0.12], [1.3, [{ o0: 0.62, o1: 0.62, b1: 0, np: 0.26 }], 0.14]]), { w1: [[0.3, 0.86, 0.42], 1] })}
    heroi={(s) => ({ p: seq(s, [[0, [F.neutro, DEITA, { mo: 0.1, mr: 1, mw: 0.3, o0: 1.25, o1: 1.25, gx: 0.6, gy: -0.6 }]], [0.42, [{ gx: 0.5, gy: 0.9 }], 0.1], [pop - 0.14, [{ puff: 1, o0: 1.1, o1: 1.1 }], 0.1], [pop, [F.nervoso, { puff: 0, mv: 0, mc: 0.7, mw: 0.95, mo: 0.32, te: 1, gx: 0.4, gy: 0.6, sweat: 0, a0: 0.75, a1: 0.75 }], 0.08]]), w: HERW({ w0: [[-0.04, 0.96, 0.42], 1] }) })} />
    {voa ? <group position={mun(voa)} rotation={[u * 5, 0.4, 2.2 - u * 7]}><Mamadeira p={[0, 0, 0]} s={0.2} cheia={0.4} /></group> : null}{u > 0 && u < 0.6 ? [0, 1, 2, 3].map((i) => <Gota key={i} p={mun([-0.2 + (0.25 + 0.16 * i) * u, 0.98 + (0.7 + 0.3 * i) * u - 4.9 * u * u, 0.46 + 0.3 * u])} r={0.012 + 0.004 * (i % 2)} />) : null}
    <FolhaP p={[MX + 0.07, TAMPO2 + FH / 2, -1.95]} r={[0, PI + 0.16, 0]} s={FH} seca onda={dura(0)} /></>,
    { luz: luzF([0, 1.2, -2.5], 2.0), foco: mun([-0.15, 1.25, 0.25]), faixa: 0.8, boke: 2.0, ao: 0.16 }); };
export const C02B: Plano[] = [
  { id: "t2.20", t0: 50.55, f: p1 }, { id: "t2.21", t0: 52.5, f: p2 }, { id: "t2.22", t0: 54.0, f: p3 }, { id: "t2.23", t0: 55.65, f: p4 }, { id: "t2.24", t0: 57.2, f: p5 },
  { id: "t2.25", t0: 58.55, f: p6 }, { id: "t2.26", t0: 59.95, f: p7 }, { id: "t2.27", t0: 61.3, f: p8 }, { id: "t2.28", t0: 62.4, f: p9 },
];
