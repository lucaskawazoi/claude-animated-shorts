// Capítulo 3 do episódio da lavanderia («The Economics Of», filme em camadas, 10/12/2026): a pista 2, falas pista2-1 a
// pista2-8 (96,64–172,88 s). Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md. Um plano só, na sala dos fundos
// (cen-lav-fundos), com a câmera que anda, pousa e segura. O Frank perto da pia, o Max ao lado da conta e do hidrômetro,
// o Brody na frente do quadro de luz:
//   abre vazio em [0,0] → o Max surge e bate a CONTA DE ÁGUA na parede («Clue two», etiqueta CLUE 2) → aponta as máquinas;
//   o Brody joga a moeda que gira («spin?»), ergue a folha do vendedor («seller»), os braços cheios de dinheiro («cash»)
//   → o Frank esfregando o chão: «Everybody lies» (impacto), o polegar, a página do guia da CLA («buying guide»)
//   → o Max ajoelha no hidrômetro («water meter», impacto: ponteiro e odômetro) → a água corre no cano até a lavadora
//   («+1 LOAD») → o Max escreve o método na conta (GALLONS ÷ GAL/WASH = LOADS × PRICE = INCOME) → ergue a página do guia
//   do IRS («IRS», impacto; selo «IRS audit guide for laundromats, June 2000») → a folha do vendedor ganha «$18,000/mo»
//   → a conta: 100,000 galões, −5% (o Frank esfregando), 35, ≈ 2,700, $5, < $14,000 → o X no 18 mil («eighteen», impacto),
//   «$4,000/mo», MADE UP → quatro maços caem ao lado do Frank («almost four times», selo BizBuySell), «> $100,000», o Frank
//   esfrega e o dinheiro some → o Brody «Easy» → o Max ajoelha e espeta a bandeira vermelha; «empty» (impacto): o ponteiro
//   dispara e o vidro do hidrômetro mostra a loja à noite → o Brody bate o adesivo «Subscribe», o «96%» no peito, o celular
//   no tripé («witnesses») → mergulho no vidro do hidrômetro, que vira cen-lav-noite (capítulo 4).
import React from "react";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { BGP, F, K, O, clamp, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, FONT, asp } from "./camadas";
import type { V2 } from "./camadas";
import * as P from "./pecas";
import * as Q from "./pecas3";
import PAL from "./palavras-episodio.json";
import CX from "./caixas.json";

// ---------- tempo da voz ----------
type Wd = { text: string; start: number; end: number; quem?: string; trecho?: string };
const TODAS = PAL as Wd[];
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
// n-ésima ocorrência da palavra dentro da fala pista2-<fala> (maiúscula e pontuação não contam)
const pal = (fala: number, txt: string, n = 1) => {
  let k = 0;
  for (const x of TODAS) if (x.trecho === `pista2-${fala}` && nrm(x.text) === nrm(txt) && ++k === n) return x;
  throw new Error(`palavra ${txt} ${n} em pista2-${fala}`);
};
const fw = (fala: number, txt: string, n = 1) => pal(fala, txt, n).start;
export const A = 96.64, B = 172.88;           // início desta tabela e do capítulo seguinte (costura fixa)

// ---------- geometria da sala dos fundos ----------
// Horizonte na linha 450 da pintura e câmera da pintura a 0,95 m (a borda da pia, de ≈ 0,95 m, cai no horizonte).
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const HOR = 450, CAMH = 0.95;
// altura da IMAGEM de cada pose em metros
const MT = (s: string) => s === "max-agacha" ? 1.3 : s === "frank-esfrega" ? 1.5 : s === "max-surge" ? 2.1
  : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
const pos = (src: string, px: number, py: number, d: number, flip = false, m = MT(src)): Pos => {
  const [x, y] = Wp(px, py, d); return { src, x, y, d, hw: (m * ((py - HOR) / CAMH) * PX * d) / F, flip };
};
const como = (p: Pos, src: string, flip = p.flip): Pos => ({ ...p, src, flip, hw: (p.hw * MT(src)) / MT(p.src) });
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], ...extra });
const CXS = CX as Record<string, number[]>;
// fatias, todas nítidas (o capítulo abre colado na foto do portal, que é nítida)
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, sharp: true, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
// Distâncias: o aquecedor está partido entre p1 e p2 (uma faixa da frente dele caiu em p2) e, nas distâncias sugeridas
// (32,53 e 18,36), a faixa descolava do corpo a cada passo da câmera. Aqui p2 fica junto de p1 (a parede do fundo) e o fundo
// p0 logo atrás; a pia e a lavadora da frente (p3, p4) seguem perto e somem quando a câmera passa por elas.
const DSF = [34.5, 32.53, 32.4, 8.92, 6.0];
const dW = 32.36, dP = 32.25, DC = 32.3;       // parede (conta, hidrômetro), gente, alvo da câmera
const V = (px: number, py: number): V2 => Wp(px, py, DC);
// peça em HTML com centro e tamanho em px da pintura, na profundidade d
const HP = (node: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d); return H0(node, x, y, d, (wp * PX * d) / F, (hp * PX * d) / F, extra);
};
// imagem com centro e altura em px da pintura
const OP = (img: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d); return O(img, x, y, d, (hp * PX * d) / F, { sharp: true, ...extra });
};
// ponto da pose (fração da imagem) → px da pintura
const toPx = (p: Pos, fx: number, fy: number): V2 => { const [x, y] = ponto(p, fx, fy); return [768 + (x * F) / p.d / PX, 512 + (y * F) / p.d / PX]; };
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.16 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
// pose de t0 a t1 (to exclusivo), com pulo na entrada
const fase = (p: Pos, t0: number, t1: number, extra: Partial<Layer> = {}): Layer => em(p, { from: t0, to: t1, mv: pulo(t0), ...extra });

// ---------- objetos da parede ----------
// A conta de água: centro (695, 262) da pintura, 200 × 294 (entre o aquecedor e o medidor de gás).
const CONTA: V2 = [695, 262], CW = 200, CH = 294;
// O hidrômetro no cano de baixo (linha 538 da pintura), 280 px de largura; o eixo dos tubos (0,63 da imagem) no cano.
const HID_W = 280, HID_H = (HID_W * 634) / 988, HID: V2 = [760, 538 - (0.63 - 0.5) * HID_H];
// o vidro do mostrador na imagem: centro (0,497; 0,26), raios 173 × 120 px de 988 × 634
const DIAL: V2 = [HID[0] + (0.497 - 0.5) * HID_W, HID[1] + (0.26 - 0.5) * HID_H], DRX = (173 / 988) * HID_W, DRY = (120 / 634) * HID_H;

// ---------- elenco: lugares (px da pintura do pé) ----------
const FR = pos("frank-esfrega", 300, 768, dP - 0.04);                 // o Frank perto da pia e do balde
const MX = pos("max-aponta", 520, 725, dP);                           // o Max à esquerda da conta, olhando para ela
const BR = pos("brody-ouve", 1060, 772, dP - 0.05);                   // o Brody na frente do quadro de luz (a lavadora do fundo livre)
const MXK = pos("max-agacha", 523, 725, dP);                          // o Max ajoelhado à esquerda do hidrômetro

// ---------- tempos ----------
const T_BATE = 97.27;                              // a conta bate na parede (fim de «two.»)
const T_K1 = fw(3, "But") + 0.05;                  // o Max ajoelha no hidrômetro
const T_ESC = 115.9;                               // levanta e escreve na conta
const T_IRS0 = fw(3, "This"), T_IRS = fw(3, "IRS");
const T_LADO = fw(4, "eighteen", 2);               // o X no 18 mil
const T_K2 = fw(7, "The"), T_FLAG = fw(7, "red"), T_EMPTY = fw(7, "empty");
const T_SOBE = fw(7, "The", 2);                    // o Max levanta («The water never lies»)
const T_METER = fw(3, "meter.");

// odômetro (galões) e ponteiro: corre devagar; três cargas de 35 enquanto a água corre; no «meter» acende; no «empty» dispara
const cargas = (t: number) => Math.min(3, Math.max(0, Math.floor((t - 114.15) / 0.55) + 1)) * 35;
const galoes = (t: number) => 48217 + (t - A) * 0.35 + cargas(t) + (t > T_EMPTY ? (t - T_EMPTY) * 260 + Math.pow(t - T_EMPTY, 2) * 90 : 0);
const giro = (t: number) => (t - A) * 40 + (t > T_METER ? Math.min(t - T_METER, 0.8) * 500 : 0) + (t > T_EMPTY ? (t - T_EMPTY) * 1400 : 0);
const brilho = (t: number) => (t >= T_METER ? Math.exp(-(t - T_METER) / 0.35) : 0) + (t >= T_EMPTY ? 0.5 * Math.exp(-(t - T_EMPTY) / 0.4) : 0);
const noite = (t: number) => Math.min(lin(t, T_EMPTY, T_EMPTY + 0.25), 1 - lin(t, 162.9, 163.3));

// ---------- câmera ----------
const C = (t: number, px: number, py: number, z: number, r = 0, e: Key[5] = "io"): Key => K(t, V(px, py), z, r, e);
const PORTAL_D = dW - 0.04, PORTAL_HP = 72;           // a pintura do portal (1,5:1) enche 1400 px em b; o vidro em volta dela já cobre o quadro
const PORTAL_C: V2 = Wp(DIAL[0], DIAL[1], PORTAL_D);
const Z_MERG = 12.5, T_MERG = 171.95, DE_MERG: V2 = V(1050, 360);
const CAM: Key[] = [
  C(A, 768, 512, 0, 0),
  // «Clue two.»: pousa no Max e na conta que bate na parede
  C(97.2, 640, 330, 8, -1, "o"), C(97.85, 646, 338, 8.6, 0, "l"),
  // «how many times do those machines really spin?»: o Max aponta, a câmera vai ao Brody e à moeda
  C(98.7, 1035, 370, 12, 1, "io"), C(100.15, 1040, 366, 12.6, 0, "l"),
  // «The seller will tell you.»: a folha do vendedor
  C(100.55, 1060, 340, 15, 0, "o"), C(101.4, 1064, 344, 15.4, -1, "l"),
  // «It's a cash business.»: recua para a chuva de notas
  C(101.85, 1040, 330, 12.5, 0, "o"), C(102.9, 1044, 334, 12.9, 1, "l"),
  // «He can tell you anything.» → chicote até o Frank, que esfrega o chão (o Max escuta ao fundo)
  C(103.72, 490, 470, 10, 0, "io"), C(105.2, 492, 466, 10.8, -1, "l"), C(106.35, 488, 470, 11.2, 0, "l"),
  // «a laundry expert, quoted in the industry's own buying guide.»: a página na mão do Frank
  C(107.05, 316, 330, 18, 0, "o"), C(109.95, 320, 336, 18.4, 1, "l"),
  // «But one thing in that building can't lie:» → a sala em três; «the water meter.»: colado no hidrômetro
  C(110.8, 650, 430, 7, 0, "io"), C(111.9, 660, 436, 7.6, -1, "l"),
  C(112.95, 740, 500, 18, 0, "o"), C(113.6, 745, 498, 18.4, 0, "l"),
  // «Every wash uses a known number of gallons.»: segue a água no cano até a lavadora
  C(114.55, 1080, 405, 11, 1, "io"), C(115.85, 1084, 403, 11.4, 0, "l"),
  // «Gallons on the bill, divided by…»: a conta, travada enquanto o Max escreve
  C(116.45, 690, 250, 15.6, 0, "o"), C(121.9, 693, 254, 16.2, 0, "l"),
  // «This isn't a hack. By 2000, the IRS…»: a página do guia do IRS na mão do Max
  C(122.75, 600, 360, 13, 0, "io"), C(123.95, 610, 340, 18, 0, "o"), C(127.3, 614, 344, 18.6, -1, "l"),
  // «Buyers use it to catch the opposite.» → «Say the seller swears…»: a folha do Brody
  C(128.05, 1040, 350, 14, 0, "io"), C(129.55, 1044, 348, 14.5, 1, "l"),
  C(130.1, 1060, 335, 15.5, 0, "o"), C(132.95, 1064, 338, 15.9, 0, "l"),
  // «The water bill says one hundred thousand gallons»: chicote para a conta
  C(133.65, 655, 255, 15.5, 0, "io"), C(135.4, 658, 258, 15.8, 0, "l"),
  // «Take a little off for the sinks and the mop.»: o Frank esfregando, com a conta no quadro
  C(135.95, 490, 400, 10, 0, "io"), C(137.5, 494, 404, 10.4, 0, "l"),
  // «At thirty-five gallons…»: de volta à conta, travada
  C(138.0, 652, 252, 16, 0, "o"), C(143.55, 656, 256, 16.8, 0, "l"),
  // «Not eighteen.»: chicote para a folha do Brody (impacto no «eighteen»)
  C(T_LADO, 1060, 335, 15.5, 0, "o"), C(146.6, 1064, 338, 15.9, 0, "l"),
  // «These places sell for almost four times…»: o Frank e os maços
  C(147.3, 488, 520, 9, 0, "io"), C(150.3, 492, 522, 9.6, -1, "l"),
  C(151.2, 505, 528, 12, 0, "o"), C(154.3, 509, 530, 12.4, 0, "l"),
  // «So the water never lies. Easy.»: o Brody
  C(154.95, 1040, 350, 13, 0, "io"), C(156.65, 1044, 352, 13.5, 1, "l"),
  // «Almost.»: o Max; «red flag»: ajoelha e espeta a bandeira; «empty»: colado no vidro (a loja à noite lá dentro)
  C(157.2, 850, 350, 13, 0, "o"), C(157.75, 820, 380, 12.4, 0, "l"),
  C(158.7, 690, 490, 17, 0, "o"), C(160.4, 694, 492, 17.5, 0, "l"),
  C(T_EMPTY + 0.04, DIAL[0], DIAL[1], 24, 0, "o"), C(162.75, DIAL[0] + 2, DIAL[1] + 2, 24.4, 0, "l"),
  // «The water never lies. The seller still can.»: o Max de pé ao lado do hidrômetro
  C(163.3, 640, 400, 13, 0, "io"), C(165.1, 644, 404, 13.5, -1, "l"),
  // «Okay, noted. If you're still here, subscribe.»: o Brody e o adesivo na parede
  C(165.7, 1040, 350, 13, 0, "io"), C(166.4, 1043, 352, 13.3, 0, "l"),
  C(167.2, 960, 290, 16, 0, "o"), C(168.0, 963, 292, 16.3, 0, "l"),
  // «Max says the last clue…»: os dois; «my ninety-six percent»: o Brody e o adesivo no peito
  C(168.6, 790, 400, 8, 0, "io"), C(169.6, 794, 402, 8.4, 0, "l"),
  C(170.05, 1060, 335, 15, 0, "o"), C(171.2, 1063, 338, 15.3, 0, "l"),
  // «and I want witnesses.»: o Brody aponta o celular no tripé → mergulho no vidro do hidrômetro
  C(T_MERG, 1050, 360, Z_MERG, 0, "io"),
  // o último quadro do capítulo (5186 = 172,867 s) já é o enquadramento final: com o fim do mergulho em b, ele ficava em 94 %
  ...mergulho(T_MERG, Math.floor(B * 30) / 30, DE_MERG, Z_MERG, PORTAL_C, PORTAL_D, PORTAL_HP).slice(1),
];
const zc = (t: number) => camAt(CAM, t)[3];

// ---------- elenco no tempo ----------
// o Max: à esquerda da conta (escreve o método, ergue o IRS); vai para a direita dela para a conta com números (a mão na
// coluna da direita) e volta correndo para ajoelhar no hidrômetro na bandeira vermelha
const MXS = como(MX, "max-surge"), MXB = como(MX, "max-bate"), MXV = como(MX, "max-viseira"), MXE = como(MX, "max-escreve");
const MXG = como(MX, "max-guardanapo"), MXP = como(MX, "max-porta"), MXVF = como(MX, "max-viseira", true);
const MR = pos("max-aponta", 880, 725, dP, true);                    // à direita da conta, olhando para ela
const MRV = como(MR, "max-viseira"), MRE = como(MR, "max-escreve"), MRP = como(MR, "max-porta");
// desliza (com passinhos) da posição de antes até a nova, de t0 em dur s
const desde = (de: Pos, para: Pos, t0: number, dur: number, extra: (t: number) => object = () => ({})) => (t: number) => {
  const e = outC(lin(t, t0, t0 + dur));
  return { ...extra(t), dx: ((de.x - para.x) * F) / para.d * (1 - e), dy: -Math.abs(Math.sin(e * Math.PI * 3)) * 22 * (1 - e) };
};
const T_VAI = 129.0;                                             // vai para a direita da conta (fora do quadro do Brody até 129,3)
const maxL: Layer[] = [
  em(MXS, { from: 96.95, to: T_BATE - 0.02, mv: (t) => ({ dy: (1 - outC(lin(t, 96.95, 97.15))) * 300 }) }),
  fase(MXB, T_BATE - 0.02, fw(1, "So")),
  fase(MX, fw(1, "So"), 103.0),
  fase(MXVF, 103.0, T_K1),                                       // escuta o Frank, virado para ele
  fase(MXK, T_K1, T_ESC),
  fase(MXE, T_ESC, fw(3, "Times"), { mv: (t) => ({ ...pulo(T_ESC)(t), dy: -Math.abs(Math.sin(t * 8)) * 6 }) }),
  fase(MX, fw(3, "Times"), T_IRS0),
  fase(MXG, T_IRS0, fw(3, "Buyers"), { life: 0 }),
  fase(MXV, fw(3, "Buyers"), T_VAI),
  em(MRV, { from: T_VAI, to: fw(4, "The"), mv: desde(MXV, MRV, T_VAI, 0.6) }),
  fase(MR, fw(4, "The"), fw(4, "At")),
  fase(MRE, fw(4, "At"), fw(4, "under"), { mv: (t) => ({ ...pulo(fw(4, "At"))(t), dy: -Math.abs(Math.sin(t * 8)) * 6 }) }),
  fase(MR, fw(4, "under"), fw(5, "Four")),
  fase(MRP, fw(5, "Four"), fw(7, "Almost.")),
  fase(MRV, fw(7, "Almost."), T_K2),
  em(MXK, { from: T_K2, to: T_SOBE, mv: desde(MRV, MXK, T_K2, 0.5) }),
  fase(MX, T_SOBE, fw(7, "The", 3)),
  fase(MXP, fw(7, "The", 3), fw(8, "Max")),
  fase(MXV, fw(8, "Max"), B + 1),
];
// o Frank (esfregando, o corpo vai e vem)
const FRB = como(FR, "frank-bracos", false), FRP = como(FR, "frank-polegar", false), FRPA = como(FR, "frank-papel", true);
const FRE = como(FR, "frank-esfregao", false), FRC = como(FR, "frank-chao", true), FRW = como(FR, "frank-chave-inglesa", false);
const esfrega = (t0: number) => (t: number) => ({ ...pulo(t0)(t), dx: Math.sin(t * 6.5) * 16, rot: Math.sin(t * 6.5) * 1.5 });
const frankL: Layer[] = [
  em(FR, { from: 97.6, to: fw(2, "lies."), mv: esfrega(97.6) }),
  fase(FRB, fw(2, "lies."), fw(2, "That's")),
  fase(FRP, fw(2, "That's"), fw(2, "That's", 2)),
  fase(FRPA, fw(2, "That's", 2), T_K1, { life: 0 }),
  fase(FRE, T_K1, fw(4, "Take")),                               // apoiado no esfregão
  em(FR, { from: fw(4, "Take"), to: fw(5, "Four"), mv: esfrega(fw(4, "Take")) }),
  fase(FRP, fw(5, "Four"), fw(5, "These")),
  fase(FRC, fw(5, "These"), fw(5, "That's")),                  // aponta os maços no chão
  fase(FRP, fw(5, "That's"), fw(5, "for", 2)),
  em(FR, { from: fw(5, "for", 2), to: fw(6, "So"), mv: esfrega(fw(5, "for", 2)) }),
  fase(FRE, fw(6, "So"), T_SOBE),
  fase(FRW, T_SOBE, B + 1),                                      // a chave inglesa no ombro
];
// o Brody
const BRM = como(BR, "brody-moeda"), BRN = como(BR, "brody-anuncio"), BRD = como(BR, "brody-dinheiro"), BRNS = como(BR, "brody-anuncio-susto");
const BREU = como(BR, "brody-eu"), BRAD = como(BR, "brody-adesivo", true), BRMD = como(BR, "brody-mede");
// o celular no tripé à direita do Brody: chega fora do quadro (158,3) e está lá quando a câmera volta a ele
const TRIPE = pos("tripe-celular", 1330, 776, BR.d + 0.02, false, 1.35);
const T_SUB = fw(8, "subscribe."), T_96 = fw(8, "ninety-six"), T_WIT = fw(8, "and");
// o Brody dá uns passos para a direita (sai da frente do cano) quando a câmera desce ao hidrômetro e volta, fora do quadro,
// enquanto ela está na página do IRS
const SAI = 112.95, VOLTA = 125.0, DESVIO = 270;
const afasta = (t: number) => {
  const e = outC(lin(t, SAI, SAI + 0.5)) - outC(lin(t, VOLTA, VOLTA + 0.6));
  const anda = (t > SAI && t < SAI + 0.5) || (t > VOLTA && t < VOLTA + 0.6);
  return { dx: DESVIO * PX * e, dy: anda ? -Math.abs(Math.sin(t * 19)) * 14 : 0 };
};
const brodyL: Layer[] = [
  fase(BR, 97.6, fw(1, "machines")),
  fase(BRM, fw(1, "machines"), fw(1, "seller"), { life: 0 }),
  fase(BRN, fw(1, "seller"), fw(1, "cash"), { life: 0 }),
  fase(BRD, fw(1, "cash"), fw(1, "He")),
  em(BRN, { from: fw(1, "He"), to: T_LADO, life: 0, mv: (t) => ({ ...pulo(fw(1, "He"))(t), ...afasta(t) }) }),
  fase(BRNS, T_LADO, fw(6, "So"), { life: 0 }),
  fase(BR, fw(6, "So"), fw(6, "Easy.")),
  fase(BREU, fw(6, "Easy."), fw(8, "Okay,")),
  fase(BR, fw(8, "Okay,"), T_SUB - 0.05),
  fase(BRAD, T_SUB - 0.05, fw(8, "Max"), { life: 0 }),
  fase(BR, fw(8, "Max"), fw(8, "my")),
  fase(BREU, fw(8, "my"), T_WIT, { life: 0 }),
  fase(BRMD, T_WIT, B + 1, { life: 0 }),
  em(TRIPE, { from: 158.3, life: 0 }),
];
// a folha na mão do Brody: caixa do papel em cada pose (fração da imagem, medida no recorte)
const PAPEL: Record<string, [number, number, number, number]> = { "brody-anuncio": [0.234, 0.272, 0.773, 0.448], "brody-anuncio-susto": [0.219, 0.257, 0.779, 0.44] };
const folha = (p: Pos, t0: number, t1: number): Layer => {
  const [x0, y0, x1, y1] = PAPEL[p.src], a = toPx(p, x0, y0), b = toPx(p, x1, y1);
  return HP((w, h) => <Q.FolhaVendedor w={w} h={h} numero={fw(4, "eighteen")} sobe={fw(3, "opposite.")} risca={T_LADO} quatro={fw(5, "Four")} carimbo={fw(5, "made")} />,
    (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, p.d - 0.005, b[0] - a[0], b[1] - a[1], { from: t0, to: t1, mv: (t) => ({ ...pulo(t0)(t), ...afasta(t) }) });
};

// ---------- a conta ----------
const L3 = (txt: string, t0: number, dur: number): [string, number, number] => [txt, t0, dur];
const LINHAS: Q.Linha[] = [
  { esq: L3("GALLONS", fw(3, "Gallons"), 0.4), dir: [L3("100,000", fw(4, "one") + 0.05, 0.4), L3("−5%", fw(4, "sinks"), 0.3)] },
  { esq: L3("÷ GAL/WASH", fw(3, "divided"), 0.9), dir: [L3("35", fw(4, "thirty-five"), 0.3)] },
  { esq: L3("= LOADS", fw(3, "every", 2), 0.5), dir: [L3("≈ 2,700", fw(4, "twenty-seven"), 0.5)] },
  { esq: L3("× PRICE", fw(3, "Times"), 0.5), dir: [L3("$5", fw(4, "Five"), 0.25)] },
  { esq: L3("= INCOME", fw(3, "real"), 0.6), dir: [L3("< $14,000", fw(4, "under"), 0.6)] },
];
const contaL: Layer = HP((w, h) => <Q.Conta w={w} h={h} t0={T_BATE} uso={fw(4, "one") + 0.05} linhas={LINHAS} circula={fw(4, "gallons")} selo={fw(4, "Say")} />,
  CONTA[0], CONTA[1], dW - 0.005, CW, CH, { from: T_BATE });
// círculo em volta do «< $14,000» no fim de «thousand.» (última linha, coluna da direita)
const T_14 = fw(4, "thousand", 3);
const circ14 = HP((w, h) => <Q.Volta3 w={w} h={h} t0={T_14} />, CONTA[0] - CW / 2 + 0.07 * CW + 0.86 * CW * 0.74, CONTA[1] - CH / 2 + (0.37 + 0.28 * 0.9) * CH,
  dW - 0.006, 0.4 * CW, 0.05 * CH, { from: T_14 });

// ---------- o hidrômetro ----------
// o hidrômetro não está no portal do cap. 2: entra depois da costura, caindo no cano com um quique (96,95–97,32 s),
// antes de o Max bater a conta
const T_HID = 96.95;
const queda = (t: number) => {
  const p = t - T_HID;
  const dy = p < 0.22 ? -(1 - (p / 0.22) ** 2) * 320 : p < 0.37 ? -Math.sin(((p - 0.22) / 0.15) * Math.PI) * 26 : 0;
  return { dy };
};
const hidL: Layer[] = [
  OP("hidrometro", HID[0], HID[1], dW, HID_H, { from: T_HID, mv: queda }),
  HP((w, h) => <Q.Mostrador3 w={w} h={h} giro={giro} gal={galoes} noite={noite} brilho={brilho} />, DIAL[0], DIAL[1], dW - 0.01, 2 * DRX, 2 * DRY, { from: T_HID, mv: queda }),
  // a água que corre do hidrômetro pelo cano até a lavadora do fundo, e as cargas que ela conta
  HP((w, h) => <Q.Fluxo w={w} h={h} de={fw(3, "Every") - 0.1} ate={T_ESC + 0.3} esp={h * 0.07}
    pontos={[[0.0, 0.4], [0.62, 0.4], [0.73, 0.1]]} fichas={[{ t: 114.15, x: 0.62, y: -1.5 }, { t: 114.7, x: 0.62, y: -1.5 }, { t: 115.25, x: 0.62, y: -1.5 }]} />,
    1080, 550, dW - 0.012, 360, 100),
  // a bandeira vermelha espetada no alto do hidrômetro
  HP((w, h) => <Q.Bandeira w={w} h={h} from={T_FLAG} />, HID[0] + 75, HID[1] - HID_H / 2 - 30, dW - 0.015, 96, 80, { from: T_FLAG }),
];

// ---------- a página do guia da CLA, na mão do Frank (o papel da pose fica na quina de baixo, à direita) ----------
const PAG = (() => { const m = toPx(FRPA, 0.92, 0.245); return [m[0] - 42, m[1] - 50] as V2; })();
const frankPag = HP((w, h) => <Q.PaginaCLA w={w} h={h} from={fw(2, "That's", 2)} />, PAG[0], PAG[1], dP - 0.06, 150, 196, { from: fw(2, "That's", 2), to: T_K1 });

// ---------- a página do guia do IRS, na mão do Max ----------
const IRS: V2 = (() => { const m = toPx(MXG, 0.7, 0.283); return [m[0] + 60, m[1] - 50] as V2; })();
const maxIRS = HP((w, h) => <Q.PaginaIRS w={w} h={h} from={T_IRS0} vira={T_IRS} sublinha={fw(3, "audit")} seta={fw(3, "hiding")} />, IRS[0], IRS[1], dP - 0.07, 176, 228,
  { from: T_IRS0, to: fw(3, "Buyers") });

// ---------- peças do Brody ----------
const moedaB = (() => { const m = toPx(BRM, 0.83, 0.26); return HP((w, h) => <Q.MoedaGira w={w} h={h} t0={fw(1, "really")} dur={0.75} />, m[0], m[1] - 70, BR.d - 0.01, 50, 150,
  { from: fw(1, "really"), to: fw(1, "really") + 0.8 }); })();
// notas que chovem em volta do Brody no «cash»
const notas: Layer[] = Array.from({ length: 8 }, (_, i) => {
  const t0 = fw(1, "cash") - 0.25 + i * 0.09, x0 = 960 + P.r01(i, 2) * 300, v = 620 + P.r01(i, 3) * 260;
  return OP("nota-dolar", x0, -60, BR.d - 0.02 - i * 0.003, 34, { from: t0, to: fw(1, "He") + 0.5, sharp: false,
    mv: (t) => ({ dy: (t - t0) * v * PX, dx: Math.sin((t - t0) * 3 + i) * 40, rot: (t - t0) * (i % 2 ? 160 : -160) }) });
});
const adesivo = (() => { const m = toPx(BRAD, 0.93, 0.17); return HP((w, h) => <Q.AdesivoInscreva w={w} h={h} t0={T_SUB} />, m[0] - 10, m[1] + 4, BR.d + 0.04, 120, 44, { from: T_SUB }); })();
const peito96 = (() => { const m = toPx(BREU, 0.52, 0.31); return HP((w, h) => <P.Adesivo96 w={w} h={h} t0={T_96} rot={-8} />, m[0], m[1], BR.d - 0.01, 64, 64, { from: T_96, to: T_WIT }); })();
const peito96b = (() => { const m = toPx(BRMD, 0.52, 0.36); return HP((w, h) => <P.Adesivo96 w={w} h={h} t0={-1} rot={-8} />, m[0], m[1], BR.d - 0.01, 64, 64, { from: T_WIT }); })();
const rec = (() => { const m = toPx(TRIPE, 0.5, 0.0); return HP((w, h) => <P.Rec w={w} h={h} from={T_WIT} />, m[0], m[1] - 12, TRIPE.d - 0.01, 46, 15, { from: T_WIT }); })();

// ---------- os maços que caem ao lado do Frank e somem ----------
const T_MAC = [fw(5, "almost"), fw(5, "almost") + 0.28, fw(5, "four", 2), fw(5, "times")];
const T_PUF = fw(5, "never");
const PILHA: V2 = [520, 680];
const macos: Layer[] = T_MAC.map((t0, i) => OP("maco-notas", PILHA[0] + (i % 2 ? 6 : -4), PILHA[1] - 32 - i * 26, dP - 0.07 - i * 0.002, 64, {
  from: t0, to: T_PUF + 0.08, mv: (t) => { const e = outC(lin(t, t0, t0 + 0.22)); return { dy: -(1 - e) * 260, rot: (1 - e) * (i % 2 ? 25 : -25) + (i % 2 ? 3 : -2) }; } }));
const pilhaTag = HP((w, h) => <Q.TagSelo w={w} h={h} from={fw(5, "four", 2)} txt="× almost 4" selo={"BizBuySell:\nmedian 3.5× (2021–25);\n2025 ≈ 3.7–4.1×"} />,
  495, 330, dP - 0.08, 200, 100, { from: fw(5, "four", 2), to: T_PUF + 0.15 });
const pilha100 = HP((w, h) => <Q.Carimbo3 w={w} h={h} from={fw(5, "hundred")} txt="> $100,000" />, 525, 595, dP - 0.09, 200, 58, { from: fw(5, "hundred"), to: T_PUF + 0.1 });
const puf = HP((w, h) => <P.Puf w={w} h={h} t0={T_PUF} />, 520, 620, dP - 0.1, 230, 230, { from: T_PUF, to: T_PUF + 0.6 });

// ---------- o portal do fim: a loja à noite no vidro do hidrômetro ----------
const portal: Layer = (() => {
  const w = 2 * DRX * PX, h = 2 * DRY * PX;            // a caixa do vidro; o recorte é a elipse dele do começo ao fim
  return { html: <Q.PortalElipse w={w} h={h} bg="cen-lav-noite" pw={(1.5 * PORTAL_HP) / w} ph={PORTAL_HP / h} aparece={[171.95, 172.25]} />,
    w, h, x: (PORTAL_C[0] * F) / PORTAL_D, y: (PORTAL_C[1] * F) / PORTAL_D, d: PORTAL_D, sharp: true, from: 171.9 };
})();

// ---------- o plano ----------
const sF: Shot = {
  a: A, b: B, fade: 0, focus: DC, cam: CAM,
  hits: [fw(2, "lies."), T_METER, T_IRS, T_LADO, T_EMPTY],
  atmos: { poeira: 12, seed: 33, raios: { x: 0.14, ang: -24, forca: 0.22 } },
  layers: [FONT,
    // a pia e a lavadora da frente somem quando a câmera passa por elas
    ...fatias("cen-lav-fundos", DSF, (i) => i === 4 ? { mv: (t: number) => ({ o: 1 - lin(zc(t), 2.6, 4.2) }) } : i === 3 ? { mv: (t: number) => ({ o: 1 - lin(zc(t), 4.4, 6.4) }) } : {}),
    ...hidL, contaL, circ14,
    ...maxL, ...frankL, ...brodyL,
    folha(BRN, fw(1, "seller"), fw(1, "cash")), folha(BRN, fw(1, "He"), T_LADO), folha(BRNS, T_LADO, fw(6, "So")),
    frankPag, maxIRS, moedaB, ...notas, adesivo, peito96, peito96b, rec,
    ...macos, pilhaTag, pilha100, puf,
    portal,
  ],
};

export const SHOTS: Shot[] = [sF];
// para o índice do capítulo (quadros parados): as palavras deste capítulo
export const WS3 = TODAS.filter((x) => (x.trecho ?? "").startsWith("pista2-"));
void clamp;
