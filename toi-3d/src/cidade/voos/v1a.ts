// VOO 1, trecho 0 a 8,5 s · o pico em topete, o ninho, o trem por dentro, a garganta, o lago e a pegada. A ÚLTIMA parada é fronteira com o vizinho: não mude tempo, lugar nem olhar dela.
// As paradas do trem são em coordenadas do CARRO (`c(i, t, [x, y, z])`: x para a frente, y acima do trilho, z > 0 lado da montanha, z < 0 lado do vale); mudou a velocidade do trem, a câmera acompanha.
import { V3, sm } from "../../v4/num";
import type { Deixa, Parada } from "../direcao";
import { CORREDOR, NINHO } from "../lugares/serra";
import { levaTrem, noCarro } from "../lugares/serra-coisas";
const n = (x: number, y: number, z: number): V3 => [NINHO[0] + x, NINHO[1] + y, NINHO[2] + z];
const c = (t: number, em: [number, V3], olha: [number, V3], fov?: number, nota?: string): Parada => ({ t, em: noCarro(em[0], t, em[1]), olha: noCarro(olha[0], t, olha[1]), fov, nota });
/** entre 2,1 e 4,2 s a câmera viaja com o trem: o borrão só conta o que ela anda a mais que ele */
export const LEVA = (a: number, b: number): V3 => { const k = sm(2.1, 2.4, b) * sm(4.35, 4.1, b), v = levaTrem(a, b); return [v[0] * k, v[1] * k, v[2] * k]; };
export const ROTA: Parada[] = [
  { t: 0, em: [96, 214, -660], olha: [-15, 154, -418], fov: 52, nota: "o topete de pedra contra o amanhecer" },
  { t: 0.35, em: [72, 200, -606], olha: [-2, 150, -450] },
  { t: 0.68, em: n(13, 9, -17), olha: n(-3, -3, 6), fov: 54 },
  { t: 0.92, em: n(6.0, 3.3, -4.6), olha: n(-0.6, -1.4, 2.4), nota: "freia e espia o ninho" },
  { t: 1.12, em: n(10.2, -6, 4.6), olha: [4, 96, -492], fov: 60, nota: "cai pela curva, com o gavião" },
  { t: 1.42, em: [26, 124, -522], olha: [-1, 56, -474] },
  { t: 1.66, em: [10.5, 91.5, -500], olha: [-4, 50, -462], fov: 62 },
  { t: 1.88, em: [-2.0, 59.5, -475], olha: [-28, 55, -443], fov: 64, nota: "por dentro do arco: o trem passa por cima, o rio despenca" },
  { t: 2.06, em: [-10, 61.5, -458.6], olha: [-36, 65, -446] },
  c(2.24, [9, [-7.6, 3.2, -4.4]], [9, [1.2, 2.0, -2.6]], 60),
  c(2.4, [9, [-3.0, 2.35, -3.0]], [9, [1.2, 2.0, -1.5]], 58, "quem lê e dorme em pé"),
  c(2.52, [9, [0.9, 2.3, -2.75]], [8, [0.4, 2.1, -1.2]]),
  c(2.76, [5, [-0.6, 2.3, -2.7]], [4, [0, 2.1, -1.2]]),
  c(2.92, [2, [-5.0, 2.3, -2.85]], [2, [0.6, 2.1, -1.5]], 54),
  c(3.13, [2, [-1.5, 2.3, -2.75]], [2, [1.4, 2.15, -1.4]], 54, "a careta na janela"),
  c(3.27, [1, [-4.2, 2.2, -2.3]], [1, [0.6, 2.1, -0.5]]),
  c(3.41, [1, [-2.02, 2.17, -1.2]], [1, [2.2, 2.0, -0.3]], 62, "entra pela janela"),
  c(3.62, [1, [0.3, 2.2, 0.24]], [1, [2.7, 2.05, 0.1]], 62, "o bebê encara"),
  c(3.8, [1, [2.02, 2.17, 1.2]], [0, [-1.6, 2.1, 1.6]], 60, "sai pela outra"),
  c(3.98, [0, [-4.5, 2.4, 3.0]], [0, [-1.1, 2.3, 2.0]], 56, "o maquinista apita"),
  c(4.18, [0, [-0.4, 2.9, 4.0]], [0, [7, 1.0, 3.6]]),
  { t: 4.38, em: [-164.5, 44.4, -406], olha: [-184, 34, -374], fov: 64 },
  { t: 4.58, em: [-178, 36.8, -384], olha: [-193, 27, -350], fov: 64, nota: "larga o trem e mergulha na garganta" },
  ...CORREDOR.slice(1).map((em, j): Parada => { const i = j + 1; return { t: 4.76 + 0.09 * j, em, olha: i < CORREDOR.length - 2 ? [CORREDOR[i + 2][0], CORREDOR[i + 2][1], CORREDOR[i + 2][2]] : [-208, 0.8, -176], fov: i < 11 ? 64 : 60, foco: 14 }; }),
  { t: 6.1, em: [-205.6, 1.25, -200.5], olha: [-207, 0.7, -176], fov: 60 },
  { t: 6.28, em: [-201.2, 0.5, -187.5], olha: [-197.5, 0.3, -170], nota: "a boca do túnel, rente à água" },
  { t: 6.56, em: [-191.5, 0.12, -176.5], olha: [-181.5, 0.1, -164.5], fov: 56, nota: "os patos mergulham" },
  { t: 6.82, em: [-181.2, 0.35, -165.2], olha: [-173, 1.0, -149.5] },
  { t: 7.05, em: [-170.4, 1.0, -154.8], olha: [-165.8, 1.4, -145.6], nota: "bom-dia, cisne" },
  { t: 7.25, em: [-169.7, 1.2, -147], olha: [-168.6, 1.4, -135.5] },
  { t: 7.45, em: [-171.4, 1.8, -138], olha: [-174.6, 1.2, -128.6], nota: "Dorry e Brogy" },
  { t: 7.66, em: [-175.4, 4.8, -131], olha: [-182.5, 1.2, -120] },
  { t: 7.9, em: [-182, 9.6, -122.4], olha: [-192.6, 0, -110.6], fov: 52, nota: "a pegada, do alto" },
  { t: 8.16, em: [-188.9, 8.9, -114.4], olha: [-195.5, 0, -107.4], fov: 52, nota: "a pegada, do alto" },
  { t: 8.5, em: [-184, 9, -114], olha: [-190, 0, -100], nota: "a pegada, do alto" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
  { quem: "gaviao", faz: "desvia", quando: { t: -0.14 }, dura: 0.7 },
  { quem: "gaviao-queda", faz: "acompanha", quando: { t: 0.98 }, dura: 1.1 },
  { quem: "ninho", faz: "treme", quando: { dist: 16 }, dura: 0.6 },
  { quem: "trem", faz: "apita", quando: { t: 1.55 }, dura: 0.9 },
  { quem: "leitor-trem", faz: "acorda", quando: { dist: 7, de: 2.2 }, dura: 0.6 },
  { quem: "crianca-trem", faz: "careta", quando: { dist: 20, de: 2.4 }, dura: 0.6 },
  { quem: "bebe-trem", faz: "encara", quando: { dist: 5.5, de: 2.6 }, dura: 0.7 },
  { quem: "maquinista", faz: "apita", quando: { dist: 5.2, de: 3 }, dura: 0.8 },
  { quem: "gaviao-guia", faz: "guia", quando: { t: 4.02 }, dura: 1.2 },
  { quem: "passaros", faz: "voam", quando: { dist: 34, de: 4 }, dura: 0.7 },
  { quem: "pescador-lago", faz: "roda", quando: { dist: 36, de: 4 }, dura: 0.8 },
  { quem: "barraca", faz: "abre", quando: { dist: 34, de: 4 }, dura: 0.8 },
  { quem: "tunel", faz: "sopra", quando: { dist: 36, de: 5 }, dura: 0.6 },
  { quem: "patos-lago", faz: "mergulham", quando: { dist: 15, de: 5.5 }, dura: 0.9 },
  { quem: "cisnes", faz: "cumprimentam", quando: { dist: 17, de: 6 }, dura: 0.9 },
  { quem: "dona-pedalinho", faz: "acena", quando: { dist: 24, de: 6 }, dura: 0.9 },
  { quem: "dorry", faz: "discorda", quando: { dist: 18, de: 6 }, dura: 0.8 },
  { quem: "brogy", faz: "discorda", quando: { dist: 17.4, de: 6 }, atraso: 0.04, dura: 0.8 },
  { quem: "pegada", faz: "pisca", quando: { dist: 24, de: 7.4 }, dura: 1.0 },
  { quem: "crianca-pipa", faz: "puxada", quando: { dist: 24, de: 8.4 }, dura: 0.8 },
];
