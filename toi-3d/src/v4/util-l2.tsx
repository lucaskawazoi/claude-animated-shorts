// Lote 2 · ferramentas dos planos da cozinha (cenas 5, 19, 20, 21): mundo, mão no mundo, pneu que quica, mesa posta
import React from "react";
import * as THREE from "three";
import { Def, P, Pose, PoseP, World, seq, solve } from "./cena-util";
import { PI, V3, cl, nrm3 } from "./num";
import { Cam, Ctx, Vivo } from "./palco";
import { HEROI } from "./elenco";
import { MESA } from "./lugar-cozinha";
import { CaixaCereal, Jarra, Tigela, Torrada } from "./coisas-l2";

/** pose parada completa */
export const P0 = (...ps: PoseP[]): Pose => seq(1, [[0, P(...ps)]]);
export type At = (u: number) => { p: Pose; w: World };
export const both = (m: V3, h: any = "aberta"): PoseP => ({ m0: m, m1: m, h0: h, h1: h });
export const W = (x: number, z: number, ry = 0, k?: number, y = 0): World => ({ pos: [x, y, z], ry, k });
export type J = ReturnType<typeof solve>;
/** ponto da mão no mundo */
export const mundo = (j: J, i: number, dy = 0): V3 => { const T = j.wri[i].clone().sub(j.elb[i]).normalize(), q = j.wri[i].clone().addScaledVector(T, 0.1 + dy).applyMatrix4(j.root); return [q.x, q.y, q.z]; };
/** relógio do filme para quem fala (a boca segue a voz do Johnny em tempo absoluto) */
export const fala = (at: At, c: Ctx, diz?: [number, number]) => ({ at: (T: number) => at(T - (c.t - c.tt)), t: c.t, t0: c.t - c.tt, diz });
export const qY = (d: V3) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...nrm3(d)));
/** altura do pneu: cai de H em T s, chega em t = 0 e quica com perda e */
export const quica = (t: number, H = 0.09, T = 0.17, e = 0.5) => { const g = (2 * H) / (T * T); if (t < 0) return Math.max(0, H - 0.5 * g * Math.max(0, t + T) ** 2); let v = g * T * e; while (v > 0.01 && t > (2 * v) / g) { t -= (2 * v) / g; v *= e; } return v > 0.01 ? Math.max(0, v * t - 0.5 * g * t * t) : 0; };
export const TL: V3 = [-0.5, MESA, -0.2], TH: V3 = [-0.02, MESA, -0.2], TA: V3 = [0.45, MESA, -0.2];
export const JOGOS: V3[] = [[-0.5, 0, -0.16], [-0.02, 0, -0.16], [0.45, 0, -0.16]], CADS: [number, number, number, string?][] = [[-0.5, -0.85, 0], [0.5, -0.95, 0], [-1.35, 0, 1.57], [1.35, 0, -1.57]];
export const SENTA: PoseP = { f0: [0.02, 0.48, 0.5], f1: [0.02, 0.48, 0.5] };
/** Lia sentada: raiz para o assento da cadeira */
export const YS = 0.115;
/** a mesa posta: três tigelas (amarela da Lia, verde-água dele, vermelha da avó), caixa, jarra e torrada */
export const Posta: React.FC<{ leite?: V3; aneis?: V3; sem?: string; seed?: number; ondasA?: number[]; t?: number; semAneisA?: number[] }> = ({ leite = [0, 0, 0], aneis = [0, 0, 0], sem = "", ondasA, t, semAneisA }) => (<>
  <Tigela p={TL} c="#ffc83a" leite={leite[0]} aneis={aneis[0]} seed={3} t={t} />{sem.includes("h") ? null : <Tigela p={TH} c="#1fb7a4" leite={leite[1]} aneis={aneis[1]} seed={5} t={t} />}<Tigela p={TA} c="#e8483f" leite={leite[2]} aneis={aneis[2]} seed={8} t={t} ondas={ondasA} semAneis={semAneisA} />
  {sem.includes("c") ? null : <CaixaCereal p={[0.2, MESA + 0.12, -0.3]} r={[0, -0.25, 0]} />}{sem.includes("j") ? null : <Jarra p={[0.74, MESA, -0.3]} />}{sem.includes("t") ? null : <Torrada p={[-0.28, MESA + 0.0085, -0.12]} r={[-PI / 2, 0, 0.4]} />}</>);
/** cabeça e olhos virados para um ponto do mundo, para quem está em [x, z] virado para ry (y = altura da cabeça) */
export const olha = (x: number, z: number, ry: number, y: number, alvo: V3, f = 1): PoseP => { const dx = alvo[0] - x, dz = alvo[2] - z; let a = Math.atan2(dx, dz) - ry; a = Math.atan2(Math.sin(a), Math.cos(a)); const e = Math.atan2(alvo[1] - y, Math.hypot(dx, dz)); return { ny: cl(a * 0.62, -0.95, 0.95) * f, gx: cl(a * 0.9, -0.85, 0.85) * f, np: cl(-e * 0.6, -0.4, 0.45) * f, gy: cl(e * 1.1, -0.8, 0.8) * f }; };
/** boneco parado de fundo: base + mudanças, olhando para um ponto que muda com o tempo */
export const parado = (d: Def, x: number, z: number, ry: number, base: PoseP[], muda: [number, PoseP | PoseP[], number?, string?][] = [], alvo?: (u: number) => V3, y = 0): At => (u) => { const p = seq(u, [[0, [...base]], ...muda] as any); return { p: alvo ? P0(p as any, olha(x, z, ry, y + d.k * 1.75, alvo(u))) : p, w: W(x, z, ry, undefined, y) }; };
/** ponto do mundo a partir de quem está em [x, z] virado para ry: o = [para o lado 1, altura, para a frente] em metros */
export const loc = (x: number, z: number, ry: number, o: V3): V3 => [x + o[0] * Math.cos(ry) + o[2] * Math.sin(ry), o[1], z - o[0] * Math.sin(ry) + o[2] * Math.cos(ry)];
/** herói de 2 cm em cima da mesa: escala, lugar e boneco */
export const kH = 0.0094;
export const H = (x: number, z: number, ry = 0, y = 0, k = kH): World => W(x, z, ry, k, MESA + 0.0006 + y);
export const Heroi: React.FC<Omit<React.ComponentProps<typeof Vivo>, "d" | "t" | "t0" | "cam"> & { c: Ctx; cam: Cam; d?: Def }> = ({ c, cam, d = HEROI, ...r }) => <Vivo q={900} seed={1} {...(r as any)} d={d} t={c.tt} t0={0} cam={cam.p} />;
