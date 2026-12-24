// 12 · O fundo (534,83 a 552,46): o rabo, sozinho, contente. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, corre, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { Quase } from "../pecas/cachorro/quase";
import { P } from "../pecas/formas";
import * as THREE from "three";
import { Corta } from "./papel";
import { cena, noBranco } from "./util";

/** o que já voltou dele: nada a não ser o rabo */
export const SO_RABO = { corpo: 0, "pata-0": 0, "pata-1": 0, "pata-2": 0, "pata-3": 0, cabeca: 0, "orelha-0": 0, "orelha-1": 0, "olho-0": 0, "olho-1": 0, focinho: 0, coleira: 0 };
/** o cachorro a 0,9: o rabo fica a ≈ 0,7 do chão; de lado para a câmera ou de costas para ela conforme `ry` */
export const Parte: React.FC<{ partes: Record<string, number>; p?: V3; ry?: number; s?: number; t: number; q?: Partial<React.ComponentProps<typeof Quase>> }> = ({ partes, p = [0, 0, 0], ry = 0, s = 0.72, t, q }) => <group position={p} rotation={[0, ry, 0]}><Corta partes={partes} dir={[0, 0.2, 1]} de={-3} ate={3} jag={0.04} passo={0.14} filete={0.01}><Quase t={t} s={s} pose="quatro" {...q} /></Corta></group>;
const asf = new THREE.BoxGeometry(3.2, 0.06, 40);
const p12a = (c: Ctx): Saida => { const { tt } = c, x = 3.2 * tt, cam: Cam = { p: [2.6, 1.35, 3.4 - x + 1.2], l: [0, 0.55, -0.6 - x], fov: 38 };
  return noBranco(cam, <><Corta u={1 - cl(0.52 + 0.03 * tt)} dir={[0, 0, -1]} de={-20} ate={20} jag={0.35} passo={0.6} filete={0.05}><P geo={asf} p={[0, -0.02, 0]} m="asfalto" c="#8b8fa6" /></Corta><Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, corre(3.2 * u * 7, 1)], [2.0, [B.murcho, F.nervoso], 0.3]]), w: { pos: [0, 0.01, -3.2 * Math.min(u, 2.2)], ry: PI } })} t={tt} t0={0} cam={cam.p} q={768} seed={1} /></>, { alvo: [0, 0.5, -x], r: 5, chao: { margem: -3 } }); };
const p12b = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.25, 0.85, 1.55], l: [0, 0.72, 0], fov: 36 }; return noBranco(cam, <Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [F.nervoso, { m0: M.peito, m1: M.frente, h0: "aberta", h1: "aberta", np: 0.3, ny: 0.3, gx: 0.3, gy: -0.6 }]], [1.1, [F.panico, { m0: M.frente, m1: M.frente, np: 0.35, ny: -0.2 }], 0.2]]), w: { pos: [0, 0, 0], ry: 0.15 } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} />, { foco: [0, 0.8, 0.1], faixa: 0.8, filtro: undefined, sat: mix(0.1, -0.55, sm(0.1, 2.2, tt)) }); };
const p12c = (c: Ctx): Saida => { const { tt } = c, x = 0.5 * tt, cam: Cam = { p: [0, 1.2, 15], l: [0, 1.6, 0], fov: 30 }; return noBranco(cam, <><Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [B.murcho, { np: 0.25 }]]]), w: { pos: [-2.2 + 0.5 * u, 0, 0], ry: PI / 2 } })} t={tt} t0={0} cam={cam.p} q={256} seed={1} /></>, { r: 6, foco: 15, faixa: 30, boke: 0, sat: -0.3, chao: { linha: 1.6 } }); };
const rabo = (t: number, k = 1) => ({ rabo: k });
const p12d = (c: Ctx): Saida => { const { t, tt } = c, cam: Cam = { p: [0.5, 0.95, 5.4 - 0.25 * tt], l: [0.1, 0.55, -3], fov: 34 }; return noBranco(cam, <><Parte partes={SO_RABO} p={[0.2, 0, -5]} ry={PI + 0.4} t={t} q={rabo(t, 0.7)} /><Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [B.murcho]], [0.9, [F.neutro, { np: -0.05, cp: -0.05, sh: 0.4 }], 0.2]]), w: { pos: [-0.75, 0, 3.1], ry: PI - 0.2 } })} t={tt} t0={0} cam={cam.p} q={512} seed={1} /></>, { foco: tt < 1 ? [-0.75, 0.8, 3.1] : [0.2, 0.6, -5], faixa: 1.2, boke: 2, sat: -0.1 }); };
const p12e = (c: Ctx): Saida => { const { t, tt } = c, cam: Cam = { p: [1.35, 0.85, -0.95 - 0.04 * tt], l: [0.02, 0.78, -0.42], fov: 34 }; return noBranco(cam, <Parte partes={SO_RABO} t={t} q={rabo(t, 1)} />, { foco: [0, 0.8, -0.45], faixa: 0.9 }); };
const p12f = (c: Ctx): Saida => { const { t, tt } = c, z = mix(-3.6, -1.35, ease("out", cl(tt / 0.75))), cam: Cam = { p: [2.5, 0.8, -1.3], l: [0, 0.6, -0.9], fov: 38 }; return noBranco(cam, <><Parte partes={SO_RABO} t={t} q={rabo(t, 1.5)} /><Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, corre(u * 16, 1)], [0.7, [F.alegre, { ag: 0.9, cp: 0.2, m0: M.segura, m1: M.segura, h0: "aberta", h1: "aberta" }], 0.15], [1.3, [F.vesgo ?? F.alegre, { nr: 0.2 * Math.sin(t * 30) }], 0.1]]), w: { pos: [0, 0, z], ry: 0 } })} t={tt} t0={0} cam={cam.p} q={768} seed={1} /></>, { foco: [0, 0.7, -1], faixa: 1.4 }); };
const p12g = (c: Ctx): Saida => { const { t, tt } = c, cam: Cam = { p: [1.9, 1.0, 0.9], l: [0, 0.55, -0.6], fov: 38 }; const v = 0.12 * Math.sin(tt * 5) * (1 - sm(1.2, 1.7, tt)); return noBranco(cam, <><Parte partes={SO_RABO} t={t} q={rabo(t, 0.8 * (1 - 0.7 * sm(1.2, 2, tt)))} /><Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [F.nervoso, { ag: 0.85, cp: 0.35, np: 0.1, ...both([0.02, -0.25, 0.9 + v]) }]], [1.3, [F.triste, { np: 0.25, ...both([0.1, -0.3, 0.8]) }], 0.3]]), w: { pos: [0, 0, -1.25], ry: 0 } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /></>, { foco: [0, 0.75, -1.1], faixa: 1.6 }); };
export const CENA12 = cena([["12a", 534.83, p12a], ["12b", 537.76, p12b], ["12c", 540.07, p12c], ["12d", 541.5, p12d], ["12e", 544.41, p12e], ["12f", 547.45, p12f], ["12g", 549.79, p12g]]);
void kf;
