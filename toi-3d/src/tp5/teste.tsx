// Bancada do TP5: um quadro por ideia, antes de virar cena.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F, PoseP } from "../v4/cena-util";
import { P0, both } from "../v4/util-l2";
import type { V3 } from "../v4/num";
import { cl, ease, sm } from "../v4/num";
import { HEROI, LIA } from "../elenco/gente";
import { Imagens, Img } from "./espelho";
import { LuzEspelhos, PAINEIS, SalaEspelhos } from "./lugar-espelhos";

export const AZ = [-0.75, 0, 0.75], camI = (a: number): V3 => [Math.sin(a) * 6, 0.9, Math.cos(a) * 6];
/** as cinco Lias que viram cem: três ângulos de frente e uma de costas */
export const lias = (at: (t: number) => { p: any; w: any }, t: number): Img[] => [...AZ.map((a, i) => ({ k: `l${i}`, az: a, no: <Vivo d={LIA} at={at} t={t} t0={0} cam={camI(a)} q={1000} seed={2} vida={0} /> })), { k: "lc", az: Math.PI + 0.3, no: <Vivo d={LIA} at={at} t={t} t0={0} cam={camI(Math.PI + 0.3)} q={300} seed={2} vida={0} /> }];
const qual = (a: number) => { const x = Math.atan2(Math.sin(a), Math.cos(a)); return x < -0.6 ? 0 : x > 0.6 ? 2 : 1; };
const POSE = (u: number): PoseP => ({ ...F.susto, mo: 0.15, m1: [0.75, 0.55 * u, 0.32], h1: "aberta", nr: 0.05, sweat: 0 });
const sala = (c: Ctx, cam: Cam, o: { pano?: (i: number) => number | null; racha?: (i: number) => number; cai?: (i: number) => number; sem?: boolean } = {}): Saida => { const t = c.t, u = ease("back", cl(c.tt * 1.4)), at = () => ({ p: P0(POSE(u)), w: { pos: [0, 0, 0] as V3, ry: 0 } }), he = () => ({ p: P0(POSE(u)), w: { pos: [0, 0, 0] as V3, ry: Math.PI } });
  return { cam, luz: <LuzEspelhos />, foco: 4.6, faixa: 9, boke: 0.8, ao: 0.2, sat: 0.12, contraste: 0.08, vin: 0.3, nevoa: ["#6f7cc4", 9, 26], nos: (<Imagens l={lias(at, t)}>
    <SalaEspelhos t={t} v={(p, i) => ({ k: `l${qual(p.a)}`, kb: i % 2 ? "lc" : "l1", n: p.r > 5.4 ? 4 : 6, d0: 0.35, passo: 1.15, em: [0, 0.02], vira: true, racha: o.racha?.(i) ?? 0 })} pano={o.pano ? (_, i) => o.pano!(i) : undefined} cai={o.cai ? (_, i) => o.cai!(i) : undefined} menos={(p) => Math.cos(p.a) < -0.35 && p.r < 5} />
    {o.sem ? null : <Vivo d={HEROI} at={he} t={t} t0={0} cam={cam.p} q={600} seed={1} />}</Imagens>) }; };
const PL: Plano[] = [
  { id: "t0", t0: 0, f: (c) => sala(c, { p: [0.3, 1.25, 2.35], l: [0, 1.15, -1], fov: 56 }) },
  { id: "t1", t0: 4, f: (c) => sala(c, { p: [0.3, 1.0, -0.6], l: [0, 1.1, -4], fov: 50 }, { sem: true }) },
  { id: "t2", t0: 8, f: (c) => sala(c, { p: [0.5, 1.5, 3.6], l: [0, 1.0, -1], fov: 46 }, { pano: (i) => cl((c.tt - 0.12 * ((i * 5) % 9) - 0.04 * i) * 1.6, 0, 1.3) }) },
  { id: "t3", t0: 12, f: (c) => sala(c, { p: [0.5, 1.5, 3.6], l: [0, 1.0, -1], fov: 46 }, { racha: (i) => cl(c.tt - 0.1 * i), cai: (i) => sm(0.6, 1.4, c.tt - 0.12 * i) }) },
  { id: "t4", t0: 16, f: (c) => sala(c, { p: [3.4, 4.6, 4.8], l: [0, 0.6, -1.2], fov: 48 }) },
];
void PAINEIS; void both;
export const FIMT = 20;
export const Teste5: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PL} fim={FIMT} {...p} />;
