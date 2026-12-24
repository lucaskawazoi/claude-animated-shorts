// CENA 2, bloco A (24/12) · «Na escola, ninguém sabe o seu nome. Você é "o irmão da Lia".» A escola inteira acena; ele acena de volta; era para ela, atrás dele. Mesma porta de escola em A1 e A2.
import React from "react";
import { P, seq, soma } from "../v4/atuar";
import { REST } from "../v4/cena-util";
import { F } from "./caras8";
import { PI, V3, cl, kick, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Ceu7, Luz7 } from "../v4/lugar-rua";
import { VOCE } from "../elenco/heroi";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { EscolaFora } from "../pecas/cantina/escola-fora";
import { LIA_ESCOLA } from "../pecas/roupa/time";
import type { SaidaC } from "../cidade/cena";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { RuaFora } from "./clube-arte2";
import { Nuvem8 } from "./nuvem-arte";
import { T } from "./tempo";
import { Eu, Gente, S, pc } from "./util8";

/** quem está na entrada: [quem da turma, x, z]. A escada tem três degraus (o de cima em y 0,51) */
const PORTA: [number, number, number][] = [[1, -0.95, 3.25], [0, 0.95, 3.0], [5, -1.75, 2.45], [6, 0.12, 2.5], [3, 1.75, 2.3], [7, -0.7, 1.3], [4, 0.75, 1.25], [9, 0.05, 0.75], [8, -2.4, 3.35]]; // sem o 2 da turma: é a Duda, que está na frente
const chao = (z: number) => (z < 0.95 ? 0.51 : z < 1.45 ? 0.34 : 0.03);
/** acena com o braço todo, cada um no seu tempo; quem está mais alegre pula */
const acena = (i: number, t: number) => { const w = 7.5 + 2.4 * rnd(i * 3), f = rnd(i * 7) * 6, pu = Math.max(0, Math.sin(t * (5.2 + rnd(i)) + f)) * (i % 3 === 0 ? 0.1 : 0.025), l = i % 2, b: V3 = [0.42 + 0.26 * Math.sin(t * w + f), 0.86, 0.16]; return { p: { ...P0(i % 4 === 1 ? F.gargalha : F.alegre), m0: (l ? b : [0.2, -0.6, 0.35]) as V3, m1: (l ? [0.2, -0.6, 0.35] : i % 3 === 0 ? [0.5 - 0.24 * Math.sin(t * w + f), 0.84, 0.14] : [0.16, -0.9, 0.1]) as V3, ...(i % 3 === 0 ? { m0: b } : {}), h0: "aberta" as const, h1: "aberta" as const, nr: 0.08 * Math.sin(t * 4 + f), y: pu, ag: 0.08 * (1 - pu * 10) }, pu }; };
const Turminha: React.FC<{ c: Ctx; cam: Cam; q?: number; sem?: number[]; olha?: (x: number, z: number) => number }> = ({ c, cam, q = 520, sem = [], olha }) => <>{PORTA.map(([n, x, z], i) => (sem.includes(i) ? null : <Gente key={n} d={TURMA[n]} seed={n + 3} c={c} cam={cam} q={z > 2 ? q : 384} lod={1} f={(u) => { const { p } = acena(i, u + 2); return { p, w: { pos: [x, chao(z), z], ry: olha ? olha(x, z) : -0.12 * x } }; }} />))}<Gente d={TEO} seed={2} c={c} cam={cam} q={q} lod={1} f={(u) => ({ p: { ...acena(3, u).p, h0: "aberta" as const }, w: { pos: [1.35, 0.03, 3.95], ry: -0.3 } })} /></>;
const fora = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { alvo: V3; r: number; dir?: V3 }): SaidaC => { const { alvo, r, dir = [0.5, 0.9, 0.62], ...s } = o; return { cam, luz: <Luz7 hora="manha" alvo={alvo} r={r} k={1} dir={dir} />, nevoa: ["#cfeeff", 26, 130], vin: 0.2, ao: 0.16, sat: 0.12, contraste: 0.05, boke: 1.4, ...s, nos: <><Ceu7 hora="manha" t={c.t} nuvens={false} />{nos}</> }; };
const EUX = -0.34, EUZ = 5.75;
/** ele chega de manhã, com sono e contente: a escola inteira está acenando. Para ele! */
const a1 = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [0.62, 1.3, 8.35 - 0.1 * u], l: [-0.08, 1.02, 3.0], fov: 38 }, z = mix(6.55, EUZ, cl(u / 0.75)); return fora(c, cam, <><EscolaFora t={c.t} abre={0.9} /><Turminha c={c} cam={cam} />{/* a única que não acena: braço solto, olho nele */}<Gente d={DUDA} seed={6} c={c} cam={cam} q={1100} f={() => ({ p: { ...P0(F.neutro), ...both([0.1, -0.92, 0.08], "solta"), gx: -0.55, gy: 0.05, ny: -0.12 }, w: { pos: [0.72, 0.03, 4.62], ry: 0.02 } })} /><Nuvem8 p={[-9, 15, -22]} s={2.6} n={1} /><Nuvem8 p={[11, 17, -26]} s={3} n={3} />
  <Eu c={c} cam={cam} q={1300} f={(v) => { const an = v < 0.75 ? VOCE.anda(z * VOCE.passo) : {}, k = sm(0.62, 0.92, v); return { p: { ...P0(F.sagaz), ...an, ...P(F.alegre), m1: [mix(0.16, 0.4 + 0.24 * Math.sin((v - 0.7) * 11), k), mix(-0.9, 0.88, k), mix(0.1, 0.16, k)] as V3, h1: "aberta", h0: "solta", nr: 0.08 * k * Math.sin(v * 5), y: 0.05 * k * Math.max(0, Math.sin((v - 0.7) * 6)), tu: 0.2 * k }, w: { pos: [EUX, 0.03, z], ry: PI + 0.06 } }; }} /></>, { alvo: [0, 0.9, 4.2], r: 4.6, foco: [EUX, 1.1, EUZ], faixa: 5.5 }); };
/** o contracampo: a Lia, no portão, pulando com os dois braços. O aceno era para ela. Ele transforma o dele em coçar a nuca, como se fosse o plano desde o começo */
const a2 = (c: Ctx): SaidaC => { const u = c.tt, g = T("2.9a", "irmao") - (c.t - c.tt) - 0.06, cam: Cam = { p: [mix(-0.72, -0.8, sm(0, 2, u)), 1.2, 3.62], l: [mix(-0.06, 0.02, sm(0, 2, u)), 0.95, 6.6], fov: 34 }, lia = (v: number): S => { const pu = Math.abs(Math.sin(v * 6.6)); return { p: { ...REST, ...P(F.gargalha), y: 0.2 * pu, ag: 0.16 * (1 - pu), m0: [0.5 + 0.22 * Math.sin(v * 12), 0.86, 0.12], m1: [0.5 - 0.22 * Math.sin(v * 12), 0.86, 0.12], h0: "aberta", h1: "aberta", nr: 0.1 * Math.sin(v * 6.6), tu: 0.3 * pu, f0: [0.05, 0.12 * pu, 0], f1: [0.05, 0.12 * pu, 0] }, w: { pos: [1.14, 0.03, 7.6], ry: PI + 0.3 } }; };
  return fora(c, cam, <><EscolaFora t={c.t} abre={0.9} /><group position={[0, -0.13, 17.6]} rotation={[0, PI, 0]}><RuaFora z={-9.6} /></group><Nuvem8 p={[-10, 13, 60]} s={3.2} n={1} /><Nuvem8 p={[9, 17, 64]} s={3} n={3} />
    <Gente d={LIA_ESCOLA} seed={4} c={c} cam={cam} q={1000} f={lia} />
    <Eu c={c} cam={cam} q={1700} f={(v) => { const on = 0.24 * Math.sin((v + 1.2) * 11) * (1 - sm(g - 0.1, g + 0.05, v)), p = seq(v, [[0, [F.alegre, { m1: [0.42, 0.88, 0.16], h1: "aberta", m0: [0.16, -0.9, 0.1] }]], [g - 0.22, { gx: 0.9, gy: 0.1, mo: 0.1 }, 0.08], [g + 0.02, [F.desconfia, { ny: 0.62, gx: 0.9, nr: 0.05, m1: [0.42, 0.88, 0.16], h1: "aberta" }], 0.14], [g + 0.5, [F.sagaz, { ny: 0.1, gx: -0.55, gy: 0.35, np: 0.06, nr: -0.1, cr: -0.05, h1: "aberta", ms: 0.5, m1: [0.34, 0.62, -0.24], e1: 0.5, tu: -0.3 }], 0.2]]); return { p: soma(p, { m1: [on, 0, 0] as V3, nr: v > g + 0.6 ? 0.03 * Math.sin(v * 9) : 0 }), w: { pos: [EUX, 0.03, EUZ], ry: PI + PI - 0.1 } }; }} />
    {/* a turma passa por ele e corre para ela, sem o ver */}{[[1, 0.1, 0.62, 7.05], [6, 0.42, -0.5, 7.7]].map(([n, a, x1, z1], i) => { const k = cl((u - g - a) / 0.95), x = mix(-1.95, x1, k), z = mix(4.7, z1, k), an = k > 0 && k < 1; return u < g + a ? null : <Gente key={n} d={TURMA[n]} seed={n} c={c} cam={cam} q={640} lod={1} f={() => ({ p: { ...P0(F.gargalha), ...(an ? { ...VOCE.anda(z * VOCE.passo * 1.2), ag: 0.1, cp: 0.22 } : { y: 0.05 * Math.abs(Math.sin(u * 9 + i)) }), m0: [0.5, 0.8, 0.2], m1: [0.45, 0.75, 0.3], h0: "aberta", h1: "aberta" }, w: { pos: [x, 0.03 + (an ? 0.05 * Math.abs(Math.sin(z * 5)) : 0), z], ry: an ? 0.75 : i ? 1.3 : 0.7 } })} />; })}
    <Gente d={TURMA[9]} seed={9} c={c} cam={cam} q={520} lod={1} f={(v) => ({ p: { ...P0(F.alegre), m1: [0.5 + 0.2 * Math.sin(v * 10), 0.84, 0.14], h1: "aberta" }, w: { pos: [1.95, 0.03, 8.25], ry: PI + 0.9 } })} /></>, { alvo: [0, 0.9, 6.3], r: 3.2, dir: [0.55, 0.85, -0.3], foco: [EUX, 1.1, EUZ], faixa: 3.4, boke: 1.7 }); };

export const C02E: Plano8[] = [pc("2.9A", T("2.9a") - 0.16, a1), pc("2.9B", T("2.9a", "você") - 0.08, a2)];
void both; void kick;
