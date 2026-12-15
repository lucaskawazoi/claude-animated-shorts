// Capítulo 1 do Short de quarta (The Economics Of, 16/12/2026, a caixa do casaco): 0 → T1 (gancho + regra).
// S1 · a bancada, do QUADRO 0: a caixa cai na balança (0,13 s, baque), o mostrador acende «4 KG» em «four»; a câmera
//      empurra devagar e pousa; «BILLED:» em «plane», «20 KG» vermelho em «twenty» (impacto), câmera parada.
//      Depois a câmera mergulha na tampa da caixa: a janela da tampa é o interior da caixa (caixa-dentro).
// S2 · dentro da caixa, de cima: a câmera vai ao casaco amarelo («little girl's Christmas jacket»), volta e fica parada:
//      «AIR» em «air», o resto da caixa vazio.
// S3 · o porão (hold-v, azul-escuro): puxada para fora da tampa da mesma caixa, agora no chão do porão; em «room» (2ª) o
//      volume da caixa acende em amarelo; a câmera avança e pousa (F_B) e fica parada a regra inteira: a trena mede
//      comprimento, largura e altura («60», «50», «40»), «÷ 6,000», «20 KG» vermelho em «Twenty» (impacto); depois
//      «$2 A KILO» e «$40». A face da frente da caixa acende e a câmera mergulha nela: a janela é a bancada (T1).
// Impactos: o baque (0,13), «twenty» (2,97) e «Twenty» (17,85).
import React from "react";
import type { Key, Layer, Shot } from "../quempaga/motor";
import { F, K, clamp, mergulhoJanela } from "../quempaga/kit";
import { cena, fatias, nitido, Wc, pxc, H, Pg, useNow, lin, janelaL, FONT, figP } from "../quempaga/camadas";
import type { Cena, V2 } from "../quempaga/camadas";
import { t, fim } from "./base";
import { BANCADA, D_BAN, MOSTRADOR, PE_CAIXA, ALT_CAIXA, T_POUSO0, CAM0, C0, Z0, T1, naBancada, quadro0 } from "./bancada";
import type { NumDef } from "./pecas";

// =====================================================================================================================
// tempos (todos da voz)
// =====================================================================================================================
const T_FOUR = t("gancho", "four"), T_PLANE = t("gancho", "plane"), T_TWENTY = t("gancho", "twenty");
const T_AIR = t("gancho", "air"), T_ROOM2 = t("regra", "room", 2);
const T_LENGTH = t("regra", "length"), T_WIDTH = t("regra", "width"), T_HEIGHT = t("regra", "height");
const T_SIX = t("regra", "six"), T_TWENTY2 = t("regra", "twenty"), T_TWO = t("regra", "two"), T_FORTY = t("regra", "forty");
const T_CHARGESF = fim("gancho", "charges");

const T_POUSA1 = 1.9;                     // a câmera pousa na bancada (antes de «plane»)
const T_MERG1 = T_TWENTY + 1.3;           // «20 KG» ficou 1,2 s legível: mergulho na tampa
const T_IN = T_MERG1 + 0.48;              // corte: o interior da caixa enche o quadro
const T_CASACO = T_IN + 0.8;              // pousa no casaco
const T_VOLTA = T_AIR - 0.12;             // de volta ao centro, parada para «AIR»
const T_OUT = T_AIR + 1.33;               // corte: puxada para fora da tampa, no porão
const T_FA = T_OUT + 0.95;                // fim da puxada (enquadramento largo F_A)
const T_EMP = T_FA + 1.7;                 // avança para F_B
const T_FB = T_EMP + 0.9;                 // pousa em F_B, parada até o mergulho final
const T_SAI_REGRA = T_TWENTY2 + 1.1;      // trena e «÷ 6,000» saem; «20 KG» fica
const T_MERG3 = T_FORTY + 1.31;           // «$40» ficou 1,2 s legível: mergulho na face da frente
const TEMPOS = { T_POUSA1, T_MERG1, T_IN, T_CASACO, T_VOLTA, T_OUT, T_FA, T_EMP, T_FB, T_SAI_REGRA, T_MERG3, T1 };

// =====================================================================================================================
// utilidades (as do eo1)
// =====================================================================================================================
const mira = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): V2 =>
  [p[0] - ((fx - 0.5) * 2 * 540 * (d - z)) / F, p[1] - ((fy - 0.5) * 2 * 960 * (d - z)) / F];
const reverso = (keys: Key[]): Key[] => {
  const a = keys[0][0], b = keys[keys.length - 1][0];
  return keys.map((k) => [a + b - k[0], k[1], k[2], k[3], k[4] ?? 0, "l"] as Key).reverse();
};
const surge = (de: number, dur = 0.25) => (tt: number) => ({ o: clamp(lin(tt, de, de + dur)) });

// =====================================================================================================================
// cenas
// =====================================================================================================================
const DENTRO = cena("caixa-dentro", [10], 1024, 1536);
// p4 (chão da frente) na profundidade de p3, como no apron do eo1: avançar para a caixa não descola o chão
const HOLD = cena("hold-v", [40, 31.59, 16.35, 9.41, 9.41], 1024, 1536);

// caixa-alta.png (758 × 812): vértices da caixa estimados na imagem (tampa, frente, lado esquerdo)
const IMG_W = 758, IMG_H = 812;
const VX = { TL: [5, 88], TB: [455, 5], TR: [755, 148], TF: [245, 262], BR: [748, 700], BF: [245, 805], BL: [15, 628] } as const;
const TAMPA_I: V2 = [380, 135], FRENTE_I: V2 = [497, 478];
// ponto da imagem da caixa (pé no ponto pe da pintura c, altura alt px de pintura) → ponto da pintura
const naCaixa = (pe: V2, alt: number, [ix, iy]: readonly number[]): V2 => {
  const k = alt / IMG_H;
  return [pe[0] + (ix - IMG_W / 2) * k, pe[1] - (IMG_H - iy) * k];
};

// =====================================================================================================================
// S1 · a bancada (0 → T_IN)
// =====================================================================================================================
// o mostrador aceso por cima do apagado do quadro 0
const Aceso: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#0b1412", borderRadius: h * 0.12, display: "flex", alignItems: "center",
    justifyContent: "center", fontFamily: "Baloo", fontWeight: 800, fontSize: h * 0.74, lineHeight: 1, color: "#9CFFB4",
    textShadow: `0 0 ${h * 0.14}px rgba(110,255,150,.9)`, letterSpacing: h * 0.04 }}>4 KG</div>
);
const aceso = (): Layer => {
  const [x, y, w, h] = naBancada(...MOSTRADOR, D_BAN - 0.002);
  return H((ww, hh) => <Aceso w={ww} h={hh} />, x, y, D_BAN - 0.002, w, h, { sharp: true, from: T_FOUR });
};
const C1: V2 = Wc(BANCADA, 512, 690, D_BAN), Z1 = 3.3;
const D_TAMPA = D_BAN - 0.02, HP_TAMPA = 150;
const TAMPA_B: V2 = Wc(BANCADA, ...naCaixa(PE_CAIXA, ALT_CAIXA, TAMPA_I), D_TAMPA);
const camS1: Key[] = [
  CAM0(0), CAM0(0.35, "l"),
  K(T_POUSA1, C1, Z1, 0, "io"),                                                   // empurra devagar e pousa
  K(T_MERG1, C1, Z1, 0, "l"),                                                     // parada: «BILLED:», «20 KG»
  ...mergulhoJanela(T_MERG1, T_IN - 1 / 30, C1, Z1, TAMPA_B, D_TAMPA, HP_TAMPA, 8).slice(1), // na tampa
];
const s1: Shot = {
  a: 0, b: T_IN, fade: 0, cam: camS1, focus: D_BAN, hits: [T_POUSO0, T_TWENTY],
  layers: [
    FONT, ...quadro0(), aceso(),
    janelaL(DENTRO, [], TAMPA_B[0], TAMPA_B[1], D_TAMPA, HP_TAMPA, 9 / 16,
      { moldura: "nenhuma", sharp: false, from: T_MERG1, mv: surge(T_MERG1, 0.2) }),
  ],
};

// =====================================================================================================================
// S2 · dentro da caixa (T_IN → T_OUT)
// =====================================================================================================================
// a pintura de cima (d 10, 2400 de altura: em z = 0 é a janela cheia). Casaco em (300, 1040) da pintura; em z 1,5 a
// câmera pode ir até ±341 / ±384 sem mostrar a beirada
const CASACO: V2 = [-330, 378];
const camS2: Key[] = [
  K(T_IN, [0, 0], 0),
  K(T_CASACO, CASACO, 1.5, 0, "o"),                                               // vai ao casaco
  K(T_CASACO + 0.55, [CASACO[0] + 4, CASACO[1] - 3], 1.56, 0, "l"),
  K(T_VOLTA, [0, 0], 0, 0, "io"),                                                 // volta: a caixa quase vazia
  K(T_OUT, [0, 0], 0, 0, "l"),                                                    // parada: «AIR»
];
const s2: Shot = {
  a: T_IN, b: T_OUT, fade: 0, cam: camS2, focus: 10,
  layers: [{ src: "caixa-dentro.jpg", x: 0, y: 0, h: 2400, d: 10, cover: 1024 / 1536, sharp: true }],
};

// =====================================================================================================================
// S3 · o porão (T_OUT → T1)
// =====================================================================================================================
const PE_H: V2 = [512, 1000], ALT_H = 205, D_BOX = 9.39;
const BOX = figP(HOLD, "caixa-alta", PE_H[0], PE_H[1], D_BOX, ALT_H);
const pH = (v: readonly number[]) => naCaixa(PE_H, ALT_H, v);
// centro de mundo da caixa (meio entre o alto da tampa e o pé da frente)
const BOX_C: V2 = Wc(HOLD, pH(TAMPA_I)[0], (pH(VX.TB)[1] + pH(VX.BF)[1]) / 2, D_BOX);
// F_A: largo, a caixa um pouco abaixo do meio; F_B: a caixa com ≈ 560 px, centro a 40% da altura
const ZA = 2, FA_C = mira(BOX_C, D_BOX, ZA, 0.5, 0.55);
const ZB = 4.02, FB_C = mira(BOX_C, D_BOX, ZB, 0.5, 0.4);
// ponto da imagem da caixa → px do quadro com a câmera em F_B (para pôr os números junto das arestas)
const telaB = (v: readonly number[]): V2 => {
  const [wx, wy] = Wc(HOLD, ...pH(v), D_BOX), s = F / (D_BOX - ZB);
  return [540 + (wx - FB_C[0]) * s, 960 + (wy - FB_C[1]) * s];
};

// a tampa (janela para o interior) e a face da frente (janela para a bancada)
const D_TAMPA_H = 9.37, HP_TAMPA_H = 150, TAMPA_H: V2 = Wc(HOLD, ...pH(TAMPA_I), D_TAMPA_H);
const D_FRENTE = 9.36, HP_FRENTE = 170, FRENTE_H: V2 = Wc(HOLD, ...pH(FRENTE_I), D_FRENTE);

// o porão azul-escuro: véu entre o cenário (9,41+) e a caixa (9,39), mais claro em volta da caixa
const Veu: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse 34% 26% at 50% 52%, rgba(8,20,52,.30), rgba(5,12,34,.72) 100%)" }} />
);
const veu = (): Layer => H((w, h) => <Veu w={w} h={h} />, BOX_C[0], BOX_C[1] - 40, 9.4, 1500, 2300, { sharp: true });

// o volume da caixa em amarelo (acende em «room»), a trena nas três arestas e a face da frente que acende no fim.
// SVG em coordenadas da imagem da caixa, com 30% de folga em cada lado.
const PAD = 0.3, VB = [-IMG_W * PAD, -IMG_H * PAD, IMG_W * (1 + 2 * PAD), IMG_H * (1 + 2 * PAD)];
const CEN: V2 = [380, 405];
const esc = (v: readonly number[], k = 1.04): V2 => [CEN[0] + (v[0] - CEN[0]) * k, CEN[1] + (v[1] - CEN[1]) * k];
const poli = (...vs: (readonly number[])[]) => vs.map((v) => esc(v).join(",")).join(" ");
const TRENAS: { de: V2; para: V2; a: number; b: number }[] = [
  { de: [245, 850], para: [748, 745], a: T_LENGTH - 0.42, b: T_LENGTH },          // comprimento (aresta de baixo da frente)
  { de: [-18, 668], para: [212, 848], a: T_WIDTH - 0.42, b: T_WIDTH },            // largura (aresta de baixo do lado)
  { de: [800, 148], para: [793, 700], a: T_HEIGHT - 0.42, b: T_HEIGHT },          // altura (aresta da direita)
];
const Volume: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = clamp(lin(NOW, T_ROOM2, T_ROOM2 + 0.25)), trena = 1 - clamp(lin(NOW, T_SAI_REGRA - 0.1, T_SAI_REGRA));
  const brilho = clamp(lin(NOW, T_MERG3 - 0.12, T_MERG3));
  return (
    <svg width={w} height={h} viewBox={VB.join(" ")} style={{ overflow: "visible" }}>
      <g opacity={o}>
        <polygon points={poli(VX.TL, VX.TB, VX.TR, VX.TF)} fill="rgba(255,214,60,.30)" />
        <polygon points={poli(VX.TF, VX.TR, VX.BR, VX.BF)} fill="rgba(255,200,40,.22)" />
        <polygon points={poli(VX.TL, VX.TF, VX.BF, VX.BL)} fill="rgba(255,190,30,.16)" />
        <polyline points={poli(VX.TL, VX.TB, VX.TR, VX.BR, VX.BF, VX.BL, VX.TL, VX.TF, VX.TR)} fill="none" stroke="#FFE45C" strokeWidth={9} strokeLinejoin="round" />
        <line x1={esc(VX.TF)[0]} y1={esc(VX.TF)[1]} x2={esc(VX.BF)[0]} y2={esc(VX.BF)[1]} stroke="#FFE45C" strokeWidth={9} />
      </g>
      <polygon points={poli(VX.TF, VX.TR, VX.BR, VX.BF)} fill="#FFF3B0" opacity={brilho} />
      {TRENAS.map((r, i) => {
        const p = clamp(lin(NOW, r.a, r.b)), x2 = r.de[0] + (r.para[0] - r.de[0]) * p, y2 = r.de[1] + (r.para[1] - r.de[1]) * p;
        return p <= 0 || trena <= 0 ? null : (
          <g key={i} opacity={trena}>
            <line x1={r.de[0]} y1={r.de[1]} x2={x2} y2={y2} stroke="#1a1206" strokeWidth={26} strokeLinecap="round" />
            <line x1={r.de[0]} y1={r.de[1]} x2={x2} y2={y2} stroke="#FFC21A" strokeWidth={16} strokeLinecap="round" />
            <line x1={r.de[0]} y1={r.de[1]} x2={x2} y2={y2} stroke="#1a1206" strokeWidth={10} strokeDasharray="3 22" />
          </g>
        );
      })}
    </svg>
  );
};
const volume = (): Layer =>
  H((w, h) => <Volume w={w} h={h} />, BOX_C[0], BOX_C[1], D_BOX - 0.005, BOX.hw * (IMG_W / IMG_H) * (1 + 2 * PAD), BOX.hw * (1 + 2 * PAD),
    { sharp: true, from: T_ROOM2 - 0.05 });

const camS3: Key[] = [
  ...reverso(mergulhoJanela(T_OUT, T_FA, FA_C, ZA, TAMPA_H, D_TAMPA_H, HP_TAMPA_H, 8)),   // puxada para fora da tampa
  K(T_EMP, [FA_C[0], FA_C[1] + 6], ZA + 0.1, 0, "l"),                                // largo: a caixa no chão do porão
  K(T_FB, FB_C, ZB, 0, "io"),                                                        // avança e pousa (parada a regra)
  K(T_MERG3, FB_C, ZB, 0, "l"),
  ...mergulhoJanela(T_MERG3, T1 - 1 / 30, FB_C, ZB, FRENTE_H, D_FRENTE, HP_FRENTE, 7).slice(1), // na face da frente: a bancada
];
const s3: Shot = {
  a: T_OUT, b: T1, fade: 0, cam: camS3, hits: [T_TWENTY2], focus: D_BOX, atmos: { poeira: 8, seed: 41, de: T_OUT + 0.4 },
  layers: [
    FONT, ...nitido(fatias(HOLD)), veu(),
    Pg(BOX.src, BOX.x, BOX.yF, BOX.d, BOX.hw, { sharp: true, life: 0, shadow: false }),
    volume(),
    janelaL(DENTRO, [], TAMPA_H[0], TAMPA_H[1], D_TAMPA_H, HP_TAMPA_H, 9 / 16,
      { moldura: "nenhuma", sharp: true, to: T_OUT + 0.65, mv: (tt) => ({ o: 1 - clamp(lin(tt, T_OUT + 0.3, T_OUT + 0.6)) }) }),
    janelaL(BANCADA, [], FRENTE_H[0], FRENTE_H[1], D_FRENTE, HP_FRENTE, 9 / 16,
      { moldura: "nenhuma", sharp: true, from: T_MERG3 - 0.1, mv: surge(T_MERG3 - 0.1, 0.1) }),
  ],
};

export const SHOTS: Shot[] = [s1, s2, s3];

// =====================================================================================================================
// números por cima do filme (px de tela)
// =====================================================================================================================
const VERM = "#FF5A4E";
// junto das arestas, no enquadramento F_B
const P_LEN = telaB([496, 760]), P_WID = telaB([130, 716]), P_HEI = telaB([751, 424]);
const S_ARESTA = 120;
export const NUMS: NumDef[] = [
  { id: "billed", plano: "bancada", tipo: "numero", t0: T_PLANE, corte: T_MERG1, txt: "BILLED:", s: 84, x: 450, y: 196, ancora: "centro", impacto: false, cor: "#FFD9B0" },
  { id: "vinte-1", plano: "bancada", tipo: "numero", t0: T_TWENTY, corte: T_MERG1, txt: "20 KG", s: 230, x: 540, y: 290, ancora: "centro", cor: VERM },
  { id: "air", plano: "dentro", tipo: "numero", t0: T_AIR, corte: T_OUT, txt: "AIR", s: 300, x: 540, y: 520, ancora: "centro" },
  { id: "len", plano: "regra", tipo: "numero", t0: T_LENGTH, corte: T_SAI_REGRA, txt: "60", s: S_ARESTA, x: P_LEN[0], y: P_LEN[1] + 54, ancora: "centro" },
  { id: "wid", plano: "regra", tipo: "numero", t0: T_WIDTH, corte: T_SAI_REGRA, txt: "50", s: S_ARESTA, x: P_WID[0] - 138, y: P_WID[1] + 80, ancora: "centro" },
  { id: "hei", plano: "regra", tipo: "numero", t0: T_HEIGHT, corte: T_SAI_REGRA, txt: "40", s: S_ARESTA, x: P_HEI[0] + 70, y: P_HEI[1] - 60, ancora: "esq" },
  { id: "div", plano: "regra", tipo: "numero", t0: T_SIX, corte: T_SAI_REGRA, txt: "÷ 6,000", s: 110, x: 420, y: 196, ancora: "centro" },
  { id: "vinte-2", plano: "regra", tipo: "numero", t0: T_TWENTY2, corte: T_MERG3, txt: "20 KG", s: 170, x: 540, y: 290, ancora: "centro", cor: VERM },
  { id: "kilo", plano: "regra", tipo: "numero", t0: T_TWO, corte: T_MERG3, txt: "$2 A KILO", s: 96, x: 420, y: 196, ancora: "centro", impacto: false },
  { id: "quarenta", plano: "regra", tipo: "numero", t0: T_FORTY, corte: T_MERG3, txt: "$40", s: 150, x: 540, y: 1062, ancora: "centro", cor: VERM },
];
export const CLARAO: number[] = [T_POUSO0, T_TWENTY, T_TWENTY2];

// para a sonda de conferência (o filme não usa)
export const SONDA = { TEMPOS, C0, Z0, C1, Z1, TAMPA_B, BOX_C, FA_C, FB_C, TAMPA_H, FRENTE_H, P_LEN, P_WID, P_HEI, T_CHARGESF,
  caixaB: [VX.TB, VX.TR, VX.BR, VX.BF, VX.BL, VX.TL].map(telaB) };
