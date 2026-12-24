// VOO 2, trecho E (0 a 24 s no relógio dele) · toca o sinal: janela da sala, pátio, torre, casa do Gil, telhados, campo, rio, roda-gigante. A PRIMEIRA e a ÚLTIMA parada são fronteira: não mude lugar, olhar nem lente delas.
import type { Deixa, Parada } from "../direcao";
import { V3, mix3 } from "../../v4/num";
/** uma espiada: chega, assenta em 0,2 s, deriva devagar e só então larga. Sem os dois apoios do meio a curva passa do ponto (afunda no chão antes de subir) */
export const espia = (t0: number, t1: number, a: V3, b: V3, la: V3 | string, lb: V3 | string, fov: number, nota: string): Parada[] => { const m = (k: number): Pick<Parada, "em" | "olha"> => ({ em: mix3(a, b, k), olha: typeof la === "string" || typeof lb === "string" ? la : mix3(la, lb, k) }); return [{ t: t0, ...m(0), fov }, { t: t0 + 0.2, ...m(0.12), fov }, { t: t1 - 0.16, ...m(0.92), fov }, { t: t1, ...m(1), fov, nota }]; };
export const ROTA: Parada[] = [
    { t: 0, em: [139.25, 0.86, -50.05], olha: [138.2, 1.48, -52.79], fov: 40, foco: 1.35, nota: "ele na carteira: toca o sinal" },
    { t: 1.0, em: [138.6, 1.5, -50.4], olha: [138.1, 1.75, -54], fov: 46 },
    { t: 1.4, em: [138, 1.85, -52.2], olha: [138.2, 1.5, -62], fov: 56, nota: "sai pela janela" },
    { t: 1.95, em: [138.6, 1.4, -58.6], olha: [137.8, 1.15, -66.6], fov: 52, nota: "pátio" },
    ...espia(2.45, 3.95, [139.35, 1.22, -62.9], [139.05, 1.18, -63.4], [137.7, 1.14, -66.7], [137.7, 1.16, -66.6], 44, "ESPIADA: o Teo filma tudo menos a trave"),
    { t: 4.5, em: [141.4, 4.4, -61.6], olha: [146, 4.6, -66.6], fov: 54 },
    { t: 5.15, em: [142.8, 8.2, -50.8], olha: [151, 5.2, -47.2], fov: 54, nota: "por cima da escola: o zelador e a rede" },
    { t: 5.6, em: [144.3, 12.5, -36.6], olha: [149.8, 11.9, -34.6], fov: 50 },
    { t: 6.25, em: [145.4, 12.7, -33], olha: [151, 11.9, -34.6], fov: 50, nota: "os três pombos, um segundo atrasados" },
    { t: 6.95, em: [163, 9.5, -36], olha: [181, 3, -40], fov: 54 },
    ...espia(7.65, 9.3, [175, 1.75, -40.7], [175.7, 1.7, -40.4], [181.8, 1.72, -40.45], [181.8, 1.66, -40.25], 36, "ESPIADA: a torre de cadernos do Gil"),
    { t: 9.75, em: [174.6, 5.4, -37], olha: [180, 7.2, -30], fov: 54 },
    { t: 10.2, em: [170.6, 12.6, -23.4], olha: [174.4, 11.6, -13], fov: 56, nota: "o homem da antena" },
    { t: 10.7, em: [148.5, 20.4, 19], olha: [138.5, 16.8, 33.5], fov: 60 },
    { t: 11.15, em: [137, 18.9, 40.4], olha: [130.6, 16.8, 49], fov: 56 },
    { t: 11.45, em: [130.4, 20.4, 51], olha: [110, 6, 88], fov: 60, nota: "a pipa puxa a menina, o lençol pega o vizinho" },
    { t: 12.0, em: [101, 4.5, 100], olha: [82, 1, 122], fov: 58, nota: "rente à grama, no meio do jogo" },
    ...espia(12.5, 13.9, [80.5, 1.3, 121.2], [79.9, 1.25, 121.5], [77, 0.92, 125.2], [76.95, 0.95, 125.2], 40, "ESPIADA: a camisa que ninguém veste"),
    ...espia(14.5, 15.9, [76.3, 1.15, 110], [75.4, 1.15, 109.4], [70.9, 1.2, 108.3], [70.7, 1.18, 108.5], 42, "ESPIADA: o goleiro"),
    { t: 16.4, em: [66, 1.9, 105], olha: [40, -1, 96], fov: 60, nota: "por dentro da rede" },
    { t: 16.7, em: [46, 2.2, 95], olha: [10, -1.5, 84], fov: 62 },
    { t: 17.05, em: [24, -1.3, 87.2], olha: [6, -1.7, 84.6], fov: 62, nota: "rente ao rio" },
    { t: 17.7, em: [10.6, -1.35, 84.4], olha: [4.2, -2.2, 80], fov: 54, nota: "a banheira que só roda" },
    { t: 18.15, em: [-8.8, -1.1, 80.4], olha: [-24, -1.9, 74], fov: 58, nota: "o mergulhador e a bota" },
    { t: 18.7, em: [-45, 2.4, 73.2], olha: [-60.5, 1.3, 66.8], fov: 56 },
    ...espia(19.1, 20.5, [-59.25, 1.3, 68.55], [-59.4, 1.38, 68.4], [-60.95, 1.12, 66.5], [-60.95, 1.2, 66.5], 47, "ESPIADA: a dona do gato só olha para cima na hora errada"),
    { t: 21.0, em: [-57.6, 15.2, 60.8], olha: [-63.4, 18.4, 59.2], fov: 56, nota: "sobe com o balão: quem quis pegar" },
    ...espia(21.5, 22.9, [-60.9, 20.7, 53], [-61.3, 20.85, 52.7], "gato", "gato", 40, "ESPIADA: o gato dorme embaixo do próprio cartaz"),
    { t: 23.45, em: [-60.7, 21.4, 47.4], olha: [-69, 20.4, 41.9], fov: 52, nota: "gira de cara para as cabines" },
    { t: 24, em: [-60, 21, 40], olha: [-56, 9, -10], fov: 62, nota: "segue para a ponte" },
];
export const DEIXAS: Deixa[] = [
  { quem: "heroi", faz: "vento", quando: { t: 0.5 }, dura: 0.9 }, { quem: "xadrez-patio", faz: "bate", quando: { t: 1.1 }, dura: 1 }, { quem: "teo-trave", faz: "bate", quando: { t: 2.4 }, dura: 1.5 }, { quem: "bola-carro", faz: "acerta", quando: { t: 3.9 }, dura: 1.75 }, { quem: "zelador-telhado", faz: "pula", quando: { t: 4.75 }, dura: 0.9 }, { quem: "pombos-patio", faz: "voa", quando: { t: 5.65 }, dura: 0.9 },
  { quem: "menino-dos-avioes", faz: "joga", quando: { t: 6.7 }, dura: 1 }, { quem: "casa-do-gil", faz: "balanca", quando: { t: 7.7 }, dura: 1.6 }, { quem: "antena-telhado", faz: "gira", quando: { t: 9.7 }, dura: 0.9 }, { quem: "pipa-telhado", faz: "puxa", quando: { t: 10.6 }, dura: 0.9 }, { quem: "fantasma-varal", faz: "pega", quando: { t: 10.85 }, dura: 1 }, { quem: "torcida", faz: "ola", quando: { t: 11.45 }, dura: 1 },
  { quem: "carrinho-campo", faz: "desliza", quando: { t: 11.8 }, dura: 0.9 }, { quem: "camisa-nove", faz: "vento", quando: { t: 12.55 }, dura: 1.35 }, { quem: "goleiro", faz: "distrai", quando: { t: 14.35 }, dura: 1.5 }, { quem: "sorvete-gol", faz: "cai", quando: { t: 15.98 }, dura: 0.7 }, { quem: "bomba-cais", faz: "pula", quando: { t: 16.7 }, dura: 1.1 }, { quem: "banheira-rio", faz: "gira", quando: { t: 17.1 }, dura: 1.2 }, { quem: "mergulhador", faz: "sobe", quando: { t: 17.8 }, dura: 0.9 },
  { quem: "pipoqueiro", faz: "estoura", quando: { t: 18.55 }, dura: 0.8 }, { quem: "dona-gato", faz: "procura", quando: { t: 19.15 }, dura: 1.3 }, { quem: "balao-fujao", faz: "sobe", quando: { t: 20.1 }, dura: 1.5 }, { quem: "cata-balao", faz: "agarra", quando: { t: 20.8 }, dura: 0.8 }, { quem: "cartaz-gato", faz: "solta", quando: { t: 21.65 }, dura: 1.2 }, { quem: "aviao-teimoso", faz: "passa", quando: { t: 22.8 }, dura: 1.3 },
];
