// Küster Konrad ep. 8 · capítulo 1 · quadros 0–580 (0 → 19,37 s) · sala → igreja.
// W0 `wohnzimmer` (0 → 2,45): o quadro 0 (abertura(): o IRMÃO ajoelhado, a mão esquerda no envelope); 0,3 ele o puxa de baixo
//    da árvore; 1,15 (fim de «Reinkarnation») a mão direita rasga a tira de cima num golpe; «Bibel?» olha a lente.
// W1 (2,45 → 15,62): chicote até o envelope perto da lente («VON DEINER SCHWESTER»), o rosto do irmão por cima; 4,95 o vale
//    sobe de dentro do envelope, que sai pela esquerda; pouso no vale (5,4 → 7,95); avança até «3 Std. · 360 €» (8,35 → 10,4,
//    ninguém se mexe perto do número); 10,45 ele vira o cartão (verso); avança até «Bibel» (14,2 → 15,62); o traço vermelho
//    risca «Bibel» em «gestrichen», IMPACTO 15,37.
// W2 (15,62 → 16,57): ele joga o vale para o alto e vira o rosto para a porta; a câmera sobe até a IRMÃ junto da porta,
//    sorrindo, hinário preto na mão, com o irmão de joelhos inteiro no pé do quadro (rosto nunca cortado na viagem);
//    desliza para a direita e um pilar preto cruza a lente.
// K1 `kirche` (16,57 → 19,37): o pilar sai pela esquerda: a irmã no banco da igreja, domingo; «Kirche» ela olha o altar;
//    o KONRAD entra pela nave com a lanterna até o atril, abre a Bíblia grande («Also fangen wir da an…»); mergulho na
//    página da direita até o papel encher a lente: FOLHA chapado no quadro 580 (Q[1]).
// Peças novas (só aqui): RasgoTira (a tira rasgada), VorneNah (o envelope e o vale perto da lente, com polegares e virada),
//    Pfeiler (o pilar na lente), Pult (o atril), BibelGross (a Bíblia do atril que abre), Laterne.
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, F, FACE, FOLHA, FRAKTUR, H, K, RUBI, TINTA, Wp, backOut, clamp, lin, mergulho, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { ALT, SOLA, andar, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Chave, Rig } from "../boneco";
import { BRUDER0, CORPO0, D_BRUDER0, Gutschein, Q, Umschlag, abertura, maoD, pxw, rostoD, tampaEnvelope, telaBruder } from "./comum";
import type { Corpo } from "./comum";

const A = Q[0] / 30, B = Q[1] / 30;                    // 0 · 19,367
const T_W1 = 2.45, T_W2 = 15.62, T_K = 497 / 30;       // 16,567: o pilar cobre a lente
const T_RASGA = 1.15, T_IMP = 15.37;
const io = (p: number) => { const q = clamp(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };

// ---------- câmera ↔ tela (como no cap. 2) ----------
const mira = (w: V2, d: number, z: number, sx: number, sy: number): V2 => { const k = F / (d - z); return [w[0] - (sx - 540) / k, w[1] - (sy - 960) / k]; };
const noMundo = (c: V2, z: number, d: number, sx: number, sy: number): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const LW = 1100, LH = 1940;
// conteúdo em px de TELA (1080 × 1920) preso à lente
const lente = (cam: Key[], d: number, render: (t: number) => React.ReactNode, ex: Partial<Layer> = {}): Layer => {
  const Inner: React.FC = () => {
    const t = useNow(), c = camAt(cam, t), s = d / Math.max(0.3, d - c[3]);
    return (<div style={{ position: "relative", width: LW, height: LH }}>
      <div style={{ position: "absolute", left: (LW - 1080) / 2, top: (LH - 1920) / 2, width: 1080, height: 1920, transform: `scale(${1 / s})`, transformOrigin: "50% 50%" }}>{render(t)}</div>
    </div>);
  };
  return { html: <Inner />, w: LW, h: LH, x: 0, y: 0, d, sharp: true, mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; }, ...ex };
};

// =====================================================================================================================
// O irmão: corpo (giro em volta do joelho) e pose
// =====================================================================================================================
const D = D_BRUDER0;
const TH_PUXA = -10, TH_UP = -8, T_VIRA_IRMA = 15.45;
const corpo = (t: number): Corpo => {
  let th = CORPO0.th;
  if (t >= 0.3) th = CORPO0.th + (TH_PUXA - CORPO0.th) * outC(lin(t, 0.3, 0.7));   // ajoelhado o tempo todo (quadro 0 já em pé)
  if (t >= 2.45) th = TH_PUXA + (TH_UP - TH_PUXA) * outC(lin(t, 2.45, 2.8));
  return { ...CORPO0, th };
};
// coxa na vertical (th + pd1 = 0) e canela no chão. Puxa: a mão esquerda traz o envelope de debaixo da árvore, a direita vem
// junto, as duas embaixo e à esquerda (longe do rosto); rasga: a direita arranca para o alto. Sem pulo antes de 2,45: a cabeça
// fica a 11 px da legenda.
const BR_CH: Chave[] = [
  [0.3, { bd1: 40, bd2: 0, be1: 40, be2: 0, expr: "ueberrascht", olhar: [-14, 10] }, 0.3],            // puxa
  [T_RASGA, { bd1: -150, bd2: -20, expr: "skeptisch", olhar: [-10, 6] }, 0.1],                        // rasga num golpe
  [1.6, { bd1: 40, bd2: 0 }, 0.25],
  [1.73, { expr: "verwirrt", olhar: [0, 0], cab: 0 }],                                                // «Bibel?»: para a lente
  // ergue-se de joelhos e levanta o envelope (depois o vale) acima da cabeça, perto da lente; olha para cima
  [2.45, { pd1: -TH_UP, pe1: -TH_UP + 8, cab: 6, bd1: -150, bd2: -10, be1: 150, be2: 10, expr: "nachdenklich", olhar: [0, -12] }, 0.35],
  [4.35, { expr: "traurig", olhar: [-4, -14], cab: -4 }],                                                  // «Schwester»
  [5.59, { expr: "ueberrascht", olhar: [0, -16], cab: 0 }], ...pulo(5.59, 14),                             // «Gutschein»
  [7.23, { expr: "skeptisch", olhar: [6, -14], cab: 5 }],                                                  // «früheres Leben»
  [10.13, { expr: "schock", olhar: [0, -12], cab: 0 }],                                                    // «Euro»
  [12.59, { expr: "verwirrt", olhar: [-6, -14], cab: -5 }],                                                // «Reinkarnation»
  [14.57, { expr: "skeptisch", olhar: [0, -14], cab: 0 }],                                                 // «Kirche»
  [T_IMP, { expr: "wuetend", olhar: [0, -6] }], ...pulo(T_IMP, 18),                                        // «gestrichen»
  [T_VIRA_IRMA, { bd1: -6, bd2: -4, be1: 6, be2: 4, cab: 8, expr: "skeptisch", olhar: [12, -16] }, 0.25],   // joga o vale, olha a irmã na porta
];
const BR = pose(BR_CH, BRUDER0);
const mundoB = (p: V2): V2 => [(p[0] * D) / F, (p[1] * D) / F];
const maoB = (t: number, s: 1 | -1): V2 => mundoB(telaBruder(BR(t), corpo(t), maoD(BR(t), s)));

// o envelope na mão direita (0,3 → 2,6): começa deitado no chão (achatado) e se ergue; rasgado em 1,15
const ENV_W = 211, ENV_OFF: V2 = [-96, -14];   // a mão esquerda no canto direito do envelope
const EnvMao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ergue = outC(lin(t, 0.3, 0.6));
  return (<div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ transform: `scaleY(${0.47 + 0.53 * ergue}) rotate(${(1 - ergue) * -4}deg)`, filter: "drop-shadow(0 6px 0 rgba(0,0,0,.35))" }}>
      <Umschlag w={w} aberto={t >= T_RASGA ? 1 : 0} />
    </div>
  </div>);
};
const [EX0, EY0] = maoB(0.3, -1);
const ENV_MAO = H((w, h) => <EnvMao w={w} h={h} />, EX0 + pxw(ENV_OFF[0], D), EY0 + pxw(ENV_OFF[1], D), D - 0.03, pxw(ENV_W, D), pxw(ENV_W * 0.62, D),
  { from: 0.3, to: 2.62, mv: (t) => { const [x, y] = maoB(t, -1); return { dx: ((x - EX0) * F) / (D - 0.03), dy: ((y - EY0) * F) / (D - 0.03) }; } });
// a tira rasgada vai com a mão esquerda e cai girando
const RasgoTira: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const zz = Array.from({ length: 13 }, (_, i) => `${(i / 12) * w},${h * 0.7 + (i % 2 ? -h * 0.18 : h * 0.12)}`).join(" ");
  return (<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }}>
    <polygon points={`0,0 ${w},0 ${zz.split(" ").reverse().join(" ")}`} fill={FOLHA} stroke={TINTA} strokeWidth={Math.max(3, w * 0.018)} strokeLinejoin="round" />
  </svg>);
};
// a tira sai do alto do envelope no golpe, voa para cima e para a esquerda e cai girando
const [TX0, TY0] = maoB(T_RASGA, -1);
const TIRA = H((w, h) => <RasgoTira w={w} h={h} />, TX0 + pxw(ENV_OFF[0], D), TY0 + pxw(ENV_OFF[1] - ENV_W * 0.31, D), D - 0.04, pxw(ENV_W, D), pxw(34, D), {
  from: T_RASGA, to: 2.45, mv: (t) => { const q = t - T_RASGA; return { dx: -420 * q, dy: -700 * q + 1500 * q * q, rot: -160 * q }; } });

// =====================================================================================================================
// Perto da lente: o envelope «VON DEINER SCHWESTER» e o vale (frente → verso, risco em «Bibel»)
// =====================================================================================================================
const RIG_UP = BR(3.5), C_UP = corpo(3.5);
const HEAD_UP = mundoB(telaBruder(RIG_UP, C_UP, rostoD(RIG_UP)));
const ZB1 = 1.85, DC = ZB1 + 2.5;
// o vale erguido perto da lente na metade de cima; o rosto do irmão embaixo da legenda (alto da cabeça abaixo de y 1130)
const B1 = mira(HEAD_UP, D, ZB1, 540, 1295);
const CW = noMundo(B1, ZB1, DC, 540, 540);                   // centro do vale (e do envelope) no mundo
const CARD_W = 720 * (DC - ZB1) / F;                         // 720 px de tela no pouso B1
const B0 = mira(CW, DC, ZB1, 540, 580);                      // o envelope um pouco mais baixo (o rosto desce junto)
const ZB2 = DC - 2.5 / 1.25, B2 = mira(CW, DC, ZB2, 540, 520);   // «3 Std. · 360 €» (vale 900 px)
const ZB3 = DC - 2.5 / 1.38, B3 = mira(CW, DC, ZB3, 540, 600);   // o verso, «Bibel» (vale 994 px)
const T_CARD = 4.95, T_ENVSAI = 5.3, T_VIRA = 10.45, T_CAI = 15.47;
const Daumen: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: FACE, border: `${r * 0.3}px solid ${TINTA}`, boxSizing: "border-box" }} />
);
const VorneNah: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), cw = w, ch = cw / 1.5;
  // o vale: sobe de dentro do envelope (4,95 → 5,3), assenta (5,3 → 5,55); vira em 10,45 (escala X 1 → 0 → 1); cai em 15,47
  const sobe = outC(lin(t, T_CARD, T_ENVSAI)), assenta = outC(lin(t, T_ENVSAI, 5.55));
  const cy = h / 2 + ch * 0.25 * (1 - sobe) - ch * 0.42 * sobe * (1 - assenta) - Math.pow(lin(t, T_CAI, T_CAI + 0.22), 2) * 2600;   // jogado para o alto
  const fora = -900 * Math.pow(lin(t, T_CAI, T_CAI + 0.22), 2);
  const v = lin(t, T_VIRA, T_VIRA + 0.36), sx = Math.abs(Math.cos(v * Math.PI)), hinten = v >= 0.5;
  const riscado = io(lin(t, 14.91, T_IMP));
  // o envelope: desce do alto no chicote (não atravessa a legenda) (2,5 → 2,95), sai pela esquerda (5,3 → 5,55)
  const ey = h / 2 - 2000 * (1 - outC(lin(t, 2.5, 2.95))), ex = -1500 * Math.pow(lin(t, T_ENVSAI, 5.55), 2);
  const ew = cw * 1.06, eh = ew * 0.62, r = cw * 0.045;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {t >= T_CARD - 0.02 ? (
        <div style={{ position: "absolute", left: (w - cw) / 2 + fora, top: cy - ch / 2, width: cw, height: ch, transform: `scaleX(${Math.max(0.02, sx)}) rotate(${hinten ? 1.2 : -1.2}deg)`,
          boxShadow: `0 ${cw * 0.02}px 0 rgba(0,0,0,.4)` }}>
          <Gutschein w={cw} seite={hinten ? "hinten" : "vorne"} riscado={riscado} />
          {t >= 5.4 ? <><Daumen x={cw * 0.04} y={ch * 0.86} r={r} /><Daumen x={cw * 0.96} y={ch * 0.86} r={r} /></> : null}
        </div>) : null}
      {t < 5.56 ? (
        <div style={{ position: "absolute", left: (w - ew) / 2 + ex, top: ey - eh / 2 + ch * 0.06, filter: "drop-shadow(0 12px 0 rgba(0,0,0,.4))" }}>
          <Umschlag w={ew} aberto={1} rotulo />
          <Daumen x={ew * 0.05} y={eh * 0.8} r={r} /><Daumen x={ew * 0.95} y={eh * 0.8} r={r} />
        </div>) : null}
    </div>
  );
};
const NAH = H((w, h) => <VorneNah w={w} h={h} />, CW[0], CW[1], DC, CARD_W * 1.1, CARD_W * 1.6, { from: 2.5, to: 15.8 });

// =====================================================================================================================
// A irmã na porta da sala (W2)
// =====================================================================================================================
const D_SP = 16.12, [SPX, SPY] = Wp(600, 872, D_SP), SP_HW = pxw(436 * 1.5625, D_SP);
const ZC = 3.9, C = mira(rosto(SPX, SPY, SP_HW), D_SP, ZC, 700, 430);   // a irmã à direita, no alto; o irmão de joelhos inteiro no pé do quadro, olhando-a
const SW_TUER: Chave[] = [
  [15.6, { expr: "wissend", boca: "smile", olhar: [8, 2], livro: true, bd1: -40, bd2: -100 }],
  [16.1, { olhar: [0, 0], cab: -4 }],
  [16.43, { expr: "lachen", bd1: -95, bd2: -60, cab: 4 }], ...pulo(16.43, 12),               // «Schwester»: ergue o hinário
];
const SCHW_TUER = boneco("schwester", SPX, SPY, D_SP, SP_HW, pose(SW_TUER, { expr: "wissend" }), { sharp: true, from: 15.55 });

const CAM_W: Key[] = [
  K(0, [0, 0], 0, 0, "l"), K(T_W1, [0, 0], 0, 0, "l"),               // o quadro 0 parado: puxa, rasga
  K(2.95, B0, ZB1, 0, "o"), K(T_CARD, B0, ZB1 + 0.03, 0, "l"),        // chicote: o envelope perto da lente
  K(5.4, B1, ZB1, 0, "o"), K(7.95, B1, ZB1 + 0.03, 0, "l"),           // o vale (frente)
  K(8.35, B2, ZB2, 0, "o"), K(13.8, B2, ZB2 + 0.04, 0, "l"),          // «3 Std. · 360 €»; vira o cartão no lugar
  K(14.2, B3, ZB3, 0, "o"), K(T_W2, B3, ZB3 + 0.02, 0, "l"),          // «Bibel» riscada · impacto
  K(16.0, C, ZC, 0, "o"), K(16.38, C, ZC + 0.02, 0, "l"),             // sobe: a irmã na porta
  K(T_K, [C[0] + 260, C[1]], ZC + 0.02, 0, "i"),                       // desliza para a direita
];

// o pilar preto que cruza a lente (de W2 para K1): entra pela direita, cobre a lente em T_K, sai pela esquerda
const Pfeiler: React.FC<{ x: number }> = ({ x }) => (
  <div style={{ position: "absolute", left: x - 85, top: -40, width: 1250, height: 2000, background: TINTA,
    borderLeft: "26px solid rgba(243,230,196,.16)", borderRight: "26px solid rgba(243,230,196,.16)" }} />
);
const pfeilerX = (t: number) => (t < T_K ? 1300 * (1 - Math.pow(lin(t, 16.38, T_K), 2)) : -1400 * outC(lin(t, T_K, 16.8)));

// =====================================================================================================================
// A igreja: a irmã no banco, o Konrad, o atril e a Bíblia grande
// =====================================================================================================================
const D_SK = 10.5, U_SK = 0.3, [SKX, SKY] = Wp(205, 920, D_SK), SK_HW = pxw(627 * U_SK * 1.5625, D_SK);
const ZP = 7, P1 = mira(rosto(SKX, SKY, SK_HW), D_SK, ZP, 540, 560);
const SW_BANK: Chave[] = [
  [16.5, { expr: "nachdenklich", boca: "smile", olhar: [6, 4], livro: true, bd1: -100, bd2: -50 }],
  [16.97, { expr: "ehrfuerchtig", olhar: [14, -14], cab: 6 }],                                // «Kirche»: olha o altar
  [17.5, { expr: "wissend", olhar: [18, 2], cab: 8 }],                                        // vê o Konrad entrar
];
const SCHW_BANK = boneco("schwester", SKX, SKY, D_SK, SK_HW, pose(SW_BANK, { expr: "nachdenklich" }), { sharp: true, sombra: false, schild: false });

// o atril no corredor (chão p3), a Bíblia em cima; o Konrad atrás dele
const D_PU = 9.94, [PUX, PUY] = Wp(512, 1050, D_PU), PU_W = pxw(266, D_PU), PU_H = pxw(469, D_PU);
const D_BI = 9.92, [BIX, BIY] = Wp(512, 884, D_BI), BI_WPX = 300, BI_HPX = 150;
const D_KO = 10.6, U_KO = 0.686, KO_HW = pxw(627 * U_KO * 1.5625, D_KO);
const [KOX, KOY] = Wp(512, 1043, D_KO), [, KOY0] = Wp(512, 960, D_KO);
const ZK = 3.0, KC = mira(rosto(KOX, KOY, KO_HW), D_KO, ZK, 540, 430);
const PAGE: V2 = [BIX + pxw(BI_WPX / 4, D_BI), BIY];          // centro da página da direita
const T_TRV = 17.5, T_POUSO = 17.85, T_MG = 18.55, T_ABRE = 18.22;
const CAM_K: Key[] = [
  K(T_K, [P1[0] - 90, P1[1]], ZP, 0, "l"), K(16.8, P1, ZP, 0, "o"), K(T_TRV, P1, ZP + 0.03, 0, "l"),   // a irmã no banco
  K(T_POUSO, KC, ZK, 0, "o"),                                                                            // o Konrad no atril
  ...mergulho(T_MG, B - 1 / 30, KC, ZK + 0.02, PAGE, D_BI, BI_HPX, 10),                                // a página enche a lente
];
const KO_CH: Chave[] = [
  ...andar(17.2, 0.75),
  [17.2, { be1: 60, be2: -60 }], [17.95, { be1: 60, be2: -60, expr: "wissend", olhar: [0, 0] }],
  [18.08, { bd1: -55, bd2: -75, olhar: [-4, 12], cab: -4 }],                                  // «wir»: a mão na capa
  [T_ABRE, { bd1: 40, bd2: -40 }, 0.18],                                                       // abre a capa
  [18.53, { bd1: -130, bd2: -20, expr: "aha", olhar: [0, -2], cab: 0 }], ...pulo(18.53, 14),   // «alle anfangen»: o dedo no alto
];
const KO_RIG = pose(KO_CH, { expr: "wissend", boca: "fala", olhar: [0, 2], be1: 60, be2: -60 });
const KO_K = (t: number) => 0.55 + 0.45 * (1 - (1 - lin(t, 17.2, 17.95)) * (1 - lin(t, 17.2, 17.95)));
const KO_Y = (t: number) => KOY0 + (KOY - KOY0) * (1 - (1 - lin(t, 17.2, 17.95)) * (1 - lin(t, 17.2, 17.95)));
const KONRAD = boneco("konrad", KOX, KOY, D_KO, KO_HW, KO_RIG, { sharp: true, sombra: false, from: 17.15,
  caminho: (t) => ({ x: KOX, y: KO_Y(t), k: KO_K(t) }) });
// mão do boneco no mundo (conta de boneco.tsx), com o caminho (pés em KO_Y, escala KO_K)
const rad = (g: number) => (g * Math.PI) / 180;
const maoKo = (t: number, s: 1 | -1): V2 => {
  const r = KO_RIG(t), u = (KO_HW / ALT) * KO_K(t), a1 = (s > 0 ? r.bd1 : r.be1) ?? 0, a2 = (s > 0 ? r.bd2 : r.be2) ?? 0;
  const ex = s * 50 - 105 * Math.sin(rad(a1)), ey = -330 + 105 * Math.cos(rad(a1));
  const hx = ex - 101 * Math.sin(rad(a1 + a2)), hy = ey + 101 * Math.cos(rad(a1 + a2));
  return [KOX + hx * u, KO_Y(t) + (hy - SOLA - (r.dy ?? 0)) * u];
};
const Laterne: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fl = 0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7);
  return (<svg width={w} height={h} viewBox="0 0 40 70" style={{ display: "block", overflow: "visible" }}>
    <circle cx={20} cy={40} r={34} fill={AMBAR} opacity={0.22 * fl} style={{ filter: "blur(6px)" }} />
    <path d="M20 0 v6 M12 6 h16" stroke={TINTA} strokeWidth={3} fill="none" />
    <path d="M8 14 L32 14 L28 10 L12 10 Z" fill={TINTA} />
    <rect x={10} y={14} width={20} height={40} fill={AMBAR} opacity={fl} stroke={TINTA} strokeWidth={3} />
    <path d="M20 46 q-6 -8 0 -18 q6 10 0 18" fill={FOLHA} />
    <path d="M6 54 h28 l-4 7 h-20 z" fill={TINTA} />
  </svg>);
};
const D_LA = D_KO - 0.01, [LX0, LY0] = maoKo(17.95, -1), LA_W = pxw(46, D_LA), LA_H = pxw(80, D_LA);
const LATERNE = H((w, h) => <Laterne w={w} h={h} />, LX0, LY0 + LA_H * 0.45, D_LA, LA_W, LA_H, { from: 17.15, mv: (t) => {
  const [x, y] = maoKo(t, -1), k = KO_K(t);
  return { dx: ((x - LX0) * F) / D_LA, dy: ((y - LY0 + LA_H * 0.45 * (k - 1)) * F) / D_LA, s: k, rot: 4 * Math.sin(t * 6) };
} });
// o crucifixo pintado no fundo vira uma cruz lisa (Jesus não aparece): cruz preta larga por cima do corpo (pintura 462–596 × 252–520)
const Kreuz: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="462 252 134 268" preserveAspectRatio="none" style={{ display: "block" }}>
    <path d="M509 252 H549 V293 H596 V331 H549 V520 H509 V331 H462 V293 H509 Z" fill={TINTA} />
  </svg>
);
const D_KR = 39.9, [KRX, KRY] = Wp(529, 386, D_KR);
const KREUZ = H((w, h) => <Kreuz w={w} h={h} />, KRX, KRY, D_KR, pxw(134 * 1.5625, D_KR), pxw(268 * 1.5625, D_KR), { sharp: false });
const Pult: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 170 300" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
    <path d="M6 18 L164 4 L164 40 L6 46 Z" fill={TINTA} stroke="rgba(243,230,196,.35)" strokeWidth={2} />
    <path d="M58 46 L112 46 L104 262 L66 262 Z" fill={TINTA} />
    <path d="M74 80 v120 M96 80 v120" stroke="rgba(243,230,196,.18)" strokeWidth={3} />
    <path d="M85 120 v40 M73 134 h24" stroke={RUBI} strokeWidth={7} />
    <path d="M30 262 L140 262 L152 296 L18 296 Z" fill={TINTA} />
  </svg>
);
const PULT = H((w, h) => <Pult w={w} h={h} />, PUX, PUY, D_PU, PU_W, PU_H, { from: 16.5 });
// a Bíblia grande: fechada (capa preta, cruz âmbar) → a capa abre como porta em T_ABRE; as linhas da página somem no mergulho
const BibelGross: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), op = io(lin(t, T_ABRE, T_ABRE + 0.24)), linhas = 1 - clamp((t - 18.85) / 0.3), half = w / 2, b = Math.max(2, w * 0.01);
  const pagina = (lado: -1 | 1) => (
    <div style={{ position: "absolute", left: lado < 0 ? 0 : half, top: 0, width: half, height: h, background: FOLHA, boxSizing: "border-box",
      border: `${b}px solid ${TINTA}`, padding: `${h * 0.1}px ${half * 0.12}px`, overflow: "hidden" }}>
      <div style={{ fontFamily: FRAKTUR, fontSize: h * 0.11, color: TINTA, textAlign: "center", opacity: linhas, lineHeight: 1.1 }}>{lado < 0 ? "Das Neue" : "Testament"}</div>
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} style={{ height: Math.max(1.5, h * 0.02), background: TINTA, opacity: 0.4 * linhas, marginTop: h * 0.075, width: `${i % 3 === 2 ? 70 : 100}%` }} />
      ))}
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {op > 0.5 ? pagina(-1) : null}
      {pagina(1)}
      {op <= 0.5 ? (
        <div style={{ position: "absolute", left: half, top: 0, width: half, height: h, background: TINTA, transformOrigin: "0% 50%",
          transform: `scaleX(${1 - 2 * op})`, border: `${b}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={half * 0.36} height={h * 0.5} viewBox="0 0 20 30"><path d="M10 3 V27 M3 10 H17" stroke={AMBAR} strokeWidth={3.4} /></svg>
        </div>
      ) : null}
      {op > 0.5 && linhas > 0 ? <div style={{ position: "absolute", left: half - b, top: 0, width: 2 * b, height: h, background: TINTA }} /> : null}
    </div>
  );
};
const BIBEL = H((w, h) => <BibelGross w={w} h={h} />, BIX, BIY, D_BI, pxw(BI_WPX, D_BI), pxw(BI_HPX, D_BI), { from: 16.5 });

// =====================================================================================================================
// Planos
// =====================================================================================================================
const sala = (extra: Layer[]): Layer[] =>
  abertura(BR_CH, [tampaEnvelope(0.3), ENV_MAO, TIRA, ...extra], corpo)
    .map((l) => (l.from === -1 && l.html ? { ...l, to: 2.6 } : l));                 // a placa «GESTRICHEN?» sai no chicote
const W0: Shot = { a: A, b: T_W1, fade: 0, cam: CAM_W, focus: 10, layers: sala([]) };
const W1: Shot = { a: T_W1, b: T_W2, fade: 0, cam: CAM_W, focus: (t) => (t < 2.6 ? 10 : DC + 3), hits: [T_IMP], atmos: { poeira: 12, seed: 81 },
  layers: sala([NAH]) };
const W2: Shot = { a: T_W2, b: T_K, fade: 0, cam: CAM_W, focus: D_SP, atmos: { poeira: 12, seed: 81 },
  layers: [...sala([NAH, SCHW_TUER]), lente(CAM_W, ZC + 0.5, (t) => <Pfeiler x={pfeilerX(t)} />, { from: 16.37 })] };
const K1: Shot = { a: T_K, b: B, fade: 0, cam: CAM_K, focus: (t) => (t < T_TRV ? D_SK : D_KO), atmos: { poeira: 14, seed: 83 },
  layers: [...BGP("kirche"), KREUZ, SCHW_BANK, PULT, KONRAD, LATERNE, BIBEL,
    lente(CAM_K, ZP + 0.6, (t) => <Pfeiler x={pfeilerX(t)} />, { to: 16.82 })] };

export const CAP1: Shot[] = [W0, W1, W2, K1];
