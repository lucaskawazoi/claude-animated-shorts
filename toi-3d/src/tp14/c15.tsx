// CENA 15 · O casaco. «Robô tem mãe?» O pé sobe, o vento chega de verdade, e ela, brava de verdade: «Cadê o seu casaco?» Dois segundos. Tem. O pé desce.
// Depois a cidade inteira: «Onze anos de ensaio.» «Vocês são péssimos.» E, de noite, quem aperta a ponte é ele; ela dorme no sofá, coberta com o casaco vermelho.
import React from "react";
import * as THREE from "three";
import { type Cam, type Ctx, voz } from "../v4/palco";
import { Def, F, PoseP, World, anda, seq } from "../v4/atuar";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Estalo } from "../v4/efeitos";
import { HEROI } from "../elenco/gente";
import { ChaveNova } from "../pecas/ferro/chave";
import type { Plano14, Saida14 } from "./Ep";
import { CasacoVermelho, MAE_PRETA, VIZINHO14 } from "./lugar04";
import { Eu8 } from "./lugar08";
import { palmaM } from "./lugar09";
import { Pato11 } from "./lugar11";
import { CasacoMao, Mae12, PISTA, ZF, ZM } from "./lugar12";
import { AdesivoEstrela, CHEIA, TEO16 } from "./lugar16";
import { CasacoErguido, ELE15, Eu15, EuFuro, LuzesPonte, MAE15, ParafusoChao, Roda15, SOFA15, Vento15, em15, na15, noVento, p15 } from "./lugar15";
import { Gente, NaNuca, NasCostas, S, pl } from "./util14";
import { T, Tf, fala } from "./tempo";

const boca = (t: number, d: [number, number], k = 0.45): PoseP => { const v = t >= d[0] && t <= d[1] ? voz(t) : 0; return v < 0.04 ? {} : { mo: 0.08 + k * Math.min(1, v * 1.15), mr: 0.32, mw: 0.42, mv: 0 }; };
const SOLTA: PoseP = { h0: "solta", h1: "solta" };
/** o olho de quem pergunta para valer: aberto, redondo */
const PERG: PoseP = { ...F.neutro, o0: 1.14, o1: 1.14, es: 1.08, a0: 0.85, a1: 0.85, b0: 0.55, b1: 0.55, mc: -0.3, mw: 0.28 };

const T1 = T("15.1") - 0.12, T2 = T("15.2") - 0.1, T2B = T("15.2", "robo") - 0.14, T3 = T("15.3") - 0.12, T3B = T("15.3", "subir") - 0.06, T4 = T("15.4") - 0.12, T4B = T("15.4", "olha", 1) - 0.12, T5 = T("15.5") - 0.1, T6 = T("15.6") - 0.12, T6B = T("15.6", "diz") + 0.44, T7 = T("15.7") - 0.1,
  T8 = T("15.8", "pe") - 0.3, T8B = T("15.8", "chao") + 0.5, T9 = T("15.9") - 0.1, T9B = T("15.9", "voce", 1) - 0.06, T10 = T("15.10") - 0.1, T11 = T("15.11") - 0.12, T12 = T("15.12") - 0.12, T12B = T("15.12", "nesse") - 0.1, T13 = T("15.13") - 0.1, T13B = T("15.13", "ela") - 0.05,
  T14 = T("15.14") - 0.12, T15 = T("15.15") - 0.12, T16 = T("15.16") - 0.12, T16B = T("15.16", "dorme") - 0.1, T17 = T("15.17") - 0.1;
/** o vento de verdade começa aqui */
const VENTO = T5 + 0.05, kv = (t: number) => sm(VENTO, VENTO + 0.5, t);

// ---------------- os dois ----------------
/** o pé que sobe sozinho: 0 no chão … 1 = o passo que não termina */
const pe = (k: number): PoseP => ({ f1: [0.02, 0.4 * k, 0.4 * k], p1: -0.2 * k, rol: -0.02 * k });
/** quanto o pé está no ar, no relógio do filme */
const PE0 = T("15.3", "subir") - 0.5, POUSA = T("15.8", "chao") + 0.02;
const kPe = (t: number) => sm(PE0, PE0 + 1.0, t) * (t < POUSA ? 1 : Math.max(0, 1 - (t - POUSA) / 0.1)) * (0.94 + 0.06 * Math.sin(t * 5));
const eleW = (para: [number, number] = [1.2, 2.6]): World => em15(ELE15[0], ELE15[1], para), maeW = (para: [number, number] = [-1.0, 1.6]): World => em15(MAE15[0], MAE15[1], para);
const ele = (u: number, t0: number, x: PoseP, para?: [number, number]): S => { const t = t0 + u; return { p: P0(SOLTA, pe(kPe(t)), noVento(t, kv(t)), x), w: eleW(para) }; };
const mae = (u: number, t0: number, x: PoseP, para?: [number, number]): S => { const t = t0 + u, v = noVento(t, 0.6 * kv(t), 1); return { p: P0({ bags: 0.4, ...SOLTA }, { nr: v.nr, rol: v.rol }, x), w: maeW(para) }; };
const Ele: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number }> = ({ c, cam, f, q = 1700, vida = 0.7 }) => <EuFuro c={c} cam={cam} f={f} q={q} vida={vida} />;
/** a roda inteira segurando o ar */
const PRENDE = (i: number): PoseP => [CHEIA, F.esperanca, F.triste, F.espanto][i % 4];

// ---------------- 15.1 a 15.3 · a pergunta ----------------
// 15.1 · a festa abre um círculo e se cala: no meio, ele e ela
const a1 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.45, 1.75 - 0.08 * c.tt, 4.0 - 0.25 * c.tt]), l: p15([0, 0.92, -0.4]), fov: 40 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={500} n={130} rosto={(id, u, i) => seq(u, [[0, [F.alegre, both([0.5, 0.55, 0.2], "aberta")]], [0.42 + 0.05 * (i % 5), [F.neutro, both([0.1, -0.7, 0.3], "solta"), { b0: 0.4, b1: 0.4, mc: 0.1 }], 0.2], [1.1 + 0.03 * i, [F.esperanca], 0.2]])} anda={(u) => 0.16 * sm(0.4, 1.2, u) - 0.16} /><Ele c={c} cam={cam.p} q={900} f={(u) => ele(u, T1, seq(u, [[0, [F.sorriso]], [0.7, [PERG, { ny: 0.3, gx: 0.3, np: 0.1, gy: -0.3 }], 0.24]]))} /><Mae12 c={c} cam={cam.p} q={900} f={(u) => mae(u, T1, seq(u, [[0, [F.sorriso, { bags: 0.4 }]], [1.0, [{ ny: -0.4, gx: -0.5, mc: 0.4 }], 0.24]]))} /></>, { r: 5, foco: p15([0, 1, 0]), faixa: 2.6, boke: 1, cara: 0.4 }); };
// 15.2a · «Mãe.» Ela se vira
const a2 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.05, 1.12, 2.7 - 0.06 * c.tt]), l: p15([0.02, 1.0, 0]), fov: 34 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={600} n={70} rosto={() => ({ ...F.neutro, b0: 0.35, b1: 0.35 })} /><Ele c={c} cam={cam.p} q={1900} f={(u) => ele(u, T2, { ...PERG, ny: 0.55, gx: 0.55, gy: 0.3, np: -0.1, ...boca(T2 + u, fala("15.2", "mae", "mae")) })} /><Mae12 c={c} cam={cam.p} q={1900} f={(u) => mae(u, T2, seq(u, [[0, [F.sorriso, { bags: 0.4, ny: 0.2, gx: 0.3 }]], [0.3, [F.neutro, { bags: 0.4, ny: -0.5, gx: -0.6, gy: -0.3, np: 0.1, b0: 0.4, b1: 0.4, mc: 0.25 }], 0.2]]))} /></>, { r: 3, foco: p15([0, 1.05, 0.1]), faixa: 0.8 }); };
// 15.2b · «Robô tem mãe?» O rosto dele inteiro na pergunta
const a3 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.62, 1.14, 1.75 - 0.08 * c.tt]), l: p15([-0.34, 1.0, 0]), fov: 29 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={500} n={50} rosto={(_, u) => (u > 0.75 ? F.espanto : { ...F.neutro, b0: 0.35, b1: 0.35 })} /><Ele c={c} cam={cam.p} q={2800} vida={0.5} f={(u) => ele(u, T2B, { ...PERG, tears: 0.25, ny: 0.3, gx: 0.45, gy: 0.35, np: -0.1, ...boca(T2B + u, fala("15.2", "robo", "mae")) })} /><Mae12 c={c} cam={cam.p} q={700} f={(u) => mae(u, T2B, { ...F.neutro, ny: -0.5, gx: -0.6 })} /></>, { r: 2.4, foco: p15([-0.3, 1.02, 0.2]), faixa: 0.4, boke: 2.4 }); };
// 15.3a · rente ao chão: o tênis descola do asfalto, devagar, sozinho
const a4 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.12, 0.26, 1.65 - 0.06 * c.tt]), l: p15([-0.34, 0.26, 0]), fov: 34 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={600} n={60} rosto={() => F.espanto} /><Ele c={c} cam={cam.p} q={1900} vida={0.2} f={(u) => ele(u, T3, PERG)} /><Mae12 c={c} cam={cam.p} q={1000} f={(u) => mae(u, T3, F.neutro)} /><ParafusoChao p={p15([-0.12, 0, 0.42])} /></>, { r: 2.2, em: p15([-0.3, 0.3, 0]), foco: p15([-0.32, 0.2, 0.15]), faixa: 0.5, boke: 2.3, cara: 0.4 }); };
// 15.3b · a cidade prende o ar: o Teo de bochecha cheia, a Duda, a Lia
const a5 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.95, 1.1, 1.35 - 0.05 * c.tt]), l: p15([-1.14, 0.98, -1.0]), fov: 38 };
  return na15(c, cam, <Roda15 c={c} cam={cam.p} q={1700} n={60} olha={[-0.42, 0.3]} rosto={(id, u, i) => (id === "teo" ? { ...CHEIA, gy: -0.5, np: 0.14 } : seq(u, [[0, [F.neutro, { gy: -0.4, np: 0.1 }]], [0.12 + 0.05 * (i % 4), [i % 2 ? F.espanto : F.susto, { shk: 0, sweat: 0, gy: -0.5, np: 0.1, ...both([-0.24, -0.1, 0.62], "aberta") }], 0.12]]))} />, { r: 3, em: p15([-1.1, 0.9, -1]), foco: p15([-1.1, 1.0, -0.9]), faixa: 1, boke: 1.8 }); };

// ---------------- 15.4 a 15.6 · o vento, e a pergunta dela ----------------
// 15.4a · ela olha para ele
const b1 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.12, 1.2, 2.0 - 0.07 * c.tt]), l: p15([0.3, 1.24, 0]), fov: 30 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={450} n={60} rosto={(_, __, i) => PRENDE(i)} /><Ele c={c} cam={cam.p} q={900} f={(u) => ele(u, T4, { ...PERG, ny: 0.5, gx: 0.5, gy: 0.3, np: -0.1 })} /><Mae12 c={c} cam={cam.p} q={2700} f={(u) => mae(u, T4, seq(u, [[0, [F.espanto, { bags: 0.4, mo: 0.12, ny: -0.35, gx: -0.4 }]], [0.42, [F.neutro, { bags: 0.4, o0: 1, o1: 1, a0: 0.6, a1: 0.6, b0: 0.4, b1: 0.4, mc: -0.15, mo: 0, ny: -0.32, gx: -0.6, gy: -0.2, np: 0.08, tears: 0.35 }], 0.22]]))} /></>, { r: 2.4, foco: p15([0.36, 1.25, 0.3]), faixa: 0.4, boke: 2.4 }); };
// 15.4b · e olha para a camiseta: molhada, fininha, e o braço dele arrepiado
const b2 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.34, 1.62, 1.7 - 0.05 * c.tt]), l: p15([-0.4, 0.78, 0]), fov: 34 }, tr = (u: number) => 0.012 * Math.sin(u * 46) * sm(0.5, 0.8, u);
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={400} n={40} rosto={(_, __, i) => PRENDE(i)} /><Ele c={c} cam={cam.p} q={2400} f={(u) => ele(u, T4B, { ...PERG, ny: 0.2 + tr(u) * 3, gx: 0.3, gy: -0.1, np: 0.02, sh: 0.5 * sm(0.5, 0.8, u), m0: [-0.2, -0.5, 0.5], m1: [-0.2, -0.46, 0.55], h0: "solta", x: tr(u), mv: 0.5 * sm(0.5, 0.8, u) })} /></>, { r: 2.4, foco: p15([-0.4, 0.95, 0.1]), faixa: 0.7, boke: 2 }); };
// 15.5 · e está ventando mesmo: chapéu voando para todo lado, e ninguém segura nada
const b3 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.2, 1.25, 3.7 - 0.1 * c.tt]), l: p15([0.05, 1.18, -0.6]), fov: 42 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={600} n={120} rosto={(_, u, i) => ({ ...seq(u, [[0, [PRENDE(i)]], [0.3 + 0.04 * i, [F.espanto, { gy: 0.7, np: -0.22, mo: 0.24, gx: 0.3 }], 0.14], [0.95, [{ gx: 0.8, ny: 0.3 }], 0.2]]), ...noVento(c.t, kv(c.t), i) })} /><Ele c={c} cam={cam.p} q={1100} f={(u) => ele(u, T5, { ...PERG, ny: 0.4, gx: 0.4 })} /><Mae12 c={c} cam={cam.p} q={1100} f={(u) => mae(u, T5, { ...F.espanto, bags: 0.4, mo: 0.14, ny: -0.3, gx: -0.4, gy: 0.4 })} /><Vento15 u={c.t - VENTO} chapeus={7} n={70} /></>, { r: 5, foco: p15([0, 1.1, 0]), faixa: 3, boke: 0.9 }); };
// 15.6a · «Cadê o seu casaco?» Brava de verdade, com o casaco na mão. Todo mundo dá um passo para trás
const CASACO = (u: number): V3 => [0.5, -0.8, -0.35 + 0.1 * Math.sin(u * 9)];
const b4 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.05, 1.12, 2.35 - 0.1 * c.tt]), l: p15([0.4, 1.14, 0]), fov: 34 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={600} n={60} rosto={(_, u, i) => ({ ...(i % 2 ? F.susto : F.espanto), shk: 0, sweat: 0, ...noVento(c.t, 0.7, i), cp: -0.12 * sm(0.2, 0.4, u) })} anda={(u) => 0.12 * sm(0.15, 0.4, u)} /><Ele c={c} cam={cam.p} q={900} f={(u) => ele(u, T6, { ...PERG, ny: 0.5, gx: 0.5 })} /><Mae12 c={c} cam={cam.p} q={2700} i={0} bate={0.8} casaco={CASACO} f={(u) => { const s = mae(u, T6, { ...F.bravo, line: 0, bags: 0.4, o0: 0.92, o1: 0.92, la: 0.4, ny: -0.42, gx: -0.5, gy: -0.2, np: 0.05, cp: 0.08, m0: [0.3, -0.62, 0.14], h0: "punho", m1: [0.3, 0.02, 0.62], h1: "punho", ...boca(T6 + u, fala("15.6", "cade", "casaco"), 0.55) }); return s; }} /><Vento15 u={c.t - VENTO} chapeus={3} n={36} /></>, { r: 2.6, foco: p15([0.4, 1.15, 0.2]), faixa: 0.6, boke: 2 }); };
// 15.6b · silêncio. O rosto dele, dois segundos: não entende… e entende
const b5 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.34, 1.1, 1.9 - 0.09 * c.tt]), l: p15([-0.4, 1.0, 0]), fov: 27 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={450} n={40} rosto={(_, __, i) => ({ ...PRENDE(i), ...noVento(c.t, 0.5, i) })} /><Ele c={c} cam={cam.p} q={3000} vida={0.2} f={(u) => ele(u, T6B, seq(u, [[0, [PERG, { ny: 0.12, gx: 0.5, gy: 0.2, np: -0.05 }]], [0.34, [{ o0: 0, o1: 0, fe: 0 }], 0.06], [0.42, [{ o0: 1.1, o1: 1.1 }], 0.07], [0.74, [{ gx: 0.75, gy: -0.25 }], 0.08], [1.12, [{ gx: 0.45, gy: 0.35, o0: 1.24, o1: 1.24, es: 1.12, b0: 0.7, b1: 0.7, a0: 0.7, a1: 0.7, mo: 0.08, mr: 0.6, tears: 0.45 }], 0.16], [1.56, [{ mo: 0, mc: 0.55, mw: 0.42, blush: 0.4, tears: 0.7 }], 0.3]]))} /><Vento15 u={c.t - VENTO} em={p15([0, 1.1, -0.8])} chapeus={0} n={20} /></>, { r: 2, foco: p15([-0.36, 1.02, 0.25]), faixa: 0.4, boke: 2.4 }); };

// ---------------- 15.7 e 15.8 · tem ----------------
// 15.7 · «Tem.» Plano parado: os dois, o casaco entre eles, o pé ainda no ar
const c1 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.02, 0.92, 3.5]), l: p15([0.0, 0.82, 0]), fov: 32 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={700} n={90} rosto={(id, u, i) => ({ ...(u < 0.5 ? PRENDE(i) : i % 3 ? F.esperanca : F.triste), tears: u > 0.5 ? 0.4 : 0, ...(i % 3 === 0 && u > 0.5 ? { mc: 0.6 } : {}), ...noVento(c.t, 0.4, i) })} /><Ele c={c} cam={cam.p} q={1900} vida={0.3} f={(u) => ele(u, T7, { ...F.sorriso, o0: 1.12, o1: 1.12, es: 1.08, a0: 0.6, a1: 0.6, b0: 0.6, b1: 0.6, mc: 0.75, mw: 0.46, tears: 0.7, blush: 0.4, ny: 0.45, gx: 0.45, gy: 0.3, np: -0.06 })} /><Mae12 c={c} cam={cam.p} q={1900} i={0} bate={0.4} casaco={CASACO} vida={0.5} f={(u) => mae(u, T7, { ...seq(u, [[0, [F.bravo, { line: 0, bags: 0.4, o0: 0.92, o1: 0.92, la: 0.3, ny: -0.42, gx: -0.5, np: 0.05 }]], [0.62, [F.sorriso, { bags: 0.4, a0: 0.7, a1: 0.7, b0: 0.3, b1: 0.3, mc: 0.6, mw: 0.46, tears: 0.4, ny: -0.42, gx: -0.5, gy: -0.2, np: 0.1, o0: 0.9, o1: 0.9 }], 0.3]]), m0: [0.3, -0.62, 0.14], h0: "punho", m1: [0.3, 0.02, 0.62], h1: "punho" })} /></>, { r: 3.4, foco: p15([0, 0.95, 0.1]), faixa: 1, boke: 1.9 }); };
// 15.8a · e o pé pousa, do lado de um parafuso com a digital dela
const c2 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.16, 0.34, 1.35]), l: p15([-0.26, 0.14, 0.08]), fov: 30 }, b = c.t - POUSA;
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={500} n={40} rosto={() => F.esperanca} /><Ele c={c} cam={cam.p} q={2200} vida={0} f={(u) => ele(u, T8, F.sorriso)} /><Mae12 c={c} cam={cam.p} q={900} f={(u) => mae(u, T8, F.sorriso)} /><ParafusoChao p={p15([-0.06, 0, 0.34])} s={2} />{b > 0 ? <Estalo p={p15([-0.3, 0.05, 0.12])} t={b} cam={cam.p} s={0.2} /> : null}</>, { r: 1.8, em: p15([-0.3, 0.2, 0.1]), foco: p15([-0.2, 0.08, 0.3]), faixa: 0.45, boke: 2.3, cara: 0.4 }); };
/** ela agachada na frente dele, as mãos na gola */
const abotoa = (u: number, k: number, x: PoseP): S => { const w = em15(0.3, 0.2, [-0.5, -0.05]); return { p: P0({ bags: 0.4, ag: 0.5, cp: 0.12, h0: "punho", h1: "punho" }, x), w: { ...w, w0: [p15([-0.5, mix(0.56, 0.79, k), 0.26]), 1], w1: [p15([-0.3, mix(0.56, 0.79, k), 0.24]), 1] } }; };
// 15.8b · ela fecha o casaco nele, até o queixo
const c3 = (c: Ctx): Saida14 => { const fe = sm(0.02, 0.5, c.tt), cam: Cam = { p: p15([-0.25, 1.0, 2.15 - 0.06 * c.tt]), l: p15([-0.16, 0.93, 0]), fov: 30 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={450} n={50} rosto={(_, __, i) => ({ ...F.sorriso, tears: i % 2 ? 0.4 : 0 })} /><Eu15 c={c} cam={cam.p} q={2700} fecha={fe} f={(u) => ({ p: P0(SOLTA, F.sorriso, { o0: 0, o1: 0, fe: 1, mc: 0.9, mw: 0.5, blush: 0.55, ny: 0.2, np: mix(0.04, -0.14, sm(0.3, 0.5, u)), sh: 0.4 * sm(0.3, 0.5, u) }), w: em15(ELE15[0], ELE15[1], [0.6, 3]) })} /><Mae12 c={c} cam={cam.p} q={2300} f={(u) => abotoa(u, sm(0.0, 0.45, u), { ...F.sorriso, bags: 0.4, mc: 0.7, tears: 0.4, a0: 0.5, a1: 0.5, ny: -0.2, np: 0.08, gy: -0.3 })} /></>, { r: 2.2, foco: p15([-0.3, 0.95, 0.2]), faixa: 0.6, boke: 2 }); };

// ---------------- 15.9 a 15.13 · vocês são péssimos ----------------
const eu = (u: number, x: PoseP, para: [number, number] = [-0.4, 4]): S => ({ p: P0(SOLTA, x), w: em15(ELE15[0], ELE15[1], para) });
// 15.9a · «Vocês todos sabiam?» Ele se vira devagar para a cidade
const d1 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.2, 1.1, 2.3 - 0.05 * c.tt]), l: p15([-0.3, 1.02, 0]), fov: 33 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={700} n={70} rosto={(_, u, i) => (u < 0.7 ? { ...F.sorriso, tears: 0.2 } : { ...F.mentira, gx: i % 2 ? 0.9 : -0.9, gy: 0.4, b0: 0.6, b1: 0.6 })} /><Eu15 c={c} cam={cam.p} q={2600} f={(u) => eu(u, { ...seq(u, [[0, [F.sorriso, { ny: 0.3, gx: 0.3 }]], [0.24, [F.desconfia, { ny: -0.35, gx: -0.8, np: 0.02, b1: 0.8, b0: 0, mc: 0.1 }], 0.16], [0.95, [{ ny: 0.35, gx: 0.8 }], 0.24]]), ...boca(T9 + u, fala("15.9", "voces", "sabiam"), 0.34) })} /><Mae12 c={c} cam={cam.p} q={1500} f={(u) => ({ p: P0({ ...SOLTA, bags: 0.4 }, u < 0.8 ? F.sorriso : F.mentira, { ny: u < 0.8 ? -0.3 : 0.5, gx: u < 0.8 ? -0.3 : 0.8, gy: u < 0.8 ? 0 : 0.5 }), w: maeW() })} /></>, { r: 2.8, foco: p15([-0.36, 1.02, 0.2]), faixa: 0.7, boke: 1.8 }); };
// 15.9b · a cidade inteira olha para cima, e assobia. Pela última vez
const d2 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.15, 1.35, 1.9]), l: p15([0.0, 1.05, -1.6]), fov: 47 };
  return na15(c, cam, <Roda15 c={c} cam={cam.p} q={1000} n={110} rosto={(id, u, i) => (id === "teo" ? { ...CHEIA, gx: 0.6 } : id === "gil" ? { ...F.neutro, gy: 0, mc: 0.1 } : { ...seq(u, [[0, [F.neutro, { mc: 0, mo: 0.09, mr: 1, mw: 0.2, gx: i % 2 ? 0.7 : -0.7, gy: 0.9, np: -0.24, ny: 0.2 * (i % 2 ? 1 : -1), b0: 0.6, b1: 0.6 }]], [0.75, [{ gx: 0, gy: 0, np: 0, ny: 0 }], 0.1], [0.95, [{ gx: i % 2 ? 0.7 : -0.7, gy: 0.9, np: -0.24 }], 0.1]]), ...both([0.05, -0.75, -0.42], "solta") })} />, { r: 4, em: p15([0, 0.9, -1.4]), foco: p15([0, 1.0, -1.2]), faixa: 2.4, boke: 1.1 }); };
// 15.10 · o Teo: as bochechas cheias desde segunda estouram. «Onze anos de ensaio.»
const d3 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.9, 1.2, 1.35 - 0.05 * c.tt]), l: p15([-1.1, 1.16, -0.8]), fov: 34 }, fi = Tf("15.10", "ensaio") - T10;
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} tira={["teo"]} q={900} n={60} olha={[-1.35, -0.6]} rosto={(_, u) => (u < 0.2 ? { ...F.espanto, gx: -0.5 } : { ...F.tedio, bags: 0 })} /><Gente c={c} cam={cam.p} d={TEO16} seed={11} q={2700} f={(u) => ({ p: P0(SOLTA, seq(u, [[0, [CHEIA, { np: 0 }]], [0.1, [F.neutro, { puff: 0, mo: 0.3, mc: 0.3, mw: 0.5, b0: 0.6, b1: 0.6, ...both([0.4, -0.35, 0.5], "aberta"), cp: -0.06 }], 0.08], [fi, [F.prosa, { mc: 0.9, blush: 0.4, ...both(MQ, "punho"), cp: -0.12, np: -0.06 }], 0.18]]), boca(T10 + u, fala("15.10", "onze", "ensaio"), 0.5)), w: em15(-1.35, -0.85, [-0.7, 1.2]) })} /></>, { r: 2.4, em: p15([-1.3, 0.8, -0.8]), foco: p15([-1.3, 0.98, -0.6]), faixa: 0.5, boke: 2 }); };
const MQ: V3 = [0.3, -0.62, 0.14];
// 15.11 · «Vocês são péssimos.» E ele ri, de verdade, pela primeira vez
const d4 = (c: Ctx): Saida14 => { const ri = Tf("15.11", "pessimos") - T11 - 0.3, cam: Cam = { p: p15([-0.1, 1.04, 2.1 + 0.08 * sm(ri, ri + 0.2, c.tt)]), l: p15([-0.32, 1.0, 0]), fov: 33 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={800} n={80} rosto={(_, u, i) => (u < ri + 0.12 + 0.04 * i ? { ...F.vergonha, blush: 0.6 } : { ...F.gargalha, np: -0.1 + 0.08 * Math.sin(u * 17 + i), ...both([0.1, -0.5, 0.5], "aberta") })} /><Eu15 c={c} cam={cam.p} q={2800} f={(u) => { const s = Math.max(0, u - ri); return eu(u, { ...seq(u, [[0, [F.tedio, { bags: 0, ny: 0.1, gx: 0, mc: -0.1 }]], [ri, [F.gargalha, { np: -0.18, nr: 0.08, cp: -0.14, blush: 0.5, tears: 0.3, sh: 0.3, ...both([-0.2, -0.45, 0.55], "aberta") }], 0.14]]), ...(s > 0 ? { y: 0.025 * Math.abs(Math.sin(s * 14)) } : boca(T11 + u, fala("15.11"), 0.4)) }, [0.2, 4]); }} /><Mae12 c={c} cam={cam.p} q={1300} f={(u) => ({ p: P0({ ...SOLTA, bags: 0.4 }, u < ri + 0.1 ? F.sorriso : F.alegre, { ny: -0.35, gx: -0.3, tears: 0.2 }), w: maeW() })} /></>, { r: 2.6, foco: p15([-0.34, 1.02, 0.2]), faixa: 0.6, boke: 1.8 }); };
// 15.12a · «Falta um parafuso…»: o vizinho espia por trás dele, com a planta de plástico debaixo do braço
const VZ = (u: number): S => ({ p: P0(SOLTA, seq(u, [[0, [F.neutro, { np: 0.1, b0: 0.3, b1: 0.3 }]], [0.24, [F.desconfia, { cp: 0.34, np: 0.24, ny: 0.35, gx: 0.3, gy: -0.6, b1: 0.9, m1: [0.1, -0.35, 0.7], h1: "aberta" }], 0.2]]), boca(T12 + u, fala("15.12", "falta", "menino"), 0.4)), w: em15(-1.12, -0.42, [-0.3, -0.2]) });
const e1 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.62, 1.16, 2.2 - 0.05 * c.tt]), l: p15([-0.7, 1.06, 0]), fov: 34 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} tira={["vizinho", "bento", "teo"]} q={600} n={60} rosto={() => F.sorriso} /><Eu15 c={c} cam={cam.p} q={2300} f={(u) => eu(u, seq(u, [[0, [F.alegre]], [0.5, [F.espanto, { mo: 0.08, ny: -0.5, gx: -0.8, b0: 0.7, b1: 0.7 }], 0.16]]))} /><Gente c={c} cam={cam.p} d={VIZINHO14} seed={21} q={2400} f={VZ} /></>, { r: 2.4, foco: p15([-0.7, 1.05, 0]), faixa: 0.8, boke: 1.8 }); };
/** as costas dele, com o casaco erguido pela barra: `k` 0 caído … 1 erguido */
const Costas: React.FC<{ c: Ctx; cam: V3; k: number; adesivo?: number }> = ({ c, cam, k, adesivo = 0 }) => <EuFuro c={c} cam={cam} f={() => eu(0, { ...F.sorriso, m0: [0.1, -0.6, 0.5], m1: [0.1, -0.6, 0.5] })} q={2300} vida={0.3} mais={(g, j) => <><CasacoErguido j={j} k={k} />{adesivo > 0.01 ? <AdesivoEstrela p={g.p.clone().add(new THREE.Vector3(0, 0, 0.03 + 0.5 * (1 - adesivo)).applyQuaternion(g.q))} q={g.q} s={0.4 * (1 + 0.5 * (1 - adesivo))} /> : null}</>} />;
// 15.12b · debaixo do casaco: o furo, vazio
const e2 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.62, 0.74, -1.4 + 0.04 * c.tt]), l: p15([-0.42, 0.68, 0]), fov: 28 }; return na15(c, cam, <Costas c={c} cam={cam.p} k={sm(-0.1, 0.24, c.tt)} />, { r: 1.8, em: p15([-0.42, 0.7, 0]), foco: p15([-0.42, 0.62, -0.18]), faixa: 0.5, boke: 2, cara: 0.9, sofa: false }); };
// 15.13a · «Graças a Deus», ela diz
const e3 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([0.02, 1.2, 2.0 - 0.06 * c.tt]), l: p15([0.2, 1.18, 0]), fov: 32 };
  return na15(c, cam, <><Roda15 c={c} cam={cam.p} q={600} n={60} rosto={(_, __, i) => (i % 2 ? F.alegre : F.sorriso)} /><Eu15 c={c} cam={cam.p} q={1500} f={(u) => eu(u, { ...F.sorriso, ny: 0.5, gx: 0.6, gy: 0.3, np: -0.06 }, [1.2, 2.6])} /><Mae12 c={c} cam={cam.p} q={2700} f={(u) => ({ p: P0({ ...SOLTA, bags: 0.4 }, seq(u, [[0, [F.neutro, { bags: 0.4, o0: 0, o1: 0, fe: -1, b0: 0.5, b1: 0.5, np: -0.16, mc: 0.3 }]], [0.75, [F.sorriso, { bags: 0.4, mc: 0.95, np: 0.04, ny: -0.4, gx: -0.5, gy: -0.3, blush: 0.4, a0: 0.4, a1: 0.4 }], 0.24]]), boca(T13 + u, fala("15.13", "gracas", "deus"), 0.4)), w: maeW() })} /></>, { r: 2.4, foco: p15([0.36, 1.2, 0.2]), faixa: 0.5, boke: 2.2 }); };
// 15.13b · e ela tapa o furo com uma estrela
const e4 = (c: Ctx): Saida14 => { const cam: Cam = { p: p15([-0.62, 0.74, -1.35]), l: p15([-0.42, 0.68, 0]), fov: 27 }, k = sm(0.06, 0.24, c.tt); return na15(c, cam, <Costas c={c} cam={cam.p} k={1} adesivo={k * (1 - 0.1 * Math.max(0, Math.sin((c.tt - 0.24) * 22)) * Math.exp(-(c.tt - 0.24) * 8))} />, { r: 1.8, em: p15([-0.42, 0.7, 0]), foco: p15([-0.42, 0.62, -0.18]), faixa: 0.5, boke: 2, cara: 0.9, sofa: false }); };

// ---------------- 15.14 a 15.17 · de noite, na ponte ----------------
const NOITE = { noite: 1, hora: 21.5, guindaste: false, boke: 1.5, cara: 0.75 } as const, sofa = (o: V3): V3 => [SOFA15[0] - o[2], SOFA15[1] + o[1], SOFA15[2] + o[0]];
/** os patos no braço do sofá e no chão */
const Patos: React.FC<{ t: number }> = ({ t }) => <><Pato11 p={sofa([-1.5, 0.0, 0.5])} ry={-1.2} t={t} i={0} s={0.3} /><Pato11 p={sofa([-1.75, 0, 0.05])} ry={-0.6} t={t} i={1} s={0.3} /></>;
const chaveOmbro = (s: S): React.ReactNode => { const m = palmaM(MAE_PRETA, s, 0); return <ChaveNova p={[m[0] - 0.05, m[1] + 0.12, m[2]]} q={new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0, 0.35))} />; };
const chaveBaixo = (s: S): React.ReactNode => { const m = palmaM(MAE_PRETA, s, 0); return <ChaveNova p={[m[0], m[1] - 0.16, m[2]]} q={new THREE.Quaternion().setFromEuler(new THREE.Euler(PI - 0.12, 0.6, 0.1))} />; };
// 15.14 · e ela pega a chave, e vai para a ponte: pequena, na ponte acesa
const g1 = (c: Ctx): Saida14 => { const x = (u: number) => SOFA15[0] - 6.4 + 1.15 * u, cam: Cam = { p: [SOFA15[0] - 1.4 - 0.1 * c.tt, PISTA + 1.0, ZM + 1.5], l: [SOFA15[0] - 5.6 + 0.6 * c.tt, PISTA + 1.1, ZM - 0.3], fov: 40 }, f = (u: number): S => ({ p: P0(anda(u * 5.4, 0.7), F.tedio, { bags: 0.7, o0: 0.5, o1: 0.5, cp: 0.14, np: 0.06, m0: [0.0, -0.1, 0.42], h0: "punho" }), w: { pos: [x(u), PISTA, ZM + 0.1], ry: PI / 2 } });
  return na15(c, cam, <><LuzesPonte cam={cam.p} /><Mae12 c={c} cam={cam.p} q={1700} f={f} />{chaveOmbro(f(c.tt))}</>, { ...NOITE, em: [x(c.tt), PISTA + 0.9, ZM], r: 3, foco: [x(c.tt), PISTA + 1.1, ZM], faixa: 1.4 }); };
/** ele sentado no sofá, de moletom, o casaco no colo */
const naSofa = (x: PoseP): S => ({ p: P0(SOLTA, x), w: { pos: [SOFA15[0] - 0.12, PISTA + 0.46 - (HEROI.foot + HEROI.leg) * HEROI.k, SOFA15[2] + 0.1], ry: -PI / 2, wf0: [sofa([-0.02, 0.2, 0.5]), 1], wf1: [sofa([0.22, 0.2, 0.5]), 1] } });
const Moletom: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; d?: Def }> = ({ c, cam, f, q = 2000 }) => <><Gente c={c} cam={cam} d={HEROI} f={f} seed={1} q={q} vida={0.7} /><NasCostas c={c} f={f} n={0} parafuso={false} vida={0.7} /><NaNuca c={c} f={f} abre={0} luz={0} vida={0.7} /></>;
const maeNoSofa = (x: PoseP, w: Partial<World> = {}): S => ({ p: P0({ bags: 0.6, ...SOLTA }, x), w: { pos: [SOFA15[0] - 1.35, PISTA, SOFA15[2] - 0.35], ry: PI / 2 - 0.25, ...w } });
// 15.15 · «Vai dormir.» Só que ele já está lá, no sofá
const g2 = (c: Ctx): Saida14 => { const cam: Cam = { p: [SOFA15[0] - 1.6 - 0.04 * c.tt, PISTA + 1.05, SOFA15[2] + 2.05], l: [SOFA15[0] - 0.62, PISTA + 0.88, SOFA15[2] - 0.15], fov: 40 }, f = (u: number): S => maeNoSofa({ ...F.tedio, bags: 0.7, o0: 0.62, o1: 0.62, np: 0.12, ny: 0.1, gy: -0.3, m0: [0.3, -0.55, 0.3], h0: "punho", ...boca(T15 + u, fala("15.15", "vai", "dormir"), 0.36) });
  return na15(c, cam, <><LuzesPonte cam={cam.p} /><Mae12 c={c} cam={cam.p} q={1900} f={f} />{chaveBaixo(f(c.tt))}<Moletom c={c} cam={cam.p} q={1900} f={(u) => naSofa({ ...seq(u, [[0, [F.neutro, { ny: 0.35, gx: 0.3, gy: 0.3, np: -0.1, m0: [-0.1, -0.6, 0.5], m1: [-0.1, -0.6, 0.5] }]], [1.0, [NAO15], 0.16]]) })} /><group position={sofa([0.42, 0.62, 0.12])} rotation={[0, -PI / 2, 0]}><CasacoVermelho s={0.9} r={[-0.3, 0, 0.1]} /></group><Patos t={c.t} /></>, { ...NOITE, em: [SOFA15[0] - 0.7, PISTA + 0.8, ZM], r: 2.4, foco: [SOFA15[0] - 0.6, PISTA + 0.95, SOFA15[2]], faixa: 1.2 }); };
/** a mesma cara da caixa, onze anos depois */
const NAO15: PoseP = { ...F.neutro, o0: 0.86, o1: 0.92, a0: -0.42, a1: -0.42, b0: -0.16, b1: 0.12, mc: -0.5, mw: 0.4, blush: 0.4, np: -0.1, ny: 0.3, gx: 0.3, gy: 0.4, m0: [-0.46, -0.52, 0.52], m1: [-0.44, -0.34, 0.7], h0: "punho", h1: "punho", cp: -0.08, sh: 0.2 };
// 15.16a · «Não.» O mesmo braço cruzado, o mesmo bico
const g3 = (c: Ctx): Saida14 => { const cam: Cam = { p: [SOFA15[0] - 2.0 + 0.05 * c.tt, PISTA + 1.02, SOFA15[2] - 0.5], l: [SOFA15[0] - 0.1, PISTA + 0.9, SOFA15[2] + 0.1], fov: 31 }, di = T("15.16", "voce") - T16;
  return na15(c, cam, <><LuzesPonte cam={cam.p} /><Moletom c={c} cam={cam.p} q={2900} f={(u) => naSofa({ ...NAO15, ny: -0.2, gx: -0.3, ...(u > di ? { mc: 0.35, ms: 0.6, b1: 0.4 } : {}), ...boca(T16 + u, fala("15.16", "nao", "nao"), 0.4) })} /><Patos t={c.t} /></>, { ...NOITE, em: [SOFA15[0] - 0.2, PISTA + 0.8, ZM], r: 1.8, foco: [SOFA15[0] - 0.3, PISTA + 0.95, SOFA15[2] + 0.1], faixa: 0.6, boke: 2 }); };
// 15.16b · «Dorme você.» E estende o casaco para ela
const g4 = (c: Ctx): Saida14 => { const cam: Cam = { p: [SOFA15[0] + 0.1, PISTA + 1.28, SOFA15[2] + 1.35], l: [SOFA15[0] - 1.1, PISTA + 1.06, SOFA15[2] - 0.3], fov: 37 }, f = (u: number): S => maeNoSofa(seq(u, [[0, [F.espanto, { bags: 0.6, mo: 0.08, np: 0.12, gy: -0.4 }]], [0.5, [F.sorriso, { bags: 0.6, a0: 0.75, a1: 0.75, b0: 0.35, b1: 0.35, mc: 0.7, mw: 0.46, tears: 0.6, o0: 0.8, o1: 0.8, np: 0.14, gy: -0.4, blush: 0.35 }], 0.28]])), g = (u: number): S => { const s = naSofa({ ...F.sorriso, mc: 0.6, ny: 0.3, gx: 0.3, gy: 0.4, np: -0.1, h0: "punho", h1: "punho", ...boca(T16B + u, fala("15.16", "dorme", "voce"), 0.36) }), k = sm(0, 0.3, u); return { ...s, w: { ...s.w, w1: [[SOFA15[0] - 0.62 - 0.1 * k, PISTA + 0.86 + 0.08 * k, SOFA15[2] - 0.1], 1] } }; };
  return na15(c, cam, <><LuzesPonte cam={cam.p} /><Mae12 c={c} cam={cam.p} q={2500} f={f} /><Moletom c={c} cam={cam.p} q={1600} f={g} /><CasacoMao s={g(c.tt)} i={1} d={HEROI} para={[-0.12, -1, -0.1]} t={c.t} bate={0.1} k={0.95} /></>, { ...NOITE, em: [SOFA15[0] - 1, PISTA + 1, ZM], r: 2, foco: [SOFA15[0] - 1.2, PISTA + 1.2, SOFA15[2] - 0.3], faixa: 0.7, boke: 2 }); };
/** as mãos dele, agora pretas de graxa */
const EU_GRAXA: Def = { ...HEROI, id: "heroi-graxa", pessoa: { ...HEROI.pessoa!, Mao: MAE_PRETA.pessoa!.Mao } };
// 15.17 · e pega a chave. A ponte acesa; ela dorme deitada, pela primeira vez, coberta com o casaco. A mão preta agora é a dele
const g5 = (c: Ctx): Saida14 => { const cam: Cam = { p: [SOFA15[0] - 3.5 - 0.12 * c.tt, PISTA + 1.32, SOFA15[2] - 1.55], l: [SOFA15[0] - 0.6, PISTA + 0.74, SOFA15[2] + 0.85], fov: 44 }, H = (MAE_PRETA.foot + MAE_PRETA.leg) * MAE_PRETA.k, gi = 0.5 * Math.sin(c.t * 4.2), PF: V3 = [SOFA15[0] - 1.75, PISTA + 0.98, ZF - 0.1],
    dorme = (): S => ({ p: P0(F.dormindo, { bags: 0.2, mc: 0.5, mo: 0.03, fx: -PI / 2 + 0.06, np: 0.16, ny: -0.55, m0: [0.05, -0.75, 0.05], m1: [0.05, -0.75, 0.05], ...SOLTA }), w: { pos: [SOFA15[0] - 0.14, PISTA + 0.6 - H, SOFA15[2] - 0.12], ry: PI } }),
    f = (): S => ({ p: P0(F.determinado, { mc: 0.6, np: -0.06, h0: "punho", h1: "punho", cp: 0.06 }), w: { pos: [PF[0] + 0.4, PISTA, PF[2] - 0.5], ry: -0.75, w0: [[PF[0] + 0.12, PF[1] - 0.06 + 0.05 * gi, PF[2] - 0.14], 1], w1: [[PF[0] + 0.04, PF[1] - 0.2 + 0.09 * gi, PF[2] - 0.16], 1] } });
  return na15(c, cam, <><LuzesPonte cam={cam.p} /><Mae12 c={c} cam={cam.p} q={1800} f={dorme} vida={0.3} /><group position={[SOFA15[0] - 0.16, PISTA + 0.74 + 0.01 * Math.sin(c.t * 2), SOFA15[2] + 0.24]} rotation={[0, PI, 0]} scale={[1.2, 0.95, 1]}><CasacoVermelho r={[-PI / 2, 0, 0]} s={1.75} /></group><Gente c={c} cam={cam.p} d={EU_GRAXA} f={f} seed={1} q={1700} /><NasCostas c={c} f={f} n={0} parafuso={false} filhos={undefined} /><NaNuca c={c} f={f} abre={0} luz={0} /><ChaveNova p={[PF[0] - 0.12, PF[1] - 0.06 + 0.04 * gi, PF[2] - 0.06]} q={new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -1.1 + 0.5 * gi))} /><group position={PF} rotation={[-PI / 2, 0, 0]} scale={1.4}><ParafusoChao p={[0, 0, 0]} s={1} /></group><Patos t={c.t} /></>, { ...NOITE, em: [SOFA15[0] - 0.6, PISTA + 0.6, ZM + 0.6], r: 3.4, foco: [SOFA15[0] - 0.8, PISTA + 0.8, SOFA15[2] + 0.6], faixa: 2.6, boke: 1 }); };
void cl; void ZM; void Eu8;

export const C15: Plano14[] = [pl("15.1", T1, a1), pl("15.2a", T2, a2), pl("15.2b", T2B, a3), pl("15.3a", T3, a4), pl("15.3b", T3B, a5), pl("15.4a", T4, b1), pl("15.4b", T4B, b2), pl("15.5", T5, b3), pl("15.6a", T6, b4), pl("15.6b", T6B, b5),
  pl("15.7", T7, c1), pl("15.8a", T8, c2), pl("15.8b", T8B, c3), pl("15.9a", T9, d1), pl("15.9b", T9B, d2), pl("15.10", T10, d3), pl("15.11", T11, d4), pl("15.12a", T12, e1), pl("15.12b", T12B, e2), pl("15.13a", T13, e3), pl("15.13b", T13B, e4),
  pl("15.14", T14, g1), pl("15.15", T15, g2), pl("15.16a", T16, g3), pl("15.16b", T16B, g4), pl("15.17", T17, g5)];
