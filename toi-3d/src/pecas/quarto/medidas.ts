// A PLANTA ÚNICA do quarto dos irmãos (5,4 × 3,8 × 2,7 m, aberto na frente, z = +). Todas as peças nascem destas medidas: é nelas que a mão, o pé e a câmera dos filmes se encaixam.
import type { V3 } from "../../v4/num";
export type HoraQ = "noite" | "madruga" | "manha" | "tarde";
/** largura, fundo, altura, z da parede do fundo */
export const S6 = { w: 5.4, d: 3.8, h: 2.7, z: -1.9 };
/** cama DELE (esquerda, cabeceira em −x, pés altos): centro no chão, topo do colchão, comprimento, largura */
export const CE = { p: [-1.5, 0, -1.28] as V3, y: 0.66, L: 2.05, W: 1.0 };
/** cama da LIA (direita, embaixo da janela, cabeceira em +x) */
export const CLI = { p: [1.42, 0, -1.3] as V3, y: 0.52, L: 1.72, W: 0.86 };
/** janela: centro e vão (duas folhas que abrem para dentro) */
export const JN = { x: 1.35, y: 1.68, w: 1.9, h: 1.2 };
/** pé do vaso, em cima da mesinha */
export const MV: V3 = [0.06, 0.62, -1.52];
/** porta, na parede esquerda: z do centro, vão */
export const PT = { z: 0.78, w: 0.9, h: 2.06 };
/** lustre, no teto · tapete, no chão (raio 1) */
export const LU: V3 = [-0.1, 2.7, 0.25];
export const TAP: V3 = [0.1, 0, 0.62];
/** colchão do berço (o berço fica no lugar da cama da Lia no ano em que ela nasceu) */
export const BY = 0.46;
