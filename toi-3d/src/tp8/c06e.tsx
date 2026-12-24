// CENA 6, bloco C (24/12) · «Quem foi que respondeu ao trovão?» A rua inteira acorda; a dona do gato aponta; e ele, com um trovão atrás das costas, não tem nada atrás das costas.
import React from "react";
import { anda, seq } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { F } from "./caras8";
import { V3, cl, mix, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { DONA_GATO, PADEIRO, VELHINHO } from "../cidade/moradores";
import { vestePijama } from "../pecas/roupa/pijamas";
import { ToucaNova } from "../pecas/noite/noite";
import type { SaidaC } from "../cidade/cena";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { NTE, SD, noQuintal } from "./c06";
import { Chuva, SENTA6, Trovao6 } from "./coisas-c06";
import { T, Tf, fala } from "./tempo";
import { Gato } from "./troca";
import { EuRua, Gente, S, pl } from "./util8";

const em = (c: Ctx, id: string, pal?: string) => T(id, pal) - (c.t - c.tt);
// do alto da avenida: uma janela; depois, todas
const a = (c: Ctx): SaidaC => { const u = c.tt, j = em(c, "6.15a", "janela"), r = em(c, "6.15a", "Depois"), cam: Cam = { p: [-111.5 - 0.6 * u, 10.5 + 0.7 * u, 1.4], l: [-160, 4.6, -3.2], fov: 50 }; return { cam, faixa: 900, boke: 0, acesa: u < j ? 0.004 : mix(0.035, 1, sm(r - 0.05, r + 1.25, u)), exp: 1.3, molha: 0.9, rastro: 0.4, nos: <Chuva cam={cam} t={c.t} n={260} S={18} H={12} op={0.2} esp={0.012} /> }; };

/** quem veio ver, de pijama, com a primeira coisa que achou na cabeça */
const ONDE: [Def, number, number, number, number][] = [[vestePijama(VELHINHO, "avo"), -168.75, -83.7, 1.05, 0.16], [vestePijama(DONA_GATO, "canudo"), -169.75, -84.5, 0.95, 0.26], [vestePijama(PADEIRO, "bola"), -170.85, -83.75, 1.15, 0.16]];
const entra = (u: number, i: number) => { const d = 0.5 + 0.12 * i, k = cl(u / d); return { x: -1.0 * (1 - k), p: k < 1 ? anda(-(1 - k) * 8.6, 0.6) : {} }; };
const Vizinhos: React.FC<{ c: Ctx; cam: Cam; chega?: boolean; pose: (i: number, u: number) => any; diz?: [number, [number, number]] }> = ({ c, cam, chega, pose, diz }) => <><pointLight position={[-167.6, 1.9, -81.9]} color="#ffd9a0" intensity={7} distance={6} />{ONDE.map(([d, x, z, ry, y], i) => <Gente key={i} d={d} c={c} cam={cam} seed={i + 5} q={1200} diz={diz && diz[0] === i ? diz[1] : undefined} cabeca={i === 1 ? <Gato p={[0.04, 0.44, -0.02]} ry={0.5} s={1.9} t={c.t} dorme /> : <ToucaNova />} f={(u): S => { const e = chega ? entra(u, i) : { x: 0, p: {} }; return { p: { ...pose(i, u), ...e.p }, w: { pos: [x + e.x, y, z], ry } }; }} />)}</>;
const b = (c: Ctx): SaidaC => { const cam: Cam = { p: [-165.75 - 0.06 * c.tt, 1.12, -80.0], l: [-169.55, 0.95, -84.4], fov: 37 }; return noQuintal(c, cam, <Vizinhos c={c} cam={cam} chega diz={[0, fala("6.15b")]} pose={(i, u) => seq(u, [[0, [F.tedio, both([0.2, -0.75, 0.2])]], [0.5, i === 0 ? [F.desconfia, { cp: 0.14, m1: [0.3, 0.42, 0.16], h1: "aberta", m0: [0.2, -0.75, 0.2], ny: 0.1, nr: -0.1 }] : i === 1 ? [F.espanto, both([-0.05, -0.35, 0.5], "punho"), { ny: 0.15 }] : [F.nervoso, both([-0.05, 0.1, 0.5], "punho"), { sh: 0.5, sweat: 0 }], 0.2], [1.1, i === 2 ? { ny: -0.5, gx: -0.6 } : { ny: 0.2 }, 0.22]])} />, { ordem: true, esc: "olha", chuva: 0.12, foco: 5.6, faixa: 2.4, boke: 1.3 }); };
const d = (c: Ctx): SaidaC => { const g = em(c, "6.15c", "diz"), cam: Cam = { p: [-167.35, 1.06, -81.55], l: [-169.62, 0.98, -84.35], fov: 37 }; return noQuintal(c, cam, <Vizinhos c={c} cam={cam} diz={[1, [T("6.15c"), T("6.15c", "diz") - 0.06]]} pose={(i, v) => i === 1 ? seq(v, [[0, [F.sagaz, { fg: 0, m0: [0.14, -0.7, 0.2], h0: "aberta", m1: [0.62, 0.02, 0.62], h1: "aberta", ny: 0.2, gx: 0.5 }]], [g, [F.sorriso, { m1: [0.6, -0.02, 0.62], h1: "aberta", ny: -0.25, gx: -0.4 }], 0.2]]) : i === 0 ? seq(v, [[0, [F.espanto, { m1: [0.3, 0.42, 0.16], h1: "aberta", ny: -0.3, gx: -0.5 }]], [g - 0.35, [F.espanto, both([-0.1, 0.15, 0.5], "aberta"), { ny: 0.45, gx: 0.6, mo: 0.18 }], 0.16]]) : seq(v, [[0, [F.nervoso, { sweat: 0, ...both([-0.05, 0.1, 0.5], "punho"), ny: 0.3 }]], [g - 0.15, [F.espanto, both([-0.05, 0.3, 0.5], "aberta"), { ny: 0.4, mo: 0.2 }], 0.16]])} />, { ordem: true, esc: "olha", chuva: 0.12, foco: 3.6, faixa: 1.5, boke: 1.5 }); };
/** a cara de quem não tem nada atrás das costas; dos dois lados dele, a crina. O trovão, contente, abana e solta um raiozinho */
const e = (c: Ctx): SaidaC => { const u = c.tt, f = em(c, "6.15d", "querer") + 0.5, lz = u > f ? Math.exp(-(u - f) * 6) : 0, cam: Cam = { p: [-166.0, 0.92, -79.55 + 0.05 * u], l: [-164.82, 0.72, -82.7], fov: 33 }, ry = -0.36, P: V3 = [-164.6, 0.02, -83.35]; return noQuintal(c, cam, <><Trovao6 p={P} ry={ry + 0.06 * Math.sin(u * 6)} s={SD * 1.06} t={c.t} {...SENTA6} rola={0.06 * Math.sin(u * 7)} br={0.7} bo={0.35} ab={1.1} ol={[-0.5, 0.3]} ore={[0.2, 0.2]} rabo={0.7 * Math.sin(c.t * 17)} luz={0.1 + 0.7 * lz} />{lz > 0.05 ? <pointLight position={[P[0] - 0.3, 1.4, P[2] + 0.4]} color="#ffe89a" intensity={9 * lz} distance={5} /> : null}
  <EuRua c={c} cam={cam} q={1900} diz={[T("6.15d"), Tf("6.15d", "querer")]} f={(v) => ({ p: seq(v, [[0, [F.sagaz, { fg: 0, gx: 0.7, gy: 0.55, ny: 0.28, nr: 0.05, np: -0.06, m0: [0.3, -0.62, -0.42], m1: [0.3, -0.62, -0.42], h0: "punho", h1: "punho" }]], [em(c, "6.15d") - 0.04, [F.sorriso, { ny: -0.02, gx: 0, np: -0.02, nr: -0.08, b0: 0.5, b1: 0.5 }], 0.16], [f - 0.12, [F.sagaz, { fg: 0, gx: 0.5, gy: 0.4, ny: 0.15 }], 0.16], [f + 0.03, [F.sorriso, { gx: -0.7, ny: 0, o0: 1.1, o1: 1.1, sh: 0.4, y: 0.02 }], 0.08]]), w: { pos: [-164.92, 0.02, -82.35], ry: ry + 0.02 } })} /></>, { ordem: true, esc: null, chuva: 0.12, foco: [-164.95, 0.7, -82.3], faixa: 1.6, boke: 1.4 }); };

export const C06E: Plano8[] = [pl("6.15A", T("6.15a") - 0.16, a, NTE), pl("6.15B", T("6.15b") - 0.42, b, NTE), pl("6.15C", T("6.15c") - 0.16, d, NTE), pl("6.15D", T("6.15d") - 0.18, e, NTE)];
