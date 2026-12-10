// «Nesse mundo» 9 · Elogiou, levou — plano D: a sala, 2ª parte (T_CD = 41,2 → T_DE = 68,0). Montador D.
// Emenda sem corte com o C: as camadas do C seguem (convidados, garfo, Kombi, quadro do palhaço, a TV já fora), a câmera
// continua a deriva do C (1ª chave em T_CD − 1/30) e a Lívia de sorriso de canto é a mesma camada (mesmo lugar e tamanho).
// Decupagem: videos/nesse-mundo/ep9-elogiou-levou/plano.md (my-hub); tempos: ./words.json.
// Quem está onde (px da pintura cen-sala 1024×1536, tudo em d 12 como no C, menos a parede do fundo):
// - a Lívia começa em (420, 985) como no C; enquanto a câmera está além da sala (mergulho no quadro, 45,0) ela passa para
//   (≈ 510, 1000), entre o sofá e a saída, e de lá aponta o sofá;
// - a sogra de pé embaixo do quadro, na frente dos convidados (660, 905) — o sofá fica do outro lado da sala, à esquerda;
//   sai fora de quadro (53,6, câmera na visita) e senta no sofá fora de quadro (55,6, câmera no Robson), com o quadro na
//   frente, entre ela e o Wesley (o retrato de família);
// - o Wesley largado no último assento do sofá (320, 855); a visita entra andando pela esquerda (52,5) até a frente do
//   braço do sofá (170, 1080) e sai fora de quadro (55,6);
// - o rapaz do carreto pela janela (no vidro da esquerda, ao lado da Kombi) e, no fim, entrando com o carrinho pela saída
//   da direita, por trás do Robson;
// - o Robson na saída da direita, na frente da mesa (pé em y 1250), sempre virado para a saída (acena por cima do ombro).
// Câmera: move, POUSA e SEGURA (regra do formato). Corte seco só nas pancadas: em 61,5 (1º carimbo) do Robson para o trio
// e, depois do 3º carimbo, do trio de volta ao Robson já desmontado (o rapaz do carreto entra por trás dele, pela mesma saída).
// Dois mergulhos: no olho do palhaço (corte para o olho da sogra) e, no fim, num branco do papel do romaneio.
import React from "react";
import { camAt } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K, O, DIM, asp, clamp, outC } from "../kit";
import { H, Pf, STAMPL, Wc, lin, useNow } from "../camadas"; // FONT vem nas camadas do C
import type { V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_CD, T_DE, CARIMBOS_FAMILIA } from "./tempos";
import { SALA, PALHACO, D_P0, D_P3 } from "./c-entrada";
import { SHOTS_C } from "./c-sala";
import { Romaneio, CAVEAT } from "./a-porta";
import { ultimo } from "./b-fachada";

const D = D_P3;              // a sala inteira em 12 (c-entrada); quem pisa no chão também
const PXC = SALA.h / SALA.H; // px de tela (z = 0) por px da pintura
const F = 10;
const W = (px: number, py: number, d: number): V2 => Wc(SALA, px, py, d);
const fr = (t: number) => Math.round(t * 30) / 30; // tempo de um quadro exato
const alt = (py: number) => 0.83 * (py - 456);    // altura de quem está de pé com o pé em y (Lívia 439 em 985, Robson 460 em 1010)

// ---------- tempos (palavras: ./words.json) ----------
const T_QUADRO = 43.797, T_LINDO = 44.97, T_NE = 45.368;
const T_FUI = 46.168, T_NORA = 47.305;
const T_E = 47.805, T_WES = 48.978, T_OITO = 49.303, T_SOFA = 50.882, T_GENTE = 51.207, T_NE2 = 52.095;
const T_OPA = 52.395, T_OPA_FIM = 52.839, T_QUE = 53.239, T_PIJAMA = 53.448, T_LISTRADO = 54.063, T_LIS_FIM = 54.609;
const T_NAO = 57.69, T_FAMILIA = 58.654, T_ALI = 59.037, T_CUNHADO = 60.22;
const T_TCHAU = 60.52, T_LINDA = 61.442;
const [C1, C2, C3] = CARIMBOS_FAMILIA;
const T_BRINDA = 62.55;
const L_SOGRA = 64.78, L_WESLEY = 65.45, L_PALHACO = 66.29, T_VOLUMES = 67.369;
// arrumação fora de quadro
const T_TROCA = 45.0;   // a câmera já passou da sala (z > 12, só a parede do fundo aparece): a Lívia muda de lugar, entram sogra, Wesley e visita
const T_SOGRA_SAI = 53.6, T_SOFA_ENTRA = 55.6; // a sogra e o quadro saem com a câmera na visita e chegam ao sofá com ela no Robson
const F_CORTE = 1375;   // 45,833: corte do olho do palhaço para o olho da sogra (1º quadro dela)
const F_MERG = 1361;    // 45,367: começa o mergulho no olho (fim de «né?»)
const F_PANCADA = Math.round(C1 * 30); // 1845: corte seco do Robson para o trio, no 1º carimbo
const F_ROB = Math.round(C3 * 30) + 7;  // 1882 (62,733): corte seco do trio de volta ao Robson (o 3º carimbo já leu)

// ---------- a câmera mira pontos da pintura (como no C) ----------
type Alvo = [number, number, number];
const mira = ([px, py, d]: Alvo, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = W(px, py, d), k = (d - z) / 10;
  return [wx - (sx - 540) * k, wy - (sy - 960) * k];
};
const Km = (t: number, a: Alvo, z: number, sx: number, sy: number, e?: Key[5]): Key => K(t, mira(a, z, sx, sy), z, 0, e);
// mira um ponto de MUNDO (x, y) na profundidade d
const miraW = ([x, y]: V2, d: number, z: number, sx = 540, sy = 960): V2 => [x - ((sx - 540) * (d - z)) / 10, y - ((sy - 960) * (d - z)) / 10];

// ---------- gente: poses com a cabeça no mesmo lugar (a troca de recorte não pula o rosto) ----------
const cabX = (src: string, hx: number, ph: number, flip: boolean) => hx - (flip ? -1 : 1) * ((DIM[src].head?.[0] ?? 0.5) - 0.5) * ph * asp(src);
const cab = (src: string, px: number, py: number, ph: number, flip = false): Alvo => {
  const [fx, fy] = DIM[src].head ?? [0.5, 0.2], w = ph * asp(src);
  return [px + (flip ? -1 : 1) * (fx - 0.5) * w, py - ph + fy * ph, D];
};
const pop = (from: number) => (t: number): Mv => ({ s: t >= from && t < from + 0.15 ? 1 + 0.05 * (1 - (t - from) / 0.15) : 1 });
type Pose = { src: string; px: number; py: number; ph: number; flip: boolean; from: number; to: number };
const pose = (src: string, hx: number, py: number, ph: number, flip: boolean, from: number, to: number): Pose =>
  ({ src, px: cabX(src, hx, ph, flip), py, ph, flip, from, to });
const camada = (p: Pose, extra: Partial<Layer> = {}): Layer =>
  Pf(SALA, p.src, p.px, p.py, D, p.ph, { life: 0, flip: p.flip, from: p.from, to: p.to - 1e-3, mv: pop(p.from), ...extra });
const cabeca = (p: Pose): Alvo => cab(p.src, p.px, p.py, p.ph, p.flip);

// a Lívia: L0 = o lugar dela no C; L1 = entre o sofá e a saída (para apontar o sofá sem tapar ninguém)
const L0Y = 985, L0H = 439, L0X = 420;
const HX0 = cab("livia-canto", L0X, L0Y, L0H)[0];
const L1Y = 1000, L1H = (L0H * (L1Y - 456)) / (L0Y - 456), HX1 = 525;
const LV: Pose[] = [
  { src: "livia-canto", px: L0X, py: L0Y, ph: L0H, flip: false, from: T_CD, to: T_QUADRO },   // a mesma do C
  pose("livia-aponta", HX0, L0Y, L0H, false, T_QUADRO, T_TROCA),                               // aponta o quadro
  pose("livia-canto", HX1, L1Y, L1H, false, T_TROCA, T_E),                                     // olha a sogra
  pose("livia-aponta", HX1, L1Y, L1H, true, T_E, 52.2),                                        // aponta o sofá (o irmão)
  pose("livia-canto", HX1, L1Y, L1H, true, 52.2, T_NAO),                                       // olha o sofá
  pose("livia-aponta", HX1, L1Y, L1H, true, T_NAO, T_BRINDA),                                  // aponta a família
  pose("livia-brinda", HX1, L1Y, L1H, false, T_BRINDA, T_DE + 1),                              // ergue o copo
];
const LIVIA = LV.map((p, i) => camada(p, i === 0 ? { mv: undefined } : {}));
const LIV_CAB0 = cabeca(LV[0]), LIV_MAO: Alvo = [LV[1].px - (LV[1].ph * asp("livia-aponta")) / 2 + 0.95 * LV[1].ph * asp("livia-aponta"), L0Y - L0H + 0.29 * L0H, D];
const LIV_CAB1 = cabeca(LV[3]);

// a sogra de pé embaixo do quadro (braços cruzados), depois sentada no sofá
const S0X = 660, S0Y = 905, S0H = 0.92 * alt(S0Y);
const SOGRA_PE: Pose = { src: "cleide-bracos-cruzados", px: S0X, py: S0Y, ph: S0H, flip: false, from: T_TROCA, to: T_SOGRA_SAI };
const S1X = 167, S1Y = 935, S1H = 345; // sentada: o colo (mãos, ≈ metade do recorte) na altura do assento, o pé no chão
const SOGRA_SENTA: Pose = { src: "cleide-sentada", px: S1X, py: S1Y, ph: S1H, flip: false, from: T_SOFA_ENTRA, to: T_DE + 1 };
const SOGRA = [camada(SOGRA_PE, { mv: undefined }), camada(SOGRA_SENTA, { mv: undefined })];
const SOG_CAB = cabeca(SOGRA_PE);
// o olho dela (o da direita na tela, pupila em (340, 323) do recorte 552×1394), em mundo
const SOG_OLHO: V2 = (() => { const w = S0H * asp(SOGRA_PE.src); return W(S0X - w / 2 + (340 / 552) * w, S0Y - S0H + (323 / 1394) * S0H, D); })();
const SOG_OLHO_W = ((120 / 552) * S0H * asp(SOGRA_PE.src) * PXC * D) / F; // largura do branco do olho, em mundo

// o Wesley largado no sofá, controle na mão; «Opa.»: um pulinho
const WX = 320, WY = 855, WH = alt(WY); // o quadril no último assento (em 350 ele sentava no ar, depois do braço do sofá)
const wesMv = (t: number): Mv => { const p = clamp((t - T_OPA) / 0.3); return { dy: -22 * Math.sin(Math.PI * p), s: 1 + 0.03 * Math.sin(Math.PI * p) }; };
const WESLEY = Pf(SALA, "wesley-sofa", WX, WY, D, WH, { life: 0, from: T_TROCA, mv: wesMv });
const WES_CAB = cab("wesley-sofa", WX, WY, WH);

// a visita (a do plano B), de pé na frente do braço do sofá, olhando o Wesley
const VX = 170, VY = 1080, VH = alt(VY);
const T_VIS = 52.5; // entra andando pela esquerda depois do «né?», a tempo do «Que»
const visAnda = (t: number): Mv => { const p = clamp((t - T_VIS) / 0.65); return { dx: -300 * PXC * (1 - outC(p)), dy: p < 1 ? -10 * Math.abs(Math.sin((t - T_VIS) * 11)) : 0 }; };
const VISITA = Pf(SALA, "visita-fala", VX, VY, D, VH, { life: 0, from: T_VIS, to: T_SOFA_ENTRA, mv: visAnda,
  swap: [[T_PIJAMA, "visita-trava.png"], [T_LISTRADO, "visita-fala.png"]] });
const VIS_CAB = cab("visita-fala", VX, VY, VH);

// o rapaz do carreto do lado de fora, no vidro da esquerda (a Kombi está no da direita): ergue o carimbo em «Que» e baixa em «listrado»
const DUDU_JANELA = Pf(SALA, "dudu-encostado", 400, 572, D_P0 - 0.01, 70, { life: 0, from: T_TROCA, to: T_SOFA_ENTRA, shadow: false, sharp: true, // nítido como a Kombi
  swap: [[T_QUE, "dudu-carimba.png"], [T_LISTRADO, "dudu-encostado.png"]] });

// o Robson na saída da direita, TV debaixo do braço; anda devagar para a saída e para no chamado («Não»); acena por cima
// do ombro em «Tchau» e o sorriso desmonta no 1º carimbo
const RY = 1250, RH = alt(RY), RHX = 788;
const T_ROB = 54.9;
const robAnda = (t: number): Mv => { const p = clamp((t - T_ROB) / (T_NAO - T_ROB)); return { dx: -70 * PXC * (1 - p), dy: p < 1 ? -10 * Math.abs(Math.sin((t - T_ROB) * 9)) : 0 }; };
const RB: Pose[] = [
  pose("robson-tv", RHX, RY, RH, false, T_ROB, T_TCHAU),
  pose("robson-tchau", RHX, RY, RH, false, T_TCHAU, C1),
  pose("robson-desmonta", RHX, RY, RH, false, C1, T_DE + 1),
];
const ROBSON = [camada(RB[0], { mv: robAnda }), camada(RB[1]), camada(RB[2])];
const ROB_CAB = cabeca(RB[0]), ROB_CAB2 = cabeca(RB[1]), ROB_CAB3 = cabeca(RB[2]);

// ---------- o quadro do palhaço ----------
// na parede (o do C, figura PALHACO) até T_SOGRA_SAI; depois a marca clara; no sofá, na frente, entre a sogra e o Wesley
const QX = 244, QY = 808, QH = 150;
const QUADRO_SOFA = Pf(SALA, "quadro-palhaco", QX, QY, D, QH, { life: 0, from: T_SOFA_ENTRA, shadow: false, sharp: true });
// a marca do quadro na parede: o retângulo mais claro onde ele ficou anos (o bloco E abre nela)
const QW_P = (105 * DIM["quadro-palhaco"].w) / DIM["quadro-palhaco"].h; // 85 px da pintura (o quadro na parede tem 105 de altura)
export const Marca: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w * 0.06, top: h * 0.05, width: w * 0.88, height: h * 0.9, borderRadius: w * 0.07,
      background: "rgba(255,238,196,.62)", boxShadow: `0 0 ${w * 0.05}px ${w * 0.03}px rgba(255,238,196,.5)` }} />
    <div style={{ position: "absolute", left: w * 0.5 - w * 0.025, top: h * 0.02, width: w * 0.05, height: w * 0.05, borderRadius: "50%", background: "#5a4632" }} />
  </div>
);
const [MQX, MQY] = W(705, 405 - 105 / 2, D_P0 + 0.04); // centro do quadro na parede (pé em 405, 105 de altura), atrás dele
export const MARCA_QUADRO: Layer = H((w, h) => <Marca w={w} h={h} />, MQX, MQY, D_P0 + 0.04, (QW_P * PXC * (D_P0 + 0.04)) / F, (105 * PXC * (D_P0 + 0.04)) / F,
  { from: T_SOGRA_SAI });

// ---------- carimbos (como os do C) ----------
const Op = (src: string, px: number, py: number, d: number, ph: number, extra: Partial<Layer> = {}): Layer =>
  O(src, ...W(px, py, d), d, (ph * PXC * d) / F, extra);
// o carimbo do STAMPL, mas com tinta cheia e um halo claro: em «multiply» o vermelho sumia no roxo do casaco e no vermelho
// da pintura do palhaço (isolation: o multiply do Stamp mistura só dentro do grupo, ou seja, vira normal)
const Sp = (px: number, py: number, d: number, larg: number, from: number, rot: number, extra: Partial<Layer> = {}): Layer => {
  const L = STAMPL("ELOGIOU,\nLEVOU", ...W(px, py, d), d, (larg * PXC * d) / F, from, rot, extra);
  return { ...L, html: <div style={{ isolation: "isolate", filter: "drop-shadow(0 0 2px rgba(255,248,230,.95)) drop-shadow(0 0 5px rgba(255,248,230,.6))" }}>{L.html}</div> };
};
const desce = (px: number, py: number, d: number, from: number): Layer => Op("carimbo", px + 25, py - 60, d, 120, { from: from - 0.24, to: from + 0.24, sharp: true,
  mv: (t) => { const a = clamp((t - (from - 0.24)) / 0.24), b = clamp((t - from) / 0.24); return { dy: -620 * (1 - a * a) - 520 * b * b, rot: -8 + 8 * a, o: 1 - b }; } });
// separados, cada um legível sozinho: na sogra (ombro e peito do lado de fora, à esquerda), no meio da moldura do quadro (no rosto branco, um pouco acima do centro)
// e no peito do Wesley (à direita do quadro). Larguras (px da pintura): sogra 97–187, quadro 205–283, Wesley 307–405
const SELO_SOGRA: [number, number] = [S1X - 25, S1Y - 0.57 * S1H], SELO_QUADRO: [number, number] = [QX, QY - 0.64 * QH], SELO_WES: [number, number] = [WX + 36, WY - 0.5 * WH];
const CARIMBOS: Layer[] = [
  desce(...SELO_SOGRA, D - 0.04, C1), Sp(...SELO_SOGRA, D - 0.03, 90, C1, -8),
  desce(...SELO_QUADRO, D - 0.04, C2), Sp(...SELO_QUADRO, D - 0.03, 78, C2, 6),
  desce(...SELO_WES, D - 0.04, C3), Sp(...SELO_WES, D - 0.03, 98, C3, -9),
];

// ---------- o rapaz do carreto entra com o carrinho pela saída da direita (a do Robson) e o romaneio ----------
// Entra por trás do Robson (pé em 1150: atrás dele, 1250, e na frente da Lívia, 1000) e para à esquerda dele, a cabeça entre
// a dela e a do Robson; o recorte anda para a esquerda (o tênis da frente aponta para lá), sem espelhar
const DY_ = 1150, DH = alt(DY_), DX = 640, DX0 = 1100;
const DW = DH * asp("dudu-carrinho");
const T_ENTRA = F_ROB / 30, T_PARA = 63.5;
const passo = (t: number, k: number, alto: number, giro: number): Mv => ({ dy: -alto * Math.abs(Math.sin(t * k)), rot: giro * Math.sin(t * k) });
const duduAnda = (t: number): Mv => {
  const p = clamp((t - T_ENTRA) / (T_PARA - T_ENTRA)), q = outC(p);
  return { dx: (DX0 - DX) * PXC * (1 - q), ...(p < 1 ? passo(t - T_ENTRA, 11, 12, 2) : {}) };
};
const DUDU = Pf(SALA, "dudu-carrinho", DX, DY_, D, DH, { life: 0, from: T_ENTRA, mv: duduAnda });
// a prancheta dele (na mão da esquerda da tela), centro (197, 610) do recorte 861×1407
const CB: [number, number] = [DX - DW / 2 + (197 / 861) * DW, DY_ - DH + (610 / 1407) * DH];
// o romaneio no plano dele (12), logo depois dele na lista: o Robson, na frente, o tapa enquanto ele passa por trás
const D_R = D;
const RHP = 0.25 * DH, RH_W = (RHP * PXC * D_R) / F, RW_W = (RH_W * 550) / 750; // a prancheta desenhada (¼ da altura dele)
const [RCX, RCY] = W(CB[0] + 6, CB[1] - 8, D_R);
// o ponto do mergulho: um branco do papel abaixo da última linha (folha: entre as pautas 484 e 543, à direita da margem),
// em pontos da prancha 550×750 (a folha começa em (20, 52))
const ALVO_P: V2 = [20 + 330, 52 + 513.5];
const ALVO_W: V2 = [RCX + (ALVO_P[0] - 275) * (RW_W / 550), RCY + (ALVO_P[1] - 375) * (RW_W / 550)];
// escala total do papel (px de tela por ponto): segura legível em ≈ 1,87 (1400 px de altura); no último quadro 45 (a pauta fica a ±21 pontos)
const H_HOLD = 1400, S_HOLD = H_HOLD / 750, S_FIM = 45, DIST_MIN = 0.3;
const S_CAM = (S_HOLD * (RH_W * 10 / H_HOLD)) / DIST_MIN; // até aqui a câmera chega; o resto é escala da camada (só o papel no quadro)
const T_MERG2 = 67.4, T_FIM = ultimo(T_DE);
const sMerg = (t: number) => { const p = clamp((t - T_MERG2) / (T_FIM - T_MERG2)); return S_HOLD * Math.pow(S_FIM / S_HOLD, p * p * (3 - 2 * p) * 0.35 + p * p * 0.65); };
const escalaPapel = (t: number) => Math.max(1, sMerg(t) / S_CAM);
const RomaneioD: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return <Romaneio w={w} h={h} linhas={1 + lin(t, L_SOGRA, L_SOGRA + 0.35) + lin(t, L_WESLEY, L_WESLEY + 0.35) + lin(t, L_PALHACO, L_PALHACO + 0.35)} />;
};
const romMv = (t: number): Mv => {
  const a = duduAnda(t), ms = escalaPapel(t);
  // escala em volta do centro da camada; o ponto do mergulho fica parado: dx = (alvo − centro)(1 − s)
  return { dx: (a.dx ?? 0) + ((ALVO_W[0] - RCX) * (1 - ms) * F) / D_R, dy: (a.dy ?? 0) + ((ALVO_W[1] - RCY) * (1 - ms) * F) / D_R, rot: a.rot, s: ms };
};
const ROMANEIO = H((w, h) => <RomaneioD w={w} h={h} />, RCX, RCY, D_R, RW_W, RH_W, { from: T_ENTRA, mv: romMv });

// ---------- a câmera ----------
const cC = SHOTS_C[0].cam, k0 = camAt(cC, T_CD - 1 / 30);
// o quadro do palhaço na parede (figura do C): centro e o olho (o da direita na tela, (450, 405) do recorte 770×949)
const Q_ALT = PALHACO.hw, Q_LARG = Q_ALT * asp("quadro-palhaco");
const Q_C: V2 = [PALHACO.x, PALHACO.yF - Q_ALT / 2];
const Q_OLHO: V2 = [PALHACO.x - Q_LARG / 2 + (450 / 770) * Q_LARG, PALHACO.yF - Q_ALT + (405 / 949) * Q_ALT];
const Q_OLHO_W = (40 / 770) * Q_LARG; // o branco do olho (com a maquiagem em volta), em mundo
const DQ = PALHACO.d;
// a parede do fundo e o quadro, refeitos em d 60 no começo do mergulho (iguais na tela): o motor não chega a menos de 0,25
// de uma camada, e em 19,95 o olho do palhaço não passava de meia tela. Em 60 a câmera chega o quanto precisar.
const D_LONGE = 60;
const rebase = (L: Layer, d2: number, c: Key, extra: Partial<Layer> = {}): Layer => {
  const [, cx, cy, cz] = c, d = L.d, k = (d2 - cz) / (d - cz);
  const wx = cx + ((L.x * d) / F - cx) * k, wy = cy + ((L.y * d) / F - cy) * k;
  return { ...L, d: d2, x: (wx * F) / d2, y: (wy * F) / d2, h: (L.h * d * k) / d2, ...extra };
};
// pontos do mundo antigo (d) vistos no mundo novo (d2), com a câmera c
const reW = ([x, y]: V2, d: number, d2: number, c: Key): V2 => { const [, cx, cy, cz] = c, k = (d2 - cz) / (d - cz); return [cx + (x - cx) * k, cy + (y - cy) * k]; };

// pousos
const Z_Q = 15.0;                                   // no quadro, a sala já ficou para trás (z > 12)
const QPOUSO: Key = K(fr(T_LINDO), miraW(Q_C, DQ, Z_Q, 540, 760), Z_Q, 0, "o");     // o quadro no alto: o balão cabe embaixo
const QPOUSO2: Key = K(fr(T_NE), miraW(Q_C, DQ, Z_Q + 0.25, 540, 760), Z_Q + 0.25, 0, "l");
// travessia do plano da sala: em z 12 a câmera tem de estar no vão (pintura em d 12 entre x 330–760 e y 300–580: sem
// parede, teto nem gente), senão a parede da direita ou o teto, ampliados, tapam o quadro
const Z_X = 12.0, X_CRUZA = mira([700, 400, D], Z_X);
// mergulho no olho do palhaço: distância cai em log (acelerando), o olho vai ao centro
const mergOlho = (): Key[] => {
  const c0 = QPOUSO2, n = F_CORTE - F_MERG - 1;                      // quadros 1362…1374 (1361 = QPOUSO2)
  const olho = reW(Q_OLHO, DQ, D_LONGE, c0), olhoW = (Q_OLHO_W * (D_LONGE - c0[3])) / (DQ - c0[3]);
  const d0 = D_LONGE - c0[3], d1 = (olhoW * F) / 1150;               // no último quadro o branco do olho tem ≈ 1150 px
  const s0: V2 = [540 + ((olho[0] - c0[1]) * F) / d0, 960 + ((olho[1] - c0[2]) * F) / d0];
  return Array.from({ length: n }, (_, i) => {
    const s = (i + 1) / n, f = s * s * (0.6 + 0.4 * s), dist = d0 * Math.pow(d1 / d0, f), e = s * s * (3 - 2 * s);
    const z = D_LONGE - dist;
    return [(F_MERG + 1 + i) / 30, ...miraW(olho, D_LONGE, z, s0[0] + (540 - s0[0]) * e, s0[1] + (960 - s0[1]) * e), z, 0, "l"] as Key;
  });
};
// o recuo do olho da sogra até o rosto e o tronco
const SOG_POUSO_Z = 8.0, SOG_POUSO: [number, number] = [540, 920];
const recuoSogra = (): Key[] => {
  const z0 = D - (SOG_OLHO_W * F) / 1150, n = 13; // quadros 1375…1387 (até 46,23)
  const cabW = W(SOG_CAB[0], SOG_CAB[1], D), z1 = SOG_POUSO_Z;
  // onde o olho fica na tela quando o rosto pousa
  const ex = SOG_POUSO[0] + ((SOG_OLHO[0] - cabW[0]) * F) / (D - z1), ey = SOG_POUSO[1] + ((SOG_OLHO[1] - cabW[1]) * F) / (D - z1);
  return Array.from({ length: n }, (_, i) => {
    const s = i / (n - 1), q = 1 - Math.pow(1 - s, 3), dist = (D - z0) * Math.pow((D - z1) / (D - z0), q), z = D - dist;
    return [(F_CORTE + i) / 30, ...miraW(SOG_OLHO, D, z, 540 + (ex - 540) * q, 960 + (ey - 960) * q), z, 0, "l"] as Key;
  });
};
const TRIO: Alvo = [270, 700, D];
const TRIO_Z = 1.9, TRIO_S: [number, number] = [470, 860];
const cam: Key[] = [
  K(T_CD - 1 / 30, [k0[1], k0[2]], k0[3]),                    // continua a deriva do C (o 1º quadro do D já anda)
  Km(43.45, LIV_CAB0, 4.36, 560, 820, "l"),                   // empurrão lento no sorriso de canto
  Km(44.25, LIV_MAO, 5.0, 560, 1010, "io"),                   // «E esse quadro…»: desce da cabeça à mão que aponta
  K(44.72, X_CRUZA, Z_X, 0, "i"),                             // sobe pela linha do braço e atravessa o plano da sala no vão
  QPOUSO,                                                     // pousa no quadro em «Lindo»
  QPOUSO2,                                                    // segura até o fim de «né?»
  ...mergOlho(),                                              // mergulho no olho (em d 60)
  ...recuoSogra(),                                            // corte: o olho dela; recua até o rosto e o tronco
  Km(47.3, SOG_CAB, SOG_POUSO_Z + 0.35, SOG_POUSO[0], SOG_POUSO[1] + 10, "l"), // segura em «Fui eu que dei, nora.»
  Km(47.8, SOG_CAB, 3.6, 560, 820, "io"),                     // silêncio: um respiro para trás (os convidados congelados)
  Km(48.35, LIV_CAB1, 3.9, 560, 760, "io"),                   // «E o meu irmão Wesley?»: a Lívia apontando o sofá
  Km(48.95, LIV_CAB1, 3.98, 562, 762, "l"),
  Km(49.4, WES_CAB, 3.3, 420, 760, "io"),                     // o Wesley largado (a Lívia à direita, apontando): pousa em «Oito»
  Km(52.2, WES_CAB, 3.55, 425, 760, "l"),                     // segura nele até o «Opa.»
  Km(53.15, [258, 650, D], 3.25, 540, 900, "io"),             // abre para a visita e a janela
  Km(54.65, [258, 650, D], 3.4, 540, 900, "l"),               // segura em «Que pijama… listrado.»
  Km(55.35, ROB_CAB, 2.6, 640, 760, "io"),                    // o Robson na saída
  Km(57.35, ROB_CAB, 2.82, 640, 760, "l"),                    // segura em «já ia saindo, de TV no braço»
  Km(58.25, TRIO, TRIO_Z, TRIO_S[0], TRIO_S[1], "io"),        // «Não vai se despedir…»: revela o trio (a Lívia apontando à direita)
  Km(60.15, TRIO, TRIO_Z + 0.15, TRIO_S[0], TRIO_S[1], "l"),  // segura ≥ 1 s
  Km(60.5, ROB_CAB2, 2.3, 630, 760, "io"),                    // «Tchau, família linda!»
  Km(F_PANCADA / 30 - 1 / 30, ROB_CAB2, 2.42, 632, 760, "l"),
  Km(F_PANCADA / 30, TRIO, TRIO_Z + 0.1, TRIO_S[0], TRIO_S[1], "l"), // corte seco na pancada: o trio
  Km((F_ROB - 1) / 30, TRIO, TRIO_Z + 0.3, TRIO_S[0], TRIO_S[1], "l"), // segura nos três carimbos e no brinde
  Km(F_ROB / 30, ROB_CAB3, 2.42, 760, 760, "l"),               // corte seco: o Robson desmontado; o carreto entra por trás dele
  Km(63.55, ROB_CAB3, 2.6, 760, 760, "l"),                    // segura em «No sofá:»
];
// o romaneio: pousa e segura legível; no fim, mergulho no branco do papel
const Z_HOLD = D_R - (RH_W * F) / H_HOLD;
const romC = (t: number): V2 => [RCX + ((romMv(t).dx ?? 0) * D_R) / F, RCY + ((romMv(t).dy ?? 0) * D_R) / F];
const R_HOLD_S: V2 = [540, 765];
const camRom: Key[] = [
  K(64.45, miraW(romC(64.45), D_R, Z_HOLD, ...R_HOLD_S), Z_HOLD, 0, "io"), // legível antes de SOGRA (64,78)
  K(T_MERG2, miraW(romC(T_MERG2), D_R, Z_HOLD + 0.12, ...R_HOLD_S), Z_HOLD + 0.12, 0, "l"),
];
// mergulho: a câmera mira o ponto do branco (que vai ao centro) e chega até DIST_MIN; daí a camada cresce (romMv)
const mergPapel = (): Key[] => {
  const f0 = Math.round(T_MERG2 * 30) + 1, f1 = Math.round(T_FIM * 30), c0 = camRom[camRom.length - 1];
  const dist0 = D_R - c0[3];
  const s0: V2 = [540 + ((ALVO_W[0] - c0[1]) * F) / dist0, 960 + ((ALVO_W[1] - c0[2]) * F) / dist0];
  return Array.from({ length: f1 - f0 + 1 }, (_, i) => {
    const t = (f0 + i) / 30, S = sMerg(t), dist = Math.max(DIST_MIN, (dist0 * S_HOLD) / S), z = D_R - dist;
    const p = clamp((t - T_MERG2) / (T_FIM - T_MERG2)), e = Math.min(1, 1.6 * p * p * (3 - 2 * p));
    return [t, ...miraW(ALVO_W, D_R, z, s0[0] + (540 - s0[0]) * e, s0[1] + (960 - s0[1]) * e), z, 0, "l"] as Key;
  });
};
cam.push(...camRom, ...mergPapel());

// foco: a sala em 12; no quadro, a parede; no romaneio, o papel
const FOCO: [number, number][] = [[T_CD, D], [44.3, D], [44.75, DQ], [F_CORTE / 30 - 0.001, DQ], [F_CORTE / 30, D], [63.6, D], [64.3, D_R], [T_DE, D_R]];
const foco = (t: number) => {
  for (let i = 1; i < FOCO.length; i++) if (t < FOCO[i][0]) { const [a, fa] = FOCO[i - 1], [b, fb] = FOCO[i]; return fa + (fb - fa) * clamp((t - a) / (b - a)); }
  return FOCO[FOCO.length - 1][1];
};

// ---------- as camadas ----------
// do C: tudo o que ainda vale em 41,2; a Lívia é refeita aqui (mesmo lugar); fora o que já saiu (to ≤ T_CD) e o Robson do C
// (saiu pela direita). A parede do fundo e o quadro somem no mergulho (as cópias em d 60 assumem) e voltam no corte.
const C_LAYERS = SHOTS_C[0].layers;
const p0 = C_LAYERS.find((l) => l.src === "prof/cen-sala-p0.png")!;
const c0 = QPOUSO2;
const noMergulho = (t: number) => t >= F_MERG / 30 - 1e-4 && t < F_CORTE / 30 - 1e-4;
const somePorMergulho = (l: Layer): Layer => ({ ...l, mv: (t) => ({ ...(l.mv?.(t) ?? {}), o: noMergulho(t) ? 0 : (l.mv?.(t).o ?? 1) }) });
const doC: Layer[] = C_LAYERS.filter((l) => !(l.to !== undefined && l.to <= T_CD) && l.src !== "livia-canto.png" && l.src !== "robson-plano.png"
  && !(l.html && l.from === 39.15 && l.to === undefined)) // o carimbo na TV dos braços do Robson do C
  .map((l) => (l === p0 ? somePorMergulho(l) : l.src === "quadro-palhaco.png" ? somePorMergulho({ ...l, to: T_SOGRA_SAI })
    // o garfo no colo da convidada estava em 11,99 (na frente de toda a sala): com a Lívia na frente dos convidados ele
    // flutuava por cima dela. Em 12 a ordem das camadas o põe logo depois dos convidados (na tela, a diferença é < 0,1 px)
    : l.src === "garfo.png" ? { ...l, d: D } : l));
const P0_LONGE = rebase(p0, D_LONGE, c0, { from: F_MERG / 30 - 1e-4, to: F_CORTE / 30 - 2e-3, mv: undefined });
const palhacoC = C_LAYERS.find((l) => l.src === "quadro-palhaco.png")!;
const Q_LONGE = rebase(palhacoC, D_LONGE, c0, { from: F_MERG / 30 - 1e-4, to: F_CORTE / 30 - 2e-3, mv: undefined, sharp: true });

// balões
const LIV1 = LIVIA[1], LIV3 = LIVIA[3], LIV5 = LIVIA[5];
// «Lindo, né?» com a Lívia fora de quadro (embaixo, à esquerda): o balão na parede, a ponta para o canto de baixo
const LINDO_PONTA: V2 = (() => {
  const c = camAt([QPOUSO, QPOUSO2], 45.15), k = (DQ - 0.05 - c[3]) / 10; // ponta em (110, 1250) da tela, na parede, embaixo do quadro
  return [c[1] + (110 - 540) * k, c[2] + (1250 - 960) * k];
})();
const BALOES: Layer[] = [
  Balao("E esse quadro de palhaço, gente?", sobreCabeca(LIV1, { pose: "livia-aponta" }), LIV1.d, 43.47, 44.62, { tamanho: 40, largura: 12 }),
  Balao("Lindo, né?", LINDO_PONTA, DQ - 0.04, T_LINDO, T_NE + 0.04, { tamanho: 20 }),
  Balao("Fui eu que dei, nora.", sobreCabeca(SOGRA[0]), D, T_FUI, T_NORA + 0.05, { lado: "dir", tamanho: 30, largura: 11 }),
  Balao("E o meu irmão Wesley?", sobreCabeca(LIV3, { pose: "livia-aponta" }), LIV3.d, T_E, T_WES + 0.1, { lado: "dir", tamanho: 50, largura: 9 }),
  Balao("Oito meses no nosso sofá.", sobreCabeca(LIV3, { pose: "livia-aponta" }), LIV3.d, T_OITO, T_SOFA + 0.08, { lado: "dir", tamanho: 42, largura: 10 }),
  Balao("Gente boa, né?", sobreCabeca(LIV3, { pose: "livia-aponta" }), LIV3.d, T_GENTE, T_NE2 + 0.08, { lado: "dir", tamanho: 44 }),
  Balao("Opa.", sobreCabeca(WESLEY), D, T_OPA, T_OPA_FIM + 0.25, { lado: "esq", tamanho: 40 }),
  Balao("Que pijama…", sobreCabeca(VISITA, { pose: "visita-trava" }), VISITA.d, T_QUE, T_LISTRADO - 0.05, { lado: "dir", tamanho: 44, largura: 6 }),
  Balao("…listrado.", sobreCabeca(VISITA), VISITA.d, T_LISTRADO, T_LIS_FIM + 0.1, { lado: "dir", tamanho: 40 }),
  Balao("Não vai se despedir da família", sobreCabeca(LIV5, { pose: "livia-aponta" }), LIV5.d, T_NAO, T_ALI - 0.03, { lado: "dir", tamanho: 40, largura: 11 }),
  Balao("ali no sofá, cunhado?", sobreCabeca(LIV5, { pose: "livia-aponta" }), LIV5.d, T_ALI, T_CUNHADO + 0.1, { lado: "dir", tamanho: 40, largura: 11 }),
  Balao("Tchau, família linda!", sobreCabeca(ROBSON[1], { pose: "robson-tchau" }), D, T_TCHAU, T_LINDA + 0.04, { grito: true, lado: "dir", tamanho: 40 }),
];

// ---------- o plano ----------
const sD: Shot = { a: T_CD, b: T_DE, fade: 0, focus: foco, hits: [C1, C2, C3],
  atmos: { poeira: 6, seed: 9, de: 17.4 },  // a mesma poeira do C (semente e entrada): segue sem pular na emenda
  layers: [CAVEAT, ...doC, P0_LONGE, Q_LONGE, MARCA_QUADRO,
    DUDU_JANELA,
    WESLEY, ...SOGRA, QUADRO_SOFA, VISITA, ...LIVIA,
    DUDU, ROMANEIO, // atrás do Robson (mesmo plano, antes na lista)
    ...ROBSON,
    ...CARIMBOS,
    ...BALOES],
  cam };

export const SHOTS_D: Shot[] = [sD];
export const SHOTS = SHOTS_D; // para o confere.ts
// para quem vem depois (bloco E): câmera no último quadro e o ponto do mergulho
export const D_FIM = { t: T_FIM, cam: camAt(cam, T_FIM), alvo: ALVO_W, d: D_R };
