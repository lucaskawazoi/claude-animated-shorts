// Capa do TP3 na arte nova, tirada do próprio mundo do filme (01b): ele pendurado na ponta da escada, o pé enorme na frente, um palmo de ar até a grama, e a cidade no cabo, gritando de rosto à mostra. Um quadro por ideia (`lista`: 0, 1…).
import React from "react";
import { HEROI, TEO, DUDA } from "../elenco/gente";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import { F, PoseP, World, seq } from "../v4/atuar";
import { Traco } from "../v4/malha";
import { Bola } from "../v4/mundo";
import { V3 } from "../v4/num";
import { GuardaChuva } from "../pecas/campo/guarda-chuva";
import { CLAR1, Domingo } from "./cena01";
import { Carta, EscadaCorda, TenisCasa } from "./coisas";
import { Bon, C3, Filme3, Plano3, Quem, S3 } from "./palco3";
import { PeNu } from "./pe";
import { ESC, TOPO, defDe } from "./rua3";
import { Seg } from "./t3";

const [X, , Z] = ESC, um = (...p: PoseP[]) => seq(1, [[0, p]]);
/** pendurado no cabo da capa (reto, logo atrás dele). `k` = tamanho a mais */
const noFio = (d: Quem, x: number, y: number, z: number, cara: PoseP, i: number, k = 1.12) => { const f = defDe(d), K = f.k * k, H = K * (f.foot + f.leg + f.torso * 0.92 + 0.5 * f.arm); return () => ({ p: um(cara, { h0: "punho", h1: "punho", f0: [0.12, 0.1 + 0.25 * (i % 2), 0.2], f1: [0.14, 0.1 + 0.25 * ((i + 1) % 2), 0.05], p0: 0.5, p1: 0.4, np: 0.16, gy: -0.6, gx: -0.35 * Math.sign(x - X), sh: 0.7, sweat: 0, shk: 0, cr: i % 2 ? 0.1 : -0.1 }), w: { pos: [x, y - H, z] as V3, ry: -0.18 * Math.sign(x - X), k: K, w0: [[x - 0.2, y - 0.03, z], 1], w1: [[x + 0.2, y - 0.03, z], 1] } as World }); };
const G: [Quem, number, PoseP][] = [[NoraE, -1.3, F.grito], [AvoE, 1.08, F.grito], [TEO, 1.78, F.grito], [GilE, 2.48, F.grito], [DUDA, 3.14, F.grito]], HK = 0.88;
const pe = (o: { px: number; py: number; pz: number; fk: number; cam: V3; l: V3; fov: number; cy: number; cz: number }) => (): S3 => { const cam = { p: [X + o.cam[0], o.cam[1], Z + o.cam[2]] as V3, l: [X + o.l[0], o.l[1], Z + o.l[2]] as V3, fov: o.fov };
  const ele = () => ({ p: um(F.panico, { h0: "punho", h1: "punho", f0: [0.1, 0.55, 0.3], p0: 0.55, p1: -0.25, np: 0.2, ny: 0.3, nr: 0.06, gx: 0.45, gy: -0.9, sh: 0.7, cp: -0.06, cr: -0.1, sweat: 1, tu: 0.3 }), w: { pos: [X, 0.4, Z + 0.35] as V3, ry: 0.36, k: HK, w0: [[X - 0.5, 2.16, Z + 0.36], 1], w1: [[X + 0.5, 2.16, Z + 0.36], 1], wf1: [[X + o.px, o.py, Z + o.pz], 1] } as World });
  return { cam, hora: 8.4, exp0: 1.12, sat: 0.36, foco: undefined, boke: 0.7, sombra: { p: [X + 0.6, 1, Z], r: 5 }, cidade: { mato: { em: [X, Z], clareira: [...CLAR1, [X + 0.6, Z + 1.6, 1.5]] } }, nos: <><Domingo t={2} cama={false} escada={false} limpa={[[X + 0.4, Z + 1.7, 0.9]]} />
    <EscadaCorda a={[X, TOPO[1], Z + 0.3]} b={[X, 1.75, Z + 0.3]} t={2} vento={0} l={1} passo={0.36} /><Traco.Provider value={0.012}><Seg a={[X - 4, o.cy + 0.12, Z + o.cz]} b={[X + 0.9, o.cy, Z + o.cz]} r={0.03} c="#3a3560" /><Seg a={[X + 0.9, o.cy, Z + o.cz]} b={[X + 5, o.cy + 0.16, Z + o.cz]} r={0.03} c="#3a3560" /></Traco.Provider>
    {G.map(([d, x, cara], i) => <Bon key={i} d={d} at={noFio(d, X + x, o.cy, Z + o.cz, cara, i)} t={2} cam={cam.p} t0={0} seed={i + 3} q={1500} vida={0} semMola />)}
    <Bon d={HEROI} at={ele} t={2} cam={cam.p} t0={0} seed={1} q={2048} vida={0} semMola pes={[<PeNu key={0} d={HEROI} i={0} enc={0.5} />, <group key={1} scale={o.fk}><PeNu d={HEROI} i={1} abre={0.9} /></group>]} />
    <Traco.Provider value={0.009}><TenisCasa d={{ ...TEO, id: "tenis-capa" }} p={[X - 0.85, 0.14, Z + 0.95]} ry={0.9} s={1.5} ovos={0} /><Bola p={[X + 2.35, 0.27, Z + 0.35]} r={0.27} giro={[0.4, 0.6, 0.2]} /><Carta p={[X + 1.45, 0.19, Z + 0.95]} r={[-0.45, -0.3, 0.14]} s={0.95} /><GuardaChuva p={[X - 1.75, 0.42, Z + 0.1]} r={[1.0, 0.2, 0.5]} k={3} s={0.85} /></Traco.Provider></> }; };
/** 2ª ideia: ele já pisou. Sentado no meio da flor, tranquilo, a sola verde enorme na câmera; a cidade inteira grita pendurada logo acima */
const jaPisou = (o: { hx: number; fk: number; px: number; py: number; pz: number; cam: V3; l: V3; fov: number; cy: number }) => (): S3 => { const cam = { p: [X + o.cam[0], o.cam[1], Z + o.cam[2]] as V3, l: [X + o.l[0], o.l[1], Z + o.l[2]] as V3, fov: o.fov }, k = 1, cz = -0.75;
  const ele = () => ({ p: um(F.sagaz, { ag: 0, pit: -0.22, cp: 0.12, np: 0.14, ny: -0.3, gx: 0, gy: 0.05, f0: [0.2, 0.3, 0.75], f1: [0.05, 1.0, 0.8], p0: -1.0, p1: -1.4, t0: 0.12, t1: 0.05, m0: [0.55, -0.72, -0.45], m1: [0.55, -0.72, -0.45], h0: "aberta", h1: "aberta", sweat: 0, shk: 0, tu: 0.5 }), w: { pos: [X + o.hx, 0.13 - k * (HEROI.foot + HEROI.leg * 0.985), Z + 0.35] as V3, ry: 0.62, k, wf1: [[X + o.px, o.py, Z + o.pz], 1] } as World });
  const gente: [Quem, number][] = [[NoraE, -1.55], [AvoE, 0.55], [TEO, 1.3], [GilE, 2.05], [DUDA, 2.75]];
  return { cam, hora: 8.4, exp0: 1.12, sat: 0.36, foco: undefined, boke: 0.7, sombra: { p: [X + 0.6, 1, Z], r: 5 }, cidade: { mato: { em: [X, Z], clareira: [...CLAR1, [X + o.hx + 0.3, Z + 1.3, 1.25]] } }, nos: <><Domingo t={2} cama={false} escada={false} limpa={[[X + 0.4, Z + 1.7, 0.9]]} />
    <Traco.Provider value={0.012}><Seg a={[X - 4, o.cy + 0.12, Z + cz]} b={[X + 0.9, o.cy, Z + cz]} r={0.03} c="#3a3560" /><Seg a={[X + 0.9, o.cy, Z + cz]} b={[X + 5, o.cy + 0.16, Z + cz]} r={0.03} c="#3a3560" /></Traco.Provider>
    {gente.map(([d, x], i) => <Bon key={i} d={d} at={noFio(d, X + x, o.cy, Z + cz, F.grito, i, 1.05)} t={2} cam={cam.p} t0={0} seed={i + 3} q={1500} vida={0} semMola />)}
    <Bon d={HEROI} at={ele} t={2} cam={cam.p} t0={0} seed={1} q={2048} vida={0} semMola pes={[<PeNu key={0} d={HEROI} i={0} sola={1} enc={0.1} />, <group key={1} scale={o.fk}><PeNu d={HEROI} i={1} sola={1} abre={0.9} /></group>]} /></> }; };
const Q = [pe({ px: 0.4, py: 0.56, pz: 1.15, fk: 2.2, cam: [0.8, 0.62, 3.25], l: [0.8, 1.3, -0.4], fov: 47, cy: 2.5, cz: -0.6 }), pe({ px: 0.42, py: 0.8, pz: 1.2, fk: 2.2, cam: [0.72, 0.36, 3.25], l: [0.82, 1.5, -0.4], fov: 53, cy: 2.55, cz: -0.5 }), jaPisou({ hx: -0.3, fk: 2.3, px: 0.95, py: 0.62, pz: 0.95, cam: [0.62, 0.72, 3.6], l: [0.62, 1.14, -0.4], fov: 45, cy: 2.48 })];
export const N_CAPA3 = Q.length;
const PL: Plano3[] = Q.map((f, i) => ({ id: `capa${i}`, t0: i, f: f as (c: C3) => S3 }));
/** o quadro `i` é a ideia `i` */
export const CapaNova3: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme3 planos={PL} lista={lista ?? Q.map((_, i) => i + 0.5)} arte={2} />;
export const TODOS3 = PL.map((p) => ({ id: p.id, t0: p.t0, f: p.f }));
