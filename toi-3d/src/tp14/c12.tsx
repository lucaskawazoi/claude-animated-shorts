// CENA 12 · Domingo, a chave. Cinco da manhã, a cidade inteira dorme sentada em volta dele; a mãe põe o casaco e encosta. Quando acorda, só tem o casaco: ele está no céu, colado no ímã.
// Ela corre: o muro, o mercado, os varais, a ponte. Mil parafusos tremem e nenhum sai. A perna acaba, a chave puxa, ela entende e tira os pés do chão. Clang. A cidade acorda.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World, corre, seq, soma } from "../v4/atuar";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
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
import { HEROI_JOGO as EU8 } from "./estadio"; // de domingo em diante o uniforme já secou
import { Trico, palmaM } from "./lugar09";
import { BANCO_AVO, Ele10, HP, PARADO, RYM, em10, joelhos, m, parado, senta } from "./lugar10";
import { BolhaSono, RuaCanto, CasacoOmbros, Dorminhoco, Dormidos, Est12, Guindaste12, ImaCheio, LencolNela, MAE_IMA, Mae12, Muro12, PISTA, PilhaLatas, SOFA_IMA, VIGA, Varais12, ZF, ZM, aurora, doIma, eleNoIma, est12, maeNoIma, naCidade12, naPonteDia, naRoda } from "./lugar12";
import { Pato11 } from "./lugar11";
import { Adulto, Gente, Plim, S, naCara, pl } from "./util14";
import { PomboDorme } from "../pecas/bichos/aves";
import { T } from "./tempo";

const e = (...p: any[]): PoseP => Object.assign({}, ...p);
const DORME: PoseP = { ...F.dormindo, mo: 0.1, mw: 0.34 };
/** de um ponto a outro, com arrancada e chegada mansas */
/** curva que passa por todos os pontos sem parar em nenhum (cúbica monótona): é o que faz um voo ser contínuo */
const cur = (t: number, K: [number, number][]): number => { const n = K.length - 1; if (t <= K[0][0]) return K[0][1]; if (t >= K[n][0]) return K[n][1]; const d = K.slice(1).map((k, i) => (k[1] - K[i][1]) / (k[0] - K[i][0])), g = K.map((_, i) => (i === 0 ? d[0] : i === n ? d[n - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]))); let i = 0; while (t > K[i + 1][0]) i++; const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * g[i] + (3 * u2 - 2 * u3) * K[i + 1][1] + (u3 - u2) * h * g[i + 1]; };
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
  { id: "teo", d: TEO, seed: 11, w: () => alto(em10(0.72, -2.2, [0.5, -9]), 0.7), p: (u) => ({ ...DORME, fx: PI + 0.05 * Math.sin(u * 1.3), fz: 0.06 * Math.sin(u * 1.7), np: 0, m0: [-0.06, -0.42, 0.74], m1: [-0.06, -0.42, 0.74], h0: "aberta", h1: "aberta", f0: [0.16, 0.2, 0.3], f1: [0.3, 0.42, 0.1], p0: 0.5, p1: 0.8 }), com: (s) => { const a = palmaM(TEO, s, 0), b = palmaM(TEO, s, 1); return <Bola14 p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} s={0.24} />; } },
  // o dominó: o prefeito no carteiro, o carteiro no nada
  { id: "prefeito", d: R.PREFEITO, seed: 33, w: () => senta(em10(1.72, -2.35), R.PREFEITO, 0.13, 0.5, 0.05, 0.18), p: (u) => ({ ...DORME, mo: 0.42, mr: 0.7, rol: 0.36, nr: 0.24, np: -0.1 + resp(u, 5), m0: [-0.24, -0.6, 0.45], m1: [-0.2, -0.62, 0.45], h0: "punho", h1: "punho" }) },
  { id: "carteiro", d: R.CARTEIRO, seed: 35, w: () => senta(em10(2.5, -2.3), R.CARTEIRO, 0.12, 0.5, 0.05, 0.16), p: (u) => ({ ...DORME, rol: 0.5, nr: 0.3, np: 0.08 + resp(u, 6), m0: [-0.3, -0.62, 0.5], m1: [-0.3, -0.62, 0.5], h0: "punho", h1: "punho" }), bolha: 0.12 },
  { id: "vizinho", d: VIZINHO14, seed: 21, w: () => senta(em10(3.3, -1.6), VIZINHO14, 0.13, 0.5, 0.06, 0.16), p: (u) => ({ ...DORME, np: 0.32 + resp(u, 7), nr: -0.2, cp: 0.2, m0: [-0.3, -0.45, 0.6], m1: [-0.3, -0.42, 0.6], h0: "punho", h1: "punho" }), com: (s) => { const b = palmaM(VIZINHO14, s, 1); return <PlantaPlastico p={[b[0], b[1] - 0.2, b[2]]} s={0.7} />; } },
  { id: "lia", d: LIA, seed: 4, w: () => senta(em10(-3.4, -1.45), LIA, 0.1, 0.42), p: (u) => ({ ...DORME, np: -0.42 + resp(u, 8), nr: 0.35, rol: 0.3, m0: [0.3, -0.8, -0.2], m1: [0.3, -0.8, -0.2] }), bolha: 0.12 },
];
/** o professor Gil: em pé, durinho, olho aberto. Dorme também: a bolha entrega */
const GW = () => em10(1.4, -3.1), gilP = (u: number): PoseP => ({ ...F.neutro, o0: 1.06, o1: 1.06, gx: 0, gy: 0.05, mc: 0, mw: 0.3, mo: 0.05, b0: 0.35, b1: 0.35, rol: 0.05 * Math.sin(u * 1.2), nr: 0.04 * Math.sin(u * 1.2 + 0.5), m0: [0.14, -0.94, 0.06], m1: [-0.1, -0.42, 0.62], h1: "punho" });
const Gil12: React.FC<{ c: Ctx; cam: V3; q?: number; bolha?: number }> = ({ c, cam, q = 900, bolha }) => { const f = (u: number): S => ({ p: P0(gilP(u)), w: GW() }), s = f(c.tt), b = palmaM(GIL, s, 1); return <><Adulto de={GilE} c={c} cam={cam} f={f} seed={9} q={q} a={() => ({ vida: 0 })} /><CanecaNova p={[b[0], b[1] - 0.02, b[2]]} s={1.5} ry={RYM} c="#8fd0ff" f="#fffaf0" des={"liso" as any} fumaca={false} t={c.t} />{bolha === undefined ? null : <BolhaSono d={GIL} s={s} t={c.t} cam={cam} r={0.3} k={bolha} dy={-0.26} />}</>; };
/** o olho que abre de estalo */
const ABRE: PoseP = { o0: 1.22, o1: 1.22, es: 1.06, fe: 0, mo: 0.08, mr: 0.9, mw: 0.3, b0: 0.9, b1: 0.9, puff: 0 };
const Turma: React.FC<{ c: Ctx; cam: V3; so?: string[]; tira?: string[]; q?: number; /** segundos desde que todos abriram o olho */ acorda?: number }> = ({ c, cam, so, tira = [], q = 900, acorda = -1 }) => <>{DR.filter((g) => !tira.includes(g.id) && (!so || so.includes(g.id))).map((g) => { const f = (u: number): S => ({ p: P0(g.p(Math.min(c.t - c.tt + u, c.t - Math.max(0, acorda))), acorda + u - c.tt >= 0 ? ABRE : {}), w: g.w() }), r = { c, cam, f, seed: g.seed, q }, s = f(c.tt); return <React.Fragment key={g.id}>{g.de ? <Adulto de={g.de} a={g.a} {...r} /> : <Gente d={g.d} {...r} vida={0.3} />}{g.com?.(s, c.t)}{g.bolha && acorda < 0 ? <BolhaSono d={g.d} s={s} t={c.t} cam={cam} seed={g.seed} r={g.bolha} /> : null}</React.Fragment>; })}</>;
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
const a4 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([1.22, 1.06, -0.72 - 0.12 * c.tt]), l: m([1.42, 1.24, -3.1]), fov: 38 };
  return aurora(c, cam, <><Gil12 c={c} cam={cam.p} q={2000} bolha={sm(0.35, 0.8, c.tt) * (0.75 + 0.25 * Math.sin(c.tt * 7))} /><Grama12 c={c} /></>, { em: m([1.4, 1.1, -3.1]), r: 3, lances: ["principal", "golD"], foco: m([1.4, 1.2, -2.95]), faixa: 0.8, boke: 2 }); };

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
const JUNTO = (u: number, k = 1): S => ({ p: P0({ ...F.murcha, mc: 0.12, bags: 0.45, a0: 0.5, a1: 0.5, o0: 0.45, o1: 0.45, np: 0.1, ny: 0.12 * k, nr: 0.36 * k, rol: 0.16 * k, m0: [-0.1, -0.7, 0.45], m1: [0.2, -0.5, 0.4], h0: "solta", cp: 0.05 + 0.01 * Math.sin(u * 2) }), w: { ...joelhos(em10(-0.62, 0.06, [-0.3, 3]), 0.28), w1: [m([-0.19, 0.6, 0.2]), k] } });
// 12.2c · ela desce e encosta
const b3 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.2, 0.98, 2.5 - 0.1 * c.tt]), l: m([-0.24, 0.84, 0]), fov: 38 }, fm = (u: number): S => { const k = sm(0.02, 0.62, u), b = JUNTO(u, sm(0.45, 0.95, u)), a = em10(-0.6, -0.1, [-0.2, 3]); return { p: b.p, w: { ...b.w, pos: vai([a.pos[0], 0, a.pos[2]], b.w.pos, k), wf0: [b.w.wf0![0], k], wf1: [b.w.wf1![0], k] } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1700} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={1700} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Turma c={c} cam={cam.p} q={600} tira={LONGE} /><Grama12 c={c} /></>, { r: 3, lances: ["principal", "golD"], foco: m([-0.3, 0.95, 0.1]), faixa: 0.8, boke: 2.1 }); };
// 12.2d · só um minuto: o olho dela briga, e fecha
const b4 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([-0.3, 1.0, 1.55 - 0.08 * c.tt]), l: m([-0.36, 1.02, 0]), fov: 34 }, fm = (u: number): S => { const o = 0.45 * sm(0.75, 0.35, u) + 0.4 * sm(0.95, 1.05, u) * sm(1.7, 1.15, u), s = JUNTO(u); return { ...s, p: { ...s.p, o0: o, o1: o, fe: -1, mo: 0.08 * sm(1.6, 2, u), mr: 0.7, np: 0.1 + 0.05 * sm(1.2, 1.9, u), nr: 0.36 + 0.05 * sm(1.2, 1.9, u) } }; };
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={2000} pombo={9} /><Mae12 c={c} cam={cam.p} f={fm} q={2200} vida={0.4} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><Turma c={c} cam={cam.p} q={400} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.4, lances: ["principal", "golD"], foco: m([-0.45, 1.05, 0.2]), faixa: 0.45, boke: 2.5 }); };
/** o guindaste passa pela rua do canto do estádio (`RuaCanto`, entre a arquibancada principal e a do gol), a lança por cima do gramado */
const CANTO = (t: number, x0: number, t0: number, v = 1.1): Est12 => ({ px: x0 + v * (t - t0), y: 0, pz: -21.5, giro: 3.7, ima: Math.atan2(HP[0] - (x0 + v * (t - t0) - 5.4), HP[2] + 18.1), bal: [0.05 * Math.sin(t * 1.5), 0.03 * Math.cos(t * 1.1)], treme: 0.2 });
// 12.2e · longe, alguém vem cantando. O pombo abre um olho
const b5 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.45, 1.26, 1.85]), l: m([-0.1, 1.26, 0]), fov: 37 }, ec = ecEm(c.t);
  return aurora(c, cam, <><Ele10 c={c} cam={cam.p} q={1800} porta={0.5} /><PomboOlho c={c} olho={sm(0.55, 0.62, c.tt)} /><Mae12 c={c} cam={cam.p} f={(u) => { const s = JUNTO(u); return { ...s, p: { ...s.p, ...DORME, nr: 0.42, rol: 0.16 } }; }} q={1500} vida={0.4} /><CasacoOmbros f={parado()} u={c.tt} t={c.t} /><RuaCanto /><Guindaste12 c={c} cam={cam.p} e={ec} ima={{ sem: ["ele", "pombo"] }} qMot={300} /><Grama12 c={c} /></>, { r: 2.6, lances: ["principal", "golD"], foco: m([0, 1.4, 0.1]), faixa: 0.5, boke: 1.6 }); };
const PomboOlho: React.FC<{ c: Ctx; olho: number }> = ({ c, olho }) => <group position={naCara(EU8, parado()(), [-0.17, 0.62, 0])} rotation={[0, RYM + 0.35, 0]}><PomboDorme p={[0, -0.02, 0]} t={c.t} s={0.62} olho={olho} /></group>;

// ---------------- 12.3 a 12.5 · a chave fareja, o casaco vazio, o céu ----------------
const T3 = 572.42, T3B = T("12.3", "puxando") - 0.1, T4 = T("12.4") - 0.12, T4B = T("12.4", "um") - 0.06, T5 = T("12.5") - 0.12, T5B = T("12.5", "colado") - 0.1, T5C = T("12.5", "trinta") - 0.12, T6 = T("12.6") - 0.12;
/** onde ela dormiu, e onde fica em pé */
const D0 = em10(-0.62, 0.06, [-0.3, 3]), ecEm = (t: number) => CANTO(t, 29, T2E, 0.9);
const nrm = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
/** da mão dela para o ímã, um pouco mais para cima */
const paraCeu = (t: number): V3 => { const q = doIma(ecEm(t), [0, -1.5, 0]), d = nrm([q[0] - D0.pos[0], q[1] - 1.2, q[2] - D0.pos[2]]); return nrm([d[0], d[1] + 0.75, d[2]]); };
const FACE = ["o0", "o1", "gx", "gy", "b0", "b1", "a0", "a1", "mo", "mc", "mw", "mr", "ms", "mv", "np", "ny", "nr", "es", "fe", "la", "lb", "te", "tears", "bags", "blush", "shk", "sweat", "puff", "line"], soFace = (p: any): PoseP => Object.fromEntries(FACE.filter((k) => p[k] !== undefined).map((k) => [k, p[k]])) as PoseP;
// 12.3a · ela dorme encostada em nada; a chave levanta o focinho e fareja
const g1 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([-0.35, 0.72, 1.62 - 0.05 * c.tt]), l: m([-0.56, 0.84, 0]), fov: 41 }, sobe = (u: number) => sm(0.95, 1.5, u), chave = (u: number): V3 => { const k = sm(0.18, 0.5, u), z = sm(0.95, 1.15, u), fa = m([(0.62 + 0.5 * Math.sin((u - 0.4) * 11)) * k, 0.75 + 0.2 * Math.sin(u * 23) * k, 0.45]), o = m([0, 0, 0]); return nrm(vai(nrm([fa[0] - o[0], mix(-0.9, fa[1], k), fa[2] - o[2]]), paraCeu(c.t), z)); };
  const f = (u: number): S => { const s = JUNTO(u), h = vai(m([-0.1, 0.6, 0.32]), m([-0.08, 1.24, 0.06]), sobe(u)), a = 0.02 * Math.sin(u * 23) * sm(0.2, 0.5, u); return { p: { ...s.p, ...DORME, mo: 0.12, bags: 0.4, nr: 0.44 - 0.16 * sobe(u), rol: 0.2 - 0.12 * sobe(u), np: 0.12 - 0.1 * sobe(u), h1: "punho", b0: 0.1 + 0.5 * sobe(u), b1: 0.1 + 0.5 * sobe(u) }, w: { ...s.w, w0: [m([-0.84, 0.52, 0.38]), 1], w1: [[h[0], h[1] + a, h[2]], 1] } }; };
  return aurora(c, cam, <><Mae12 c={c} cam={cam.p} f={f} q={2100} chave={chave} vida={0.5} /><Turma c={c} cam={cam.p} q={500} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.6, lances: ["principal", "golD"], foco: m([-0.6, 0.85, 0.3]), faixa: 0.6, boke: 2.2 }); };
/** ela em pé, o braço esticado para o céu, na ponta do pé */
const PUXA = (c: Ctx, k: number, x: PoseP = {}, ry = D0.ry!): S => { const y = 0.05 * k + 0.012 * Math.sin(c.t * 9), om = loc(D0.pos[0], D0.pos[2], ry, [0.36, 0, 0.02]), h: V3 = [om[0], 1.52 + y, om[2]]; return { p: P0({ ...F.neutro, bags: 0.4, p0: 0.85 * k, p1: 0.85 * k, f0: [0.04, 0.05 * k, 0], f1: [0.06, 0.12 * k + 0.06 * Math.sin(c.t * 8), -0.12 * k], ag: 0, sq: 0.05 * k, m0: [0.7, -0.45 + 0.12 * Math.sin(c.t * 7), 0.2], h0: "aberta", h1: "punho", ...x }), w: { pos: [D0.pos[0], y + 0.05 * k, D0.pos[2]], ry, w1: [h, 1] } }; };
// 12.3b · puxada para cima, na ponta do pé, ela acorda. Atrás, no céu, o ímã já vai
const g2 = (c: Ctx): Saida14 => { const cam: Cam = { p: [24.15, 0.75, 3.3], l: [23.75, 1.36, 0], fov: 40 }, f = (u: number): S => { const k = sm(0, 0.42, u), b = PUXA(c, k, {}, -0.2), s = seq(u, [[0, [DORME, { nr: 0.3 }]], [0.42, [F.espanto, { mo: 0.2, np: -0.1, nr: 0, bags: 0.4 }], 0.12], [0.72, [F.espanto, { mo: 0.3, np: -0.4, ny: 0.5, gy: 0.6, gx: 0.6, bags: 0.4 }], 0.2]]); return { p: { ...b.p, ...soFace(s) }, w: { ...b.w, pos: [b.w.pos[0], mix(-0.28, b.w.pos[1], k), b.w.pos[2]] } }; };
  return aurora(c, cam, <><Mae12 c={c} cam={cam.p} f={f} q={1800} chave={() => paraCeu(c.t)} /><RuaCanto /><Guindaste12 c={c} cam={cam.p} e={ecEm(c.t)} qMot={300} /><Turma c={c} cam={cam.p} q={500} tira={LONGE} /><Grama12 c={c} /></>, { r: 3, lances: ["principal"], foco: [D0.pos[0], 1.2, D0.pos[2] + 0.2], faixa: 0.9, boke: 1.5 }); };
// 12.4a · «Do lado dela»: ela vira com o sorriso de quem vai dar bom-dia
const g3 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.3, 0.92, 1.5]), l: m([-0.52, 1.24, 0]), fov: 37 }, f = (u: number): S => { const b = PUXA(c, 0.5), s = seq(u, [[0, [F.sorriso, { mc: 0.4, o0: 0.6, o1: 0.6, ny: -0.1, np: 0, bags: 0.4 }]], [0.12, [F.sorriso, { mc: 0.7, o0: 0.7, o1: 0.7, ny: 0.55, np: 0.28, gx: 0.6, gy: -0.6, bags: 0.4 }], 0.2], [0.62, [F.espanto, { mo: 0.05, mw: 0.3, mc: -0.2, ny: 0.55, np: 0.34, gx: 0.5, gy: -0.8, bags: 0.4 }], 0.14]]); return { p: { ...b.p, ...soFace(s) }, w: b.w }; };
  return aurora(c, cam, <><Mae12 c={c} cam={cam.p} f={f} q={2200} chave={() => paraCeu(c.t)} /><Turma c={c} cam={cam.p} q={500} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.6, lances: ["principal", "golD"], foco: m([-0.5, 1.3, 0.25]), faixa: 0.6, boke: 2.1 }); };
/** o casaco sem ninguém dentro: `k` 0 = ainda com o formato dele em pé · 1 = vazio na grama */
const Vazio12: React.FC<{ k: number }> = ({ k }) => { const o = m([0, mix(0.66, 0.1, k), mix(-0.02, 0.2, k)]); return <group position={o} rotation={[0, RYM, 0]}><group rotation={[-1.42 * k, 0, 0.06 * k]} scale={[1.22 + 0.1 * k, 1.08, mix(1.95, 0.75, k)]}><CasacoVermelho bal={0.45 * k} /></group></group>; };
// 12.4b · só tem um casaco. Ele ainda guarda o formato dele, e murcha na grama
const g4 = (c: Ctx): Saida14 => { const cam: Cam = { p: m([0.75, 1.2, 1.6]), l: m([-0.02, 0.2, 0.14]), fov: 41 };
  return aurora(c, cam, <><Vazio12 k={sm(0.16, 0.52, c.tt) - 0.06 * Math.sin(cl((c.tt - 0.5) / 0.2) * PI)} /><Mae12 c={c} cam={cam.p} f={() => PUXA(c, 0.3, { ny: 0.55, np: 0.34, gx: 0.5, gy: -0.8 })} q={900} chave={() => paraCeu(c.t)} /><Turma c={c} cam={cam.p} q={400} tira={LONGE} /><Grama12 c={c} /></>, { r: 2.4, lances: ["principal", "golD"], foco: m([0, 0.4, 0.1]), faixa: 0.8, boke: 1.8 }); };
// 12.5a · você está no céu: por cima do ombro dela, o ímã cheio atravessa a manhã
const h1 = (c: Ctx): Saida14 => { const q = doIma(ecEm(c.t), [0, -1.6, 0]), cam: Cam = { p: [23.75, 0.8, 2.7], l: vai([23.75, 0.8, 2.7], [q[0] - 5.4, q[1] - 1.1, q[2]], 0.4), fov: 33 };
  return aurora(c, cam, <><Mae12 c={c} cam={cam.p} f={() => { return PUXA(c, 0.6, { ...F.espanto, np: -0.45 }, Math.atan2(q[0] - D0.pos[0], q[2] - D0.pos[2])); }} q={1500} chave={() => paraCeu(c.t)} /><RuaCanto /><Guindaste12 c={c} cam={cam.p} e={ecEm(c.t)} qMot={500} /><Grama12 c={c} /></>, { em: [D0.pos[0], 1, D0.pos[2]], r: 5, lances: ["principal", "golD"], foco: q, faixa: 14, boke: 1.2 }); };
// 12.5b · colado no ímã, um pé no ar, o pombo chocando
const h2 = (c: Ctx): Saida14 => { const ec = ecEm(c.t), k = c.tt / 1.6, cam: Cam = { p: doIma(ec, [0.55 - 0.2 * k, -0.95, 2.75 - 0.2 * k]), l: doIma(ec, [-0.22, -0.9, 0.5]), fov: 38 };
  return aurora(c, cam, <><RuaCanto /><Guindaste12 c={c} cam={cam.p} e={ec} ima={{ q: 1900, balanca: 1 }} qMot={200} /></>, { em: doIma(ec, [0, -1, 0.5]), r: 3.5, lances: ["principal", "golD"], foco: doIma(ec, [-0.3, -0.8, 0.8]), faixa: 1.2, boke: 1.6, cara: 0.65 }); };
// 12.5c · trinta geladeiras. E um sofá
const h3 = (c: Ctx): Saida14 => { const ec = ecEm(c.t), k = sm(0, 1.7, c.tt), so = sm(0.6, 1.15, c.tt), cam: Cam = { p: doIma(ec, [2.3 - 0.9 * k, -1.7 - 0.5 * so, 5.4 - 0.9 * k]), l: doIma(ec, [0.05, -1.0 - 0.85 * so, 0.3]), fov: 43 };
  return aurora(c, cam, <><RuaCanto /><Guindaste12 c={c} cam={cam.p} e={ec} ima={{ q: 1400, balanca: 1 }} qMot={300} /></>, { em: doIma(ec, [0, -1.5, 0.5]), r: 4.5, lances: ["principal", "golD"], foco: doIma(ec, [0, -1.6, 0.9]), faixa: 3, boke: 1.2, cara: 0.6 }); };

// ---------------- 12.6 e 12.7 · ela corre ----------------
const T7 = T("12.7") - 0.1, T7B = T("12.7", "Por", 1) - 0.08, T7C = T("12.7", "Por", 2) - 0.08, T8 = T("12.8") - 0.14;
const CORRE: PoseP = { ...F.determinado, la: 0.35, a0: -0.2, a1: -0.2, b0: 0.1, b1: 0.1, o0: 0.98, o1: 0.98, bags: 0.3, mo: 0.26, mc: -0.1, mw: 0.42 };
/** correndo de `a` na direção `ry`, com `d` metros já andados; a mão da chave vai na frente, puxada; a do casaco, para trás */
const corrida = (a: V3, ry: number, d: number, y = 0, x: PoseP = {}, amp = 1, fr = 3.3): S => { const s = Math.sin(ry), k = Math.cos(ry), p: V3 = [a[0] + s * d, a[1] + y, a[2] + k * d], b = corre(d * fr, amp), ch: V3 = loc(p[0], p[2], ry, [0.2, 0, 0.42]), ca: V3 = loc(p[0], p[2], ry, [-0.34, 0, -0.18]); return { p: P0(b, CORRE, { h0: "punho", h1: "punho", np: -0.06 }, x), w: { pos: p, ry, w1: [[ch[0], p[1] + 1.12 + 0.03 * Math.sin(d * 6), ch[2]], 1], w0: [[ca[0], p[1] + 1.02 + 0.05 * Math.sin(d * 6 + 1), ca[2]], 1] } }; };
/** para onde a chave puxa e para onde o casaco voa, em quem corre para `ry` */
const chaveC = (ry: number, up = 0.35): V3 => nrm([Math.sin(ry), up, Math.cos(ry)]), casacoC = (ry: number, t: number): V3 => nrm([-Math.sin(ry), 0.02 + 0.1 * Math.sin(t * 13), -Math.cos(ry)]);
// 12.6 · ela corre: apanha o casaco e sai
const j1 = (c: Ctx): Saida14 => { const ry = RYM, a: V3 = m([0.02, 0, 0.1]), and = (u: number) => 5.6 * Math.max(0, u - 0.24) - 0.9 * (1 - Math.exp(-3 * Math.max(0, u - 0.24))), d = and(c.tt), o = (l: V3): V3 => { const q = loc(a[0] + Math.sin(ry) * d, a[2] + Math.cos(ry) * d, ry, l); return q; }, cam: Cam = { p: o([-2.6 + 0.4 * c.tt, 0.7, 0.5 - 0.5 * c.tt]), l: o([0, 0.84, 0.25]), fov: 42 };
  const f = (u: number): S => { const k = sm(0.05, 0.3, u), s = corrida(a, ry, and(u), 0, {}, sm(0.2, 0.45, u)), g = 1 - k, ao = (l: V3): V3 => loc(a[0], a[2], ry, l); return { p: { ...s.p, ag: mix(s.p.ag, 0.75, g), pit: mix(s.p.pit, 0.7, g) }, w: { ...s.w, w1: [vai(ao([0.25, 0.6, 0.35]), s.w.w1![0], k), 1], w0: [vai(ao([-0.22, 0.16, 0.42]), s.w.w0![0], k), 1] } }; };
  return aurora(c, cam, <><Mae12 c={c} cam={cam.p} f={f} q={1500} chave={() => chaveC(ry)} casaco={(u) => vai([0.2, -0.2, 0.9], casacoC(ry, c.t), sm(0.1, 0.45, u))} /><Grama12 c={c} /></>, { em: o([0, 0.8, 0]), r: 3, lances: ["frente", "golD", "principal"], foco: o([0, 1, 0]), faixa: 1, boke: 1.5 }); };
// 12.7a · por cima do muro, e do velhinho que dorme nele
const MU: V3 = [-142.4, 0.14, 23.4];
const j2 = (c: Ctx): Saida14 => { const v = 5.2, ry = PI / 2, x0 = MU[0] - 2.2, tw = (u: number) => u - 0.1 * Math.sin(cl((u - 0.3) / 0.62) * PI) * 0.6, d = (u: number) => v * tw(u), y = (u: number) => 1.72 * Math.sin(cl((u - 0.2) / 0.62) * PI) ** 0.8, x = x0 + d(c.tt), cam: Cam = { p: [mix(MU[0], x, 0.45) + 0.3, 1.8, MU[2] + 4.0], l: [mix(MU[0], x, 0.7) + 0.2, 1.72, MU[2]], fov: 49 };
  const f = (u: number): S => { const Y = y(u), k = sm(0, 0.5, Y); return corrida([x0, MU[1], MU[2]], ry, d(u), Y, { f0: [0.1, 0.55 * k, 0.65 * k], f1: [0.1, 0.35 * k, -0.55 * k], p1: 0.6 * k, np: -0.15 * k }, 1 - k); };
  return naCidade12(c, cam, <><Muro12 p={MU} /><Dorminhoco c={c} cam={cam.p} d={R.VELHINHO} w={() => ({ ...W(MU[0], MU[2] + 0.25, 0), pos: [MU[0], MU[1] + 1.32 - 0.36 + 0.15, MU[2] + 0.25] })} p={(u) => ({ fx: PI / 2 - 0.06 + 0.4 * resp(u, 1), np: -0.95, nr: 0.35, mo: 0.4, mr: 0.7, m0: [0.75, -0.2, 0.8], m1: [0.75, -0.2, 0.8], f0: [0.5, 0.3, 0.6], f1: [0.5, 0.3, 0.6] })} bolha={0.2} /><Mae12 c={c} cam={cam.p} f={f} q={1500} chave={() => chaveC(ry, 0.7)} casaco={() => casacoC(ry, c.t)} /></>, { hora: 5.5, sem: ["serra", "lago", "escola", "teatro"], semBorrao: true, cara: 1.0, em: [x, 1.2, MU[2]], r: 4, foco: [x, 1.4, MU[2]], faixa: 1.4 }); };
// 12.7b · por dentro do mercado: as latas saem da pilha e seguem a chave, feito abelha
const ME: V3 = [-121.3, 0.14, 25.6];
const j3 = (c: Ctx): Saida14 => { const v = 5.6, ry = PI / 2, d = v * c.tt, x = ME[0] + d, cam: Cam = { p: [x - 0.1 + 0.3 * c.tt, 1.25, ME[2] + 3.7], l: [x - 0.55, 1.15, ME[2]], fov: 44 }, f = (u: number): S => corrida(ME, ry, v * u, 0, soFace(seq(u, [[0, [CORRE, { np: -0.06 }]], [0.4, [F.espanto, { np: -0.06, ny: 0.35, gx: 0.9, mo: 0.3 }], 0.22]]))), mao = (u: number): V3 => { const h = f(u).w.w1![0]; return [h[0] + 0.3, h[1] + 0.12, h[2]]; };
  return naCidade12(c, cam, <><PilhaLatas p={[ME[0] + 0.2, ME[1], ME[2] - 1.5]} u={c.tt} mao={mao} /><Dorminhoco c={c} cam={cam.p} d={R.PADEIRO} w={() => W(ME[0] + 1.5, ME[2] - 1.9, -0.15, undefined, ME[1])} p={(u) => ({ nr: 0.4, np: 0.2 + resp(u, 1), rol: 0.12 * Math.sin(u * 1.5), mo: 0.35, mr: 0.7, m0: [-0.5, -0.5, 0.5], m1: [-0.5, -0.44, 0.56], h0: "punho", h1: "punho" })} bolha={0.2} /><Mae12 c={c} cam={cam.p} f={f} q={1500} chave={() => chaveC(ry, 0.45)} casaco={() => casacoC(ry, c.t)} /></>, { hora: 5.55, sem: ["serra", "lago", "escola", "teatro", "casa", "casa-dele"], semBorrao: true, cara: 0.95, em: [x, 1, ME[2]], r: 4, foco: [x, 1.2, ME[2]], faixa: 1.6 }); };
// 12.7c · por baixo dos varais: sai um lençol correndo, e o vento tira
const VA: V3 = [-46.2, 0.14, 13.7];
const j4 = (c: Ctx): Saida14 => { const v = 5.4, ry = 0.12, z = (u: number) => VA[2] + v * u, cam: Cam = { p: [-47.3, 1.3, 24.0 - 0.3 * c.tt], l: [-45.8, 1.4, 16], fov: 36 }, f = (u: number): S => corrida(VA, ry, v * u, 0, { np: 0.12 }), sai = 0.47, solta = 0.98;
  return naCidade12(c, cam, <><Varais12 a={[-50.4, 0.14, 14.4]} n={3} t={c.t} passa={[VA[0] + 0.35, z(c.tt)]} leva={c.tt > sai} /><LencolNela s={f(c.tt)} t={c.t} k={sm(sai - 0.05, sai + 0.05, c.tt)} vai={Math.max(0, c.tt - solta)} /><Mae12 c={c} cam={cam.p} f={f} q={1500} chave={() => chaveC(ry, 0.5)} casaco={() => casacoC(ry + 0.5, c.t)} /></>, { hora: 5.6, sem: ["lago", "escola", "casa", "casa-dele"], cara: 0.9, em: [VA[0], 1, 17], r: 6, foco: [f(c.tt).w.pos[0], 1.2, z(c.tt)], faixa: 2.4 }); };

// ---------------- 12.8 a 12.11 · a ponte: um parafuso, dez, mil ----------------
const T9 = T("12.9") - 0.12, T9B = T("12.9", "tremer") - 0.1, TV = T("12.9", "Todos") - 0.12, T11 = T("12.11"), T12 = T("12.12") - 0.14, T13 = T("12.13") - 0.12, T14 = T("12.14") - 0.12, T14B = T("12.14", "que") + 0.06, T14C = 602.7, T15 = T("12.15") - 0.12, T16 = T("12.16") - 0.12, TF = 606.86, T17 = T("12.17") - 0.06, T18 = T("12.18") - 0.08, T19 = T("12.19") - 0.12, T19B = T("12.19", "acorda") - 0.04;
/** o guindaste que passa por `x` no segundo `t` do filme */
const est = (c: Ctx, x: number, t = c.t - c.tt): Est12 => est12(c.t, x, t);
const naPista = (x: number, z = ZM): V3 => [x, PISTA, z];
// 12.8 · o guindaste entra na ponte, contra o amanhecer; ela atrás, pequena, com o casaco
const n1 = (c: Ctx): Saida14 => { const ec = est(c, -29), x = -45.5 + 5.2 * c.tt, ry = PI / 2, cam: Cam = { p: [-48.5 + 1.2 * c.tt, PISTA + 1.5 + 0.25 * c.tt, ZM + 3.1], l: [-33, PISTA + 3.6, ZM - 0.6], fov: 46 };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={(u) => corrida(naPista(-45.5, ZM + 0.6), ry, 5.2 * u)} q={1300} chave={() => chaveC(ry, 0.6)} casaco={() => casacoC(ry, c.t)} />, { hora: 5.7, e: ec, em: naPista(x + 2), r: 12, treme: null, foco: 14, faixa: 14, boke: 0.8 }); };
const B0 = -20.905, treme1 = (k: number, R0: number) => (x: number) => (Math.abs(x - B0) < R0 ? k : 0);
// 12.9a · um parafuso
const n2 = (c: Ctx): Saida14 => { const cam: Cam = { p: [B0 + 0.24, VIGA + 0.4, ZF + 0.62 - 0.03 * c.tt], l: [B0 + 0.03, VIGA + 0.33, ZF + 0.15], fov: 34 }, k = sm(0.62, 0.9, c.tt);
  return naPonteDia(c, cam, null, { hora: 5.85, e: est(c, -23), em: [B0, VIGA + 0.3, ZF + 0.2], r: 2, treme: treme1(k, 0.05), cara: 0.75, foco: [B0, VIGA + 0.33, ZF + 0.2], faixa: 0.25, boke: 2.2, tremor: [0, 0.002 * k * Math.sin(c.tt * 90), 0] }); };
// 12.9b · dez
const n3 = (c: Ctx): Saida14 => { const k = sm(0, 0.7, c.tt), cam: Cam = { p: [B0 + mix(0.1, -0.55, k), VIGA + mix(0.42, 0.62, k), ZF + mix(0.75, 1.5, k)], l: [B0 + mix(0.05, 0.35, k), VIGA + 0.36, ZF + 0.15], fov: 38 };
  return naPonteDia(c, cam, null, { hora: 5.88, e: est(c, -21), em: [B0, VIGA + 0.3, ZF + 0.2], r: 3, treme: treme1(1, 0.08 + 1.5 * k), cara: 0.75, foco: [B0 + 0.2, VIGA + 0.33, ZF + 0.2], faixa: 0.8, boke: 1.8, tremor: [0, 0.003 * Math.sin(c.tt * 80), 0] }); };
/** o caminho do VOO 2: x, altura acima da viga, distância da viga, para onde olha (adiante, em altura e em lado) */
const VX = (u: number) => B0 + cur(u, [[0, -0.5], [0.45, 0], [0.9, 2.2], [1.4, 7.2], [2, 14], [3.4, 29.9], [4, 35.4], [4.5, 38], [5, 39.2], [5.5, 40], [5.96, 40.4]]);
const VY = (u: number) => cur(u, [[0, 0.56], [0.8, 0.44], [1.7, 0.5], [2.6, 1.6], [3.4, 0.9], [4, 0.46], [5.96, 0.42]]), VZ = (u: number) => cur(u, [[0, 1.2], [0.7, 0.64], [1.7, 0.66], [2.6, 1.9], [3.4, 1.05], [4.1, 0.58], [5.0, 0.5], [5.96, 0.46]]);
// 12.9c a 12.11 · VOO 2: rente à viga, mil parafusos tremendo, uma digital preta em cada cabeça, o sol adiante. Nenhum sai. No fim ela passa um por um
const n4 = (c: Ctx): Saida14 => { const u = c.tt, p: V3 = [VX(u), VIGA + VY(u), ZF + VZ(u)], v = (VX(u + 0.05) - VX(u - 0.05)) / 0.1, perto = sm(3.9, 4.8, u), ab = sm(0.1, 0.8, u), L0 = mix(0.7, 3.2, ab) * (1 - perto) + 0.1 * perto, cam: Cam = { p, l: [p[0] + L0, mix(VIGA + 0.3 + 0.1 * VY(u) + 0.75 * sm(1.3, 2.0, u) * sm(3.4, 2.7, u), VIGA + 0.335, perto), ZF + mix(0.12 + 0.34 * VZ(u) * ab, 0.15, perto)], fov: mix(mix(42, 58, sm(3, 10, v)), 34, perto), roll: 0.05 * Math.sin(u * 1.7) * sm(2, 8, v) * (1 - perto) };
  const ec = est(c, 2.5), mx = -12 + 4.3 * u; return naPonteDia(c, cam, p[0] < mx + 1 ? <Mae12 c={c} cam={cam.p} f={(w) => corrida(naPista(-12, ZM + 1.0), PI / 2, 4.3 * w)} q={700} chave={() => chaveC(PI / 2, 0.6)} casaco={() => casacoC(PI / 2, c.t)} /> : null, { hora: 5.95 + 0.03 * u, e: ec, em: [p[0] + 0.6 + 2 * (1 - perto), VIGA + 0.3, ZF + 0.2], r: mix(7, 2, perto), treme: mix(1, 0.7, sm(3.2, 5.6, u)), foco: [p[0] + L0, VIGA + 0.33, ZF + 0.2], faixa: mix(3, 0.35, perto), boke: mix(1.1, 1.9, perto), semBorrao: u > 3.9, cara: 0.8, tremor: [0, 0.0025 * Math.sin(u * 84), 0] }); };

// ---------------- 12.12 a 12.16 · as pernas acabam; a chave puxa; ela entende ----------------
const X0 = -15.5, CANSA: PoseP = { ...F.murcha, o0: 0.7, o1: 0.7, mo: 0.42, mr: 0.5, mw: 0.45, bags: 0.55, sweat: 0.8, blush: 0.6 };
/** onde ela está na ponte: corre, cambaleia e para */
const xM = (t: number) => X0 + kf(t - T12, [[0, 0, "lin"], [0.7, 2.9, "out"], [1.5, 4.5, "lin"], [2.2, 5.2, "out"], [2.55, 5.4]]), XP = X0 + 5.4;
const EM12 = (t: number) => est12(t, 1.5, T12);
/** ela parada na ponte, de frente para o nascente. A chave na mão 1 */
const parada = (p: PoseP, w: Partial<World> = {}, x = XP): S => ({ p: P0({ ...CANSA, h0: "punho", h1: "punho" }, p), w: { ...W(x, ZM, PI / 2), pos: naPista(x), ...w } });
/** ponto a partir dela: [para o lado da chave, altura do chão da ponte, para a frente] */
const dela = (o: V3, x = XP): V3 => { const q = loc(x, ZM, PI / 2, o); return [q[0], PISTA + o[1], q[2]]; };
const arfa = (t: number) => 0.5 + 0.5 * Math.sin(t * 9);
// 12.12 · só que as pernas não aguentam mais
const o1 = (c: Ctx): Saida14 => { const x = xM(c.t), cam: Cam = { p: [x + 2.9, PISTA + 0.85, ZM + 1.0], l: [x, PISTA + 0.86, ZM], fov: 39 }, ec = EM12(c.t);
  const f = (u: number): S => { const X = xM(T12 + u), amp = kf(u, [[0, 1], [0.8, 0.62], [1.6, 0.42], [2.2, 0.15]]), b = corre((X - X0) * 4.2, amp), tr = kf(u, [[1.0, 0], [1.25, 1], [1.7, 0.35], [2.2, 0.5]]); return { p: P0(b, CANSA, { h0: "punho", h1: "punho", mo: 0.3 + 0.2 * arfa(T12 + u), ag: 0.1 + 0.5 * tr, pit: mix(0.2, 0.42, sm(0.6, 1.3, u)), rol: 0.14 * Math.sin(u * 5.5) * sm(0.5, 1.2, u), np: 0.1 * Math.sin(u * 9) + 0.05, nr: 0.14 * Math.sin(u * 5.5 + 0.6), k0: -0.25 * tr, k1: -0.25 * tr }), w: { ...W(X, ZM, PI / 2), pos: naPista(X), w1: [dela([0.24, 1.0 - 0.18 * tr, 0.4], X), 1], w0: [dela([-0.38, 0.86 - 0.2 * tr, -0.1], X), 1] } }; };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={2000} chave={() => chaveC(PI / 2, 0.5)} casaco={(u) => vai(casacoC(PI / 2, c.t), [-0.25, -1, 0], sm(0.6, 1.6, u))} bate={1 - 0.6 * sm(0.6, 1.6, c.tt)} />, { hora: 5.98, semBorrao: true, e: ec, em: [x, PISTA + 0.9, ZM], r: 4, treme: 0.5, foco: [x + 0.2, PISTA + 1, ZM], faixa: 1, boke: 1.6 }); };
const JOELHO = (t: number, x: PoseP = {}): S => { const a = arfa(t); return parada({ ag: 0.35, pit: 0.5 + 0.05 * a, cp: 0.18, np: 0.06, mo: 0.28 + 0.22 * a, sh: 0.25 * a, ...x }, { w0: [dela([-0.17, 0.5, 0.26]), 1], w1: [dela([0.17, 0.5, 0.26]), 1] }); };
// 12.13 · ela para: a mão no joelho, e o ímã indo embora com ele
const o2 = (c: Ctx): Saida14 => { const cam: Cam = { p: [XP - 2.7, PISTA + 1.15, ZM + 1.15], l: [XP + 2.6, PISTA + 1.95, ZM - 0.1], fov: 46 };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={(u) => { const k = sm(0, 0.35, u), a = JOELHO(c.t), b = parada({ pit: 0.35 }, { w0: [dela([-0.38, 0.7, 0]), 1], w1: [dela([0.24, 0.85, 0.35]), 1] }); return { p: P0(a.p, { pit: mix(0.35, a.p.pit, k), ag: mix(0.2, a.p.ag, k) }), w: { ...a.w, w0: [vai(b.w.w0![0], a.w.w0![0], k), 1], w1: [vai(b.w.w1![0], a.w.w1![0], k), 1] } }; }} q={1500} chave={() => [0.8, -0.25, 0.3]} casaco={() => [-0.2, -1, 0.1]} bate={0.25} />, { hora: 6.05, e: EM12(c.t), em: [XP, PISTA + 0.9, ZM], r: 5, treme: 0.4, foco: [XP, PISTA + 1, ZM], faixa: 6, boke: 0.9 }); };
/** a mão da chave: k 0 = no joelho · 1 = braço esticado para a frente e para cima, no rumo do ímã */
const RUMO = (t: number): V3 => { const q = doIma(EM12(t), [0, -1.5, 0.4]); return nrm([q[0] - XP, q[1] - PISTA - 1.2, q[2] - ZM]); };
// 12.14a · ela olha para a chave: a chave se levanta sozinha da mão cansada
const o3 = (c: Ctx): Saida14 => { const cam: Cam = { p: dela([-0.35, 0.92, 2.15 - 0.08 * c.tt]), l: dela([0.14, 0.96, 0.1]), fov: 41 }, k = (u: number) => sm(0.25, 1.2, u), tr = (u: number) => 0.012 * Math.sin(u * 41) * k(u);
  const f = (u: number): S => { const b = JOELHO(c.t), K = k(u), h = vai(dela([0.17, 0.5, 0.26]), dela([0.5, 0.82, 0.36]), K); return { p: P0(b.p, { pit: mix(0.55, 0.26, K), np: mix(0.16, 0.12, K), ny: 0.42 * K, gx: 0.45 * sm(0.1, 0.4, u), gy: mix(-0.2, -0.55, sm(0.1, 0.4, u)), b0: 0.5 * K, b1: 0.7 * K, o0: mix(0.5, 0.95, K), o1: mix(0.5, 0.95, K), mo: 0.2 + 0.16 * arfa(c.t) * (1 - 0.6 * K) }), w: { ...b.w, w1: [[h[0], h[1] + tr(u), h[2]], 1] } }; };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={2200} chave={(u) => { const q = RUMO(c.t), K = k(u); return nrm([mix(0.5, 0.45 * q[0], K) + tr(u) * 6, mix(-0.5, 0.9, K), mix(0.45, -0.1, K) + 0.25 * Math.sin(u * 9) * K * (1 - K) * 4]); }} casaco={() => [-0.2, -1, 0.1]} bate={0.2} />, { hora: 6.1, e: EM12(c.t), em: dela([0, 1, 0.2]), r: 3, treme: 0.4, foco: dela([0.1, 1, 0.35]), faixa: 0.7, boke: 1.8 }); };
// 12.14b · puxa, puxa: dois trancos, e a bota risca o asfalto
const P1 = T("12.14", "puxa") - 0.04, P2 = T("12.14", "puxa", 1) - 0.04, tranco = (t: number) => 0.55 * sm(0, 0.12, t - P1) - 0.18 * sm(0.18, 0.42, t - P1) + 0.63 * sm(0, 0.12, t - P2) - 0.05 * sm(0.18, 0.4, t - P2), passo = (t: number) => 0.34 * sm(0.02, 0.2, t - P1) + 0.52 * sm(0.02, 0.24, t - P2);
const o4 = (c: Ctx): Saida14 => { const cam: Cam = { p: dela([-2.05, 0.95, 1.0]), l: dela([0, 1.02, 0.62]), fov: 54 };
  const f = (u: number): S => { const t = c.t - c.tt + u, k = tranco(t), X = XP + passo(t), q = RUMO(t), om = dela([0.13, 1.1, 0.05], X), h: V3 = [om[0] + q[0] * mix(0.3, 0.66, k), om[1] + mix(-0.2, 0.3, k) + q[1] * 0.2, om[2] + q[2] * 0.3]; return parada({ ...F.espanto, bags: 0.5, blush: 0.5, sweat: 0.5, mo: 0.3, pit: mix(0.2, -0.16, k), ag: 0.22, np: -0.1, f0: [0.05, 0, 0.35 * k], f1: [0.05, 0, 0.5 * k], p0: -0.25 * k, p1: -0.3 * k, m0: [0.5, -0.6, -0.2] }, { ...W(X, ZM, PI / 2), pos: naPista(X), w1: [h, 1] }, X); };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={1700} chave={() => { const q = RUMO(c.t); return nrm([q[0], q[1] + 0.15 + 0.05 * Math.sin(c.t * 40), q[2]]); }} casaco={() => nrm([-0.4 - 0.5 * tranco(c.t), -1, 0.1])} bate={0.5} />, { hora: 6.12, e: EM12(c.t), em: dela([0, 1, 0.3]), r: 4, treme: 0.4, foco: dela([0, 1, 0.3]), faixa: 1.2, boke: 1.4 }); };
// 12.14c · o rosto dela muda: da chave para o ímã, do ímã para a chave. Entendeu
const o5 = (c: Ctx): Saida14 => { const cam: Cam = { p: dela([0.12, 1.36, 1.62 - 0.1 * c.tt], XP + 0.86), l: dela([0.03, 1.36, 0], XP + 0.86), fov: 33 };
  const f = (u: number): S => { const X = XP + 0.86, s = seq(u, [[0, [F.espanto, { bags: 0.45, blush: 0.4, mo: 0.14, ny: 0.3, np: -0.05, gx: 0.6, gy: 0.35 }]], [0.42, [F.esperanca, { mc: 0, bags: 0.45, blush: 0.4, ny: -0.05, np: -0.16, gx: -0.05, gy: 0.55, mo: 0.08, o0: 1.12, o1: 1.12 }], 0.2], [0.95, [F.sorriso, { bags: 0.4, blush: 0.4, ny: 0.24, np: -0.06, gx: 0.6, gy: 0.4, mc: 0.55, mw: 0.45, o0: 0.95, o1: 0.95 }], 0.24], [1.3, [F.determinado, { bags: 0.4, blush: 0.4, la: 0.3, a0: -0.3, a1: -0.3, ny: 0, np: -0.18, gx: 0, gy: 0.5, mc: 0.7, mw: 0.5 }], 0.16]]); return { p: P0(s, { h0: "punho", h1: "punho", cp: -0.05 }), w: { ...W(X, ZM, PI / 2), pos: naPista(X), w1: [dela([0.33, 1.34 + 0.01 * Math.sin(u * 40), 0.36], X), 1] } }; };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={2600} chave={() => nrm([0.75, 0.75, 0.02 * Math.sin(c.t * 40)])} />, { hora: 6.18, e: EM12(c.t), em: dela([0, 1.3, 0.1], XP + 0.86), r: 2.6, treme: 0.4, foco: dela([0.03, 1.4, 0.26], XP + 0.86), faixa: 0.5, boke: 2, cara: 0.75 }); };
// 12.15 · ela levanta a chave
const X15 = XP + 0.86, o6 = (c: Ctx): Saida14 => { const k = (u: number) => sm(0.18, 0.72, u), cam: Cam = { p: dela([-0.85, 0.42, 2.0], X15), l: dela([0.12, 1.28 + 0.14 * k(c.tt), 0], X15), fov: 47 };
  const f = (u: number): S => { const K = k(u), h = vai(dela([0.33, 1.2, 0.36], X15), dela([0.27, 1.72, 0.12], X15), K); return { p: P0(F.determinado, { la: 0.3, a0: -0.35, a1: -0.35, bags: 0.4, blush: 0.4, mc: 0.6, mw: 0.5, np: -0.3 * K, gy: 0.5, cp: -0.12 * K, h0: "punho", h1: "punho", m0: [0.42, -0.72, -0.12], sq: 0.04 * K }), w: { ...W(X15, ZM, PI / 2), pos: naPista(X15), w1: [h, 1] } }; };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={2000} chave={(u) => nrm(vai([0.75, 0.75, 0], [0.3, 1, 0], k(u)))} casaco={() => nrm([-0.9, -0.55 + 0.1 * Math.sin(c.t * 5), -0.25])} bate={0.8} />, { hora: 6.2, e: EM12(c.t), em: dela([0, 1.1, 0], X15), r: 3.4, treme: 0.4, foco: dela([0.05, 1.3, 0.2], X15), faixa: 1, boke: 1.3, cara: 0.6 }); };
// 12.16 · e tira os pés do chão: o calcanhar, a ponta, nada
const o7 = (c: Ctx): Saida14 => { const cam: Cam = { p: dela([-0.75, 0.16, 1.15], X15), l: dela([0, 0.24 + 0.3 * sm(0.75, 1.25, c.tt), 0.02], X15), fov: 42 };
  const f = (u: number): S => { const a = sm(0.16, 0.5, u), b = sm(0.5, 0.8, u), y = 0.07 * a + 0.05 * b + 0.75 * Math.max(0, u - 0.72) ** 2 * 1.6, pe = (s: number, k: number): V3 => dela([s * 0.1, 0.055 + 0.095 * k, 0.02 - 0.03 * k], X15), solto = sm(0.55, 0.75, u); return { p: P0(F.determinado, { mc: 0.7, np: -0.3, h0: "punho", h1: "punho", p0: 0.95 * a, p1: 0.95 * a, f0: [0.05, 0.05 * b, 0.12 * Math.sin(u * 7) * b], f1: [0.05, 0.12 * b, -0.12 * Math.sin(u * 7) * b], m0: [0.42, -0.72, -0.12] }), w: { ...W(X15, ZM, PI / 2), pos: [X15, PISTA + y, ZM], wf0: [pe(-1, a), 1 - solto], wf1: [pe(1, a), 1 - solto], w1: [[dela([0.27, 0, 0.12], X15)[0], PISTA + 1.72 + y, dela([0.27, 0, 0.12], X15)[2]], 1] } }; };
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={f} q={1900} chave={() => nrm([0.3, 1, 0])} casaco={() => nrm([-0.55, -0.9, -0.15])} bate={0.8} />, { hora: 6.22, e: EM12(c.t), em: dela([0, 0.4, 0], X15), r: 2.4, treme: 0.4, foco: dela([0, 0.15, 0.05], X15), faixa: 0.7, boke: 1.5 }); };

// ---------------- VOO 3 · por cima do guindaste e do rio ----------------
const EV = (t: number) => est12(t, 1.8, TF), DV = T17 - TF, FIMV = doIma(EV(TF + DV), [MAE_IMA[0], MAE_IMA[1] + 0.55, MAE_IMA[2] + 0.1]);
const TRV = new THREE.CatmullRomCurve3([[-19, 8.0, -2.78], [-17.4, 10.6, -2.4], [-15.2, 14.2, 0.4], [-11.8, 17.2, 4.0], [-7.6, 17.9, 5.6], [-4.4, 15.8, 3.6], [FIMV[0] - 3.3, FIMV[1] + 0.7, FIMV[2] + 0.7], [FIMV[0] - 1.6, FIMV[1] + 0.05, FIMV[2] + 0.1], FIMV].map((q) => new THREE.Vector3(...(q as V3))), false, "centripetal", 0.5);
/** quanto do caminho já foi (0..1), arrancando do chão e chegando com tudo */
const KV = (u: number) => cl(cur(u, [[0, 0], [0.3, 0.05], [0.7, 0.2], [1.2, 0.43], [1.7, 0.65], [2.2, 0.86], [DV, 1]])), noV = (u: number): V3 => { const q = TRV.getPointAt(cl(KV(u))); return [q.x, q.y, q.z]; };
/** ela voando: a chave na frente, o corpo atrás, o casaco de bandeira */
const voando = (u: number): S & { d: V3 } => { const q = noV(u), d = nrm((() => { const a = noV(Math.max(0, u - 0.05)), b = noV(Math.min(DV - 0.001, u + 0.05)); return [b[0] - a[0] + 1e-5, b[1] - a[1] + 1e-5, b[2] - a[2]] as V3; })()), fx = Math.acos(cl(d[1], -1, 1)), ch = 0.55, fim = sm(DV - 0.22, DV - 0.02, u); return { d, p: P0(soFace(seq(u, [[0, [F.espanto, { mo: 0.3, bags: 0.4 }]], [1.15, [F.alegre, { o0: 0.95, o1: 0.95, fe: 0, mo: 0.4, bags: 0.4 }], 0.3], [1.9, [F.determinado, { mo: 0.3, la: 0.3, a0: -0.1, a1: -0.1, bags: 0.4 }], 0.25]])), { h0: "punho", h1: "punho", fx: mix(fx, 0.35, fim), rol: 0.12 * Math.sin(u * 5), np: mix(-0.75, -0.1, fim), m1: [0.12, 0.98, 0.12], m0: [0.55, -0.35, -0.25], f0: [0.08, 0.1 + 0.08 * Math.sin(u * 13), -0.12 + 0.14 * Math.sin(u * 13)], f1: [0.08, 0.16 - 0.08 * Math.sin(u * 13), 0.02 - 0.14 * Math.sin(u * 13)], p0: 1.0, p1: 1.0 }), w: { pos: [q[0], q[1] - ch, q[2]], ry: Math.atan2(d[0], d[2]) } }; };
const v3f = (c: Ctx): Saida14 => { const u = c.tt, q = noV(u), s = voando(u), a = noV(Math.max(0, u - 0.22)), b = noV(Math.min(DV - 0.001, u + 0.22)), d = nrm([b[0] - a[0] + 1e-5, b[1] - a[1], b[2] - a[2]]), h = nrm([d[0], 0, d[2]]), kq = (ks: [number, V3][]): V3 => [0, 1, 2].map((i) => cur(u, ks.map(([t, v]) => [t, v[i]]))) as V3;
  // [para o lado do rio, para cima, para trás dela, quanto a mira vai adiante]
  const o = kq([[0, [0.7, -0.3, 1.7]], [0.45, [0.8, 0.1, 2.0]], [1.05, [1.7, 0.35, -1.0]], [1.45, [1.6, 0.8, 0.5]], [1.95, [0.5, 0.95, 2.2]], [DV, [0.05, 0.4, 2.1]]]), ad = cur(u, [[0, 0.7], [0.45, 1.2], [1.05, 0.25], [1.45, 0.7], [1.95, 2.0], [DV, 1.2]]), mira: V3 = [q[0] + d[0] * ad, q[1] + d[1] * ad, q[2] + d[2] * ad];
  const cam: Cam = { p: [q[0] - d[0] * o[2] - h[2] * o[0], Math.max(PISTA + 0.18, q[1] - d[1] * o[2] + o[1]) /* nunca dentro do asfalto */, q[2] - d[2] * o[2] + h[0] * o[0]], l: vai(mira, FIMV, 0.45 * sm(1.7, 2.2, u)), fov: cur(u, [[0, 50], [0.5, 60], [1.05, 50], [1.9, 62], [DV, 52]]), roll: cur(u, [[0, 0], [0.7, -0.12], [1.45, 0.1], [2.3, 0]]) }, ec = EV(c.t);
  return naPonteDia(c, cam, <Mae12 c={c} cam={cam.p} f={voando} q={1700} vida={0} chave={(w) => voando(w).d} casaco={(w) => { const v = voando(w).d; return nrm([-v[0], -v[1] - 0.05, -v[2]]); }} />, { hora: 6.28, e: ec, em: q, r: 7, treme: null, sem: ["mercado", "casa", "lago", "escola"], /* do alto a cidade inteira cabe no quadro: sem isto passa de 4 milhões de triângulos */ foco: q, faixa: 12, boke: 0.6, cara: 0.45, g: { ima: { q: 900, balanca: 0.5 } }, semBorrao: true }); };

// ---------------- 12.17 a 12.19 · clang ----------------
/** pendurada pela chave: grudada no alto, do lado de fora dela. A 13 começa assim */
const PRESA = (p: PoseP = {}, w: Partial<World> = {}): S => maeNoIma({ h1: "punho", h0: "aberta", m0: [0.4, -0.7, 0.2], ny: -0.9, gx: -0.6, ...p }, { w1: [[0.78, -0.72, 0.5], 1], ...w });
const EC = (t: number) => EV(t), balC = (u: number) => Math.exp(-2.6 * u);
/** ele: o tranco vira a cabeça dele para ela */
const eleC = (k: number) => eleNoIma({ ny: 0.9 * k, nr: 0.05 * k });
// 12.17 · clang: as portas batem, o casaco solta, a cabeça dele vira para ela
const r1 = (c: Ctx): Saida14 => { const u = c.tt - 0.06, k = sm(-0.06, 0.02, u), b = balC(Math.max(0, u)), ec: Est12 = { ...EC(c.t), bal: [0.13 * b * Math.sin(Math.max(0, u) * 9), 0.05 * b * Math.sin(Math.max(0, u) * 12)] }, cam: Cam = { p: doIma(EC(c.t), [0.25 + 0.1 * b, -1.15, 3.9 + 0.35 * b * Math.sin(Math.max(0, u) * 9)]), l: doIma(EC(c.t), [0.12, -1.15, 0.5]), fov: 40 };
  const f = (w: number): S => { const z = w - 0.06, a = Math.exp(-7 * Math.max(0, z)); return PRESA({ ...F.dor, bags: 0.3, line: 0.3, tears: 0, te: 0, mo: 0.22, mc: -0.2, mw: 0.45, ny: 0.3, sq: -0.16 * a * sm(-0.05, 0.02, z), m0: [0.8, 0.1 + 0.5 * a, 0.1], f0: [0.25, 0.1 + 0.35 * a, 0.1], f1: [0.25, 0.1 + 0.4 * a, 0.1], rol: 0.12 * Math.sin(z * 18) * a }, { pos: [MAE_IMA[0], MAE_IMA[1], MAE_IMA[2] + 1.2 * (1 - sm(-0.06, 0.0, z))] }); }, cai = Math.max(0, u - 0.1);
  return naPonteDia(c, cam, null, { hora: 6.3, semBorrao: true, e: ec, em: doIma(ec, [0, -1.2, 0.5]), r: 4, treme: null, foco: doIma(ec, [0.1, -1, 0.7]), faixa: 1.6, boke: 1.2, cara: 0.6, tremor: [0.03 * b * Math.sin(c.tt * 70), 0.04 * b * Math.cos(c.tt * 63), 0], g: { ima: { q: 1700, balanca: 1 + 2.2 * b, pomboOlho: k, porta: 0.5 + 0.5 * b, f: eleC(sm(0.0, 0.16, u) - 0.12 * Math.sin(cl((u - 0.16) / 0.3) * PI)) }, noIma: (cI) => <><Mae12 c={c} cam={cI} f={f} q={1700} chave={() => [0, 1, 0]} vida={0} /><CasacoSofa k={sm(0, 0.42, cai)} t={c.t} /><Faiscas p={[0.78, -0.5, 0.55]} u={u} cam={cI} /></> } }); };
/** o casaco: solta da mão dela e cai aberto no assento do sofá */
const CasacoSofa: React.FC<{ k: number; t: number }> = ({ k, t }) => <group position={[mix(0.62, 0.36, k), mix(-1.5, SOFA_IMA[1] + 0.98, k * k), mix(0.95, SOFA_IMA[2] - 0.06, k)]} rotation={[mix(0, -0.42, k), mix(0.5, -0.12, k), 0.06]}><CasacoVermelho s={1} bal={0.1 * (1 - k) * Math.sin(t * 14)} /></group>;
/** o estalo do ferro no ferro: uma dúzia de faíscas douradas e um anel */
const Faiscas: React.FC<{ p: V3; u: number; cam: V3 }> = ({ p, u, cam }) => u < 0 || u > 0.5 ? null : <><Plim p={[p[0], p[1], p[2] + 0.12]} u={u} cam={cam} s={1.5} />{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * PI + rnd(i), v = 1.4 + 1.6 * rnd(i * 3), k = u / 0.5, q: V3 = [p[0] + Math.cos(a) * v * u, p[1] + Math.sin(a) * v * u - 2.2 * u * u, p[2] + 0.15 + 0.6 * u]; return <mesh key={i} geometry={GEO.sph} position={q} scale={[0.05 * (1 - k), 0.05 * (1 - k), 0.05 * (1 - k)]}><meshBasicMaterial color={i % 2 ? "#fff3b0" : "#ffc23a"} toneMapped={false} /></mesh>; })}</>;
// 12.18 · do seu lado: nariz com nariz
const r2 = (c: Ctx): Saida14 => { const ec: Est12 = { ...EC(c.t), bal: [0.05 * Math.exp(-1.5 * c.tt) * Math.sin(c.tt * 7), 0.03 * Math.cos(c.t * 1.15)] }, cam: Cam = { p: doIma(ec, [0.06, -0.92, 2.45 - 0.14 * c.tt]), l: doIma(ec, [0.02, -0.9, 0.5]), fov: 36 };
  const f = (u: number): S => { const s = seq(u, [[0, [F.dor, { line: 0, tears: 0, la: 0, mo: 0.14, te: 0, mc: -0.1, mw: 0.36, ny: -0.15, bags: 0.3 }]], [0.3, [F.espanto, { ny: -0.3, gx: -0.5, mo: 0.2, bags: 0.3 }], 0.12], [0.62, [F.esperanca, { ny: -0.9, gx: -0.6, gy: -0.02, mc: 0.7, tears: 0.45, bags: 0.3 }], 0.2]]); const p = PRESA(); return { p: P0(s, { h1: "punho", h0: "aberta", m0: [0.4, -0.7, 0.2], f0: [0.05, 0.05 + 0.03 * Math.sin(u * 4), 0.05], f1: [0.05, 0.08 - 0.03 * Math.sin(u * 4), 0], p0: 0.6, p1: 0.6 }), w: p.w }; };
  return naPonteDia(c, cam, null, { hora: 6.32, semBorrao: true, e: ec, em: doIma(ec, [0, -0.9, 0.5]), r: 3, treme: null, foco: doIma(ec, [0, -0.8, 0.78]), faixa: 0.8, boke: 1.6, cara: 0.7, g: { ima: { q: 2200, balanca: 0.8, porta: 0.6, pomboOlho: 1, f: eleC(1) }, noIma: (cI) => <><Mae12 c={c} cam={cI} f={f} q={2300} chave={() => [0, 1, 0]} vida={0.5} /><CasacoSofa k={1} t={c.t} /></> } }); };
// 12.19a · os patos
const r3 = (c: Ctx): Saida14 => { const cam: Cam = { p: [-14.1, -2.6, 9.7], l: [-11.2, -2.15, 4.9], fov: 40 }, w = 0.012 * Math.sin(c.t * 2);
  return naPonteDia(c, cam, <><Pato11 p={[-12.9, -3.13 + w, 7.3]} ry={-0.5} t={c.t} i={0} s={0.42} acorda={c.tt - 0.14} /><Pato11 p={[-12.05, -3.13 - w, 7.1]} ry={-0.3} t={c.t} i={1} s={0.42} acorda={c.tt - 0.24} /></>, { hora: 6.35, e: EC(c.t), em: [-12.4, -2.7, 7.2], r: 4, treme: null, foco: [-12.4, -2.7, 7.4], faixa: 1.2, boke: 1.4, cara: 0.7 }); };
// 12.19b · e a cidade acorda: duas mil pessoas abrem o olho no mesmo quadro
const r4 = (c: Ctx): Saida14 => { const u = c.tt - 0.12, cam: Cam = { p: m([0.5, 1.7, 1.9 + 0.12 * c.tt]), l: m([0.35, 1.06, -2.4]), fov: 46 };
  return aurora(c, cam, <><Turma c={c} cam={cam.p} q={900} acorda={u} /><Gil12 c={c} cam={cam.p} q={800} bolha={u < 0 ? 0.7 : undefined} /><Dormidos L={RODA_G} t={c.t} acorda={u} /></>, { em: m([0.3, 0.7, -2.3]), r: 5, lances: ["principal", "golD"], acorda: u, sol: 1, foco: m([0.3, 0.8, -2.2]), faixa: 2.4, boke: 1.1, k: 1.1 }); };

void both; void MAE_PRETA; void PARADO; void ImaCheio; void soma; void T11;
export const C12: Plano14[] = [
  pl("12.1a", T1A, a1), pl("12.1b", T1B, a2), pl("12.1c", T1C, a3), pl("12.1d", T1D, a4),
  pl("12.2a", T2, b1), pl("12.2b", T2B, b2), pl("12.2c", T2C, b3), pl("12.2d", T2D, b4), pl("12.2e", T2E, b5),
  pl("12.3a", T3, g1), pl("12.3b", T3B, g2), pl("12.4a", T4, g3), pl("12.4b", T4B, g4), pl("12.5a", T5, h1), pl("12.5b", T5B, h2), pl("12.5c", T5C, h3),
  pl("12.6", T6, j1), pl("12.7a", T7, j2), pl("12.7b", T7B, j3), pl("12.7c", T7C, j4),
  pl("12.8", T8, n1), pl("12.9a", T9, n2), pl("12.9b", T9B, n3), pl("12.10", TV, n4),
  pl("12.12", T12, o1), pl("12.13", T13, o2), pl("12.14a", T14, o3), pl("12.14b", T14B, o4), pl("12.14c", T14C, o5), pl("12.15", T15, o6), pl("12.16", T16, o7), pl("12.16v", TF, v3f),
  pl("12.17", T17, r1), pl("12.18", T18, r2), pl("12.19a", T19, r3), pl("12.19b", T19B, r4),
];
