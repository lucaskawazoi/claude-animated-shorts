// «Nesse mundo» 9 · Elogiou, levou — plano D: a sala, 2ª parte (T_CD = 41,2 → T_DE = 68,0). Montador D.
// Emenda sem corte com o C: as camadas do C seguem (convidados, Kombi, quadro do palhaço, a TV já fora), a câmera
// continua a deriva do C (1ª chave em T_CD − 1/30) e a Lívia de sorriso de canto é a mesma camada (mesmo lugar e tamanho).
// Decupagem: videos/nesse-mundo/ep9-elogiou-levou/plano.md (my-hub); tempos: ./words.json. Rodada 2: critico/*-v1.md.
// Quem está onde (px da pintura cen-sala 1024×1536, tudo em d 12 como no C, menos a parede do fundo):
// - a Lívia começa em (420, 985) como no C; em «outras coisas pra oferecer» vira para o Wesley, que acaba de desabar no
//   sofá, e depois aponta o quadro (plano a dois, os dois balões nela); enquanto a câmera está além da sala (mergulho no
//   quadro) ela passa para (≈ 510, 1000), entre o sofá e a saída, e de lá aponta o sofá;
// - a sogra de pé embaixo do quadro, na frente dos convidados (660, 905) — o sofá fica do outro lado da sala, à esquerda;
//   sai fora de quadro (53,6, câmera na visita) e senta no sofá fora de quadro (55,6, câmera no Robson), com o quadro na
//   frente, entre ela e o Wesley (o retrato de família);
// - o Wesley no último assento do sofá (320, 855): entra pela esquerda arrastando o travesseiro (41,25), desaba dormindo
//   (41,78) e acorda no «Opa.»; a visita entra andando pela esquerda (52,5) até a frente do braço do sofá (170, 1080);
// - o rapaz do carreto aparece na janela no «Que» (longe na rua, à esquerda do Wesley) e, no fim, entra com o carrinho
//   pela saída da direita, por trás do Robson;
// - o Robson na saída da direita, na frente da mesa (pé em y 1250), sempre virado para a saída (acena por cima do ombro).
// Câmera: move, POUSA e SEGURA (regra do formato). Corte seco só nas pancadas: em 61,5 (1º carimbo) do Robson para o trio
// (o grito dele segue na borda direita) e, depois do 3º carimbo, do trio de volta ao Robson já desmontado.
// Dois mergulhos: no olho do palhaço (corte para o olho da sogra) e, no fim, no papel do romaneio (pautas à vista).
import React from "react";
import { camAt } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K, O, DIM, asp, clamp, outC } from "../kit";
import { H, Pf, STAMPL, Wc, lin, useNow } from "../camadas"; // FONT vem nas camadas do C
import type { V2 } from "../camadas";
import { Balao, sobreCabeca, quebra } from "../balao";
import type { BalaoOpts } from "../balao";
import { T_CD, T_DE, CARIMBOS_FAMILIA } from "./tempos";
import { SALA, PALHACO, D_P0, D_P3 } from "./c-entrada";
import { SHOTS_C } from "./c-sala";
import { Romaneio, CAVEAT } from "./a-porta";
import { ultimo } from "./b-fachada";

const D = D_P3;              // a sala inteira em 12 (c-entrada); quem pisa no chão também
const PXC = SALA.h / SALA.H; // px de tela (z = 0) por px da pintura
const F = 10;
const W = (px: number, py: number, d: number): V2 => Wc(SALA, px, py, d);
const alt = (py: number) => 0.83 * (py - 456);    // altura de quem está de pé com o pé em y (Lívia 439 em 985, Robson 460 em 1010)

// ---------- tempos (palavras: ./words.json) ----------
const T_E0 = 43.472, T_LINDO = 44.97, T_NE = 45.368;
const T_FUI = 46.168, T_NORA = 47.305;
const T_E = 47.805, T_WES = 48.978, T_OITO = 49.303, T_SOFA = 50.882, T_GENTE = 51.207, T_NE2 = 52.095;
const T_OPA = 52.395, T_OPA_FIM = 52.839, T_QUE = 53.239, T_PIJAMA = 53.448, T_LISTRADO = 54.063, T_LIS_FIM = 54.609;
const T_NAO = 57.69, T_ALI = 59.037, T_CUNHADO = 60.22;
const T_TCHAU = 60.52;
const [C1, C2, C3] = CARIMBOS_FAMILIA;
const T_BRINDA = 62.55;
const L_SOGRA = 64.225, L_WESLEY = 65.026, L_PALHACO = 65.688; // linhas do romaneio no COMEÇO da palavra (≈ 0,35 s cada)
// «Ela tinha outras coisas pra oferecer» (41,35–43,17): a Lívia está parada desde 39,4 (no C). O Wesley entra arrastando
// o travesseiro pela esquerda (41,25), desaba no sofá e dorme (41,78); ela vira para ele em «outras» e a câmera pousa nos
// dois (41,95–42,75); em «oferecer» sobe para o plano a dois dela com o quadro e ela aponta em «E esse quadro» (43,47).
// Um pouso só no quadro não dá daqui de dentro: com a câmera à direita do vão, a parede da direita (d 12) tapa o quadro
// (d 20); só fica à mostra com a câmera à esquerda (x de mundo < ≈ 140 em z 2,5), com o quadro no alto à direita.
const T_WES_ANDA = 41.25, T_WES_SENTA = 41.78, T_OUTRAS = 41.817, T_W0 = 41.95, T_W1 = 42.75, T_2S = 43.4;
const T_SOGRA_SAI = 53.6, T_SOFA_ENTRA = 55.6; // a sogra e o quadro saem com a câmera na visita e chegam ao sofá com ela no Robson
const F_MERG0 = 1361;   // 45,367: fim de «né?», último quadro do plano a dois; o mergulho vai de 1362 a 1380
const F_CORTE = 1381;   // 46,033: corte do olho do palhaço para o olho da sogra (1º quadro dela)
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
const lerp2 = (p: V2, q: V2, u: number): V2 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];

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
const LIV_AP_CAB = cabeca(pose("livia-aponta", HX0, L0Y, L0H, false, 0, 0)); // a cabeça dela apontando o quadro (plano a dois)

// o Wesley no último assento do sofá: dormindo, depois acordado (controle na mão); «Opa.»: acorda com um pulinho
const WX = 320, WY = 855, WH = alt(WY); // o quadril no último assento (em 350 ele sentava no ar, depois do braço do sofá)
const WES_CAB = cab("wesley-sofa", WX, WY, WH);
const WES_DORME = pose("wesley-dorme", WES_CAB[0], WY, WH, false, T_WES_SENTA, T_OPA);
const WES_DORME_CAB = cabeca(WES_DORME);

// ---------- o quadro do palhaço na parede (figura do C): centro e o olho (o da direita na tela, (450, 405) do recorte 770×949) ----------
const Q_ALT = PALHACO.hw, Q_LARG = Q_ALT * asp("quadro-palhaco");
const Q_C: V2 = [PALHACO.x, PALHACO.yF - Q_ALT / 2];
const Q_OLHO: V2 = [PALHACO.x - Q_LARG / 2 + (450 / 770) * Q_LARG, PALHACO.yF - Q_ALT + (405 / 949) * Q_ALT];
const Q_OLHO_W = (40 / 770) * Q_LARG; // o branco do olho (com a maquiagem em volta), em mundo
const DQ = PALHACO.d;
// a parede do fundo e o quadro, refeitos em d 60 no meio do mergulho (iguais na tela): o motor não chega a menos de 0,25
// de uma camada, e em 19,95 o olho do palhaço não passava de meia tela. Em 60 a câmera chega o quanto precisar.
const D_LONGE = 60;
const rebase = (L: Layer, d2: number, c: Key, extra: Partial<Layer> = {}): Layer => {
  const [, cx, cy, cz] = c, d = L.d, k = (d2 - cz) / (d - cz);
  const wx = cx + ((L.x * d) / F - cx) * k, wy = cy + ((L.y * d) / F - cy) * k;
  return { ...L, d: d2, x: (wx * F) / d2, y: (wy * F) / d2, h: (L.h * d * k) / d2, ...extra };
};
// pontos do mundo antigo (d) vistos no mundo novo (d2), com a câmera c
const reW = ([x, y]: V2, d: number, d2: number, c: Key): V2 => { const [, cx, cy, cz] = c, k = (d2 - cz) / (d - cz); return [cx + (x - cx) * k, cy + (y - cy) * k]; };

// ---------- plano a dois (a Lívia apontando + o quadro) e o mergulho no olho ----------
// A Lívia à esquerda (cabeça em (300, 900)), o quadro no alto à direita (≈ (820, 320)), os convidados entre os dois;
// os balões dela («E esse quadro…», «Lindo, né?») sobem da cabeça dela, embaixo do quadro.
const Z2S = 2.5;
const K2A = Km(T_2S, LIV_AP_CAB, Z2S, 300, 900, "io"), K2B = Km(F_MERG0 / 30, LIV_AP_CAB, Z2S + 0.4, 300, 900, "l");
// Uma só curva de escala aparente do quadro, L = ln(quanto cresceu): fase A (mundo de verdade) do plano a dois até QREB
// (z 15,25, já além da sala), atravessando o plano da sala no vão (pintura em d 12 entre x 330–760 e y 300–580: sem
// parede, teto nem gente); fase B (cópias em d 60) de QREB até o branco do olho com ≈ 1150 px. L acelera em A (∝ i²) e
// segue em B com a mesma inclinação no encontro.
const Z_X = 12.0, X_CRUZA = mira([700, 400, D], Z_X);
// depois do vão o quadro está no alto à direita e vai ao centro até QREB: em z 16,5 (rebase no 12º quadro) a virada se
// espalha por 4 quadros em vez de 2
const Z_REB = 16.5, QREB_XY = miraW(Q_C, DQ, Z_REB, 540, 760);
const N_MERG = F_CORTE - 1 - F_MERG0, I_REB = 12, F_REB = F_MERG0 + I_REB; // o rebase no quadro 1373
const QREB: Key = K(F_REB / 30, QREB_XY, Z_REB, 0, "l");
const mergulho = (c2: Key): Key[] => {
  const z0 = c2[3], LA = Math.log((DQ - z0) / (DQ - Z_REB));
  const olho = reW(Q_OLHO, DQ, D_LONGE, QREB), olhoW = (Q_OLHO_W * (D_LONGE - Z_REB)) / (DQ - Z_REB);
  const dB0 = D_LONGE - Z_REB, LB = Math.log(dB0 / ((olhoW * F) / 1150));
  const s0: V2 = [540 + ((olho[0] - QREB_XY[0]) * F) / dB0, 960 + ((olho[1] - QREB_XY[1]) * F) / dB0];
  const nB = N_MERG - I_REB, a = (2 * LA * nB) / (I_REB * LB);
  return Array.from({ length: N_MERG }, (_, k) => {
    const i = k + 1, t = (F_MERG0 + i) / 30;
    if (i <= I_REB) {
      const z = DQ - (DQ - z0) * Math.exp(-LA * (i / I_REB) ** 2);
      const xy = z <= Z_X ? lerp2([c2[1], c2[2]], X_CRUZA, (z - z0) / (Z_X - z0)) : lerp2(X_CRUZA, QREB_XY, (z - Z_X) / (Z_REB - Z_X));
      return [t, xy[0], xy[1], z, 0, "l"] as Key;
    }
    const u = (i - I_REB) / nB, z = D_LONGE - dB0 * Math.exp(-LB * (a * u + (1 - a) * u * u)), e = u * u * (3 - 2 * u);
    return [t, ...miraW(olho, D_LONGE, z, s0[0] + (540 - s0[0]) * e, s0[1] + (960 - s0[1]) * e), z, 0, "l"] as Key;
  });
};
const MERG = mergulho(K2B);
// a sala é rearrumada (Lívia em L1, sogra embaixo do quadro) no 1º quadro com a câmera além do plano da sala
const T_TROCA = MERG.find((k) => k[3] >= 11.8)![0];

// ---------- as poses da Lívia ----------
const LV: Pose[] = [
  { src: "livia-canto", px: L0X, py: L0Y, ph: L0H, flip: false, from: T_CD, to: T_OUTRAS },    // a mesma do C
  pose("livia-canto", HX0, L0Y, L0H, true, T_OUTRAS, T_E0),                                     // vira para o irmão dormindo
  pose("livia-aponta", HX0, L0Y, L0H, false, T_E0, T_TROCA),                                   // aponta o quadro
  pose("livia-canto", HX1, L1Y, L1H, false, T_TROCA, T_E),                                     // olha a sogra
  pose("livia-aponta", HX1, L1Y, L1H, true, T_E, 52.2),                                        // aponta o sofá (o irmão)
  pose("livia-canto", HX1, L1Y, L1H, true, 52.2, T_NAO),                                       // olha o sofá
  pose("livia-aponta", HX1, L1Y, L1H, true, T_NAO, T_BRINDA),                                  // aponta a família
  pose("livia-brinda", HX1, L1Y, L1H, false, T_BRINDA, T_DE + 1),                              // ergue o copo
];
const LIVIA = LV.map((p, i) => camada(p, i === 0 ? { mv: undefined } : {}));
const LIV_CAB1 = cabeca(LV[4]);
const WES_LIV: Alvo = [(WES_DORME_CAB[0] + HX0) / 2, (WES_DORME_CAB[1] + LIV_AP_CAB[1]) / 2, D]; // entre o Wesley dormindo e ela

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

// o Wesley: entra arrastando o travesseiro pela esquerda (acenando, sonolento), desaba no sofá dormindo e, no «Opa.»,
// acorda com um pulinho
const wesMv = (t: number): Mv => { const p = clamp((t - T_OPA) / 0.3); return { dy: -22 * Math.sin(Math.PI * p), s: 1 + 0.03 * Math.sin(Math.PI * p) }; };
const WES_PE = 885; // de pé na frente do assento
const wesAnda = (t: number): Mv => { const p = clamp((t - T_WES_ANDA) / (T_WES_SENTA - T_WES_ANDA)); return { dx: -160 * PXC * (1 - outC(p)), dy: -9 * Math.abs(Math.sin((t - T_WES_ANDA) * 12)) }; };
const WESLEY_ANDA = Pf(SALA, "wesley-acena", WES_CAB[0], WES_PE, D, alt(WES_PE), { life: 0, from: T_WES_ANDA, to: T_WES_SENTA - 1e-3, mv: wesAnda });
const desaba = (t: number): Mv => { const p = clamp((t - T_WES_SENTA) / 0.2); return { dy: p < 1 ? -14 * Math.sin(Math.PI * p) : 0, s: 1 + 0.04 * (1 - p) }; };
const WESLEY_DORME = camada(WES_DORME, { mv: desaba });
const WESLEY = Pf(SALA, "wesley-sofa", WX, WY, D, WH, { life: 0, from: T_OPA, mv: wesMv });

// a visita (a do plano B), de pé na frente do braço do sofá, olhando o Wesley
const VX = 170, VY = 1080, VH = alt(VY);
const T_VIS = 52.5; // entra andando pela esquerda (no plano do Wesley), a tempo do «Que»
const visAnda = (t: number): Mv => { const p = clamp((t - T_VIS) / 0.65); return { dx: -300 * PXC * (1 - outC(p)), dy: p < 1 ? -10 * Math.abs(Math.sin((t - T_VIS) * 11)) : 0 }; };
const VISITA = Pf(SALA, "visita-fala", VX, VY, D, VH, { life: 0, from: T_VIS, to: T_SOFA_ENTRA, mv: visAnda,
  swap: [[T_PIJAMA, "visita-trava.png"], [T_LISTRADO, "visita-fala.png"]] });

// o rapaz do carreto do lado de fora, longe na rua (pé em 485, no vidro da esquerda): aparece no «Que» erguendo o carimbo e
// baixa em «listrado». Só no plano da visita: ali fica 160 px à esquerda da cabeça do Wesley e com o pé acima dela (no
// plano do Wesley e no do trio a janela cai bem em cima da cabeça dele — o crítico viu o boneco «sentado» nela); o pé em
// 485 deixa embaixo dele o lugar do balão «…listrado.» (que abre para a direita, senão sai pela borda esquerda)
const DUDU_JANELA = Pf(SALA, "dudu-carimba", 340, 485, D_P0 - 0.01, 66, { life: 0, from: T_QUE, to: 55.35, shadow: false, sharp: true, // nítido como a Kombi
  mv: pop(T_QUE), swap: [[T_LISTRADO, "dudu-encostado.png"]] });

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
// separados, cada um legível sozinho: na sogra (ombro e peito do lado de fora, à esquerda), no meio da moldura do quadro
// (no rosto branco, um pouco acima do centro) e no peito do Wesley. Larguras (px da pintura): sogra 97–187, quadro 205–283, Wesley 307–405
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
// o ponto do mergulho: entre as pautas 484 e 543 da folha, à direita da margem (pontos da prancha 550×750; a folha começa
// em (20, 52)); no último quadro as duas pautas ficam à vista (a ±29,5 pontos × 14 px = ±413 px do centro)
const ALVO_P: V2 = [20 + 330, 52 + 513.5];
const ALVO_W: V2 = [RCX + (ALVO_P[0] - 275) * (RW_W / 550), RCY + (ALVO_P[1] - 375) * (RW_W / 550)];
// escala total do papel (px de tela por ponto): segura legível em ≈ 1,87 (1400 px de altura); no último quadro 14
const H_HOLD = 1400, S_HOLD = H_HOLD / 750, S_FIM = 14, DIST_MIN = 0.3;
const S_CAM = (S_HOLD * (RH_W * 10 / H_HOLD)) / DIST_MIN; // até aqui a câmera chega; o resto é escala da camada (só o papel no quadro)
const T_MERG2 = 67.6, T_FIM = ultimo(T_DE);
// sobe sem parar até o último quadro (derivada > 0 em p = 1): nenhum quadro repete o anterior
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
// o recuo do olho da sogra até o rosto e o tronco
const SOG_POUSO_Z = 8.0, SOG_POUSO: [number, number] = [540, 920];
const recuoSogra = (): Key[] => {
  const z0 = D - (SOG_OLHO_W * F) / 1150, n = 10; // quadros 1381…1390 (até 46,33)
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
const K_TRIO_CORTE = Km(F_PANCADA / 30, TRIO, TRIO_Z + 0.1, TRIO_S[0], TRIO_S[1], "l");
const cam: Key[] = [
  K(T_CD - 1 / 30, [k0[1], k0[2]], k0[3]),                    // continua a deriva do C (o 1º quadro do D já anda)
  Km(T_W0, WES_LIV, 3.8, 540, 800, "io"),                     // «outras coisas»: o Wesley desabado no sofá e a Lívia olhando para ele
  Km(T_W1, WES_LIV, 3.95, 540, 800, "l"),
  K2A, K2B,                                                   // a Lívia aponta o quadro: os dois no quadro, os balões nela
  ...MERG,                                                    // atravessa a sala no vão e mergulha no olho (em d 60)
  ...recuoSogra(),                                            // corte: o olho dela; recua até o rosto e o tronco
  Km(47.3, SOG_CAB, SOG_POUSO_Z + 0.35, SOG_POUSO[0], SOG_POUSO[1] + 10, "l"), // segura em «Fui eu que dei, nora.»
  Km(47.8, SOG_CAB, 3.6, 560, 820, "io"),                     // silêncio: um respiro para trás (os convidados congelados)
  Km(48.35, LIV_CAB1, 3.9, 560, 760, "io"),                   // «E o meu irmão Wesley?»: a Lívia apontando o sofá
  Km(48.95, LIV_CAB1, 3.98, 562, 762, "l"),
  Km(49.4, WES_CAB, 3.3, 295, 740, "io"),                     // o Wesley dormindo (a Lívia à direita, longe dos botões): pousa em «Oito»
  Km(52.85, WES_CAB, 3.6, 285, 740, "l"),                   // segura até o fim do «Opa.» (ele acorda; a visita entra pela esquerda)
  Km(53.2, [258, 650, D], 3.25, 540, 900, "io"),              // abre para a visita e a janela
  Km(54.65, [258, 650, D], 3.4, 540, 900, "l"),               // segura em «Que pijama… listrado.»
  Km(55.35, ROB_CAB, 2.6, 640, 760, "io"),                    // o Robson na saída
  Km(57.35, ROB_CAB, 2.82, 640, 760, "l"),                    // segura em «já ia saindo, de TV no braço»
  Km(58.25, TRIO, TRIO_Z, 380, TRIO_S[1], "io"),              // «Não vai se despedir…»: revela o trio (a Lívia apontando à direita,
  Km(60.15, TRIO, TRIO_Z + 0.15, 380, TRIO_S[1], "l"),      // com folga na borda direita); segura ≥ 1 s
  Km(60.5, ROB_CAB2, 2.3, 630, 760, "io"),                    // «Tchau, família linda!»
  Km(F_PANCADA / 30 - 1 / 30, ROB_CAB2, 2.42, 632, 760, "l"),
  K_TRIO_CORTE,                                               // corte seco na pancada: o trio (o grito segue na borda direita)
  Km((F_ROB - 1) / 30, TRIO, TRIO_Z + 0.3, TRIO_S[0], TRIO_S[1], "l"), // segura nos três carimbos e no brinde
  Km(F_ROB / 30, ROB_CAB3, 2.42, 760, 760, "l"),              // corte seco: o Robson desmontado; o carreto entra por trás dele
  Km(63.55, ROB_CAB3, 2.6, 760, 760, "l"),                    // segura em «No sofá:»
];
// o romaneio: pousa legível antes de SOGRA (64,225) e segura; completo de 66,04 a 67,6; mergulho no papel
const Z_HOLD = D_R - (RH_W * F) / H_HOLD;
const romC = (t: number): V2 => [RCX + ((romMv(t).dx ?? 0) * D_R) / F, RCY + ((romMv(t).dy ?? 0) * D_R) / F];
const R_HOLD_S: V2 = [540, 765];
const camRom: Key[] = [
  K(64.17, miraW(romC(64.17), D_R, Z_HOLD, ...R_HOLD_S), Z_HOLD, 0, "io"),
  K(T_MERG2, miraW(romC(T_MERG2), D_R, Z_HOLD + 0.12, ...R_HOLD_S), Z_HOLD + 0.12, 0, "l"),
];
// mergulho: a câmera mira o ponto entre as pautas (que vai ao centro) e chega até DIST_MIN; daí a camada cresce (romMv)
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

// foco: a sala em 12; no mergulho, a parede
const FOCO: [number, number][] = [[T_CD, D], [F_MERG0 / 30, D], [T_TROCA, DQ], [F_CORTE / 30 - 0.001, DQ], [F_CORTE / 30, D], [T_DE, D]];
const foco = (t: number) => {
  for (let i = 1; i < FOCO.length; i++) if (t < FOCO[i][0]) { const [a, fa] = FOCO[i - 1], [b, fb] = FOCO[i]; return fa + (fb - fa) * clamp((t - a) / (b - a)); }
  return FOCO[FOCO.length - 1][1];
};

// ---------- as camadas ----------
// do C: tudo o que ainda vale em 41,2; a Lívia é refeita aqui (mesmo lugar); fora o que já saiu (to ≤ T_CD) e o Robson do C
// (saiu pela direita). A parede do fundo e o quadro somem na fase B do mergulho (as cópias em d 60 assumem) e voltam no corte.
const C_LAYERS = SHOTS_C[0].layers;
const p0 = C_LAYERS.find((l) => l.src === "prof/cen-sala-p0.png")!;
const noMergulho = (t: number) => t >= F_REB / 30 - 1e-4 && t < F_CORTE / 30 - 1e-4;
const somePorMergulho = (l: Layer): Layer => ({ ...l, mv: (t) => ({ ...(l.mv?.(t) ?? {}), o: noMergulho(t) ? 0 : (l.mv?.(t).o ?? 1) }) });
const doC: Layer[] = C_LAYERS.filter((l) => !(l.to !== undefined && l.to <= T_CD) && l.src !== "livia-canto.png" && l.src !== "robson-plano.png"
  && !(l.html && l.from === 39.15 && l.to === undefined)) // o carimbo na TV dos braços do Robson do C
  .map((l) => (l === p0 ? somePorMergulho(l) : l.src === "quadro-palhaco.png" ? somePorMergulho({ ...l, to: T_SOGRA_SAI }) : l));
const P0_LONGE = rebase(p0, D_LONGE, QREB, { from: F_REB / 30 - 1e-4, to: F_CORTE / 30 - 2e-3, mv: undefined });
const palhacoC = C_LAYERS.find((l) => l.src === "quadro-palhaco.png")!;
const Q_LONGE = rebase(palhacoC, D_LONGE, QREB, { from: F_REB / 30 - 1e-4, to: F_CORTE / 30 - 2e-3, mv: undefined, sharp: true });

// ---------- balões ----------
// nenhum menor que ≈ 70 % do «Que televisão maravilhosa!» do C (corpo ≈ 80 px de tela): ≥ 58 px na câmera de cada fala
const LIV_AP = LIVIA[2], LIV3 = LIVIA[4], LIV5 = LIVIA[6];
type BS = [string, V2, number, number, number, BalaoOpts];
const BS: BS[] = [
  ["E esse quadro de palhaço, gente?", sobreCabeca(LIV_AP, { pose: "livia-aponta" }), D, T_E0, T_LINDO - 0.01, { tamanho: 46, largura: 13 }],
  ["Lindo, né?", sobreCabeca(LIV_AP, { pose: "livia-aponta" }), D, T_LINDO, T_NE + 0.04, { tamanho: 48 }],
  ["Fui eu que dei, nora.", sobreCabeca(SOGRA[0]), D, T_FUI, T_NORA + 0.05, { lado: "dir", tamanho: 30, largura: 11 }],
  ["E o meu irmão Wesley?", sobreCabeca(LIV3, { pose: "livia-aponta" }), D, T_E, T_WES + 0.1, { lado: "esq", tamanho: 50, largura: 9 }], // abre para a direita: inteiro desde a chegada da câmera
  ["Oito meses no nosso sofá.", sobreCabeca(LIV3, { pose: "livia-aponta" }), D, T_OITO, T_SOFA + 0.08, { lado: "dir", tamanho: 46, largura: 10 }],
  ["Gente boa, né?", sobreCabeca(LIV3, { pose: "livia-aponta" }), D, T_GENTE, T_NE2 + 0.08, { lado: "dir", tamanho: 48 }],
  ["Opa.", sobreCabeca(WESLEY), D, T_OPA, T_OPA_FIM + 0.1, { lado: "esq", tamanho: 52 }],
  ["Que pijama…", sobreCabeca(VISITA, { pose: "visita-trava" }), D, T_QUE, T_LISTRADO - 0.05, { lado: "dir", tamanho: 48, largura: 6 }],
  ["…listrado.", sobreCabeca(VISITA), D, T_LISTRADO, T_LIS_FIM + 0.1, { lado: "esq", tamanho: 48 }], // para a direita: cabe inteiro
  ["Não vai se despedir da família", sobreCabeca(LIV5, { pose: "livia-aponta" }), D, T_NAO, T_ALI - 0.03, { lado: "dir", tamanho: 52, largura: 11 }],
  ["ali no sofá, cunhado?", sobreCabeca(LIV5, { pose: "livia-aponta" }), D, T_ALI, T_CUNHADO + 0.1, { lado: "dir", tamanho: 52, largura: 11 }],
  // do tamanho do «Que televisão maravilhosa!» (≈ 80 px); segue até o corte e, depois dele, na borda do trio (GRITO_FORA)
  ["Tchau, família linda!", sobreCabeca(ROBSON[1], { pose: "robson-tchau" }), D, T_TCHAU, C1 + 0.1, { grito: true, lado: "dir", tamanho: 64 }],
];
// para conferir o tamanho em tela (../../tmp/quadros/nm9-d/baloes.ts)
export const BALOES_INFO = BS.map(([txt, , d, a, b, o]) => ({ txt, tam: o.tamanho ?? 60, d: d - 0.01, a, b }));

// «Tchau, família linda!» no plano do trio (61,5 → 62,05): o mesmo grito, no alto à direita, com a cauda saindo pela borda
// direita para onde o Robson está. O Balao só tem cauda para baixo, com a ponta dentro da largura do corpo (embaixo dela
// fica a Lívia, que leria como dona da fala); este repete o desenho dele (espinhos, Baloo 800, contorno preto) com a
// cauda para a direita.
const r01 = (i: number) => ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1;
const ESPINHOS = (() => {
  const N = 22, p: string[] = [];
  for (let i = 0; i < 2 * N; i++) {
    const a = (i / (2 * N)) * 2 * Math.PI + 0.07, r = i % 2 ? 41 : 50 - 2.5 * r01(i);
    p.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${p.join(", ")})`;
})();
const T_GRITO_FIM = 62.05;
const GritoFora: React.FC<{ w: number; h: number; fs: number; texto: string }> = ({ w, h, fs, texto }) => {
  const t = useNow(), s = 0.35 + 0.65 * clamp((T_GRITO_FIM - t) / 0.08), b = Math.max(5, fs * 0.12), BW = w * 0.8;
  const letra: React.CSSProperties = { fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1, whiteSpace: "pre", textAlign: "center", letterSpacing: fs * 0.01 };
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s})`, transformOrigin: "100% 50%" }}>
      <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(${b}px 0 0 #000) drop-shadow(${-b}px 0 0 #000) drop-shadow(0 ${b}px 0 #000) drop-shadow(0 ${-b}px 0 #000) drop-shadow(0 ${fs * 0.12}px ${fs * 0.12}px rgba(0,0,0,.35))` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: h, background: "#fff", clipPath: ESPINHOS }} />
        <div style={{ position: "absolute", left: BW * 0.84, top: h * 0.42, width: w - BW * 0.84, height: fs * 1.1, background: "#fff", clipPath: "polygon(0 0, 100% 70%, 0 100%)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: h, display: "flex", alignItems: "center", justifyContent: "center", ...letra, color: "#151515" }}>{texto}</div>
    </div>
  );
};
const GRITO_FORA: Layer = (() => {
  const linhas = quebra("Tchau, família linda!"), fsT = 62;              // corpo da letra em tela no corte (≈ 77 % do da TV)
  const [, cx, cy, cz] = K_TRIO_CORTE, k = (D - cz) / F, fsL = (fsT * (D - cz)) / D; // px de tela → px da camada (z = 0)
  const tw = Math.max(...linhas.map((l) => l.length)) * 0.6 * fsT, th = linhas.length * fsT;
  const BW = tw * 1.45 + 0.8 * fsT, BH = th * 1.7 + 0.8 * fsT, WT = BW / 0.8; // em tela; a cauda ocupa os 20 % da direita
  // corpo inteiro dentro do quadro mesmo no soco de zoom das pancadas (até 1,15× em volta do centro, mais ±22 px de
  // tremor): borda dos espinhos em x ≈ 975 e topo em y ≈ 147; só a cauda sai. Embaixo, a cabeça do Wesley (≥ 50 px)
  const sx = 975 - BW + WT / 2, sy = 330;
  return H((w, h) => <GritoFora w={w} h={h} fs={fsL} texto={linhas.join("\n")} />, cx + (sx - 540) * k, cy + (sy - 960) * k, D - 0.01,
    WT * k, BH * k, { from: C1, to: T_GRITO_FIM });
})();
const BALOES: Layer[] = [...BS.map(([txt, p, d, a, b, o]) => Balao(txt, p, d, a, b, o)), GRITO_FORA];

// ---------- o plano ----------
const sD: Shot = { a: T_CD, b: T_DE, fade: 0, focus: foco, hits: [C1, C2, C3],
  atmos: { poeira: 6, seed: 9, de: 17.4 },  // a mesma poeira do C (semente e entrada): segue sem pular na emenda
  layers: [CAVEAT, ...doC, P0_LONGE, Q_LONGE, MARCA_QUADRO,
    DUDU_JANELA,
    WESLEY_ANDA, WESLEY_DORME, WESLEY, ...SOGRA, QUADRO_SOFA, VISITA, ...LIVIA,
    DUDU, ROMANEIO, // atrás do Robson (mesmo plano, antes na lista)
    ...ROBSON,
    ...CARIMBOS,
    ...BALOES],
  cam };

export const SHOTS_D: Shot[] = [sD];
export const SHOTS = SHOTS_D; // para o confere.ts
// para quem vem depois (bloco E): câmera no último quadro e o ponto do mergulho
export const D_FIM = { t: T_FIM, cam: camAt(cam, T_FIM), alvo: ALVO_W, d: D_R };
