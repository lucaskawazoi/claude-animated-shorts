// Küster Konrad ep. 8, capítulo 3 (quadros 1296–1939, 43,20 → 64,67 s): os números → o espelho → a cortiça.
// S1 studio    43,20 → 54,33  preto chapado; a luz acende; o mapa da Alemanha desenrola com quatro bonecos, a quarta acende âmbar
//                             («Vierte»), seta circular «immer wieder»; chicote: a página real do Pew perto da lente e o recorte
//                             da tabela (≥ 96 % da largura), o Konrad embaixo; dois pilares sobem «29 %» (impacto 51,35) × «21 %»;
//                             as duas metades do espelho fecham a lente como portas
// S2 sakristei 54,33 → 64,67  quadro dividido: lápide «EINMAL» × banco de igreja que acende e apaga, a IRMÃ acende em «Schwester»;
//                             as metades voam para a cortiça; o Konrad prende o vale (verso), o fio vai a «JA» e a «?»;
//                             «Spur.» a câmera entra no fio → RUBI chapado
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { Boneco, andar, boneco, pose, rosto, vem } from "../boneco";
import type { Rig } from "../boneco";
import { Gutschein, Q } from "./comum";

const A = Q[2] / 30, B = Q[3] / 30, TS = 1630 / 30;                       // 43,20 · 64,667 · 54,333 (o espelho fecha a lente)
const px = (tela: number, d: number) => (tela * d) / F;
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
const mundo = (c: V2, d: number, z: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const tela = (c: V2, z: number, w: V2, d: number): V2 => [540 + ((w[0] - c[0]) * F) / (d - z), 960 + ((w[1] - c[1]) * F) / (d - z)];
type Pos = { sx: number; sy: number; k?: number; rot?: number; o?: number };
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Pos, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], s = F / dist, p = at(t);
    return { dx: (((p.sx - 540) / s + c[1]) * F) / d, dy: (((p.sy - 960) / s + c[2]) * F) / d, s: ((p.k ?? 1) * dist) / d, rot: p.rot, o: p.o };
  },
});
const cheio = (cor: string, w = 1400, h = 2300) => <div style={{ width: w, height: h, background: cor }} />;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
// boneco dentro de uma peça HTML (mapa, metade do espelho): pés em (x, y) px da peça, altura hh px
const Fig: React.FC<{ fig: string; x: number; y: number; hh: number; rig: (t: number) => Rig; filtro?: string }> = ({ fig, x, y, hh, rig, filtro }) => {
  const u = hh / 627;
  return <div style={{ position: "absolute", left: x - 300 * u, top: y - 699 * u, width: 600 * u, height: 760 * u, filter: filtro }}>
    <Boneco figur={fig} rig={rig} schild={false} sombra={false} /></div>;
};
const Placa: React.FC<{ txt: string; at: number; size: number; cor?: string; fundo?: string }> = ({ txt, at, size, cor = TINTA, fundo = FACE }) => {
  const t = useNow(), p = t < at ? 0 : 0.55 + 0.45 * backOut((t - at) / 0.22, 2);
  return p > 0 ? <div style={{ ...PLACA, fontSize: size, color: cor, background: fundo, whiteSpace: "nowrap", transform: `scale(${p})` }}>{txt}</div> : null;
};

// =====================================================================================================================
// S1 studio: o mapa, a prova do Pew, os pilares
// =====================================================================================================================
const DST = DS.studio ?? [40, 40, 25.58, 11.84, 6];
const DNT = 6.5;                                                          // camadas presas à lente (a câmera fica em z ≤ 6)

// ---------- o mapa de papel (contorno real: pontos lon/lat do ep. 4, cap. 5) com quatro bonecos ----------
const MAPW = 880, MAPH = 1180;
const mp = ([lon, lat]: V2): V2 => { const x = 20 + (lon - 5.8) * 0.63 * 144, y = 30 + (55.0 - lat) * 144; return [440 + (x - 440) * 0.84, 560 + (y - 590) * 0.84]; };
const ring = (pts: V2[]) => "M" + pts.map((p) => mp(p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const LAND = ring([[7.2,53.25],[7.1,53.6],[8.1,53.7],[8.5,53.6],[8.7,53.87],[9.0,53.85],[8.85,54.1],[8.6,54.3],[9.0,54.5],[8.7,54.9],[9.4,54.8],[9.9,54.8],[10.0,54.45],[10.9,54.35],[10.85,53.95],[11.45,53.95],[12.1,54.15],[12.5,54.45],[13.1,54.3],[13.6,54.6],[14.2,53.92],[14.4,53.3],[14.15,52.85],[14.6,52.45],[14.75,51.7],[15.03,51.25],[14.8,50.87],[14.3,51.0],[13.5,50.7],[12.95,50.4],[12.1,50.3],[12.2,50.1],[12.5,49.7],[12.8,49.35],[13.4,49.0],[13.83,48.77],[13.45,48.55],[13.0,48.25],[12.9,47.75],[13.0,47.48],[12.2,47.65],[11.1,47.4],[10.45,47.57],[10.2,47.28],[9.6,47.55],[9.0,47.7],[8.6,47.75],[8.0,47.56],[7.6,47.6],[7.6,48.0],[7.8,48.6],[8.2,49.0],[7.5,49.1],[6.75,49.15],[6.36,49.5],[6.1,50.05],[6.3,50.5],[6.0,50.75],[5.9,51.05],[6.2,51.5],[5.95,51.83],[6.8,51.95],[7.05,52.25],[6.7,52.55],[7.05,52.65]]);
const VIERTE = 44.53, ROLA = [43.42, 43.8] as const, ENROLA = [46.5, 46.78] as const;
const MFIG = [
  { fig: "vater", x: 165, olhar: [10, 0] as V2, be1: 8, bd1: -8 },
  { fig: "korintherin", x: 345, olhar: [14, -2] as V2, be1: 20, bd1: -6 },
  { fig: "korinther", x: 525, olhar: [16, 2] as V2, be1: 6, bd1: -22 },
  { fig: "kollegin", x: 705, olhar: [-8, -6] as V2, be1: 10, bd1: -10 },
];
const mRig = (i: number) => (t: number): Rig => {
  const f = MFIG[i];
  if (i === 3) return t < VIERTE ? { expr: "neutral", olhar: f.olhar, be1: f.be1, bd1: f.bd1 }
    : { expr: "ehrfuerchtig", olhar: [-4, -14], cab: -4, be1: 118, be2: 26, bd1: -118, bd2: -26, dy: t < VIERTE + 0.16 ? 30 * Math.sin(((t - VIERTE) / 0.16) * Math.PI) : 0 };
  return t < VIERTE + 0.12 + i * 0.08 ? { expr: "neutral", olhar: f.olhar, be1: f.be1, bd1: f.bd1 } : { expr: "ueberrascht", olhar: [22, -4], cab: 6, be1: f.be1, bd1: f.bd1 };
};
const Seta: React.FC<{ t: number }> = ({ t }) => {
  const p = outC(lin(t, 44.91, 45.15)), rot = (t - 44.91) * 300;
  return p > 0 ? <g transform={`translate(705 950) rotate(${rot}) scale(${p})`}>
    <path d="M 0 -215 A 150 215 0 1 1 -142 -70" fill="none" stroke={RUBI} strokeWidth="20" strokeLinecap="round" />
    <path d="M -172 -110 L -150 -30 L -100 -96 Z" fill={RUBI} stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />
  </g> : null;
};
const Karte: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), s = w / MAPW;
  const u = Math.min(outC(lin(t, ROLA[0], ROLA[1])), 1 - outC(lin(t, ENROLA[0], ENROLA[1])));
  const luz = clamp((t - VIERTE + 0.02) / 0.1);
  const lab = t < 43.72 ? 0 : 0.55 + 0.45 * backOut((t - 43.72) / 0.22, 2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * u, overflow: "hidden" }}>
        <svg viewBox={`0 0 ${MAPW} ${MAPH}`} width={w} height={h} style={{ display: "block", position: "absolute", left: 0, top: 0 }}>
          <rect x={0} y={0} width={MAPW} height={MAPH} fill={FOLHA} stroke={TINTA} strokeWidth={12} />
          <path d={LAND} fill={FACE} stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
          {lab > 0 ? <g transform={`translate(430 470) scale(${lab})`}><text x={0} y={0} textAnchor="middle" fontFamily="Anton" fontSize={82} fill={TINTA}>DEUTSCHLAND</text></g> : null}
          {luz > 0 ? <ellipse cx={705} cy={930} rx={150} ry={230} fill={AMBAR} opacity={0.55 * luz} /> : null}
          <Seta t={t} />
        </svg>
        {MFIG.map((f, i) => <Fig key={i} fig={f.fig} x={f.x * s} y={1145 * s} hh={330 * s} rig={mRig(i)}
          filtro={i === 3 && luz > 0 ? `drop-shadow(0 0 ${10 * s}px ${AMBAR}) drop-shadow(0 0 ${4 * s}px ${AMBAR})` : undefined} />)}
      </div>
      <div style={{ position: "absolute", left: -34 * s, top: -22 * s, width: (MAPW + 68) * s, height: 44 * s, borderRadius: 14 * s, background: TINTA }} />
      <div style={{ position: "absolute", left: -20 * s, top: h * u - 16 * s, width: (MAPW + 40) * s, height: 32 * s, borderRadius: 10 * s, background: TINTA }} />
      {[60, MAPW - 60].map((x) => <div key={x} style={{ position: "absolute", left: x * s - 4, top: -2400, width: 8, height: 2380, background: TINTA }} />)}
    </div>
  );
};
const DMAP = 20, MC: V2 = [0, -700], MWW = 794, MWH = (MWW * MAPH) / MAPW;
const cMap = ponto(MC, DMAP, 6, [540, 565]);

// ---------- o Konrad embaixo da prova do Pew ----------
const DK = DST[3] - 0.02, KP = Wp(700, 1190, DK), KHW = 703;
const KLONGE: V2 = [Wp(1000, 1190, DK)[0], KP[1]];
const fK = rosto(KP[0], KP[1], KHW);
const cP = ponto(fK, DK, 4, [720, 1380]);
const kon1 = pose([
  [0, { expr: "wissend", olhar: [-16, -12], cab: -4, boca: "fala" }], ...andar(46.2, 0.6),
  [46.92, { expr: "aha", be1: 128, be2: 24, olhar: [-18, -18], cab: -6 }],
  [48.28, { expr: "wissend", be1: 70, be2: 40, olhar: [-12, -12] }],
  [49.45, { be1: 6, be2: 4, expr: "nachdenklich", olhar: [18, 0], cab: 4 }], ...andar(49.45, 0.7),
]);
const kCaminho = (t: number) => (t < 49.0 ? vem(46.2, 0.6, KLONGE, KP)(t) : vem(49.45, 0.7, KP, KLONGE)(t));
// a página 32 do topline (o papel) e o recorte da tabela (pixels reais), perto da lente
const PGW = 510, PGH = 660, KOW = 1040, KOH = Math.round((KOW * 622) / 2400);
const Seite = <div style={{ width: PGW, height: PGH, boxSizing: "border-box", border: `6px solid ${TINTA}`, background: "#fff", boxShadow: "0 16px 0 rgba(0,0,0,.45)" }}>
  <Img src={staticFile("glaube/arquivo/pew-2024-p32-seite.png")} maxRetries={10} style={{ width: "100%", height: "100%", display: "block" }} /></div>;
// células do recorte (px da imagem 2400 × 622): «29» (Christian) e «21» (Relig. unaffiliated), coluna «Yes, believe»
const CEL = [{ x0: 1200, x1: 1335, y0: 412, y1: 487, at: 48.05 }, { x0: 1200, x1: 1335, y0: 494, y1: 570, at: 48.3 }];
const Marca: React.FC<{ s: number; ox: number; oy: number; atraso?: number }> = ({ s, ox, oy, atraso = 0 }) => {
  const t = useNow();
  return <>{CEL.map((c, i) => {
    const p = outC(lin(t, c.at + atraso, c.at + atraso + 0.2));
    if (p <= 0) return null;
    const x = (c.x0 - ox) * s, y = (c.y0 - oy) * s, w = (c.x1 - c.x0) * s, h = (c.y1 - c.y0) * s;
    return <React.Fragment key={i}>
      <div style={{ position: "absolute", left: x, top: y, width: w * p, height: h, background: AMBAR, opacity: 0.55, mixBlendMode: "multiply" }} />
      <svg width={w * 1.5} height={h * 1.6} viewBox="-75 -80 150 160" preserveAspectRatio="none" style={{ position: "absolute", left: x - w * 0.25, top: y - h * 0.3, overflow: "visible" }}>
        <ellipse cx={0} cy={0} rx={68} ry={62} fill="none" stroke={RUBI} strokeWidth={9} pathLength={1} strokeDasharray={`${p} 1`} transform="rotate(-8)" vectorEffect="non-scaling-stroke" />
      </svg>
    </React.Fragment>;
  })}</>;
};
const Kompakt = <div style={{ width: KOW, height: KOH + 16, boxSizing: "border-box", border: `8px solid ${TINTA}`, background: "#fff", boxShadow: "0 18px 0 rgba(0,0,0,.5)", position: "relative" }}>
  <Img src={staticFile("glaube/arquivo/pew-2024-religion-kompakt.png")} maxRetries={10} style={{ width: "100%", height: KOH, display: "block" }} />
  <Marca s={(KOW - 16) / 2400} ox={0} oy={0} /></div>;
// a lupa: as duas linhas da Alemanha ampliadas (x 450–1400, y 407–572 da imagem), embaixo do recorte
const LX = 450, LY = 407, LW = 950, LH = 165, LUW = 900, LS = LUW / LW, LUH = Math.round(LH * LS);
const Lupa = <div style={{ width: LUW + 16, height: LUH + 16, boxSizing: "border-box", border: `8px solid ${TINTA}`, background: "#fff", boxShadow: "0 16px 0 rgba(0,0,0,.5)", position: "relative", overflow: "hidden" }}>
  <Img src={staticFile("glaube/arquivo/pew-2024-religion-kompakt.png")} maxRetries={10} style={{ position: "absolute", maxWidth: "none", left: -LX * LS, top: -LY * LS, width: 2400 * LS, height: 622 * LS }} />
  <Marca s={LS} ox={LX} oy={LY} atraso={0.12} /></div>;
const lupaPos = (t: number): Pos => { const p = backOut(lin(t, 48.0, 48.22), 1.4); return { sx: 540 - 1250 * saiPag(t), sy: 860, k: 0.5 + 0.5 * p, o: t < 48.0 ? 0 : 1 }; };
const vaiPag = (t: number) => 1 - outC(lin(t, 46.48, 46.86)), saiPag = (t: number) => Math.pow(lin(t, 49.45, 49.72), 2);
const pagPos = (t: number): Pos => ({ sx: 540 + 1000 * vaiPag(t) - 1150 * saiPag(t), sy: 610, rot: -3 + 2 * outC(lin(t, 46.6, 47.0)) });
const komPos = (t: number): Pos => { const p = backOut(lin(t, 47.72, 47.98), 1.4); return { sx: 540 - 1250 * saiPag(t), sy: 600, k: 0.4 + 0.6 * p, o: t < 47.72 ? 0 : 1 }; };

// ---------- os pilares ----------
const DPL = DST[3] - 0.04, ZQ = 2;
const cQ = ponto(Wp(512, 1010, DPL), DPL, ZQ, [540, 1414]);
const PIL = [
  { sx: 300, alt: 854, sobe: [49.72, 50.4] as const, num: "29 %", esc: [50.73, 51.3] as const, fig: "korintherin", cai: 50.42, lab: "CHRISTEN", labAt: 49.7 },
  { sx: 780, alt: 618, sobe: [52.2, 52.85] as const, num: "21 %", esc: [53.21, 53.75] as const, fig: "vater", cai: 52.87, lab: "OHNE RELIGION", labAt: 52.39 },
];
const PWW = px(300, DPL - ZQ);                                            // largura de mundo (300 px de tela no pouso)
const Pilar: React.FC<{ w: number; h: number; i: number }> = ({ w, h, i }) => {
  const t = useNow(), P = PIL[i], g = outC(lin(t, P.sobe[0], P.sobe[1])), e = clamp((t - P.esc[0]) / (P.esc[1] - P.esc[0])), k = w / 300;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, bottom: 0, width: w, height: h * g, boxSizing: "border-box", background: TINTA, border: `${8 * k}px solid ${FACE}`, borderBottom: "none",
        boxShadow: `inset ${-26 * k}px 0 0 rgba(255,255,255,.07)` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40 * k, textAlign: "center", fontFamily: "Anton", fontSize: 118 * k, lineHeight: 1, color: AMBAR, whiteSpace: "nowrap",
          clipPath: `inset(-20% ${(1 - e) * 100}% -20% -5%)` }}>{P.num}</div>
      </div>
    </div>
  );
};
const pilarLayers = (): Layer[] => PIL.flatMap((P, i) => {
  const base = mundo(cQ, DPL, ZQ, [P.sx, 1414]), hw = px(P.alt, DPL - ZQ), topo = base[1] - hw;
  const lab = mundo(cQ, DPL - 0.03, ZQ, [P.sx, 1300]);
  const queda = (t: number) => topo - px(760, DPL - ZQ) * (1 - outC(lin(t, P.cai, P.cai + 0.2)));
  return [
    H((w, h) => <Pilar w={w} h={h} i={i} />, base[0], base[1] - hw / 2, DPL, PWW, hw, { from: P.sobe[0] - 0.05 }),
    boneco(P.fig, base[0], topo, DPL - 0.01, px(230, DPL - ZQ), pose([[0, { expr: i === 0 ? "aha" : "nachdenklich", olhar: i === 0 ? [6, -10] : [-10, -6], be1: i === 0 ? 30 : 12, bd1: i === 0 ? -30 : -12 }]]),
      { sharp: true, from: P.cai, caminho: (t) => ({ y: queda(t) }) }),
    T(P.lab, lab[0], lab[1], DPL - 0.03, 50, P.labAt, PLACA),
  ];
});

// =====================================================================================================================
// o espelho: duas metades de 540 × 1920 (lápide «EINMAL» | banco que acende e apaga), as mesmas na lente e na cortiça
// =====================================================================================================================
const SW = 540, SH = 1920, VOA = [59.5, 59.95] as const;
const Grab: React.FC = () => {
  const t = useNow(), ein = clamp((t - 55.67) / 0.12), pulso = Math.exp(-Math.max(0, t - 55.7) / 0.5) * ein;
  return (
    <div style={{ width: SW, height: SH, position: "relative", overflow: "hidden", background: TINTA }}>
      <Img src={staticFile("glaube/friedhof.jpg")} maxRetries={10} style={{ position: "absolute", left: -560 * 1.748, top: -260 * 1.748, width: 1024 * 1.748, height: 1536 * 1.748 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(17,17,17,.25), rgba(17,17,17,.55))" }} />
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <path d="M70 1260 L70 600 A200 200 0 0 1 470 600 L470 1260 Z" fill={TINTA} stroke={FACE} strokeOpacity={0.35} strokeWidth={10} />
        <path d="M92 1240 L92 604 A178 178 0 0 1 270 426" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={18} />
        <rect x={250} y={500} width={40} height={190} rx={4} fill={AMBAR} stroke="rgba(0,0,0,.6)" strokeWidth={5} />
        <rect x={198} y={548} width={144} height={38} rx={4} fill={AMBAR} stroke="rgba(0,0,0,.6)" strokeWidth={5} />
        <text x={270} y={900} textAnchor="middle" fontFamily="Anton" fontSize={96} fill={AMBAR} stroke="rgba(0,0,0,.6)" strokeWidth={5} paintOrder="stroke fill"
          opacity={0.55 + 0.45 * ein} style={{ filter: pulso > 0.02 ? `drop-shadow(0 0 ${22 * pulso}px ${AMBAR})` : undefined }}>EINMAL</text>
        <path d="M0 1250 Q 140 1210 270 1232 Q 400 1250 540 1218 L540 1920 L0 1920 Z" fill="rgba(17,17,17,.62)" />
        {[[96, 1560, 1], [446, 1640, 0.85]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-12 -150 h24 v52 h44 v24 h-44 v134 h-24 v-134 h-44 v-24 h44 Z" fill={TINTA} stroke={FACE} strokeOpacity={0.45} strokeWidth={6} strokeLinejoin="round" /></g>)}
        <path d="M200 1800 L200 1690 Q200 1630 270 1630 Q340 1630 340 1690 L340 1800 Z" fill={TINTA} stroke={FACE} strokeOpacity={0.45} strokeWidth={7} />
        <path d="M0 1800 Q 270 1770 540 1800 L540 1920 L0 1920 Z" fill={TINTA} />
        <path d="M0 1250 Q 140 1210 270 1232 Q 400 1250 540 1218" fill="none" stroke={FACE} strokeWidth={14} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}><Placa txt="DIE BIBEL" at={54.86} size={64} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center" }}><Placa txt="HEBRÄER 9,27" at={55.2} size={44} cor={FACE} fundo={TINTA} /></div>
    </div>
  );
};
const BANK = [{ fig: "korinther", x: 112, fase: 0 }, { fig: "schwester", x: 270, fase: -1 }, { fig: "korintherin", x: 428, fase: 0.6 }];
const SCHW = 57.35;
const BANK2 = [{ fig: "korintherin", x: 100, fase: 0.3, cab: -4 }, { fig: "korinther", x: 270, fase: 0.9, cab: 3 }, { fig: "korintherin", x: 440, fase: 0, cab: 5 }];
const aceso = (i: number, t: number) => {
  const b = BANK[i];
  if (b.fase < 0) return t >= SCHW;
  return t >= 56.9 && (t - 56.9 + b.fase) % 1.2 < 0.55;
};
const bRig = (i: number) => (t: number): Rig => {
  const on = aceso(i, t);
  if (i === 1) return t < SCHW ? { expr: "neutral", olhar: [0, 4], be1: 10, bd1: -10 }
    : { expr: t < 58.15 ? "ehrfuerchtig" : "wissend", olhar: [-2, -8], cab: t < 58.15 ? -3 : 4, be1: 40, be2: 90, bd1: -40, bd2: -90 };
  return on ? { expr: "ehrfuerchtig", olhar: [0, -8], cab: i === 0 ? 4 : -4, be1: 40, be2: 90, bd1: -40, bd2: -90 } : { expr: "neutral", olhar: [i === 0 ? 10 : -10, 4], be1: 10, bd1: -10 };
};
const Bank: React.FC = () => {
  const t = useNow(), iw = clamp((t - 58.15) / 0.4), giro = t >= 59.08 ? (t - 59.08) * 420 : 0;
  return (
    <div style={{ width: SW, height: SH, position: "relative", overflow: "hidden", background: TINTA }}>
      <Img src={staticFile("glaube/kirche.jpg")} maxRetries={10} style={{ position: "absolute", left: -600 * 1.748, top: -380 * 1.748, width: 1024 * 1.748, height: 1536 * 1.748 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(17,17,17,.3), rgba(17,17,17,.6))" }} />
      {BANK.map((b, i) => {
        const on = aceso(i, t);
        return <React.Fragment key={i}>
          {on ? <div style={{ position: "absolute", left: b.x - 120, top: 640, width: 240, height: 300, borderRadius: "50%", background: `radial-gradient(ellipse, ${AMBAR} 0%, rgba(247,201,72,.5) 45%, rgba(247,201,72,0) 72%)` }} /> : null}
          <Fig fig={b.fig} x={b.x} y={1135} hh={340} rig={bRig(i)} filtro={on ? `drop-shadow(0 0 8px ${AMBAR})` : "brightness(.55)"} />
        </React.Fragment>;
      })}
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <rect x={-10} y={968} width={560} height={64} fill={TINTA} stroke={FACE} strokeWidth={8} />
        <rect x={-10} y={1032} width={560} height={300} fill={TINTA} />
        {[60, 200, 340, 480].map((x) => <path key={x} d={`M${x} 1060 l 30 0 l 0 230 l -30 0 Z`} fill="none" stroke={FACE} strokeOpacity={0.4} strokeWidth={5} />)}
        <path d="M-10 1332 L550 1332 L550 1920 L-10 1920 Z" fill="rgba(17,17,17,.5)" />
      </svg>
      {BANK2.map((b, i) => {
        const on = t >= 58.15 && (t - 58.15 + b.fase) % 1.2 < 0.55;
        return <React.Fragment key={"b2" + i}>
          {on ? <div style={{ position: "absolute", left: b.x - 120, top: 1330, width: 240, height: 280, borderRadius: "50%", background: `radial-gradient(ellipse, ${AMBAR} 0%, rgba(247,201,72,.45) 45%, rgba(247,201,72,0) 72%)` }} /> : null}
          <Fig fig={b.fig} x={b.x} y={1800} hh={380} rig={() => ({ costas: true, cab: b.cab })}
            filtro={`drop-shadow(0 0 2px ${FACE}) drop-shadow(0 0 2px ${FACE})${on ? ` drop-shadow(0 0 10px ${AMBAR})` : ""}`} />
        </React.Fragment>;
      })}
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <rect x={-10} y={1590} width={560} height={56} fill={TINTA} stroke={FACE} strokeWidth={8} />
        <rect x={-10} y={1646} width={560} height={300} fill={TINTA} />
        {[60, 200, 340, 480].map((x) => <path key={x} d={`M${x} 1672 l 30 0 l 0 200 l -30 0 Z`} fill="none" stroke={FACE} strokeOpacity={0.35} strokeWidth={5} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}><Placa txt="CHRISTEN" at={56.87} size={64} /></div>
      <div style={{ position: "absolute", left: BANK[1].x - 200, width: 400, top: 668, display: "flex", justifyContent: "center" }}><Placa txt="SCHWESTER" at={SCHW} size={40} cor={FACE} fundo={RUBI} /></div>
      {iw > 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 1176, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <svg width={82} height={82} viewBox="-60 -60 120 120" style={{ marginRight: 8, transform: `rotate(${giro}deg)` }}>
          <path d="M 0 -44 A 44 44 0 1 1 -42 -14" fill="none" stroke={AMBAR} strokeWidth={12} strokeLinecap="round" /><path d="M -58 -26 L -40 6 L -22 -30 Z" fill={AMBAR} /></svg>
        <div style={{ fontFamily: "Anton", fontSize: 58, color: FACE, WebkitTextStroke: `9px ${TINTA}`, paintOrder: "stroke fill", whiteSpace: "nowrap", clipPath: `inset(-20% ${(1 - iw) * 100}% -20% -5%)` }}>IMMER WIEDER</div>
      </div> : null}
    </div>
  );
};
// uma metade, desenhada em 540 × 1920 e escalada para a largura w; pin = alfinete de cortiça
const Espelho: React.FC<{ w: number; lado: 0 | 1; pin?: boolean }> = ({ w, lado, pin }) => (
  <div style={{ width: w, height: (w * SH) / SW, position: "relative", overflow: "hidden", boxShadow: pin ? "0 6px 0 rgba(0,0,0,.4)" : undefined }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, transform: `scale(${w / SW})`, transformOrigin: "0 0" }}>
      {lado === 0 ? <Grab /> : <Bank />}
      <div style={{ position: "absolute", inset: 0, border: `${pin ? 22 : 6}px solid ${TINTA}` }} />
      {pin ? <div style={{ position: "absolute", left: SW / 2 - 44, top: 34, width: 88, height: 88, borderRadius: "50%", background: RUBI, border: `14px solid ${TINTA}`, boxSizing: "border-box" }} /> : null}
    </div>
  </div>
);
// na lente: as portas fecham em S1 (53,93 → 54,30); em S2 ficam (com os 3 % do impacto de S1) e voam para a cortiça
const portas = (cam: Key[], fim: (lado: 0 | 1, t: number) => Pos, extra: Partial<Layer>): Layer[] => ([0, 1] as const).map((lado) =>
  naTela(cam, extra.d ?? DNT, SW, SH, <Espelho w={SW} lado={lado} />, (t) => fim(lado, t), extra));

// ---------- câmera e plano S1 ----------
const cam1: Key[] = [
  K(A, cMap, 6), K(46.45, [cMap[0] + 5, cMap[1] + 4], 6.08, 0, "l"),
  K(46.92, cP, 4, 0, "o"), K(49.45, [cP[0] - 5, cP[1]], 4.05, 0, "l"),
  K(49.88, cQ, ZQ, 0, "o"), K(TS, cQ, ZQ, 0, "l"),
];
const s1: Shot = { a: A, b: TS, fade: 0, focus: DPL, hits: [51.35], atmos: { poeira: 12, seed: 81, raios: { x: 0.16, ang: -18, cor: "rgba(150,220,255,.5)", forca: 0.3 } },
  layers: [...nitido(BGP("studio")),
    H((w, h) => <Karte w={w} h={h} />, MC[0], MC[1], DMAP, MWW, MWH, { to: ENROLA[1] + 0.05 }),
    boneco("konrad", KP[0], KP[1], DK, KHW, kon1, { sharp: true, caminho: kCaminho, from: 46.0, to: 50.3 }),
    ...pilarLayers(),
    naTela(cam1, DNT, PGW, PGH, Seite, pagPos, { from: 46.48, to: 49.75 }),
    naTela(cam1, DNT - 0.01, 820, 110, <div style={{ width: 820, height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}><Placa txt="PEW · UMFRAGE 2024" at={47.13} size={60} /></div>,
      (t) => ({ sx: 540 - 1150 * saiPag(t), sy: t < 47.75 ? 905 : 905 - 520 * outC(lin(t, 47.75, 47.95)) }), { from: 47.1, to: 49.75 }),
    naTela(cam1, DNT - 0.03, LUW + 16, LUH + 16, Lupa, lupaPos, { from: 47.98, to: 49.75 }),
    naTela(cam1, DNT - 0.02, KOW, KOH + 16, Kompakt, komPos, { from: 47.7, to: 49.75 }),
    ...portas(cam1, (lado, t) => { const p = outC(lin(t, 53.93, 54.3)); return { sx: lado === 0 ? lerp(-280, 270, p) : lerp(1360, 810, p), sy: 960 }; }, { from: 53.92, d: DNT - 0.05 }),
    naTela(cam1, DNT - 0.06, 1400, 2300, cheio(TINTA), (t) => ({ sx: 540, sy: 960, o: t < 43.37 ? 1 : t < 43.4 ? 0.35 : t < 43.44 ? 0.9 : 1 - lin(t, 43.44, 43.52) }), { to: 43.53 }),
  ],
  cam: cam1 };

// =====================================================================================================================
// S2 sakristei: o espelho, a cortiça, o vale, o fio
// =====================================================================================================================
const DSK = DS.sakristei ?? [40, 38.72, 27.85, 17.49, 6];
const DBO = DSK[1] - 0.03;                                                // a cortiça (p1)
const DKS = 33;                                                           // o Konrad atrás da escrivaninha (entre p2 27,85 e p1 38,72)
const KSP = Wp(530, 1040, DKS), KSHW = (530 * PX * DKS) / F;
const ZW = 3, cW = ponto(Wp(500, 400, DBO), DBO, ZW, [540, 392]);
const ZN = 3.6, cN = ponto(Wp(560, 400, DBO), DBO, ZN, [540, 392]);
const bw = (ppx: number, d: number) => (ppx * PX * d) / F;              // px da pintura → mundo na profundidade d
const STR = [{ p: [352, 330] as V2 }, { p: [410, 330] as V2 }].map((s) => ({ w: Wp(s.p[0], s.p[1], DBO - 0.01), ww: bw(52, DBO - 0.01), hw: bw(52 * SH / SW, DBO - 0.01) }));
const voo = (lado: 0 | 1, t: number): Pos => {
  const S = STR[lado], [tx, ty] = tela(cW, ZW, S.w, DBO - 0.01), tk = (S.hw * F) / (DBO - 0.01 - ZW) / SH, p = outC(lin(t, VOA[0], VOA[1]));
  return { sx: lerp(540 + (lado === 0 ? -270 : 270) * 1.03, tx, p), sy: lerp(960, ty, p), k: lerp(1.03, tk, p), rot: 4 * Math.sin(p * Math.PI) * (lado ? 1 : -1) };
};
const PIN = 61.0, JA = 61.6, FRAGE = 62.75;
const GUT = Wp(440, 470, DBO - 0.012), GWW = bw(140, DBO - 0.012), GWH = GWW / 1.5;
const Vale: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pp = t < PIN ? 0 : backOut((t - PIN) / 0.18, 2), sq = t >= PIN && t < PIN + 0.1 ? 1.06 - 0.6 * (t - PIN) : 1;
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${sq}) rotate(-3deg)`, boxShadow: "0 8px 0 rgba(0,0,0,.4)" }}>
    <Gutschein w={w} seite="hinten" riscado={1} />
    {pp > 0 ? <div style={{ position: "absolute", left: w / 2 - w * 0.06, top: -w * 0.03, width: w * 0.12, height: w * 0.12, borderRadius: "50%", background: RUBI, border: `${w * 0.022}px solid ${TINTA}`, boxSizing: "border-box", transform: `scale(${pp})` }} /> : null}
  </div>;
};
const Zettel: React.FC<{ w: number; h: number; txt: string; at: number; cor: string }> = ({ w, h, txt, at, cor }) => {
  const t = useNow(), p = t < at ? 0 : 0.4 + 0.6 * backOut((t - at) / 0.2, 2);
  return p > 0 ? <div style={{ width: w, height: h, position: "relative", transform: `scale(${p}) rotate(${txt === "JA" ? 3 : -4}deg)`, background: FACE, border: `${w * 0.05}px solid ${TINTA}`, boxSizing: "border-box",
    boxShadow: "0 6px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.62, color: cor, lineHeight: 1 }}>
    {txt}<div style={{ position: "absolute", left: w / 2 - w * 0.08, top: -w * 0.05, width: w * 0.16, height: w * 0.16, borderRadius: "50%", background: RUBI, border: `${w * 0.03}px solid ${TINTA}`, boxSizing: "border-box" }} /></div> : null;
};
const NJA = Wp(628, 288, DBO - 0.013), NFR = Wp(628, 452, DBO - 0.013), NWW = bw(80, DBO - 0.013), NWH = bw(62, DBO - 0.013);
// os dois fios, em px da pintura (a cortiça vai de x 307 a 693, y 193 a 620)
const FIO_JA = "M 508 462 Q 560 380 592 300", FIO_FR = "M 510 482 Q 552 486 590 458";
const FIOC = Wp(500, 406, DBO - 0.014);
const Fios: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), a = outC(lin(t, 61.15, JA)), b = outC(lin(t, 62.3, FRAGE));
  return <svg viewBox="307 193 386 427" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    {a > 0 ? <path d={FIO_JA} fill="none" stroke={RUBI} strokeWidth={3.4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} /> : null}
    {b > 0 ? <path d={FIO_FR} fill="none" stroke={RUBI} strokeWidth={3.4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - b} /> : null}
  </svg>;
};
const ALVO = Wp(560, 382, DBO - 0.014);                                   // meio do fio que vai ao «JA»
const kon2 = pose([
  [0, { expr: "nachdenklich", olhar: [-12, -12], cab: -4, boca: "fala" }],
  [59.91, { expr: "wissend", olhar: [0, 0], cab: 0 }],
  [60.3, { be1: 150, be2: 30, olhar: [-16, -16], cab: -6 }],
  [PIN, { be1: 162, be2: 6, expr: "aha" }],
  [61.35, { be1: 8, be2: 4, bd1: -142, bd2: -22, expr: "begeistert", olhar: [16, -18], cab: 5 }],
  [62.23, { bd1: -8, bd2: -4, expr: "skeptisch", olhar: [10, -4], cab: 3 }],
  [62.61, { expr: "nachdenklich", be1: 52, be2: -70, bd1: -52, bd2: 70, olhar: [0, 0], cab: -5 }],
  [63.5, { expr: "wissend", be1: 8, be2: 4, bd1: -150, bd2: -10, olhar: [14, -16], cab: 4 }],
]);
const cam2: Key[] = [
  K(TS, cW, ZW), K(61.55, [cW[0] + 4, cW[1]], ZW + 0.04, 0, "l"),
  K(62.0, cN, ZN, 0, "o"), K(63.45, [cN[0] + 4, cN[1]], ZN + 0.05, 0, "l"),
  ...mergulho(63.45, 64.56, [cN[0] + 4, cN[1]], ZN + 0.05, ALVO, DBO - 0.014, 200).slice(1),
];
const s2: Shot = { a: TS, b: B, fade: 0, focus: DBO, atmos: { poeira: 12, seed: 82, raios: { x: 0.86, ang: 20, forca: 0.34 } },
  layers: [...nitido(BGP("sakristei")),
    ...STR.map((S, lado) => H((w) => <Espelho w={w} lado={lado as 0 | 1} pin />, S.w[0], S.w[1], DBO - 0.01 - lado * 0.001, S.ww, S.hw, { from: VOA[1] })),
    H((w, h) => <Fios w={w} h={h} />, FIOC[0], FIOC[1], DBO - 0.014, bw(386, DBO - 0.014), bw(427, DBO - 0.014)),
    H((w, h) => <Vale w={w} h={h} />, GUT[0], GUT[1], DBO - 0.012, GWW, GWH, { from: 60.3, mv: (t) => ({ dy: 170 * (1 - outC(lin(t, 60.3, PIN))) }) }),
    H((w, h) => <Zettel w={w} h={h} txt="JA" at={JA - 0.15} cor={TINTA} />, NJA[0], NJA[1], DBO - 0.013, NWW, NWH),
    H((w, h) => <Zettel w={w} h={h} txt="?" at={FRAGE - 0.15} cor={RUBI} />, NFR[0], NFR[1], DBO - 0.0131, NWW, NWH),
    boneco("konrad", KSP[0], KSP[1], DKS, KSHW, kon2, { sharp: true }),
    ...portas(cam2, voo, { to: VOA[1], d: 3.5 }),
    naTela(cam2, DBO - 0.5, 1400, 2300, <div style={{ width: 1400, height: 2300, position: "relative" }}><Ruby /></div>, () => ({ sx: 540, sy: 960 }), { from: 64.38 }),
  ],
  cam: cam2 };
// o vermelho do fio enche a lente (64,38 → 64,56) e segura até a costura (RUBI chapado em Q[3])
function Ruby() {
  const t = useNow(), r = 1400 * Math.pow(lin(t, 64.38, 64.56), 1.6);
  return <div style={{ position: "absolute", left: 700 - r, top: 1150 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: RUBI }} />;
}

export const CAP3: Shot[] = [s1, s2];
