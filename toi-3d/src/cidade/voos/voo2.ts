// VOO 2 e VOO 3 · O PASSEIO: os dois lados da corrida pelos telhados. VOO 2 (tarde): toca o sinal, a câmera sai pela janela da sala, pátio, campo, rio, roda-gigante, prefeitura, estação, rua de casa, bombeiros, e pega o herói no pé do muro.
// VOO 3 (anoitece): sai do rosto dele no alto da ponte, acha a lanterna embaixo, a janela da Duda, a do menino, e recua até a cidade inteira acesa com o topete de pedra contra a lua.
// As três peças são filmes separados colados sem corte: a última parada do VOO 2 e a primeira do VOO 3 são a câmera da CORRIDA nos segundos 0 e 9,4 (`ferramentas/olho.ts`).
import type { Folha } from "../direcao";
import { BASE3 } from "./corrida";
import { J } from "./passeio";
import { espia } from "./v2a";
export const VOO2: Folha = { nome: "voo2", dur: J.fim, base: 60, desloca: { "passeio-oeste": J.atraso[1] }, molha: 0, horas: [[0, 15.4], [J.fim / 3, 15.8], [(2 * J.fim) / 3, 16.2], [J.fim, 16.6]], exp: [[0, 1.2], [1.2, 1.2], [2, 1]], mao: [[0, 0.3], [3, 0.7], [J.fim, 0.5]],
  rota: J.rota, deixas: J.deixas, leva: J.leva };
/** a lanterna de uma pessoa vira a cidade acesa: a mãe procura, a Duda vê, o menino duvida, e a câmera se afasta enquanto as janelas acendem (`acesa`). Para em 20,4 h: às 20h30 troca o trânsito. */
export const VOO3: Folha = { nome: "voo3", dur: 28.4, base: BASE3, molha: 0.3, /* a lua desce até atrás do topete */ sol: [[19.7, -124, 40], [23, -88.4, 9.6], [99, -88.4, 9.6]], horas: [[0, 16.6], [2.2, 17.6], [5, 18.6], [9, 19.3], [13, 19.8], [18, 20.1], [28.4, 20.4]], acesa: [[0, 0.3], [6, 0.5], [19, 0.6], [25, 0.95]], exp: [[0, 1], [4, 1.15], [28.4, 1.25]], mao: [[0, 0.3], [28.4, 0.3]],
  rota: [
    { t: 0, em: [27.55, 11.27, -2.67], olha: [26.63, 10.87, -0.36], fov: 50, nota: "ele olha para onde o parafuso caiu" },
    { t: 1.4, em: [27.9, 11.13, -3.1], olha: [26.5, 10.63, -0.36], fov: 48 },
    { t: 2.4, em: [25, 6, -9], olha: [10, 1, -4], fov: 58, nota: "cai atrás do parafuso; acendem as lâmpadas" },
    { t: 3.6, em: [2, -1.2, -10], olha: [-12, 4.5, -3], fov: 58 },
    { t: 4.3, em: [-12.5, 0.9, -9.6], olha: [-14.4, 5, -2.2], fov: 52, nota: "passa por baixo dela" },
    ...espia(4.9, 6.7, [-17.5, 3.68, -4.32], [-17.05, 4.0, -3.88], [-14.3, 5.36, -2.1], [-14.35, 5.38, -2.02], 43, "ESPIADA: a mãe e a lanterna"),
    { t: 7.9, em: [12, 9, -20], olha: [44, 11.6, -36], fov: 58 },
    ...espia(9.00, 10.90, [39.5, 11.9, -37.3], [40.2, 11.75, -37.6], [44.6, 11.3, -38.7], [44.6, 11.25, -38.7], 42, "ESPIADA: a Duda vê a luzinha e risca mais um dia"),
    { t: 11.7, em: [37, 18, -4], olha: [54, 16.4, 34], fov: 56 },
    ...espia(12.40, 13.90, [51.2, 16.5, 37.1], [51.7, 16.42, 36.85], [57, 16.1, 34.8], [57, 16.1, 34.8], 52, "ESPIADA: o coro ensaia de janela aberta"),
    { t: 14.5, em: [47.6, 22.6, 48], olha: [84, 4, 96], fov: 58 },
    { t: 15.3, em: [70, 13, 84], olha: [98, 1, 108], fov: 60, nota: "o jogo da noite, com refletor" },
    { t: 16.1, em: [95, 4.4, 100], olha: [122, 4, 110], fov: 60, nota: "por dentro do jogo" },
    { t: 17, em: [150, 19, 100], olha: "janela-do-menino", fov: 50 },
    ...espia(17.90, 19.70, [202.9, 27.05, 83.2], [203.6, 26.95, 83.5], [209, 26.6, 84.1], [209, 26.6, 84.1], 38, "ESPIADA: o menino da única janela que duvida"),
    { t: 20.8, em: [180, 31, 104], olha: [208, 26, 84], fov: 46 },
    { t: 22.7, em: [98, 50, 190], olha: [10, 14, 0], fov: 54, nota: "as janelas acendem uma por uma" },
    { t: 25.3, em: [14, 64, 262], olha: [6, 62, -200], fov: 44, nota: "a cidade inteira acesa" },
    { t: 28.4, em: [0, 66, 296], olha: [14, 74, -300], fov: 31, pousa: 0.25, nota: "o topete de pedra contra a lua" },
  ],
  deixas: [{ quem: "barqueiro", faz: "agarra", quando: { t: 1.7 } }, { quem: "peixes", faz: "saltam", quando: { t: 2.5 } }, { quem: "gaivota-mae", faz: "rouba", quando: { t: 3.9 } }, { quem: "mae", faz: "olha", quando: { t: 5.3 } }, { quem: "janela-da-duda", faz: "ve", quando: { t: 9.25 } }, { quem: "coro", faz: "canta", quando: { t: 12.65 }, dura: 1.3 }, { quem: "pintor", faz: "perde", quando: { t: 13.4 } }, { quem: "carrinho-campo", faz: "desliza", quando: { t: 15 } }, { quem: "torcida", faz: "ola", quando: { t: 15.3 } }, { quem: "camisa-nove", faz: "vento", quando: { t: 15.7 } }, { quem: "janela-do-menino", faz: "duvida", quando: { t: 18 }, dura: 1.8 }] };
