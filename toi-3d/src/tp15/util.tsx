// O que as cenas do TP15 têm em comum: a cozinha de noite, a queda de braço e quem senta. Plano da direção: linha/tp15/direcao.md
import React from "react";
import * as THREE from "three";
import { F } from "../v4/atuar";
import { GEO, TM, Traco, desenho } from "../v4/malha";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import type { Def, PoseP, World } from "../v4/atuar";
import { REST, solve } from "../v4/atuar";
import { P0, SENTA, mundo, type At } from "../v4/util-l2";
import { PI, V3, mix, sm } from "../v4/num";
import { LuzCozinha } from "../pecas/cozinha/luz";
import { Cozinha } from "../pecas/cozinha/sala";
import { CadeiraCozinha, MesaNua } from "../pecas/cozinha/mesa";
import { TAMPO } from "../pecas/cozinha/planta";
import { P, superficie } from "../pecas/formas";
import { NaMao } from "../pecas/arte";
export { P0, SENTA, TAMPO, PI };
export type { At, V3, Cam, Ctx, Saida };

type O = Partial<Saida> & { alvo?: V3; cadeiras?: ("eu" | "vo" | "avo" | "lia" | "mae")[]; coz?: Partial<React.ComponentProps<typeof Cozinha>>; k?: number; /** 0 noite .. 1 manhã */ dia?: number; semMesa?: boolean };
/** o jantar: cozinha de noite, lustre aceso */
export const jantar = (c: Ctx, cam: Cam, nos: React.ReactNode, { alvo, cadeiras = ["avo", "lia"], coz, k = 1, dia = 0, semMesa, ...s }: O = {}): Saida => ({ arte: 2, vin: 0.3, ao: 0.25, cam, luz: <LuzCozinha alvo={alvo ?? cam.l} k={k} dia={dia} />, nos: <><Cozinha t={c.t} hora={19} dia={dia} semVapor {...coz} />{semMesa ? null : <MesaNua />}{(semMesa ? [] : cadeiras).map((q) => <CadeiraCozinha key={q} q={q} livros={q === "lia"} />)}{nos}</>, ...s }) as Saida;

/** A QUEDA DE BRAÇO, medida em `medir.tsx`: cotovelo no tampo, mão com mão, os dois inclinados para a mesa e de três quartos para a câmera (que fica em +z).
 *  `o` = ponto do tampo no meio dos dois; `cai` de −1 a 1: 1 deita no pano a mão de quem está à DIREITA da tela, −1 a de quem está à esquerda. Caem para a frente, na direção da câmera, e a de quem ganha fica por cima. */
export const QUEDA = { h: 0.28, x: 0.54, z: -0.32, ry: 0.5, pit: 0.3, al: 1.15 };
export const punho = (o: V3, cai: number): V3 => { const R = QUEDA.h - 0.045, a = Math.abs(cai) * 1.3, x = 0.5 * Math.sign(cai); return [o[0] + R * Math.sin(a) * x, o[1] + 0.045 + R * Math.cos(a), o[2] + R * Math.sin(a) * 0.87]; };
/** o corpo de quem joga: `lado` −1 = esquerda da tela (usa a mão 1), 1 = direita (usa a mão 0). `y` = raiz (altura do assento), `dx` afasta */
export const joga = (lado: 1 | -1, o: V3, cai: number, y: number, m: { dx?: number; dz?: number } = {}): World => { const q = punho(o, cai), dt = Math.sin(Math.abs(cai) * 1.3), cima = -lado * Math.sign(cai) * 0.042 * dt, alvo: [V3, number] = [[q[0] + lado * 0.034, q[1] + cima + 0.034 * dt, q[2]], 1], polo: V3 = [0, -1, 0.3]; return { pos: [o[0] + lado * (QUEDA.x + (m.dx ?? 0)), y, o[2] + QUEDA.z + (m.dz ?? 0)], ry: -lado * QUEDA.ry, ...(lado < 0 ? { w1: alvo, pl1: polo, al1: QUEDA.al } : { w0: alvo, pl0: polo, al0: QUEDA.al }) } as World; };
export const JOGA = (lado: 1 | -1): PoseP => ({ ...SENTA, pit: QUEDA.pit, [lado < 0 ? "h1" : "h0"]: "punho" });
/** a cara de quem faz força: boca fechada e torta, gota, topete em pé; sem dente em grade (gestora, 27/12). `k` 0..1 = quanto */
export const FORCA = (u: number, k = 1): PoseP => ({ ...F.determinado, o0: 0.62, o1: 0.44, la: 0.75, mc: -0.28, ms: 0.55, mw: 0.5, a0: -0.75, a1: -0.55, b0: -0.4, b1: -0.15, blush: 0.75 * k, sweat: 0.8 * k, sh: 0.45 * k, tu: -0.3 * k, np: -0.1, nr: 0.05 * k * Math.sin(u * 23), hx: 0.007 * k * Math.sin(u * 41) });
/** os dedos de um por cima da mão do outro, para as duas mãos não lerem como um punho só: quatro dedos de quem está à esquerda (`c1`) passam pela frente; o polegar de quem está à direita (`c2`) fecha por cima */
export const Aperto: React.FC<{ o: V3; cai: number; c1?: string; c2?: string; anel?: boolean; s?: number }> = ({ o, cai, c1 = "#ffece4", c2 = "#fff4ea", anel, s = 1 }) => { const q = punho(o, cai), d = new THREE.Vector3(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize(), Q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const f = s * (1 - sm(0.35, 0.6, Math.abs(cai))); if (f < 0.02) return null; // deitadas, a de quem ganha já fica por cima
  // `NaMao`: a pele e o contorno do boneco; peça solta sem isso sai como cenário (bege, com sombra e sem traço), e os dedos leem como pedrinhas
  return <NaMao><Traco.Provider value={0.0085 * s}><group position={[q[0], q[1], q[2]]} quaternion={Q} scale={f}><group position={[0, 0.03, 0.012]}>{[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.capo} c={c1} mk="skin" p={[0.018 - 0.005 * i, 0.044 - 0.0285 * i, 0.062 - 0.003 * Math.abs(i - 1.5)]} r={[0, 0.3, PI / 2 - 0.1 - 0.04 * i]} s={[0.034, 0.047 - 0.003 * i, 0.04]} />)}{anel ? <TM geo={GEO.tor} c="#ffc83a" p={[-0.012, 0.044 - 0.0285 * 2, 0.064]} r={[0, PI / 2 + 0.3, 0]} s={[0.046, 0.038, 0.06]} ol={0.6} /> : null}<TM geo={GEO.capo} c={c2} mk="skin" p={[-0.002, 0.082, 0.04]} r={[0.35, 0, 1.15]} s={[0.036, 0.044, 0.038]} /></group></group></Traco.Provider></NaMao>; };
const xadrez = (c: string) => desenho("tp15-xadrez" + c, 0.46, 0.3, 900, (g) => { g.fillStyle = "#fff8ec"; g.fillRect(-0.3, -0.2, 0.6, 0.4); g.fillStyle = c; g.globalAlpha = 0.55; for (let i = -6; i < 7; i++) { g.fillRect(i * 0.05, -0.2, 0.025, 0.4); g.fillRect(-0.3, i * 0.05, 0.6, 0.025); } g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 0.008; g.strokeRect(-0.222, -0.142, 0.444, 0.284); });
/** o pano de prato embaixo das mãos, xadrez como a cortina da pia */
export const Pano: React.FC<{ p: V3; ry?: number; c?: string }> = ({ p, ry = 0, c = "#d8344a" }) => <P geo={superficie("tp15-pano", (u, v) => { const x = (u - 0.5) * 0.46, z = (v - 0.5) * 0.3; return [x + 0.012 * Math.sin(v * 9), 0.006 + 0.004 * Math.sin(u * 17 + v * 5) + 0.004 * Math.cos(v * 13), z + 0.01 * Math.sin(u * 7)]; }, 48, 32, 0.004)} p={p} r={[0, ry, 0]} m="toalha" o={{ map: xadrez(c) }} />;
/** boneco no relógio do plano */
export const Eu: React.FC<{ d: Def; at: At; c: Ctx; cam: Cam; q?: number; seed?: number } & Record<string, any>> = ({ d, at, c, cam, q = 1300, seed = 1, ...r }) => <Vivo d={d} at={at} t={c.tt} t0={0} cam={cam.p} q={q} seed={seed} {...(r as any)} />;
/** onde está a mão `i` */
export const maoDe = (d: Def, s: { p: any; w: World }, i: 0 | 1, dy = 0): V3 => mundo(solve(d, s.p, s.w), i, dy);
export const junto = (...ps: PoseP[]) => P0(...ps);
/** de uma cara para a outra sem estalo: `w` 0..1 (use `sm(t0, t0 + 0.2, u)`), o que faltar num dos lados vem de `base` (no duelo, `FORCA(u)`), senão do repouso. Troca seca com `k > 0.9 ? A : B` o conferidor `caras.tsx` pega. */
export const muda = (w: number, A: PoseP, B: PoseP, base: PoseP = {}): PoseP => { const r: any = {}, a = A as any, b = B as any, z = { ...REST, ...base } as any; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] ?? z[k], y = b[k] ?? z[k]; r[k] = typeof x === "number" && typeof y === "number" ? mix(x, y, w) : Array.isArray(x) && Array.isArray(y) ? x.map((v, i) => mix(v, y[i], w)) : w < 0.5 ? x : y; if (r[k] === undefined) delete r[k]; } return r; };
