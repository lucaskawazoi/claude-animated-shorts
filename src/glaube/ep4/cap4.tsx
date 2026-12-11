// Küster Konrad ep. 4, capítulo 4 (quadros 2346 → 3234 · 78,2 → 107,8 s): «Erste Spur» (Filioque, a página que racha),
// 1054 na Hagia Sophia (o Bannbrief), «Zweite Spur» (a moeda, o Ablassbrief, o fogo do purgatório) e 1517 (as 95 teses, a
// impressão verdadeira na porta). Abre em papel FOLHA chapado e fecha em papel FACE chapado.
//   s1 credo (78,2 → 80,9): recua do papel até a página do credo; a tarja é arrancada; FILIOQUE em vermelho (impacto 80,45)
//   s2 credo (80,9 → 86,5): «= und dem Sohn»; a página racha em WESTEN | OSTEN; mergulho na fresta → hagia
//   s3 hagia (86,5 → 92,1): três legados sobem a nave, o da frente põe o Bannbrief no altar (impacto 91,57)
//   s4 hagia (92,1 → 95,8): o piso racha (ORTHODOX · KATHOLISCH); mergulho no selo do Bannbrief → wittenberg
//   s5 wittenberg (95,8 → 107,8): moeda → Ablassbrief → fogo; chicote à porta; Luther prega a impressão de 1517 (prova real,
//      câmera pousa e lê); «EVANGELISCH» (impacto 106,99); uma folha FACE cruza a lente e enche o quadro.
import React from "react";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, Cena, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, portal, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Rig } from "../boneco";
import { Bannbrief, HAGIA, Q } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;      // tamanho de mundo que aparece com `tela` px na câmera em z = 0
const fr = (n: number) => n / 30;
// câmera que põe o ponto (pxp, pyp) da pintura, na fatia de profundidade d, em (sx, sy) da tela quando a câmera está em z
const look = (pxp: number, pyp: number, d: number, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = Wp(pxp, pyp, d);
  return [wx - ((sx - 540) * (d - z)) / 10, wy - ((sy - 960) * (d - z)) / 10];
};

// ---------- camada presa à lente (cartões, folha que cruza): centro do quadro, tamanho natural em qualquer z ----------
const LW = 1300, LH = 2200;
const lente = (cam: Key[], d: number, node: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: <div style={{ width: LW, height: LH, position: "relative" }}>{node}</div>, w: LW, h: LH, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// cartão de tinta no quadro: centro (x, y) em px de tela relativos ao centro; entra com pulo em `from`, sai em `to`
const Cartao: React.FC<{ txt: string; x: number; y: number; from: number; to: number; size?: number; style?: React.CSSProperties }> = ({ txt, x, y, from, to, size = 70, style }) => {
  const t = useNow();
  if (t < from || t > to) return null;
  const p = 0.6 + 0.4 * backOut((t - from) / 0.22, 2);
  return (
    <div style={{ position: "absolute", left: LW / 2 + x, top: LH / 2 + y, transform: `translate(-50%, -50%) scale(${p})`, whiteSpace: "nowrap" }}>
      <div style={{ ...CARTAO, fontSize: size, lineHeight: 1.1, ...style }}>{txt}</div>
    </div>
  );
};

// =====================================================================================================================
// A página do credo (e as duas metades)
// =====================================================================================================================
const PWD = 760, PHD = 1000, PY = -270;                         // página: 760 × 1000 px de tela, centro y = −270 (z = 0, d = 10)
const Credo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fs = h * 0.048;
  const tear = lin(t, 79.95, 80.32), word = backOut(lin(t, 80.18, 80.42), 2.2), hand = lin(t, 80.95, 81.75);
  return (
    <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.012}px solid ${TINTA}`, boxSizing: "border-box", padding: `${h * 0.06}px ${w * 0.08}px`,
      fontFamily: FRAKTUR, color: TINTA, fontSize: fs, lineHeight: 1.32, textAlign: "center", position: "relative", boxShadow: "0 24px 0 rgba(0,0,0,.35)" }}>
      <div style={{ fontSize: fs * 1.7, color: RUBI, marginBottom: h * 0.02 }}>Credo</div>
      <div>Et in Spiritum Sanctum,</div>
      <div>Dominum et vivificantem:</div>
      <div style={{ whiteSpace: "nowrap" }}>qui ex Patre{" "}
        <span style={{ display: "inline-block", position: "relative", width: "4.4em", height: "0.95em", verticalAlign: "-0.12em" }}>
          <span style={{ position: "absolute", left: 0, right: 0, top: "-0.1em", textAlign: "center", color: RUBI, fontSize: "1.05em", transform: `scale(${word})`, opacity: word > 0.01 ? 1 : 0 }}>Filioque</span>
          <span style={{ position: "absolute", inset: 0, background: RUBI, borderRadius: fs * 0.08, opacity: 1 - lin(t, 80.24, 80.34),
            transform: `translate(${tear * fs * 5}px, ${-tear * fs * 4}px) rotate(${tear * 38}deg)`, boxShadow: tear > 0 ? "0 8px 0 rgba(0,0,0,.35)" : undefined }} />
        </span>{" "}procedit.</div>
      <div>Qui cum Patre et Filio</div>
      <div>simul adoratur …</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: "54%", textAlign: "center", fontFamily: "Anton", fontSize: h * 0.07, color: RUBI,
        transform: "rotate(-2.5deg)", clipPath: `inset(-20% ${(1 - hand) * 100}% -20% -5%)` }}>= und dem Sohn</div>
    </div>
  );
};
// metade da página rachada: side −1 = WESTEN (com a palavra), +1 = OSTEN (com o vão)
const Halbe: React.FC<{ w: number; h: number; side: -1 | 1 }> = ({ w, h, side }) => {
  const t = useNow(), fs = h * 0.095;
  const on = backOut(lin(t, side < 0 ? 82.79 : 84.95, side < 0 ? 83.02 : 85.18), 2);
  const pulso = side > 0 && t > 85.78 ? 0.75 + 0.25 * Math.abs(Math.sin((t - 85.78) * 9)) : 1;
  const E = [0, 10, 22, 36, 50, 64, 78, 90, 100], X = [100, 95, 100, 94, 99, 93, 100, 95, 98];
  const pts = E.map((y, i) => `${side < 0 ? X[i] : 100 - X[i]}% ${y}%`).join(", ");
  const clip = side < 0 ? `polygon(0 0, ${pts}, 0 100%)` : `polygon(100% 0, ${pts}, 100% 100%)`;
  return (
    <div style={{ width: w, height: h, clipPath: clip }}>
      <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.014}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", fontFamily: FRAKTUR, color: TINTA, fontSize: fs, lineHeight: 1.45, textAlign: "center" }}>
        <div style={{ fontFamily: "Anton", color: RUBI, fontSize: h * 0.13, marginBottom: h * 0.05, transform: `scale(${on})` }}>{side < 0 ? "WESTEN" : "OSTEN"}</div>
        <div>qui ex Patre</div>
        {side < 0 ? <div style={{ color: RUBI, fontSize: fs * 1.25 }}>Filioque</div>
          : <div style={{ width: "4.6em", height: "0.9em", borderBottom: `${fs * 0.1}px dashed ${RUBI}`, opacity: pulso }} />}
        <div>procedit.</div>
      </div>
    </div>
  );
};
const KONRAD_D = 9.4;
const konradRig = pose([
  [0, { expr: "wissend", olhar: [-14, -10], cab: -4 }],
  [79.3, { boca: "fala", bd1: -125, bd2: -25 }], ...pulo(79.3, 30),         // «das eine Wort»: o braço aponta a página
  [80.24, { expr: "ueberrascht", olhar: [-10, -18], cab: 0 }],              // «Filioque»
  [81.05, { expr: "wissend", bd1: -6, bd2: -4, olhar: [-14, -8] }],         // «auf Deutsch»
  [82.79, { expr: "nachdenklich", olhar: [-22, -8], cab: -7, be1: 40, be2: 70 }],   // «Westen»
  [85.07, { expr: "skeptisch", olhar: [22, -8], cab: 7, be1: 6, be2: 4, bd1: -100, bd2: -60 }],   // «Osten»
  [85.78, { expr: "verwirrt", bd1: -6, bd2: -4 }],                          // «lehnt es ab»
]);
const innerGap = (t: number) => 14 + 86 * backOut(lin(t, 82.62, 82.86), 1.6) + 150 * outC(lin(t, 85.55, 86.2));

const camA: Key[] = [
  K(fr(Q[3]), [0, 0], 8.46),                                    // colado no papel em branco da página
  K(79.5, [0, 0], 0, 0, "o"), K(79.92, [0, 0], 0, 0, "l"),       // recua: a página inteira
  K(80.1, [20, -116], 2.6, 0, "o"), K(80.9, [20, -116], 2.6, 0, "l"),    // pousa na linha da palavra
  K(81.3, [20, -112], 2.7, 0, "l"), K(81.9, [20, -105], 2.7, 0, "l"),
  K(82.3, [0, -120], 1.0, 0, "o"), K(82.6, [0, -120], 1.05, 0, "l"),     // a página inteira, o que a mão escreveu
  K(82.85, [-290, -163], 4.6, 0, "o"), K(84.75, [-290, -160], 4.7, 0, "l"),   // WESTEN (a metade do papel em ≈ 65 % da largura)
  K(85.0, [290, -163], 4.6, 0, "o"), K(85.75, [290, -163], 4.6, 0, "l"),      // OSTEN
  ...mergulho(85.75, fr(2595), [290, -163], 4.6, [0, px(-330, 12)], 12, 640).slice(1),
];
const parede = H((w, h) => <div style={{ width: w, height: h, background: "radial-gradient(circle at 50% 38%, #6a4416 0%, #2a1b0a 55%, #120c05 100%)" }} />,
  0, 0, 16, (1400 * 16) / F, (2300 * 16) / F);
const cartoesA = lente(camA, 12, <Cartao txt="1. SPUR" x={0} y={-880} from={78.35} to={86.0} />);
const paginaA = (): Layer[] => [
  parede, cartoesA,
  H((w, h) => <Credo w={w} h={h} />, 0, px(PY, 10), 10, PWD, PHD, { to: 82.62 }),
  boneco("konrad", px(230, KONRAD_D), px(930, KONRAD_D), KONRAD_D, px(700, KONRAD_D), konradRig, { sharp: true, from: 79.3, to: 82.6 }),
  // WESTEN: a câmera vai para a esquerda e o Konrad sairia cortado; volta inteiro quando a câmera vai para OSTEN
  boneco("konrad", px(230, KONRAD_D), 494, KONRAD_D, px(520, KONRAD_D), konradRig, { sharp: true, from: 85.05, to: 85.7 }),
];
const s1: Shot = { a: fr(Q[3]), b: 80.9, fade: 0, focus: 12, hits: [80.45], cam: camA, layers: paginaA() };
// s2 começa 3 % mais perto: é o resíduo do impacto de s1 (o motor deixa a imagem 3 % maior até o fim do plano)
const camA2: Key[] = [K(80.9, [20, -116], 2.77), K(81.3, [20, -112], 2.68, 0, "o"), ...camA.filter((k) => k[0] > 81.3)];
const halfLayer = (side: -1 | 1): Layer => H((w, h) => <Halbe w={w} h={h} side={side} />, 0, px(-330, 10), 10, 380, 520,
  { from: 82.62, mv: (t): Mv => ({ dx: side * (innerGap(t) + 190), rot: side * 3 * outC(lin(t, 82.62, 82.95)) }) });
const camPage = (cam: Key[]) => cam;
const s2: Shot = { a: 80.9, b: fr(2595), fade: 0, focus: 12, cam: camPage(camA2), layers: [
  ...paginaA(),
  H((w, h) => <div style={{ width: w, height: h, background: TINTA }} />, 0, px(-330, 12), 12.02, px(458, 12.02), px(672, 12.02), { from: 82.62 }),
  portal("hagia", 0, px(-330, 12), 12, 640, { from: 82.62 }),
  halfLayer(-1), halfLayer(1),
] };

// =====================================================================================================================
// A Hagia Sophia, 1054
// =====================================================================================================================
const DH = DS.hagia ?? [40, 36.49, 30.01, 14.5, 6];
const GD = DH[3] - 0.02, AD = DH[2] - 0.01;
const g = (x: number, y: number) => Wp(x, y, GD);
type Pe = [number, number, number, number, number];            // x final, y final (pintura), altura em tela, t0 da entrada, x de saída
const GES: Pe[] = [[440, 1250, 520, 86.8, -160], [350, 1232, 470, 86.9, -290], [270, 1225, 430, 87.0, -430]];
const gesandter = (i: number): Layer => {
  const [fx, fy, hs, t0, x0] = GES[i], base = g(fx, fy);
  const rig = pose(i === 0 ? [
    [0, { expr: "neutral", olhar: [10, -6] }], ...andar(t0, 2.0, 0.3),
    [89.71, { expr: "wissend", olhar: [16, -6] }],
    [90.55, { bd1: -100, bd2: -6 }], [91.6, { bd1: -30, bd2: -10 }, 0.3],
  ] : [
    [0, { expr: i === 1 ? "nachdenklich" : "neutral", olhar: [12, -4] }], ...andar(t0, 2.0, 0.3),
    [89.15, { expr: "wissend" }], [91.57, { expr: "schock", olhar: [8, -14] }],
  ]);
  return boneco("gesandter", base[0], base[1], GD, px(hs, GD), rig, { schild: i === 0, sharp: true, caminho: (t) => ({ ...vem(t0, 2.0, g(x0, fy), base)(t), o: 1 - lin(t, 94.85, 95.1) }) });
};
const PAT = (): Layer => {
  const a = g(650, 1165), b = g(715, 1175);
  const rig = pose([[0, { expr: "neutral", olhar: [-14, -4], vira: true }], [89.15, { expr: "ehrfuerchtig" }], [91.57, { expr: "schock", olhar: [-8, -16], cab: 6, bd1: -35, be1: 35, bd2: -40, be2: 40 }, 0.15],
    [92.6, { expr: "wuetend", olhar: [-14, -4], cab: 0, bd1: -6, be1: 6, bd2: -4, be2: 4 }]]);
  return boneco("patriarch", a[0], a[1], GD, px(480, GD), rig, { sharp: true, caminho: (t) => ({ ...vem(91.57, 0.35, a, b)(t), o: 1 - lin(t, 94.85, 95.1) }) });
};
const BB: V2 = Wp(538, 971, AD);                               // centro do Bannbrief no tampo do altar (o capítulo 5 volta aqui)
const bbMv = (t: number): Mv => {
  if (t < 91.0) return { dx: -9, dy: 145, rot: -18 };
  if (t < 91.32) { const p = outC(lin(t, 91.0, 91.32)); return { dx: -9 + 0 * p, dy: 145 - 315 * p, rot: -18 + 14 * p }; }
  const q = Math.pow(lin(t, 91.32, 91.57), 2);
  return { dx: -9 * (1 - q), dy: -170 * (1 - q), rot: -4 * (1 - q) };
};
const bannbrief = H((w, h) => <Bannbrief w={w} h={h} />, BB[0], BB[1], AD, px(240, AD), px(230, AD), { from: 90.95, mv: bbMv });
const camH: Key[] = [
  K(fr(2595), [0, 0], 0), K(87.4, [0, 0], 0.15, 0, "l"),
  K(88.05, [-120, 100], 1.0, 0, "o"), K(88.55, [-125, 105], 1.05, 0, "l"),       // os três chegam
  K(88.9, [0, 0], 0.1, 0, "o"), K(fr(2763), [0, 0], 0.3, 0, "l"),                // largo: o altar, o gesto, o impacto
  K(92.5, [0, 0], 0.35, 0, "o"),
  K(93.0, [0, 110], 0.8, 0, "o"), K(95.1, [0, 110], 0.9, 0, "l"),                // o piso racha
];
const SEAL: V2 = Wp(538, 1025, 29.9);
const camH4: Key[] = [K(fr(2763), [0, 0], 0.82), ...camH.filter((k) => k[0] >= 92.5 && k[0] <= 95.1), ...mergulho(95.1, fr(2874), [0, 110], 0.9, SEAL, 29.9, 100).slice(1)];
const hagiaBase = (): Layer[] => [
  ...nitido(BGP("hagia")), bannbrief, gesandter(2), gesandter(1), gesandter(0), PAT(),
];
const cartoesH = lente(camH, 14, <Cartao txt="KONSTANTINOPEL · 1054" x={0} y={-880} from={86.6} to={91.9} size={58} />);
const s3: Shot = { a: fr(2595), b: fr(2763), fade: 0, focus: 12, hits: [91.57], atmos: { poeira: 12, seed: 31, raios: { x: 0.55, ang: -12, forca: 0.35 } },
  cam: camH, layers: [...hagiaBase(), cartoesH] };
// a rachadura do piso: um traço torto que cresce do degrau para a lente (duas fatias: p3 e à frente de p4)
const Rach: React.FC<{ w: number; h: number; p0: number; p1: number }> = ({ w, h, p0, p1 }) => {
  const t = useNow(), gl = outC(lin(t, 93.3, 94.2)), p = clamp((gl - p0) / (p1 - p0));
  const d = "M50 0 L43 9 L57 19 L45 31 L58 43 L46 56 L56 68 L47 80 L54 90 L48 100";
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" width={w} height={h} style={{ overflow: "visible", clipPath: `inset(-2% -20% ${(1 - p) * 100}% -20%)` }}>
      <path d={d} fill="none" stroke={RUBI} strokeWidth="9" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 16 }} />
      <path d={d} fill="none" stroke={TINTA} strokeWidth="5" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 8 }} />
    </svg>
  );
};
const PlacaL: React.FC<{ txt: string; x: number; y: number; from: number; bg?: string }> = ({ txt, x, y, from, bg }) => {
  const t = useNow();
  if (t < from || t > 95.12) return null;
  const p = 0.6 + 0.4 * backOut((t - from) / 0.22, 2);
  return <div style={{ position: "absolute", left: LW / 2 + x, top: LH / 2 + y, transform: `translate(-50%, -50%) scale(${p})`, whiteSpace: "nowrap" }}>
    <div style={{ ...PLACA, fontSize: 66, ...(bg ? { background: bg, color: FACE } : {}) }}>{txt}</div></div>;
};
// as duas placas ficam na área útil (y 1350 na tela), presas à lente, uma de cada lado da rachadura
const placasH = lente(camH4, 5.5, <><PlacaL txt="ORTHODOX" x={265} y={470} from={94.12} /><PlacaL txt="KATHOLISCH" x={-265} y={470} from={94.95} bg={RUBI} /></>, { to: 95.12 });
const s4: Shot = { a: fr(2763), b: fr(2874), fade: 0, focus: 12, atmos: { poeira: 12, seed: 32, raios: { x: 0.55, ang: -12, forca: 0.35 } }, cam: camH4, layers: [
  ...hagiaBase(),
  H((w, h) => <Rach w={w} h={h} p0={0} p1={0.4} />, ...Wp(538, 1237, 14.49), 14.49, px(110, 14.49), px(156, 14.49)),
  H((w, h) => <Rach w={w} h={h} p0={0.4} p1={1} />, ...Wp(538, 1402, 5.99), 5.99, px(150, 5.99), px(367, 5.99)),
  placasH,
  H((w, h) => <div style={{ width: w, height: h, background: TINTA }} />, SEAL[0], SEAL[1], 29.92, px(86, 29.92), px(118, 29.92), { from: 94.95 }),
  portal("wittenberg", SEAL[0], SEAL[1], 29.9, 100, { from: 94.95, mv: (t): Mv => ({ s: 0.5 + 0.5 * backOut((t - 94.95) / 0.22, 2) }) }),
] };

// =====================================================================================================================
// Wittenberg, 1517
// =====================================================================================================================
const DW = DS.wittenberg ?? [40, 19.09, 15.13, 13.38, 6];
const D1 = DW[1] - 0.01, D3 = DW[3] - 0.02, DP = DW[3] - 0.01;
const wc = (x: number, y: number, d: number) => Wp(x, y, d);
// — a banca: pregador atrás da arca, moeda, Ablassbrief, faixa FEGEFEUER e a chama
const [PRX, PRY] = wc(730, 1200, D3);
const preg = pose([
  [0, { expr: "begeistert", bd1: -140, bd2: -20, olhar: [-10, -6] }], ...pulo(96.0, 20),
  [97.6, { expr: "aha", be1: 92, be2: -8, bd1: -150 }], [98.63, { expr: "zwinkern", bd1: -120 }],
  [99.0, { expr: "lachen", bd1: -150 }], [99.77, { expr: "wissend", bd1: -100 }],
]);
const Moeda: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = clamp((t - 98.45) / 0.54), sq = lin(t, 98.99, 99.1);
  return <div style={{ width: w, height: h, opacity: 1 - sq, transform: `translateY(${-(1 - q * q) * h * 9}px) scaleX(${0.15 + 0.85 * Math.abs(Math.cos(t * 22))}) scaleY(${1 - 0.5 * sq})` }}>
    <svg viewBox="0 0 100 100" width={w} height={h}><circle cx="50" cy="50" r="44" fill={AMBAR} stroke={TINTA} strokeWidth="8" />
      <circle cx="50" cy="50" r="27" fill="none" stroke={TINTA} strokeWidth="5" /><path d="M50 32 V68 M36 46 H64" stroke={TINTA} strokeWidth="6" /></svg></div>;
};
const Zettel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = backOut(lin(t, 97.72, 97.95), 2);
  return <div style={{ width: w, height: h, opacity: 1 - lin(t, 100.15, 100.4), transform: `scale(${0.4 + 0.6 * p}) rotate(${-6 + 3 * Math.sin(t * 3)}deg)` }}>
    <div style={{ ...{ fontFamily: "Anton", background: FOLHA, color: TINTA, border: `6px solid ${TINTA}`, boxShadow: "0 8px 0 rgba(0,0,0,.4)" }, width: "100%", height: "100%", boxSizing: "border-box",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: h * 0.2 }}>
      <div>ABLASSBRIEF</div><div style={{ width: "70%", height: h * 0.05, background: "rgba(17,17,17,.5)", marginTop: h * 0.07 }} />
      <div style={{ width: h * 0.22, height: h * 0.22, borderRadius: "50%", background: RUBI, border: `4px solid ${TINTA}`, marginTop: h * 0.07 }} /></div></div>;
};
const Faixa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = backOut(lin(useNow(), 99.3, 99.55), 1.8);
  return <div style={{ width: w, height: h, background: TINTA, border: `5px solid ${FACE}`, boxSizing: "border-box", color: FACE, fontFamily: "Anton", fontSize: h * 0.62,
    display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 3, transform: `scaleX(${k})` }}>FEGEFEUER</div>;
};
const Chama: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = outC(lin(t, 99.77, 100.25)), fl = 1 + 0.07 * Math.sin(t * 31) + 0.05 * Math.sin(t * 47);
  return <svg viewBox="0 0 100 160" width={w} height={h} style={{ overflow: "visible", transformOrigin: "50% 100%", transform: `scale(${q * 0.9 + 0.1}, ${q * fl})`, opacity: t < 99.77 ? 0 : 1 }}>
    <path d="M50 4 C74 44 94 70 88 112 C84 142 62 156 50 156 C34 156 12 142 14 108 C16 78 38 64 50 4 Z" fill={RUBI} stroke={TINTA} strokeWidth="5" />
    <path d="M50 52 C64 84 76 98 72 124 C70 144 58 152 50 152 C40 152 28 144 28 122 C28 100 44 88 50 52 Z" fill={AMBAR} />
    <path d="M50 96 C58 112 62 122 58 138 C56 148 50 150 50 150 C44 150 40 144 40 134 C40 122 48 114 50 96 Z" fill={FACE} /></svg>;
};
// — a porta: Luther, o martelo e a impressão verdadeira de 1517
const LUX = 265, LUY = 1195, LUH = 600;
const lu = wc(LUX, LUY, D3);
const lutherRig = pose([
  [0, { expr: "wissend", olhar: [-16, -10], vira: true }], ...pulo(100.9, 24),
  [101.9, { bd1: -148, bd2: -8, olhar: [-18, -16] }, 0.25],
  [103.30, { bd2: -75, expr: "ehrfuerchtig" }, 0.2], [103.61, { bd2: -5 }, 0.1],
  [103.85, { bd2: -75 }, 0.18], [104.05, { bd2: -5, expr: "aha" }, 0.08],
  [104.1, { vira: false, olhar: [10, -4] }], ...andar(104.12, 0.45, 0.25),
]);
const handAt = (rig: (t: number) => Rig, t: number, fx: number, fy: number, hwS: number, mirror: boolean): V2 => {
  const r = rig(t), a1 = ((r.bd1 ?? -6) * Math.PI) / 180, a2 = ((r.bd2 ?? -4) * Math.PI) / 180;
  const ex = 50 - 105 * Math.sin(a1), ey = -330 + 105 * Math.cos(a1), hx = ex - 95 * Math.sin(a1 + a2), hy = ey + 95 * Math.cos(a1 + a2), u = hwS / 627;
  return [fx + ((mirror ? -1 : 1) * hx * u) / PX, fy + ((hy - 19) * u) / PX];
};
const H0 = handAt(lutherRig, 103.0, LUX, LUY, LUH, true);
const Martelo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 60 100" width={w} height={h} style={{ overflow: "visible" }}>
    <rect x="27" y="22" width="7" height="76" fill={FACE} stroke={TINTA} strokeWidth="3" />
    <rect x="6" y="4" width="48" height="26" rx="3" fill={TINTA} stroke={FACE} strokeWidth="4" /></svg>
);
const PRN: V2 = [150, 800], PRW = 210, PRH = 300;               // a impressão na porta (centro, em px da pintura)
const prnMv = (t: number): Mv => {
  const a = outC(lin(t, 101.95, 102.4)), b = outC(lin(t, 103.61, 103.8));
  return { rot: -9 * (1 - b) + 0 * a, o: lin(t, 101.95, 102.1), dy: 40 * (1 - a) * (1 - b) };
};
const Prego: React.FC<{ w: number; h: number; on: number }> = ({ w, h, on }) => {
  const t = useNow();
  return <div style={{ width: w, height: h, borderRadius: "50%", background: TINTA, border: `3px solid ${FACE}`, boxSizing: "border-box", opacity: t >= on ? 1 : 0 }} />;
};
const Evang: Layer = T("EVANGELISCH", ...wc(255, 330, 13.2), 13.2, 100, 106.97, PLACA);
const FolhaCruza: React.FC = () => {
  const t = useNow(), p = lin(t, 107.1, 107.75), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  return <div style={{ position: "absolute", left: LW / 2 - 1500, top: LH / 2 - 1500, width: 3000, height: 3000, background: FACE, borderLeft: `16px solid ${TINTA}`,
    boxSizing: "border-box", transform: `translateX(${(1 - e) * 2600}px) rotate(${(1 - e) * 14}deg)`, transformOrigin: "0% 50%", opacity: t < 107.1 ? 0 : 1 }} />;
};
const camW: Key[] = [
  K(fr(2874), [0, 0], 0), K(96.2, [0, 0], 0.1, 0, "l"),
  K(96.55, look(640, 1200, D3, 6.0, 540, 1180), 6.0, 0, "o"), K(100.66, look(645, 1200, D3, 6.2, 540, 1180), 6.2, 0, "l"),   // a arca, o pregador inteiro com o Ablassbrief, a moeda, a chama
  K(100.78, look(420, 900, DW[3], 6, 540, 900), 6, -4, "i"),                                                                  // chicote à esquerda
  K(100.95, look(256, 980, DW[3], 3.6, 540, 800), 3.6, 0, "o"), K(104.65, look(256, 980, DW[3], 3.9, 540, 800), 3.9, 0, "l"),  // Luther prega
  K(104.95, look(150, 800, DW[3], 8.86, 540, 900), 8.86, 0, "o"), K(106.5, look(150, 800, DW[3], 8.86, 540, 900), 8.86, 0, "l"),  // a impressão verdadeira
  K(106.8, look(270, 640, DW[3], 3.0, 540, 900), 3.0, 0, "o"), K(fr(Q[4]), look(270, 640, DW[3], 3.0, 540, 900), 3.0, 0, "l"),
];
const cartoesW = lente(camW, 13, <>
  <Cartao txt="2. SPUR" x={-250} y={-880} from={95.87} to={100.6} />
  <Cartao txt="JÜTERBOG · 1517" x={170} y={-880} from={96.74} to={100.6} size={56} />
  <Cartao txt="WITTENBERG" x={0} y={-880} from={100.95} to={104.3} />
  <Cartao txt="ECHTER DRUCK · 1517" x={0} y={-880} from={104.6} to={106.5} size={62} />
</>);
const SombraPe: React.FC = () => {
  const t = useNow(), o = lin(t, 96.2, 96.55) * (1 - lin(t, 104.65, 104.95) + lin(t, 106.5, 106.8));
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, opacity: o,
    background: "linear-gradient(to bottom, rgba(10,6,2,0) 68%, rgba(10,6,2,.6) 76%, rgba(10,6,2,.95) 86%)" }} />;
};
// primeiro plano: o povo de costas (cabeças e ombros TINTA com filete claro, fora de foco, balançando), só em y ≥ 1500 da tela
const POVO: [number, number, number, number, number][] = [[80, 1535, 62, 250, 0], [250, 1600, 70, 300, 1.3], [430, 1510, 66, 270, 2.1], [650, 1590, 74, 310, 0.7], [830, 1520, 64, 260, 2.9], [1000, 1585, 72, 300, 1.9]];
const Povo: React.FC = () => {
  const t = useNow(), baixa = 140 * (lin(t, 104.65, 104.95) - lin(t, 106.5, 106.8)), o = lin(t, 96.4, 96.7);
  return <div style={{ position: "absolute", inset: 0, opacity: o, filter: "blur(2.5px)" }}>
    {POVO.map(([x, y, r, sw, ph], i) => (
      <div key={i} style={{ position: "absolute", left: x + 110 - sw / 2, top: y + 140 + baixa, width: sw, height: 700, transformOrigin: "50% 100%",
        transform: `translateX(${Math.sin(t * 1.1 + ph) * 9}px) rotate(${Math.sin(t * 0.8 + ph) * 1.4}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: r * 1.85, width: sw, height: 700 - r * 1.85, background: TINTA, borderRadius: `${r * 1.1}px ${r * 1.1}px 0 0`,
          boxShadow: "inset 0 4px 0 rgba(243,230,196,.38)" }} />
        <svg width={sw} height={r * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={sw / 2} cy={r} r={r} fill={TINTA} />
          {i % 3 === 1 ? <path d={`M${sw / 2 - r * 1.1} ${r * 0.55} Q${sw / 2} ${-r * 0.5} ${sw / 2 + r * 1.1} ${r * 0.55} Z`} fill={TINTA} /> : null}
          <path d={`M${sw / 2 - r * 0.92} ${r * 0.62} A ${r} ${r} 0 0 1 ${sw / 2 + r * 0.92} ${r * 0.62}`} fill="none" stroke={FACE} strokeOpacity={0.4} strokeWidth={4} /></svg>
      </div>))}
  </div>;
};
const sombraPe = lente(camW, 12.9, <><SombraPe /><Povo /></>, { from: 96.2 });   // d > z em todo o plano (a câmera chega a z = 8,86)
const folhaFinal = lente(camW, 4, <FolhaCruza />, { from: 107.08 });
const hamAt = (t: number): Mv => { const h = handAt(lutherRig, t, LUX, LUY, LUH, true); return { dx: (h[0] - H0[0]) * PX, dy: (h[1] - H0[1]) * PX }; };
const s5: Shot = { a: fr(2874), b: fr(Q[4]), fade: 0, focus: 12, hits: [106.99], atmos: { poeira: 10, seed: 51, raios: { x: 0.3, ang: -20, forca: 0.3 } }, cam: camW, layers: [
  ...nitido(BGP("wittenberg")).map((l) => (l.d < 7 ? { ...l, to: 96.5 } : l)), cartoesW,
  boneco("ablassprediger", PRX, PRY, D3, px(380, D3), preg, { sharp: true, from: 95.95, to: 100.45, caminho: (t) => ({ o: 1 - lin(t, 100.15, 100.4) }) }),
  H((w, h) => <Moeda w={w} h={h} />, ...wc(585, 700, D1), D1, px(64, D1), px(64, D1), { from: 98.45, to: 99.12 }),
  H((w, h) => <Zettel w={w} h={h} />, ...wc(615, 1040, D3 - 0.03), D3 - 0.03, px(230, D3), px(145, D3), { from: 97.72, to: 100.45 }),
  H((w, h) => <Faixa w={w} h={h} />, ...wc(640, 901, D3 - 0.03), D3 - 0.03, px(400, D3), px(60, D3), { from: 99.3, to: 100.8 }),
  H((w, h) => <Chama w={w} h={h} />, ...wc(503, 898, D3 - 0.04), D3 - 0.04, px(96, D3), px(150, D3), { from: 99.77, to: 100.8 }),
  boneco("luther", lu[0], lu[1], D3, px(LUH, D3), lutherRig, { sharp: true, from: 100.9, to: 104.6, caminho: vem(104.12, 0.45, lu, wc(560, LUY, D3)) }),
  H((w, h) => <Martelo w={w} h={h} />, ...wc(H0[0], H0[1], D3 - 0.03), D3 - 0.03, px(60, D3), px(100, D3), { from: 101.9, to: 104.15, mv: hamAt }),
  { src: "arquivo/95-thesen-1517.jpg", x: ((PRN[0] - 512) * PX), y: ((PRN[1] - 768) * PX), h: PRH * PX, d: DP, sharp: true, from: 101.95, mv: prnMv },
  H((w, h) => <Prego w={w} h={h} on={103.61} />, ...wc(PRN[0] + 90, PRN[1] - 130, DP - 0.01), DP - 0.01, px(14, DP), px(14, DP), { from: 103.61 }),
  H((w, h) => <Prego w={w} h={h} on={104.05} />, ...wc(PRN[0] + 90, PRN[1] + 120, DP - 0.01), DP - 0.01, px(14, DP), px(14, DP), { from: 104.05 }),
  sombraPe, Evang, folhaFinal,
] };

export const CAP4: Shot[] = [s1, s2, s3, s4, s5];
