// Capítulo 2 do Short de quarta (16/12): a dobra, a pausa, a resposta, a virada e a emenda (T1 → FIM).
// Bancada (a embaladora dobra, a caixa baixa cai, «4 kg» no visor, a etiqueta «BILLED: ?» parada a pausa inteira, «10 kg»,
// «$40» riscado → «$20»), corte seco no «Now flip it» para o porão (a caixa baixa no vão, a metade de cima vazia em
// tracejado vermelho, «EMPTY: −$20»), e a emenda: recua, mergulha na porta acesa do fundo do porão e sai na bancada vazia
// chegando a CAM0, com a próxima caixa alta caindo: o último quadro é o quadro 0 avançado de 1/30 s.
import React from "react";
import type { Key, Layer, Mv, Shot } from "../quempaga/motor";
import { F, K, clamp, mergulhoJanela } from "../quempaga/kit";
import { cena, fatias, nitido, Wc, pxc, H, Pf, janelaL, lin } from "../quempaga/camadas";
import type { V2 } from "../quempaga/camadas";
import { BANCADA, CAM0, C0, Z0, D_BAN, T1, FIM, POUSO_FIM, T_ULTIMO, MOSTRADOR, caixaCaindo, mostrador, naBancada, quadro0 } from "./bancada";
import { t, fim } from "./base";
import { COR } from "./pecas";
import type { NumDef } from "./pecas";

// ---------- tempos (da voz) ----------
const T_FOLDS = t("dobra", "folds");
const T_POUSO = fim("dobra", "tall") + 0.04;     // a caixa baixa bate na balança no fim de «tall» (pausa antes de «Still»)
const T_WHAT = t("dobra", "what");               // trava na etiqueta
const T_TEN = t("resposta", "Ten");              // «10 kg» (sem impacto)
const T_TWENTY = t("resposta", "Twenty");        // «$40» riscado, «$20»
const T_SAI_N = fim("resposta", "bill") + 0.07;  // os números da bancada saem
const T_CORTE = t("virada", "Now") - 0.02;       // corte seco para o porão
const T_FOLD = t("virada", "fold");              // «EMPTY:»
const T_VINTE = t("virada", "twenty");           // «−$20» (sem impacto)
const T_SAI_P = T_VINTE + 1.3;                   // «−$20» ficou 1,3 s parado; a câmera recua
const T_MERG = T_SAI_P + 0.25;                   // mergulho na porta acesa do fundo
const TC = T_MERG + 0.55;                        // a porta enche o quadro: bancada em [0, 0], z = 0
const T_CAM0 = T_ULTIMO - 0.2;                   // chega a CAM0 e segura

// ---------- geometria ----------
const HOLD = cena("hold-v", [40, 31.59, 16.35, 9.41, 6], 1024, 1536);
const naHold = (px: number, py: number, pw: number, ph: number, d: number): [number, number, number, number] => {
  const [x, y] = Wc(HOLD, px, py, d);
  return [x, y, (pw * pxc(HOLD) * d) / F, (ph * pxc(HOLD) * d) / F];
};
const soma = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];

// a embaladora atrás da bancada, à esquerda da balança: cintura na borda de trás do tampo (pintura y ≈ 620, a bancada a
// esconde da cintura para baixo), cabeça em y ≈ 230; d 9 (entre o fundo p1, 37, e o tampo p2, 8,3)
const D_ELA = 9.0, ELA_PX = 260, ELA_PH = 900, ELA_PE = 230 + ELA_PH;
const C_ELA: V2 = Wc(BANCADA, 300, 560, D_ELA), Z_ELA = 3.0;          // pousa nela: cabeça a 10%, casaco a 51%
const C_QUEDA: V2 = Wc(BANCADA, 480, 630, D_BAN), Z_QUEDA = 1.6;       // balança e ela à esquerda: a caixa cai
const C_TRAVA: V2 = Wc(BANCADA, 515, 640, D_BAN), Z_TRAVA = 2.2;       // a etiqueta: caixa a 33–54%, visor a 59–65%
const C_VISOR: V2 = Wc(BANCADA, 512, 742, D_BAN), Z_VISOR = 4.5;       // «not one gram lighter»: o visor de perto
const C_LARGO: V2 = Wc(BANCADA, 512, 610, D_BAN), Z_LARGO = 1.1;       // «Great for whoever ships it»

// porão: a caixa baixa no corredor entre os trilhos (pé em (512, 1080), chão p3 d 9,41)
const D_CX = 9.4, CX_PE: V2 = [512, 1080], CX_PH = 175, CX_PW = (CX_PH * 853) / 575;
const C_H0: V2 = Wc(HOLD, 512, 900, 9.41), Z_H0 = 0.6;
const C_HOLD: V2 = Wc(HOLD, 512, 960, 9.41), Z_HOLD = 2.0;            // vão a 33–62%, números em cima
// a porta do fundo (anteparo, pintura ≈ x 440–590, y 435–575, fatia p0): o portal acende dentro dela
const D_PORTA = 39.9, A_PORTA = 0.75, PORTA_PH = 100;
const PORTA_C: V2 = Wc(HOLD, 512, 505, D_PORTA), HP_PORTA = PORTA_PH * pxc(HOLD);

// ---------- peças ----------
const Visor: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#0b1a14", borderRadius: h * 0.12, boxShadow: "inset 0 0 8px rgba(0,0,0,.9)",
    display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: w * 0.1, boxSizing: "border-box" }}>
    <span style={{ fontFamily: "'DejaVu Sans Mono', monospace", fontWeight: 700, fontSize: h * 0.7, lineHeight: 1, color: "#8CFFB4",
      textShadow: `0 0 ${h * 0.18}px rgba(120,255,170,.9)` }}>4 kg</span>
  </div>
);
const visor4 = (de: number, ate: number): Layer => {
  const [x, y, w, h] = naBancada(...MOSTRADOR);
  return H((ww, hh) => <Visor w={ww} h={hh} />, x, y, D_BAN - 0.002, w, h, { sharp: true, from: de, to: ate });
};
// o vão aceso (amarelo, atrás da caixa) e a metade de cima vazia (tracejado vermelho)
const Vao: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.03, background: "linear-gradient(rgba(255,214,90,.25), rgba(255,190,50,.7))",
    boxShadow: `0 0 ${w * 0.12}px ${w * 0.04}px rgba(255,190,50,.5)` }} />
);
const Vazio: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${Math.round(w * 0.028)}px dashed #FF3B30`, borderRadius: w * 0.02,
    background: "rgba(215,40,46,.2)", boxShadow: `0 0 ${w * 0.06}px rgba(255,59,48,.65)` }} />
);
const VAO = naHold(CX_PE[0], CX_PE[1] - 150, CX_PW + 60, 330, D_CX + 0.007);
const VAZIO = naHold(CX_PE[0], CX_PE[1] - CX_PH - 32, CX_PW + 6, 118, D_CX + 0.005);
const aparece = (de: number, dur: number) => (tt: number): Mv => ({ o: clamp(lin(tt, de, de + dur)) });

// a embaladora: entra pela esquerda depois de 0,3 s vazio, «dobra» (dois mergulhos curtos), sai pela esquerda
const T_ENTRA = T1 + 0.3, T_SAI_ELA = T_POUSO + 0.15;
const ioS = (p: number) => { const q = clamp(p); return q * q * (3 - 2 * q); };
const ela = (): Layer => Pf(BANCADA, "load-dobra", ELA_PX, ELA_PE, D_ELA, ELA_PH, {
  sharp: true, life: 0, shadow: false,
  mv: (tt: number): Mv => {
    const entra = 1 - ioS(lin(tt, T_ENTRA, T_ENTRA + 0.5)), sai = ioS(lin(tt, T_SAI_ELA, T_SAI_ELA + 0.55));
    const dobra = Math.max(0, Math.sin(Math.PI * lin(tt, T_FOLDS, T_FOLDS + 0.3))) + Math.max(0, Math.sin(Math.PI * lin(tt, T_FOLDS + 0.45, T_FOLDS + 0.8)));
    return { dx: -(430 * entra + 470 * sai) * pxc(BANCADA), dy: 10 * dobra * pxc(BANCADA), rot: -1.2 * dobra };
  },
});

// =====================================================================================================================
// A · bancada (T1 → T_CORTE)
// =====================================================================================================================
// Fatias nítidas: o plano nasce do portal do capítulo 1 (a foto, nítida). A 1ª chave em T1 − 1/30 (vem de um mergulho).
const camA: Key[] = [
  K(T1 - 1 / 30, [0, 0], 0), K(T1 + 0.3, [0, 0], 0.06, 0, "l"),
  K(T_FOLDS - 0.05, C_ELA, Z_ELA, 0, "io"),                       // pousa nela
  K(T_FOLDS + 1.35, soma(C_ELA, [4, 2]), Z_ELA + 0.1, 0, "l"),      // segura ≈ 1,4 s: «folds it one more time»
  K(T_POUSO - 1.4, C_QUEDA, Z_QUEDA, 0, "io"),                      // «a box half as tall»: a balança
  K(T_POUSO + 0.7, soma(C_QUEDA, [-3, 0]), Z_QUEDA + 0.08, 0, "l"), // a caixa cai, «Still four kilos», ela sai
  K(T_WHAT - 0.15, C_TRAVA, Z_TRAVA, 0, "io"),                      // trava na etiqueta
  K(T_SAI_N, C_TRAVA, Z_TRAVA, 0, "l"),                             // parada: pausa, «Ten», «Twenty», «Half the bill»
  K(T_SAI_N + 0.65, C_VISOR, Z_VISOR, 0, "io"),                     // «not one gram lighter»: o visor
  K(T_SAI_N + 1.45, soma(C_VISOR, [0, 1]), Z_VISOR + 0.08, 0, "l"),
  K(T_CORTE - 0.08, C_LARGO, Z_LARGO, 0, "io"),                     // «Great for whoever ships it»
  K(T_CORTE, C_LARGO, Z_LARGO, 0, "l"),
];
const sA: Shot = {
  a: T1, b: T_CORTE, fade: 0, cam: camA, focus: D_BAN, hits: [],   // sem impacto em «Ten»: o «10 kg» entra parado (crítico 15/12: raias ao lado do número)
  layers: [...nitido(fatias(BANCADA)), mostrador(), visor4(T_POUSO + 0.05, T_CORTE + 1), ela(), caixaCaindo("caixa-baixa", T_POUSO, 189)],
};

// =====================================================================================================================
// B · porão (T_CORTE → TC): corte seco, empurra até o vão, parada na conta, recua e mergulha na porta acesa
// =====================================================================================================================
const camB: Key[] = [
  K(T_CORTE, C_H0, Z_H0),
  K(T_FOLD - 0.1, C_HOLD, Z_HOLD, 0, "io"),
  K(T_SAI_P, C_HOLD, Z_HOLD, 0, "l"),
  K(T_MERG, C_HOLD, Z_HOLD - 0.3, 0, "o"),
  ...mergulhoJanela(T_MERG, TC - 1 / 30, C_HOLD, Z_HOLD - 0.3, PORTA_C, D_PORTA, HP_PORTA, 9).slice(1),
];
const focoB = (tt: number) => 9.41 + (D_PORTA - 9.41) * ioS(lin(tt, T_MERG, TC - 0.1));
const sB: Shot = {
  a: T_CORTE, b: TC, fade: 0, cam: camB, focus: focoB, hits: [T_CORTE],   // o soco é o corte seco em «Now», antes do número; «−$20» entra parado atmos: { poeira: 10, seed: 23, de: T_CORTE + 0.1 },
  layers: [
    ...fatias(HOLD),
    H((w, h) => <Vao w={w} h={h} />, VAO[0], VAO[1], D_CX + 0.007, VAO[2], VAO[3], { sharp: false }),
    H((w, h) => <Vazio w={w} h={h} />, VAZIO[0], VAZIO[1], D_CX + 0.005, VAZIO[2], VAZIO[3], { sharp: false, mv: aparece(T_CORTE + 0.15, 0.3) }),
    Pf(HOLD, "caixa-baixa", CX_PE[0], CX_PE[1], D_CX, CX_PH, { life: 0, shadow: false }),
    janelaL(BANCADA, [], PORTA_C[0], PORTA_C[1], D_PORTA, HP_PORTA, A_PORTA, { moldura: "nenhuma", sharp: false, from: T_SAI_P - 0.1, mv: aparece(T_SAI_P - 0.1, 0.3) }),
  ],
};

// =====================================================================================================================
// C · bancada vazia (TC → FIM): sai do portal nítida, dissolve para o quadro 0 e chega a CAM0; a caixa alta cai no fim
// =====================================================================================================================
const camC: Key[] = [K(TC - 1 / 30, [0, 0], 0), K(T_CAM0, C0, Z0, 0, "o"), CAM0(T_ULTIMO), CAM0(FIM)];
const sC1: Shot = { a: TC, b: TC + 0.3, fade: 0, cam: camC, focus: D_BAN, layers: [...nitido(fatias(BANCADA)), mostrador()] };
const sC2: Shot = { a: TC + 0.3, b: FIM, fade: 0.4, cam: camC, focus: D_BAN, layers: quadro0(POUSO_FIM) };

export const SHOTS: Shot[] = [sA, sB, sC1, sC2];

// =====================================================================================================================
// números (px de tela; câmera parada atrás)
// =====================================================================================================================
const PB = "eq2-bancada", PP = "eq2-porao";
const X40 = 330, X20 = 735, Y2 = 475;
export const NUMS: NumDef[] = [
  { id: "eq2-billq", plano: PB, tipo: "numero", t0: T_WHAT, corte: T_TEN, txt: "BILLED: ?", s: 120, x: 540, y: 335, ancora: "centro" },
  { id: "eq2-bill10", plano: PB, tipo: "numero", t0: T_TEN, corte: T_SAI_N, txt: "BILLED: 10 kg", s: 120, x: 540, y: 335, ancora: "centro", cor: COR.amarelo },
  { id: "eq2-40", plano: PB, tipo: "numero", t0: T_WHAT, corte: T_SAI_N, txt: "$40", s: 120, x: X40, y: Y2, ancora: "centro", impacto: false },
  { id: "eq2-risco", plano: PB, tipo: "carimbo", t0: T_TWENTY, corte: T_SAI_N, txt: "", s: 100, x: X40, y: Y2 + 52, pad: [140, -27], rot: -12 },
  { id: "eq2-20", plano: PB, tipo: "numero", t0: T_TWENTY, corte: T_SAI_N, txt: "$20", s: 150, x: X20, y: Y2 - 18, ancora: "centro", cor: "#5BE38A" },
  { id: "eq2-empty", plano: PP, tipo: "rotulo", t0: T_FOLD, corte: T_SAI_P, txt: "EMPTY:", s: 92, x: 540, y: 230, ancora: "centro", cor: COR.laranja },
  { id: "eq2-m20", plano: PP, tipo: "numero", t0: T_VINTE, corte: T_SAI_P, txt: "−$20", s: 190, x: 540, y: 345, ancora: "centro", cor: "#FF5A4E" },
];
export const CLARAO: number[] = [T_CORTE];
