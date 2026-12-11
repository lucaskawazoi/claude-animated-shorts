// Trecho t1b do ep. 4 «What If You Were Born With Infinite IQ?» (filme inteiro, voz v2): o relance novo, 0 → 11,733 s
// (quadros 0–351). Reaproveita a abertura aprovada (../e4/t1.tsx, sem editá-la) com a fala a00 nova («…about to meet your
// baby's sister, and afraid you'll figure her out in five minutes. But first, you're four hours old, and you're hungry.»).
//   A1  0 → 3,46     corredor do hospital à noite, a câmera chega andando e pousa em «window» (2,80) no plano médio dele
//   A2  3,46 → 4,98  ⚡ «smartest»: a nuca dele e o rosto inseguro refletido no vidro, «IQ ∞» no canto do olho (3,60)
//   V   4,98 → 10,10 dissolução em movimento para o vidro: atrás dele o berçário (portal) com a IRMÃ no berço de «você»;
//                    o olhar liga o olho refletido a ela («sister», 6,00: anel + «SISTER»); «afraid» (6,70): a mão com o
//                    chocalho entra desfocada embaixo à esquerda; «figure her out»: três medidas; ⚡ «five» (8,04): «5 MIN»
//                    com o cronômetro; «But first» (9,04): mergulho no vidro, o berço troca dela para o de «você» (9,3 → 9,8)
//                    e o contador gira de DAY 6,209 a DAY 1 · HOUR 4
//   C1  10,10 → 11,733 o berçário cheio (= o sC1 velho): empurra para o berço com as mesmas chaves do camD velho
// Emenda: o quadro 351 (11,70 s) é o quadro 269 da amostra v3 (8,967 s); o 352 é o 270 velho (o soco de «hungry», com o
// impacto). Por isso o último segmento da câmera de C1 é o velho deslocado em +82 quadros, e o relógio das camadas de C1
// (poeira) também.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { CIANO, F, K, TOM, aposImpacto, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, face, lin, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, liga, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { BERCO, cen, fat } from "../e4/comum";
import { Inf } from "../e4/t1";

const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
const dist = (mundo: number, tela: number) => (mundo * F) / tela; // distância da câmera para esse tamanho virar `tela` px
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d (de t3.tsx)
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};

// ---------- tempos (src/quiet/e4c/palavras.json, voz v2) ----------
const T_WIN = 2.8, T_SMART = 3.46, T_IQ = 3.6, T_ABOUT = 4.98, T_SISTER = 6.0, T_AFRAID = 6.7;
const T_FIG = 7.28, T_HER = 7.46, T_OUT = 7.68, T_FIVE = 8.04, T_BUT = 9.04, T_CHEIO = 10.1;
export const FIM = 352 / 30; // 11,733: o quadro 352 é o 270 da amostra
const DESLOC = FIM - 9.0; // +2,733 s: tempo novo = tempo da amostra + DESLOC

// ---------- recorte com filtro de luz próprio, como camada HTML centrada (de t1.tsx) ----------
const Recorte: React.FC<{ src: string; w: number; h: number; filtro?: string; flip?: boolean; mask?: string }> = ({ src, w, h, filtro, flip, mask }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask }}>
    <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10}
      style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
const fig = (src: string, xw: number, yF: number, d: number, hw: number, filtro: string, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} filtro={filtro} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });
const sombra = (src: string, xw: number, yF: number, d: number, hw: number, luz: Luz, extra: { mv?: Layer["mv"]; from?: number; to?: number } = {}): Layer =>
  boneco(src, xw, yF, d, hw, { luz, ...extra })[0];

// ---------- A · o corredor, 17 anos depois (mesmas medidas de t1.tsx) ----------
const CORR = "e4-cen-corredor", BERC = "e4-cen-bercario";
const D_PAR = fat(CORR, 0) - 0.02; // o vidro da janela (portal)
const V17 = "e4-v17-janela";
const VOCE_D = fat(CORR, 3) - 0.05, [VOCE_X, VOCE_Y] = Wp(610, 690, VOCE_D), VOCE_H = alt(430, VOCE_D);
const CAB = face(V17, VOCE_X, VOCE_H, VOCE_Y), CAB_D = VOCE_H * 0.19;
const LUZ_COR: Luz = { ang: -16, comp: 0.5, forca: 0.5 };
const ESCURO = "brightness(0.56) saturate(0.85) contrast(1.04)";

// A1 · 0 → 3,46: chega andando, baixa e aberta, e POUSA em «window» (2,80) no plano médio dele com a janela
const A_FIM: V2 = Wp(700, 430, VOCE_D), Z_A = VOCE_D - dist(VOCE_H, 800);
const camA: Key[] = [K(0, Wp(800, 600, VOCE_D), 0.2, 0.8),
  K(T_WIN, [A_FIM[0] + 6, A_FIM[1] + 4], Z_A - 0.06, 0, "o"), K(T_SMART, A_FIM, Z_A, 0, "l")];
const CAPA_L: Layer[] = [...cen(CORR), sombra(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, LUZ_COR), fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO)];
const sA1: Shot = { a: 0, b: T_SMART, fade: 0, tone: TOM, focus: VOCE_D, cam: camA, layers: CAPA_L };
// o 1º quadro do filme (t10 e01 e t11 f03 o re-renderizam daqui): as camadas do corredor e a chave da câmera em 0 s
export const CAPA: { layers: Layer[]; cam: Key; focus: number } = { layers: CAPA_L, cam: camA[0], focus: VOCE_D };

// A2 · 3,46 → 4,98: ⚡ corte seco; a nuca à esquerda, o rosto preocupado refletido no vidro à direita; segura
const R_C: V2 = [CAB[0] + CAB_D * 2.3, CAB[1] + CAB_D * 0.05];
const RW = CAB_D * 1.25, RH = (RW * 898) / 708;
const R_CEN: V2 = [R_C[0] - 0.039 * RW, R_C[1] + 0.232 * RH];
const OLHO_R: V2 = [(0.546 - 0.5) * RW, (0.35 - 0.5) * RH]; // olho da direita no espelho, a partir do centro da camada
const R_OLHO: V2 = [R_CEN[0] + OLHO_R[0], R_CEN[1] + OLHO_R[1]];
const VIDRO: V2 = Wp(799, 318, VOCE_D), VIDRO_W = alt(812, VOCE_D), VIDRO_H = alt(256, VOCE_D);
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(112deg, rgba(255,255,255,0) 28%, rgba(255,255,255,.10) 39%, rgba(255,255,255,.03) 45%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 63%, rgba(255,255,255,.07) 67%, rgba(255,255,255,0) 71%)" }} />
);
const ROSTO = (w: number, h: number) => <Recorte src="e4-v17-rosto" w={w} h={h} flip filtro="brightness(0.92) contrast(0.92) saturate(0.85)"
  mask="linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0) 90%)" />;
const D_REF = VOCE_D + 0.01; // o reflexo no vidro
const Z2 = VOCE_D - dist(CAB_D, 380), ALVO2: V2 = [CAB[0] + CAB_D * 1.25, CAB[1] + CAB_D * 0.35];
const camB: Key[] = [K(T_SMART, ALVO2, Z2), K(T_ABOUT + 0.25, [ALVO2[0] + CAB_D * 0.07, ALVO2[1]], Z2 + (VOCE_D - Z2) * 0.025, 0, "l")];
const sA2: Shot = { a: T_SMART, b: T_ABOUT, fade: 0, hits: [T_SMART], tone: TOM, cam: camB,
  focus: Z2 + 0.75 * (VOCE_D - Z2),
  layers: [...cen(CORR),
    H((w, h) => <Brilho w={w} h={h} />, VIDRO[0], VIDRO[1], VOCE_D + 0.005, VIDRO_W, VIDRO_H),
    H(ROSTO, R_CEN[0], R_CEN[1], D_REF, RW, RH, { mv: () => ({ o: 0.76 }) }),
    olho(R_OLHO, VOCE_D + 0.004, "", T_IQ, T_ABOUT + 0.2, { tam: CAB_D * 0.3, lado: 1 }),
    H((w, h) => <Inf w={w} h={h} from={T_IQ} />, R_OLHO[0] + CAB_D * 0.3 * (0.75 + 1.6), R_OLHO[1] - CAB_D * 0.3 * 0.55, VOCE_D + 0.003,
      CAB_D * 0.3 * 3.2, CAB_D * 0.3 * 1.5, { from: T_IQ, to: T_ABOUT }),
    fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO, { sharp: true })] };

// ---------- o portal: o berçário atrás do vidro, com um bebê no berço de «você» (BERCO) ----------
// Exportado para t10 (e01: a irmã no mesmo berço; e06: o mergulho interno no mesmo vidro). Igual à Janela de t1.tsx, mais:
// base = opacidade antes do mergulho; o berço troca de `de` para `para` em dissolução entre troca[0] e troca[1].
const QUENTE = "brightness(0.86) sepia(0.22) saturate(1.02)"; // o recorte na luz âmbar do berçário
export const JanelaIrma: React.FC<{ w: number; h: number; from: number; t0: number; t1: number; base: number; de: string; para?: string; troca?: [number, number] }> =
  ({ w, h, from, t0, t1, base, de, para, troca }) => {
    const NOW = useNow(), m = outC(lin(NOW, t0, t1 - 0.1)), mm = Math.pow(lin(NOW, t0, t1 - 0.06), 1.7), ent = lin(NOW, from, from + 0.3), fim = m >= 0.999;
    const E = 40 * (1 - mm);
    const mask = fim ? undefined : `linear-gradient(to right, rgba(0,0,0,0) 0%, #000 ${E.toFixed(2)}%, #000 ${(100 - E).toFixed(2)}%, rgba(0,0,0,0) 100%)`;
    const k = h / 1024, ph = BERCO.hpx, pw = ph * asp(de), q = para && troca ? lin(NOW, troca[0], troca[1]) : 0;
    const bebe = (src: string, o: number) => o <= 0 ? null : <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10}
      style={{ position: "absolute", left: BERCO.px - pw / 2, top: BERCO.py - ph, width: pw, height: ph, filter: QUENTE, opacity: o }} />;
    return (
      <div style={{ width: w, height: h, overflow: "hidden", position: "relative", opacity: fim ? 1 : ent * (base + (1 - base) * m), WebkitMaskImage: mask, maskImage: mask }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0",
          filter: fim ? undefined : `brightness(${(1 + 0.22 * (1 - m)).toFixed(3)}) saturate(${(1 + 0.25 * (1 - m)).toFixed(3)})` }}>
          <Img src={staticFile(`quiet/${BERC}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
          {bebe(de, 1 - q)}
          {para ? bebe(para, q) : null}
        </div>
      </div>
    );
  };
export const P_JANELA: V2 = Wp(799, 318, D_PAR), D_JANELA = D_PAR, HP_JANELA = 348; // centro do vidro, profundidade, altura
// ponto (ix, iy) da imagem do berço (594 × 937, e4-irma-berra / e4-bebe-berra) dentro do portal → mundo na profundidade do vidro
const K_J = (HP_JANELA / 1024) * (D_JANELA / F); // px da foto do berçário → mundo, dentro do portal
export const bercoNaJanela = (ix: number, iy: number): V2 => {
  const pw = BERCO.hpx * (594 / 937), px = BERCO.px - pw / 2 + (ix * pw) / 594, py = BERCO.py - BERCO.hpx + (iy * BERCO.hpx) / 937;
  return [P_JANELA[0] + (px - 768) * K_J, P_JANELA[1] + (py - 512) * K_J];
};
export const janelaIrma = (from: number, t0: number, t1: number, base: number, de: string, para?: string, troca?: [number, number]): Layer =>
  ({ html: <JanelaIrma w={HP_JANELA * 1.5} h={HP_JANELA} from={from} t0={t0} t1={t1} base={base} de={de} para={para} troca={troca} />,
    w: HP_JANELA * 1.5, h: HP_JANELA, x: (P_JANELA[0] * F) / D_JANELA, y: (P_JANELA[1] * F) / D_JANELA, d: D_JANELA, sharp: true, from });

// ---------- V · 4,98 → 10,10: o vidro, a irmã, o medo e o mergulho ----------
const IRMA = "e4-irma-berra", BEBE = "e4-bebe-berra";
// ela (cabeça e manta): centro no ponto (305, 340) da imagem do berço, raio de 281 px da imagem
const Q = bercoNaJanela(305, 340), QR = 281 * (BERCO.hpx / 937) * K_J;
const D_OV = D_PAR - 0.02; // o olhar do QI na frente do portal
const V_IN = T_ABOUT - 0.2; // o plano V entra em dissolução (0,4 s) por cima do A2
const T_POUSA = 5.6;
const camV: Key[] = [
  kam(V_IN, Q, D_PAR, 2.78, [300, 70]),                 // ainda perto do reflexo (Q embaixo à direita, como no A2)
  kam(T_POUSA, Q, D_PAR, 2.55, [-140, 20], 0, "io"),    // desliza para o vidro e pousa: ela no meio, o reflexo à direita
  kam(6.6, Q, D_PAR, 2.58, [-136, 18], 0, "l"),
  kam(7.2, Q, D_PAR, 2.66, [-106, 12], 0, "io"),        // «afraid»: o reflexo some, o foco passa para ela
  kam(T_BUT, Q, D_PAR, 2.7, [-100, 10], 0, "l"),
];
const ULT = camV[camV.length - 1];
camV.push(...mergulho(T_BUT, T_CHEIO, [ULT[1], ULT[2]], ULT[3], P_JANELA, D_JANELA, HP_JANELA).slice(1));

// o reflexo dele no vidro: fica no mesmo lugar da TELA enquanto a câmera desliza (o reflexo anda com quem olha) e trava
// no mundo quando ela pousa; some entre 6,4 e 6,95 (o olhar atravessa o vidro)
const RS: V2 = [1330, 520]; // centro do reflexo na tela
const ancora = (t: number): V2 => {
  const c = camAt(camV, Math.min(t, T_POUSA)), dd = D_REF - c[3];
  return [c[1] + ((RS[0] - 960) * dd) / F, c[2] + ((RS[1] - 540) * dd) / F];
};
const RV = ancora(T_POUSA), RV_OLHO: V2 = [RV[0] + OLHO_R[0], RV[1] + OLHO_R[1]];
const opR = (t: number) => 0.72 * (1 - lin(t, 6.4, 6.95));
const segue = (d: number, o?: (t: number) => number) => (t: number) => { const a = ancora(t); return { dx: ((a[0] - RV[0]) * F) / d, dy: ((a[1] - RV[1]) * F) / d, o: o?.(t) }; };
const reflexoV: Layer[] = [
  H(ROSTO, RV[0], RV[1], D_REF, RW, RH, { mv: segue(D_REF, opR), to: 6.95 }),
  { ...olho(RV_OLHO, D_REF - 0.006, "", V_IN, 6.95, { tam: CAB_D * 0.3, lado: 1 }), mv: segue(D_REF - 0.009) },
];
// a mão dele com o chocalho canônico, em primeiro plano, desfocada, embaixo à esquerda (≈ 640 px de altura com a câmera
// de 7,2 s), a 1,25 da câmera: no mergulho a câmera passa por ela
const C72 = camAt(camV, 7.2), D_MAO = C72[3] + 1.25, MAO_H = (640 * 1.25) / F;
const MAO: V2 = [C72[1] + ((300 - 960) * 1.25) / F, C72[2] + ((800 - 540) * 1.25) / F];
const mao = H((w, h) => <Recorte src="e4-mao-chocalho" w={w} h={h} filtro="brightness(0.8) sepia(0.16) saturate(0.95) blur(1.3px)" />,
  MAO[0], MAO[1], D_MAO, MAO_H * asp("e4-mao-chocalho"), MAO_H, { from: T_AFRAID, mv: seca(T_AFRAID, D_MAO, -46, 34, 0.2) });

// «5 MIN»: o rótulo amarelo com um cronômetro ciano ao lado, cujo ponteiro dá cinco voltas em 0,4 s (00:00 → 05:00)
const Crono: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.07), px = h / 1.45, r = px * 0.42, esp = px * 0.07;
  const ang = 360 * 5 * outC(lin(NOW, from, from + 0.4)), a = (ang - 90) * (Math.PI / 180);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", gap: px * 0.22, justifyContent: "center",
      transform: `scale(${1.12 - 0.12 * outC(q)})` }}>
      <svg width={r * 2 + esp * 4} height={r * 2 + esp * 6} viewBox={`${-r - esp * 2} ${-r - esp * 4} ${r * 2 + esp * 4} ${r * 2 + esp * 6}`}
        style={{ overflow: "visible", filter: `drop-shadow(0 0 ${(esp * 1.2).toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(esp * 3.5).toFixed(1)}px rgba(63,230,255,.4))` }}>
        <circle cx={0} cy={0} r={r} stroke={CIANO} strokeWidth={esp} fill="none" />
        <path d={`M ${-r * 0.22} ${-r - esp * 2.6} L ${r * 0.22} ${-r - esp * 2.6} M 0 ${-r - esp * 2.6} L 0 ${-r}`} stroke={CIANO} strokeWidth={esp} strokeLinecap="round" />
        {[0, 90, 180, 270].map((g) => { const b = (g * Math.PI) / 180; return <path key={g} d={`M ${Math.sin(b) * r * 0.72} ${-Math.cos(b) * r * 0.72} L ${Math.sin(b) * r * 0.86} ${-Math.cos(b) * r * 0.86}`} stroke={CIANO} strokeWidth={esp * 0.7} strokeLinecap="round" />; })}
        <path d={`M 0 0 L ${Math.cos(a) * r * 0.74} ${Math.sin(a) * r * 0.74}`} stroke={CIANO} strokeWidth={esp} strokeLinecap="round" />
        <circle cx={0} cy={0} r={esp * 0.9} fill={CIANO} />
      </svg>
      <div style={{ ...rotuloCss(px) }}>5 MIN</div>
    </div>
  );
};

const ESP = alt(1.25, D_PAR) * 1.1; // espessura das linhas do olhar (≈ 4 px no enquadramento)
const olharV: Layer[] = [
  // «baby's sister» (5,66): o olhar sai do olho refletido e vai até ela
  liga(RV_OLHO, [Q[0] + QR * 0.72, Q[1] - QR * 0.62], D_OV, 5.66, 6.95, { esp: ESP }),
  // «sister» (6,00): o anel nela (cabeça e manta) e o nome em cima
  anel(Q, D_OV, QR, T_SISTER, undefined, T_BUT, { esp: ESP * 1.6 }),
  rotulo("SISTER", [Q[0], Q[1] - QR - alt(25, D_OV)], D_OV, T_SISTER + 0.12, T_FIVE, alt(29, D_OV)),
  // «figure her out»: comprimento (ao longo do corpo, por fora à esquerda), peso (prumo até o chão) e choro (da boca para fora)
  // (nenhuma passa pelo rosto dela: o comprimento corre por fora da cabeça e da manta, o choro sai do lado da cabeça)
  medida(bercoNaJanela(108, 234), bercoNaJanela(295, 536), D_OV, T_FIG, undefined, T_BUT, { esp: ESP }),
  medida(bercoNaJanela(352, 470), bercoNaJanela(352, 925), D_OV, T_HER, undefined, T_BUT, { esp: ESP }),
  medida(bercoNaJanela(342, 160), bercoNaJanela(515, 36), D_OV, T_OUT, undefined, T_BUT, { esp: ESP }),
  // ⚡ «five» (8,04): «5 MIN» à direita e abaixo do anel, na altura das pernas dos berços da fileira da direita (mais
  // acima ele tapava o rosto de um bebê do fundo); «SISTER» já saiu (um texto por vez)
  H((w, h) => <Crono w={w} h={h} from={T_FIVE} />, Q[0] + QR + alt(84, D_OV), Q[1] + QR * 0.95, D_OV, alt(150, D_OV), alt(40, D_OV), { from: T_FIVE, to: T_BUT }),
];
const brilhoV = H((w, h) => <Brilho w={w} h={h} />, VIDRO[0], VIDRO[1], VOCE_D + 0.005, VIDRO_W, VIDRO_H,
  { mv: (t) => ({ o: 1 - lin(t, T_BUT, T_BUT + 0.5) }), to: T_BUT + 0.5 });
const layersV: Layer[] = [...cen(CORR), brilhoV,
  janelaIrma(V_IN, T_BUT, T_CHEIO, 0.8, IRMA, BEBE, [9.3, 9.8]),
  ...reflexoV, ...olharV, mao];
// o impacto de «five» deixa o quadro 3 % maior até o fim do plano: corta em CORTE_V e a 2ª metade compensa (aposImpacto),
// para o portal encher o quadro exato em 10,10
const CORTE_V = 8.5;
const sV1: Shot = { a: T_ABOUT, b: CORTE_V, fade: 0.4, hits: [T_FIVE], tone: TOM, focus: D_PAR, cam: camV, layers: layersV };
const sV2: Shot = { a: CORTE_V, b: T_CHEIO, fade: 0, tone: TOM, focus: D_PAR, cam: aposImpacto(camV, CORTE_V, T_FIVE, D_PAR, 9.0), layers: layersV };

// ---------- C1 · 10,10 → 11,733: o berçário, 4 horas de vida (o sC1 de t1.tsx, deslocado) ----------
const D_C = fat(BERC, 4) - 0.05, [C_X, C_Y] = Wp(BERCO.px, BERCO.py, D_C), C_H = alt(BERCO.hpx, D_C);
const CAB_BD = C_H * asp(BEBE) * 0.29;
const LUZ_B: Luz = { ang: 12, comp: 0.16, forca: 0.32 };
// as chaves do camD velho: 7,5 (portal cheio) → 8,3 → 9,0 («hungry»). A 1ª chave cai no portal cheio novo (10,10); as
// duas últimas são as velhas + DESLOC, com a mesma curva: o quadro 351 é o 269 velho
const camC: Key[] = [
  K(T_CHEIO, [0, 0], 0),
  K(8.3 + DESLOC, Wp(752, 640, D_C), D_C - dist(C_H, 1000), 0, "io"),
  K(FIM, Wp(728, 600, D_C), D_C - dist(CAB_BD, 300), 0, "i"),
];
const sC1: Shot = { a: T_CHEIO, b: FIM, fade: 0, tone: TOM, cam: camC, focus: D_C, atmos: { poeira: 5, seed: 3 },
  clock: (t) => t - DESLOC, // a poeira no mesmo lugar dos quadros velhos (as outras camadas não dependem do tempo)
  layers: [...cen(BERC, true), sombra(BEBE, C_X, C_Y, D_C, C_H, LUZ_B), fig(BEBE, C_X, C_Y, D_C, C_H, QUENTE, { sharp: true })] };

export const SHOTS: Shot[] = [sA1, sA2, sV1, sV2, sC1];
export const CARTOES: CartaoReal[] = [];
// DAY 6,209 (17 anos) entra em 0,4 s; no mergulho gira até DAY 1 e ganha « · HOUR 4» (os quadros velhos o mostram até 12,33)
export const DIAS: Dia[] = [{ a: 0.4, b: 9.6 + DESLOC, de: 6209, ate: 1, t0: T_BUT, t1: T_CHEIO, depois: " · HOUR 4" }];
