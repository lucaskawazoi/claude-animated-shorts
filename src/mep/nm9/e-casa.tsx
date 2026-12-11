// «Nesse mundo» 9 · Elogiou, levou — bloco E: a casa vazia no fim da tarde (T_DE = 68,0 → T_EF = 74,6). Montador E+F.
// Abre na marca da parede onde ficava o quadro do palhaço (a parede um pouco mais clara, borda de pó, o prego), enchendo a
// tela e já recuando no 1º quadro; mostra o suporte vazio da TV em «televisão» (69,67), desce ao casal no sofá (pousa em
// 70,55, em «E achou barato:») e empurra até o recibo na mão da Lívia (legível e parado 71,7 → 73,97). Mergulha no desenho
// da Kombi do recibo: o para-brisa é o portal (janelaG) para dentro da Kombi do F (o 1º quadro do F: f-entrada.tsx).
// Profundidades em escala própria (só este plano): a sala inteira em d 40 e a parede do fundo em 42. Com a sala em 12 (o C),
// o para-brisa do recibo (10 px da pintura) só enche a tela a menos de 0,25 de distância, e o motor não desenha mais perto.
import React from "react";
import { camAt, naTela } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K, clamp } from "../kit";
import { cena, Wc, Pf, H, FONT, fatias, nitido, asp, useNow } from "../camadas";
import type { V2 } from "../camadas";
import { CAVEAT, Romaneio } from "./a-porta";
import { SHOTS_D, D_FIM } from "./d-sala";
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
// dentro: a soma é igual). Inteiro desde o 1º quadro.
const TINTA = "rgba(110,48,12,0.3)";
// o céu do janelão no pôr do sol (por cima do vidro, na fatia do fundo)
const PorDoSol: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(rgba(255,112,60,.62), rgba(255,150,80,.45) 45%, rgba(255,120,70,.28) 75%, rgba(150,60,40,.3))" }} />
);
const POR_DO_SOL = caixa(331, 308, 579, 573, D_FUNDO - 0.01, (w, h) => <PorDoSol w={w} h={h} />);

// ---------- a marca do quadro: a parede um pouco mais clara onde ele ficou, a borda suja de pó e o prego no alto ----------
// (não um cartão claro: o miolo é a própria parede, ≈ 10 % mais clara; o pó é ruído marrom só numa faixa junto da borda)
const MQ: V2 = [705, 405 - 105 / 2], MQ_W = 85, MQ_H = 105, D_MARCA = D_FUNDO - 0.03;
const Marca: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 85 105" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
    <defs>
      <filter id="e-po" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="7" />
        <feColorMatrix values="0 0 0 0 0.33  0 0 0 0 0.24  0 0 0 0 0.14  0 0 0 1.6 -0.55" />
      </filter>
      <filter id="e-esfuma"><feGaussianBlur stdDeviation="1.1" /></filter>
      <mask id="e-borda">
        <rect x="0" y="0" width="85" height="105" fill="#fff" />
        <rect x="6" y="6" width="73" height="93" rx="3" fill="#000" filter="url(#e-esfuma)" />
      </mask>
    </defs>
    <rect x="1.5" y="1.5" width="82" height="102" rx="1.2" fill="rgba(255,236,196,.17)" />
    <rect x="0" y="0" width="85" height="105" filter="url(#e-po)" mask="url(#e-borda)" opacity="0.8" />
    <rect x="1.5" y="1.5" width="82" height="102" rx="1.2" fill="none" stroke="rgba(88,60,32,.32)" strokeWidth="1.4" filter="url(#e-esfuma)" />
    <ellipse cx="42.9" cy="7.6" rx="1.6" ry="0.7" fill="rgba(40,24,10,.35)" />
    <circle cx="42.5" cy="6.6" r="1.25" fill="#4a3a2c" />
    <circle cx="42.1" cy="6.2" r="0.45" fill="rgba(255,236,200,.55)" />
  </svg>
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
        {linha("Serviço: plantão no", 350, 168, 40)}
        {linha("chá de casa nova", 392, 168, 40)}
        {/* as datas são a prova de que ela planejou: maiores que o resto (54 contra 40), quase de borda a borda */}
        {linha("Contratado: sáb 28/11", 446, 132, 54)}
        {linha("Festa: sáb 05/12", 506, 112, 54)}
        {linha("Pago ✓", 582, 396, 60, { color: "#17803d" })}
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
// (120 × 180 = 2:3, a proporção da pintura da Kombi, que em h 1920 enche o portal de borda a borda sem sobrar lado vazio)
const VIDRO_D = { x0: 65, x1: 185, y0: 22, y1: 202 };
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
const VIDRO_A = (VIDRO_D.x1 - VIDRO_D.x0) / (VIDRO_D.y1 - VIDRO_D.y0); // 2:3
const PORTAL = janelaG(KOMBI_F, [], VIDRO_W[0], VIDRO_W[1], D_PORTAL, VIDRO_HP, VIDRO_A, { moldura: "nenhuma", dentro: <DentroF /> });

// ---------- tempos (palavras: ./words.json) ----------
const T_TV = 69.67, T_RECIBO = 71.7, T_MERG = 73.97;

// ---------- a câmera ----------
// 1º quadro: a marca enche a tela (a caixa dela com 1,06 × a altura do quadro: o prego aparece no alto) e a câmera já está
// recuando; a sala (d 40) fica a ≈ 1,4 da câmera, transparente ali
const Z_MARCA = D_MARCA - (MQ_H * PXC * D_MARCA) / (1.06 * 1920);
const MARCA_P: [number, number, number] = [MQ[0], MQ[1], D_MARCA];
const TV_P: [number, number, number] = [910, 445, D_SALA];      // o suporte vazio na parede da direita
const CASAL_P: [number, number, number] = [300, 640, D_SALA];   // o meio do casal
const PAPEL_C = imgP([117, 470]);                                // o meio do papel
const PAPEL_P: [number, number, number] = [PAPEL_C[0], PAPEL_C[1], D_RECIBO];
// segurando o recibo: o papel com ≈ 700 px de largura, centro em (470, 690) da tela (acima da legenda, longe dos botões)
const PAPEL_LARG = PAPEL[1][0] - PAPEL[0][0], Z_RECIBO = D_RECIBO - (PAPEL_LARG * PXC * D_RECIBO) / 700;
const HOLD = mira(...PAPEL_P, Z_RECIBO + 0.04, 468, 688);
// recuo da marca, uma chave por quadro: a distância à marca cresce em log com saída rápida (o 1º passo já anda ≈ 7 %) e
// chega parada em 68,95, a marca em (540, 860) com o prego, a borda suja e a parede em volta
const T_RECUO = 68.95, Z_RECUO = 31.5, t0r = T_DE - 1 / 30;
const recuo: Key[] = Array.from({ length: Math.round((T_RECUO - t0r) * 30) + 1 }, (_, i) => {
  const t = t0r + i / 30, s = clamp((t - t0r) / (T_RECUO - t0r)), f = 1 - (1 - s) ** 2;
  const z = D_MARCA - (D_MARCA - Z_MARCA) * Math.exp(Math.log((D_MARCA - Z_RECUO) / (D_MARCA - Z_MARCA)) * f);
  return [t, ...mira(...MARCA_P, z, 540, 960 - 100 * f), z, 0, "l"] as Key;
});
const cam: Key[] = [
  ...recuo,
  Km(T_TV - 0.05, TV_P, 20.5, 720, 830, "io"),                // vai ao suporte vazio da TV e pousa em «televisão»
  Km(69.95, TV_P, 20.8, 716, 832, "l"),                       // segura
  Km(70.55, CASAL_P, 19.2, 540, 900, "io"),                   // desce ao casal e pousa em «E achou barato:»
  Km(71.0, CASAL_P, 19.6, 538, 900, "l"),                     // segura (deriva lenta)
  K(T_RECIBO, mira(...PAPEL_P, Z_RECIBO, 470, 690), Z_RECIBO, 0, "io"), // empurra até o recibo, logo depois de «barato:»
  K(T_MERG, HOLD, Z_RECIBO + 0.04, 0, "l"),                   // parado e legível 2,3 s, até o fim de «antes.»
  // o mergulho chega quase parado (m 0,06): o F1 começa segurando o plano dos dois
  ...mergulhoSuave(T_MERG, ultimo(T_EF), HOLD, Z_RECIBO + 0.04, VIDRO_W, D_PORTAL, VIDRO_HP, 0.06).slice(1),
];

// o véu: preso à tela (anula a câmera, como o romaneio do c-sala), inteiro desde o 1º quadro (a luz do fim da tarde)
const D_VEU = D_SALA - 0.005;
const veuMv = (t: number): Mv => {
  const c = camAt(cam, t);
  return { dx: (c[1] * 10) / D_VEU, dy: (c[2] * 10) / D_VEU, s: (D_VEU - c[3]) / D_VEU };
};
const VEU: Layer = { html: <div style={{ width: 1400, height: 2400, background: TINTA }} />, w: 1400, h: 2400, x: 0, y: 0, d: D_VEU, sharp: true, mv: veuMv };

// ---------- a passagem casada D → E: o papel do romaneio vira a marca da parede ----------
// Na chave T_DE − 1/30 a folha está exatamente como no último quadro do D (a camada do romaneio do d-sala.tsx vista pela
// câmera D_FIM: centro, escala, giro). Em 0,35 s ela recua (escala em log, em volta do ponto do mergulho) até o retângulo da
// folha casar com o da marca, que já recua por baixo com a câmera do E, e some (opacidade de 1 a 0 na 2ª metade): por
// baixo fica a marca no mesmo lugar e tamanho. Só a folha (sem a prancha), presa à tela e na frente de tudo (sem o véu).
const T0P = T_DE - 1 / 30, T_PAPEL = 0.35, T1P = T0P + T_PAPEL;
const ROM_D = SHOTS_D[0].layers.find((L) => L.html && L.mv && L.d === D_FIM.d && Math.abs((L.w ?? 0) / L.h - 550 / 750) < 1e-6)!;
const pD = naTela(ROM_D, D_FIM.t, D_FIM.cam)!;
const K_D = pD.h / 750, ROT_D = pD.m.rot ?? 0;                     // px de tela por ponto da prancha (550 × 750) e giro
const C_PR: V2 = [275, 375], FOLHA = { x0: 20, y0: 52, w: 510, h: 682 }; // centro da prancha e a folha pautada nela
const gira = ([x, y]: V2, deg: number): V2 => { const r = (deg * Math.PI) / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
// o ponto do mergulho: na tela (último quadro do D) e na prancha
const dD = D_FIM.d - D_FIM.cam[3];
const A0: V2 = [540 + ((D_FIM.alvo[0] - D_FIM.cam[1]) * 10) / dD, 960 + ((D_FIM.alvo[1] - D_FIM.cam[2]) * 10) / dD];
const A_PT: V2 = ((v: V2): V2 => [C_PR[0] + v[0] / K_D, C_PR[1] + v[1] / K_D])(gira([A0[0] - pD.sx, A0[1] - pD.sy], -ROT_D));
// a marca na tela no fim da passagem (a folha casa com ela)
const pM = naTela(MARCA, T1P, camAt(cam, T1P))!;
const HM1 = pM.h, WM1 = pM.h * ((MARCA.w ?? 1) / MARCA.h);
const KX1 = WM1 / FOLHA.w, KY1 = HM1 / FOLHA.h;
const A1: V2 = [pM.sx - WM1 / 2 + (A_PT[0] - FOLHA.x0) * KX1, pM.sy - HM1 / 2 + (A_PT[1] - FOLHA.y0) * KY1];
const PapelD: React.FC = () => {
  const t = useNow(), s = clamp((t - T0P) / T_PAPEL), e = s * s * (3 - 2 * s);
  const u = clamp((s - 0.45) / 0.55), o = 1 - u * u * (3 - 2 * u);
  if (o <= 0) return null;
  const kx = K_D * Math.pow(KX1 / K_D, e), ky = K_D * Math.pow(KY1 / K_D, e), r = ROT_D * (1 - e);
  const [ax, ay] = [A0[0] + (A1[0] - A0[0]) * e, A0[1] + (A1[1] - A0[1]) * e];
  const [vx, vy] = gira([(A_PT[0] - C_PR[0]) * kx, (A_PT[1] - C_PR[1]) * ky], r);
  return (
    <div style={{ position: "absolute", left: ax - vx, top: ay - vy, width: 550, height: 750, opacity: o, transformOrigin: "50% 50%",
      transform: `translate(-50%, -50%) rotate(${r}deg) scale(${kx}, ${ky})`,
      clipPath: `inset(${FOLHA.y0}px ${550 - FOLHA.x0 - FOLHA.w}px ${750 - FOLHA.y0 - FOLHA.h}px ${FOLHA.x0}px round 4px)` }}>
      <Romaneio w={550} h={750} />
    </div>
  );
};
// presa à tela (como o véu) e na frente de tudo: d 39 (a câmera não passa de z 38,6 aqui)
const D_PAPEL = 39;
const PAPEL_D: Layer = { html: <div style={{ width: 1080, height: 1920, position: "relative" }}><PapelD /></div>, w: 1080, h: 1920, x: 0, y: 0, d: D_PAPEL,
  sharp: true, to: T1P + 0.02, mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * 10) / D_PAPEL, dy: (c[2] * 10) / D_PAPEL, s: (D_PAPEL - c[3]) / D_PAPEL }; } };

const sE: Shot = { a: T_DE, b: T_EF, fade: 0, focus: D_SALA,
  layers: [FONT, CAVEAT, ...nitido(fatias(SALA_E)), POR_DO_SOL, MARCA, CASAL, VEU, RECIBO, LOGO, PORTAL, PAPEL_D],
  cam };

export const SHOTS_E: Shot[] = [sE];
export const SHOTS = SHOTS_E; // para o confere.ts
// para quem vem antes/depois: câmera no 1º e no último quadro
export const E_INICIO = { t: T_DE, z: Z_MARCA, alvo: MARCA_P };
