// Capa do TP2, na arte do filme: duas metades que depois se juntam numa diagonal (`linha/tp2/capa/junta.html`). Fotos com luz: linha/tp2/luz/foto.sh src/tp2b/est/capa.ts capaE,capaD saida.jpg
// capaE · «1 PESSOA»: de dia, ele mal ergue a mochila; a irmã é a única que acredita. capaD · «1 MILHÃO»: à noite, o topete enorme, a ponte e o ônibus cheio na mão. Só na capa ele é maior que no filme.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, World, naCabeca, solve } from "../v4/cena-util";
import { V3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { MochilaLia } from "../elenco/objetos";
import { EscolaFora } from "../pecas/cantina/escola-fora";
import { HEROI, LIA } from "./gente";
import { EuG } from "./coisas-11";
import { FioVivo } from "./coisas-c03";
import { Fitas, Halo, OURO, ROSA, leque } from "./fios";
import { F900, N, peito } from "./cena01";
import { VIGA } from "./lugar-ponte";
import type { PlanoR } from "./tela";

const E = (c: Ctx): Saida => {
  const cam: Cam = { p: [0.2, 0.86, 5.6], l: [0.2, 1.06, 2.3], fov: 35.5 }, M: V3 = [-0.12, 1.5, 2.5];
  const s = { p: P0(F.forcaUm, { h0: "aberta", h1: "aberta", sweat: 1, blush: 1, cp: 0.05, sh: 0.6, np: -0.02, nr: 0.1, tu: -0.1, f0: [0.3, 0, 0], f1: [0.3, 0, 0] } as any), w: { pos: [-0.12, 0, 2.3], ry: 0.06, w0: [[M[0] - 0.21, M[1] - 0.3, M[2] - 0.16], 1], w1: [[M[0] + 0.21, M[1] - 0.3, M[2] - 0.16], 1], al0: 1.22, al1: 1.22, pa0: 1, pa1: 1 } as World };
  const l = { p: P0(F.alegre, both([0.4, 0.8, 0.2], "aberta"), { ny: -0.45, np: -0.05 }), w: { pos: [0.6, 0, 2.55] as V3, ry: -0.35 } }, a = peito(LIA, l), b = naCabeca(HEROI, solve(HEROI, s.p, s.w), [0.12, 0.62, 0.2]);
  const P = new THREE.CatmullRomCurve3([a, [a[0] - 0.22, a[1] - 0.03, a[2] + 0.14], [a[0] - 0.42, a[1] + 0.3, a[2] + 0.16], [a[0] - 0.4, a[1] + 0.66, a[2] + 0.1], b].map((v) => new THREE.Vector3(...(v as V3))), false, "centripetal").getPoints(47).map((v) => v.toArray() as V3);
  return { cam, luz: <Sol alvo={[0.2, 0.7, 2.2]} r={3} dir={[-0.55, 0.9, 0.75]} />, ao: 0.14, vin: 0.05, sat: 0.2, foco: [0, 0.9, 2.4], faixa: 2.4, boke: 1.6, nos: <><EscolaFora t={c.t} />
    <Vivo d={HEROI} at={() => s} t={c.tt} t0={0} cam={cam.p} q={2048} seed={1} vida={0} /><Vivo d={LIA} at={() => l} t={c.tt} t0={0} cam={cam.p} q={2048} seed={3} vida={0} /><group position={M} rotation={[0, 0, 0.12]} scale={0.8}><MochilaLia pula={0} /></group>
    <FioVivo P={P} cam={cam.p} w={0.015} c={ROSA} /><Halo p={a} s={0.4} cam={cam.p} c="#ff9fc4" op={0.6} /></> };
};
const K = 1.2, sD = { p: P0(F.sagaz, both([0.5, 0.9, 0.02], "aberta"), { np: -0.06, ny: -0.1, sh: 0.4, f0: [0.3, 0, 0], f1: [0.3, 0, 0], ag: 0.05 } as any), w: { pos: [0, VIGA - 2.2, 0.12], ry: 0, k: K, w0: [[-0.9, VIGA - 0.07, -0.36], 1], w1: [[0.9, VIGA - 0.07, -0.36], 1], al0: 1.22, al1: 1.22, pa0: 1, pa1: 1 } as World };
const D = (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 8.5, 5.0], l: [0, 9.62, 0], fov: 38 }, T = naCabeca(HEROI, solve(HEROI, sD.p, sD.w), [0.03, 0.9, 0.1]), L = F900().filter((_, i) => i % 6 === 0).map((f) => ({ ...f, b: T }));
  return N(c, cam, <><EuG c={c} cam={cam.p} q={1400} seed={1} vida={0} at={() => sD} top={{ k: 0.86 }} /><Fitas L={leque(110, [[-16, 8, -16], [16, 20, -8]], T, [0.012, 0.034], 1.4, 0.05)} cam={cam.p} c={OURO} op={0.5} afina={0.9} /><Halo p={T} s={1.5} cam={cam.p} op={0.25} o={2} /></>, { r: 3.4, brilho: 0.8, fios: L, op: 0.35, halo: 0, semAv: true, bus: { q: 420 }, foco: [0, 9, 0.5], faixa: 5, boke: 0.6, vin: 0.05, sat: 0.3, semPulso: true });
};
export const CAPA: PlanoR[] = [{ id: "capaE", t0: 5, f: E as any }, { id: "capaD", t0: 12, f: D as any }, { id: "fim", t0: 14, f: D as any }];
