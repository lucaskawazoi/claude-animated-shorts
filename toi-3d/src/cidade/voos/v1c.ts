// VOO 1, trecho 17 a 25,6 s · a avenida entre dois ônibus, a Lia, a ponte por baixo, o teatro, o largo, a avenida leste. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
// Duas espiadas: a Lia na janela (17,65 a 19,25, andando com o ônibus) e a mãe embaixo da ponte (20,75 a 22,55).
import type { Deixa, Parada } from "../direcao";
import { V3, sm } from "../../v4/num";
import { xBusA } from "../lugares/avenida";
import { pisoAv } from "../mapa";
/** enquanto a câmera anda junto do ônibus da Lia (a fila anda devagar, subindo a rampa), quem borra é o mundo de fora */
export const LEVA = (a: number, b: number): V3 => { const t = (a + b) / 2, w = sm(17.44, 17.6, t) * (1 - sm(19.26, 19.42, t)), d = xBusA(b) - xBusA(a); return [d * w, 0.116 * d * w, 0]; };
/** parada presa ao ônibus: `x` metros do meio dele, `y` acima do asfalto debaixo da janela de trás */
const junto = (t: number, x: number, y: number, z: number): V3 => [xBusA(t) + x, pisoAv(xBusA(t) - 4) + y, z];
const S = 1.4, E = 2.95; // quanto cada espiada empurra o que vem depois
export const ROTA: Parada[] = [
  { t: 17.0, em: [-60, 6.2, -2.8], olha: [-20, 10, -2.8], nota: "entre dois ônibus" },
  { t: 17.32, em: [-53.4, 10.4, -2.6], olha: [-42.5, 7.6, -2.4], fov: 56, nota: "salta e vê os tetos amassados" },
  { t: 17.62, em: junto(17.62, -6.5, 2.1, -1.55), olha: junto(17.62, -3.9, 1.88, -1.02), fov: 50, nota: "freia: a Lia desenha no vidro" },
  { t: 18.1, em: junto(18.1, -6.15, 2.02, -1.5), olha: junto(18.1, -3.9, 1.9, -1.03), fov: 47, nota: "espiada: o traço cresce" },
  { t: 18.75, em: junto(18.75, -5.95, 1.98, -1.5), olha: junto(18.75, -3.9, 1.93, -1.05), nota: "a Lia gruda o rosto" },
  { t: 19.24, em: junto(19.24, -6.0, 2.0, -1.55), olha: junto(19.24, -3.9, 1.93, -1.05), nota: "a marca fica no vidro" },
  { t: 18.1 + S, em: [-39.0, 7.95, -2.8], olha: [-32, 8.3, -2.7], fov: 60, nota: "espremida entre os dois" },
  { t: 18.3 + S, em: [-34.4, 9.1, -3.8], olha: [-24, 7.4, -6.8], nota: "solta por cima do guarda-corpo" },
  { t: 18.52 + S, em: [-29.8, 8.3, -9.4], olha: [-15, 1.6, -16.2], fov: 58 },
  { t: 18.9 + S, em: [-23.4, 0.4, -11.8], olha: [-13, 2.6, -7.4], nota: "mergulho: a luzinha embaixo" },
  { t: 20.6, em: [-18.1, 3.05, -4.95], olha: [-14.5, 5.2, -1.85], fov: 46, nota: "ela aperta o último parafuso" },
  { t: 20.78, em: [-17.5, 3.68, -4.32], olha: [-14.3, 5.38, -2.02], fov: 43, nota: "espiada: a mãe puxa a chave grande" },
  { t: 22.5, em: [-17.0, 4.05, -3.82], olha: [-14.38, 5.4, -1.92], fov: 41, nota: "dá bom-dia de mão aberta" },
  { t: 19.68 + E, em: [-16.85, 4.02, -3.66], olha: [-14.35, 5.3, -1.66], fov: 42, nota: "arranca" },
  { t: 19.92 + E, em: [-11.6, 1.7, 1.0], olha: [2, 1.2, 12], fov: 54 },
  { t: 20.24 + E, em: [1.6, -0.9, 11.8], olha: [20, 2.6, 23], fov: 58, nota: "rente à água" },
  { t: 20.6 + E, em: [21.6, 1.5, 24.4], olha: [49, 6.2, 39], nota: "o teatro inteiro" },
  { t: 20.8 + E, em: [31.4, 4.2, 30.2], olha: [48, 11.4, 40], nota: "o avô e a neta; o balde" },
  { t: 21.04 + E, em: [39.2, 11.8, 35.4], olha: [51.5, 15.4, 39.4], fov: 54 },
  { t: 21.3 + E, em: [45.4, 16.0, 37.8], olha: [56, 16.2, 38.2], nota: "as seis notas" },
  { t: 21.58 + E, em: [51.8, 16.4, 36.8], olha: [57, 16.1, 34.8], fov: 58, nota: "por dentro do ensaio" },
  { t: 21.84 + E, em: [56.4, 15.7, 32.2], olha: [66, 13.6, 22.7], nota: "sai pela parede que falta" },
  { t: 22.22 + E, em: [66.8, 11.2, 23.8], olha: [84, 5.4, 14.0], fov: 54, nota: "embaixo da estrela" },
  { t: 22.62 + E, em: [79.2, 6.5, 16.6], olha: [100, 3.4, 5.5], nota: "os balões" },
  { t: 23.0 + E, em: [92, 6, 12], olha: [140, 2, -16], fov: 52, nota: "avenida leste" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
  { quem: "boleira", faz: "salva", quando: { dist: 17, de: 15.8 }, dura: 0.6 },
  { quem: "guincheiro", faz: "acena", quando: { dist: 11, de: 16.4 }, dura: 0.9 },
  { quem: "ciclista", faz: "solta", quando: { dist: 8.5, de: 16.4 }, dura: 1.1 },
  { quem: "pombos", faz: "voam", quando: { dist: 11, de: 16.4 }, atraso: 0.05, dura: 0.6 },
  { quem: "lia", faz: "gruda", quando: { t: 18.16 }, dura: 1.2 },
  { quem: "dorminhoco", faz: "acorda", quando: { t: 18.5 }, dura: 0.7 },
  { quem: "careta", faz: "faz", quando: { dist: 7, de: 18.95 }, dura: 0.7 },
  { quem: "motorista", faz: "olha", quando: { dist: 5.4, de: 18.95 }, dura: 0.6 },
  { quem: "pescador", faz: "abaixa", quando: { dist: 7.4, de: 17.6 + S }, dura: 0.5 },
  { quem: "gaivotas", faz: "voam", quando: { dist: 21, de: 17.6 + S }, dura: 0.7 },
  { quem: "gaivota-mae", faz: "rouba", quando: { t: 20.2 }, dura: 0.55 },
  { quem: "mae", faz: "puxa", quando: { t: 20.74 }, dura: 0.5 },
  { quem: "mae", faz: "estala", quando: { t: 21.24 }, dura: 0.5 },
  { quem: "mae", faz: "olha", quando: { t: 21.74 }, dura: 0.9 },
  { quem: "mae", faz: "apaga", quando: { t: 22.72 }, dura: 0.3 },
  { quem: "mae", faz: "aperta", quando: { t: 22.74 }, dura: 0.6 },
  { quem: "barqueiro", faz: "agarra", quando: { dist: 21, de: 19.4 + E }, dura: 0.7 },
  { quem: "peixes", faz: "saltam", quando: { dist: 36.4, de: 19.4 + E }, dura: 0.95 },
  { quem: "avo-ponte", faz: "tapa", quando: { dist: 20, de: 19.4 + E }, atraso: 0.05, dura: 0.8 },
  { quem: "coro", faz: "canta", quando: { dist: 36, de: 19.4 + E }, dura: 1.6 },
  { quem: "pintor", faz: "perde", quando: { dist: 27, de: 19.4 + E }, dura: 0.9 },
  { quem: "regente", faz: "abaixa", quando: { dist: 10, de: 20 + E }, dura: 0.8 },
  { quem: "operario", faz: "levanta", quando: { dist: 15, de: 20.5 + E }, dura: 0.7 },
  { quem: "pombos-praca", faz: "levantam", quando: { t: 21.98 + E }, dura: 1.0 },
  { quem: "baloeiro", faz: "sobe", quando: { dist: 24, de: 20.5 + E }, dura: 1.1 },
  { quem: "carteiro", faz: "acena", quando: { dist: 22, de: 21 + E }, dura: 1.2 },
];
