// Capítulo 6 do episódio da lavanderia («The Economics Of», filme em camadas): pista 5, falas pista5-1 … pista5-10,
// 268,51–328,49 s. Abre na parede do Max (câmera em [0, 0], ninguém por 0,3 s) e termina mergulhando na polaroide do
// interior da lavanderia, que vira o capítulo 7. Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md.
// Um plano só, a parede do Max (a câmera atravessa a mesa e não volta): a parede vai se enchendo de prova pregada.
//   «Clue five»          o cartão CLUE 5 + a polaroide do interior (o portal do fim)
//   «real number»        o Brody bate o adesivo 96% no quadro
//   a empresa (40%)      papel datilografado do prospecto; o Max desenha o laço «MAKER → $ loan → OWNER → $ machines»
//   «footnote»           asterisco no 96% e o rodapé «counts loans NOT written off»; «LENDER ✓ / YOU ?»
//   registros federais   20 empréstimos por fileira: anos 2010 (1 vermelho) × 2007 (7 vermelhos); «proves little?»
//   «signs personally»   a garantia pessoal assinada; barbante até a casa desenhada («Paul's house»)
//   o Frank              joga uma moeda em cada cartão: MACHINE MAKER, LENDER, LANDLORD → PAID; o YOU fica com «?»
//   a CNBC               recorte da manchete; silhueta da ex-enfermeira, barras $475,000 × $66,000 (she says); o celular «+$22,000»
//   «It's a bundle»      o Brody cobre o 96% com o adesivo BUNDLE → mergulho na polaroide
import React from "react";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { BGP, F, K, O, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, nitido, FONT, DIM, asp, Raios, useNow } from "./camadas";
import type { V2 } from "./camadas";
import * as P from "./pecas";
import * as Q from "./pecas6";
import PAL from "./palavras-episodio.json";
import CX from "./caixas.json";

// ---------- tempo da voz (só as palavras deste capítulo; a busca é pela palavra mais perto do instante dado) ----------
type Wd = { text: string; start: number; end: number; quem?: string; trecho?: string };
export const A6 = 268.51, B6 = 328.49;
const WS = (PAL as Wd[]).filter((w) => w.start >= A6 - 0.05 && w.start < B6);
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, perto: number) => {
  let best: Wd | null = null;
  for (const w of WS) if (nrm(w.text) === nrm(txt) && (!best || Math.abs(w.start - perto) < Math.abs(best.start - perto))) best = w;
  if (!best || Math.abs(best.start - perto) > 0.8) throw new Error(`palavra ${txt} perto de ${perto}`);
  return best;
};
const at = (txt: string, perto: number) => acha(txt, perto).start;

// ---------- a parede do Max: pintura fatiada (parede achatada numa distância, como na amostra) ----------
const DS_PAR = [40, 38.6, 38.2, 14.89, 6.0];
const dQ = 38.12, dC = 38.0;                       // papéis pregados; gente (na frente dos papéis)
const CXS = CX as Record<string, number[]>;
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
// peça em HTML com centro no ponto (px, py) da pintura e tamanho (pw × ph) em px da pintura, na profundidade d
const L = (node: (w: number, h: number) => React.ReactNode, px: number, py: number, pw: number, ph: number, d = dQ, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d);
  return H0(node, x, y, d, (pw * PX * d) / F, (ph * PX * d) / F, extra);
};
const W = (px: number, py: number, d = dQ): V2 => Wp(px, py, d);
const c = (t: number, px: number, py: number, z: number, r = 0, e: Key[5] = "io"): Key => K(t, W(px, py), z, r, e);
const quando = (ks: Key[], z: number, desde: number) => { for (let i = 1; i < ks.length; i++) if (ks[i][0] >= desde && ks[i][3] >= z && ks[i - 1][3] < z) { const a = ks[i - 1], b = ks[i]; return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]); } return 1e9; };

// ---------- gente: altura pela pintura (linha do horizonte 466, câmera da pintura a 1,08 m), pés em y = 700 ----------
const HOR = 466, CAMH = 1.08, PES = 700;
const MT = (s: string) => s === "frank-pega" ? 1.67 : s === "max-surge" ? 2.1 : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const FACES: Record<string, [number, number]> = { "frank-pega": [0.42, 0.14], "max-surge": [0.5, 0.27], "max-escreve": [0.42, 0.1] };
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const cabeca = (p: Pos): V2 => { const f = FACES[p.src] ?? DIM[p.src].head ?? [0.5, 0.15]; return ponto(p, f[0], f[1]); };
// pose com a cabeça no x (px da pintura) dado: troca de pose sem o corpo pular de lugar
const gente = (src: string, hx: number, flip = false): Pos => {
  const [x, y] = Wp(hx, PES, dC), hw = (MT(src) * ((PES - HOR) / CAMH) * PX * dC) / F;
  const p: Pos = { src, x, y, d: dC, hw, flip };
  return { ...p, x: p.x + x - cabeca(p)[0] };
};
const pinta = (v: V2): V2 => [768 + (v[0] * F) / dC / PX, 512 + (v[1] * F) / dC / PX];   // mundo (na prof. da gente) → px da pintura
// pulo na troca de pose e andar (desliza com pulinhos) de hx0 até a posição da pose
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.16 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
type Passo = [string, number, number, number, boolean, number?];   // [pose, de, até, x da cabeça, espelha, x da cabeça de onde vem andando]
const elenco = (passos: Passo[], vida = 1): Layer[] => passos.map(([src, de, ate, hx, flip, hx0]) => {
  const p = gente(src, hx, flip), k = (dC / F) * PX;
  return { ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip, life: vida }), caixa: [0, 0, 1, 1, asp(p.src)], from: de, to: ate,
    mv: (t: number) => {
      const pu = pulo(de)(t);
      if (hx0 === undefined) return pu;
      const e = outC(lin(t, de, de + 0.32));
      return { ...pu, dx: (((1 - e) * (hx0 - hx) * k) * F) / dC, dy: ((-Math.abs(Math.sin(e * Math.PI * 2)) * 14 * (1 - e) * k) * F) / dC };
    } } as Layer;
});

// ---------- onde cada coisa fica na parede (px da pintura; o quadro de cortiça vai de x 430 a 930, y 140 a 505) ----------
const BR_HX = 309, MX_HX = 670, FR_HX = 1140;          // x da cabeça de cada um
const BR_AD = gente("brody-adesivo", BR_HX);
const ADES = pinta(ponto(BR_AD, 0.93, 0.17));           // onde a palma do Brody bate: o adesivo vai aí
const AD_D = 66;                                        // diâmetro do adesivo (px da pintura)
const CLUE = { x: 316, y: 190, w: 130, h: 99 };
const POL = { x: 420, y: 206, w: 80 }, POL_HH = POL.w * Q.POL_H;   // presa no canto do cartão, longe da cabeça do Brody
const FOTO: V2 = [POL.x - POL.w / 2 + Q.FX * POL.w + (Q.FW * POL.w) / 2, POL.y - POL_HH / 2 + Q.FX * POL.w + (Q.FW * POL.w) / 1.5 / 2];
const FOTO_H = (Q.FW * POL.w) / 1.5;                    // altura da foto (px da pintura)
const T1 = { x: 533, y: 204, w: 136, h: 118 };
const LACO = { x: 534, y: 305, w: 136, h: 69 };          // fora do selo dos registros federais (x ≥ 609)
const ROD = { x: ADES[0] + 36, y: ADES[1] + 50, w: 165, h: 26 };
const NOTA1 = { x: ROD.x - 10, y: ROD.y + 36, w: 110, h: 30 }, NOTA2 = { x: ROD.x - 10, y: ROD.y + 66, w: 110, h: 30 };
const T2 = { x: 689, y: 228, w: 160, h: 165 };
const GAR = { x: 695, y: 395, w: 125, h: 78 };
const CASA = { x: 848, y: 392, w: 74, h: 74 };
const T3 = { x: 858, y: 228, w: 160, h: 165 };
const MANCH = { x: 862, y: 335, w: 150, h: 44 };          // o recorte da manchete, entre a CNBC e a casa
const CEL = { x: 1003, y: 200, h: 100 }, CEL_W = (CEL.h * 681) / 1289;
const TAG = { x: 1003, y: 287, w: 128, h: 58 };
const PAGOS = [345, 401, 457, 513].map((y) => ({ x: 1003, y, w: 104, h: 50 }));

// ---------- tempos ----------
const tClue = at("five.", 268.76) + 0.4;                // o cartão bate na pausa depois de «five.»
const tPol = tClue + 0.2;
const tAdes = 272.3;                                     // o Brody bate o adesivo entre «percent.» e «It's»
const tT1 = 273.85;                                      // o Max prega o papel da empresa na pausa depois de «It is.»
const tLaco = [at("lends", 279.84) - 0.1, at("lends", 279.84), at("owners", 280.13), at("money", 280.57), at("buy", 280.88), at("machines,", 281.18)];
const tRod = at("footnote:", 282.42), tNot = at("not", 283.86);
const tT2 = at("federal", 287.84) - 0.05;
const TF: Q.TFed = { r1: at("Laundry", 290.2), q1: at("2010s:", 292.06), v1: at("ninety-five", 293.3), r2: at("Loans", 294.76), q2: at("2007,", 295.41),
  ver: at("three", 298.14), v2: at("went", 298.36), duvida: at("proves", 300.0) };
const tGar = at("owner", 301.05) - 0.18, tAssina = at("signs", 301.34), tPess = at("personally.", 301.66);
const tFio = at("Remember", 302.37), tCasa = at("Remember", 302.37) + 0.1, tPaul = at("Paul's", 302.72);
const tPago = [at("paid.", 304.64), at("paid.", 306.14), at("paid.", 307.83)];
const tCard = [at("machine", 303.6) - 0.05, at("lender", 305.48) - 0.05, at("landlord", 306.97) - 0.05, 308.3];
const tT3 = at("case.", 308.6) + 0.33;
const tManch = at("nurse", 309.67) - 0.05;              // a manchete é pregada no «nurse»                 // a CNBC é pregada na pausa depois de «Best case.»
const TC: Q.TCnbc = { cresce1: at("four", 312.58), rotulo1: at("seventy-five", 313.18), cresce2: at("sixty-six", 317.39), rotulo2: at("sixty-six", 317.39) };
const tLiga = at("does.", 319.86) + 0.48,             // o celular acende na pausa depois de «It does.»
  tTag = at("twenty-two", 322.86);
const tBundle = at("bundle.", 327.4);
const HITS = [at("forty", 276.99), at("three", 298.14), tPago[2], at("sixty-six", 317.39), tBundle];

// ---------- o elenco ----------
const MAX: Passo[] = [
  ["max-surge", 268.85, 269.18, MX_HX, true, 930],
  ["max-aponta", 269.18, 269.53, MX_HX, true],
  ["max-viseira", 269.53, 270.63, MX_HX, false],
  ["max-aponta", 270.63, 273.36, MX_HX, true],
  ["max-porta", 273.36, tT1 - 0.05, MX_HX, true],
  ["max-bate", tT1 - 0.05, 276.53, MX_HX, true],
  ["max-aponta", 276.53, 279.67, MX_HX, true],
  ["max-escreve", 279.67, 282.15, MX_HX, true],
  ["max-aponta", 282.15, tT2, 800, true, MX_HX],      // à direita dos registros federais: o rosto fora do meio do quadro (a legenda)
  ["max-bate", tT2, 289.6, 800, true],
  ["max-aponta", 289.6, 295.0, 800, true],
  ["max-viseira", 295.0, 297.9, 800, true],
  ["max-aponta", 297.9, 300.55, 800, true],
  ["max-aponta", 300.55, tFio, 560, false, 800],
  ["max-porta", tFio, 308.4, 560, false],
  ["max-viseira", 308.4, tT3 - 0.03, 745, false, 560],
  ["max-bate", tT3 - 0.03, 309.19, 745, false],
  ["max-aponta", 309.19, 312.21, 745, false],
  ["max-escreve", 312.21, 315.73, 745, false],
  ["max-aponta", 315.73, 317.3, 745, false],
  ["max-escreve", 317.3, 319.71, 745, false],
  ["max-porta", 319.71, 320.5, 745, true],
  ["max-aponta", 320.5, 324.0, 745, false],
  ["max-viseira", 324.0, B6 + 1, 745, true],
];
const BRODY: Passo[] = [
  ["brody-ouve", 270.7, tAdes - 0.05, BR_HX, false, 60],
  ["brody-adesivo", tAdes - 0.05, 273.3, BR_HX, false],
  ["brody-ouve", 273.3, at("you", 286.83), BR_HX, false],
  ["brody-susto", at("you", 286.83), 288.6, BR_HX, false],
  ["brody-ouve", 288.6, at("See?", 318.47), BR_HX, false],
  ["brody-mede", at("See?", 318.47), at("works!", 319.16), BR_HX, false],
  ["brody-dinheiro", at("works!", 319.16), 320.3, BR_HX, false],
  ["brody-ouve", 320.3, at("course", 325.36), BR_HX, false],
  ["brody-susto", at("course", 325.36), at("It's", 327.14), BR_HX, false],
  ["brody-mede", at("It's", 327.14), tBundle - 0.04, BR_HX, false],
  ["brody-adesivo", tBundle - 0.04, B6 + 1, BR_HX, false],
];
const FRANK: Passo[] = [
  ["frank-esfregao", 268.82, 303.47, FR_HX, false],
  ["frank-bolso", 303.47, 303.95, FR_HX, true],
  ["frank-pega", 303.95, 305.1, FR_HX, true],
  ["frank-bolso", 305.1, 305.55, FR_HX, true],
  ["frank-pega", 305.55, 306.8, FR_HX, true],
  ["frank-bolso", 306.8, 307.2, FR_HX, true],
  ["frank-pega", 307.2, 308.2, FR_HX, true],
  ["frank-chave-inglesa", 308.2, at("Brody.", 324.01), FR_HX, false],
  ["frank-polegar", at("Brody.", 324.01), B6 + 1, FR_HX, true],
];

// ---------- as moedas do Frank: da mão erguida até cada cartão (arco), chegando no «paid» ----------
const MAO_F = pinta(ponto(gente("frank-pega", FR_HX, true), 0.83, 0.04));
const moeda = (i: number, t1: number): Layer => {
  const t0 = t1 - 0.42, S = W(MAO_F[0], MAO_F[1], dQ - 0.05), E = W(PAGOS[i].x + 14, PAGOS[i].y - 4, dQ - 0.05), d = dQ - 0.05;
  return O("moeda", S[0], S[1], d, (16 * PX * d) / F, { from: t0, to: t1 + 0.02, sharp: true,
    mv: (t) => { const u = lin(t, t0, t1), x = (E[0] - S[0]) * u, y = (E[1] - S[1]) * u - 260 * 4 * u * (1 - u);
      return { dx: (x * F) / d, dy: (y * F) / d, rot: (t - t0) * 720, s: 0.8 + 0.4 * Math.sin(u * Math.PI) }; } });
};

// ---------- poeira dourada entre a câmera e a parede (a do motor fica atrás da câmera quando ela chega perto) ----------
const poeira: Layer[] = Array.from({ length: 12 }, (_, i) => {
  const d = 29 + P.r01(i, 3) * 7.5, r = 2.5 + P.r01(i, 4) * 4, [x, y] = W(240 + P.r01(i, 5) * 920, 130 + P.r01(i, 6) * 460, d);
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,236,196,.95), rgba(255,214,150,0) 70%)" }} />,
    w: r * 2, h: r * 2, d, x: (x * F) / d, y: (y * F) / d, from: 269.0,
    mv: (t: number) => ({ dx: Math.sin(t * 0.37 + i) * 30, dy: -((t * 9 + i * 31) % 160) + 80, o: 0.3 + 0.7 * Math.abs(Math.sin(t * 0.8 + i * 1.3)) }) } as Layer;
});

// ---------- a câmera: viaja, pousa num tamanho que se lê e segura (na conta do Max fica travada) ----------
const dPor = dQ - 0.006, PORTA_FOTO: V2 = W(FOTO[0], FOTO[1], dPor), HP = FOTO_H * PX;
const camK: Key[] = [
  c(A6, 768, 512, 0),
  c(269.4, 560, 300, 17, 0, "o"),                       // atravessa a mesa até a parede; o Max entra pulando, o cartão bate
  c(269.8, 500, 302, 21, 0, "io"), c(270.5, 504, 306, 21.4, -0.6, "l"),            // «So who does it print for?»
  c(270.95, 420, 375, 20.5, 0, "o"), c(272.28, 426, 380, 21.0, 0.6, "l"),         // «Go back to Brody's 96%»: o Brody chega
  c(272.62, 335, 392, 23.5, 0, "o"), c(273.3, 339, 395, 23.8, 0, "l"),            // «It's a real number!»
  c(273.7, 560, 318, 21, 0, "io"), c(274.95, 565, 312, 21.5, 0.5, "l"),           // «It is. It comes from a company»
  c(275.35, 560, 298, 23.3, 0, "o"), c(279.45, 563, 300, 23.7, -0.5, "l"),        // o prospecto e o Max de peito para cima, travado (40%)
  c(279.85, 572, 320, 24.8, 0, "io"), c(281.95, 575, 324, 25.2, 0.5, "l"),        // o laço desenhado
  c(282.35, 470, 398, 26.6, 0, "io"), c(283.0, 474, 404, 27.4, 0, "o"), c(284.75, 476, 406, 27.7, 0, "l"),   // o rodapé
  c(285.1, 486, 432, 26.0, 0, "io"), c(287.45, 488, 434, 26.3, 0.4, "l"),         // LENDER ✓ / YOU ?
  c(287.85, 700, 304, 21.3, 0, "io"), c(289.2, 704, 302, 21.8, -0.4, "l"),        // os registros federais
  c(289.6, 702, 298, 23.3, 0, "o"), c(294.6, 704, 296, 23.7, 0.4, "l"),           // anos 2010, travado
  c(295.0, 706, 304, 23.2, 0, "io"), c(300.6, 708, 302, 23.6, -0.4, "l"),         // 2007, travado
  c(300.95, 676, 392, 24, 0, "o"), c(302.2, 680, 394, 24.4, 0.4, "l"),            // a garantia assinada
  c(302.5, 985, 420, 21.5, 0, "io"), c(303.35, 988, 422, 21.8, 0, "l"),           // a casa; o Frank
  c(303.6, 1060, 425, 21.5, 0, "o"), c(305.2, 1056, 418, 22.2, 0.5, "l"),        // MACHINE MAKER → PAID
  c(305.45, 1066, 404, 22.6, 0, "o"), c(306.75, 1062, 408, 22.9, -0.5, "l"),     // LENDER → PAID
  c(306.95, 1050, 440, 23.2, 0, "o"), c(308.25, 1046, 438, 23.5, 0, "l"),        // LANDLORD → PAID
  c(308.6, 850, 312, 21.3, 0, "io"), c(309.15, 852, 308, 21.6, 0, "l"),           // «Best case.»
  c(309.45, 858, 298, 23.3, 0, "o"), c(312.4, 860, 300, 23.7, 0.4, "l"),          // a CNBC e o Max, travado
  c(312.75, 872, 296, 23.6, 0, "io"), c(315.45, 874, 298, 23.9, -0.4, "l"),       // as barras
  c(315.8, 864, 302, 23.2, 0, "io"), c(318.3, 866, 304, 23.5, 0, "l"),            // «Her salary… sixty-six»
  c(318.6, 600, 368, 12.8, 0, "io"), c(319.6, 594, 370, 13.1, 0, "l"),            // abre: o Brody «See? It works!» e a CNBC
  c(320.05, 945, 258, 23.5, 0, "io"), c(320.45, 948, 254, 23.8, 0, "l"),          // «It does.»
  c(320.85, 905, 290, 24.0, 0, "o"), c(323.85, 908, 292, 24.4, 0.4, "l"),         // o celular, o +$22,000 e o Max, travado
  c(324.2, 1105, 430, 22, 0, "o"), c(324.62, 1102, 432, 22.3, 0, "l"),            // «Brody.»
  c(325.15, 715, 400, 12, 0, "io"), c(326.05, 705, 400, 12.3, 0, "l"),            // abre: o Frank pergunta, o Brody trava
  c(326.55, 345, 385, 22.5, 0, "io"), c(327.05, 348, 382, 22.9, 0, "l"),
  c(327.38, 380, 352, 22.2, 0, "o"), c(327.8, 383, 345, 22.6, 0, "l"),            // «It's a bundle.»
  ...mergulho(327.8, B6, W(383, 345), 22.6, PORTA_FOTO, dPor, HP).slice(1),
];
const tP4 = quando(camK, 5.7, A6), tP3 = quando(camK, 14.6, A6);
// luz da janela do fim de tarde, presa à câmera: entra depois do corte (o portal do capítulo 5 é a pintura sem ela) e sai no
// mergulho final (a foto tem de ser igual ao 1º quadro do capítulo 7)
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 0.5 * lin(NOW, A6 + 0.35, A6 + 1.2) * (1 - lin(NOW, 327.85, 328.25));
  return o <= 0 ? null : <div style={{ width: w, height: h, opacity: o, mixBlendMode: "screen" }}><Raios w={w} h={h} /></div>;
};
const LUZ_D = 37.95;
const luz: Layer = { html: <Luz w={2200} h={1300} />, w: 2200, h: 1300, x: 0, y: 0, d: LUZ_D, sharp: true,
  mv: (t) => { const k = camAt(camK, t); return { dx: (k[1] * F) / LUZ_D, dy: (k[2] * F) / LUZ_D, s: (LUZ_D - k[3]) / LUZ_D }; } };

const S6: Shot = { a: A6, b: B6, fade: 0, hits: HITS, focus: dC,
  layers: [FONT,
    ...nitido(fatias("cen-max-parede", DS_PAR, (i) => (i === 3 ? { to: tP3 } : i === 4 ? { to: tP4 } : {}))),
    ...poeira,
    // a pista e a polaroide (o portal do fim)
    L((w, h) => <Q.CartaoPista w={w} h={h} from={tClue} pergunta={at("who", 269.53)} />, CLUE.x, CLUE.y, CLUE.w, CLUE.h, dQ + 0.004, { from: tClue }),
    L((w, h) => <Q.Polaroide w={w} h={h} from={tPol} legenda="the laundromat" />, POL.x, POL.y, POL.w, POL_HH, dQ, { from: tPol }),
    { html: <P.PortalJ w={HP * 1.5} h={HP} bg="cen-lav-interior" ini={[0, 0, 0, 0]} abre={[0, 0]} aparece={[tPol, tPol + 0.12]} />,
      w: HP * 1.5, h: HP, x: (PORTA_FOTO[0] * F) / dPor, y: (PORTA_FOTO[1] * F) / dPor, d: dPor, sharp: true, from: tPol } as Layer,
    // a empresa, o 96% e o rodapé
    L((w, h) => <Q.PapelEmpresa w={w} h={h} from={tT1} circula={HITS[0]} />, T1.x, T1.y, T1.w, T1.h, dQ, { from: tT1 }),
    L((w, h) => <Q.Laco w={w} h={h} t={tLaco} />, LACO.x, LACO.y, LACO.w, LACO.h, dQ - 0.002, { from: tLaco[0] }),
    L((w, h) => <Q.AdesivoTxt w={w} h={h} t0={tAdes} grande="96%" miudo="SUCCEED" asterisco={tRod} />, ADES[0] + 10, ADES[1], AD_D, AD_D, dQ - 0.01, { from: tAdes }),
    L((w, h) => <Q.Rodape w={w} h={h} from={tRod} sublinha={tNot} />, ROD.x, ROD.y, ROD.w, ROD.h, dQ - 0.004, { from: tRod }),
    L((w, h) => <Q.NotaMax w={w} h={h} txt="LENDER" t0={at("lender", 285.24)} marca="v" t1={at("lender", 285.24) + 0.3} />, NOTA1.x, NOTA1.y, NOTA1.w, NOTA1.h, dQ - 0.002, { from: 285.2 }),
    L((w, h) => <Q.NotaMax w={w} h={h} txt="YOU" t0={at("you", 286.83)} marca="?" t1={at("made", 286.97) + 0.1} />, NOTA2.x, NOTA2.y, NOTA2.w, NOTA2.h, dQ - 0.002, { from: 286.8 }),
    // os registros federais, a garantia, a casa
    L((w, h) => <Q.PapelFederal w={w} h={h} from={tT2} t={TF} />, T2.x, T2.y, T2.w, T2.h, dQ, { from: tT2 }),
    L((w, h) => <Q.Garantia w={w} h={h} from={tGar} assina={tAssina} sublinha={tPess} />, GAR.x, GAR.y, GAR.w, GAR.h, dQ, { from: tGar }),
    L((w, h) => <Q.Fio w={w} h={h} t0={tFio} />, (GAR.x + GAR.w / 2 + CASA.x - CASA.w / 2) / 2, GAR.y - 18, CASA.x - CASA.w / 2 - (GAR.x + GAR.w / 2) + 24, 14, dQ - 0.006, { from: tFio }),
    L((w, h) => <Q.Casa w={w} h={h} t0={tCasa} nome={tPaul} />, CASA.x, CASA.y, CASA.w, CASA.h, dQ - 0.002, { from: tCasa }),
    // quem recebe
    ...["MACHINE MAKER", "LENDER", "LANDLORD", "YOU"].map((nome, i) =>
      L((w, h) => <Q.CartaoPago w={w} h={h} from={tCard[i]} nome={nome} pago={i < 3 ? tPago[i] : undefined} duvida={i === 3 ? tCard[3] + 0.25 : undefined} />,
        PAGOS[i].x, PAGOS[i].y, PAGOS[i].w, PAGOS[i].h, dQ - 0.001 * i, { from: tCard[i] })),
    ...tPago.map((t1, i) => moeda(i, t1)),
    // a CNBC e o celular
    L((w, h) => <Q.PapelCNBC w={w} h={h} from={tT3} t={TC} />, T3.x, T3.y, T3.w, T3.h, dQ, { from: tT3 }),
    L((w, h) => <Q.Manchete w={w} h={h} from={tManch} />, MANCH.x, MANCH.y, MANCH.w, MANCH.h, dQ - 0.0035, { from: tManch }),
    O("celular", ...W(CEL.x, CEL.y), dQ, (CEL.h * PX * dQ) / F, { sharp: true, from: tT3 + 0.4 }),
    L((w, h) => <Q.TelaPost w={w} h={h} liga={tLiga} />, CEL.x, CEL.y, Q.TELA_CEL[2] * CEL_W, Q.TELA_CEL[3] * CEL.h, dQ - 0.003, { from: tLiga }),
    L((w, h) => <Q.Etiqueta22 w={w} h={h} from={tTag} />, TAG.x, TAG.y, TAG.w, TAG.h, dQ - 0.002, { from: tTag }),
    // o adesivo do curso cobre o 96%
    L((w, h) => <Q.AdesivoTxt w={w} h={h} t0={tBundle} grande="BUNDLE" miudo="$$$ · MY COURSE" rot={8} />, ADES[0] + 10, ADES[1] - 4, AD_D * 1.25, AD_D * 1.25, dQ - 0.02, { from: tBundle }),
    // a gente
    ...elenco(MAX), ...elenco(BRODY), ...elenco(FRANK),
    luz,
  ],
  cam: camK };

export const SHOTS: Shot[] = [S6];
// sem nada na tela fora do mundo: este capítulo não exporta TELA
