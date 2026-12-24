// CENA 8, bloco F (24/12) · a piscina inteira bate palma em pé. «Quem é aquele?» «O meu melhor amigo.» E ele: «Foi ela que desceu.»
import React from "react";
import { seq, soma } from "../v4/atuar";
import { F } from "../v4/cena-util";
import { V3, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { TEO } from "../elenco/gente";
import type { SaidaC } from "../cidade/cena";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { MAIO, PRAIA } from "./c08";
import { Altura8 } from "./coisas-c08";
import { noClube } from "./lugar-piscina";
import { praia } from "./roupas";
import { T, Tf, fala } from "./tempo";
import { Eu, Gente, pc } from "./util8";

const em = (c: Ctx, id: string, pal?: string) => T(id, pal) - (c.t - c.tt);
const TEOP = praia(TEO, { cam: "#e2352f", faixa: "#ffffff", short: "#2f63d8", k: "teo" });
/** palma de criança: cada um no seu ritmo, e o corpo inteiro bate junto */
const palma = (i: number, t: number) => { const w = 9.5 + 3 * rnd(i * 3), k = Math.abs(Math.sin(t * w * 0.5 + rnd(i) * 6)), pu = i % 3 === 1 ? Math.abs(Math.sin(t * 6.4 + i)) : 0; return { ...P0(i % 2 ? F.gargalha : F.alegre), m0: [0.02 + 0.3 * k, 0.08, 0.6] as V3, m1: [0.02 + 0.3 * k, 0.08, 0.6] as V3, h0: "aberta" as const, h1: "aberta" as const, nr: 0.07 * Math.sin(t * 5 + i), y: 0.09 * pu, ag: 0.1 * (1 - pu), np: 0.04 }; };
const Plateia: React.FC<{ c: Ctx; cam: Cam; q: [quem: number, x: number, z: number, ry: number][]; r?: number }> = ({ c, cam, q, r = 640 }) => <>{q.map(([n, x, z, ry], i) => <Gente key={i} d={PRAIA[n]} c={c} cam={cam} seed={n + 3} q={r} lod={1} f={(u) => ({ p: palma(i + n, u + 3), w: { pos: [x, 0, z], ry } })} />)}</>;
const a = (c: Ctx): SaidaC => { const u = c.tt, x = mix(-1.7, 0.7, sm(-0.3, c.d + 0.2, u)), cam: Cam = { p: [x, 0.46, -3.1], l: [x + 0.25, 0.72, -7], fov: 41 }; return noClube(c.t, cam, <Plateia c={c} cam={cam} q={[[3, -2.75, -6.75, 0.3], [0, -2.05, -6.6, 0.2], [6, -1.35, -6.8, 0.1], [1, -0.65, -6.62, 0], [4, 0.05, -6.8, 0], [7, 0.75, -6.6, -0.1], [2, 1.45, -6.78, -0.2], [5, 2.15, -6.62, -0.25]]} />, { alvo: [x, 0.5, -6.7], r: 3.2, foco: [x, 0.6, -6.7], faixa: 1.6, boke: 1.4, dir: [0.4, 0.9, 0.7], bate: 0.5, vazio: true }); };
/** o Teo e quem ainda não sabe */
const DE: [number, number] = [-0.42, 0.34], ZT = -6.75;
const dupla = (c: Ctx, cam: Cam, foco: V3, nos: React.ReactNode): SaidaC => noClube(c.t, cam, <>{nos}<Plateia c={c} cam={cam} r={420} q={[[3, -1.75, -7.5, 0.3], [4, 1.35, -7.55, -0.2], [7, 2.2, -7.2, -0.4], [2, -2.5, -7.1, 0.4]]} /></>, { alvo: [0, 0.6, ZT], r: 2.4, foco, faixa: 0.8, boke: 1.6, dir: [0.4, 0.9, 0.7], vazio: true });
const b = (c: Ctx): SaidaC => { const cam: Cam = { p: [-0.1, 0.86, -4.35 - 0.05 * c.tt], l: [-0.04, 0.72, ZT], fov: 37 }; return dupla(c, cam, [-0.3, 0.8, ZT], <><Gente d={PRAIA[6]} c={c} cam={cam} seed={9} q={1500} diz={fala("8.22b")} f={(u) => ({ p: seq(u, [[0, [F.espanto, { ny: 0.05, m1: [0.3, -0.5, 0.35], h1: "aberta", m0: [0.2, -0.85, 0.1] }]], [0.3, [F.esperanca, { ny: 0.45, gx: 0.6, m1: [0.5, -0.1, 0.55], h1: "aberta", m0: [0.2, -0.85, 0.1], nr: 0.08 }], 0.16]]), w: { pos: [DE[0], 0, ZT], ry: 0.12 } })} /><Gente d={TEOP} c={c} cam={cam} seed={2} q={1500} f={(u) => ({ p: seq(u, [[0, palma(4, u)], [0.55, [F.sagaz, { ny: -0.35, gx: -0.5, cp: -0.1, ...both([0.35, -0.55, 0.2], "punho") }], 0.18]]), w: { pos: [DE[1], 0, ZT], ry: -0.08 } })} /></>); };
const d = (c: Ctx): SaidaC => { const g = em(c, "8.22c", "diz"), cam: Cam = { p: [0.62, 0.7, -5.05 + 0.04 * c.tt], l: [0.24, 0.78, ZT], fov: 39 }; return dupla(c, cam, [DE[1], 0.8, ZT + 0.2], <><Gente d={PRAIA[6]} c={c} cam={cam} seed={9} q={700} f={() => ({ p: P0(F.espanto, { ny: 0.55, gx: 0.5, mo: 0.2, ...both([0.05, 0.2, 0.5], "aberta") }), w: { pos: [DE[0], 0, ZT - 0.1], ry: 0.12 } })} /><Gente d={TEOP} c={c} cam={cam} seed={2} q={1900} diz={[T("8.22c"), T("8.22c", "diz") - 0.05]} f={(u) => ({ p: seq(u, [[0, [F.sagaz, { fg: 0, cp: -0.12, m0: [0.4, -0.3, 0.3], m1: [0.4, -0.3, 0.3], h0: "aberta", h1: "aberta" }]], [0.3, [F.alegre, { cp: -0.26, np: -0.08, m0: [0.9, 0.28, 0.25], m1: [0.9, 0.28, 0.25], h0: "aberta", h1: "aberta", y: 0.03 }], 0.2, "out"], [g, [F.gargalha, { cp: -0.2, m0: [0.8, 0.4, 0.2], m1: [0.8, 0.4, 0.2], h0: "aberta", h1: "aberta", nr: 0.1 }], 0.18]]), w: { pos: [DE[1], 0, ZT], ry: 0.05 } })} /></>); };
/** ele não fica com a palma: mostra a Altura com a mão aberta; ela, vermelha, some atrás das próprias mãos */
const e = (c: Ctx): SaidaC => { const u = c.tt, f = em(c, "8.22d", "ela"), y = -0.5 + 0.015 * Math.sin(u * 5), k = sm(f - 0.05, f + 0.25, u), cam: Cam = { p: [0.62, 0.5, 0.5 - 0.05 * u], l: [0.24, 0.3, -1.9], fov: 39 }, eP: V3 = [0.68, y + 0.92 - 0.16 * k, -1.78]; return noClube(c.t, cam, <><Altura8 t={c.t} p={eP} ry={-0.25 - 0.25 * k} s={0.78} h={1} boia ri={false} bo={mix(0.5, 0.12, k)} medo={0} traco={0.012} m0={[mix(-0.5, -0.24, k), mix(0.5, 1.02, k), mix(0.3, 0.42, k)]} m1={[mix(0.5, 0.24, k), mix(0.5, 1.02, k), mix(0.3, 0.42, k)]} h0="aberta" h1="aberta" ol={[mix(-0.4, 0.5, k), mix(0.1, -0.5, k)]} /><Eu c={c} cam={cam} d={MAIO} q={2000} diz={[T("8.22d"), Tf("8.22d", "desceu")]} f={(v) => ({ p: soma(seq(v, [[0, [F.alegre, { np: -0.02, ny: 0.1, m0: [0.55, 0.0, 0.4], h0: "aberta", m1: [0.4, -0.2, 0.4], h1: "aberta" }]], [f - 0.1, [F.sorriso, { ny: 0.5, gx: 0.5, m1: [0.7, 0.18, 0.5], h1: "aberta" }], 0.18], [f + 0.8, [F.alegre, { ny: 0.05, gx: 0.1, m1: [0.7, 0.16, 0.5], h1: "aberta" }], 0.2]]), { nr: 0.03 * Math.sin(v * 5) }), w: { pos: [-0.14, y, -1.8], ry: 0.2 } })} /><Plateia c={c} cam={cam} r={420} q={[[1, -2.0, -6.9, 0.3], [4, -1.2, -7.0, 0.2], [6, 1.3, -6.95, -0.2], [7, 2.1, -6.9, -0.4], [2, 0.3, -7.1, 0]]} /></>, { alvo: [0.2, 0.3, -1.8], r: 2.2, foco: [0.1, 0.4, -1.8], faixa: 1.1, boke: 1.5, dir: [0.4, 0.9, 0.7], bate: 0.6, vazio: true }); };

export const C08E: Plano8[] = [pc("8.22A", T("8.22a") - 0.16, a), pc("8.22B", T("8.22b") - 0.2, b), pc("8.22C", T("8.22c") - 0.16, d), pc("8.22D", T("8.22d") - 0.16, e)];
