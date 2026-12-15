// Küster Konrad ep. 8 · capítulo 2 · quadros 581–1295 (19,37 → 43,20 s) · Jordão → estúdio → cemitério → estante.
// Plano 1 `jordan` (19,37 → 28,00): a página FOLHA (do mergulho do cap. 1) se abre ao meio como porta e mostra o rio; o
//   REINKARNATION na margem, no pé do quadro, aponta o rio; viagem até JOÃO no rio, multidão de costas na margem; facho de luz
//   de fora do quadro, à esquerda, em «Jesus»; cartão «Matthäus 11,14» (Lutherbibel 1912) com «er ist Elia» em âmbar; a câmera
//   recua e sobe: o perfil recortado de ELIA sobe atrás da margem do outro lado, placas «ELIA» e «JAHRHUNDERTE VORHER»;
//   chicote para baixo: uma cortina preta sobe pela lente.
// Plano 2 `studio` (28,00 → 33,83): a cortina segue subindo e abre o estúdio; três púlpitos (o do meio é peça daqui, painel âmbar):
//   KIRCHEN, REINKARNATION, SKEPTIKER sobem a eles; «STREIT» acende no letreiro; chicote ao REINKARNATION, que bate na Bíblia
//   aberta em «doch.» e um Elias de papel salta da página em «Elia»; chicote ao KIRCHEN, que aponta para fora, à esquerda;
//   a câmera chicoteia para a esquerda e uma folha preta cruza a lente.
// Plano 3 `friedhof` (33,83 → 39,00): o CANTEIRO bate o cinzel na lápide marfim e diz Hebräer 9,27 (cartão travado);
//   em «Einmal.» a pedra ganha «EINMAL» e o último golpe é o impacto 38,83.
// Plano 3b (39,00 → 39,33): sem o impacto, a câmera mergulha na face lisa da pedra até o marfim encher a lente.
// Plano 4 `wohnzimmer` (39,33 → 43,20): o marfim desce da lente e mostra a sala; na estante, à direita, uma Bíblia sai sozinha,
//   voa até perto da lente e abre; a página direita se desfaz em recortes (impacto 42,93) e o buraco preto enche a lente.
// Peças novas (só aqui): Pult (o 3º púlpito), BuchAuf, EliaProfil, Stein (a lápide), Faeustel (maceta, cinzel e lascas),
// Zitat, Facho, Folha/cortina na lente, Lombada, Flug (a Bíblia que voa, abre e se desfaz).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, lin, mergulho, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { ALT, SOLA, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Chave, Rig } from "../boneco";
import { Gutschein, Q } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;
const A = Q[1] / 30, B = Q[2] / 30;                       // 19,367 · 43,200
const T_J = 834 / 30, T_S = 1015 / 30, T_F1 = 1174 / 30, T_F2 = 1183 / 30;   // 27,80 · 33,83 · 39,13 · 39,43

// ---------- câmera e lente (como no ep. 7) ----------
const LW = 1100, LH = 1940;
const fixo = (cam: Key[], d: number, render: (s: number, t: number) => React.ReactNode, ex: Partial<Layer> = {}): Layer => {
  const Inner: React.FC = () => {
    const t = useNow(), c = camAt(cam, t), s = d / Math.max(0.3, d - c[3]);
    return <div style={{ position: "relative", width: LW, height: LH }}>{render(s, t)}</div>;
  };
  return { html: <Inner />, w: LW, h: LH, x: 0, y: 0, d, sharp: true, mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; }, ...ex };
};
// conteúdo em px de TELA (1080 × 1920) preso à lente
const lente = (cam: Key[], d: number, render: (t: number) => React.ReactNode, ex: Partial<Layer> = {}): Layer =>
  fixo(cam, d, (s, t) => <div style={{ position: "absolute", left: (LW - 1080) / 2, top: (LH - 1920) / 2, width: 1080, height: 1920,
    transform: `scale(${1 / s})`, transformOrigin: "50% 50%" }}>{render(t)}</div>, ex);
const mira = (w: V2, d: number, z: number, sx: number, sy: number): V2 => { const k = F / (d - z); return [w[0] - (sx - 540) / k, w[1] - (sy - 960) / k]; };
const noMundo = (c: V2, z: number, d: number, sx: number, sy: number): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const pes = (c: V2, z: number, d: number, hw: number, sx: number, sy: number): V2 => { const f = noMundo(c, z, d, sx, sy); return [f[0], f[1] + ((SOLA + 490) * hw) / ALT]; };
const tela = (w: V2, d: number, c: V2, z: number): V2 => { const k = F / (d - z); return [540 + (w[0] - c[0]) * k, 960 + (w[1] - c[1]) * k]; };
const abs = (x: number, y: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: x, top: y, ...extra });

// ---------- peças ----------
// cartão de citação (Lutherbibel 1912) perto da lente: desce de cima, sai por cima; o trecho marcado fica âmbar em `amb`
const Zitat: React.FC<{ t: number; de: number; ate: number; y: number; quelle: string; partes: [string, boolean][]; amb: number; ent?: number }> = ({ t, de, ate, y, quelle, partes, amb, ent = 0.22 }) => {
  const q = outC(lin(t, de, de + ent)), e = lin(t, ate - 0.2, ate);
  return (
    <div style={abs(60, y, { width: 960, transform: `translateY(calc(-50% + ${-(1 - q) * 700 - e * e * 900}px)) rotate(-1deg)` })}>
      <div style={{ ...CARTAO, boxSizing: "border-box", width: 960, padding: "26px 36px 22px", boxShadow: "0 14px 0 rgba(0,0,0,.4)" }}>
        <div style={{ fontFamily: FRAKTUR, fontSize: 60, lineHeight: 1.18, color: FACE }}>
          {partes.map(([s, m], i) => <span key={i} style={{ color: m && t >= amb ? AMBAR : FACE }}>{s}</span>)}
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 44, marginTop: 14, color: AMBAR, letterSpacing: 2 }}>{quelle}</div>
      </div>
    </div>
  );
};
// facho de luz que vem de fora do quadro (à esquerda, do alto) até o alvo de tela: a voz cita Jesus, ninguém aparece
const Facho: React.FC<{ t: number; de: number; ate: number; alvo: V2 }> = ({ t, de, ate, alvo }) => {
  const o = outC(lin(t, de, de + 0.18)) * (1 - lin(t, ate - 0.15, ate)) * (0.9 + 0.1 * Math.sin(t * 3));
  const [x, y] = alvo;
  return (
    <svg width={1080} height={1920} style={abs(0, 0, { opacity: o })}>
      <defs><linearGradient id="fachoG" x1="0" y1="0" x2={x / 1080} y2={y / 1920}>
        <stop offset="0" stopColor={FOLHA} stopOpacity={0.75} /><stop offset="1" stopColor={AMBAR} stopOpacity={0.18} /></linearGradient></defs>
      <polygon points={`-80,-140 260,-140 ${x + 170},${y + 260} ${x - 230},${y + 260}`} fill="url(#fachoG)" style={{ filter: "blur(10px)" }} />
      <ellipse cx={x} cy={y + 60} rx={230} ry={330} fill={AMBAR} opacity={0.16} style={{ filter: "blur(30px)" }} />
    </svg>
  );
};
// placa de tela que salta (backOut) e sai por cima
const Placa: React.FC<{ t: number; txt: string; x: number; y: number; de: number; ate: number; size: number; st?: React.CSSProperties }> = ({ t, txt, x, y, de, ate, size, st = {} }) => {
  const q = backOut(lin(t, de, de + 0.22), 2), e = lin(t, ate - 0.18, ate);
  if (t < de) return null;
  return <div style={abs(x, y, { transform: `translate(-50%, -50%) translateY(${-e * e * 1400}px) scale(${0.5 + 0.5 * q}) rotate(-2deg)` })}>
    <div style={{ ...PLACA, fontSize: size, whiteSpace: "nowrap", ...st }}>{txt}</div></div>;
};
// o perfil de Elias: recorte de papel preto com fio marfim, olhando para a direita (sem deboche, sem rosto desenhado)
const EliaProfil: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 300 400" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d="M14 400 C22 318 64 268 126 252 L196 252 C252 266 286 316 292 400 Z" fill={TINTA} stroke={FACE} strokeWidth={7} strokeLinejoin="round" />
    <path d="M118 262 C84 214 70 150 92 104 C112 62 162 44 202 62 C226 74 236 96 236 120 L240 138 L262 166 L242 174 L244 186 L236 192 L240 204
      C240 244 222 286 186 312 C176 286 166 270 150 262 Z" fill={TINTA} stroke={FACE} strokeWidth={7} strokeLinejoin="round" />
    <path d="M100 98 C70 120 58 170 70 220 C80 250 96 262 112 266" fill="none" stroke={FACE} strokeWidth={4} opacity={0.6} />
  </svg>
);
// o 3º púlpito (o do meio, do REINKARNATION): preto como os pintados, vitral âmbar, microfone
const Pult: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 200 360" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d="M150 2 C152 -30 160 -48 168 -56" fill="none" stroke={TINTA} strokeWidth={5} /><circle cx={169} cy={-60} r={8} fill={TINTA} />
    <path d="M-6 0 L206 0 L194 38 L6 38 Z" fill={TINTA} stroke={FACE} strokeWidth={3} />
    <rect x={22} y={38} width={156} height={292} fill={TINTA} stroke={FACE} strokeWidth={3} />
    <rect x={56} y={82} width={88} height={214} rx={6} fill={AMBAR} stroke={TINTA} strokeWidth={8} />
    <path d="M100 86 V292 M60 160 H140 M60 230 H140" stroke={TINTA} strokeWidth={6} />
    <rect x={0} y={330} width={200} height={30} fill={TINTA} stroke={FACE} strokeWidth={3} />
  </svg>
);
// a Bíblia aberta no púlpito do meio: pula quando a mão bate (31,62)
const T_BATE = 31.62;
const BuchAuf: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = t >= T_BATE ? Math.exp(-(t - T_BATE) / 0.09) : 0;
  const linhas = (x0: number) => Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${x0} ${20 + i * 8} h${74 - (i % 2) * 10}`} stroke={TINTA} strokeWidth={2.4} opacity={0.4} />);
  return (
    <svg viewBox="0 0 200 70" width={w} height={h} style={{ display: "block", overflow: "visible", transform: `translateY(${-h * 0.35 * k}px) scaleY(${1 - 0.12 * k})` }}>
      <path d="M2 68 L18 6 L100 14 L182 6 L198 68 L100 62 Z" fill={TINTA} />
      <path d="M10 62 L22 10 L98 16 L98 58 Z" fill={FOLHA} stroke={TINTA} strokeWidth={3} />
      <path d="M190 62 L178 10 L102 16 L102 58 Z" fill={FOLHA} stroke={TINTA} strokeWidth={3} />
      {linhas(24)}{linhas(104)}
    </svg>
  );
};
// a lápide do canteiro (VOLTA NO CAP. 3): marfim FACE, borda TINTA grossa, topo em arco, 2:3; † preto no terço de cima;
// «EINMAL» em Anton preto na faixa do meio (talhado da esquerda para a direita entre `de` e `ate`); embaixo, liso.
export const Stein: React.FC<{ w: number; h: number; einmal: number; alfa?: number }> = ({ w, h, einmal, alfa = 1 }) => (
  <svg viewBox="0 0 180 270" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d="M6 270 L6 74 Q6 6 90 6 Q174 6 174 74 L174 270 Z" fill={FACE} stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
    <rect x={84} y={38} width={12} height={66} fill={TINTA} /><rect x={66} y={56} width={48} height={12} fill={TINTA} />
    <defs><clipPath id="einmalC"><rect x={0} y={110} width={20 + 140 * einmal} height={60} /></clipPath></defs>
    <text x={90} y={158} textAnchor="middle" fontFamily="Anton" fontSize={44} letterSpacing={1} fill={TINTA} opacity={alfa} clipPath="url(#einmalC)">EINMAL</text>
  </svg>
);

// =====================================================================================================================
// PLANO 1 · jordan (19,37 → 28,00)
// =====================================================================================================================
const DJ = DS.jordan ?? [40, 31.25, 12.1, 8.74, 6.0];
// REINKARNATION na margem da frente, no pé do quadro (corpo inteiro abaixo da legenda), aponta o rio
const RKD = DJ[4] - 0.02, RKH = px(600, RKD), [RKX, RKY] = Wp(300, 1330, RKD);
// JOÃO no rio, atrás do banco de areia (p3 cobre os pés)
const JD = 9.0, JH = 420, [JX, JY] = Wp(600, 1170, JD);
const ZJ1 = 0.3, ZJ2 = 2.0, C_J2 = mira(rosto(JX, JY, JH), JD, ZJ2, 600, 640);
const C_J3: V2 = [0, -180], ZJ3 = 0.5;
// multidão adulta de costas na margem, presa ao enquadramento do João
const CRD = DJ[4] - 0.03, CRH = px(700, CRD - ZJ2);
// [figura, x de tela, y de tela (ombro), escala, braço erguido] · fila de trás primeiro
const MULT = [["korintherin", 130, 1500, 0.5, 0], ["korinther", 380, 1470, 0.52, 1], ["korintherin", 640, 1490, 0.5, 0], ["korinther", 910, 1475, 0.53, 0],
  ["korinther", 250, 1640, 0.62, 0], ["korintherin", 540, 1660, 0.6, 0], ["korinther", 820, 1630, 0.63, 1]] as const;
// Elias ao longe: entre a serra (p0) e a margem de lá (p1), sobe de trás das árvores
const ED = 33, EC = Wp(470, 370, ED), EW = px(200 * PX, ED), EH = px(260 * PX, ED);
const cam1: Key[] = [
  K(A, [0, 0], 0.05), K(19.95, [0, 0], ZJ1, 0, "o"),
  K(22.25, [6, -4], ZJ1 + 0.06, 0, "l"),                          // pouso: o REINKARNATION aponta o rio
  K(22.75, C_J2, ZJ2, 0, "o"), K(25.2, [C_J2[0] + 5, C_J2[1] - 4], ZJ2 + 0.04, 0, "l"),   // João; travada na citação
  K(25.62, C_J3, ZJ3, 0, "o"), K(27.56, [C_J3[0] + 4, C_J3[1] - 6], ZJ3 + 0.03, 0, "l"),  // recua e sobe: Elias
  K(T_J, [C_J3[0], C_J3[1] + 420], ZJ3 + 0.5, 0, "i"),           // chicote para baixo
];
const rk1 = pose([
  [0, { expr: "wissend", olhar: [14, -14], cab: 4, be1: 10, bd1: -20 }],
  [20.79, { expr: "aha", bd1: -128, bd2: -12, olhar: [18, -16], cab: 6 }], ...pulo(20.79, 24),      // «Reinkarnation»: aponta o rio
  [21.51, { expr: "begeistert", be1: 50, be2: 30 }],                                                  // «zitieren»
]);
const joh = pose([
  [0, { expr: "nachdenklich", olhar: [-6, -4], cab: -2 }],
  [22.54, { expr: "ehrfuerchtig", olhar: [-20, -16], cab: -8 }],                     // «Jesus»: a luz vem da esquerda
  [24.34, { expr: "aha", bd1: -40, bd2: -110, olhar: [-16, -12] }],                    // «Er ist Elia»: mão no peito
  [25.32, { expr: "ueberrascht", olhar: [-6, -22], cab: -4, bd1: -6, bd2: -4 }],       // «Elia»: olha o céu
]);
const multidao = (): Layer[] => MULT.map(([fig, sx, sy, k, ergue], i) => {
  const hw = CRH * k, d = CRD - (i >= 4 ? 0.004 : 0), [x, y] = pes(C_J2, ZJ2, d, hw, sx, sy), t0 = 22.32 + (i % 4) * 0.06;
  const cab = ((i * 7) % 5) - 2;
  const L = boneco(fig, x, y, d, hw, pose([[0, { costas: true, cab: cab * 4, ...(ergue ? { bd1: -150, bd2: -10 } : {}) }],
    [24.4 + i * 0.04, { cab: cab * 2, dy: 6 }]]),
    { schild: false, sombra: false, sharp: true, from: 22.3, caminho: vem(t0, 0.34, [x, y + px(800, d)], [x, y]) });
  return { ...L, html: <div style={{ width: "100%", height: "100%", filter: `drop-shadow(0 0 2px ${FACE}) drop-shadow(0 0 2px ${FACE}) drop-shadow(0 0 7px ${AMBAR})` }}>{L.html}</div> };
});
const ELIA_AUF: Partial<Layer> = { from: 25.2, mv: (t) => ({ dy: 300 * PX * (1 - outC(lin(t, 25.32, 25.72))) }) };
const ALVO_J = tela(rosto(JX, JY, JH), JD, C_J2, ZJ2);
const s1: Shot = { a: A, b: T_J, fade: 0, cam: cam1, focus: (t) => (t < 22.4 ? RKD : t < 25.3 ? JD : ED),
  layers: [...BGP("jordan", DJ).map((l, i) => (i >= 3 ? { ...l, sharp: true } : l)),
    H((w, h) => <EliaProfil w={w} h={h} />, EC[0], EC[1], ED, EW, EH, { ...ELIA_AUF, sharp: true }),
    boneco("johannes", JX, JY, JD, JH, joh, { sharp: true }),
    boneco("reinkarnation", RKX, RKY, RKD, RKH, rk1, { sharp: true, to: 23.0 }),
    ...multidao(),
    lente(cam1, 3.0, (t) => <>
      <Facho t={t} de={22.54} ate={25.3} alvo={[ALVO_J[0] - 40, ALVO_J[1] - 60]} />
      <Zitat t={t} de={22.85} ate={25.25} y={330} quelle="MATTHÄUS 11,14" amb={24.34}
        partes={[["Und (so ihr's wollt annehmen) ", false], ["er ist Elia", true], [", der da soll zukünftig sein.", false]]} />
      <Placa t={t} txt="ELIA" x={540} y={700} de={25.42} ate={27.64} size={110} />
      <Placa t={t} txt="JAHRHUNDERTE VORHER" x={540} y={850} de={26.42} ate={27.64} size={62} st={{ background: TINTA, color: FACE, border: `8px solid ${FACE}` }} />
    </>, { from: 22.4, to: 27.66 }),
    // a página do cap. 1 abre ao meio como porta (FOLHA chapado só no 1º quadro)
    lente(cam1, 3.0, (t) => {
      const p = outC(lin(t, 19.4, 19.7)), g = lin(t, A, A + 0.04);
      return <>
        <div style={abs(-20 - 620 * p, -20, { width: 560, height: 1960, background: FOLHA, borderRight: `${6 * g}px solid rgba(17,17,17,.55)` })} />
        <div style={abs(540 + 620 * p, -20, { width: 560, height: 1960, background: FOLHA, borderLeft: `${6 * g}px solid rgba(17,17,17,.55)` })} />
      </>;
    }, { to: 19.75 }),
    // chicote para baixo: a cortina preta sobe pela lente e cobre nos dois últimos quadros
    lente(cam1, 3.0, (t) => {
      const p = Math.pow(lin(t, 27.58, 27.775), 2);
      return <div style={abs(-40, 1960 - 2200 * p, { width: 1160, height: 2400, background: TINTA, borderTop: `22px solid ${RUBI}` })} />;
    }, { from: 27.58 })] };

// =====================================================================================================================
// PLANO 2 · studio (28,00 → 33,83)
// =====================================================================================================================
const DT = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];
const PD = DT[2] + 0.9, PHh = px(700, PD);
const [KX, KY] = Wp(271, 680, PD), [SX, SY] = Wp(756, 680, PD);
// o 3º púlpito, no meio e um pouco à frente (no palco, p3): pintura x 412–612, y 600–960
const PUD = DT[3] - 0.02, PU = Wp(512, 780, PUD), PUW = px(200 * PX, PUD), PUH = px(360 * PX, PUD);
const BKD = PUD - 0.03, BK = Wp(512, 584, BKD), BKW = px(190 * PX, BKD), BKH = px(66 * PX, BKD);
const RD = PUD + 0.5, RH = px(760, RD), [RX, RY] = Wp(512, 770, RD);
const POD = PUD - 0.06, POP = Wp(586, 520, POD), POW = px(96 * PX, POD), POH = px(128 * PX, POD);
const C_W: V2 = [0, -150], ZW = 0.6, ZR = 4.8, ZK = 3.3;
const C_R = mira(rosto(RX, RY, RH), RD, ZR, 540, 400), C_K = mira(rosto(KX, KY, PHh), PD, ZK, 600, 430);
const cam2: Key[] = [
  K(T_J, C_W, ZW - 0.1), K(28.25, C_W, ZW, 0, "o"), K(29.3, [C_W[0] + 4, C_W[1] - 3], ZW + 0.03, 0, "l"),
  K(29.68, C_R, ZR, 0, "o"), K(32.85, [C_R[0] + 5, C_R[1] - 4], ZR + 0.08, 0, "l"),     // REINKARNATION e a Bíblia
  K(33.22, C_K, ZK, 0, "o"), K(33.56, [C_K[0] - 4, C_K[1]], ZK + 0.03, 0, "l"),          // KIRCHEN
  K(T_S, [C_K[0] - 700, C_K[1]], ZK, 0, "i"),                                             // chicote à esquerda
];
const sobe = (t0: number): Chave[] => [[0, { o: 0, dy: -120 }], [t0, { o: 1 }, 0.05], [t0 + 0.001, { dy: 0 }, 0.2]];
const kiS = pose([...sobe(28.0),
  [0, { expr: "skeptisch", olhar: [10, -2] }],
  [29.64, { olhar: [18, -2], cab: 4 }],                                                   // olha o REINKARNATION
  [29.36, { o: 0 }, 0.06], [32.86, { o: 1 }, 0.06],                                       // fora no close do REINKARNATION
  [33.29, { expr: "wissend", olhar: [0, -6], cab: 0, bd1: -40, bd2: -110 }],             // «Kirchen»
  [33.49, { be1: 98, be2: -6, olhar: [-22, -6], cab: -8 }],                               // «halten»: aponta para fora, à esquerda
]);
const rkS = pose([...sobe(28.08),
  [0, { expr: "begeistert", olhar: [0, -4] }],
  [29.64, { expr: "wissend", bd1: -40, bd2: -110, olhar: [0, -6] }],                      // «Reinkarnation»: mão no peito
  [30.47, { expr: "begeistert", bd1: -120, bd2: -20 }],                                   // «sagt»
  [31.2, { bd1: -168, bd2: -8, olhar: [6, 10] }],                                         // a mão sobe
  [T_BATE - 0.06, { bd1: -26, bd2: -46, expr: "aha" }, 0.06],                             // «doch.»: bate na página
  [31.81, { olhar: [20, -4], cab: 6, expr: "ueberrascht" }],                              // «Elia»: o recorte salta da página
  [32.44, { expr: "begeistert", bd1: -140, bd2: -10, be1: 140, be2: 10, cab: 0, olhar: [0, -8] }], ...pulo(32.44, 26),  // «zurück»
]);
const skS = pose([...sobe(28.16),
  [0, { expr: "skeptisch", olhar: [-14, -2] }],
  [28.67, { be1: 40, be2: 110, bd1: -40, bd2: -110 }],                                    // «Streit»: braços cruzados
  [29.36, { o: 0 }, 0.06],                                                                // fora: um por vez
  [31.81, { expr: "verwirrt", olhar: [-18, -4], cab: -6 }],
]);
const PopElia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 31.81, 32.05), 2.2);
  return <div style={{ width: w, height: h, transform: `scaleY(${q})`, transformOrigin: "50% 100%", opacity: t < 31.81 ? 0 : 1 }}><EliaProfil w={w} h={h} /></div>;
};
const s2: Shot = { a: T_J, b: T_S, fade: 0, atmos: { poeira: 12, seed: 82 }, cam: cam2,
  focus: (t) => (t < 29.4 ? PD : t < 32.9 ? RD : PD),
  layers: [...BGP("studio", DT),
    T("STREIT", 0, Wp(512, 232, 39.9)[1], 39.9, 110, 28.67, { color: AMBAR, textShadow: `0 0 18px ${AMBAR}, 0 0 40px ${AMBAR}` }),
    boneco("kirche", KX, KY, PD, PHh, kiS, { sharp: true }),
    boneco("skeptiker", SX, SY, PD, PHh, skS, { sharp: true }),
    boneco("reinkarnation", RX, RY, RD, RH, rkS, { sharp: true }),
    H((w, h) => <Pult w={w} h={h} />, PU[0], PU[1], PUD, PUW, PUH),
    H((w, h) => <BuchAuf w={w} h={h} />, BK[0], BK[1], BKD, BKW, BKH),
    H((w, h) => <PopElia w={w} h={h} />, POP[0], POP[1], POD, POW, POH, { from: 31.8 }),
    // a cortina do plano 1 termina de subir
    lente(cam2, 3.0, (t) => {
      const p = outC(lin(t, T_J, 27.98));
      return <div style={abs(-40, -440 - 2000 * p, { width: 1160, height: 2400, background: TINTA, borderBottom: `22px solid ${RUBI}` })} />;
    }, { to: 28.0 }),
    // chicote à esquerda: uma folha preta entra pela esquerda e cobre a lente nos dois últimos quadros
    lente(cam2, 4.0, (t) => {
      const p = Math.pow(lin(t, 33.58, 33.8), 2);
      return <div style={abs(-1300 + 1340 * p, -40, { width: 1300, height: 2000, background: TINTA, borderRight: `22px solid ${RUBI}` })} />;
    }, { from: 33.58 })] };

// =====================================================================================================================
// PLANO 3 · friedhof (33,83 → 39,00) e 3b (39,00 → 39,33)
// =====================================================================================================================
const DF = DS.friedhof ?? [40, 31.32, 14.86, 7.74, 6.0];
const SD = DF[3] - 0.01, SC = Wp(540, 1115, SD), SW = px(180 * PX, SD), SHh = px(270 * PX, SD);   // pintura x 450–630, y 980–1250
const MD = DF[3] - 0.03, MH = 385, [MX, MY] = Wp(400, 1262, MD), MU = MH / ALT;
const C_F: V2 = [0, 60], ZF = 0.3, ZC = 3.07, C_C = mira(SC, SD, ZC, 640, 640);
const T_EIN = 38.58, T_IMP = 38.83;
const GOLPES = [34.45, 35.37, 36.13, 37.03, 37.72, 38.8];
const ERGUIDO: Rig = { bd1: -150, bd2: -30 }, GOLPE: Rig = { bd1: -72, bd2: -8 };
const smR = pose([
  [0, { expr: "nachdenklich", olhar: [16, 2], cab: 5, boca: "fala", be1: 30, be2: 70, ...ERGUIDO }],
  ...GOLPES.flatMap((g): Chave[] => [[g - 0.1, GOLPE, 0.1], [g + 0.16, ERGUIDO, 0.36]]),
  [36.01, { expr: "wissend" }],                                                             // «einmal»
  [T_EIN, { expr: "ehrfuerchtig", olhar: [18, 4] }],                                        // «Einmal.»
  [T_IMP + 0.05, { ...GOLPE, expr: "wissend", olhar: [8, -4], cab: 0 }, 0.06],
]);
// a mão direita do boneco (unidades do desenho, relativa ao ombro) e a ponta da maceta
const rotv = (g: number, [x, y]: V2): V2 => { const r = (g * Math.PI) / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
const mao = (r: Rig): V2 => { const a1 = r.bd1 ?? 0, a2 = r.bd2 ?? 0, e = rotv(a1, [0, 105]), f = rotv(a1 + a2, [0, 101]); return [e[0] + f[0], e[1] + f[1]]; };
const AG = (GOLPE.bd1 ?? 0) + (GOLPE.bd2 ?? 0), HS: V2 = (() => { const m = mao(GOLPE), o = rotv(AG, [0, 95]); return [m[0] + o[0], m[1] + o[1]]; })();
const OMBRO: V2 = [MX + 50 * MU, MY + (-330 - SOLA) * MU];
const Faeustel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), r = smR(t), a = (r.bd1 ?? 0) + (r.bd2 ?? 0), m = mao(r);
  const g = GOLPES.filter((s) => t >= s && t < s + 0.4).pop();
  return (
    <svg viewBox="-450 -450 900 900" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <g transform={`translate(${HS[0]} ${HS[1]}) rotate(${AG})`}>
        <rect x={-8} y={24} width={16} height={58} fill={TINTA} stroke={FACE} strokeWidth={3} /><path d="M-8 82 L0 98 L8 82 Z" fill={TINTA} />
      </g>
      {g !== undefined ? Array.from({ length: 6 }, (_, i) => {
        const u = t - g, vx = -120 - 40 * i, vy = -260 + 50 * (i % 3);
        return <path key={i} d="M0 -7 L8 6 L-7 5 Z" fill={FACE} stroke={TINTA} strokeWidth={2}
          transform={`translate(${HS[0] + 40 + vx * u} ${HS[1] + 30 + vy * u + 900 * u * u}) rotate(${u * 900 + i * 40})`} />;
      }) : null}
      <g transform={`translate(${m[0]} ${m[1]}) rotate(${a})`}>
        <rect x={-7} y={0} width={14} height={76} rx={5} fill={TINTA} stroke={FACE} strokeWidth={3} />
        <rect x={-36} y={70} width={72} height={50} rx={18} fill={TINTA} stroke={FACE} strokeWidth={4} />
      </g>
    </svg>
  );
};
// componente próprio: o hook dentro da função de H quebrava o filme inteiro («useContext» nulo)
const SteinZeit: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(); return <Stein w={w} h={h} einmal={lin(t, T_EIN, 38.8)} />; };
const pedra = (): Layer[] => [
  H((w, h) => <SteinZeit w={w} h={h} />, SC[0], SC[1], SD, SW, SHh),
  boneco("steinmetz", MX, MY, MD, MH, smR, { sharp: true }),
  H((w, h) => <Faeustel w={w} h={h} />, OMBRO[0], OMBRO[1], MD - 0.005, 900 * MU, 900 * MU),
];
const cam3: Key[] = [
  K(T_S, [C_F[0] + 150, C_F[1]], ZF), K(34.1, C_F, ZF, 0, "o"),
  K(38.15, [C_F[0] + 4, C_F[1] - 3], ZF + 0.05, 0, "l"),        // travada na citação; o canteiro bate o cinzel
  K(38.5, C_C, ZC, 0, "o"), K(T_F1, [C_C[0] + 2, C_C[1] - 2], ZC + 0.05, 0, "l"),   // a pedra: «EINMAL»
];
const s3: Shot = { a: T_S, b: T_F1, fade: 0, hits: [T_IMP], atmos: { poeira: 16, seed: 83 }, cam: cam3, focus: SD,
  layers: [...BGP("friedhof", DF), ...pedra(),
    lente(cam3, 2.0, (t) => <Zitat t={t} de={33.84} ate={38.2} y={360} quelle="HEBRÄER 9,27" amb={36.01} ent={0.13}
      partes={[["Und wie den Menschen gesetzt ist, ", false], ["einmal zu sterben", true], [", darnach aber das Gericht:", false]]} />, { from: 33.84, to: 38.25 }),
    lente(cam3, 2.0, (t) => {
      const p = outC(lin(t, T_S, 34.1));
      return <div style={abs(-40 + 1340 * p, -40, { width: 1300, height: 2000, background: TINTA, borderLeft: `22px solid ${RUBI}` })} />;
    }, { to: 34.12 })] };
const ALVO_P = Wp(540, 1222, SD);
const cam3b: Key[] = mergulho(T_F1, T_F2, [C_C[0] + 2, C_C[1] - 2], ZC + 0.05, ALVO_P, SD, 81);
const SteinSome: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(); return <Stein w={w} h={h} einmal={1} alfa={1 - lin(t, T_F1, T_F1 + 0.067)} />; };
const s3b: Shot = { a: T_F1, b: T_F2, fade: 0, cam: cam3b, focus: SD, layers: [...BGP("friedhof", DF),
  H((w, h) => <SteinSome w={w} h={h} />, SC[0], SC[1], SD, SW, SHh), ...pedra().slice(1)] };

// =====================================================================================================================
// PLANO 4 · wohnzimmer (39,33 → 43,20)
// =====================================================================================================================
const DW = DS.wohnzimmer ?? [40, 18.88, 16.14, 10.53, 6.0];
const C_W4 = Wp(600, 600, DW[1]), ZW4 = 0.6;
const LBD = DW[1] - 0.05, LB = Wp(905, 420, LBD), LBW = px(30, LBD - ZW4), LBH = px(112, LBD - ZW4);
const B0 = tela(LB, LBD, C_W4, ZW4);                                // a lombada na tela, com a câmera parada
const T_SAI = 41.53, T_IMP4 = 42.93;
const cam4: Key[] = [K(T_F2, C_W4, 3.5), K(40.1, C_W4, ZW4, 0, "o"), K(B, [C_W4[0] - 4, C_W4[1] + 3], ZW4 + 0.06, 0, "l")];
// o IRMÃO de pé na sala, à esquerda, inteiro abaixo da legenda: mostra o vale («Gutschein») e olha a estante quando a Bíblia sai
const BRD = DW[3] - 0.03, BRH = px(640, BRD - ZW4), [BRX, BRY] = noMundo(C_W4, ZW4, BRD, 250, 1830);
const brS = pose([
  [0, { expr: "nachdenklich", olhar: [14, -10], cab: 4, be1: 8, bd1: -8 }],
  [40.85, { expr: "skeptisch", bd1: -96, bd2: -10, olhar: [18, 0], cab: 3 }],              // «Gutschein»: mostra o vale
  [41.53, { expr: "ueberrascht", bd1: -10, bd2: -4, be1: 30, be2: 60, olhar: [18, -20], cab: 6 }],   // a Bíblia sai da estante
  [42.45, { expr: "verwirrt", olhar: [16, -18], cab: 2 }],                                    // o pedaço se solta
]);
const Lombada: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", background: TINTA, border: `${w * 0.06}px solid ${FACE}`, position: "relative" }}>
    <div style={{ position: "absolute", left: "30%", top: "22%", width: "40%", height: "30%", background: AMBAR }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: "70%", height: "5%", background: AMBAR }} />
  </div>
);
// a Bíblia sai da estante, voa até perto da lente, abre; a página da direita se desfaz em recortes e o buraco preto enche a lente
const Flug: React.FC<{ t: number }> = ({ t }) => {
  const sl = outC(lin(t, T_SAI, 41.75)), fl = outC(lin(t, 41.75, 42.12)), ab = outC(lin(t, 42.12, 42.34));
  const cx = B0[0] - 80 * sl + (750 - (B0[0] - 80)) * fl, cy = B0[1] + (620 - B0[1]) * fl;
  const w = 34 + (420 - 34) * fl, h = 124 + (560 - 124) * fl;
  const furo = lin(t, T_IMP4, 43.15), fu = Math.pow(furo, 1.7);
  const pagina = (x: number, chave: string) => (
    <div key={chave} style={abs(x, 340, { width: 420, height: 560, background: FOLHA, boxSizing: "border-box", border: `5px solid ${TINTA}`, padding: "30px 30px", overflow: "hidden" })}>
      <div style={{ fontFamily: FRAKTUR, fontSize: 40, color: TINTA, textAlign: "center", lineHeight: 1, marginBottom: 8 }}>{chave === "e" ? "Matthäus" : "Hebräer"}</div>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ height: 10, margin: "19px 0", width: `${88 - (i % 3) * 9}%`, background: TINTA, opacity: 0.38 }} />)}
    </div>
  );
  if (ab <= 0) return (
    <div style={abs(cx - w / 2, cy - h / 2, { width: w, height: h, boxSizing: "border-box", background: TINTA, border: `${Math.max(4, w * 0.02)}px solid ${FACE}`,
      transform: `rotate(${-4 * fl}deg)`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" })}>
      <div style={{ width: w * 0.16, height: w * 0.5, background: AMBAR, position: "relative" }}><div style={abs(-w * 0.17, w * 0.12, { width: w * 0.5, height: w * 0.16, background: AMBAR })} /></div>
      <div style={{ fontFamily: FRAKTUR, color: AMBAR, fontSize: w * 0.17, marginTop: w * 0.08, opacity: fl }}>Bibel</div>
    </div>
  );
  // o pedaço: polígono irregular no meio da página direita (px da página 420 × 560)
  const PEC: V2[] = [[58, 150], [130, 118], [214, 156], [318, 108], [368, 196], [334, 292], [376, 392], [282, 444], [186, 404], [84, 452], [48, 344], [92, 252]];
  const pts = PEC.map(([x, y]) => `${x},${y}`).join(" ");
  const risco = outC(lin(t, 42.36, 42.56)), solta = outC(lin(t, 42.58, 42.9)), vai = lin(t, 42.58, 42.92);
  const CX = 212, CY = 280;
  return (
    <>
      <div style={abs(120 - 14, 340 - 16, { width: 840 + 28, height: 560 + 34, background: TINTA })} />
      <div style={abs(540 - 420 * ab, 340, { width: 420 * ab, height: 560, overflow: "hidden" })}><div style={abs(0, -340, {})}>{pagina(0, "e")}</div></div>
      {pagina(540, "d")}
      <div style={abs(540, 340, { width: 420 * (1 - ab), height: 560, background: TINTA, borderRight: `6px solid ${FACE}`, display: ab < 1 ? "block" : "none" })} />
      <svg width={420} height={560} viewBox="0 0 420 560" style={abs(540, 340, { overflow: "visible" })}>
        {/* o buraco que o pedaço deixa; no impacto ele cresce até encher a lente */}
        {vai > 0 ? <polygon points={pts} fill={TINTA} stroke={FACE} strokeWidth={5} strokeLinejoin="round"
          transform={`translate(${CX} ${CY}) scale(${1 + 15 * fu}) translate(${-CX} ${-CY})`} /> : null}
        {/* o corte tracejado em vermelho, desenhado antes de soltar */}
        {risco > 0 && vai <= 0 ? <polyline points={pts + ` ${PEC[0][0]},${PEC[0][1]}`} fill="none" stroke={RUBI} strokeWidth={8} strokeLinejoin="round"
          pathLength={1} strokeDasharray={`${risco} 1`} /> : null}
      </svg>
      {/* o pedaço solto voa para cima e para a direita, girando */}
      {vai > 0 && vai < 1 ? <div style={abs(540, 340, { width: 420, height: 560, clipPath: `polygon(${PEC.map(([x, y]) => `${x}px ${y}px`).join(", ")})`,
        transform: `translate(${260 * solta}px, ${-520 * solta}px) rotate(${28 * solta}deg) scale(${1 - 0.35 * solta})`, transformOrigin: `${CX}px ${CY}px` })}>
        <div style={abs(0, -340, {})}>{pagina(0, "d2")}</div></div> : null}
      {furo > 0.85 ? <div style={abs(-60, -60, { width: 1200, height: 2040, background: TINTA })} /> : null}
    </>
  );
};
const s4: Shot = { a: T_F2, b: B, fade: 0, hits: [T_IMP4], atmos: { poeira: 14, seed: 84 }, cam: cam4, focus: DW[1],
  layers: [...BGP("wohnzimmer", DW),
    H((w, h) => <Lombada w={w} h={h} />, LB[0], LB[1], LBD, LBW, LBH, { to: T_SAI }),
    boneco("bruder", BRX, BRY, BRD, BRH, brS, { sharp: true, schild: false }),
    // o marfim da pedra desce da lente
    lente(cam4, 4.5, (t) => <div style={abs(-40, -40 + 2100 * outC(lin(t, T_F2 + 0.02, T_F2 + 0.25)), { width: 1160, height: 2000, background: FACE, borderTop: `14px solid ${TINTA}` })} />, { to: T_F2 + 0.27 }),
    // o vale da irmã (verso) no canto, eco do gancho
    lente(cam4, 2.0, (t) => {
      const q = backOut(lin(t, 40.85, 41.07), 2);
      return <div style={abs(610, 1330, { transform: `translate(-50%, -50%) rotate(-6deg) scale(${q})` })}><Gutschein w={340} seite="hinten" riscado={1} /></div>;
    }, { from: 40.85 }),
    lente(cam4, 1.6, (t) => <Flug t={t} />, { from: T_SAI })] };

export const CAP2: Shot[] = [s1, s2, s3, s3b, s4];
