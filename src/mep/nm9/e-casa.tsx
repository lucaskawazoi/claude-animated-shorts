// «Nesse mundo» 9 · Elogiou, levou — bloco E: a casa vazia no fim da tarde (T_DE = 68,0 → T_EF = 74,6). Montador E+F.
// Abre na marca clara da parede onde ficava o quadro do palhaço, enchendo a tela (o creme casa com o branco do romaneio,
// último quadro do D); recua, mostra o suporte vazio da TV em «televisão» (69,67), desce ao casal no sofá (pousa em
// «E achou barato:», 70,69) e empurra até o recibo na mão da Lívia (legível e parado 72,2 → 73,97). Mergulha no desenho
// da Kombi do recibo: o para-brisa é o portal (janelaG) para dentro da Kombi do F (o 1º quadro do F: f-entrada.tsx).
// Profundidades em escala própria (só este plano): a sala inteira em d 40 e a parede do fundo em 42. Com a sala em 12 (o C),
// o para-brisa do recibo (10 px da pintura) só enche a tela a menos de 0,25 de distância, e o motor não desenha mais perto.
import React from "react";
import { camAt } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K } from "../kit";
import { cena, Wc, Pf, H, FONT, fatias, nitido, asp, lin } from "../camadas";
import type { V2 } from "../camadas";
import { CAVEAT } from "./a-porta";
import { janelaG, mergulhoSuave, ultimo } from "./b-fachada";
import { T_DE, T_EF } from "./tempos";
import { KOMBI_F, DentroF } from "./f-entrada";

// ---------- a sala, vazia ----------
// sem convidados, sem tia, sem TV (o suporte vazio já está pintado na parede da direita), sem a Kombi na janela
export const SALA_E = cena("cen-sala", [42, 40, 40, 40, 40], 1024, 1536);
const D_SALA = 40, D_FUNDO = 42;
const W = (px: number, py: number, d: number): V2 => Wc(SALA_E, px, py, d);
const PXC = SALA_E.h / SALA_E.H;
// câmera que põe o ponto (px, py) da fatia d na posição (sx, sy) da tela, com avanço z (como o mira do c-sala)
const mira = (px: number, py: number, d: number, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = W(px, py, d), k = (d - z) / 10;
  return [wx - (sx - 540) * k, wy - (sy - 960) * k];
};
const Km = (t: number, p: [number, number, number], z: number, sx: number, sy: number, e?: Key[5]): Key => K(t, mira(p[0], p[1], p[2], z, sx, sy), z, 0, e);
// caixa HTML com o canto (px0, py0)–(px1, py1) da pintura, na profundidade d
const caixa = (px0: number, py0: number, px1: number, py1: number, d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [xa, ya] = W(px0, py0, d), [xb, yb] = W(px1, py1, d);
  return H(render, (xa + xb) / 2, (ya + yb) / 2, d, xb - xa, yb - ya, extra);
};

// ---------- luz de fim de tarde ----------
// um véu laranja-escuro do tamanho da tela, por cima da sala e do casal e por baixo do recibo (que leva o mesmo véu por
// dentro: a soma é igual). Entra em 0,6 s enquanto a câmera ainda está na marca (o 1º quadro é o creme puro, como o papel).
const TINTA = "rgba(110,48,12,0.3)";
// o céu do janelão no pôr do sol (por cima do vidro, na fatia do fundo)
const PorDoSol: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(rgba(255,112,60,.62), rgba(255,150,80,.45) 45%, rgba(255,120,70,.28) 75%, rgba(150,60,40,.3))" }} />
);
const POR_DO_SOL = caixa(331, 308, 579, 573, D_FUNDO - 0.01, (w, h) => <PorDoSol w={w} h={h} />);

// ---------- a marca do quadro (o mesmo desenho da Marca do d-sala.tsx, mais opaca no miolo: o 1º quadro é ela) ----------
const MQ: V2 = [705, 405 - 105 / 2], MQ_W = 85, MQ_H = 105, D_MARCA = D_FUNDO - 0.03;
const Marca: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w * 0.06, top: h * 0.05, width: w * 0.88, height: h * 0.9, borderRadius: w * 0.07,
      background: "radial-gradient(ellipse at 50% 50%, rgba(251,245,230,.97) 55%, rgba(255,238,196,.75))",
      boxShadow: `0 0 ${w * 0.05}px ${w * 0.03}px rgba(255,238,196,.5)` }} />
    <div style={{ position: "absolute", left: w * 0.5 - w * 0.025, top: h * 0.02, width: w * 0.05, height: w * 0.05, borderRadius: "50%", background: "#5a4632" }} />
  </div>
);
const MARCA = caixa(MQ[0] - MQ_W / 2, MQ[1] - MQ_H / 2, MQ[0] + MQ_W / 2, MQ[1] + MQ_H / 2, D_MARCA, (w, h) => <Marca w={w} h={h} />);

// ---------- o casal no sofá (uma imagem com os dois; sentados no ar: o assento é o sofá da pintura) ----------
// quadril no assento (y ≈ 700), pés para a frente na beirada; parados (o recibo é outra camada e não acompanharia a vida)
const CX_CASAL = 305, PE_CASAL = 781, PH_CASAL = 270;
const CASAL = Pf(SALA_E, "livia-tiago-sofa", CX_CASAL, PE_CASAL, D_SALA, PH_CASAL, { life: 0, shadow: false, sharp: true });
const ESC_I = PH_CASAL / 1088, X0_I = CX_CASAL - (PH_CASAL * asp("livia-tiago-sofa")) / 2, Y0_I = PE_CASAL - PH_CASAL;
const imgP = ([ix, iy]: V2): V2 => [X0_I + ix * ESC_I, Y0_I + iy * ESC_I]; // px da imagem do casal → px da pintura

// ---------- o recibo (HTML no papel branco da mão dela) ----------
// miolo branco do papel na imagem (cantos: cima-esq., cima-dir., baixo-dir., baixo-esq.) e o desenho em 600 × 660 «pontos»
// levado a ele por uma homografia (o papel está inclinado ≈ 14° e um pouco em perspectiva)
const PAPEL_I: V2[] = [[30, 414], [164, 380], [196, 530], [79, 557]];
const PAPEL = PAPEL_I.map(imgP);
const RW = 600, RH = 660;
const BX0 = Math.min(...PAPEL.map((p) => p[0])) - 1, BX1 = Math.max(...PAPEL.map((p) => p[0])) + 1;
const BY0 = Math.min(...PAPEL.map((p) => p[1])) - 1, BY1 = Math.max(...PAPEL.map((p) => p[1])) + 1;
// matrix3d que leva o retângulo w × h aos quatro pontos q (em px da caixa)
const homografia = (w: number, h: number, q: V2[]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => +v.toFixed(9)).join(",")})`;
};
// a mão dela cobre a borda esquerda do papel (o recibo não é desenhado ali: os dedos ficam por cima)
const SEM_MAO = "polygon(0 0, 600px 0, 600px 660px, 0 660px, 0 582px, 46px 574px, 68px 522px, 114px 480px, 156px 416px, 158px 340px, 147px 262px, 97px 188px, 0 180px)";
const TINTA_AZUL = "#1d2f7a";
const linha = (txt: string, top: number, left = 168, size = 46, extra: React.CSSProperties = {}) => (
  <div style={{ position: "absolute", left, top, fontFamily: "Caveat", fontWeight: 700, fontSize: size, lineHeight: 1, color: TINTA_AZUL, whiteSpace: "nowrap", ...extra }}>{txt}</div>
);
const Recibo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / (BX1 - BX0), q = PAPEL.map(([x, y]): V2 => [(x - BX0) * k, (y - BY0) * k]);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: RW, height: RH, transformOrigin: "0 0", transform: homografia(RW, RH, q), clipPath: SEM_MAO,
        background: "#f4eee4" }}>
        <div style={{ position: "absolute", left: 28, top: 22, fontFamily: "Baloo", fontWeight: 800, fontSize: 62, lineHeight: 1, color: "#22252e", letterSpacing: 1 }}>RECIBO</div>
        <div style={{ position: "absolute", left: 30, top: 96, fontFamily: "Baloo", fontWeight: 800, fontSize: 33, lineHeight: 1.05, color: "#2c5fa8" }}>CARRETO<br />DO DUDU</div>
        <div style={{ position: "absolute", left: 30, right: 360, top: 172, height: 4, background: "#2c5fa8", opacity: 0.6 }} />
        {linha("Serviço: plantão no", 382)}
        {linha("chá de casa nova", 432)}
        {linha("Contratado: sáb 28/11", 488)}
        {linha("Festa: sáb 05/12", 540)}
        {linha("Pago ✓", 588, 352, 64, { color: "#17803d" })}
        <div style={{ position: "absolute", inset: 0, background: TINTA }} />
      </div>
    </div>
  );
};
const D_RECIBO = D_SALA - 0.01;
const RECIBO = caixa(BX0, BY0, BX1, BY1, D_RECIBO, (w, h) => <Recibo w={w} h={h} />);

// ---------- o logo: a Kombi azul e branca, de frente, colada reta (o papel é que está torto) ----------
// desenho 250 × 300; o para-brisa (57,5–192,5 × 22–202, 3:4) é o portal. Centro na imagem do casal (130, 432), 0,224 px
// da imagem por ponto
const LOGO_C = imgP([130, 432]), LOGO_K = 0.224 * ESC_I; // px da pintura por ponto do desenho
const VIDRO_D = { x0: 57.5, x1: 192.5, y0: 22, y1: 202 };
const KombiLogo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const corpo = "M 32 8 H 218 Q 244 8 244 40 V 268 Q 244 290 222 290 H 28 Q 6 290 6 268 V 40 Q 6 8 32 8 Z";
  return (
    <svg width={w} height={h} viewBox="0 0 250 300" style={{ display: "block" }}>
      <path d={corpo} fill="#f3efe6" stroke="#1d2433" strokeWidth="6" />
      <path d="M 6 216 H 90 L 125 250 L 160 216 H 244 V 268 Q 244 290 222 290 H 28 Q 6 290 6 268 Z" fill="#2c6cb4" stroke="#1d2433" strokeWidth="6" strokeLinejoin="round" />
      <rect x={VIDRO_D.x0 - 7} y={VIDRO_D.y0 - 7} width={VIDRO_D.x1 - VIDRO_D.x0 + 14} height={VIDRO_D.y1 - VIDRO_D.y0 + 14} rx="16" fill="#1d2433" />
      <circle cx="46" cy="252" r="17" fill="#ffe39a" stroke="#1d2433" strokeWidth="5" />
      <circle cx="204" cy="252" r="17" fill="#ffe39a" stroke="#1d2433" strokeWidth="5" />
      <circle cx="125" cy="262" r="10" fill="#f3efe6" stroke="#1d2433" strokeWidth="4" />
      <rect x="2" y="280" width="246" height="16" rx="7" fill="#a3a9b2" stroke="#1d2433" strokeWidth="4" />
      <path d={corpo} fill={TINTA} />
    </svg>
  );
};
const LW = 250 * LOGO_K, LH = 300 * LOGO_K;
const LOGO = caixa(LOGO_C[0] - LW / 2, LOGO_C[1] - LH / 2, LOGO_C[0] + LW / 2, LOGO_C[1] + LH / 2, D_SALA - 0.013, (w, h) => <KombiLogo w={w} h={h} />);
// o para-brisa: janelaG do F (cena da Kombi + o que está nela no 1º quadro do F)
const D_PORTAL = D_SALA - 0.015;
const VIDRO_C: V2 = [LOGO_C[0] + ((VIDRO_D.x0 + VIDRO_D.x1) / 2 - 125) * LOGO_K, LOGO_C[1] + ((VIDRO_D.y0 + VIDRO_D.y1) / 2 - 150) * LOGO_K];
const VIDRO_W = W(VIDRO_C[0], VIDRO_C[1], D_PORTAL), VIDRO_HP = (VIDRO_D.y1 - VIDRO_D.y0) * LOGO_K * PXC;
const VIDRO_A = (VIDRO_D.x1 - VIDRO_D.x0) / (VIDRO_D.y1 - VIDRO_D.y0); // 0,75: entre 9:16 e 0,83
const PORTAL = janelaG(KOMBI_F, [], VIDRO_W[0], VIDRO_W[1], D_PORTAL, VIDRO_HP, VIDRO_A, { moldura: "nenhuma", dentro: <DentroF /> });

// ---------- tempos (palavras: ./words.json) ----------
const T_TV = 69.67, T_BARATO = 70.69, T_RECIBO = 72.2, T_MERG = 73.97;

// ---------- a câmera ----------
// 1º quadro: o miolo da marca enche a tela (14,5× a marca em z 0); a sala (d 40) fica a 0,9 da câmera, transparente ali
const MQ_FILL = 14.5, Z_MARCA = D_MARCA * (1 - 1 / MQ_FILL);
const MARCA_P: [number, number, number] = [MQ[0], MQ[1], D_MARCA];
const TV_P: [number, number, number] = [910, 445, D_SALA];      // o suporte vazio na parede da direita
const CASAL_P: [number, number, number] = [300, 640, D_SALA];   // o meio do casal
const PAPEL_C = imgP([117, 470]);                                // o meio do papel
const PAPEL_P: [number, number, number] = [PAPEL_C[0], PAPEL_C[1], D_RECIBO];
// segurando o recibo: o papel com ≈ 700 px de largura, centro em (470, 690) da tela (acima da legenda, longe dos botões)
const PAPEL_LARG = PAPEL[1][0] - PAPEL[0][0], Z_RECIBO = D_RECIBO - (PAPEL_LARG * PXC * D_RECIBO) / 700;
const HOLD = mira(...PAPEL_P, Z_RECIBO + 0.04, 468, 688);
const cam: Key[] = [
  K(T_DE - 1 / 30, mira(...MARCA_P, Z_MARCA), Z_MARCA),
  Km(68.95, MARCA_P, 31.5, 540, 860, "io"),                 // recua da marca (o prego, a borda clara, a parede ao redor)
  Km(T_TV - 0.05, TV_P, 20.5, 720, 830, "io"),                // vai ao suporte vazio da TV e pousa em «televisão»
  Km(70.05, TV_P, 20.8, 716, 832, "l"),                       // segura
  Km(T_BARATO, CASAL_P, 19.2, 540, 900, "io"),                // desce ao casal e pousa em «E achou barato:»
  Km(71.6, CASAL_P, 19.9, 536, 900, "l"),                     // segura (deriva lenta)
  K(T_RECIBO, mira(...PAPEL_P, Z_RECIBO, 470, 690), Z_RECIBO, 0, "io"), // empurra até o recibo
  K(T_MERG, HOLD, Z_RECIBO + 0.04, 0, "l"),                   // parado e legível até o fim de «antes.»
  ...mergulhoSuave(T_MERG, ultimo(T_EF), HOLD, Z_RECIBO + 0.04, VIDRO_W, D_PORTAL, VIDRO_HP).slice(1),
];

// o véu: preso à tela (anula a câmera, como o romaneio do c-sala), opacidade de 0 a 1 entre 68,0 e 68,6
const D_VEU = D_SALA - 0.005;
const veuMv = (t: number): Mv => {
  const c = camAt(cam, t);
  return { dx: (c[1] * 10) / D_VEU, dy: (c[2] * 10) / D_VEU, s: (D_VEU - c[3]) / D_VEU, o: lin(t, T_DE, T_DE + 0.6) };
};
const VEU: Layer = { html: <div style={{ width: 1400, height: 2400, background: TINTA }} />, w: 1400, h: 2400, x: 0, y: 0, d: D_VEU, sharp: true, mv: veuMv };

const sE: Shot = { a: T_DE, b: T_EF, fade: 0, focus: D_SALA,
  layers: [FONT, CAVEAT, ...nitido(fatias(SALA_E)), POR_DO_SOL, MARCA, CASAL, VEU, RECIBO, LOGO, PORTAL],
  cam };

export const SHOTS_E: Shot[] = [sE];
export const SHOTS = SHOTS_E; // para o confere.ts
// para quem vem antes/depois: câmera no 1º e no último quadro
export const E_INICIO = { t: T_DE, z: Z_MARCA, alvo: MARCA_P };
