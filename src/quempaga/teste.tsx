// Prova do formato da Torre Eiffel EM PÉ (9 s), só com imagens que já existem em public/ecos/. Não vai ao ar.
// A · jornal de 1935 (anúncio de carne a 39 ¢) voando para a câmera na frente da banca; carimbo «QUEM PAGA?» com impacto;
//     mergulho na foto do jornal (janela em pé, sépia → cor), que é o arquivo da cidade.
// B · arquivo fatiado: o Conde lendo o jornal, pé no chão da fatia p3; câmera anda com paralaxe; impacto + troca de pose
//     no «jornal!»; mergulho no quadro da parede (o mapa vira a janela para o café).
// C · café de Paris fatiado: o Poisson pagando, pé no chão da fatia p2; poeira e raios de sol.
// Narração fictícia (sem voz), só para medir a legenda na faixa segura.
import React from "react";
import { setFrame } from "./motor";
import type { Key, Shot } from "./motor";
import { BG, K, O, medidas, mergulhoJanela, outC } from "./kit";
import { cena, Wc, figP, figura, fatias, nitido, FONT, Janela, janelaL, STAMPL } from "./camadas";
import type { V2 } from "./camadas";
import ECOS from "../ecos/medidas.json";

setFrame(1080, 1920, "ecos/");
medidas(ECOS);

export const FIM = 9;
// ---------- as falas (início de cada palavra; a última de cada frase com fim) ----------
const frases: [number, string, number?][] = [
  [0.1, "Quem"], [0.3, "paga"], [0.6, "os"], [0.72, "trinta"], [1.0, "e"], [1.08, "nove"], [1.34, "centavos"], [1.7, "da"], [1.9, "carne?", 2.4],
  [2.72, "No"], [2.86, "arquivo,"], [3.3, "ninguém"], [3.66, "sabia.", 4.1],
  [4.3, "Até"], [4.48, "que"], [4.58, "alguém"], [4.9, "leu"], [5.08, "o"], [5.22, "jornal!", 5.75],
  [6.55, "E"], [6.66, "a"], [6.76, "conta"], [7.08, "caiu"], [7.36, "no"], [7.48, "colo"], [7.8, "dos"], [7.94, "contribuintes.", 8.75],
];
export const PALAVRAS = frases.map(([start, text, end], i) => ({ text, start, end: end ?? frases[i + 1][0] - 0.02 }));
const T_CARNE = 1.9, T_JORNAL = 5.22, T_AB = 2.6, T_BC = 6.4;

// ---------- as cenas ----------
const ARQ = cena("cen-arquivo-cidade", [40, 35.04, 16.57, 10.85, 6.0]);
const CAFE = cena("cen-cafe-paris", [40, 33.23, 13.57, 10.6, 6.0]);
// quem pisa onde (fatias.py ponto: (690, 790) do arquivo é p3; (900, 770) do café é p2)
const CONDE = figP(ARQ, "conde-jornal", 690, 790, 10.85, 400);
const POISSON = figP(CAFE, "c2-poisson-paga", 900, 770, 13.57, 330);
// o quadro da parede do arquivo: a gravura dentro da moldura de madeira (pintura 586–690 × 145–290) vira a janela do café
const MAPA_D = 35.0, MAPA: V2 = Wc(ARQ, 638, 217.5, MAPA_D), MAPA_A = 104 / 145, MAPA_HP = 145 * (ARQ.h / ARQ.H);
const mapaNaFoto = <div style={{ position: "absolute", left: 586, top: 145 }}><Janela c={CAFE} figs={[POISSON]} w={104} h={145} moldura="nenhuma" /></div>;

// =====================================================================================================================
// A · o jornal (0 → 2,6)
// =====================================================================================================================
const JOR = "arquivo/jornal-1935-fuga.jpg", JD = 6, JH = 690, JW = JH * (2778 / 3897), JY = -30;
const jp = (fx: number, fy: number): V2 => [(fx - 0.5) * JW, JY + (fy - 0.5) * JH]; // ponto do papel (fração) → mundo
// o papel entra voando e girando (no quadro 0 já está a 27% do caminho) e assenta em 0,55 s
const folha = (t: number) => { const q = 1 - outC((t + 0.2) / 0.75); return { dx: q * 380, dy: q * 900, rot: q * 28 }; };
// o que está preso no papel acompanha o giro em volta do centro do papel
const preso = ([x, y]: V2) => (t: number) => {
  const m = folha(t), a = (m.rot * Math.PI) / 180, ox = (x * 10) / JD, oy = ((y - JY) * 10) / JD;
  return { dx: m.dx + ox * Math.cos(a) - oy * Math.sin(a) - ox, dy: m.dy + ox * Math.sin(a) + oy * Math.cos(a) - oy, rot: m.rot };
};
const FOTO: V2 = jp(0.3, 0.25), FOTO_D = 5.99, FOTO_A = 0.8, FOTO_HP = (0.42 * JW * 10) / FOTO_D / FOTO_A;
const CARIMBO: V2 = jp(0.5, 0.68);
const camA: Key[] = [
  K(0, [jp(0.5, 0.5)[0], jp(0.5, 0.5)[1]], 0.6, -3), K(0.55, jp(0.5, 0.45), 0.8, 0, "o"),
  K(1.55, jp(0.52, 0.6), 1.7, 1, "io"), K(1.9, jp(0.52, 0.66), 2.0, 0, "o"), K(2.05, jp(0.51, 0.62), 2.05, 0, "l"),
  ...mergulhoJanela(2.08, T_AB, jp(0.51, 0.62), 2.05, FOTO, FOTO_D, FOTO_HP).slice(1),
];
const sA: Shot = { a: 0, b: T_AB, hits: [T_CARNE], atmos: { poeira: 22, seed: 3, raios: { x: 0.82, ang: 24, forca: 0.5 } }, focus: JD,
  layers: [FONT, BG("cen-banca-jornal", 30, 2600),
    O(JOR, 0, JY, JD, JH, { mv: folha, shadow: false }),
    janelaL(ARQ, [CONDE], FOTO[0], FOTO[1], FOTO_D, FOTO_HP, FOTO_A, { moldura: "foto", sepia: [2.25, 2.55], dentro: mapaNaFoto, mv: preso(FOTO) }),
    STAMPL("QUEM PAGA?", CARIMBO[0], CARIMBO[1], 5.98, 0.66 * JW, T_CARNE, -8, { mv: preso(CARIMBO) }, 0.26)],
  cam: camA };

// =====================================================================================================================
// B · o arquivo fatiado (2,6 → 6,4)
// =====================================================================================================================
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, hits: [T_JORNAL], focus: 10.85,
  atmos: { poeira: 28, seed: 7, de: T_AB, raios: { x: 0.8, ang: 22, forca: 0.6 } },
  layers: [FONT, ...nitido(fatias(ARQ)),
    janelaL(CAFE, [POISSON], MAPA[0], MAPA[1], MAPA_D, MAPA_HP, MAPA_A, { moldura: "nenhuma" }),
    figura(CONDE, T_AB, 0.4, { swap: [[T_JORNAL, "conde-surpreso.png"]] })],
  cam: [K(T_AB, [0, 0], 0, 0), K(3.5, [-150, 230], 2.2, 1, "o"), K(4.4, [-280, 250], 2.9, -1, "io"),
    K(5.05, [-200, -60], 4.2, 0, "o"), K(T_JORNAL, [-200, -70], 4.4, 0, "l"), K(5.52, [-205, -75], 4.5, 1, "l"),
    ...mergulhoJanela(5.55, T_BC, [-205, -75], 4.5, MAPA, MAPA_D, MAPA_HP).slice(1)] };

// =====================================================================================================================
// C · o café fatiado (6,4 → 9)
// =====================================================================================================================
const sC: Shot = { a: T_BC, b: FIM, fade: 0, focus: 13.57,
  atmos: { poeira: 26, seed: 11, de: T_BC, raios: { x: 0.92, ang: 30, forca: 0.6 } },
  layers: [FONT, ...nitido(fatias(CAFE)), figura(POISSON, T_BC, 1.1)],
  cam: [K(T_BC, [0, 0], 0, 0), K(7.5, [300, 300], 2.5, 1, "io"), K(FIM, [600, 240], 3.4, -1, "io")] };

export const SHOTS: Shot[] = [sA, sB, sC];
