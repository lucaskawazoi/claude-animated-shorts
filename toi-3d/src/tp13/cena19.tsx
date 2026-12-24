// 19 · depois. A cidade abraçada de morros, a vez do Canudo, a ponte cheia de gente com almofada e o professor Gil na chuva. ESBOÇO
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { F, M } from "../v4/cena-util";
import { PI, V3, cl, ease, kf3, mix, rnd, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import type { SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { PADEIRO, PASSANTES } from "../cidade/moradores";
import { DUDA, HEROI, LIA, TURMA } from "../elenco/gente";
import { GIL } from "../elenco/adultos";
import { GilE } from "../elenco/objetos-adultos";
import { comum } from "../v4/gente-fila";
import { CaoMorro, Comprido } from "../pecas/cachorro/morro";
import { QUASE } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { Almofada } from "../pecas/miudos/velha";
import { ChuvaTela, Fig, Gente, seco } from "./coisas04";
import { AV, BancoDamas, SENHORA, Turba, rua7 } from "./coisas07";
import { COLO, VELHO, lado, sentado } from "./cena18";
import { ArvoreVaso } from "./coisas07";
import { Plano13, cena, dito, fala } from "./util";

const R = Object.values(RACAS), AVE = { cidade: true, lugar: AV, sem: ["transito", "passeio"], semGente: ["avenida"] } as Partial<Plano13>;
/** a fila: um morro atrás do outro, no meio da avenida, cada um esperando a vez */
const p19a = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [mix(-4.6, -3.8, cl(u / 2.4)), 2.1, 6.2], l: [7, 1.7, 0.4], fov: 42 };
  return rua7(cam, <>{Array.from({ length: 9 }, (_, i) => <CaoMorro key={i} p={[1.6 + 5.9 * i, 0, i % 2 ? 0.5 : -0.4]} ry={-PI / 2 + 0.75 + 0.3 * Math.sin(i * 2.3)} s={1.7 + 0.5 * rnd(i * 5)} t={c.t + i} raca={R[(i * 3 + 1) % R.length]} acorda={1} rabo={0.9} seed={i} f={{ sorri: 1, abre: i % 2 ? 0.45 : 0.1, gx: -0.5, palp: i === 2 ? 0.3 : 0 }} />)}<Gente t={c.tt} cam={cam.p} L={[{ d: PADEIRO, p: [-1.1, 0, 2.3], ry: 1.2, q: 900, ks: [[0, [F.sorriso, seco, { np: -0.25, gy: 0.5, ...both(M.quadril) }]]] }, { d: LIA, p: [0.2, 0, 3.0], ry: 0.6, q: 900, seed: 3, ks: [[0, [F.determinado, seco, { m1: M.aponta ?? [0.4, 0.2, 0.8], h1: "aberta", ny: 0.4 }]], [1.2, [F.sagaz, seco, { ny: -0.5 }], 0.3]] }]} /></>, { foco: [2, 1.4, 1], faixa: 6 }); };
/** do ar: em volta da cidade, um monte de morro novo */
const ANEL: [number, number, number, number][] = [[-250, -150, 26, 1.4], [-205, -205, 30, 1.0], [-140, -225, 25, 0.5], [-70, -235, 32, 0.2], [10, -238, 27, -0.1], [85, -232, 31, -0.3], [160, -215, 26, -0.7], [225, -170, 30, -1.1], [262, -95, 27, -1.4], [270, -15, 30, -1.7], [-268, -70, 29, 1.6], [-272, 15, 27, 1.8], [250, 65, 27, -2.0], [-245, 90, 29, 2.2]];
const p19a2 = (c: Ctx): SaidaC => { const u = cl(c.tt / 3.9), cam: Cam = { p: kf3(ease("out", u), [[0, [-46, 74, 172]], [1, [-30, 150, 262]]]), l: kf3(ease("out", u), [[0, [-24, 6, 0]], [1, [-6, 0, -46]]]), fov: 52 };
  return { arte: 2, cam, foco: [0, 0, 0], faixa: 600, boke: 0, ar: 0.75, nos: <>{ANEL.map(([x, z, s, ry], i) => <CaoMorro key={i} p={[x, -2, z]} ry={ry} s={s} t={c.t * 0.7 + i} raca={i % 5 ? R[(i * 2 + 1) % R.length] : QUASE} acorda={i % 4 === 1 ? 0.5 : 0} rabo={0.35} seed={i} f={{ sorri: 0.6 }}><ArvoreVaso p={[0, -0.4, 0]} s={0.07 * s} semVaso /></CaoMorro>)}</> }; };
/** a vez do Canudo: a avenida de ponta a ponta. A onda de gente que senta corre do focinho ao rabo */
const ESP: V3[] = Array.from({ length: 16 }, (_, i) => [1.5 + 5.2 * i, 0.32, 0.5 * Math.sin(i * 0.8)] as V3);
const p19b = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: kf3(ease("io", cl(u / 3.6)), [[0, [-3.4, 1.9, 5.4]], [1, [-9.5, 8.8, 3.4]]]), l: kf3(ease("io", cl(u / 3.6)), [[0, [3.5, 1.4, 0.6]], [1, [15, 0, 0]]]), fov: 42 }, s = (x: number) => ease("io", cl((u - 0.15 - 0.04 * Math.max(0, x)) / 0.4));
  return rua7(cam, <><Comprido espinha={ESP} t={c.t} s={4.6} raca={RACAS.canudo} rabo={1} passo={0} olha={0.35} f={{ sorri: 1, palp: 0.75, abre: 0.1 }} />
    <Gente t={c.tt} cam={cam.p} L={[sentado(DUDA, -0.45, 0.55, PI / 2 - 0.4, [[0, [F.alegre, seco, COLO]], [1.6, [F.sorriso, seco, COLO, { np: 0.2, gy: -0.6 }], 0.3]], { q: 1200, seed: 5 }), sentado(HEROI, -0.4, -0.35, PI / 2 - 0.3, [[0, [F.sorriso, seco, COLO, { ny: -0.3 }]]], { q: 1000, seed: 1 }), ...lado(7, {}, 0, 3.2).map((f): Fig => ({ ...f, q: 420 }))]} />
    <Turba n={330} t={c.t} cam={cam.p} onde={(i) => { const l = i % 2 ? 1 : -1, j = Math.floor(i / 4), f = Math.floor(i / 2) % 2, x = 7.6 + 0.85 * j * 1.02; return [[x + 0.2 * rnd(i), mix(0, -0.3, s(x)), l * (3.2 + 0.75 * f)], l > 0 ? PI : 0]; }} /></>, { foco: [2, 1, 1], faixa: 30, boke: 0.5 }); };
/** a cidade vizinha atravessa a ponte, cada um com a sua almofada */
const CORES = ["#ff9f6a", "#7fd0c8", "#fff1d8", "#f3c14b", "#e98ab0", "#8fb1ff"], NP = 230, ALM = 54;
const vem = (i: number, u: number): { p: V3; ry: number; fase: number; anda: number } => { const l = i % 7, f = Math.floor(i / 7), v = 1.05 + 0.12 * rnd(i * 2.1); return { p: [2.5 + 0.92 * f + 0.4 * rnd(i) - v * u, 6.96, -6.1 + 1.02 * l + 0.25 * rnd(i * 5)], ry: -PI / 2 + 0.1 * (rnd(i * 3) - 0.5), fase: u * v * 9 + i * 1.3, anda: 1 }; };
const p19c = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [-6.8, 9.1 + 0.25 * u, -1.6], l: [6, 7.5, -3.1], fov: 40 }, frente = [SENHORA, PASSANTES[1], TURMA[3], comum(4), PASSANTES[3]];
  return { arte: 2, cam, foco: [-0.5, 7.9, -3], faixa: 5, boke: 0.8, ar: 0.7, nos: <><Multidao n={NP} t={u} cam={cam.p} v={0.01} ate={200} perto={0} semente={11} anda={(i, tt) => vem(i, tt)} />
    {Array.from({ length: ALM }, (_, i) => { const q = vem(i, u), b = 0.05 * Math.abs(Math.sin(q.fase)); return <Almofada key={i} p={[q.p[0], q.p[1] + 1.2 + b, q.p[2]]} r={[PI / 2 - 0.2, 0.3 * rnd(i), 0.1 * Math.sin(q.fase)]} s={0.42} c={CORES[i % 6]} />; })}
    <Gente t={c.tt} cam={cam.p} L={frente.map((d, i): Fig => ({ d, p: (v) => [0.9 - 1.0 * v + 0.5 * (i % 2), 6.96, -5.6 + 1.25 * i], ry: -PI / 2 + 0.05, q: 1000, seed: i + 2, ks: (v: number) => ({ ...F.alegre, ...seco, mo: 0.2, np: -0.05, ny: 0.2 * Math.sin(v * 2 + i), ...both([0.2, -0.05, 0.62], "aberta"), f0: [0, Math.max(0, 0.14 * Math.sin(v * 9 + i)), 0.24 * Math.cos(v * 9 + i)], f1: [0, Math.max(0, -0.14 * Math.sin(v * 9 + i)), -0.24 * Math.cos(v * 9 + i)] }) }))} />
    {frente.map((_, i) => <Almofada key={`f${i}`} p={[0.9 - 1.0 * u + 0.5 * (i % 2) - 0.4, 7.72 + 0.02 * Math.sin(u * 18 + i), -5.6 + 1.25 * i]} r={[0, PI / 2, 0]} s={0.55} c={CORES[(i * 2 + 1) % 6]} />)}</> }; };
// ---------------- 19d · chove
const CHUVA = { ...AVE, hora: 9.5 } as Partial<Plano13>, GP: V3 = [0, 0, 0.4];
const braco = both([0.42, -0.28, 0.72], "aberta");
const p19d = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [-5.2 + 0.25 * u, 1.5, 6.4], l: [1.2, 0.95, -0.6], fov: 42 };
  return rua7(cam, <><Gente t={c.tt} cam={cam.p} L={[sentado(GilE, GP[0], GP[2], -PI / 2 + 0.75, [[0, [F.neutro, seco, braco, { np: -0.1 }]]], { def: GIL, q: 1000, seed: 4 })]} /><BancoDamas p={[4.6, 0.14, -5.8]} r={[0, 0.15, 0]} cam={cam.p} t={c.t} tt={u} come={(v) => cl((v - 0.3) / 0.9)} /></>, { foco: [1, 0.9, -1], faixa: 7, molha: 1, nuvens: 1, exp: 0.82, ar: 1.5, dom: <ChuvaTela t={c.t} op={0.55} n={150} /> }); };
/** o caderno ficou em casa: as duas mãos estão ocupadas, esperando */
const p19d2 = (c: Ctx): SaidaC => { const u = c.tt, som = sm(1.5, 2.3, u), cam: Cam = { p: [-2.5 + 0.12 * u, 1.05, 2.55], l: [-0.12, 0.98, 0.38], fov: 33 };
  return rua7(cam, <><Gente t={c.tt} cam={cam.p} L={[sentado(GilE, GP[0], GP[2], -PI / 2 + 0.75, [[0, [F.neutro, seco, braco, { np: -0.05, gx: 0.2 }]], [0.8, [F.neutro, seco, braco, { np: -0.28, gy: 0.7 }], 0.4], [1.8, [F.sorriso, seco, braco, { np: -0.3, gy: 0.8, a0: 0.45, a1: 0.45 }], 0.35]], { def: GIL, q: 2000, seed: 4 })]} />{Array.from({ length: 7 }, (_, i) => { const g = (u * 1.4 + i * 0.31) % 1; return <mesh key={i} position={[-0.6 + 0.9 * rnd(i * 3) - 0.6 * rnd(i), 0.02, 0.9 + 0.9 * rnd(i * 7)]} rotation={[-PI / 2, 0, 0]}><ringGeometry args={[0.13 * g, 0.13 * g + 0.012, 24]} /><meshBasicMaterial color="#eaf6ff" transparent opacity={0.5 * (1 - g)} depthWrite={false} /></mesh>; })}</>, { foco: [-0.05, 1.05, 0.45], faixa: 0.9, boke: 1.4, molha: 1, nuvens: 1, exp: 0.82 - 0.14 * som, ar: 1.4, dom: <ChuvaTela t={c.t} op={0.55 * (1 - 0.75 * som)} n={120} /> }); };
void VELHO; void fala;
export const CENA19: Plano13[] = cena([["19a", p19a, { ...AVE, hora: 8.6 }], ["19a.2", p19a2, { cidade: true, hora: 9, em: fala("19a", 1) + 0.1 }], ["19b", p19b, { ...AVE, hora: 7.6 }], ["19c", p19c, { cidade: true, hora: 7.8, sem: ["transito", "passeio"] }], ["19d", p19d, CHUVA], ["19d.2", p19d2, { ...CHUVA, em: dito("19d", "o") - 0.1 }]]);
