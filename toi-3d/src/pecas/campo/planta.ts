// O CAMPO DE FUTEBOL da cidade · planta (metros, zero no meio do gramado, y 0 = grama). Mesmas medidas do campo da cidade (`cidade/lugares/soltos.tsx`): 54 × 32, gols em x = ±27.
import type { V3 } from "../../v4/num";
/** meio comprimento (x) e meia largura (z) do gramado, na linha */
export const W = 27, D = 16;
/** o gol: largura em z, altura, fundo da rede. Poste de 0,14 de diâmetro. Boca virada para o meio */
export const GOL = { w: 4.4, h: 2.3, fundo: 1.2, d: 0.14 };
/** alambrado: a 2,2 m da linha; portão de 2 m no meio do lado +z (por onde a mãe olha) */
export const ALAMBRADO = { x: W + 2.2, z: D + 2.2, h: 1.1, portao: [0, D + 2.2] as [number, number] };
/** arquibancadas de dia de final: degrau de 0,42 de altura por 0,75 de fundo, lugar a cada 0,55. `n` = degraus. A principal fica em −z, com a cabine em cima, no meio */
export const DEGRAU = { h: 0.42, f: 0.75, lugar: 0.55, y0: 0.35 };
export type Lance = { nome: "principal" | "frente" | "golE" | "golD"; /** meio do primeiro degrau, no chão */ p: V3; /** giro: o público olha para +z do lance */ ry: number; w: number; n: number };
export const LANCES: Lance[] = [
  { nome: "principal", p: [0, 0, -(D + 4.4)], ry: 0, w: 48, n: 10 },
  { nome: "frente", p: [0, 0, D + 4.4], ry: Math.PI, w: 44, n: 8 },
  { nome: "golE", p: [-(W + 5.4), 0, 0], ry: Math.PI / 2, w: 24, n: 6 },
  { nome: "golD", p: [W + 5.4, 0, 0], ry: -Math.PI / 2, w: 24, n: 6 },
];
/** lugar (degrau i, cadeira j) no mundo: onde o quadril senta. 0..1 em `u` ao longo do lance também serve */
export const lugar = (l: Lance, i: number, j: number): { p: V3; ry: number } => { const x = -l.w / 2 + (j + 0.5) * DEGRAU.lugar, y = DEGRAU.y0 + i * DEGRAU.h, z = -i * DEGRAU.f, c = Math.cos(l.ry), s = Math.sin(l.ry); return { p: [l.p[0] + x * c + z * s, l.p[1] + y, l.p[2] - x * s + z * c], ry: l.ry }; };
export const porDegrau = (l: Lance) => Math.floor(l.w / DEGRAU.lugar);
/** ≈ 2.170 lugares */
export const LUGARES = LANCES.reduce((s, l) => s + l.n * porDegrau(l), 0);
/** cabine de narração do Teo: em cima da arquibancada principal. Chão da cabine, janela virada para o campo (+z), 3,2 × 2,2 m por dentro, 2,2 de altura */
export const CABINE = { p: [0, 5.2, -(D + 4.4 + 8.4)] as V3, w: 3.2, f: 2.2, h: 2.2, janela: { w: 2.6, y0: 0.85, y1: 1.75 } };
/** quatro postes de refletor, 11 m */
export const POSTES: V3[] = [[-W - 1, 0, -D - 1.6], [W + 1, 0, -D - 1.6], [-W - 1, 0, D + 1.6], [W + 1, 0, D + 1.6]];
/** banco de reservas (lado +z, à esquerda do portão) e placar (atrás do gol da direita, em cima) */
export const BANCO: V3 = [-8, 0, D + 1.4], PLACAR: V3 = [W + 11, 5.6, -6];
