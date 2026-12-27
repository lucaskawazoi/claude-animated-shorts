// TP15 · cena 9 (linha/tp15/direcao.md): o «toca aqui» que joga o Teo por cima do muro, e o passo para trás. A rachadura já existe e a torre já está 1° torta.
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { DUDA, HEROI, TEO, TURMA } from "../elenco/gente";
import { VOCE } from "../elenco/heroi";
import { BOMBEIROS } from "../cidade/moradores";
import { F, M, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/atuar";
import { PI, add3, cl, ease, mix, mix3, sm, type V3 } from "../v4/num";
import { Poeira } from "../v4/efeitos";
import { trilho } from "./cena01";
import { G, raizChao } from "./coisas06";
import { Banda15, CaminhaoColchoes, DUDA9, MuroEscola, MURO_Z, PILHA_Y, RODA, Roda9 } from "./coisas09";
import { PAT, noPatio } from "./patio";
import { Eu, P0, SENTA, type Cam, type Ctx } from "./util";
import { cena, dito, fala } from "./tempo";

type O = Parameters<typeof noPatio>[3];
const largo = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O = {}): SaidaC => noPatio(c, cam, nos, { chao: 1, torre: { racha: 1, cai: 0.025 }, sombra: { p: [RODA[0], 0.8, RODA[2]], r: 5 } as any, ...o });
const R = (x: number, y: number, z: number): V3 => add3(RODA, [x, y, z]);
const FESTA = (k: number, t: number): PoseP => ({ ...[F.alegre, F.gargalha, F.sorriso, F.alegre][k % 4], m0: k % 3 ? M.altoV : [0.1, 0.1, 0.6], m1: k % 3 === 1 ? M.quadril : k % 3 ? M.altoV : [0.1, 0.1, 0.6], h0: k % 3 ? "punho" : "aberta", h1: k % 3 === 2 ? "punho" : "aberta", y: 0.05 * Math.abs(Math.sin(t * 6 + k)) });
const atras = (a: number) => Math.cos(a) < 0.2;

/** de mão aberta. A palma dele chega de leve, com carinho */
const a = (c: Ctx): SaidaC => { const u = c.tt, toca = dito("09a", "toca", 1), bate = c.d - 0.3, k = sm(toca - 0.3, bate, u), foi = sm(bate, bate + 0.1, u), Q = R(0.05, 1.12, 0.14), cam = trilho([[0, R(0.25, 1.1, 3.1), R(0.12, 0.98, 0), 42], [c.d, R(0.1, 1.12, 2.45), R(0.04, 1.03, 0), 42]])(u), pulo = 0.04 * Math.abs(Math.sin(u * 8)) * (1 - sm(1.8, 2.2, u)), grita = Math.abs(Math.sin(u * 12)) * sm(0.05, 0.15, u) * (1 - sm(1.0, 1.1, u));
  return largo(c, cam, <><Roda9 c={c} cam={cam} r={2.0} so={(g) => g > 1.7 && g < 4.4 && g !== 2.02} pose={(i) => FESTA(i, c.t)} /><Banda15 c={c} cam={cam} p={R(-1.75, 0, -3.1)} ry={0.35} />
    <G d={DUDA} c={c} cam={cam} lod={0} q={800} p={R(1.75, 0, -0.75)} ry={-0.75} k={9} pose={[F.sorriso, { m0: [-0.3, -0.35, 0.5], m1: [-0.3, -0.3, 0.5], h0: "aberta", h1: "aberta", ny: 0.1, gx: -0.4 }]} />
    <Eu d={HEROI} c={c} cam={cam} at={() => ({ p: P0(seq(u, [[0, [F.sorriso, { gx: 0.6, b0: 0.4, b1: 0.4, a0: 0.4, a1: 0.4 }]], [1.9, [F.esperanca, { gx: 0.8, gy: 0.1 }], 0.2], [toca, [F.sorriso, { gx: 0.7, gy: 0, mc: 0.7, b0: 0.4, b1: 0.4, a0: 0.5, a1: 0.5, blush: 0.4 }], 0.2]]), { h1: "aberta", h0: "solta", cp: 0.05 * k }), w: { pos: R(-0.52, 0, 0), ry: PI / 2 - 0.55, w1: [mix3(R(-0.22, 0.62, 0.26), [Q[0] - 0.035, Q[1], Q[2]], k), 1], pl1: [0.6, -1, 0] } as any })} />
    <Eu d={TEO} c={c} cam={cam} seed={3} bone={-0.3 * foi} at={() => ({ p: P0(foi > 0.3 ? F.espanto : F.alegre, { mo: foi > 0.3 ? 0.3 : 0.3 + 0.6 * grita, h1: "aberta", h0: "punho", m0: M.altoV, y: pulo, cp: -0.06 - 0.25 * foi, x: 0, sh: 0.2 }), w: { pos: R(0.62 + 0.07 * foi, 0, -0.02), ry: -PI / 2 + 0.6, w1: [[Q[0] + 0.05 + 0.05 * foi, Q[1] + 0.03 + pulo * 0.5, Q[2]], 1], pl1: [0.6, -1, 0] } as any })} />{foi > 0 ? <Poeira p={Q} s={0.16} n={7} c="#ffffff" dur={0.35} t={u - bate} /> : null}</>, { foco: R(0, 1, 0), faixa: 1.3 }); };

// ---------------- o voo do Teo ----------------
/** onde ele cai: à esquerda da árvore da calçada, que esconderia o caminhão */
const CAI = -2.6, CAM_Z = 23.4, CAM_X = CAI + 1.62, T0B = 0.12, T1B = 2.2, SENTADO: V3 = [CAI, PILHA_Y + raizChao(TEO) + 0.12, CAM_Z];
const partiu = (u: number) => 0.55 * Math.max(0, u - 3.25) ** 2;
/** o Teo sentado nos colchões, rindo de bater a perna */
const TeoColchao: React.FC<{ c: Ctx; cam: Cam; x: number; f: number; ry?: number; pose?: PoseP }> = ({ c, cam, x, f, ry = -PI / 2 + 0.5, pose = {} }) => { const u = c.t, p = (k: number) => Math.max(0, Math.sin(u * 11 + k * PI)); return <Eu d={TEO} c={c} cam={cam} seed={3} at={() => ({ p: P0(F.gargalha, { f0: [0.12, 0.5 + 0.22 * p(0), 0.62], f1: [0.12, 0.5 + 0.22 * p(1), 0.62], cp: -0.25 + 0.08 * Math.sin(u * 9), np: -0.12, m0: M.cabeca, h0: "punho", m1: [0.5, 0.75 + 0.1 * Math.sin(u * 8), 0.2], h1: "aberta", sq: 0.03 * Math.sin(u * 13) }, pose), w: { pos: [x, SENTADO[1] - 0.17 * f, SENTADO[2]], ry } })} />; };
const b = (c: Ctx): SaidaC => { const u = c.tt, s = cl((u - T0B) / (T1B - T0B)), voa = u < T1B, x0 = R(0, 0, 0.9), pos: V3 = [mix(RODA[0], CAI, s), mix(0.1, SENTADO[1], s) + 4 * 4.3 * s * (1 - s), mix(x0[2], SENTADO[2], s)], q = u - T1B, f = voa ? 0 : cl(1 - Math.exp(-q * 9) * Math.cos(q * 15), 0, 1.15), an = partiu(u);
  const cam = trilho([[0, [-4.7, 1.45, 11.2], [RODA[0], 1.35, 9.7], 44], [0.95, [-6.6, 2.7, 15.0], [-0.8, 4.5, 15.2], 50], [1.65, [-7.1, 3.4, 17.4], [-1.9, 4.3, 19.6], 52], [2.3, [-7.4, 3.7, 18.9], [CAI, 2.6, 22.4], 46], [c.d, [-6.4, 3.75, 19.2], [CAI + 0.45, 2.88, 23.3], 34]])(u);
  return largo(c, cam, <><group position={[-4.8, 0, 0]}><MuroEscola lados={[1]} ate={15} /></group><CaminhaoColchoes p={[CAM_X + an, 0, CAM_Z]} afunda={f} cede={voa ? 0 : f * Math.exp(-q * 1.2)} anda={an} t={c.t} />
    <Eu d={HEROI} c={c} cam={cam} at={() => ({ p: P0(F.espanto, { h1: "aberta", mo: 0.3, gx: -0.4, gy: 0.8 * sm(0.2, 0.6, u), np: -0.3 * sm(0.2, 0.6, u) }), w: { pos: RODA, ry: -0.35, w1: [R(0.0, 1.12, 0.62), 1] } as any })} /><Roda9 c={c} cam={cam} r={2.0} q={420} so={(g) => Math.cos(g) < 0.1} pose={(i) => ({ ...FESTA(i, c.t), gy: 0.9, np: -0.3 })} />
    {voa ? <Eu d={TEO} c={c} cam={cam} seed={3} at={() => ({ p: P0(s < 0.2 ? F.espanto : F.gargalha, SENTA, { fx: -2 * PI * 1.0 * sm(0.05, 0.92, s), f0: [0.2, 0.35, 0.35 + 0.2 * Math.sin(u * 12)], f1: [0.2, 0.35, 0.35 - 0.2 * Math.sin(u * 12)], m0: [-0.12, 0.82, 0.12], h0: "aberta", m1: [0.9, 0.35 + 0.25 * Math.sin(u * 15), 0.1], h1: "aberta" }), w: { pos, ry: PI + 0.75 } })} /> : <TeoColchao c={c} cam={cam} x={CAI + an} f={f} ry={-PI / 2 - 0.25} />}
    {!voa && q < 0.8 ? <Poeira p={[CAI, PILHA_Y + 0.1, CAM_Z]} s={0.9} n={12} c="#fff6e2" dur={0.8} t={q} /> : null}</>, { foco: pos, faixa: 9, sombra: { p: [RODA[0], 1, mix(11, 21, s)], r: 9 } as any }); };
/** do muro, só o braço dele */
const cc = (c: Ctx): SaidaC => { const u = c.tt, x = 2.7 + 0.3 * u + 0.22 * u * u, cam: Cam = { p: [3.5, 1.2, 12.9], l: [3.4 + 0.16 * u, 1.7, MURO_Z], fov: 34 }; return largo(c, cam, <><MuroEscola lados={[1]} ate={15} /><CaminhaoColchoes p={[x + 1.62, 0, 22.4]} afunda={1} anda={x} t={c.t} /><group position={[0, -0.02 + 0.24 * Math.abs(Math.sin(c.t * 3.2)), 22.4 - CAM_Z]}><TeoColchao c={c} cam={cam} x={x} f={0.9} ry={PI + 0.2} pose={{ m0: [0.25, 1.15, 0.1], h0: "aberta", m1: [0.3 + 0.35 * Math.sin(c.t * 9), 1.15, 0.1], w1: 0.4 * Math.sin(c.t * 9) }} /></group>
    {[TURMA[1], BOMBEIROS[2], TURMA[6]].map((d, i) => <G key={i} d={d} c={c} cam={cam} lod={1} p={[[4.85, 4.35, 2.2][i], 0, [15.6, 16.3, 15.9][i]]} ry={[-0.35, -0.15, 0.3][i]} k={i} pose={[F.alegre, { np: -0.2, y: [0.1, 0, 0.14][i] * Math.abs(Math.sin(c.t * 6 + i)), m0: M.altoV, h0: "aberta", m1: i === 1 ? M.quadril : M.altoV, h1: i === 1 ? "punho" : "aberta" }]} />)}</>, { foco: [3.4, 1.8, MURO_Z], faixa: 7, sombra: { p: [3.4, 1, 17], r: 6 } as any }); };

// ---------------- todo mundo olha para a mão ----------------
const MAO_AR = R(0.52, 1.1, 0.24);
const eleMao = (c: Ctx, cam: Cam, pose: PoseP, q = 1300) => <Eu d={HEROI} c={c} cam={cam} q={q} at={() => ({ p: P0(pose, { h1: "aberta", h0: "solta" }), w: { pos: RODA, ry: PI / 2 - 0.75, w1: [MAO_AR, 1], pl1: [0.6, -1, 0] } as any })} />;
const d9 = (c: Ctx): SaidaC => { const u = c.tt, cala = dito("09d", "ninguém"), olha = dito("09d", "olha") - 0.35, cam = trilho([[0, R(-0.1, 1.0, 2.85), R(0.3, 1.1, -0.2), 44], [c.d, R(-0.2, 1.02, 2.2), R(0.32, 1.12, -0.2), 41]])(u), toca = u < cala ? 1 : 0;
  return largo(c, cam, <><Banda15 c={c} cam={cam} p={R(-1.95, 0, -2.7)} ry={0.45} toca={toca} pose={toca ? {} : { gx: 0.5, gy: -0.1 }} /><Roda9 c={c} cam={cam} r={1.7} q={900} so={(g) => g > 1.7 && g < 4.4} pose={(k) => { const em = cala + 0.09 * (k % 5), ol = olha + 0.07 * ((k * 3) % 7); return seq(u, [[0, [F.alegre, { gx: 0.6, gy: 0.9, np: -0.28, ny: 0.5, h0: "aberta", m0: M.altoV }]], [em, [F.neutro, { gx: 0.6, gy: 0.9, np: -0.26, ny: 0.45, mc: 0, h0: "solta", m0: [0.1, -0.8, 0.25] }], 0.25], [ol, [F.espanto, { es: 1, mo: 0.08, b0: 0.5, b1: 0.5, a0: 0.5, a1: 0.5, gx: 0.35 - 0.12 * k, gy: -0.25, np: 0.05, ny: 0.3 - 0.1 * k }], 0.16]]); }} />
    <G d={DUDA} c={c} cam={cam} lod={0} q={1000} p={DUDA9} ry={-1.0} k={9} pose={seq(u, [[0, [F.sorriso, { gx: 0.4, gy: 0.8, np: -0.2, ny: 0.5 }]], [olha + 0.5, [F.neutro, { gx: -0.5, gy: 0.1, np: 0, ny: -0.1 }], 0.25]])} />
    {eleMao(c, cam, seq(u, [[0, [F.sorriso, { gx: 0.5, gy: 0.8, np: -0.2, ny: 0.4, b0: 0.4, b1: 0.4, a0: 0.4, a1: 0.4 }]], [cala + 0.4, [F.nervoso, { sweat: 0, gx: -0.5, ny: -0.3 }], 0.25], [olha + 0.45, [F.nervoso, { sweat: 0.4, gx: 0.8, gy: -0.1, ny: 0.35, np: 0.05, tu: 0.4 }], 0.2]]), 1600)}</>, { foco: MAO_AR, faixa: 1.6 }); };
const passo = (u: number, em: number) => sm(em, em + 0.26, u);
const quieto = (k: number): PoseP => ({ ...F.nervoso, sweat: 0, mv: 0.2, gx: 0, gy: -0.1, m0: [0.0, -0.55, 0.4], m1: [0.0, -0.5, 0.42], h0: "solta", h1: "solta", nr: k % 2 ? 0.08 : -0.06 });
/** de cima: a roda abre um passo, de uma vez */
const e9 = (c: Ctx): SaidaC => { const u = c.tt, k = passo(u, dito("09e", "passo") - 0.05), cam: Cam = { p: R(0.05, 6.1 + 0.35 * k + 0.1 * u, 2.3), l: R(0.05, 0.2, 0.1), fov: 42 }; return largo(c, cam, <><Roda9 c={c} cam={cam} r={1.35} passo={k} q={420} pose={quieto} /><G d={DUDA} c={c} cam={cam} p={DUDA9} ry={-1.45} k={9} pose={[F.neutro]} />{eleMao(c, cam, P0(F.nervoso, { gx: mix(0.6, -0.6, sm(0.7, 1.2, u)), ny: mix(0.4, -0.6, sm(0.7, 1.2, u)), np: -0.2, tu: 0.5 }))}<Banda15 c={c} cam={cam} p={R(-2.6 - 0.4 * k, 0, -2.3 - 0.3 * k)} ry={0.8} toca={0} /></>, { foco: R(0, 0.5, 0), faixa: 6 }); };
const DRY = -PI / 2 + 0.62, ESTENDE = add3(DUDA9, [-0.42, 0.76, 0.12]);
const dudaMao = (k: number, pose: PoseP) => () => ({ p: P0(F.neutro, pose, { h0: k > 0.1 ? "aberta" : "solta", h1: "solta" }), w: { pos: DUDA9, ry: DRY, w0: [mix3(add3(DUDA9, [-0.12, 0.48, 0.22]), ESTENDE, k), 1], pl0: [-0.4, -1, 0] } as any });
/** do chão: dezenas de tênis recuam, um par fica; sobe até ela */
const f9 = (c: Ctx): SaidaC => { const u = c.tt, k = passo(u, 0.18), v1 = fala("09f", 1), est = dito("09f", "estende"), fala1 = Math.abs(Math.sin(u * 11)) * sm(v1, v1 + 0.08, u) * (1 - sm(v1 + 0.62, v1 + 0.72, u)), e = sm(est - 0.05, est + 0.5, u), cam = trilho([[0.1, add3(DUDA9, [-0.45, 0.2, 1.95]), add3(DUDA9, [-0.02, 0.15, 0]), 25], [1.25, add3(DUDA9, [-0.42, 0.2, 1.75]), add3(DUDA9, [-0.02, 0.14, 0]), 23], [2.35, add3(DUDA9, [-1.2, 0.92, 1.5]), add3(DUDA9, [-0.1, 0.77, 0]), 38], [c.d, add3(DUDA9, [-1.14, 0.92, 1.26]), add3(DUDA9, [-0.16, 0.76, 0]), 40]])(u);
  return largo(c, cam, <><Roda9 c={c} cam={cam} r={1.45} passo={k} q={600} so={(g) => (g > 0.9 && g < 4.4)} pose={quieto} /><Eu d={DUDA} c={c} cam={cam} seed={5} q={1800} at={dudaMao(e, P0(seq(u, [[0, [F.neutro, { gx: -0.5 }]], [v1 - 0.15, [F.sorriso, { gx: -0.6, gy: 0.15, np: -0.05, ny: -0.1, mc: 0.5 }], 0.2], [est, [F.sorriso, { gx: -0.7, gy: 0.1, ny: -0.15, mc: 0.65, blush: 0.4 }], 0.2]]), { mo: 0.35 * fala1, sh: 0.2 }))} /></>, { foco: add3(DUDA9, [0, 0.7, 0]), faixa: 1.2 }); };
/** a mão dela, do tamanho de uma folha; a dele entra por baixo e não chega */
const GRANDE = { ...HEROI, hand: ((HEROI as any).hand ?? 1) * 1.28 } as typeof HEROI;
const g9 = (c: Ctx): SaidaC => { const u = c.tt, peq = dito("09g", "é") - 0.1, k = sm(0.75, 1.9, u) - 0.12 * sm(2.2, 2.7, u), T = ESTENDE, cam = trilho([[0, add3(T, [-0.14, 0.5, 0.98]), add3(T, [-0.02, -0.03, 0]), 29], [c.d, add3(T, [-0.14, 0.48, 0.84]), add3(T, [-0.05, -0.04, 0]), 28]])(u), M1 = mix3(add3(T, [-0.42, -0.42, 0.24]), add3(T, [-0.17, -0.12, 0.13]), k); void peq;
  return largo(c, cam, <><Roda9 c={c} cam={cam} r={2.1} q={500} so={(g) => g > 0.9 && g < 3} pose={quieto} /><Eu d={DUDA} c={c} cam={cam} seed={5} at={dudaMao(1, P0(F.sorriso, { gx: -0.6, br: 0.03 * Math.sin(u * 2) }))} /><Eu d={GRANDE} c={c} cam={cam} at={() => ({ p: P0(F.nervoso, { h1: "aberta", h0: "solta" }), w: { pos: R(-0.02, 0, 0.1), ry: PI / 2 - 0.35, w1: [[M1[0], M1[1] + 0.004 * Math.sin(u * 21) * k, M1[2]], 1], pl1: [0.5, -1, 0] } as any })} /></>, { foco: T, faixa: 0.4, boke: 1.2 }); };
const h9 = (c: Ctx): SaidaC => { const u = c.tt, bolso = sm(dito("09h", "sua") - 0.1, dito("09h", "bolso") + 0.25, u), v1 = fala("09h", 1), fala1 = Math.abs(Math.sin(u * 9)) * sm(v1, v1 + 0.08, u) * (1 - sm(v1 + 0.6, v1 + 0.72, u)), sai = 2.98, w = Math.max(0, u - sai), an = 0.95 * w + 0.35 * w * w, vira = sm(sai - 0.12, sai + 0.3, u), cam = trilho([[0, R(0.66, 0.98, 2.75), R(0.56, 0.86, 0), 40], [sai, R(0.62, 0.98, 2.55), R(0.52, 0.86, 0), 40], [c.d, R(0.8, 0.95, 2.35), R(0.78, 0.8, 0), 38]])(u), pos = R(-0.02 - an, 0, 0.1 + 0.1 * w), ry = mix(PI / 2 - 0.75, -PI / 2 + 0.35, vira), B = (s: number): V3 => add3(pos, [s * 0.1 * Math.cos(ry) + 0.13 * Math.sin(ry), 0.5, -s * 0.1 * Math.sin(ry) + 0.13 * Math.cos(ry)]);
  return largo(c, cam, <><Roda9 c={c} cam={cam} r={2.05} q={700} so={atras} pose={(k) => ({ ...quieto(k), gx: -0.3 * vira })} /><Eu d={DUDA} c={c} cam={cam} seed={5} q={1500} at={dudaMao(1, P0(seq(u, [[0, [F.sorriso, { gx: -0.6, mc: 0.5 }]], [1.1, [F.neutro, { gx: -0.6, gy: -0.2, b0: 0.3, b1: 0.3, a0: 0.3, a1: 0.3 }], 0.3], [sai + 0.3, [F.neutro, { gx: -0.9, gy: 0, ny: 0.2, a0: 0.5, a1: 0.5, b0: 0.2, b1: 0.2, mc: -0.15 }], 0.3]])))} />
    <Eu d={HEROI} c={c} cam={cam} q={1500} at={() => ({ p: P0(w > 0 ? VOCE.anda(an * VOCE.passo) : {}, F.murcha, { mo: 0.22 * fala1, mr: 0.6, tu: mix(0.3, 0.9, bolso), gx: mix(0.5, -0.2, bolso), gy: -0.4, np: 0.12 + 0.1 * vira, ny: 0.15, h0: "solta", h1: bolso > 0.6 ? "punho" : "aberta", cp: 0.12 }), w: { pos, ry, w1: [mix3(add3(ESTENDE, [-0.17, -0.12, 0.13]), B(1), bolso), 1], pl1: [1, -0.5, -0.3], al1: mix(1, 0.85, bolso) } as any })} /></>, { foco: R(0.4, 0.9, 0), faixa: 1.4 }); };

const SEM = { ...PAT, sem: [...PAT.sem, "transito", "vida"], semGente: [...PAT.semGente, "transito", "vida"] };
export const CENA09 = cena([["09a", a, PAT], ["09b", b, { ...SEM, atraso: 1.5 }], ["09c", cc, SEM], ["09d", d9, PAT], ["09e", e9, PAT], ["09f", f9, PAT], ["09g", g9, PAT], ["09h", h9, PAT]]);
void ease;
