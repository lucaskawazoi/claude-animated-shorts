// VOO 1, trecho 0 a 11,5 s · o pico em topete, o ninho, o trem por dentro, a garganta, o lago e a pegada. A ÚLTIMA parada é fronteira com o vizinho: não mude tempo, lugar nem olhar dela.
// As paradas do trem são em coordenadas do CARRO (`c(i, t, [x, y, z])`: x para a frente, y acima do trilho, z > 0 lado da montanha, z < 0 lado do vale); mudou a velocidade do trem, a câmera acompanha.
import { V3, sm } from "../../v4/num";
import type { Deixa, Parada } from "../direcao";
import { CORREDOR, NINHO } from "../lugares/serra";
import { ESPIA_BEBE as D, levaTrem, noCarro } from "../lugares/serra-coisas";
// Duas espiadas: o bebê (3,70 a 4,86) e a mangueira do quintal (9,46 a 10,60). `D` = o que a primeira empurrou no relógio.
/** a garganta do rio em ritmo de olhar: 0,14 s entre paradas (era 0,09, 130 m/s). `G` = tudo o que as duas coisas empurraram */
const PASSO = 0.14, G = D + (PASSO - 0.09) * (CORREDOR.length - 2);
const n = (x: number, y: number, z: number): V3 => [NINHO[0] + x, NINHO[1] + y, NINHO[2] + z];
const c = (t: number, em: [number, V3], olha: [number, V3], fov?: number, nota?: string): Parada => ({ t, em: noCarro(em[0], t, em[1]), olha: noCarro(olha[0], t, olha[1]), fov, nota });
/** entre 2,1 e 5,4 s a câmera viaja com o trem: o borrão só conta o que ela anda a mais que ele */
export const LEVA = (a: number, b: number): V3 => { const k = sm(2.1, 2.4, b) * sm(4.35 + D, 4.1 + D, b), v = levaTrem(a, b); return [v[0] * k, v[1] * k, v[2] * k]; };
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
  c(3.6, [1, [0.7, 2.13, 0.2]], [1, [2.1, 1.98, -0.24]], 54),
  // parada em relação ao vagão, que faz curva: uma parada a cada 0,1 s para a câmera não escorregar do banco
  ...Array.from({ length: 12 }, (_, i): Parada => { const u = i / 11; return c(3.7 + 1.16 * u, [1, [0.86 + 0.08 * u, 2.08 - 0.02 * u, 0.16 - 0.02 * u]], [1, [2.1, 1.975, -0.25 + 0.01 * u]], 50, "espia: o bebê"); }),
  c(3.8 + D, [1, [2.02, 2.17, 1.2]], [0, [-1.6, 2.1, 1.6]], 60, "sai pela outra"),
  c(3.98 + D, [0, [-4.5, 2.4, 3.0]], [0, [-1.1, 2.3, 2.0]], 56, "o maquinista apita"),
  c(4.18 + D, [0, [-0.4, 2.9, 4.0]], [0, [7, 1.0, 3.6]]),
  { t: 4.38 + D, em: [-164.5, 44.4, -406], olha: [-184, 34, -374], fov: 64 },
  { t: 4.58 + D, em: [-178, 36.8, -384], olha: [-193, 27, -350], fov: 64, nota: "larga o trem e mergulha na garganta" },
  ...CORREDOR.slice(1).map((em, j): Parada => { const i = j + 1; return { t: 4.76 + D + PASSO * j, em, olha: i < CORREDOR.length - 2 ? [CORREDOR[i + 2][0], CORREDOR[i + 2][1], CORREDOR[i + 2][2]] : [-208, 0.8, -176], fov: i < 11 ? 64 : 60, foco: 14 }; }),
  { t: 6.1 + G, em: [-205.6, 1.25, -200.5], olha: [-207, 0.7, -176], fov: 60 },
  { t: 6.28 + G, em: [-201.2, 0.5, -187.5], olha: [-197.5, 0.3, -170], nota: "a boca do túnel, rente à água" },
  { t: 6.56 + G, em: [-191.5, 0.12, -176.5], olha: [-181.5, 0.1, -164.5], fov: 56, nota: "os patos mergulham" },
  { t: 6.82 + G, em: [-181.2, 0.35, -165.2], olha: [-173, 1.0, -149.5] },
  { t: 7.05 + G, em: [-170.4, 1.0, -154.8], olha: [-165.8, 1.4, -145.6], nota: "bom-dia, cisne" },
  { t: 7.25 + G, em: [-169.7, 1.2, -147], olha: [-168.6, 1.4, -135.5] },
  { t: 7.45 + G, em: [-171.4, 1.8, -138], olha: [-174.6, 1.2, -128.6], nota: "Dorry e Brogy" },
  { t: 7.66 + G, em: [-175.6, 4.1, -130.6], olha: [-182.6, 1.2, -118], nota: "por cima do varal" },
  { t: 7.86 + G, em: [-181.6, 3.1, -118.6], olha: [-187.4, 1.3, -105.5], fov: 54 },
  { t: 8.04 + G, em: [-186.3, 1.65, -108.6], olha: [-188.7, 1.2, -101], fov: 48 },
  { t: 8.13 + G, em: [-187.75, 1.36, -105.3], olha: [-188.75, 1.18, -101], fov: 45 },
  { t: 8.22 + G, em: [-188.05, 1.3, -104.55], olha: [-188.7, 1.16, -101], fov: 45, nota: "espia: a mangueira pisada" },
  { t: 9.36 + G, em: [-188.15, 1.28, -104.3], olha: [-188.72, 1.16, -101], fov: 45, nota: "espia: a mangueira pisada" },
  { t: 9.5 + G, em: [-187.9, 2.3, -107], olha: [-189.4, 1.0, -101.4], fov: 50 },
  { t: 9.78 + G, em: [-188.2, 6.8, -111.8], olha: [-193.6, 0, -106.4], fov: 52 },
  { t: 10.06 + G, em: [-187.9, 9.2, -114.0], olha: [-194.2, 0, -106.6], fov: 50, nota: "a pegada, do alto" },
  { t: 10.66 + G, em: [-186.2, 9.6, -114.4], olha: [-193.4, 0, -106.2], fov: 49, nota: "espia curta: a pegada do gigante, com corda de museu e fila" },
  { t: 11.2 + G, em: [-179.4, 4.4, -104.4], olha: [-175.6, 1.9, -96], fov: 54, nota: "desce pela linha da pipa" },
  { t: 11.46 + G, em: [-177.5, 2.2, -99.9], olha: [-175.5, 1.62, -95.6], fov: 48, foco: 4.7, nota: "espia curta: a pipa levanta a menina" },
  { t: 11.98 + G, em: [-177.2, 2.05, -99.2], olha: [-175.45, 1.7, -95.6], fov: 47 },
  { t: 12.2 + G, em: [-173.7, 2.9, -96.2], olha: [-167.4, 2.2, -84], fov: 50 },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
  { quem: "gaviao", faz: "desvia", quando: { t: -0.14 }, dura: 0.7 },
  { quem: "gaviao-queda", faz: "acompanha", quando: { t: 0.98 }, dura: 1.1 },
  { quem: "ninho", faz: "treme", quando: { dist: 16 }, dura: 0.6 },
  { quem: "trem", faz: "apita", quando: { t: 1.55 }, dura: 0.9 },
  { quem: "leitor-trem", faz: "acorda", quando: { dist: 7, de: 2.2 }, dura: 0.6 },
  { quem: "crianca-trem", faz: "careta", quando: { dist: 20, de: 2.4 }, dura: 0.6 },
  { quem: "bebe-trem", faz: "encara", quando: { t: 4.18 }, dura: 1.0 },
  { quem: "maquinista", faz: "apita", quando: { t: 3.66 + D }, dura: 0.8 },
  { quem: "gaviao-guia", faz: "guia", quando: { t: 4.02 + D }, dura: 1.2 },
  { quem: "rebanho-serra", faz: "pula", quando: { t: 4.32 + D }, dura: 0.7 },
  { quem: "castor-serra", faz: "bate", quando: { dist: 17, de: 4.4 + D }, dura: 0.4 },
  { quem: "urso-serra", faz: "erra", quando: { dist: 24, de: 4.4 + D }, dura: 0.5 },
  { quem: "moleiro-serra", faz: "espirra", quando: { dist: 24, de: 4.4 + D }, dura: 0.5 },
  { quem: "coruja-serra", faz: "abre", quando: { dist: 26, de: 4.4 + D }, dura: 0.5 },
  { quem: "passaros", faz: "voam", quando: { dist: 34, de: 4 + D }, dura: 0.7 },
  { quem: "pescador-lago", faz: "roda", quando: { dist: 36, de: 4 + D }, dura: 0.8 },
  { quem: "barraca", faz: "abre", quando: { dist: 34, de: 4 + D }, dura: 0.8 },
  { quem: "tunel", faz: "sopra", quando: { dist: 36, de: 5 + D }, dura: 0.6 },
  { quem: "patos-lago", faz: "mergulham", quando: { dist: 15, de: 5.5 + D }, dura: 0.9 },
  { quem: "cisnes", faz: "cumprimentam", quando: { dist: 17, de: 6 + D }, dura: 0.9 },
  { quem: "dona-pedalinho", faz: "acena", quando: { dist: 24, de: 6 + D }, dura: 0.9 },
  { quem: "dorry", faz: "discorda", quando: { dist: 18, de: 6 + D }, dura: 0.8 },
  { quem: "brogy", faz: "discorda", quando: { dist: 17.4, de: 6 + D }, atraso: 0.04, dura: 0.8 },
  { quem: "pegada", faz: "pisca", quando: { t: 9.7 + G }, dura: 1.0 },
  { quem: "vendedor-lago", faz: "espanta", quando: { t: 7.74 + G }, dura: 0.7 },
  { quem: "galinhas-lago", faz: "fogem", quando: { t: 8.0 + G }, dura: 0.7 },
  { quem: "mangueira-lago", faz: "esguicha", quando: { t: 8.8 + G }, dura: 1.1 },
  { quem: "fila-lago", faz: "vira", quando: { t: 9.62 + G }, dura: 0.6 },
  { quem: "muro-lago", faz: "abaixa", quando: { t: 9.86 + G }, dura: 0.6 },
  { quem: "crianca-pipa", faz: "puxada", quando: { t: 11.26 + G }, dura: 0.8 },
];
