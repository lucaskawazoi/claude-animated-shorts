// CENA 12 · Domingo, a chave. Cinco da manhã, a cidade inteira dorme sentada em volta dele; a mãe põe o casaco e encosta. Quando acorda, só tem o casaco: ele está no céu, colado no ímã.
// Ela corre: o muro, o mercado, os varais, a ponte. Mil parafusos tremem e nenhum sai. A perna acaba, a chave puxa, ela entende e tira os pés do chão. Clang. A cidade acorda.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World, corre, seq, soma } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { P0, W, both, loc } from "../v4/util-l2";
import { LIA, TEO } from "../elenco/gente";
import { AVO, GIL, NORA } from "../elenco/adultos";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import * as R from "../cidade/moradores";
import { Banquinho } from "../pecas/feira/banca";
import { CanecaNova } from "../pecas/comida/servir";
import { Cano, P } from "../pecas/formas";
import { GEO } from "../v4/malha";
import type { Plano14, Saida14 } from "./Ep";
import { CAIO_JOGO } from "./estadio";
import { Bola14 } from "./lugar-patio";
import { CasacoVermelho, MAE_PRETA, PlantaPlastico, VIZINHO14 } from "./lugar04";
import { BENTO_JOGO } from "./lugar07";
import { EU8 } from "./lugar08";
import { Trico, palmaM } from "./lugar09";
import { BANCO_AVO, Ele10, HP, PARADO, RYM, em10, joelhos, m, parado, senta } from "./lugar10";
import { BolhaSono, CasacoOmbros, Dormidos, Est12, Guindaste12, ImaCheio, Mae12, aurora, doIma, naRoda } from "./lugar12";
import { Adulto, Gente, S, naCara, pl } from "./util14";
import { PomboDorme } from "../pecas/bichos/aves";
import { T } from "./tempo";

const e = (...p: any[]): PoseP => Object.assign({}, ...p);
const DORME: PoseP = { ...F.dormindo, mo: 0.1, mw: 0.34 };
/** de um ponto a outro, com arrancada e chegada mansas */
const vai = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

// ---------------- 12.1 · gente dormindo em posições impossíveis ----------------
type Dr = { id: string; d: Def; seed: number; de?: React.FC<any>; a?: any; w: () => World; p: (u: number) => PoseP; com?: (s: S, t: number) => React.ReactNode; bolha?: number };
const alto = (w: World, y: number): World => ({ ...w, pos: [w.pos[0], y, w.pos[2]] });
const resp = (u: number, i: number) => 0.03 * Math.sin(u * 1.9 + i);
/** a turma no fundo da roda, da esquerda para a direita de quem olha do meio */
const DR: Dr[] = [
  { id: "avo", d: AVO, seed: 3, de: AvoE, w: () => senta(em10(-2.75, -2.0), AVO, 0.45, 0.24, 0.1, 0.08), p: (u) => ({ ...DORME, np: 0.34, nr: 0.12, m0: [-0.06, -0.3 + 0.03 * Math.sin(u * 19), 0.6], m1: [-0.06, -0.3 - 0.03 * Math.sin(u * 19), 0.6], h0: "punho", h1: "punho" }), com: (s, t) => <><Trico a={palmaM(AVO, s, 0)} b={palmaM(AVO, s, 1)} t={t} /><group position={[s.w.pos[0], 0, s.w.pos[2]]} scale={BANCO_AVO}><Banquinho /></group></> },
  // a colher de pau é o travesseiro
  { id: "nora", d: NORA, seed: 8, de: NoraE, a: () => ({ pano: "nada" }), w: () => senta(em10(-1.62, -2.3), NORA, 0.13, 0.5, 0.07, 0.16), p: (u) => ({ ...DORME, puff: 0.35, cp: 0.18, np: 0.02 + resp(u, 1), nr: 0.3, rol: 0.05 * Math.sin(u * 1.4), m0: [-0.3, -0.42, 0.62], m1: [-0.3, -0.18, 0.62], h0: "punho", h1: "punho" }), com: (s) => { const q = naCara(NORA, s, [0.02, -0.5, 0.22]), a = palmaM(NORA, s, 0), b = palmaM(NORA, s, 1), x = (a[0] + b[0]) / 2, z = (a[2] + b[2]) / 2; return <><Cano pts={[[x, 0.02, z], [q[0], q[1] - 0.12, q[2]]]} d={0.045} m="madeira" c="#e0a868" reto traco={0.7} /><P geo={GEO.sph} p={[q[0], q[1] - 0.04, q[2]]} s={[0.3, 0.13, 0.24]} r={[0, RYM, 0]} m="madeira" c="#e0a868" traco={0.7} /></>; }, bolha: 0.16 },
  { id: "caio", d: CAIO_JOGO, seed: 60, w: () => senta(em10(-0.45, -2.35), CAIO_JOGO, 0.14, 0.5, 0.05, 0.2), p: (u) => ({ ...DORME, mo: 0.32, mr: 0.6, np: 0.05 + resp(u, 2), nr: -0.05, m0: [-0.1, -0.62, 0.5], m1: [-0.1, -0.62, 0.5], h0: "solta", h1: "solta" }) },
  // o Bento de bruços na cabeça do Caio, como gato em muro
  { id: "bento", d: BENTO_JOGO, seed: 53, w: () => alto(em10(-0.6, -2.35, [5, -2.0]), 1.07), p: (u) => ({ ...DORME, fx: 1.45 + 0.4 * resp(u, 3), np: -0.25, ny: -1.0, nr: 0.1, cp: 0.2, pp: 0.15, m0: [0.12, -0.05, 0.95], m1: [0.12, -0.05, 0.95], h0: "solta", h1: "solta", f0: [0.08, 0.32, 0.72], f1: [0.02, 0.28, 0.62], p0: 0.5, p1: 0.6 }), bolha: 0.13 },
  // o Teo de ponta-cabeça, abraçado na bola
  { id: "teo", d: TEO, seed: 11, w: () => alto(em10(0.72, -2.2), 0.7), p: (u) => ({ ...DORME, fx: PI + 0.05 * Math.sin(u * 1.3), fz: 0.06 * Math.sin(u * 1.7), np: 0, m0: [-0.16, -0.5, 0.55], m1: [-0.16, -0.5, 0.55], h0: "aberta", h1: "aberta", f0: [0.16, 0.2, 0.3], f1: [0.3, 0.42, 0.1], p0: 0.5, p1: 0.8 }), com: (s) => { const a = palmaM(TEO, s, 0), b = palmaM(TEO, s, 1); return <Bola14 p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} s={0.24} />; } },
  // o dominó: o prefeito no carteiro, o carteiro no nada
  { id: "prefeito", d: R.PREFEITO, seed: 33, w: () => senta(em10(1.72, -2.35), R.PREFEITO, 0.13, 0.5, 0.05, 0.18), p: (u) => ({ ...DORME, mo: 0.42, mr: 0.7, rol: 0.36, nr: 0.24, np: -0.1 + resp(u, 5), m0: [-0.24, -0.6, 0.45], m1: [-0.2, -0.62, 0.45], h0: "punho", h1: "punho" }) },
  { id: "carteiro", d: R.CARTEIRO, seed: 35, w: () => senta(em10(2.5, -2.3), R.CARTEIRO, 0.12, 0.5, 0.05, 0.16), p: (u) => ({ ...DORME, rol: 0.5, nr: 0.3, np: 0.08 + resp(u, 6), m0: [-0.3, -0.62, 0.5], m1: [-0.3, -0.62, 0.5], h0: "punho", h1: "punho" }), bolha: 0.12 },
  { id: "vizinho", d: VIZINHO14, seed: 21, w: () => senta(em10(3.3, -1.6), VIZINHO14, 0.13, 0.5, 0.06, 0.16), p: (u) => ({ ...DORME, np: 0.32 + resp(u, 7), nr: -0.2, cp: 0.2, m0: [-0.3, -0.45, 0.6], m1: [-0.3, -0.42, 0.6], h0: "punho", h1: "punho" }), com: (s) => { const b = palmaM(VIZINHO14, s, 1); return <PlantaPlastico p={[b[0], b[1] - 0.2, b[2]]} s={0.7} />; } },
  { id: "lia", d: LIA, seed: 4, w: () => senta(em10(-3.4, -1.45), LIA, 0.1, 0.42), p: (u) => ({ ...DORME, np: -0.42 + resp(u, 8), nr: 0.35, rol: 0.3, m0: [0.3, -0.8, -0.2], m1: [0.3, -0.8, -0.2] }), bolha: 0.12 },
];
/** o professor Gil: em pé, durinho, olho aberto. Dorme também: a bolha entrega */
const GW = () => em10(1.15, -3.15), gilP = (u: number): PoseP => ({ ...F.neutro, o0: 1.06, o1: 1.06, gx: 0, gy: 0.05, mc: 0, mw: 0.3, mo: 0.05, b0: 0.35, b1: 0.35, rol: 0.05 * Math.sin(u * 1.2), nr: 0.04 * Math.sin(u * 1.2 + 0.5), m0: [0.14, -0.94, 0.06], m1: [-0.1, -0.42, 0.62], h1: "punho" });
const Gil12: React.FC<{ c: Ctx; cam: V3; q?: number; bolha?: number }> = ({ c, cam, q = 900, bolha }) => { const f = (u: number): S => ({ p: P0(gilP(u)), w: GW() }), s = f(c.tt), b = palmaM(GIL, s, 1); return <><Adulto de={GilE} c={c} cam={cam} f={f} seed={9} q={q} a={() => ({ vida: 0 })} /><CanecaNova p={[b[0], b[1] - 0.02, b[2]]} s={1.5} ry={RYM} c="#8fd0ff" f="#fffaf0" des={"liso" as any} fumaca={false} t={c.t} />{bolha === undefined ? null : <BolhaSono d={GIL} s={s} t={c.t} cam={cam} r={0.3} k={bolha} />}</>; };
const Turma: React.FC<{ c: Ctx; cam: V3; so?: string[]; tira?: string[]; q?: number }> = ({ c, cam, so, tira = [], q = 900 }) => <>{DR.filter((g) => !tira.includes(g.id) && (!so || so.includes(g.id))).map((g) => { const f = (u: number): S => ({ p: P0(g.p(c.t - c.tt + u)), w: g.w() }), r = { c, cam, f, seed: g.seed, q }, s = f(c.tt); return <React.Fragment key={g.id}>{g.de ? <Adulto de={g.de} a={g.a} {...r} /> : <Gente d={g.d} {...r} vida={0.3} />}{g.com?.(s, c.t)}{g.bolha ? <BolhaSono d={g.d} s={s} t={c.t} cam={cam} seed={g.seed} r={g.bolha} /> : null}</React.Fragment>; })}</>;
/** o resto da cidade no gramado, atrás da turma */
const RODA_G = naRoda([[4.1, 22], [5.1, 27], [6.2, 33], [7.3, 39]], 0.9), Grama12: React.FC<{ c: Ctx }> = ({ c }) => <Dormidos L={RODA_G} t={c.t} />;
const NG = [GW().pos[0], GW().pos[2]], longeGil = (d: { p: V3 }) => Math.hypot(d.p[0] - NG[0], d.p[2] - NG[1]) > 0.9; void longeGil;
/** a mãe acordada, sentada de joelhos ao pé dele */
const MP: [number, number] = [-0.56, -0.02], maeJ = (): World => joelhos(em10(MP[0], MP[1], [-0.1, 3]), 0.3);

// 12.1a · de cima: ele travado no meio, a cidade inteira caída de sono em volta
const T1A = 560.4, T1B = T("12.1", "manha") + 0.3, T1C = T("12.1", "dormindo") - 0.05, T1D = T("12.1", "Sentada") - 0.14;
const a1 = (c: Ctx): Saida14 => { const k = c.tt / 1.3, cam: Cam = { p: m([1.3 - 0.3 * k, 2.5 + 0.55 * k, 4.4 + 1.1 * k]), l: m([0.1, 0.62, -0.7]), fov: 42 };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1000} pombo={9} /><Mae12 c={c} cam={cam.p} q={700} f={() => ({ p: P0({ ...F.murcha, ny: 0.7, np: -0.1, nr: 0.06, m0: [-0.1, -0.8, 0.4], m1: [-0.1, -0.8, 0.4] }), w: maeJ() })} /><Turma c={c} cam={cam.p} q={520} /><Gil12 c={c} cam={cam.p} q={500} /><Grama12 c={c} /></>, { em: m([0, 0.6, -0.8]), r: 6, lances: ["principal", "golD"], boke: 1.3 }); };
// 12.1b · a dona Nora na colher, o Bento no Caio
const a2 = (c: Ctx): Saida14 => { const k = c.tt / 1.05, cam: Cam = { p: m([-1.3 + 0.45 * k, 1.05, 0.55]), l: m([-1.2 + 0.55 * k, 0.88, -2.3]), fov: 40 };
  return aurora(c, cam, <><Turma c={c} cam={cam.p} q={1400} /><Gil12 c={c} cam={cam.p} q={500} /><Grama12 c={c} /></>, { em: m([-1, 0.6, -2.3]), r: 3, lances: ["principal", "golD"], foco: m([-0.9, 0.7, -2.2]), faixa: 1.2 }); };
// 12.1c · o Teo de ponta-cabeça, o dominó do prefeito
const a3 = (c: Ctx): Saida14 => { const k = c.tt / 0.85, cam: Cam = { p: m([1.15 + 0.5 * k, 0.95, 0.55]), l: m([1.15 + 0.5 * k, 0.86, -2.2]), fov: 40 };
  return aurora(c, cam, <><Turma c={c} cam={cam.p} q={1400} /><Gil12 c={c} cam={cam.p} q={500} /><Grama12 c={c} /></>, { em: m([1.4, 0.6, -2.2]), r: 3, lances: ["principal", "golD"], foco: m([1.4, 0.7, -2.1]), faixa: 1.2 }); };
// 12.1d · «Sentada.» O professor Gil, em pé, de olho aberto. E a bolha do sono
const a4 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([1.0, 1.06, -0.75 - 0.12 * c.tt]), l: m([1.18, 1.16, -3.15]), fov: 36 };
  return aurora(c, cam, <><Turma c={c} cam={cam.p} q={600} so={["prefeito", "carteiro", "caio"]} /><Gil12 c={c} cam={cam.p} q={2000} bolha={sm(0.35, 0.8, c.tt) * (0.75 + 0.25 * Math.sin(c.tt * 7))} /><Grama12 c={c} /></>, { em: m([1.15, 1.1, -3.1]), r: 3, lances: ["principal", "golD"], foco: m([1.15, 1.2, -3.0]), faixa: 0.8, boke: 2 }); };

// ---------------- 12.2 · o casaco e só um minuto ----------------
const T2 = T("12.2") - 0.12, T2B = T("12.2", "seus") + 0.02, T2C = T("12.2", "E") - 0.06, T2D = T("12.2", "um") - 0.1, T2E = 570.75;
/** quem tem vermelho na roupa não aparece perto do casaco */
const LONGE = ["avo", "teo"];
/** ela em pé atrás dele, do lado do braço de trás; as duas mãos no casaco */
const MA = (): World => em10(-0.56, -0.26, [0.1, 0.9]);
// 12.2a · o casaco vermelho desce nos ombros dele: a única cor do azul
const b1 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.3, 1.32, 2.2 - 0.1 * c.tt]), l: m([-0.2, 1.1, 0]), fov: 38 }, põe = T("12.2", "poe") - T2;
  const alt = (u: number) => sm(põe + 0.75, põe - 0.05, u), fm = (u: number): S => { const k = alt(u), mao = (s: number): V3 => m([s * 0.19, 0.84 + 0.46 * k, 0.02 - 0.16 * k]); return { p: seq(u, [[0, [F.murcha, { mc: -0.1, bags: 0.4, np: 0.16, ny: 0.25, gy: -0.3, gx: 0.2 }]], [põe + 0.5, [F.sorriso, { mc: 0.3, mw: 0.4, a0: 0.6, a1: 0.6, o0: 0.6, o1: 0.6, bags: 0.4, np: 0.26, ny: 0.3, nr: 0.1, gy: -0.6 }], 0.5]]), w: { ...MA(), w0: [mao(-1), 1], w1: [mao(1), 1] } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1900} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={1700} /><CasacoOmbros f={parado()} u={c.tt} alto={0.46 * alt(c.tt)} t={c.t} /><Turma c={c} cam={cam.p} q={500} tira={LONGE} /><Grama12 c={c} /></>, { r: 3, lances: ["principal", "golD"], foco: m([0, 1.1, 0.1]), faixa: 0.8, boke: 2.2 }); };
// 12.2b · a mão preta fecha a gola; ele, nada
const b2 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.34, 1.04, 1.5]), l: m([-0.02, 0.98, 0]), fov: 33 }, fm = (u: number): S => { const ap = Math.sin(cl((u - 0.15) / 0.5) * PI); return { p: P0({ ...F.sorriso, mc: 0.3, mw: 0.4, a0: 0.6, a1: 0.6, o0: 0.55, o1: 0.55, bags: 0.4, np: 0.3, ny: 0.3, nr: 0.12, gy: -0.6 }), w: { ...MA(), w0: [m([-0.17, 0.8, 0.16]), 1], w1: [m([0.12 - 0.05 * ap, 0.76, 0.25]), 1] } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={2100} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={1500} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Turma c={c} cam={cam.p} q={400} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.4, lances: ["principal", "golD"], foco: m([0, 0.98, 0.2]), faixa: 0.5, boke: 2.4 }); };
/** ela de joelhos, a cabeça na dele */
const JUNTO = (u: number, k = 1): S => ({ p: P0({ ...F.murcha, mc: 0.12, bags: 0.45, a0: 0.5, a1: 0.5, o0: 0.45, o1: 0.45, np: 0.1, ny: 0.12 * k, nr: 0.36 * k, rol: 0.16 * k, m0: [-0.1, -0.7, 0.45], m1: [0.2, -0.5, 0.4], h0: "solta", cp: 0.05 + 0.01 * Math.sin(u * 2) }), w: { ...joelhos(em10(-0.62, 0.06, [-0.3, 3]), 0.28), w1: [m([0.02, 0.62, 0.3]), k] } });
// 12.2c · ela desce e encosta
const b3 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.2, 0.98, 2.5 - 0.1 * c.tt]), l: m([-0.24, 0.84, 0]), fov: 38 }, fm = (u: number): S => { const k = sm(0.02, 0.62, u), b = JUNTO(u, sm(0.45, 0.95, u)), a = em10(-0.6, -0.1, [-0.2, 3]); return { p: b.p, w: { ...b.w, pos: vai([a.pos[0], 0, a.pos[2]], b.w.pos, k), wf0: [b.w.wf0![0], k], wf1: [b.w.wf1![0], k] } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1700} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={1700} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Turma c={c} cam={cam.p} q={600} tira={LONGE} /><Grama12 c={c} /></>, { r: 3, lances: ["principal", "golD"], foco: m([-0.3, 0.95, 0.1]), faixa: 0.8, boke: 2.1 }); };
// 12.2d · só um minuto: o olho dela briga, e fecha
const b4 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([-0.3, 1.0, 1.55 - 0.08 * c.tt]), l: m([-0.36, 1.02, 0]), fov: 34 }, fm = (u: number): S => { const o = 0.45 * sm(0.75, 0.35, u) + 0.4 * sm(0.95, 1.05, u) * sm(1.7, 1.15, u), s = JUNTO(u); return { ...s, p: { ...s.p, o0: o, o1: o, fe: -1, mo: 0.08 * sm(1.6, 2, u), mr: 0.7, np: 0.1 + 0.05 * sm(1.2, 1.9, u), nr: 0.36 + 0.05 * sm(1.2, 1.9, u) } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={2000} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={2200} vida={0.4} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Turma c={c} cam={cam.p} q={400} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.4, lances: ["principal", "golD"], foco: m([-0.45, 1.05, 0.2]), faixa: 0.45, boke: 2.5 }); };
/** o guindaste passa pelo canto do estádio, a lança por cima do gramado */
const CANTO = (t: number, x0: number, t0: number, v = 1.1): Est12 => ({ px: x0 + v * (t - t0), y: 0, pz: -21.5, giro: 3.7, ima: Math.atan2(HP[0] - x0, HP[2] + 18), bal: [0.05 * Math.sin(t * 1.5), 0.03 * Math.cos(t * 1.1)], treme: 0.2 });
// 12.2e · longe, alguém vem cantando. O pombo abre um olho
const b5 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.5, 1.26, 1.7]), l: m([0.02, 1.34, 0]), fov: 36 }, ec = CANTO(c.t, 21.5, T2E, 1.6);
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1800} porta={0.5} /><PomboOlho c={c} olho={sm(0.55, 0.62, c.tt)} /><Mae12 c={c} cam={cam.p} f={(u) => { const s = JUNTO(u); return { ...s, p: { ...s.p, ...DORME, nr: 0.42, rol: 0.16 } }; }} q={1500} vida={0.4} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Guindaste12 c={c} cam={cam.p} e={ec} ima={{ sem: ["ele", "pombo"] }} qMot={300} /><Grama12 c={c} /></>, { r: 2.6, lances: ["principal", "golD"], foco: m([0, 1.4, 0.1]), faixa: 0.5, boke: 1.6 }); };
const PomboOlho: React.FC<{ c: Ctx; olho: number }> = ({ c, olho }) => <group position={naCara(EU8, parado()(), [-0.17, 0.62, 0])} rotation={[0, RYM + 0.35, 0]}><PomboDorme p={[0, -0.02, 0]} t={c.t} s={0.62} olho={olho} /></group>;

// ---------------- 12.3 a 12.5 · a chave fareja, o casaco vazio, o céu ----------------
void THREE; void corre; void soma; void cl; void rnd; void both; void loc; void W; void CasacoVermelho; void MAE_PRETA; void PARADO; void ImaCheio; void doIma;
export const C12: Plano14[] = [
  pl("12.1a", T1A, a1), pl("12.1b", T1B, a2), pl("12.1c", T1C, a3), pl("12.1d", T1D, a4),
  pl("12.2a", T2, b1), pl("12.2b", T2B, b2), pl("12.2c", T2C, b3), pl("12.2d", T2D, b4), pl("12.2e", T2E, b5),
];
