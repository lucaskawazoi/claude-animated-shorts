// VOO 2 e VOO 3 · O PASSEIO: os dois lados da corrida pelos telhados. VOO 2 (tarde): toca o sinal, a câmera sai pela janela da sala, pátio, campo, rio, roda-gigante, prefeitura, estação, rua de casa, bombeiros, e pega o herói no pé do muro.
// VOO 3 (anoitece): sai do rosto dele no alto da ponte, acha a lanterna embaixo, a janela da Duda, a do menino, e recua até a cidade inteira acesa com o topete de pedra contra a lua.
// As três peças são filmes separados colados sem corte: a última parada do VOO 2 e a primeira do VOO 3 são a câmera da CORRIDA nos segundos 0 e 9,4 (`ferramentas/olho.ts`).
import type { Folha } from "../direcao";
import { BASE3 } from "./corrida";
import { J } from "./passeio";
export const VOO2: Folha = { nome: "voo2", dur: J.fim, base: 60, desloca: { "passeio-oeste": J.atraso[1] }, molha: 0, horas: [[0, 15.4], [J.fim / 3, 15.8], [(2 * J.fim) / 3, 16.2], [J.fim, 16.6]], exp: [[0, 1.2], [1.2, 1.2], [2, 1]], mao: [[0, 0.3], [3, 0.7], [J.fim, 0.5]],
  rota: J.rota, deixas: J.deixas, leva: J.leva };
export const VOO3: Folha = { nome: "voo3", dur: 22, base: BASE3, molha: 0.3, horas: [[0, 16.6], [2.2, 17.6], [6, 18.6], [10, 19.4], [22, 20.4]], exp: [[0, 1], [4, 1.15], [22, 1.25]], mao: [[0, 0.3], [22, 0.3]],
  rota: [
    { t: 0, em: [27.55, 11.35, -2.31], olha: [26.63, 10.95, 0], fov: 50, nota: "ele olha para onde o parafuso caiu" },
    { t: 1.4, em: [27.9, 11.2, -2.8], olha: [26.5, 10.7, 0], fov: 48 },
    { t: 2.4, em: [25, 6, -9], olha: [10, 1, -4], fov: 58, nota: "cai atrás do parafuso; acendem as lâmpadas" },
    { t: 3.6, em: [2, -1.2, -10], olha: [-12, 4.5, -3], fov: 58 },
    { t: 4.6, em: [-10.6, 4.2, -5.6], olha: [-14.45, 5.2, -1.9], fov: 48 },
    { t: 6.2, em: [-11.3, 4.4, -5.2], olha: [-14.45, 5.2, -1.9], fov: 44, nota: "ESPIADA: a mãe e a lanterna" },
    { t: 7.4, em: [10, 9, -16], olha: [44, 11.6, -33], fov: 58 },
    { t: 8.6, em: [35.5, 12, -31.4], olha: "janela-da-duda", fov: 50 },
    { t: 10.0, em: [37.2, 11.9, -32], olha: "janela-da-duda", fov: 44, nota: "ESPIADA: a Duda conta a luzinha" },
    { t: 11.4, em: [36, 24, 20], olha: [180, 26, 80], fov: 58 },
    { t: 13.4, em: [150, 28, 74], olha: "janela-do-menino", fov: 46 },
    { t: 15.4, em: [194, 26.6, 82], olha: "janela-do-menino", fov: 40, nota: "ESPIADA: a janela longe" },
    { t: 17.6, em: [110, 46, 170], olha: [0, 10, 0], fov: 54 },
    { t: 20, em: [10, 62, 262], olha: [0, 44, -200], fov: 50, nota: "a cidade inteira acesa" },
    { t: 22, em: [0, 66, 300], olha: [0, 56, -300], fov: 46, pousa: 0.2, nota: "o topete de pedra contra a lua" },
  ],
  deixas: [{ quem: "mae", faz: "olha", quando: { t: 5.2 } }] };
