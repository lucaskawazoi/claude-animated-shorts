// VOO 2, trecho E (0 a 16,8 s no relógio dele) · toca o sinal: janela da sala, pátio, torre, campo, rio, roda-gigante. A PRIMEIRA e a ÚLTIMA parada são fronteira: não mude lugar, olhar nem lente delas.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
    { t: 0, em: [139.25, 0.86, -50.05], olha: [138.2, 1.48, -52.79], fov: 40, foco: 1.35, nota: "ele na carteira: toca o sinal" },
    { t: 1.1, em: [138.6, 1.5, -50.4], olha: [138.1, 1.75, -54], fov: 46 },
    { t: 1.5, em: [138, 1.85, -52.2], olha: [140, 1.7, -60], fov: 58, nota: "sai pela janela" },
    { t: 2.3, em: [142.5, 1.3, -60.5], olha: [150, 1.1, -68], fov: 56, nota: "pátio" },
    { t: 3.6, em: [145.2, 1.2, -63.2], olha: [150.6, 1.0, -68.4], fov: 50, nota: "ESPIADA: o pátio na saída" },
    { t: 4.7, em: [159, 9, -73], olha: [154, 14, -46], fov: 60 },
    { t: 5.4, em: [157, 22, -40], olha: [140, 12, 4], fov: 62, nota: "por cima da torre" },
    { t: 6.1, em: [136, 31, 12], olha: [108, 4, 78], fov: 62 },
    { t: 6.8, em: [122, 20, 52], olha: [103, 1, 96], fov: 62 },
    { t: 7.5, em: [112, 1.9, 92], olha: [97, 0.8, 107], fov: 60, nota: "rente à grama" },
    { t: 8.3, em: [92, 1.0, 105], olha: [72, 1.2, 108], fov: 56, nota: "no meio do jogo" },
    { t: 9, em: [75.6, 1.15, 107.6], olha: [70.6, 1.15, 108.4], fov: 46 },
    { t: 10.9, em: [74.5, 1.15, 107.8], olha: [70.6, 1.1, 108.6], fov: 46, nota: "ESPIADA: o goleiro" },
    { t: 11.5, em: [66, 1.9, 105], olha: [40, -1, 96], fov: 60, nota: "por dentro da rede" },
    { t: 11.85, em: [46, 2.2, 95], olha: [10, -1, 82], fov: 62 },
    { t: 12.35, em: [24, -1.7, 87], olha: [-8, -1.0, 76], fov: 64, nota: "rente ao rio" },
    { t: 13.4, em: [-24, 0.4, 72], olha: [-60, 14, 60], fov: 62 },
    { t: 14.4, em: [-46, 20, 66], olha: [-64, 23, 56], fov: 56, nota: "sobe com a roda" },
    { t: 15.8, em: [-55, 23.6, 62.5], olha: "gato", fov: 44, nota: "ESPIADA: o gato dorme na cabine" },
    { t: 16.8, em: [-60, 21, 40], olha: [-56, 9, -10], fov: 62, nota: "a dona do gato, lá embaixo" },
];
export const DEIXAS: Deixa[] = [{ quem: "goleiro", faz: "distrai", quando: { t: 9.05 }, dura: 1.7 }, { quem: "gato", faz: "acorda", quando: { dist: 12 } }];
