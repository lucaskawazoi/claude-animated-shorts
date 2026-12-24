// A PLANTA da companhia do ar (TP9): medidas que a sala, as peças e o filme dividem. Metros, chão 0, fundo (os guichês) em −z, porta de vidro em +x.
import type { V3 } from "../../v4/num";
export const SALA = { x: 3.6, z: 2.6, teto: 3.5 } as const;
/** tampo do balcão: o herói põe o queixo, a Lia precisa do degrau */
export const BALCAO = { y: 0.98, z: -2.6 + 0.21, fundo: 0.44, x: 3.1 } as const;
/** centro de cada guichê; vão de 0,92 com arco; `boca` = altura livre para a mão */
export const GUICHE = { x: [-2.05, 0, 2.05], vao: 0.92, reto: 1.72, boca: 0.24 } as const;
export const DEGRAU = { p: [0, 0, -1.93] as V3, y: 0.22 } as const;
export const PORTA = { p: [3.6, 0, 0.55] as V3, l: 1.16, h: 2.28 } as const;
/** onde senta quem espera: (x, z, giro) de cada lugar */
export const ESPERA: [number, number, number][] = [-0.62, 0, 0.62].flatMap((k) => [[-1.75 + k, 0.53, Math.PI], [-1.75 + k, 1.11, 0], [0.75 + k, 0.53, Math.PI], [0.75 + k, 1.11, 0]] as [number, number, number][]);
/** o mostrador da cidade inteira, em cima do guichê do meio */
export const GRANDE: V3 = [0, 2.78, -2.6];
