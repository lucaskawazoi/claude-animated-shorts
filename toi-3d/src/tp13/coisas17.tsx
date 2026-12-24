// O que as cenas 16 (a descida) e 17 (a serra desce) têm em comum: a encosta de frente para a cidade, os trezentos e doze morros, o ar deles na cidade, os lenços e os rios de pelo nas ruas.
import React from "react";
import * as THREE from "three";
import { Cam } from "../v4/palco";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { mundo } from "../v4/util-l2";
import { solve } from "../v4/cena-util";
import type { Def } from "../v4/cena-util";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { alto } from "../cidade/terreno";
import { chaoEm } from "../pecas/rua/serra";
import { arbusto } from "../cidade/lugares/casa-coisas";
import { Peca } from "../cidade/lugares/rio-coisas";
import { P, superficie } from "../pecas/formas";
import { Bicho, Bosque, Matilha, UV, noLombo } from "./coisas13";
import { Fig, Um, atDe } from "./coisas04";
import type { Plano13 } from "./util";

// ---------------- a encosta
/** uma clareira na serra, com a cidade inteira lá embaixo: +z desce para a cidade, −z sobe. O zero é o chão do meio */
const X0 = 224, Z0 = -364, G = -0.6, Y0 = alto(X0, Z0), C = Math.cos(G), S = Math.sin(G);
export const SERRA = ancora([X0, Y0, Z0], G), NA_SERRA: Partial<Plano13> = { cidade: true, hora: 7.5, lugar: SERRA, sem: ["transito", "passeio"] };
/** a altura do chão DESENHADO (a malha tem célula de 7 m): pela conta, o pé entrava até 0,31 na grama */
export const ch = (x: number, z: number) => chaoEm(X0 + x * C + z * S, Z0 - x * S + z * C)[0] - Y0;
export const no = (x: number, z: number, dy = 0): V3 => [x, ch(x, z) + dy + 0.05, z] /* na ladeira, a ponta do pé entrava 5 cm */;
/** quanto o chão desce para a frente (rad): quem anda ladeira abaixo pende para trás */
export const LADEIRA = Math.atan(-(ch(0, 6) - ch(0, -6)) / 12);
/** o sol das sete e meia nos bichos repetidos, que têm um ar só deles (o do vale) */
export const ArCao: React.FC<{ k?: number; nevoa?: number }> = ({ k = 0.5, nevoa = 0.1 }) => { UV.uMist.value.set("#dfeefc"); UV.uMistD.value = nevoa; UV.uMistH.value = 60; UV.uSolD.value.set(0.94, 0.28, 0.2).normalize(); UV.uSolC.value.set("#ffdf9e"); UV.uSolK.value = k; return null; };
const MOITAS: [number, number, number, number][] = Array.from({ length: 34 }, (_, i) => [(rnd(i * 3.1) < 0.5 ? -1 : 1) * (1.9 + 9 * rnd(i * 5.7) ** 1.5), mix(-16, 16, rnd(i * 2.3)), 0.35 + 0.5 * rnd(i * 7.7), i % 3]);
/** moitas floridas dos dois lados da trilha */
export const Trilha: React.FC = () => <>{MOITAS.map(([x, z, s, n], i) => <Peca key={i} nome={`tp13-moita-serra${n}`} f={(o) => arbusto(o, 0, 0, 1, ["#4fae52", "#5fbf5a", "#46a84e"][n], ["#ffd23f", "#ffffff", "#ff9ab8"][n])} p={no(x, z, -0.05)} s={s} />)}</>;
export const naSerra = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ arte: 2, cam, faixa: 5, boke: 1, ar: 0.55, sombra: { p: cam.l, r: 9 }, nos: <><ArCao /><Trilha />{nos}</>, ...o });

// ---------------- os trezentos e doze
export type Morro16 = Bicho & { arv: number };
/** a encosta de cima cheia, sem encostar um no outro; maiores lá no alto */
export const M312: Morro16[] = (() => { const L: Morro16[] = []; for (let i = 0; i < 14000 && L.length < 312; i++) { const z = mix(-31, -235, rnd(i * 1.37 + 2) ** 1.25), x = (rnd(i * 2.71 + 5) - 0.5) * 2 * (16 + 0.62 * -z), s = 4.6 + 2.6 * rnd(i * 4.1) + 0.018 * -z; if (L.some((b) => Math.hypot(b.p[0] - x, b.p[2] - z) < (b.s + s) * 1.02)) continue; L.push({ p: no(x, z, -0.1), s, ry: (rnd(i * 9.7) - 0.5) * 2.2, c: Math.floor(rnd(i * 4.9) * 14), seed: rnd(i * 3.3), arv: 0.85 + 0.45 * rnd(i * 6.1) }); } return L; })();
/** todos eles, com a arvorezinha em cima; `vida(i, b)` muda cada um, `null` tira */
export const Trezentos: React.FC<{ t: number; cam: V3; vida?: (i: number, b: Morro16) => Partial<Bicho> | null; semArvore?: boolean; pelo?: number }> = ({ t, cam, vida, semArvore, pelo = 0.8 }) => { const L: Morro16[] = []; M312.forEach((b, i) => { const v = vida ? vida(i, b) : {}; if (v) L.push({ ...b, pose: 0, ...v }); }); return <><Matilha L={L} t={t} cam={cam} pelo={pelo} />{semArvore ? null : <Bosque L={L.map((b) => noLombo(b, t, b.arv))} t={t} cam={cam} />}</>; };

/** vista da cidade: a serra do norte coberta de cachorro, com árvore em cima, descendo a `v` m/s. Em coordenada do mundo */
const NORTE: Morro16[] = (() => { const L: Morro16[] = []; for (let i = 0; i < 12000 && L.length < 170; i++) { const x = mix(-230, 120, rnd(i * 1.37 + 2)), z = mix(-205, -420, rnd(i * 2.71 + 5)), h = alto(x, z), s = 10 + 6 * rnd(i * 4.1); if (h < 9 || L.some((b) => Math.hypot(b.p[0] - x, b.p[2] - z) < (b.s + s) * 0.9)) continue; L.push({ p: [x, h, z], s, ry: 0.5 * (rnd(i * 9.7) - 0.5), c: Math.floor(rnd(i * 4.9) * 14), seed: rnd(i * 3.3), arv: 0.9 + 0.4 * rnd(i * 6.1) }); } return L; })();
export const Serrao: React.FC<{ t: number; tt: number; cam: V3; v?: number }> = ({ t, tt, cam, v = 11 }) => { const L = NORTE.map((b, i): Morro16 => { const z = b.p[2] + v * tt * (0.8 + 0.4 * (b.seed ?? 0)), h = tt * 7 + i * 1.9; return { ...b, p: [b.p[0], alto(b.p[0], z) + 0.16 * b.s * Math.abs(Math.sin(h)), z], pose: 1, passo: 0.9, abana: 0.8, pit: 0.1 * Math.sin(h * 2) }; }); return <><Matilha L={L} t={t} cam={cam} pelo={0.7} /><Bosque L={L.map((b) => noLombo(b, t, b.arv))} t={t} cam={cam} perto={300} /></>; };

// ---------------- rios de pelo
/** cachorros correndo por um caminho: `n` deles, `v` m/s, espalhados em `larg` metros */
export const Rio: React.FC<{ via: V3[]; t: number; tt: number; cam: V3; n: number; v?: number; larg?: number; s?: [number, number]; /** quanto do caminho a frente da onda já andou em tt 0 (m) */ de?: number; seed?: number; arv?: boolean; solto?: boolean }> = ({ via, t, tt, cam, n, v = 13, larg = 3, s = [2.6, 1.6], de = 0, seed = 0, arv, solto }) => {
  const seg = via.slice(1).map((b, i) => Math.hypot(b[0] - via[i][0], b[2] - via[i][2])), W = seg.reduce((a, b) => a + b, 0), L: Bicho[] = [];
  for (let i = 0; i < n; i++) { const r = (k: number) => rnd((i + seed * 97) * k + 1.7), tam = s[0] + s[1] * r(3.3); let d = de + v * tt * (0.94 + 0.12 * r(5.1)) - i * tam * 0.62; if (d < 0 || (d > W && !solto)) continue; d = Math.min(d, W); let k = 0; while (k < seg.length - 1 && d > seg[k]) d -= seg[k++]; const a = via[k], b = via[k + 1], u = d / seg[k], dx = (b[0] - a[0]) / seg[k], dz = (b[2] - a[2]) / seg[k], l = (r(7.9) - 0.5) * larg + 0.3 * Math.sin(tt * 2 + i), h = tt * 9 + i * 1.7;
    L.push({ p: [mix(a[0], b[0], u) - dz * l, mix(a[1], b[1], u) + 0.12 * tam * Math.abs(Math.sin(h)), mix(a[2], b[2], u) + dx * l], ry: Math.atan2(dx, dz) + 0.15 * Math.sin(tt * 1.7 + i), s: tam, c: Math.floor(r(2.9) * 14), seed: r(1.3), pose: 1, passo: 1, abana: 0.7, pit: 0.09 * Math.sin(h * 2) }); }
  return <><Matilha L={L} t={t} cam={cam} pelo={0.7} />{arv ? <Bosque L={L.filter((_, i) => i % 3 === 0).map((b) => noLombo(b, t, 0.8))} t={t} cam={cam} /> : null}</>; };

// ---------------- lenço
/** um lenço branco pendurado pela ponta, que balança. `p` = a mão */
export const Lenco: React.FC<{ p: V3; ry?: number; s?: number; t: number; vento?: number }> = ({ p, ry = 0, s = 0.3, t, vento = 0.5 }) => { const q = Math.floor((((t * 1.6) % 1) + 1) * 10) % 10; return <group position={p} rotation={[0, ry, 0.9 * Math.sin(t * 10) * vento * 0.35]} scale={s}><P geo={superficie(`tp13-lenco${q}`, (u, v) => { const f = (q / 10) * PI * 2, w = v * (u - 0.5) * 1.1, o = 0.13 * v * Math.sin(v * 5 - f) + 0.05 * v * Math.sin(u * 9 + f); return [w + 0.18 * v * Math.sin(f + v * 2), -v * (0.95 - 0.12 * Math.abs(u - 0.5)), o]; }, 24, 24, 0)} m="algodao" c="#ffffff" o={{ lado: THREE.DoubleSide }} /></group>; };
/** alguém com o lenço na mão `i` (0 ou 1) */
export const ComLenco: React.FC<{ f: Fig; def?: Def; i?: number; t: number; cam: V3; seed?: number; s?: number }> = ({ f, def, i = 1, t, cam, seed = 0, s = 0.3 }) => { const q = atDe(f)(t), j = solve(def ?? (f.d as Def), q.p, q.w), m = mundo(j, i, 0.03); return <><Um f={f} t={t} cam={cam} i={seed} /><Lenco p={m} ry={(q.w.ry ?? 0) + 0.3} t={t + seed * 0.37} s={s} /></>; };
void cl; void sm;
