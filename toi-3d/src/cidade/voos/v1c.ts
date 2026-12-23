// VOO 1, trecho 17 a 23 s · a avenida entre dois ônibus, a Lia, a ponte por baixo, o teatro, a avenida leste. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude tempo, lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
import type { Deixa, Parada } from "../direcao";
import { V3, sm } from "../../v4/num";
/** enquanto a câmera anda junto do ônibus da Lia (6 m/s, subindo a rampa), quem borra é o mundo de fora */
export const LEVA = (a: number, b: number): V3 => { const t = (a + b) / 2, w = sm(17.44, 17.6, t) * (1 - sm(17.98, 18.16, t)); return [6 * (b - a) * w, 0.696 * (b - a) * w, 0]; };
export const ROTA: Parada[] = [
  { t: 17.0, em: [-60, 6.2, -2.8], olha: [-20, 10, -2.8], nota: "entre dois ônibus" },
  { t: 17.32, em: [-53.4, 10.4, -2.6], olha: [-42.5, 7.6, -2.4], fov: 56, nota: "salta e vê os tetos amassados" },
  { t: 17.62, em: [-47.4, 7.8, -1.5], olha: [-43.6, 7.25, -1.0], fov: 52, nota: "freia: a Lia desenha no vidro" },
  { t: 17.88, em: [-45.3, 7.4, -1.7], olha: [-43.7, 7.3, -1.05], nota: "a Lia gruda o rosto" },
  { t: 18.1, em: [-40.4, 7.9, -2.8], olha: [-33, 8.3, -2.7], fov: 60, nota: "espremida entre os dois" },
  { t: 18.3, em: [-34.4, 9.1, -3.8], olha: [-24, 7.4, -6.8], nota: "solta por cima do guarda-corpo" },
  { t: 18.52, em: [-29.8, 8.3, -9.4], olha: [-15, 1.6, -16.2], fov: 58 },
  { t: 18.9, em: [-23.4, 0.4, -11.8], olha: [-13, 2.6, -7.4], nota: "mergulho: a luzinha embaixo" },
  { t: 19.2, em: [-18.8, 1.6, -5.8], olha: [-14.4, 5.0, -2.1], fov: 48, nota: "ela apaga a lanterna" },
  { t: 19.68, em: [-16.7, 3.9, -3.6], olha: [-14.45, 5.25, -1.7], fov: 44, nota: "segura: a mãe" },
  { t: 19.92, em: [-11.6, 1.7, 1.0], olha: [2, 1.2, 12], fov: 54 },
  { t: 20.24, em: [1.6, -0.9, 11.8], olha: [20, 2.6, 23], fov: 58, nota: "rente à água" },
  { t: 20.6, em: [21.6, 1.5, 24.4], olha: [49, 6.2, 39], nota: "o teatro inteiro" },
  { t: 20.8, em: [31.4, 4.2, 30.2], olha: [48, 11.4, 40], nota: "a moça e o velhinho; o balde" },
  { t: 21.04, em: [39.2, 11.8, 35.4], olha: [51.5, 15.4, 39.4], fov: 54 },
  { t: 21.3, em: [45.4, 16.0, 37.8], olha: [56, 16.2, 38.2], nota: "as seis notas" },
  { t: 21.58, em: [51.8, 16.4, 36.8], olha: [57, 16.1, 34.8], fov: 58, nota: "por dentro do ensaio" },
  { t: 21.84, em: [56.4, 15.7, 32.2], olha: [66, 13.6, 22.7], nota: "sai pela parede que falta" },
  { t: 22.22, em: [66.8, 11.2, 23.8], olha: [84, 5.4, 14.0], fov: 54, nota: "embaixo da estrela" },
  { t: 22.62, em: [79.2, 6.5, 16.6], olha: [100, 3.4, 5.5], nota: "os balões" },
  { t: 23.0, em: [92, 6, 12], olha: [140, 2, -16], fov: 52, nota: "avenida leste" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
  { quem: "boleira", faz: "salva", quando: { dist: 17, de: 15.8 }, dura: 0.6 },
  { quem: "guincheiro", faz: "acena", quando: { dist: 11, de: 16.4 }, dura: 0.9 },
  { quem: "ciclista", faz: "solta", quando: { dist: 8.5, de: 16.4 }, dura: 1.1 },
  { quem: "pombos", faz: "voam", quando: { dist: 11, de: 16.4 }, atraso: 0.05, dura: 0.6 },
  { quem: "lia", faz: "gruda", quando: { dist: 2.6, de: 16.8 }, dura: 0.8 },
  { quem: "careta", faz: "faz", quando: { dist: 7, de: 16.8 }, dura: 0.7 },
  { quem: "dorminhoco", faz: "acorda", quando: { dist: 5.6, de: 16.8 }, dura: 0.7 },
  { quem: "motorista", faz: "olha", quando: { dist: 5.4, de: 16.8 }, dura: 0.6 },
  { quem: "pescador", faz: "abaixa", quando: { dist: 7.4, de: 17.6 }, dura: 0.5 },
  { quem: "gaivotas", faz: "voam", quando: { dist: 21, de: 17.6 }, dura: 0.7 },
  { quem: "mae", faz: "apaga", quando: { dist: 7.6, de: 18.2 }, dura: 0.4 },
  { quem: "mae", faz: "olha", quando: { dist: 7.6, de: 18.2 }, atraso: 0.14, dura: 0.7 },
  { quem: "mae", faz: "aperta", quando: { dist: 7.6, de: 18.2 }, atraso: 0.62, dura: 0.6 },
  { quem: "barqueiro", faz: "agarra", quando: { dist: 21, de: 19.4 }, dura: 0.7 },
  { quem: "peixes", faz: "saltam", quando: { dist: 36.4, de: 19.4 }, dura: 0.95 },
  { quem: "corredora", faz: "passa", quando: { dist: 24, de: 19.4 }, atraso: 0.05, dura: 0.8 },
  { quem: "velhinho", faz: "passa", quando: { dist: 24, de: 19.4 }, atraso: 0.1, dura: 0.8 },
  { quem: "coro", faz: "canta", quando: { dist: 36, de: 19.4 }, dura: 1.6 },
  { quem: "pintor", faz: "perde", quando: { dist: 27, de: 19.4 }, dura: 0.9 },
  { quem: "regente", faz: "abaixa", quando: { dist: 10, de: 20 }, dura: 0.8 },
  { quem: "operario", faz: "levanta", quando: { dist: 15, de: 20.5 }, dura: 0.7 },
  { quem: "baloeiro", faz: "sobe", quando: { dist: 24, de: 20.5 }, dura: 1.1 },
  { quem: "carteiro", faz: "acena", quando: { dist: 22, de: 21 }, dura: 1.2 },
];
