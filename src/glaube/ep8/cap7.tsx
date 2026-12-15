// Küster Konrad ep. 8, capítulo 7 (123,73 → 142,97 s, quadros 3712–4288): a resposta.
// 1. `tempel` (123,73 → 132,73): abre no âmbar chapado (a luz recua); o Konrad sobe uma escada de papel até o pátio do templo.
//    «Origenes»: ele ergue a gravura real de Orígenes (seta vermelha aponta o altar); «Engel»: o ANJO (silhueta de luz, sem
//    rosto) surge junto ao altar do incenso diante do velho SACERDOTE; «Johannes»: João aparece ao lado. A câmera sobe e TRAVA
//    na citação (cartão Lukas 1,17, «im Geist und Kraft des Elia» em âmbar palavra a palavra, o anjo pulsando); IMPACTO 9 em
//    «Kraft» (129,77): o manto de Elias cai do céu nos ombros de João. «Geist und Kraft, nicht Seele.»: perto de João, placa
//    «GEIST UND KRAFT / NICHT SEELE». Uma folha cruza a lente (corte no quadro em que ela cobre tudo).
// 2. `sakristei` (132,73 → 138,37): o Konrad diante do quadro de cortiça; «ER IST ELIA» e «ICH BIN'S NICHT» entram cada um na
//    sua palavra e se juntam no fio vermelho; «Und Elia selbst?»: ele aponta a gravura de Doré presa no quadro e a câmera
//    mergulha nela.
// 3. a gravura de Doré (prova real, `arquivo/elia-dore.jpg`) em duas camadas (céu e carro atrás, Eliseu e o muro na frente):
//    a câmera desce a Eliseu e sobe até Elias; cartão «2. Könige 2,11»; placa «OHNE TOD / KEINE REINKARNATION»; a câmera
//    avança no fogo do carro e o vermelho enche a lente → RUBI chapado em 142,97.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, TINTA, backOut, clamp, lin, mergulho, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo } from "../boneco";
import type { Chave } from "../boneco";
import { Q } from "./comum";

const A = Q[6] / 30, B = Q[7] / 30;               // 123,733 e 142,967
const T_X1 = 3982 / 30;                           // folha na lente: templo → sacristia (pausa 132,71–132,75)
const T_X2 = 4166 / 30;                           // mergulho na gravura de Doré: 138,2 → 138,87 (pausa 138,41–139,07)
const T_HIT = 129.77;                             // IMPACTO 9, fim de «Kraft»

// camada presa à lente: centro na tela (sx, sy), w × h px de tela; d à frente de tudo e sempre > z da câmera + 0,25
const lente = (cam: Key[], d: number, sx: number, sy: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), k = (d - c[3]) / d;
    return { dx: ((c[1] + ((sx - 540) * (d - c[3])) / F) * F) / d, dy: ((c[2] + ((sy - 960) * (d - c[3])) / F) * F) / d, s: k }; },
});
const pop = (t: number, t0: number, s = 2) => (t < t0 ? 0 : 0.6 + 0.4 * backOut((t - t0) / 0.22, s));

// a folha que cruza a lente (a mesma nos dois planos; no corte ela cobre o quadro inteiro)
const Blatt: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const t = useNow(), off = ((t - t0) / (t1 - t0) - 0.5) * 2;
  return (
    <div style={{ width: 1300, height: 2200, transform: `translate(${-off * 1350}px, 0) rotate(-3deg)`, background: FOLHA,
      border: `16px solid ${TINTA}`, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 240, background: TINTA }} />
      {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", left: 60, right: 60, top: 400 + i * 210, height: 6, background: "rgba(17,17,17,.25)" }} />)}
    </div>
  );
};

// ================= 1. o templo (123,73 → 132,73) =================
// chão da frente p4 (d 6) y ≥ 1228; chão p3 (d 10,84) y 955–1227. Gente do altar no p3, pés em yw 350 (pintura y ≈ 975).
const D3 = 10.82, Y3 = 350, HW3 = 438;
const X_PRIESTER = -190, X_ALTAR = 20, X_ENGEL = 200, X_JOH = 470;
const KD = 5.98, KX = -67.5, KY = 650, KHW = 236;          // o Konrad no chão da frente, depois de subir a escada
// enquadramentos: PA o Konrad chega (pés em y 1789); PB o altar (rostos em y ≈ 714, o Konrad embaixo com a gravura);
// PC a citação, travada (anjo e João inteiros embaixo da legenda, cartão em cima); PD perto de João (rosto em y ≈ 1300)
const PA: V2 = [KX, 237], ZA = 1, PB: V2 = [101.8, 237], ZB = 1, PC: V2 = [335, -322], ZC = 3, PD: V2 = [470, -192], ZD = 5.34;
const CAM1: Key[] = [
  K(A, [-50, 380], 2.0),                          // abre com o Konrad já do peito para cima acima do degrau de cima
  K(124.35, PA, ZA, 0, "o"), K(125.35, PA, ZA + 0.02, 0, "l"),
  K(125.85, PB, ZB, 0, "o"), K(127.41, PB, ZB + 0.03, 0, "l"),
  K(127.95, PC, ZC, 0, "o"), K(130.55, PC, ZC, 0, "l"),
  K(131.0, PD, ZD, 0, "o"), K(T_X1, PD, ZD + 0.06, 0, "l"),
];

// a luz âmbar que recua no primeiro terço de segundo (a costura com o cap. 6)
const Luz: React.FC = () => {
  const t = useNow(), o = 1 - outC(lin(t, A + 0.1, A + 0.33));
  return <div style={{ width: 1400, height: 2300, opacity: o, background: `radial-gradient(circle at 50% 50%, ${AMBAR} 55%, rgba(247,201,72,.9) 75%, rgba(247,201,72,.75) 100%)` }} />;
};

// escada de papel (degraus pretos com a quina marfim) por onde o Konrad sobe do pé do quadro
const Escada: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 380 200" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
    {[0, 1, 2, 3].map((i) => {
      const y = i * 50, ins = (3 - i) * 22;
      return <g key={i}>
        <rect x={ins} y={y} width={380 - 2 * ins} height={52} fill={TINTA} />
        <line x1={ins} y1={y + 3} x2={380 - ins} y2={y + 3} stroke={FACE} strokeWidth={6} />
      </g>;
    })}
  </svg>
);

// a gravura real de Orígenes num quadro de papel, com o nome em cima; a seta vermelha aponta o altar
const Gravura: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), k = pop(t, t0);
  return (
    <div style={{ width: w, height: h, transform: `scale(${k}) rotate(-4deg)`, boxSizing: "border-box", background: TINTA, padding: 10,
      display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: 40, lineHeight: 1, color: AMBAR, margin: "2px 0 8px" }}>ORIGENES</div>
      <Img src={staticFile("glaube/arquivo/origenes-thevet.jpg")} maxRetries={10} style={{ width: w - 20, flex: 1, objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
    </div>
  );
};
const Seta: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), p = outC(lin(t, t0, t0 + 0.2));
  return (
    <svg width={w} height={h} viewBox="0 0 160 200" style={{ display: "block", overflow: "visible", opacity: p > 0 ? 1 : 0 }}>
      <g transform={`translate(20 190) scale(${p}) translate(-20 -190)`}>
        <path d="M 20 190 L 118 52" stroke={TINTA} strokeWidth={30} strokeLinecap="round" />
        <path d="M 20 190 L 118 52" stroke={RUBI} strokeWidth={18} strokeLinecap="round" />
        <path d="M 150 8 L 86 40 L 138 78 Z" fill={RUBI} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

// o altar do incenso: caixa de ouro (âmbar) com quatro chifres, brasas e fumaça que sobe
const Altar: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <svg width={w} height={h} viewBox="-75 -230 150 230" style={{ display: "block", overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const ph = ((t * 0.55 + i / 3) % 1), y = -120 - ph * 220, x = Math.sin(t * 2 + i * 2.1) * 18 + (i - 1) * 14;
        return <ellipse key={i} cx={x} cy={y} rx={16 + ph * 26} ry={12 + ph * 16} fill={FACE} opacity={0.55 * (1 - ph)} />;
      })}
      <rect x={-62} y={-118} width={124} height={14} fill={TINTA} />
      {[-58, 58].map((x) => <path key={x} d={`M ${x - 9} -116 L ${x} -138 L ${x + 9} -116 Z`} fill={AMBAR} stroke={TINTA} strokeWidth={5} />)}
      <ellipse cx={0} cy={-112} rx={40} ry={8} fill={RUBI} opacity={0.7 + 0.3 * Math.sin(t * 9)} />
      <rect x={-55} y={-104} width={110} height={104} fill={AMBAR} stroke={TINTA} strokeWidth={7} />
      <rect x={-40} y={-86} width={80} height={66} fill="none" stroke={TINTA} strokeWidth={4} />
      <rect x={-64} y={-8} width={128} height={10} fill={TINTA} />
    </svg>
  );
};

// o anjo: silhueta de luz SEM rosto (cabeça, túnica e asas, tudo em luz); surge num clarão em «Engel» e pulsa ao falar
const T_ENGEL = 126.17;
const Engel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = t < T_ENGEL ? 0 : 0.55 + 0.45 * backOut((t - T_ENGEL) / 0.2, 1.5);
  const fala = t > 127.41 && t < 130.51 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 9)) : 0;
  const clarao = 1 - clamp((t - T_ENGEL) / 0.35);
  return (
    <svg width={w} height={h} viewBox="-200 -560 400 560" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id="c7eh" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="rgba(255,248,225,.95)" /><stop offset="0.5" stopColor="rgba(247,201,72,.55)" /><stop offset="1" stopColor="rgba(247,201,72,0)" /></radialGradient>
        <linearGradient id="c7ek" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={FOLHA} /><stop offset="1" stopColor={AMBAR} /></linearGradient>
      </defs>
      <g transform={`translate(0 -280) scale(${k}) translate(0 280)`}>
        <ellipse cx={0} cy={-300} rx={230 + 30 * fala + 160 * clarao} ry={330 + 30 * fala + 160 * clarao} fill="url(#c7eh)" />
        <path d="M -30 -400 C -120 -470 -190 -420 -196 -330 C -150 -360 -110 -330 -40 -300 Z" fill="url(#c7ek)" stroke={AMBAR} strokeWidth={6} />
        <path d="M 30 -400 C 120 -470 190 -420 196 -330 C 150 -360 110 -330 40 -300 Z" fill="url(#c7ek)" stroke={AMBAR} strokeWidth={6} />
        <path d="M -48 -400 L 48 -400 L 96 0 L -96 0 Z" fill="url(#c7ek)" stroke={AMBAR} strokeWidth={6} />
        <circle cx={0} cy={-450} r={50} fill={FOLHA} stroke={AMBAR} strokeWidth={8} />
        <ellipse cx={0} cy={-512} rx={50} ry={11} fill="none" stroke={AMBAR} strokeWidth={8} />
        {fala > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M ${70 + i * 30} -500 q 22 50 0 100`} fill="none" stroke={FOLHA} strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 9 - i))} />) : null}
      </g>
    </svg>
  );
};

// o manto de Elias: cai do céu e pousa nos ombros de João no fim de «Kraft»
const Mantel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="-110 -40 220 200" style={{ display: "block", overflow: "visible" }}>
    <path d="M -60 -20 Q 0 -40 60 -20 L 100 150 Q 50 130 0 152 Q -50 130 -100 150 Z" fill={RUBI} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -45 -12 Q 0 30 45 -12" fill="none" stroke={TINTA} strokeWidth={7} />
    <path d="M -55 20 L -75 140 M 55 20 L 75 140" stroke={TINTA} strokeWidth={4} opacity={0.5} />
  </svg>
);
const T_MAN0 = 129.42;
const queda = (t: number) => { const u = clamp((t - T_MAN0) / (T_HIT - T_MAN0)); return { dy: (-1500 * (1 - u * u) * F) / D3, rot: 14 * (1 - u) * Math.sin(u * 7) }; };

// o cartão da citação (Lutherbibel 1912), âmbar palavra a palavra
const LK: [string, number][] = [["im", 128.11], ["Geist", 128.67], ["und", 129.11], ["Kraft", 129.19], ["des", 129.77], ["Elia.“", 130.19]];
const Lukas: React.FC = () => {
  const t = useNow(), k = pop(t, 127.41, 1.6), sai = outC(lin(t, 130.55, 130.8));
  const w = (s: string, t0: number) => {
    const p = outC(lin(t, t0 - 0.02, t0 + 0.14));
    return <span key={s} style={{ position: "relative", padding: "0 5px" }}>
      <span style={{ position: "absolute", left: 0, bottom: 8, height: "48%", width: `${p * 100}%`, background: AMBAR, opacity: 0.9 }} />
      <span style={{ position: "relative" }}>{s}</span>
    </span>;
  };
  return (
    <div style={{ width: 860, height: 520, transform: `translateY(${-sai * 1500}px) scale(${k})`, boxSizing: "border-box", background: FOLHA,
      border: `8px solid ${TINTA}`, boxShadow: "0 16px 0 rgba(0,0,0,.45)", position: "relative", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", color: TINTA, fontFamily: FRAKTUR, paddingBottom: 60 }}>
      <div style={{ position: "absolute", left: 16, right: 16, top: 14, bottom: 14, border: `3px solid ${RUBI}` }} />
      <div style={{ fontSize: 54, lineHeight: 1.2 }}>„Und er wird vor ihm her gehen</div>
      <div style={{ fontSize: 84, lineHeight: 1.18, whiteSpace: "nowrap" }}>{LK.slice(0, 4).map(([s, t0]) => w(s, t0))}</div>
      <div style={{ fontSize: 84, lineHeight: 1.18, whiteSpace: "nowrap" }}>{LK.slice(4).map(([s, t0]) => w(s, t0))}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: "Anton", fontSize: 44, lineHeight: 1, color: FACE, background: RUBI, padding: "8px 28px", letterSpacing: 2 }}>LUKAS 1,17 · LUTHERBIBEL 1912</div>
      </div>
    </div>
  );
};
// placa «GEIST UND KRAFT» / «NICHT SEELE» (conserto 0: o «≠» saía «=» na Anton e lia-se o contrário da tese)
const Ungleich: React.FC = () => {
  const t = useNow(), sai = outC(lin(t, 132.45, 132.62));
  return (
    <div style={{ width: 1000, height: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: 1 - sai }}>
      {t >= 130.75 ? <div style={{ ...PLACA, fontSize: 92, whiteSpace: "nowrap", transform: `scale(${pop(t, 130.75)}) rotate(-2deg)` }}>GEIST UND KRAFT</div> : null}
      {t >= 131.71 ? <div style={{ ...PLACA, fontSize: 92, whiteSpace: "nowrap", transform: `scale(${pop(t, 131.71)}) rotate(2deg)` }}>
        NICHT <span style={{ color: RUBI }}>SEELE</span></div> : null}
    </div>
  );
};

const konS1: Chave[] = [
  [0, { expr: "wissend", boca: "fala", olhar: [0, -12] }],
  ...andar(123.73, 1.06),
  [124.83, { expr: "aha", olhar: [0, 0] }], ...pulo(124.83, 18),
  [125.35, { expr: "wissend", bd1: -95, bd2: -35, olhar: [12, -6] }],                 // «Origenes»: ergue a gravura
  [125.89, { olhar: [16, -16], cab: 6 }],                                              // «zeigt»
  [126.45, { expr: "ehrfuerchtig", be1: 40, be2: 20 }],                                // «Engel»
  [126.77, { olhar: [20, -12], be1: 6, be2: 4 }],                                      // «Johannes»
  [127.2, { expr: "wissend" }],
];
const priS: Chave[] = [
  [0, { expr: "nachdenklich", olhar: [16, -2], bd1: -62, bd2: -48 }],
  [126.45, { expr: "ueberrascht", olhar: [18, -10], bd1: -6, bd2: -4, be1: 50, be2: 40, cab: 6 }], ...pulo(126.45, 24),
  [127.1, { expr: "ehrfuerchtig" }],
];
const johS: Chave[] = [
  [0, { expr: "ehrfuerchtig", olhar: [-14, -8] }], ...pulo(126.6, 26),
  [128.67, { olhar: [-6, -18] }],                                                      // «Geist»: olha para cima
  [T_HIT, { expr: "ueberrascht", be1: 40, be2: 30, bd1: -40, bd2: -30, olhar: [0, -6] }], ...pulo(T_HIT, 20),
  [130.75, { expr: "ehrfuerchtig", bd1: 25, bd2: 125, be1: 6, be2: 4, olhar: [0, 0] }], // «Geist und Kraft»: a mão no peito
  [131.75, { cab: -8 }, 0.12], [131.93, { cab: 8 }, 0.12], [132.11, { cab: 0 }, 0.15], // «nicht Seele»
];

const D_GRAV = 5.9, GRAV: V2 = [78.3, 472.2];
const L1: Layer[] = [
  ...BGP("tempel"),
  H((w, h) => <Altar w={w} h={h} />, X_ALTAR, Y3 - 115, D3 + 0.01, 150, 230),
  boneco("priester", X_PRIESTER, Y3, D3, HW3, pose(priS), { sharp: true }),
  H((w, h) => <Engel w={w} h={h} />, X_ENGEL, Y3 - 280, D3 - 0.02, 400, 560, { from: T_ENGEL }),
  boneco("johannes", X_JOH, Y3, D3 - 0.01, HW3, pose(johS), { sharp: true, from: 126.6 }),
  H((w, h) => <Mantel w={w} h={h} />, X_JOH, 165, D3 - 0.03, 210, 190, { from: T_MAN0, mv: queda }),
  H((w, h) => <Escada w={w} h={h} />, -57.6, 700, 5.95, 188, 99, { to: 125.8 }),
  boneco("konrad", KX, KY, KD, KHW, pose(konS1), { sharp: true, caminho: (t) => {
    const u = clamp((t - 123.73) / 1.06); return { x: -45 + (KX + 45) * u, y: 790 + (KY - 790) * u };
  } }),
  H((w, h) => <Gravura w={w} h={h} t0={125.35} />, GRAV[0], GRAV[1], D_GRAV, 117.6, 147, { from: 125.35, to: 127.9 }),
  H((w, h) => <Seta w={w} h={h} t0={125.89} />, 131.2, 354.6, D_GRAV - 0.01, 78.4, 98, { from: 125.89, to: 127.9 }),
  lente(CAM1, 5.6, 540, 610, 860, 520, <Lukas />, { from: 127.41, to: 130.85 }),
  lente(CAM1, 5.7, 540, 520, 1000, 320, <Ungleich />, { from: 130.7, to: 132.65 }),
  lente(CAM1, 5.65, 540, 960, 1400, 2300, <Luz />, { to: A + 0.4 }),
  lente(CAM1, 5.75, 540, 960, 1300, 2200, <Blatt t0={132.45} t1={2 * T_X1 - 132.45} />, { from: 132.45 }),
];
const s1: Shot = { a: A, b: T_X1, fade: 0, cam: CAM1, focus: 10.8, hits: [T_HIT], layers: L1, atmos: { poeira: 14, seed: 71 } };

// ================= 2. a sacristia (132,73 → 138,37) =================
// quadro de cortiça na fatia p1 (d 38,72), pintura x 230–520, y 145–465; chão p3 (d 17,49) y 1072–1231.
const KD2 = 17.47, KX2 = -497, KY2 = 1124.6, KHW2 = 1019;   // o Konrad no chão p3 (pintura x 330, y 1180)
const PE: V2 = [-420, -350], ZE = 0.5, PF: V2 = [-380, -350], ZF = 1.0;
const D_Z = 14, Z1: V2 = [-757.5, -674], Z2: V2 = [-82.5, -593], ZW = 594, ZH = 364.5;   // os dois bilhetes (440 × 270 px no 1º pouso)
const D_DORE = 38.6, DORE: V2 = [-826.3, -2822.6], DORE_HP = 180;                        // a gravura de Doré presa no quadro (pintura 375, 300)
const CAM2: Key[] = [
  K(T_X1, [-420, -330], 0.7),
  K(133.2, PE, ZE, 0, "o"), K(135.55, PE, ZE + 0.02, 0, "l"),
  K(136.0, PF, ZF, 0, "o"),
  ...mergulho(138.2, T_X2, PF, ZF + 0.03, DORE, D_DORE, DORE_HP),
];
const T_Z1 = 134.71, T_Z2 = 136.61, T_FIO = 137.19;
const junta = (s: number) => (t: number) => ({ dx: (s * 40 * outC(lin(t, T_FIO, T_FIO + 0.25))) });
const Zettel: React.FC<{ w: number; h: number; l1: string; l2: string; t0: number; rot: number; cor?: string }> = ({ w, h, l1, l2, t0, rot, cor = TINTA }) => {
  const t = useNow(), k = pop(t, t0) * (1 - outC(lin(t, 138.0, 138.2)));
  return (
    <div style={{ width: w, height: h, transform: `scale(${k}) rotate(${rot}deg)`, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `8px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 14px 0 rgba(0,0,0,.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Anton", lineHeight: 1.04, color: cor }}>
        <div style={{ fontSize: h * 0.3, whiteSpace: "nowrap" }}>{l1}</div>
        <div style={{ fontSize: h * 0.36, whiteSpace: "nowrap" }}>{l2}</div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: -h * 0.06, width: h * 0.12, height: h * 0.12, marginLeft: -h * 0.06, borderRadius: "50%", background: RUBI, border: `5px solid ${TINTA}` }} />
    </div>
  );
};
// o fio vermelho entre os dois alfinetes: entra frouxo com o 2º bilhete e estica quando os bilhetes se juntam
const Fio: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), j = outC(lin(t, T_FIO, T_FIO + 0.25)), p = outC(lin(t, T_Z2, T_Z2 + 0.3));
  const x0 = w * 0.04 + j * 40, x1 = w * 0.96 - j * 40, y0 = h * 0.3, y1 = h * 0.67, sag = h * 0.45 * (1 - j) + h * 0.06;
  const d = `M ${x0} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag} ${x1} ${y1}`;
  return (
    <svg width={w} height={h} style={{ display: "block", overflow: "visible", opacity: 1 - lin(t, 138.0, 138.2) }}>
      <path d={d} fill="none" stroke={TINTA} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      <path d={d} fill="none" stroke={RUBI} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
    </svg>
  );
};
const konS2: Chave[] = [
  [0, { expr: "wissend", boca: "fala", olhar: [0, -14], bd1: -80, bd2: -10, be1: 80, be2: 10 }],   // «So passt beides»: os dois pratos
  [133.39, { bd1: -95, be1: 65 }, 0.3], [133.7, { bd1: -70, be1: 90 }, 0.3],
  [134.39, { expr: "aha", be1: 140, be2: 10, bd1: -6, bd2: -4, olhar: [-14, -18], cab: -5 }], ...pulo(134.39, 18),  // «Er ist Elia»
  [135.49, { expr: "wissend", be1: 6, be2: 4, olhar: [0, -8], cab: 0 }],
  [136.01, { expr: "nachdenklich", bd1: -140, bd2: -10, olhar: [14, -18], cab: 5 }],                           // «Ich bin's nicht»
  [136.95, { cab: -6 }, 0.1], [137.07, { cab: 6 }, 0.1],
  [T_FIO, { expr: "aha", bd1: -150, be1: 150, bd2: -8, be2: 8, cab: 0, olhar: [0, -16] }], ...pulo(T_FIO, 20), // os bilhetes se juntam
  [137.68, { expr: "nachdenklich", bd1: -6, bd2: -4, be1: 150, be2: -15, olhar: [-10, -22], cab: -4 }],          // «Und Elia selbst?»
];
const L2: Layer[] = [
  ...BGP("sakristei"),
  H((w, h) => <div style={{ width: w, height: h, background: TINTA, boxShadow: "0 6px 0 rgba(0,0,0,.4)" }} />, DORE[0], DORE[1], D_DORE + 0.02, (160 * D_DORE) / F, (200 * D_DORE) / F),
  { src: "arquivo/elia-dore.jpg", x: (DORE[0] * F) / D_DORE, y: (DORE[1] * F) / D_DORE, h: DORE_HP, d: D_DORE, sharp: true },
  H((w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: RUBI, border: `3px solid ${TINTA}`, boxSizing: "border-box" }} />,
    DORE[0], DORE[1] - (92 * D_DORE) / F, D_DORE - 0.02, (18 * D_DORE) / F, (18 * D_DORE) / F),
  boneco("konrad", KX2, KY2, KD2, KHW2, pose(konS2), { sharp: true }),
  H((w, h) => <Fio w={w} h={h} />, (Z1[0] + Z2[0]) / 2, -810, D_Z + 0.02, Z2[0] - Z1[0] + 40, 200, { from: T_Z2, to: 138.22 }),
  H((w, h) => <Zettel w={w} h={h} l1="ER IST" l2="ELIA" t0={T_Z1} rot={-4} />, Z1[0], Z1[1], D_Z, ZW, ZH, { from: T_Z1, to: 138.22, mv: junta(1) }),
  H((w, h) => <Zettel w={w} h={h} l1="ICH BIN'S" l2="NICHT" t0={T_Z2} rot={4} cor={RUBI} />, Z2[0], Z2[1], D_Z - 0.01, ZW, ZH, { from: T_Z2, to: 138.22, mv: junta(-1) }),
  lente(CAM2, 5.75, 540, 960, 1300, 2200, <Blatt t0={132.45} t1={2 * T_X1 - 132.45} />, { to: 133.05 }),
];
const s2: Shot = { a: T_X1, b: T_X2, fade: 0, cam: CAM2, focus: (t) => (t < 138.2 ? 17.5 : D_DORE), layers: L2, atmos: { poeira: 10, seed: 72 } };

// ================= 3. a gravura de Doré em camadas (138,37 → 142,97) =================
// imagem 1886 × 2400 px; no corte (câmera [0, 0], z 0) ela tem 2400 px de altura, igual à miniatura que encheu o quadro.
// Fundo (céu, carro, Elias) em d 11; frente (Eliseu, degraus e o pé do muro) em d 8, borda de cima esfumada nas nuvens.
const DA = 11, DB = 8, IW = 1886, IH = 2400;
const im = (px: number, py: number, d: number): V2 => [((px - IW / 2) * d) / F, ((py - IH / 2) * d) / F];
const ELISEU = im(720, 1646, DB), ELIAS = im(1200, 411, DA), FOGO0 = im(994, 857, DA);
const LIFT = 130, T_SOBE = 140.3, T_SOBE1 = 142.6;                               // o fundo (céu, carro, Elias) sobe 130 un. de mundo
const lift = (t: number) => { const u = clamp((t - T_SOBE) / (T_SOBE1 - T_SOBE)); return LIFT * (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); };
const FOGO: V2 = [FOGO0[0], FOGO0[1] - lift(Q[7] / 30)];
const PG: V2 = [ELISEU[0] + 40 * 0.65, ELISEU[1] - 440 * 0.65], ZG = 1.5;          // Eliseu em (500, 1400)
const PH_: V2 = [ELIAS[0] + 160 * 0.9, ELIAS[1] + 400 * 0.9], ZH_ = 2;              // Elias em (380, 560), cavalos à direita
const CAM3: Key[] = [
  K(T_X2 - 1 / 30, [0, 0], 0), K(T_X2, [0, 0], 0, 0, "l"),
  K(139.3, PG, ZG, 0, "o"), K(139.9, PG, ZG + 0.03, 0, "l"),
  K(140.45, PH_, ZH_, 0, "o"), K(142.45, [PH_[0], PH_[1] + 8], ZH_ + 0.05, 0, "l"),
  K(B, FOGO, 7, 0, "i"),
];
const Frente: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, clipPath: "polygon(25.5% 50%, 100% 50%, 100% 100%, 0% 100%, 0% 72%, 25.5% 72%)",
    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, #000 62%)", maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, #000 62%)" }}>
    <Img src={staticFile("glaube/arquivo/elia-dore.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
  </div>
);
const Koenige: React.FC = () => {
  const t = useNow(), k = pop(t, 139.95, 1.6), sai = outC(lin(t, 141.4, 141.58));
  return (
    <div style={{ width: 900, height: 300, transform: `translateY(${sai * 1200}px) scale(${k})`, boxSizing: "border-box", background: FOLHA, border: `8px solid ${TINTA}`,
      boxShadow: "0 14px 0 rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA }}>
      <div style={{ fontFamily: FRAKTUR, fontSize: 64, lineHeight: 1.15 }}>„… und Elia fuhr also</div>
      <div style={{ fontFamily: FRAKTUR, fontSize: 64, lineHeight: 1.15 }}>im <span style={{ background: AMBAR, padding: "0 6px" }}>Wetter</span> gen Himmel.“</div>
      <div style={{ fontFamily: "Anton", fontSize: 40, lineHeight: 1, color: FACE, background: RUBI, padding: "6px 24px", marginTop: 12, letterSpacing: 2 }}>2. KÖNIGE 2,11</div>
    </div>
  );
};
const Credito: React.FC = () => (
  <div style={{ width: 560, height: 70, display: "flex", justifyContent: "center", alignItems: "center" }}>
    <div style={{ fontFamily: "Anton", fontSize: 38, lineHeight: 1, color: FACE, background: TINTA, padding: "8px 20px", letterSpacing: 1 }}>ELIA · GUSTAVE DORÉ, 1866</div>
  </div>
);
const OhneTod: React.FC = () => {
  const t = useNow(), sai = clamp((t - 142.8) / 0.06);
  return (
    <div style={{ width: 1000, height: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `scale(${1 - sai})` }}>
      {t >= 141.6 ? <div style={{ ...PLACA, fontSize: 88, whiteSpace: "nowrap", transform: `scale(${pop(t, 141.6)}) rotate(-2deg)` }}>OHNE TOD</div> : null}
      {t >= 141.81 ? <div style={{ ...PLACA, fontSize: 80, whiteSpace: "nowrap", color: RUBI, transform: `scale(${pop(t, 141.81)}) rotate(1.5deg)` }}>KEINE REINKARNATION</div> : null}
    </div>
  );
};
// o vermelho do fogo do carro enche a lente (chapado nos últimos 0,12 s; o cap. 8 abre no mesmo RUBI)
const Rubi: React.FC = () => {
  const t = useNow(), r = outC(lin(t, 142.5, 142.85));
  const bg = r >= 1 ? RUBI : `radial-gradient(circle at 50% 50%, ${RUBI} ${r * 75}%, rgba(142,27,27,${0.6 * r}) ${r * 75 + 18}%, rgba(142,27,27,0) ${r * 75 + 30}%)`;
  return <div style={{ width: 1400, height: 2300, background: bg }} />;
};
// o vento do «Sturm»: rajadas de traço marfim que cruzam o quadro na diagonal, mais fortes em «Sturm» (140,17–140,33)
const Sturm: React.FC = () => {
  const t = useNow(), f = 0.35 + 0.45 * clamp(1 - Math.abs(t - 140.3) / 0.9), sai = 1 - clamp((t - 142.35) / 0.2);
  return (
    <svg width={1080} height={1920} style={{ display: "block", overflow: "visible", opacity: f * sai }}>
      {Array.from({ length: 9 }, (_, i) => {
        const ph = (t * 0.7 + i * 0.29) % 1, y = 200 + ((i * 397) % 1500), x = -500 + ph * 2100, L = 260 + (i % 3) * 120;
        return <path key={i} d={`M ${x} ${y} q ${L / 2} ${-40 - (i % 2) * 30} ${L} ${-110}`} fill="none" stroke={FACE} strokeWidth={6 + (i % 3) * 3}
          strokeLinecap="round" opacity={Math.sin(Math.PI * ph)} />;
      })}
    </svg>
  );
};
const L3: Layer[] = [
  { src: "arquivo/elia-dore.jpg", x: 0, y: 0, h: IH, d: DA, cover: IW / IH, sharp: true, mv: (t) => ({ dy: (-lift(t) * F) / DA }) },
  H((w, h) => <Frente w={w} h={h} />, 0, 0, DB, (IW * DB) / F, (IH * DB) / F),
  lente(CAM3, 8.8, 540, 960, 1080, 1920, <Sturm />, { from: 139.0, to: 142.6 }),
  lente(CAM3, 6.5, 540, 1320, 900, 300, <Koenige />, { from: 139.95, to: 141.6 }),
  lente(CAM3, 9, 540, 230, 560, 70, <Credito />, { from: 140.3, to: 142.45 }),
  lente(CAM3, 9, 540, 1320, 1000, 300, <OhneTod />, { from: 141.6 }),
  lente(CAM3, 8.9, 540, 960, 1400, 2300, <Rubi />, { from: 142.5 }),
];
const s3: Shot = { a: T_X2, b: B, fade: 0, cam: CAM3, focus: DA, layers: L3 };

export const CAP7: Shot[] = [s1, s2, s3];
