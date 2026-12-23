// DUAS PATAS NOS OUVIDOS DE ALGUÉM: onde fica o ouvido de cada um e como pôr a mão de outro lá. Usado em 15, 16 e 17.
import React from "react";
import * as THREE from "three";
import { Def, Pose, World, naCabeca, solve } from "../v4/atuar";
import { V3 } from "../v4/num";
import { Bicho, BichoP, Especie } from "./bichos";
import { cabeca } from "./cabeca";
import { S_REAL } from "./corre";
import { Quase, QuaseP } from "./quase";
import type { S } from "./util4";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const giraY = ([x, y, z]: V3, r: number): V3 => [x * Math.cos(r) + z * Math.sin(r), y, -x * Math.sin(r) + z * Math.cos(r)];
/** ponto do mundo nas coordenadas de um bicho em `p`, virado para `ry`, no tamanho `s` */
export const dentro = (p: V3, ry: number, s: number, w: V3): V3 => { const q = giraY([w[0] - p[0], w[1] - p[1], w[2] - p[2]], -ry); return [q[0] / s, q[1] / s, q[2] / s]; };
export const fora = (p: V3, ry: number, s: number, l: V3): V3 => add(p, giraY([l[0] * s, l[1] * s, l[2] * s], ry));
/** os dois ouvidos de uma pessoa: [o da direita dela (−x), o da esquerda (+x)] */
export const ouvidosDe = (d: Def, s: S, o: V3 = [0.53, 0.0, 0.1]): [V3, V3] => { const j = solve(d, s.p, s.w); return [naCabeca(d, j, [-o[0], o[1], o[2]]), naCabeca(d, j, [o[0], o[1], o[2]])]; };
export const cabecaEm = (d: Def, s: S): V3 => { const j = solve(d, s.p, s.w), v = j.head.clone().applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** empurra a pessoa até a cabeça dela cair em `alvo` */
export const comCabecaEm = (d: Def, p: Pose, w: World, alvo: V3): S => { const h = cabecaEm(d, { p, w }), q = w.pos as V3; return { p, w: { ...w, pos: [q[0] + alvo[0] - h[0], q[1] + alvo[1] - h[1], q[2] + alvo[2] - h[2]] } }; };
/** centro da cabeça de um bicho sentado, nas coordenadas dele */
export const cabB = (e: Especie): V3 => [0, 0.92 * e.corpo.s[1] + 0.36 * (e.kc ?? 1), 0.05];
/** ouvidos de um bicho sentado, no mundo */
export const ouvidosB = (e: Especie, p: V3, ry: number, s: number): [V3, V3] => { const C = cabeca(e.cab), h = cabB(e), k = e.kc ?? 1; return ([-1, 1] as const).map((q) => { const u = C.sup(q * Math.min(1.35, e.ore.az + 0.35), Math.min(0.5, e.ore.el * 0.5), 0.05).p; return fora(p, ry, s, [u[0] * k, h[1] + u[1] * k, h[2] + (u[2] + 0.04) * k]); }) as [V3, V3]; };
/** ouvidos do Quase sentado (as orelhas são de pano: a mão aperta em cima delas) */
export const ouvidosQ = (p: V3, ry: number, s: number, cabP: V3 = [0, 0, 0]): [V3, V3] => ([-1, 1] as const).map((k) => fora(p, ry, s, [k * 0.56, 1.28 + cabP[1], 0.12 + cabP[2]])) as [V3, V3];
/** o Quase atrás de uma pessoa, com as duas patas nos ouvidos dela. `k` 0 = braços abertos .. 1 = tapado */
export const QS = 0.6;
export const QuaseTapa: React.FC<{ d: Def; at: S; t: number; k?: number; s?: number; atras?: number; alto?: number } & Omit<Partial<QuaseP>, "p" | "ry" | "s" | "t" | "maos">> = ({ d, at, t, k = 1, s = QS, atras = 0.33, alto = 0.4, ...o }) => { const H = cabecaEm(d, at), ry = at.w.ry ?? 0, p = lugarQ(d, at, s, atras, alto), [a, b] = ouvidosDe(d, at, [0.53 + 0.5 * (1 - k), 0.02 + 0.35 * (1 - k), 0.12 + 0.3 * (1 - k)]); void H; return <Quase t={t} s={s} p={p} ry={ry} maos={[dentro(p, ry, s, a), dentro(p, ry, s, b)]} {...o} />; };
export const lugarQ = (d: Def, at: S, s = QS, atras = 0.33, alto = 0.4): V3 => { const H = cabecaEm(d, at), ry = at.w.ry ?? 0; return [H[0] - Math.sin(ry) * atras, H[1] + alto - 1.24 * s, H[2] - Math.cos(ry) * atras]; };
/** bicho sentado com as patas nos ouvidos de quem está em `alvos` */
export const BichoTapa: React.FC<Omit<BichoP, "maos" | "p"> & { p: V3; alvos: [V3, V3]; k?: number }> = ({ alvos, p, ry = 0, s = 1, k = 1, ...o }) => { const m = alvos.map((a, i) => { const l = dentro(p, ry, s, a), r: V3 = [(i ? 1 : -1) * 0.17, 0.09, 0.4]; return [r[0] + (l[0] - r[0]) * k, r[1] + (l[1] - r[1]) * k + 0.35 * Math.sin(k * Math.PI), r[2] + (l[2] - r[2]) * k] as V3; }) as [V3, V3]; return <Bicho p={p} ry={ry} s={s} maos={m} {...o} />; };
export const SB: Record<string, number> = { vaca: S_REAL.vaca, cavalo: S_REAL.cavalo, gato: 0.5, rato: 0.3, capi: 0.66 };
void THREE;
