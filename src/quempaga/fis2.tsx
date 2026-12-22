// «O fiscal de graça» (QP1912, 19/12) · capítulo 2: 12,128 → 26,028 (p2 inteiro). Linha 2 do plano.md: a «versão oficial», com
// ironia. Um plano só, no guichê (cen-reparticao-guiche, frio). Molde: trz4.tsx (QP1812). Carimbo só sobre o Estado.
//   12,13  entra no guichê em z = 0, sem ninguém (o cap. 1 mergulha na tela do celular de K, que mostra isto); pousa 0,3 s.
//   12,26  «Receita»: a placa «RECEITA» (texto por código, sem brasão) cai sobre o vidro 3; a câmera anda.
//   12,51  F (o governo) sobe atrás do vidro 4, braço estendido (f-cracha); 12,70 «jura»: o cartãozinho da mão vira o
//          celular gigante do anúncio oficial «CNPJ / PELA INTERNET · DE GRAÇA»; «simples:»: brilhos.
//   13,94  «quem trabalha»: B, o pedreiro, entra pela esquerda na frente do balcão (b-colher); a câmera desce até ele; o
//          celular volta a ser cartão e F se abaixa. 15,52 «fatura»: B estende a mão (b-espera) e a régua surge;
//          16,14 «cinquenta»: a etiqueta «R$ 55 MIL / POR ANO» pula; a régua enche e chega à linha em «mil»; «por ano»: passa.
//   17,38  «tira»: B lê o papel (b-capacete); a câmera volta ao vidro e F sobe de novo; 17,80 «CNPJ»: o celular pula com
//          «CNPJ» pulsando; «internet,»: grifo; «graça,»: «DE GRAÇA» brilha. 20,17 «emite a nota»: F pega a pilha (f-entrega).
//   21,09  «Era»: a placa sobe; o calendário cai pendurado no lugar dela (1º JUL 2026 / OUT 2026 · ELEIÇÃO / 1º JAN 2027).
//          «julho.»: a folha de julho é riscada; «Adiaram»: a seta pula por cima de outubro e pousa em janeiro.
//   23,94  «eleição.» (impacto): a folha da eleição treme. «Quem»: F carimba (f-carimba); 24,69 «imaginaria.»: o carimbo
//          «DEPOIS DA URNA» bate na folha de janeiro (som na pausa, 25,40).
//   25,25  a folha de janeiro passa a mostrar a cozinha (Janela da cen-cozinha); 25,58 mergulho, ancorado no fim; em 26,028
//          a Janela enche o quadro = cen-cozinha em z = 0, sem gente (abertura do cap. 3).
import React from "react";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { t, fim, SEC } from "./fis-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hw, Hz, ponto } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
export const A2 = SEC.p2.start, FIM2 = SEC.p2.end;
const T_REC = t("p2", "Receita"), T_JURA = t("p2", "jura"), T_SIMP = t("p2", "simples:");
const T_QUEM = t("p2", "quem"), T_FAT = t("p2", "fatura"), T_CINQ = t("p2", "cinquenta");
const T_MIL = t("p2", "mil"), F_MIL = fim("p2", "mil"), T_ANO = t("p2", "ano"), F_ANO = fim("p2", "ano");
const T_TIRA = t("p2", "tira"), T_CNPJ = t("p2", "CNPJ"), T_INTER = t("p2", "internet,"), T_GRACA = t("p2", "graça,");
const T_EMITE = t("p2", "emite"), T_ERA = t("p2", "Era"), T_VALER = t("p2", "valer"), T_JULHO = t("p2", "julho.");
const T_ADI = t("p2", "Adiaram"), T_JAN = t("p2", "janeiro:"), T_ELEI = t("p2", "eleição."), T_QUEM2 = t("p2", "Quem", 2);
const T_IMAG = t("p2", "imaginaria.");
// coreografia
const T_PLACA = T_REC - 0.05;                    // a placa cai e bate em «Receita»
const T_SOBE = A2 + 0.38;                        // F sobe atrás do vidro 4 (ninguém nos primeiros 0,3 s)
const T_FONE1 = T_JURA, T_FONE1_SAI = T_QUEM + 0.5; // o celular do anúncio: 1ª vez (sai quando a câmera já desceu)
const T_ABX = T_QUEM + 0.3;                      // F sai pela direita (a câmera desce até B)
const T_SOBE2 = T_TIRA + 0.02;                   // e volta pela direita em «tira»
const T_FONE2 = T_CNPJ, T_FONE2_SAI = T_EMITE;   // 2ª vez: «CNPJ» → «emite»
const T_B = T_QUEM;                              // B entra pela esquerda
const T_REG = T_FAT, T_REG_CHEIA = F_MIL - 0.04, T_REG_SAI = T_TIRA + 0.3; // a etiqueta fica 1,5 s; a régua afunda // a régua enche de «fatura» até a linha no fim de «mil»
const T_PLACA_SAI = T_ERA;                       // a placa sobe; o calendário cai no lugar dela
const T_CAL = T_VALER - 0.12;                    // o calendário cai (assenta antes de «julho»)
const T_RISCA = T_JULHO + 0.04;                  // risca a folha de julho
const T_SETA = T_ADI, T_SETA_POUSA = T_JAN - 0.06; // a seta pula outubro e pousa em janeiro
const T_BATE = T_IMAG;                           // a marca do carimbo bate no começo de «imaginaria.» (som na pausa)
const T_JANF = fim("p2", "imaginaria.") + 0.16;   // a folha de janeiro passa a mostrar a cozinha
const T_DV0 = FIM2 - 0.45;                       // começa o mergulho (ancorado no fim do capítulo)
const T_FDV = FIM2 - 1 / 30;                     // o mergulho termina no último quadro do capítulo

// =====================================================================================================================
// cenas e limites da câmera (cópia do trz4)
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536); // 1º quadro do capítulo 3
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
const BD = BORDAS as Record<string, number[]>;
const lims = (c: Cena, z: number) => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    const dist = d - z;
    if (dist < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`${c.nome}-p${i}`] ?? [1, 1, 1, 1], hh = (c.h * d) / 2, ww = (c.h * (c.W / c.H) * d) / 2, m = 8 * dist;
    if (b[0] > 0.02) y0 = Math.max(y0, (FRAME.H2 * dist + m - hh) / F);
    if (b[2] > 0.02) y1 = Math.min(y1, (hh - FRAME.H2 * dist - m) / F);
    if (b[3] > 0.02) x0 = Math.max(x0, (FRAME.W2 * dist + m - ww) / F);
    if (b[1] > 0.02) x1 = Math.min(x1, (ww - FRAME.W2 * dist - m) / F);
  });
  return { x0, x1, y0, y1 };
};
const cabe = (c: Cena, [x, y]: V2, z: number): V2 => { const L = lims(c, z); return [Math.max(L.x0, Math.min(L.x1, x)), Math.max(L.y0, Math.min(L.y1, y))]; };
const KG = (tt: number, p: V2, z: number, e?: Key[5]): Key => K(tt, cabe(REP, p, z), z, 0, e);
const tela = (keys: Key[], p: V2, d: number, tt: number) => {
  const c = camAt(keys, tt), s = F / Math.max(0.3, d - c[3]);
  return { sx: FRAME.W2 + (p[0] - c[1]) * s, sy: FRAME.H2 + (p[1] - c[2]) * s, s };
};

// =====================================================================================================================
// F, o governo, atrás do vidro 4 (virado para a esquerda: o braço estendido segura o anúncio sobre o vidro 3)
// =====================================================================================================================
type P3 = [number, number, number];
const hx = (src: string, flip = false) => { const v = DIM[src].head?.[0] ?? 0.5; return flip ? 1 - v : v; };
const D_F = 14.0, F_P: P3 = [690, 1040, 430];       // x da cabeça, pé no chão (fatia p3), altura em px da pintura: grande, ao lado do anúncio
const fHh = pw(REP, F_P[2], D_F);
const fCab = (src: string, flip = false) => -(hx(src, flip) - 0.5) * fHh * asp(src);
// quanto F está abaixado (1 = escondido atrás do balcão): sobe no começo, abaixa quando a câmera desce até B, sobe em «tira»
const fEsc = (tt: number) => clamp(1 - outC(lin(tt, T_SOBE, T_SOBE + 0.4)) + Math.pow(lin(tt, T_ABX, T_ABX + 0.35), 2) * (1 - outC(lin(tt, T_SOBE2, T_SOBE2 + 0.4))));
const fDx = (tt: number) => fEsc(tt) * pw(REP, 400, D_F);
const fDy = (tt: number) => -Math.abs(Math.sin(Math.PI * lin(tt, T_SOBE + 0.25, T_SOBE + 0.45))) * pw(REP, 8, D_F);
const fMv = (src: string, flip: boolean) => mvW(D_F, (tt) => ({ dx: fCab(src, flip) + fDx(tt), dy: fDy(tt), rot: 1.1 * Math.sin(tt * 2.6 + 1.3), s: 1 + 0.012 * Math.sin(tt * 5.2 + 1.3) }));
const F_XY = Wc(REP, F_P[0], F_P[1], D_F);
const fLayer = (src: string, from: number, to: number | undefined, flip: boolean): Layer => ({
  src: src + ".png", x: (F_XY[0] * F) / D_F, y: (F_XY[1] * F) / D_F, h: (fHh * F) / D_F, d: D_F, base: true, life: 0, shadow: true, from, to, flip, mv: fMv(src, flip),
});
const naF = (src: string, flip: boolean, d: number, fx: number, fy: number): V2 => {
  const [px, py, ph] = F_P, w = ph * asp(src), x = flip ? 1 - fx : fx;
  return Wc(REP, px + (x - hx(src, flip)) * w, py - ph + fy * ph, d);
};
const fG = [fLayer("f-cracha", T_SOBE, T_EMITE, true), fLayer("f-entrega", T_EMITE, T_QUEM2, true), fLayer("f-carimba", T_QUEM2, undefined, true)];

// =====================================================================================================================
// o anúncio oficial: celular gigante na mão de F (projeto 460 × 660); a borda direita fica no cartãozinho do recorte
// =====================================================================================================================
const Estrela: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", opacity: o }}>
    <path d={`M ${r} 0 Q ${r * 1.12} ${r * 0.88} ${r * 2} ${r} Q ${r * 1.12} ${r * 1.12} ${r} ${r * 2} Q ${r * 0.88} ${r * 1.12} 0 ${r} Q ${r * 0.88} ${r * 0.88} ${r} 0 Z`}
      fill="#fff6c8" stroke="#f2b51b" strokeWidth={3} />
  </svg>
);
const BRILHOS: [number, number, number, number][] = [[52, 70, 34, 0], [410, 120, 28, 1.3], [40, 560, 26, 2.1], [420, 590, 36, 0.7], [230, 30, 22, 2.8], [440, 360, 24, 1.9]];
const Anuncio: React.FC = () => {
  const NOW = useNow();
  const ab1 = outC(lin(NOW, T_FONE1, T_FONE1 + 0.22)), fe1 = lin(NOW, T_FONE1_SAI, T_FONE1_SAI + 0.16);
  const ab2 = outC(lin(NOW, T_FONE2, T_FONE2 + 0.22)), fe2 = lin(NOW, T_FONE2_SAI, T_FONE2_SAI + 0.2);
  const k = NOW < T_FONE2 - 0.01 ? ab1 * (1 - fe1) : ab2 * (1 - fe2);
  const pulo = (t0: number) => (NOW >= t0 ? 1 + 0.16 * Math.exp(-(NOW - t0) / 0.25) * Math.abs(Math.cos((NOW - t0) * 8)) : 1);
  const grifo = outC(lin(NOW, T_INTER, T_INTER + 0.35));
  const burst = (t0: number) => (NOW >= t0 ? Math.exp(-(NOW - t0) / 0.5) : 0);
  const b = Math.max(burst(T_SIMP), burst(T_GRACA), burst(T_FONE2));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${Math.max(0.001, k)})`, transformOrigin: "70% 50%", opacity: clamp(k * 4), ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: "#16191f", border: "8px solid #0b0c0f", boxShadow: "0 22px 40px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 22, top: 50, right: 22, bottom: 40, borderRadius: 30, overflow: "hidden",
        background: "linear-gradient(170deg, #2a86e8, #1257b8 55%, #0c3f8c)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 52, textAlign: "center", fontSize: 150, lineHeight: 1, color: "#fff", letterSpacing: 2,
          transform: `scale(${pulo(T_CNPJ)})`, textShadow: "0 6px 0 rgba(0,0,0,.25)" }}>CNPJ</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 222, textAlign: "center", fontSize: 72, lineHeight: 1.05, color: "#fff" }}>PELA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", fontSize: 72, lineHeight: 1.05, color: "#fff" }}>
          <span style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 0, bottom: 2, height: 16, width: `${100 * grifo}%`, background: "#ffd84a", borderRadius: 8 }} />
            <span style={{ position: "relative" }}>INTERNET</span>
          </span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 378, textAlign: "center", fontSize: 60, lineHeight: 1, color: "#cfe3ff" }}>·</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontSize: 80, lineHeight: 1.05, color: "#ffd84a",
          WebkitTextStroke: "6px #5a3608", paintOrder: "stroke fill", transform: `scale(${pulo(T_GRACA)})`, textShadow: `0 0 ${18 + 30 * b}px rgba(255,214,90,${0.6 + 0.4 * b})` }}>DE GRAÇA</div>
      </div>
      <div style={{ position: "absolute", left: 180, top: 18, width: 100, height: 14, borderRadius: 7, background: "#2b2f37" }} />
      {BRILHOS.map(([x, y, r, ph], i) => {
        const tw = 0.55 + 0.45 * Math.sin(NOW * 6 + ph * 2.3);
        return <Estrela key={i} x={x} y={y} r={r * (1 + 0.9 * b) * (0.8 + 0.3 * tw)} o={clamp(0.35 + 0.65 * tw + b)} />;
      })}
    </div>
  );
};
const D_PH = D_F - 0.05;                             // na mão de F, na frente dele
const CARD = naF("f-cracha", true, D_PH, 0.91, 0.32);
const PH_W = pw(REP, 204, D_PH), PH_H = pw(REP, 293, D_PH);
const PH_C: V2 = [CARD[0] - pw(REP, 30, D_PH), CARD[1] - pw(REP, 6, D_PH)];
const fone = (): Layer => Hw(<Anuncio />, PH_C, D_PH, PH_W, PH_H, 460, 660, { from: T_FONE1 - 0.01, to: T_FONE2_SAI + 0.25, mv: mvW(D_PH, (tt) => ({ dx: fDx(tt), dy: fDy(tt) })) });

// a placa «RECEITA» pendurada em cima do vidro 3 (projeto 400 × 130; cópia da placa do trz4); sobe em «Era»
const PlacaRec: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_PLACA);
  const desce = (1 - outC(lin(NOW, T_PLACA, T_PLACA + 0.24))) * -620 - Math.pow(lin(NOW, T_PLACA_SAI, T_PLACA_SAI + 0.35), 2) * 1400;
  const rot = 9 * Math.exp(-2.4 * a) * Math.sin(8 * a);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% -200px" }}>
      <svg width={400} height={130} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={90} y1={-520} x2={100} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
        <line x1={310} y1={-520} x2={300} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 400, height: 130, borderRadius: 14, background: "linear-gradient(#24497d, #173560)", border: "6px solid #e8edf3",
        boxShadow: "0 10px 20px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 86, lineHeight: 1, color: "#fff", letterSpacing: 5, paddingTop: 8 }}>RECEITA</div>
    </div>
  );
};
const D_PL = 19.0, PL_C = Wc(REP, 514, 395, D_PL), PL_W = pw(REP, 150, D_PL);
const placa = (): Layer => Hw(<PlacaRec />, PL_C, D_PL, PL_W, PL_W * (130 / 400), 400, 130, { from: T_PLACA - 0.02, to: T_PLACA_SAI + 0.4 });

// =====================================================================================================================
// B, o pedreiro, na frente do balcão (pé no chão da fatia p3, d = 14,19; ele em 14,0)
// =====================================================================================================================
const D_B = 14.0, B_P: P3 = [300, 1050, 410];
const B_XY = Wc(REP, B_P[0], B_P[1], D_B), B_HW = pw(REP, B_P[2], D_B);
const bAnda = (tt: number) => -pw(REP, 320, D_B) * (1 - outC(lin(tt, T_B, T_B + 0.45))) - pw(REP, 460, D_B) * Math.pow(lin(tt, T_TIRA + 0.15, T_TIRA + 0.6), 2);
const bPulo = (tt: number) => -Math.sin(Math.PI * lin(tt, T_B + 0.32, T_B + 0.52)) * pw(REP, 9, D_B) - Math.sin(Math.PI * lin(tt, T_ANO, T_ANO + 0.22)) * pw(REP, 8, D_B);
const bG: Layer = {
  src: "b-colher.png", x: (B_XY[0] * F) / D_B, y: (B_XY[1] * F) / D_B, h: (B_HW * F) / D_B, d: D_B, base: true, life: 0, shadow: true, from: T_B, to: T_TIRA + 0.62,
  swap: [[T_FAT, "b-espera.png"], [T_TIRA, "b-capacete.png"]],
  mv: mvW(D_B, (tt) => ({ dx: bAnda(tt), dy: bPulo(tt) + Math.sin(tt * 2.4) * pw(REP, 1.2, D_B) })),
};

// =====================================================================================================================
// câmera
// =====================================================================================================================
const g = (tt: number, p: V2, z: number, e?: Key[5], dx = 0, dy = 0, dz = 0): Key => KG(tt, [p[0] + dx, p[1] + dy], z + dz, e);
// P: o vidro 3 com o anúncio e F (a placa em cima)
const ZP = 7.3, CP: V2 = cabe(REP, mira(PH_C, D_PH, ZP, 0.42, 0.385), ZP);
const ZP2 = 7.6, CP2: V2 = cabe(REP, mira(PH_C, D_PH, ZP2, 0.42, 0.385), ZP2);
// E: «emite a nota»: a pilha de F em primeiro plano
const ZE = 9.0, CE: V2 = cabe(REP, mira(naF("f-entrega", true, D_F, 0.5, 0.42), D_F, ZE, 0.5, 0.46), ZE);
// B: o pedreiro e a régua, na frente do balcão
const ZB = 3.6, CB: V2 = cabe(REP, mira(B_XY, D_B, ZB, 0.3, 0.8), ZB);
// C: o calendário pendurado sobre o vidro 3 (F à direita, no vidro 4)
const ZC = 7.3, CC: V2 = cabe(REP, mira(naF("f-entrega", true, D_F, 0.514, 0.1), D_F, ZC, 0.82, 0.2), ZC);
const D_C = D_F - 0.4, P_CAL = ponto([CC[0], CC[1], ZC], D_C, 450 / 1080, 739 / 1920); // na frente de F
const camG0: Key[] = [
  K(A2, [0, 0], 0, 0),
  K(A2 + 0.3, [0, 3], 0.05, 0, "l"),                                    // pousa (ninguém nos primeiros 0,3 s)
  g(T_JURA + 0.45, CP, ZP, "o"),                                         // anda até o vidro 3: a placa bate, F sobe, o anúncio pula
  g(T_QUEM + 0.12, CP, ZP, "l", -5, 3, 0.15),                           // segura (brilhos em «simples:»)
  g(T_QUEM + 0.85, CB, ZB, "io"),                                       // «quem trabalha»: desce até B, que entra
  g(T_TIRA, CB, ZB, "l", 6, -4, 0.2),                                   // segura: a régua enche
  g(T_TIRA + 0.6, CP2, ZP2, "io"),                                      // «tira um CNPJ»: volta ao vidro, F sobe
  g(T_EMITE, CP2, ZP2, "l", -4, 3, 0.15),
  g(T_EMITE + 0.45, CE, ZE, "io"),                                     // «emite a nota»: a pilha em primeiro plano
  g(T_ERA, CE, ZE, "l", 2, -2, 0.2),
  g(T_ERA + 0.7, CC, ZC, "io"),                                         // «Era pra valer»: sobe até o calendário que cai
  g(T_DV0, CC, ZC, "l", 3, -3, 0.25),
];

// =====================================================================================================================
// a régua (presa ao mundo na frente de B; projeto 1080 × 1320 = o quadro de y 280 a 1600 na câmera B)
// =====================================================================================================================
const RY0 = 280, R_LINHA = 330, R_BASE = 1256, R_TOPO = 200;          // y de projeto: linha, base e topo da barra
const Regua: React.FC = () => {
  const NOW = useNow();
  const ap = clamp((NOW - T_REG) / 0.2), kAp = ap < 1 ? 0.6 + 0.5 * outC(ap) - 0.1 * Math.sin(Math.PI * ap) : 1;
  const enche = Math.pow(lin(NOW, T_REG + 0.15, T_REG_CHEIA), 0.9), passa = outC(lin(NOW, T_ANO, F_ANO));
  const nivel = R_BASE - (R_BASE - R_LINHA) * enche - 46 * passa;     // y do topo do líquido
  const et = clamp((NOW - T_CINQ) / 0.2), kEt = et < 1 ? 0.55 + 0.6 * outC(et) - 0.15 * Math.sin(Math.PI * et) : 1;
  const flash = NOW >= T_MIL ? Math.exp(-(NOW - T_MIL) / 0.3) : 0;
  const BX0 = 655, BX1 = 745, sai = lin(NOW, T_REG_SAI, T_REG_SAI + 0.28);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, opacity: clamp(ap * 4) * (1 - sai), transform: `translateY(${700 * sai * sai}px)` }}>
      {/* a barra */}
      <div style={{ position: "absolute", left: BX0, top: R_TOPO, width: BX1 - BX0, height: R_BASE - R_TOPO, transform: `scaleY(${kAp})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", border: "7px solid #1c1a17", borderRadius: 14, boxShadow: "0 14px 26px rgba(0,0,0,.45)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: Math.min(nivel, R_LINHA) - R_TOPO, height: Math.max(0, R_LINHA - nivel), background: "#e0322b" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: Math.max(nivel, R_LINHA) - R_TOPO, bottom: 0, background: "linear-gradient(#5fd068, #2e9d43)" }} />
          {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, width: i % 2 ? 26 : 44, top: (i + 1) * 100, height: 6, background: "#1c1a17" }} />)}
        </div>
      </div>
      {/* a linha */}
      <svg width={1080} height={1320} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={150} y1={R_LINHA} x2={830} y2={R_LINHA} stroke="#d4161d" strokeWidth={10 + 8 * flash} strokeDasharray="34 18" strokeLinecap="round"
          pathLength={1} style={{ opacity: clamp(ap * 3) }} />
      </svg>
      {/* a etiqueta da linha */}
      {et > 0 ? (
        <div style={{ position: "absolute", left: 175, top: 4, width: 610, height: 222, transform: `rotate(-2deg) scale(${kEt * (1 + 0.08 * flash)})`, opacity: clamp(et * 5) }}>
          <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 18, boxShadow: "0 16px 30px rgba(0,0,0,.5)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontSize: 116, lineHeight: 1, color: "#b3121b", letterSpacing: -1 }}>R$ 55 MIL</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 136, textAlign: "center", fontSize: 70, lineHeight: 1, color: "#1c1a17" }}>POR ANO</div>
        </div>
      ) : null}
    </div>
  );
};
const D_R = 13.9;
const P_REG = ponto([CB[0], CB[1], ZB], D_R, 0.5, (RY0 + 660) / 1920);
const regua = (): Layer => Hz(<Regua />, P_REG, D_R, 1080, 1320, ZB, { from: T_REG - 0.01, to: T_REG_SAI + 0.3 });

// =====================================================================================================================
// o calendário pendurado (projeto 640 × 1000: três folhas em coluna e a seta à direita); a folha de janeiro é o portal
// =====================================================================================================================
const CAL_W = 640, CAL_H = 1000, U_C = (D_C - ZC) / F;               // mundo por px de projeto
const cal2w = (x: number, y: number, d = D_C): V2 => [P_CAL[0] + (x - CAL_W / 2) * U_C * ((d - ZC) / (D_C - ZC)), P_CAL[1] + (y - CAL_H / 2) * U_C * ((d - ZC) / (D_C - ZC))];
const FOLHAS: { y: number; mes: string; cor: string; corpo: React.ReactNode }[] = [
  { y: 0, mes: "JUL 2026", cor: "#c8282a", corpo: <span style={{ fontSize: 160 }}>1º</span> },
  { y: 350, mes: "OUT 2026", cor: "#4b5a6e", corpo: <span style={{ fontSize: 100 }}>ELEIÇÃO</span> },
  { y: 700, mes: "JAN 2027", cor: "#c8282a", corpo: <span style={{ fontSize: 160 }}>1º</span> },
];
const Calendario: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_CAL);
  const desce = (1 - outC(lin(NOW, T_CAL, T_CAL + 0.3))) * -1500, rot = 4 * Math.exp(-2.6 * a) * Math.sin(8.5 * a);
  const risca = lin(NOW, T_RISCA, T_RISCA + 0.28);
  const seta = outC(lin(NOW, T_SETA, T_SETA_POUSA));
  const pousa = NOW >= T_JAN ? 1 + 0.1 * Math.exp(-(NOW - T_JAN) / 0.22) * Math.abs(Math.cos((NOW - T_JAN) * 9)) : 1;
  const treme = NOW >= T_ELEI && NOW < T_ELEI + 0.45 ? 7 * Math.exp(-(NOW - T_ELEI) / 0.15) * Math.sin((NOW - T_ELEI) * 70) : 0;
  const luzEl = NOW >= T_ELEI ? Math.exp(-(NOW - T_ELEI) / 0.5) : 0, abre = lin(NOW, T_JANF, T_JANF + 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "40% -400px" }}>
      <svg width={CAL_W} height={CAL_H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={110} y1={-900} x2={110} y2={10} stroke="#59616b" strokeWidth={7} strokeDasharray="14 7" />
        <line x1={390} y1={-900} x2={390} y2={10} stroke="#59616b" strokeWidth={7} strokeDasharray="14 7" />
        {[0, 1].map((i) => <line key={i} x1={i ? 390 : 110} y1={300} x2={i ? 390 : 110} y2={350} stroke="#59616b" strokeWidth={7} />)}
        {[0, 1].map((i) => <line key={i + 2} x1={i ? 390 : 110} y1={650} x2={i ? 390 : 110} y2={700} stroke="#59616b" strokeWidth={7} />)}
      </svg>
      {FOLHAS.map((f, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: f.y, width: 500, height: 300,
          transform: i === 2 ? `scale(${pousa})` : i === 1 ? `rotate(${treme}deg)` : undefined, transformOrigin: "50% 50%" }}>
          <div style={{ position: "absolute", inset: 0, background: i === 1 ? `rgb(${251},${248 - 20 * luzEl},${239 - 120 * luzEl})` : "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 12, boxShadow: "0 14px 26px rgba(0,0,0,.45)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 100, background: f.cor, color: "#fff", fontSize: 82, lineHeight: "108px", textAlign: "center", letterSpacing: 3 }}>{f.mes}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 100, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#1c1a17", lineHeight: 1, paddingTop: 10 }}>{f.corpo}</div>
          </div>
          {i === 2 && abre > 0 ? (
            <div style={{ position: "absolute", left: 250 - JW / 2 - 8, top: 200 - JH / 2 - 8, width: JW + 16, height: JH + 16, borderRadius: 6, background: "#1c1a17", opacity: clamp(abre * 3) }} />
          ) : null}
          {i === 0 && risca > 0 ? (
            <svg width={500} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <line x1={70} y1={282} x2={430} y2={118} stroke="#e01b1b" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(risca * 1.8)} />
              <line x1={70} y1={118} x2={430} y2={282} stroke="#e01b1b" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(risca * 1.8 - 0.8)} />
            </svg>
          ) : null}
        </div>
      ))}
      {/* a seta: sai de julho, pula por cima de outubro e pousa em janeiro */}
      {seta > 0 ? (
        <svg width={CAL_W} height={CAL_H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d="M 470 150 C 590 160, 590 840, 520 850" fill="none" stroke="#1c1a17" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seta} />
          <path d="M 470 150 C 590 160, 590 840, 520 850" fill="none" stroke="#ffd84a" strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seta} />
          {seta > 0.97 ? <polygon points="490,850 556,808 556,892" fill="#ffd84a" stroke="#1c1a17" strokeWidth={7} strokeLinejoin="round" /> : null}
        </svg>
      ) : null}
    </div>
  );
};
const calendario = (): Layer => Hz(<Calendario />, P_CAL, D_C, CAL_W, CAL_H, ZC, { from: T_CAL - 0.01 });

// o carimbo «DEPOIS DA URNA» na folha de janeiro: cai, bate e treme 2 quadros; some antes de a Janela encher o quadro
const Marca: React.FC = () => {
  const NOW = useNow(), p = (NOW - T_BATE) / 0.12;
  const k = 1 + 1.4 * (1 - outC(clamp(p))), tr = NOW >= T_BATE + 0.12 && NOW < T_BATE + 0.12 + 2 / 30 ? (Math.round((NOW - T_BATE) * 30) % 2 ? 7 : -7) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp(p * 4) }}>
      <div style={{ ...BALOO, fontSize: 76, lineHeight: 0.92, color: "#c81e1e", border: "8px solid #c81e1e", borderRadius: 14, padding: "12px 24px 2px", whiteSpace: "nowrap", letterSpacing: 2, textAlign: "center",
        background: "rgba(255,255,255,.55)", transform: `translate(${tr}px, ${-tr / 2}px) rotate(-6deg) scale(${k})`, mixBlendMode: "multiply" }}>DEPOIS DA<br />URNA</div>
    </div>
  );
};
const D_ST = D_C - 0.03;
const carimbo = (): Layer => Hz(<Marca />, cal2w(250, 900, D_ST), D_ST, 560, 220, ZC, { from: T_BATE - 0.01, mv: (tt) => ({ o: 1 - lin(tt, T_DV0 + 0.04, T_DV0 + 0.22) }) });

// a Janela da cozinha no corpo da folha de janeiro (na frente do «1º»): aparece depois do carimbo
const D_JAN = D_C - 0.01, JH = 176, JW = Math.round(JH * 0.75);
const JAN_C = cal2w(250, 900, D_JAN), JAN_HP = (JH * U_C * F) / D_JAN * ((D_JAN - ZC) / (D_C - ZC));
const janela = (): Layer => janelaL(COZ, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JW / JH, { moldura: "nenhuma", from: T_JANF, mv: (tt) => ({ o: clamp((tt - T_JANF) / 0.16) }) });

const LAST = camG0[camG0.length - 1];
const DIVE = mergulhoJanela(T_DV0 + 0.005, T_FDV, [LAST[1], LAST[2]], LAST[3], JAN_C, D_JAN, JAN_HP).slice(1);
const camG: Key[] = [...camG0, ...DIVE, [FIM2, ...DIVE[DIVE.length - 1].slice(1)] as Key];

// =====================================================================================================================
// o plano
// =====================================================================================================================
const sG: Shot = {
  a: A2, b: FIM2, fade: 0, cam: camG, hits: [T_ELEI],
  // foco: o fundo (z = 0) → o vidro; B; o vidro de novo; o calendário; no mergulho, a Janela
  focus: (tt) => tt < T_QUEM + 0.3 ? 40 - (40 - D_PH) * lin(tt, A2 + 0.3, A2 + 0.9)
    : tt < T_TIRA ? D_PH - (D_PH - D_B) * lin(tt, T_QUEM + 0.3, T_QUEM + 0.85)
      : tt < T_ERA ? D_B + (D_PH - D_B) * lin(tt, T_TIRA, T_TIRA + 0.6)
        : D_PH + (D_C - D_PH) * lin(tt, T_ERA, T_ERA + 0.7) + (D_JAN - D_C) * lin(tt, T_DV0, T_DV0 + 0.1),
  atmos: { poeira: 12, seed: 912, de: A2, raios: { x: 0.5, ang: 0, cor: "rgba(170,205,255,.4)", forca: 0.3 } },
  layers: [FONT, ...fundo(REP, A2 + 0.3), ...fG, placa(), fone(), calendario(), janela(), carimbo(), bG, regua()],
};

export const SHOTS: Shot[] = [sG];
export const SONDA = { camG, PH_C, D_PH, PH_W, PH_H, B_XY, D_B, P_REG, D_R, P_CAL, D_C, JAN_C, JAN_HP, D_JAN, PL_C, CARD, F_P, CP, CB, CC, ZP, ZB, ZC, cal2w, tela };
