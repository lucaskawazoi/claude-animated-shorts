// Coisas do TP12 que ainda não são peça: carrinho de mão (dublê: a peça é da ff5507df), pedaços soltos de cidade, a pilha dele correndo com o carrinho.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, ease, mix, rnd } from "../v4/num";
import { corre } from "../v4/cena-util";
import type { Obra } from "../cidade/obra";
import { Onde, Repete } from "../cidade/malhas";
import { casinha2, predio2 } from "../pecas/rua/fachada";
import { banca, caixaCorreio, posteNovo, semaforo } from "../pecas/rua/mobilia";
import { carroParado } from "../pecas/rua/veiculo";
import { Caixa, Cano, P, superficie } from "../pecas/formas";
import { TapeteQ } from "../pecas/quarto/chao";
import { GEO } from "../v4/malha";

const cacamba = superficie("carr12-cacamba", (u, w) => { const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), q = (v: number) => Math.sign(v) * Math.abs(v) ** 0.55, k = w < 0.5 ? mix(0.72, 1, w * 2) : mix(1, 0.7, (w - 0.5) * 2), y = w < 0.5 ? w * 0.56 : (1 - w) * 0.56 + 0.02 * (w - 0.5) * 2; return [q(c) * 0.36 * k, y, q(s) * 0.52 * k - 0.05 * y]; }, 48, 12, 0.008);
/** carrinho de mão. Zero no chão, no meio da caçamba; a roda aponta para −z, os cabos para +z (mãos em `CABO`). `lev` 0 parado .. 1 erguido */
export const CABO: [V3, V3] = [[-0.27, 0.5, 0.98], [0.27, 0.5, 0.98]];
export const Carrinho: React.FC<{ p?: V3; ry?: number; lev?: number; anda?: number; tapete?: boolean; children?: React.ReactNode }> = ({ p = [0, 0, 0], ry = 0, lev = 0, anda = 0, tapete = true, children }) => (<group position={p} rotation={[0, ry, 0]}><group position={[0, 0.17, -0.66]} rotation={[-0.2 * lev, 0, 0]}><group position={[0, -0.17, 0.66]}>
  <P geo={cacamba} p={[0, 0.27, 0]} m="metalPintado" c="#e8623a" o={{ lado: THREE.DoubleSide, gasto: 0.9 }} />
  {[-1, 1].map((k) => <React.Fragment key={k}><Cano pts={[[k * 0.05, 0.17, -0.66], [k * 0.2, 0.25, -0.2], [k * 0.26, 0.34, 0.5], [k * 0.27, 0.5, 1.02]]} d={0.035} m="madeira" c="#c98a4a" /><Cano pts={[[k * 0.22, 0.29, 0.3], [k * 0.26, 0.01, 0.42]]} reto d={0.03} m="ferro" c="#5a5670" /><Caixa p={[k * 0.27, 0.5, 0.98]} s={[0.045, 0.045, 0.14]} rd={0.02} m="borracha" c="#3a3350" /></React.Fragment>)}
  <group position={[0, 0.17, -0.66]} rotation={[-anda / 0.17, 0, 0]}><P geo={GEO.cyl} r={[0, 0, PI / 2]} s={[0.34, 0.08, 0.34]} m="borracha" c="#3a3350" /><P geo={GEO.cyl} r={[0, 0, PI / 2]} s={[0.17, 0.1, 0.17]} m="metalPintado" c="#ffd35a" /><Caixa s={[0.11, 0.04, 0.24]} rd={0.01} m="metalPintado" c="#ffd35a" /></group>
  {tapete ? <group position={[0, 0.42, 0]} scale={[0.29, 0.4, 0.42]}><TapeteQ /></group> : null}{children}</group></group></group>);
/** ele empurrando o carrinho que está em `z` (carrinho virado para −z): corpo, giro e mãos nos cabos */
export const empurra = (t: number, z: number, x = 0, vel = 13): { p: any[]; w: any } => ({ p: [corre(t * vel, 1)], w: { pos: [x, 0, z + 1.32] as V3, ry: PI, w0: [[x + CABO[0][0], 0.6, z + CABO[0][2]], 1], w1: [[x + CABO[1][0], 0.6, z + CABO[1][2]], 1] } });

/** o que o gigante carrega e solta: [nome, desenho, largura] */
export const PEDACO: Record<string, (o: Obra) => void> = {
  padaria: (o) => predio2(o, 8, 7, 2, "#ffb27a", 3.2, { loja: true }), acougue: (o) => predio2(o, 7, 7, 1, "#ff8f8f", 8.4, { loja: true }), predioA: (o) => predio2(o, 9, 8, 4, "#ffd58a", 1.7), predioB: (o) => predio2(o, 8, 8, 3, "#9fd8ff", 5.1), predioC: (o) => predio2(o, 9, 8, 5, "#ffb0c8", 7.7),
  casaA: (o) => casinha2(o, 6, 6, 2, "#fff0c9", 2.2), casaB: (o) => casinha2(o, 6, 6, 1, "#c9e8ff", 4.9), poste: (o) => posteNovo(o), carro: (o) => carroParado(o, "#e8453b", 2), carroB: (o) => carroParado(o, "#2f7df0", 5), banca: (o) => banca(o), correio: (o) => caixaCorreio(o), semaforo: (o) => semaforo(o) };
export const Pedaco: React.FC<{ k: string; onde: Onde[]; sombra?: boolean }> = ({ k, onde, sombra }) => <Repete nome={`tp12-${k}`} f={PEDACO[k]} n={onde.length} onde={(i) => onde[i]} sombra={sombra} />;
/** uma coisa que cai do céu e pousa com peso: some antes de `t0`, toca o chão em `t0 + d`, afunda e volta */
export const cai = (t: number, t0: number, p: V3, o: { d?: number; h?: number; ry?: number; torto?: number; k?: number; sem?: number } = {}): Onde => { const { d = 0.9, h = 40, ry = 0, torto = 1, k = 1, sem = p[0] * 3.7 + p[2] } = o, u = cl((t - t0) / d), dep = Math.max(0, t - t0 - d), a = 1 - u; if (t < t0 - 0.02) return null; const q = 0.16 * Math.exp(-dep * 7) * Math.sin(dep * 24); return { p: [p[0], p[1] + h * (1 - ease("in", u)) + (u >= 1 ? 0.9 * Math.max(0, q) : 0), p[2]], ry: ry + torto * a * (rnd(sem) - 0.5) * 3, rx: torto * a * (rnd(sem + 2) - 0.5) * 1.6, rz: torto * a * (rnd(sem + 5) - 0.5) * 1.6, k }; };
