// Küster Konrad ep. 8, capítulo 4 (quadros 1940 → 2593 · 64,67 → 86,43 s): «as duas pistas». Abre em RUBI chapado, fecha em TINTA chapado.
//   sA jordan (64,67 → 70,73): o RUBI é o cartão vermelho «1. SPUR» colado na lente; a câmera recua e revela o rio e o JOÃO, que aponta o
//      cartão em «Johannes»; dois SACERDOTES entram pela esquerda; cartão «JOHANNES 1,21» (câmera travada): «Bist du Elia?» … «Ich bin's
//      nicht.»; João recua e ergue a mão: IMPACTO 5 em 70,39. O plano acaba na viagem (a ampliação do impacto some na viagem).
//   sB jordan (70,73 → 75,40): recua; o Konrad entra pela direita, entre duas placas: «JA · MATTHÄUS 11» (facho de luz de fora do quadro
//      em «Jesus») × «NEIN · JOHANNES 1» (a metade direita escurece); coça a cabeça em «Widerspricht»; o cartão «2. SPUR» com a viela
//      dentro salta para a lente e a câmera mergulha nele.
//   sC gasse (75,40 → 81,03): o CEGO (olhos fechados) sentado num muro baixo; «BLIND GEBOREN»; recua: dois DISCÍPULOS, um aponta e pergunta;
//      cartão «JOHANNES 9,2–3» (só 9,2); um berço de papel vazio cai no chão; mergulho no berço, que escurece.
//   sD escuro (81,03 → 82,60): dentro do berço: IMPACTO 6 em 81,07; em «früheren Leben» o vale (frente) pequeno no canto.
//   sE gasse (82,60 → 86,43): «Jesus antwortet»: facho de luz de fora do quadro; a câmera sai do berço; o cego ergue o rosto; o mesmo
//      cartão volta com 9,3; placa «KEINE ALTE SCHULD»; a luz apaga → TINTA chapado.
// Peças novas (só aqui): Karte (cartão de pista), Zitat (cartão de citação em Fraktur), Schild2 (placa de duas linhas), Strahl (facho),
// Mauer (muro baixo), Augen (olhos fechados sobre o rosto do cego), Wiege (berço), Mit2 (cartão «2. SPUR» com moldura do portal).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CONTORNO, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, portal, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Rig } from "../boneco";
import { Gutschein, Q } from "./comum";

const fr = (n: number) => n / 30;
const A = fr(Q[3]), B = fr(Q[4]);                                 // 64,667 e 86,433
const SPLIT_A = fr(2122), CUT_B = fr(2262), CUT_C = fr(2442), DIVE = fr(2448), D0 = fr(2478);   // CUT_C: fim do impacto 6; DIVE: fim do mergulho no berço
const px = (tela: number, d: number) => (tela * d) / F;
// alvo de câmera que põe o ponto de mundo w (profundidade d) no ponto de tela s, com a câmera em z
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
// que ponto de mundo, na profundidade d, cai no ponto de tela s com a câmera em c, z
const mundo = (c: V2, z: number, d: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
// peça no mundo desenhada em px de TELA de um enquadramento (c, z): centro s, tamanho w × h
const peca = (c: V2, z: number, d: number, s: V2, w: number, h: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const m = mundo(c, z, d, s);
  return H(render, m[0], m[1], d, px(w, d - z), px(h, d - z), extra);
};
// camada presa à TELA (anda com a câmera)
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, o: (t: number) => number, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), dist = d - c[3]; return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: dist / d, o: o(t) }; },
});
const centro: React.CSSProperties = { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" };
// entra com pulo em `from`; sai encolhendo (sem esmaecer) em `to`
const Pop: React.FC<{ from: number; to?: number; rot?: number; children: React.ReactNode }> = ({ from, to = 1e9, rot = 0, children }) => {
  const t = useNow(), q = backOut((t - from) / 0.22, 2), sai = outC(lin(t, to - 0.14, to));
  return <div style={{ ...centro, transform: `scale(${(0.4 + 0.6 * q) * (1 - sai)}) rotate(${rot}deg)`, visibility: t < from ? "hidden" : "visible" }}>{children}</div>;
};
const Escuro: React.FC<{ t0: number; t1: number; max: number }> = ({ t0, t1, max }) => <div style={{ width: "100%", height: "100%", background: TINTA, opacity: max * outC(lin(useNow(), t0, t1)) }} />;
const preto = (o: number) => <div style={{ width: "100%", height: "100%", background: TINTA, opacity: o }} />;

// ---------- peças ----------
// cartão de pista: vermelho, «1. SPUR» / «2. SPUR» em marfim (o texto entra em `txt0`)
const Karte: React.FC<{ w: number; h: number; txt: string; txt0: number }> = ({ w, h, txt, txt0 }) => {
  const t = useNow(), q = backOut((t - txt0) / 0.22, 2);
  return (
    <div style={{ width: w, height: h, background: RUBI, border: `${Math.max(3, h * 0.03)}px solid ${TINTA}`, boxSizing: "border-box", ...centro }}>
      {t >= txt0 ? <div style={{ fontFamily: "Anton", fontSize: h * 0.52, color: FACE, lineHeight: 1, transform: `scale(${0.5 + 0.5 * q})`, whiteSpace: "nowrap" }}>{txt}</div> : null}
    </div>
  );
};
// cartão de citação (Lutherbibel 1912, Fraktur): referência no alto; cada linha escreve da esquerda para a direita a partir do seu instante
type Linha = { txt: React.ReactNode; t0: number; dur: number; cor?: string; apaga?: number };
const Zitat: React.FC<{ w: number; h: number; ref_: string; linhas: Linha[]; fs: number }> = ({ w, h, ref_, linhas, fs }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `${w * 0.009}px solid ${TINTA}`, boxShadow: `0 ${h * 0.03}px 0 rgba(0,0,0,.4)`,
      padding: `${h * 0.05}px ${w * 0.04}px`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: h * 0.035 }}>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.05, color: RUBI, letterSpacing: 2, lineHeight: 1.1 }}>{ref_}</div>
      {linhas.map((l, i) => (
        <div key={i} style={{ fontFamily: FRAKTUR, fontSize: fs, lineHeight: 1.18, color: l.cor ?? TINTA, textAlign: "center", opacity: (l.apaga !== undefined && t >= l.apaga ? 0.42 : 1) * clamp((t - l.t0) / Math.min(0.12, l.dur)),
          transform: `translateY(${(1 - clamp((t - l.t0) / 0.12)) * fs * 0.2}px)` }}>{l.txt}</div>
      ))}
    </div>
  );
};
// placa de duas linhas (a palavra grande e a referência)
const Schild2: React.FC<{ w: number; h: number; a: string; b: string; fundo: string; from: number; to: number }> = ({ w, h, a, b, fundo, from, to }) => (
  <Pop from={from} to={to}>
    <div style={{ ...PLACA, background: fundo, width: w * 0.94, height: h * 0.92, boxSizing: "border-box", padding: 0, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: h * 0.42, lineHeight: 1 }}>{a}</div>
      <div style={{ fontSize: h * 0.2, lineHeight: 1.15, color: RUBI, whiteSpace: "nowrap" }}>{b}</div>
    </div>
  </Pop>
);
// facho de luz vindo de fora do quadro: polígono em px de tela do enquadramento; cresce de cima para baixo e apaga
const Strahl: React.FC<{ w: number; h: number; box: [number, number, number, number]; pts: V2[]; t0: number; t1: number; forca?: number }> = ({ w, h, box, pts, t0, t1, forca = 1 }) => {
  const t = useNow(), cresce = outC(lin(t, t0, t0 + 0.3)), o = (1 - lin(t, t1 - 0.15, t1)) * forca, id = `s${Math.round(t0 * 100)}`;
  const [x0, y0, bw, bh] = box;
  return (
    <svg viewBox={`${x0} ${y0} ${bw} ${bh}`} width={w} height={h} style={{ display: "block", overflow: "visible", opacity: o }}>
      <defs>
        <linearGradient id={id} x1="0" y1={y0} x2="0" y2={y0 + bh} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={FOLHA} stopOpacity="0.75" /><stop offset="0.55" stopColor={AMBAR} stopOpacity="0.5" /><stop offset="1" stopColor={AMBAR} stopOpacity="0.28" />
        </linearGradient>
        <clipPath id={id + "c"}><rect x={x0 - 400} y={y0 - 400} width={bw + 800} height={(bh + 400) * cresce + 1} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <polygon points={pts.map((p) => p.join(",")).join(" ")} fill={`url(#${id})`} />
        <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={FOLHA} strokeOpacity="0.35" strokeWidth="6" />
      </g>
    </svg>
  );
};
// facho como camada de mundo: pts em px de tela do enquadramento (c, z)
const facho = (c: V2, z: number, d: number, pts: V2[], t0: number, t1: number, forca?: number): Layer => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return peca(c, z, d, [(x0 + x1) / 2, (y0 + y1) / 2], x1 - x0, y1 - y0,
    (w, h) => <Strahl w={w} h={h} box={[x0, y0, x1 - x0, y1 - y0]} pts={pts} t0={t0} t1={t1} forca={forca} />, { from: t0, to: t1 });
};

// =====================================================================================================================
// jordan: o rio, João, os sacerdotes; depois o Konrad entre o «JA» e o «NEIN»
// =====================================================================================================================
const DJ = DS.jordan ?? [40, 31.25, 12.1, 8.74, 6];
const D4 = DJ[4] - 0.02;                                         // chão de areia da frente (p4, y ≥ 1260 da pintura)
const HWJ = px(496, D4);                                          // rosto e crachá entre y 1150 e 1500
const PR1 = Wp(230, 1335, D4), PR2 = Wp(371, 1335, D4), JO = Wp(666, 1335, D4);
const J1 = ponto(JO, D4, 0.3, [580, 1690]), Z1 = 0.3;            // João perto (inteiro abaixo da legenda, crachá acima do rodapé) e o cartão em cima
const J2: V2 = [-30, JO[1] - ((1680 - 960) * D4) / F], Z2 = 0;                                  // os três no chão; o cartão da citação em cima
const J3: V2 = [0, 90], Z3 = -0.5, Z3b = -0.2;                   // recuo: o Konrad no meio, as placas em cima
const DC1 = 7.5, C1 = mundo(J1, Z1, DC1, [540, 470]);            // o cartão «1. SPUR» (600 × 280 px em J1)
const ZC0 = DC1 - ((DC1 - Z1) * 280) / 2060;                             // câmera colada: o cartão enche o quadro (RUBI chapado)
const DQ = 4;                                                     // cartões de citação, perto da lente
const DPL = 4.6, KD = 3.5;
const KS = mundo(J3, Z3, KD, [560, 1580]), KHW = px(950, KD - Z3);   // queixo acima da legenda também no close
const PD = 2.9, PCEN = mundo(J3, Z3b, PD, [540, 660]), HP2 = (600 * (PD - Z3b)) / PD;

const joRig = pose([
  [0, { expr: "nachdenklich", olhar: [-8, -10] }],
  [65.84, { expr: "aha", bd1: -150, bd2: -10, olhar: [-6, -20], cab: -4 }], ...pulo(65.84, 26),
  [66.5, { expr: "neutral", bd1: -6, bd2: -4, olhar: [-16, -4], cab: 0 }],
  [68.3, { expr: "ueberrascht", olhar: [-18, -6] }],
  [69.97, { expr: "skeptisch", be1: 80, be2: 30, olhar: [-16, -2], cab: 8 }], ...andar(69.97, 0.28),
  [70.12, { cab: -8 }, 0.1], [70.26, { cab: 6 }, 0.1], [70.39, { cab: 0, expr: "wuetend" }, 0.12],
  [70.9, { expr: "neutral", be1: 6, be2: 4, olhar: [-10, -14] }],
]);
const pr1Rig = pose([
  [0, { expr: "skeptisch", olhar: [16, -4] }], ...andar(66.45, 0.84),
  [67.17, { bd1: -95, bd2: -10, olhar: [18, -6] }],
  [68.16, { boca: "fala", expr: "wissend" }], [68.7, { boca: undefined, expr: "skeptisch" }],
  [70.39, { expr: "ueberrascht", bd1: -6, bd2: -4 }], ...pulo(70.39, 22),
]);
const pr2Rig = pose([
  [0, { expr: "skeptisch", olhar: [16, -2], cab: 4 }], ...andar(66.6, 0.84),
  [67.6, { be1: 40, be2: 100, bd1: -40, bd2: -100 }],
  [70.39, { expr: "schock", olhar: [14, -10] }], ...pulo(70.39, 18),
  [70.9, { expr: "skeptisch" }],
]);
const konRig = pose([
  [0, { expr: "wissend", boca: "fala", olhar: [-12, -4] }], ...andar(70.55, 0.56),
  [70.87, { expr: "ehrfuerchtig", olhar: [-18, -12], cab: -6 }],
  [71.17, { expr: "aha", be1: 125, be2: 10 }],
  [71.89, { expr: "wissend", be1: 6, be2: 4, bd1: -125, bd2: -10, olhar: [18, -10], cab: 6 }],
  [72.45, { bd1: -6, bd2: -4, olhar: [0, -6], cab: 0 }],
  [73.01, { expr: "verwirrt", bd1: -140, bd2: -50, olhar: [-6, -8], cab: -6 }],
  [73.2, { bd2: -38 }, 0.1], [73.36, { bd2: -55 }, 0.1], [73.5, { bd2: -40 }, 0.1],
  [73.65, { expr: "nachdenklich", bd1: -50, bd2: -100, be1: 50, be2: 100, cab: 0, olhar: [8, -4] }], ...pulo(73.65, 14),
  [74.3, { expr: "aha", bd1: -140, bd2: -10, be1: 6, be2: 4, olhar: [0, -18] }], ...pulo(74.3, 24),
]);
const Mit2: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <Pop from={74.2}>
    <div style={{ width: w, height: h, boxSizing: "border-box", background: FACE, border: `${w * 0.016}px solid ${TINTA}`, position: "relative",
      boxShadow: `0 ${h * 0.02}px 0 rgba(0,0,0,.4)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.16, background: RUBI, borderBottom: `${w * 0.012}px solid ${TINTA}`, ...centro,
        fontFamily: "Anton", fontSize: h * 0.115, color: FACE }}>2. SPUR</div>
      <div style={{ position: "absolute", left: w * 0.1 - w * 0.016, top: h * 0.193 - w * 0.016, width: w * 0.8, height: h * 0.773, background: TINTA }} />
    </div>
  </Pop>
);
const jordan = (): Layer[] => [
  ...nitido(BGP("jordan")),
  H((w, h) => <Karte w={w} h={h} txt="1. SPUR" txt0={64.98} />, C1[0], C1[1], DC1, px(600, DC1 - Z1), px(280, DC1 - Z1), { to: 67.95 }),
  boneco("priester", PR1[0], PR1[1], D4, HWJ, pr2Rig, { sharp: true, caminho: vem(66.6, 0.84, [PR1[0] - 280, PR1[1]], PR1) }),
  boneco("priester", PR2[0], PR2[1], D4, HWJ, pr1Rig, { sharp: true, caminho: vem(66.45, 0.84, [PR2[0] - 300, PR2[1]], PR2) }),
  boneco("johannes", JO[0], JO[1], D4, HWJ, joRig, { sharp: true, caminho: vem(69.97, 0.3, JO, [JO[0] + 22, JO[1]]) }),
  peca(J2, Z2, DQ, [540, 520], 900, 470, (w, h) => (
    <Pop from={68.0} to={70.62}>
      <Zitat w={w} h={h} ref_="JOHANNES 1,21" fs={h * 0.2} linhas={[
        { txt: "„Bist du Elia?“", t0: 68.16, dur: 0.45 },
        { txt: "„Ich bin's nicht.“", t0: 69.97, dur: 0.38, cor: RUBI },
      ]} />
    </Pop>), { from: 67.95, to: 70.65 }),
  // quadro dividido: a metade direita escurece no «nein»
  peca(J3, Z3, 4.7, [830, 960], 580, 2300, () => <Escuro t0={71.95} t1={72.25} max={0.3} />, { from: 71.9, to: 74.4 }),
  facho(J3, Z3, 4.55, [[-260, -160], [130, -160], [500, 470], [40, 470]], 70.87, 74.4),
  peca(J3, Z3, DPL, [280, 330], 420, 210, (w, h) => <Schild2 w={w} h={h} a="JA" b="MATTHÄUS 11" fundo={AMBAR} from={71.17} to={74.35} />, { from: 71.1, to: 74.4 }),
  peca(J3, Z3, DPL, [800, 330], 420, 210, (w, h) => <Schild2 w={w} h={h} a="NEIN" b="JOHANNES 1" fundo={FACE} from={72.21} to={74.35} />, { from: 72.1, to: 74.4 }),
  boneco("konrad", KS[0], KS[1], KD, KHW, konRig, { sharp: true, from: 70.62, caminho: vem(70.62, 0.3, [KS[0] + 80, KS[1]], KS) }),
  peca(J3, Z3b, PD + 0.01, [540, 598], 500, 776, (w, h) => <Mit2 w={w} h={h} />, { from: 74.15 }),
  portal("gasse", PCEN[0], PCEN[1], PD, HP2, { from: 74.2, mv: (t) => { const q = backOut((t - 74.2) / 0.22, 2); return { s: 0.4 + 0.6 * q }; } }),
];
const camJ: Key[] = [
  K(A, C1, ZC0), K(64.75, C1, ZC0, 0, "l"),
  K(65.35, J1, Z1, 0, "o"), K(66.9, [J1[0] + 2, J1[1] + 1], Z1 + 0.02, 0, "l"),           // o cartão e o João
  K(67.45, J2, Z2, 0, "o"), K(70.6, [J2[0], J2[1] + 2], Z2 + 0.03, 0, "l"),                // travada: a citação
  K(71.1, J3, Z3, 0, "o"), K(73.0, [J3[0] + 3, J3[1]], Z3 + 0.02, 0, "l"),                 // o Konrad, o «JA» e o «NEIN»
  K(73.4, J3, Z3b, 0, "o"), K(74.75, [J3[0] + 1, J3[1] + 1], Z3b + 0.02, 0, "l"),          // perto: «Widerspricht sich die Bibel?»
  ...mergulho(74.75, CUT_B, [J3[0] + 1, J3[1] + 1], Z3b + 0.02, PCEN, PD, HP2).slice(1),   // o cartão «2. SPUR» → a viela
];
const sA: Shot = { a: A, b: SPLIT_A, fade: 0, focus: 8, hits: [70.39], cam: camJ, atmos: { poeira: 10, seed: 81 }, layers: jordan() };
const sB: Shot = { a: SPLIT_A, b: CUT_B, fade: 0, focus: 6, cam: camJ, atmos: { poeira: 10, seed: 81 }, layers: jordan() };

// =====================================================================================================================
// gasse: o cego sentado no muro, os discípulos, o berço; a luz
// =====================================================================================================================
const DG = DS.gasse ?? [40, 18.06, 10.99, 7.93, 6];
const DB = 5.96, BL = Wp(300, 1335, DB), BHW = px(620, DB), BU = BHW / 627;
const DJ1 = 5.98, JG1 = Wp(600, 1335, DJ1), JH1 = px(560, DJ1);   // rosto abaixo de y 1150; sem crachá (placa «JÜNGER» acima)
const DJ2 = DG[3] - 0.02, JG2 = Wp(540, 1262, DJ2), JH2 = px(520, DJ2);
const DW = 5.9, WF = Wp(455, 1335, DW), WW = px(340, DW), WH = WW * (230 / 320);
const WC: V2 = [WF[0], WF[1] - 0.478 * WH], WOPEN: V2 = [WC[0], WC[1] - 0.196 * WH];   // centro do berço e da boca dele
const G1 = ponto(BL, DB, 1.2, [400, 1905]), ZG1 = 1.2;            // o cego de perto, inteiro abaixo da legenda
const G2: V2 = [-20, 0], ZG2 = 0;                                  // o cego, o berço e os discípulos; o cartão em cima
const G3 = ponto(BL, DB, 0.5, [360, 1840]), ZG3 = 0.5;             // o cego na luz; o cartão de volta; a placa
const ZW = 5.4;                                                    // (fase E) a câmera sai de dentro do berço do chão
// o berço de papel em primeiro plano (fase C): sobe do pé do quadro, grande (≈ 65 % da largura), claro até o impacto 6 (81,07)
const DWn = 3.0, WWn = px(700, DWn), WHn = WWn * (230 / 320), WCn = mundo(G2, ZG2, DWn, [540, 1640]);
const WOPn: V2 = [WCn[0], WCn[1] - 0.196 * WHn];
const ZGc = 0.3, G2c = ponto(WCn, DWn, ZGc, [540, 1640]);           // aproxima um pouco do berço em «Vor der Geburt»

const SENTA: Rig = { dy: -100, pd1: -90, pd2: 90, pe1: 90, pe2: -90, bd1: -28, bd2: -40, be1: 28, be2: 40 };
const blRig = pose([
  [0, { expr: "neutral", olhar: [4, 6], cab: 3 }],
  [76.14, { cab: -5, olhar: [-6, 2], boca: "frown" }],
  [77.6, { cab: 6, olhar: [10, 4], boca: undefined }],
  [79.3, { cab: 9, olhar: [8, 12], boca: "frown" }],
  [82.9, { expr: "ehrfuerchtig", cab: -10, olhar: [-10, -16], boca: undefined }],
  [84.3, { be1: 60, be2: 60, bd1: -60, bd2: -60 }, 0.35],
  [85.67, { boca: "smile", cab: -6 }],
], SENTA);
// olhos fechados por cima do rosto (mesma grade do boneco: viewBox -300 -680 600 760; cabeça em (0, −490), pescoço em −380)
const Augen: React.FC<{ rig: (t: number) => Rig }> = ({ rig }) => {
  const r = rig(useNow()), [ox, oy] = r.olhar ?? [0, 0];
  return (
    <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(0 ${-(r.dy ?? 0)}) translate(0 -490) translate(0 110) rotate(${r.cab ?? 0}) translate(0 -110) translate(${ox} ${oy})`}>
        {[-1, 1].map((s) => (
          <g key={s}>
            <circle cx={s * 40} cy={-10} r={24} fill={FACE} />
            <path d={`M${s * 40 - 16} -6 Q${s * 40} 6 ${s * 40 + 16} -6`} fill="none" stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
};
// muro baixo de pedra (o assento do cego), na grade do boneco: tampo 100 unidades acima da sola
const Mauer: React.FC = () => (
  <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
    <rect x={-196} y={-112} width={392} height={26} rx={6} fill={FACE} stroke={TINTA} strokeWidth={7} />
    <rect x={-182} y={-86} width={364} height={105} fill={FACE} stroke={TINTA} strokeWidth={7} />
    {[[-182, -86, 120], [-62, -86, 130], [68, -86, 114], [-182, -34, 80], [-102, -34, 140], [38, -34, 144]].map(([x, y, w], i) => (
      <rect key={i} x={x} y={y} width={w} height={52} fill={i % 2 ? "rgba(17,17,17,.16)" : "rgba(17,17,17,.06)"} stroke={TINTA} strokeWidth={5} />
    ))}
  </svg>
);
const cego = (): Layer[] => {
  const L = boneco("blinder", BL[0], BL[1], DB, BHW, blRig, { sharp: true, schild: false });
  return [
    H(() => <Mauer />, BL[0], BL[1] - 319 * BU, DB + 0.01, 600 * BU, 760 * BU),
    { ...L, html: <div style={{ position: "relative", width: "100%", height: "100%" }}>{L.html}<Augen rig={blRig} /></div> },
  ];
};
const ju1Rig = pose([
  [0, { expr: "nachdenklich", olhar: [-14, -4] }],
  [77.95, { expr: "aha", be1: 98, be2: 8, olhar: [-18, -6] }], ...pulo(77.95, 22),
  [78.35, { boca: "fala", expr: "verwirrt" }], [79.98, { boca: undefined, be1: 30, be2: 60 }],
  [80.6, { expr: "ueberrascht", olhar: [-10, 10], be1: 6, be2: 4 }],
  [82.9, { expr: "ueberrascht", olhar: [-18, -18], cab: -6 }],
  [84.4, { expr: "ehrfuerchtig" }],
]);
const ju2Rig = pose([
  [0, { expr: "skeptisch", olhar: [-12, -2], bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [78.9, { expr: "verwirrt", olhar: [-16, 4] }],
  [80.6, { expr: "ueberrascht", olhar: [-6, 12], bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [82.95, { expr: "aha", olhar: [-18, -18] }],
]);
// o berço de papel, visto um pouco de cima; a boca escurece no mergulho
const Wiege: React.FC<{ w: number; h: number; e0?: number; e1?: number }> = ({ w, h, e0 = 81.12, e1 = 81.4 }) => {
  const t = useNow(), esc = lin(t, e0, e1);
  return (
    <svg viewBox="0 0 320 230" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <line x1={76} y1={176} x2={62} y2={212} stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
      <line x1={244} y1={176} x2={258} y2={212} stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
      <path d="M18 206 Q160 236 302 206" fill="none" stroke={TINTA} strokeWidth={13} strokeLinecap="round" />
      <path d="M26 72 Q30 186 160 192 Q290 186 294 72 Z" fill={FACE} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      {[70, 110, 150, 190, 230, 270].map((x) => <line key={x} x1={x} y1={112} x2={x} y2={176 - Math.abs(x - 170) * 0.2} stroke={TINTA} strokeOpacity={0.45} strokeWidth={5} />)}
      <ellipse cx={160} cy={70} rx={134} ry={54} fill={FOLHA} stroke={TINTA} strokeWidth={8} />
      <ellipse cx={160} cy={74} rx={122} ry={45} fill={TINTA} opacity={0.14 + 0.86 * esc} />
      <ellipse cx={160} cy={70} rx={134} ry={54} fill="none" stroke={RUBI} strokeWidth={4} opacity={0.8} />
    </svg>
  );
};
const ZIT2 = (segundo: boolean): Linha[] => [
  { txt: <>„… wer hat gesündigt,<br />dieser oder seine Eltern …?“</>, t0: segundo ? 0 : 78.35, dur: 1.2, apaga: segundo ? 0 : undefined },
  ...(segundo ? [{ txt: <>„Es hat weder dieser gesündigt<br />noch seine Eltern …“</>, t0: 83.69, dur: 1.3, cor: RUBI }] : [])
];
const gasse = (cam: Key[], fase: "C" | "E"): Layer[] => [
  ...nitido(BGP("gasse")),
  ...cego(),
  // os discípulos entram andando quando a câmera recua (no close do cego ninguém fica cortado pela borda)
  boneco("juenger", JG2[0], JG2[1], DJ2, JH2, ju2Rig, { sharp: true, schild: false, from: 77.45, caminho: vem(77.45, 0.45, [JG2[0] + 90, JG2[1]], JG2) }),
  boneco("juenger", JG1[0], JG1[1], DJ1, JH1, ju1Rig, { sharp: true, schild: false, from: 77.45, caminho: vem(77.45, 0.45, [JG1[0] + 120, JG1[1]], JG1) }),
  ...(fase === "C" ? [
    T("BLIND GEBOREN", ...mundo(G1, ZG1, 7.0, [540, 640]), 7.0, 76, 76.2, CONTORNO, 0, 77.55),
    T("JÜNGER", ...mundo(G2, ZG2, 5.9, [660, 860]), 5.9, 60, 77.95, PLACA, 0, 80.3),
    peca(G2, ZG2, DQ, [540, 560], 900, 350, (w, h) => (
      <Pop from={78.15} to={80.35}><Zitat w={w} h={h} ref_="JOHANNES 9,2–3" fs={h * 0.15} linhas={ZIT2(false)} /></Pop>), { from: 78.1, to: 80.4 }),
    // o berço sobe do pé do quadro, claro e vazio; escurece só depois do impacto 6
    H((w, h) => <Wiege w={w} h={h} />, WCn[0], WCn[1], DWn, WWn, WHn,
      { from: 80.2, mv: (t) => ({ dy: 760 * (1 - backOut(lin(t, 80.2, 80.48), 1.4)), rot: -5 * (1 - outC(lin(t, 80.2, 80.5))) }) }),
    naTela(cam, 2.9, 1600, 2400, preto(1), (t) => outC(lin(t, 81.48, 81.6)), { from: 81.45 }),
  ] : [
    H((w, h) => <Wiege w={w} h={h} e0={0} e1={0.01} />, WC[0], WC[1], DW, WW, WH),
    facho(G3, ZG3, 5.94, [[-320, -180], [170, -180], [600, 1440], [150, 1440]], 82.65, 86.1, 1),
    peca(G3, ZG3, DQ, [540, 560], 900, 560, (w, h) => (
      <Pop from={83.5} to={85.3}><Zitat w={w} h={h} ref_="JOHANNES 9,2–3" fs={h * 0.095} linhas={ZIT2(true)} /></Pop>), { from: 83.45, to: 85.35 }),
    T("KEINE ALTE SCHULD", ...mundo(G3, ZG3, DQ, [540, 560]), DQ, 80, 85.25, PLACA),
    naTela(cam, 5.8, 1600, 2400, preto(1), (t) => 1 - lin(t, D0, 82.78), { to: 82.8 }),
    naTela(cam, 1.0, 1600, 2400, preto(1), (t) => outC(lin(t, 86.03, 86.3)), { from: 86.0 }),
  ]),
];
const camG1: Key[] = [
  K(CUT_B - 1 / 30, [0, 0], 0), K(75.95, G1, ZG1, 0, "o"), K(77.45, [G1[0] + 2, G1[1] + 1], ZG1 + 0.02, 0, "l"),   // o cego
  K(77.95, G2, ZG2, 0, "o"), K(80.45, [G2[0], G2[1] + 2], ZG2 + 0.03, 0, "l"),                                       // travada: 9,2
  K(80.8, G2c, ZGc, 0, "o"), K(CUT_C, [G2c[0] + 1, G2c[1] + 1], ZGc + 0.02, 0, "l"),                                  // o berço claro; impacto 6
];
const camG1b: Key[] = [K(CUT_C - 1 / 30, [G2c[0] + 1, G2c[1] + 1], ZGc + 0.02), ...mergulho(CUT_C, DIVE, [G2c[0] + 1, G2c[1] + 1], ZGc + 0.02, WOPn, DWn, 200)];
const camG2: Key[] = [
  K(D0, WOPEN, ZW), K(83.15, G3, ZG3, 0, "o"), K(B, [G3[0] - 2, G3[1] + 1], ZG3 + 0.03, 0, "l"),                                         // a luz; 9,3; a placa
];
const sC: Shot = { a: CUT_B, b: CUT_C, fade: 0, focus: 6, hits: [81.07], cam: camG1, atmos: { poeira: 12, seed: 84 }, layers: gasse(camG1, "C") };
const sC2: Shot = { a: CUT_C, b: DIVE, fade: 0, focus: 3, cam: camG1b, layers: gasse(camG1b, "C") };

const Balanca: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ transform: `rotate(${2 * Math.sin(useNow() * 3)}deg)` }}>{children}</div>;
// dentro do berço: em «früheren Leben» o vale (frente) grande, acima da legenda, numa luz âmbar
const sD: Shot = { a: DIVE, b: D0, fade: 0, focus: 10, cam: [K(DIVE, [0, 0], 0), K(D0, [0, 0], 0.15, 0, "l")], layers: [
  H(() => <div style={{ width: "100%", height: "100%", background: `radial-gradient(ellipse 60% 40% at 50% 32%, rgba(247,201,72,.30) 0%, rgba(142,27,27,.18) 45%, ${TINTA} 80%)` }} />, 0, 0, 10, 1700, 2600),
  H((w) => (
    <Pop from={81.62} rot={-4}>
      <Balanca><Gutschein w={w} /></Balanca>
    </Pop>), 0, (620 - 960) * 0.99, 9.9, 720 * 0.99, 480 * 0.99, { from: 81.6 }),
] };
const sE: Shot = { a: D0, b: B, fade: 0, focus: 6, cam: camG2, atmos: { poeira: 12, seed: 85 }, layers: gasse(camG2, "E") };

export const CAP4: Shot[] = [sA, sB, sC, sC2, sD, sE];
