// Küster Konrad ep. 7, capítulo 3 (quadros 1085–2053, 36,17 → 68,43 s): sem aniversário, os números, o livro delas, as leis.
// S1 studio   36,17 → 40,47  preto chapado; a luz acende no Konrad e na árvore de papel; «Baum» a árvore cai; a foto da turma sobe; mergulho na foto
// S2 klasse   40,47 → 50,10  a professora canta com o bolo; crianças de costas; a criança sentada; «KEIN KUCHEN · KEIN STÄNDCHEN»; o mapa da
//                            Alemanha desce sobre a lousa, «176.000» escreve-se (câmera travada); o ponto de Köln abre e a câmera mergulha
// S3 firma    50,10 → 56,87  o livro delas perto da lente (Endnote 29); o chefe estende o envelope ao colega; carimbo «NICHT UNBEDINGT» 55,57
//                            (impacto); a página vira e cobre a lente
// S4 taufbuch 56,87 → 63,67  a Bíblia «heute»; 16 livros de lei caem (impacto 59,66); papel «§ 1» SächsSFG perto da lente, «25.» «26.»; uma
//                            coluna escura cruza a lente
// S5 sakristei 63,67 → 68,43 cortiça: «WARUM NICHT SEINE GEBURT?», três cartões viram, alfinete em «Spur»; mergulho no «1. SPUR»: FACE chapado
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, Cena, DS, F, FACE, FOLHA, FRAKTUR, H, K, PX, RUBI, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { Boneco, andar, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Chave, Rig } from "../boneco";
import { Q } from "./comum";

const A = Q[2] / 30, B = Q[3] / 30;                                       // 36,1667 e 68,4333
const T1 = 1214 / 30, T2 = 1503 / 30, T3 = 1706 / 30, T4 = 1910 / 30;     // 40,467 · 50,10 · 56,867 · 63,667
const px = (tela: number, d: number) => (tela * d) / F;
// alvo de câmera que põe o ponto de mundo w (profundidade d) no ponto de tela s, com a câmera em z
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
// que ponto de mundo cai em s com a câmera em c, z
const mundo = (c: V2, d: number, z: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
type Pos = { sx: number; sy: number; k?: number; rot?: number; o?: number };
// camada presa à TELA (perto da lente): (sx, sy) px de tela, k = escala; tamanho w × h autorado em px de tela
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Pos, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], s = F / dist, p = at(t);
    return { dx: (((p.sx - 540) / s + c[1]) * F) / d, dy: (((p.sy - 960) / s + c[2]) * F) / d, s: ((p.k ?? 1) * dist) / d, rot: p.rot, o: p.o };
  },
});
const cheio = (cor: string, w = 1400, h = 2300, sombra = false) => <div style={{ width: w, height: h, background: cor, boxShadow: sombra ? "0 0 60px rgba(0,0,0,.6)" : undefined }} />;
// gente de costas com contorno claro (lê a 360 px sobre fundo escuro)
const LUZ = `drop-shadow(0 0 3px ${FACE}) drop-shadow(0 0 2px ${FACE})`;
const contorno = (L: Layer): Layer => ({ ...L, html: <div style={{ width: "100%", height: "100%", filter: LUZ }}>{L.html}</div> });

// =====================================================================================================================
// S1 studio: preto → a luz acende; a árvore de papel; a foto da turma; mergulho
// =====================================================================================================================
const DST = DS.studio ?? [40, 40, 25.58, 11.84, 6];
const DK1 = DST[4] - 0.02;
const z0w = (sx: number, sy: number, d: number): V2 => [((sx - 540) * d) / F, ((sy - 960) * d) / F];   // tela (câmera [0,0], z 0) → mundo
const [K1X, K1Y] = z0w(390, 1900, DK1), K1HW = px(1500, DK1);
const kon1 = pose([
  [A, { expr: "nachdenklich", olhar: [10, 2], cab: 3, boca: "fala" }],
  [36.41, { expr: "wissend", olhar: [8, -2], cab: -3 }],
  [37.93, { expr: "nachdenklich", olhar: [18, -4], cab: 5 }],
  [38.75, { expr: "ueberrascht", olhar: [20, 6], cab: 4 }],
  [39.25, { expr: "nachdenklich", bd1: -120, bd2: -20, olhar: [20, -2], cab: 6 }],
  [40.0, { expr: "traurig", olhar: [18, 0] }],
]);
const Baum: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 400 940" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
    <rect x="180" y="770" width="40" height="110" fill={TINTA} />
    <rect x="120" y="850" width="160" height="80" rx="8" fill={RUBI} stroke={TINTA} strokeWidth="9" />
    <path d="M200 70 L320 320 L250 320 L360 560 L280 560 L390 800 L10 800 L120 560 L40 560 L150 320 L80 320 Z" fill={TINTA} stroke={FACE} strokeWidth="7" strokeLinejoin="round" />
    <path d="M110 420 Q200 470 300 410 M80 650 Q200 710 330 640" fill="none" stroke={FACE} strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
    {([[150, 300, RUBI], [250, 380, AMBAR], [130, 500, AMBAR], [280, 520, RUBI], [200, 610, RUBI], [100, 740, RUBI], [300, 730, AMBAR], [210, 470, FACE]] as const).map(([x, y, c], i) =>
      <circle key={i} cx={x} cy={y} r="20" fill={c} stroke={TINTA} strokeWidth="5" />)}
    <path d="M200 8 L216 50 L260 50 L224 76 L238 118 L200 92 L162 118 L176 76 L140 50 L184 50 Z" fill={AMBAR} stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />
  </svg>
);
const DBA = DK1 - 0.03, BAW = z0w(850, 860, DBA);

// ---------- a turma (S2) e a foto dela (S1): as mesmas figuras, no mesmo ponto da pintura ----------
const DKL = DS.klasse ?? [40, 33.61, 16.65, 9.99, 6];
const DKF = DKL[4] - 0.02;                                               // chão da frente (p4, y ≥ 1226)
const DLE = 36.0;                                                        // a professora atrás da mesa (entre p1 33,6 e p0 40)
const canta = (t0: number, t1: number, fase: number): Chave[] =>
  Array.from({ length: Math.floor((t1 - t0) / 0.42) }, (_, i): Chave => [t0 + fase + i * 0.42, { cab: i % 2 ? 6 : -6 }, 0.36]);
const kidRig = (fase: number, be1: number, bd1: number) => pose([[0, { costas: true, cab: -5, be1, be2: 10, bd1, bd2: -10 }], ...canta(T1 - 1.2, 45.2, fase)]);
const sitRig = pose([[0, { costas: true, dy: -100, pd1: -90, pd2: 90, pe1: 90, pe2: -90, cab: 3, bd1: -14, be1: 14 }], [43.6, { cab: 7 }, 0.5], [44.6, { cab: 3 }, 0.5]]);
const lehrRig = pose([
  [0, { expr: "begeistert", olhar: [-14, 4], be1: 135, be2: 25, bd1: -135, bd2: -25 }],
  ...Array.from({ length: 14 }, (_, i): Chave => [T1 - 1.2 + i * 0.21, { boca: i % 2 ? "f3" : "f1" }]),
  [41.89, { expr: "lachen", boca: "laugh" }],
  [44.9, { expr: "wissend", boca: "smirk", be1: 140, be2: 10, olhar: [-18, -8], cab: -4 }],
  [45.7, { be1: 6, be2: 4, olhar: [16, 0], expr: "lachen" }], ...andar(45.75, 0.84),
]);
type FigK = { fig: string; px: number; py: number; d: number; hpx: number; rig: (t: number) => Rig; luz?: boolean; cadeira?: boolean; corte?: number };
const FIGK: FigK[] = [
  { fig: "lehrerin", px: 760, py: 712, d: DLE, hpx: 640, rig: lehrRig, corte: 552 },
  { fig: "kind", px: 255, py: 1345, d: DKF, hpx: 520, rig: kidRig(0, 30, -30), luz: true },
  { fig: "kind", px: 380, py: 1362, d: DKF, hpx: 560, rig: kidRig(0.2, 16, -40), luz: true },
  { fig: "kind", px: 505, py: 1340, d: DKF, hpx: 500, rig: kidRig(0.1, 34, -18), luz: true },
  { fig: "kind", px: 735, py: 1352, d: DKF, hpx: 540, rig: sitRig, luz: true, cadeira: true },
];
// a cadeira escolar da criança sentada, na grade do desenho do boneco (viewBox -300 -680 600 760, sola em y = 19)
const CadeiraSvg: React.FC = () => (
  <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ overflow: "visible", display: "block", position: "absolute", inset: 0 }}>
    <rect x="-158" y="-238" width="316" height="136" rx="16" fill={TINTA} stroke={FACE} strokeWidth="6" />
    <path d="M0 -150 C-30 -186 -62 -160 -40 -134 L0 -112 L40 -134 C62 -160 30 -186 0 -150 Z" fill="none" stroke={FACE} strokeWidth="5" />
    <rect x="-172" y="-104" width="344" height="34" rx="6" fill={TINTA} stroke={FACE} strokeWidth="6" />
    {[-150, 132].map((x) => <rect key={x} x={x} y={-72} width={18} height={92} fill={TINTA} stroke={FACE} strokeWidth="4" />)}
  </svg>
);
const kWorld = (f: FigK) => { const [x, y] = Wp(f.px, f.py, f.d); return { x, y, hw: px(f.hpx, f.d) }; };
const figLayers = (): Layer[] => FIGK.flatMap((f) => {
  const { x, y, hw } = kWorld(f), u = hw / 627;
  const sai = f.fig === "lehrerin" ? { caminho: vem(45.75, 0.84, [x, y], [Wp(1010, f.py, f.d)[0], y]) } : {};
  const b = boneco(f.fig, x, y, f.d, hw, f.rig, { sharp: true, schild: false, ...sai });
  const L = f.luz ? contorno(b) : b;
  return f.cadeira ? [L, H(() => <div style={{ width: "100%", height: "100%", position: "relative", filter: LUZ }}><CadeiraSvg /></div>, x, y - 319 * u, f.d - 0.01, 600 * u, 760 * u)] : [L];
});
// a foto da turma (mesmas figuras, achatadas na foto; no fim do mergulho ela coincide com o plano S2 em [0, 0], z 0)
const FotoKlasse: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / 1024;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <Cena bg="klasse" w={w} h={h} />
      {FIGK.map((f, i) => {
        const u = ((f.hpx / PX) * k) / 627, l = f.px * k - 300 * u, tp = f.py * k - 699 * u;
        const caixa = <div style={{ position: "absolute", left: l, top: tp, width: 600 * u, height: 760 * u, filter: f.luz ? LUZ : undefined }}>
          <Boneco figur={f.fig} rig={f.rig} schild={false} />{f.cadeira ? <CadeiraSvg /> : null}</div>;
        return f.corte ? <div key={i} style={{ position: "absolute", left: 0, top: 0, width: w, height: f.corte * k, overflow: "hidden" }}>{caixa}</div> : <div key={i}>{caixa}</div>;
      })}
    </div>
  );
};
const DPH = DK1 - 0.08, HPH = 520, PHW = z0w(830, 760, DPH);
const fotoSobe = (t: number) => ({ dy: 1100 * (1 - outC(lin(t, 39.2, 39.5))) });
const c1 = ponto(PHW, DPH, 0.6, [690, 820]);
const cam1: Key[] = [
  K(A, [0, 0], 0), K(38.8, [0, 0], 0.06, 0, "l"),
  K(39.25, c1, 0.6, 0, "o"), K(39.8, [c1[0] + 4, c1[1]], 0.64, 0, "l"),
  ...mergulho(39.8, T1, [c1[0] + 4, c1[1]], 0.64, PHW, DPH, HPH).slice(1),
];
const LUZ_ON = 1089 / 30;                                                // 36,30: a luz acende (click)
const s0: Shot = { a: A, b: LUZ_ON, fade: 0, focus: 10, cam: [K(A, [0, 0], 0), K(LUZ_ON, [0, 0], 0)], layers: [H(() => cheio(TINTA, 1400, 2300), 0, 0, 5, 1400 * 0.5, 2300 * 0.5)] };
const s1: Shot = { a: LUZ_ON, b: T1, fade: 0, focus: DK1, atmos: { poeira: 10, seed: 31, raios: { x: 0.4, ang: 8, forca: 0.42 } },
  layers: [...nitido(BGP("studio")),
    boneco("konrad", K1X, K1Y, DK1, K1HW, kon1, { sharp: true }),
    H((w, h) => <Baum w={w} h={h} />, BAW[0], BAW[1], DBA, px(420, DBA), px(990, DBA), { to: 39.15, mv: (t) => ({ dy: 2200 * Math.pow(lin(t, 38.75, 39.05), 2), rot: 14 * lin(t, 38.75, 39.05) }) }),
    H((w, h) => cheio(FOLHA, w, h, true), PHW[0], PHW[1], DPH + 0.005, px((HPH * 2) / 3 + 34, DPH + 0.005), px(HPH + 34, DPH + 0.005), { from: 39.15, mv: fotoSobe }),
    H((w, h) => <FotoKlasse w={w} h={h} />, PHW[0], PHW[1], DPH, px((HPH * 2) / 3, DPH), px(HPH, DPH), { from: 39.15, mv: fotoSobe }),
    naTela(cam1, 5.0, 1300, 2200, <div style={{ width: 1300, height: 2200, background: `radial-gradient(ellipse at 36% 42%, rgba(0,0,0,0) 34%, rgba(5,8,14,.78) 78%)` }} />, (t) => ({ sx: 540, sy: 960, o: 1 - lin(t, 39.45, 39.8) }), { to: 39.85 }),
  ],
  cam: cam1 };

// =====================================================================================================================
// S2 klasse: a turma, os cartões, a criança sentada, o mapa e o ponto de Köln
// =====================================================================================================================
const Velas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <svg viewBox="0 0 100 50" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      {[14, 32, 50, 68, 86].map((x, i) => <g key={i}><rect x={x - 2.5} y={24} width={5} height={24} fill={FACE} stroke={TINTA} strokeWidth={1.2} />
        <ellipse cx={x} cy={15 + Math.sin(t * 17 + i) * 0.8} rx={4} ry={8 + Math.sin(t * 23 + i * 2)} fill={AMBAR} stroke={RUBI} strokeWidth={1} /></g>)}
    </svg>
  );
};
const DVE = DKL[1] - 0.03, VEW = Wp(780, 500, DVE);
// o mapa que desce sobre a lousa (contorno de verdade: pontos lon/lat do ep. 4, cap. 5)
const MAPW = 880, MAPH = 1180;
const mp = ([lon, lat]: V2): V2 => { const x = 20 + (lon - 5.8) * 0.63 * 144, y = 30 + (55.0 - lat) * 144; return [440 + (x - 440) * 0.84, 590 + (y - 590) * 0.84]; };   // margem ≥ 95 no papel
const ring = (pts: V2[]) => "M" + pts.map((p) => mp(p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const LAND = ring([[7.2,53.25],[7.1,53.6],[8.1,53.7],[8.5,53.6],[8.7,53.87],[9.0,53.85],[8.85,54.1],[8.6,54.3],[9.0,54.5],[8.7,54.9],[9.4,54.8],[9.9,54.8],[10.0,54.45],[10.9,54.35],[10.85,53.95],[11.45,53.95],[12.1,54.15],[12.5,54.45],[13.1,54.3],[13.6,54.6],[14.2,53.92],[14.4,53.3],[14.15,52.85],[14.6,52.45],[14.75,51.7],[15.03,51.25],[14.8,50.87],[14.3,51.0],[13.5,50.7],[12.95,50.4],[12.1,50.3],[12.2,50.1],[12.5,49.7],[12.8,49.35],[13.4,49.0],[13.83,48.77],[13.45,48.55],[13.0,48.25],[12.9,47.75],[13.0,47.48],[12.2,47.65],[11.1,47.4],[10.45,47.57],[10.2,47.28],[9.6,47.55],[9.0,47.7],[8.6,47.75],[8.0,47.56],[7.6,47.6],[7.6,48.0],[7.8,48.6],[8.2,49.0],[7.5,49.1],[6.75,49.15],[6.36,49.5],[6.1,50.05],[6.3,50.5],[6.0,50.75],[5.9,51.05],[6.2,51.5],[5.95,51.83],[6.8,51.95],[7.05,52.25],[6.7,52.55],[7.05,52.65]]);
const KOELN = mp([6.96, 50.94]);
const Landkarte: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), u = outC(lin(t, 45.12, 45.6)), wr = clamp((t - 47.16) / 1.54), lp = t < 48.81 ? 0 : 0.55 + 0.45 * backOut((t - 48.81) / 0.22, 2);
  return (
    <svg viewBox={`0 0 ${MAPW} ${MAPH}`} width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <defs>
        <clipPath id="c3-rolo"><rect x={-30} y={0} width={MAPW + 60} height={MAPH * u + 2} /></clipPath>
        <clipPath id="c3-num"><rect x={0} y={0} width={MAPW / 2 - 330 + 660 * wr} height={MAPH} /></clipPath>
      </defs>
      <g clipPath="url(#c3-rolo)">
        <rect x={0} y={0} width={MAPW} height={MAPH} fill={FOLHA} stroke={TINTA} strokeWidth={12} />
        <path d={LAND} fill={FACE} stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
        <g clipPath="url(#c3-num)"><text x={MAPW / 2} y={MAPH * 0.52} textAnchor="middle" fontFamily="Anton" fontSize={190} fill={AMBAR} stroke={TINTA} strokeWidth={16} paintOrder="stroke fill">176.000</text></g>
        {lp > 0 ? <g transform={`translate(${MAPW / 2} ${MAPH * 0.67}) scale(${lp})`}><rect x={-230} y={-50} width={460} height={96} rx={10} fill={TINTA} />
          <text x={0} y={26} textAnchor="middle" fontFamily="Anton" fontSize={68} fill={FACE}>AKTIVE · 2025</text></g> : null}
      </g>
      <rect x={-34} y={-22} width={MAPW + 68} height={44} rx={14} fill={TINTA} />
      <rect x={-20} y={MAPH * u - 16} width={MAPW + 40} height={32} rx={10} fill={TINTA} />
    </svg>
  );
};
const DMA = DKL[0] - 0.1, MPC = Wp(640, 425, DMA), MWW = px(286 * PX, DMA), MWH = (MWW * MAPH) / MAPW;
const mapaW = ([vx, vy]: V2): V2 => [MPC[0] + (vx / MAPW - 0.5) * MWW, MPC[1] + (vy / MAPH - 0.5) * MWH];
const KOW = mapaW(KOELN), DPO = DMA - 0.02, HPO = 760;
const Ponto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), dot = 30 * backOut(lin(t, 49.25, 49.5), 2) * (1 - lin(t, 49.55, 49.62));
  const abre = outC(lin(t, 49.55, 49.7)), u = lin(t, 49.6, T2), r = abre * 30 + 540 * Math.pow(u, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {r > 0.5 ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="firma" w={w} h={h} /></div> : null}
      {r > 0.5 && r < 330 ? <div style={{ position: "absolute", left: w / 2 - r - 4, top: h / 2 - r - 4, width: 2 * r + 8, height: 2 * r + 8, borderRadius: "50%", boxSizing: "border-box",
        border: `9px solid ${RUBI}`, opacity: 1 - lin(r, 150, 330) }} /> : null}
      {dot > 0.5 ? <div style={{ position: "absolute", left: w / 2 - dot, top: h / 2 - dot, width: 2 * dot, height: 2 * dot, borderRadius: "50%", background: RUBI, border: `6px solid ${TINTA}`, boxSizing: "border-box" }} /> : null}
    </div>
  );
};
// primeiro plano desenhado: nucas das crianças de costas presas à lente (≤ 25 % de baixo), papel preto com contorno claro,
// o chão âmbar aparecendo entre elas; olham para a professora e para o mapa. Paradas durante o número.
const Nucas: React.FC = () => (
  <svg viewBox="0 0 1080 480" width={1080} height={480} style={{ overflow: "visible", display: "block" }}>
    {([[150, 250, 1, -7], [425, 232, 1.1, 4], [705, 262, 0.94, -3], [962, 240, 1.05, 7]] as const).map(([x, y, k, r], i) =>
      <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
        <path d="M-150 440 L-150 270 C-150 160 -92 118 -38 106 L38 106 C92 118 150 160 150 270 L150 440 Z" fill={TINTA} stroke={FACE} strokeWidth="6" />
        <circle cx="-100" cy="4" r="20" fill={FACE} stroke={TINTA} strokeWidth="6" /><circle cx="100" cy="4" r="20" fill={FACE} stroke={TINTA} strokeWidth="6" />
        <circle cx="0" cy="0" r="100" fill={TINTA} stroke={FACE} strokeWidth="6" />
        <path d="M-100 -12 L-112 -66 L-78 -68 L-84 -114 L-42 -98 L-26 -140 L0 -110 L26 -140 L42 -98 L84 -114 L78 -68 L112 -66 L100 -12 Q0 -60 -100 -12 Z" fill={TINTA} stroke={FACE} strokeWidth="6" strokeLinejoin="round" />
      </g>)}
  </svg>
);
const nucasPos = (t0: number, t1: number) => (t: number): Pos => ({ sx: 540, sy: 1590 + 620 * (1 - outC(lin(t, t0, t0 + 0.3))) + 560 * Math.pow(lin(t, t1 - 0.3, t1), 2) });
// cartões que caem acima das cabeças
const Cai: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useNow(), q = outC(lin(t, from, from + 0.2)), sai = lin(t, to - 0.12, to);
  return <div style={{ transform: `translateY(${-260 * (1 - q)}px) rotate(${-4 + 3 * q}deg) scale(${1 - 0.15 * sai})`, opacity: t < from ? 0 : 1 - sai }}>{children}</div>;
};
const cartao = (cam: Key[], txt: string, from: number, to: number, sx: number, sy: number, size = 78, cor = TINTA, fundo = FACE): Layer =>
  naTela(cam, 5.5, 1000, 220, <div style={{ width: 1000, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Cai from={from} to={to}><div style={{ fontFamily: "Anton", fontSize: size, lineHeight: 1.1, whiteSpace: "nowrap", background: fundo, color: cor, border: `8px solid ${TINTA}`,
      borderRadius: 10, boxShadow: "0 10px 0 rgba(0,0,0,.35)", padding: "8px 26px" }}>{txt}</div></Cai></div>, () => ({ sx, sy }), { from, to: to + 0.02 });

const L0 = kWorld(FIGK[0]), fLE = rosto(L0.x, L0.y, L0.hw);
const S0 = kWorld(FIGK[4]), fSIT: V2 = [S0.x, S0.y - (19 + 490 - 100) * (S0.hw / 627)];
const cLE = ponto(fLE, DLE, 1.2, [600, 790]);
const cSIT = ponto(fSIT, DKF, 2.4, [560, 1330]);
const cMAP: V2 = ponto(MPC, DMA, 14.5, [540, 600]);
const cam2: Key[] = [
  K(T1 - 1 / 30, [0, 0], 0), K(T1, [0, 0], 0), K(41.45, [0, -4], 0.08, 0, "l"),
  K(41.85, cLE, 1.2, 0, "o"), K(42.95, [cLE[0], cLE[1] + 4], 1.24, 0, "l"),
  K(43.35, cSIT, 2.4, 0, "o"), K(44.95, [cSIT[0] - 3, cSIT[1]], 2.46, 0, "l"),
  K(45.5, cMAP, 14.5, 0, "o"), K(49.4, [cMAP[0] - 6, cMAP[1]], 14.65, 0, "l"),
  ...mergulho(49.4, T2, [cMAP[0] - 6, cMAP[1]], 14.65, KOW, DPO, HPO).slice(1),
];
const s2: Shot = { a: T1, b: T2, fade: 0, focus: DKF, atmos: { poeira: 14, seed: 32, raios: { x: 0.12, ang: 16, forca: 0.32 } },
  layers: [...nitido(BGP("klasse")).map((l, i) => (i === 2 ? { ...l, mv: (t: number) => ({ o: t < 44 ? Math.min(1, 1 - lin(t, 41.45, 41.75) + lin(t, 42.95, 43.3)) : 1 - lin(t, 45.0, 45.4) }), to: 45.42 } : l)),   // carteiras do meio saem na subida ao mapa (de perto viravam recortes)
    ...figLayers(),
    H((w, h) => <Velas w={w} h={h} />, VEW[0], VEW[1], DVE, px(80 * PX, DVE), px(40 * PX, DVE)),
    H((w, h) => <Landkarte w={w} h={h} />, MPC[0], MPC[1], DMA, MWW, MWH, { from: 45.05 }),
    H((w, h) => <Ponto w={w} h={h} />, KOW[0], KOW[1], DPO, px((HPO * 2) / 3, DPO), px(HPO, DPO), { from: 49.2 }),
    naTela(cam2, 5.52, 1080, 480, <Nucas />, nucasPos(41.5, 43.25), { from: 41.5, to: 43.25 }),
    naTela(cam2, 28.0, 1080, 480, <Nucas />, nucasPos(45.25, 49.7), { from: 45.25, to: 49.7 }),
    cartao(cam2, "KEIN KUCHEN", 41.89, 43.2, 540, 365),
    cartao(cam2, "KEIN STÄNDCHEN", 42.53, 43.78, 540, 525)],
  cam: cam2 };

// =====================================================================================================================
// S3 firma: o livro delas, o envelope do chefe, o carimbo
// =====================================================================================================================
const DFM = DS.firma ?? [40, 30.29, 16.3, 7.88, 6];
const DFF = DFM[4] - 0.02;
const cF1: V2 = [0, 200], cF2: V2 = [0, 215];
const [CHX, CHY] = mundo(cF1, DFF, 1.0, [210, 1780]), [ZEX, ZEY] = mundo(cF1, DFF, 1.0, [870, 1780]);
const FHW = (600 * (DFF - 1.0)) / F, FU = FHW / 627;
const chefP = pose([
  [T2, { expr: "lachen", olhar: [16, 0], cab: 3 }],
  [51.26, { expr: "wissend", olhar: [16, 4] }],
  [52.31, { bd1: -125, bd2: -10, expr: "lachen", olhar: [18, 4] }],
  [55.45, { bd1: -6, bd2: -4, expr: "begeistert" }], ...pulo(55.57, 16),
]);
const zeugeP = pose([
  [T2, { expr: "neutral", olhar: [-16, 0], cab: -2 }],
  [52.45, { expr: "nachdenklich", olhar: [-16, 10], cab: -5 }],
  [53.39, { expr: "nachdenklich", olhar: [-4, -16], cab: 3 }],
  [54.42, { expr: "wissend", olhar: [-10, -14], cab: 0 }],
  [55.2, { be1: 125, be2: 10, expr: "wissend", olhar: [-16, -4] }],
  [55.57, { expr: "zwinkern", cab: -4 }],
]);
const anda = (de: number, x: number, y: number) => ({ caminho: (t: number) => { const q = outC(lin(t, T2, T2 + 0.55)); return { x: x + de * (1 - q), y }; } });
const MAO_C: V2 = [CHX + 203 * FU, CHY - 476 * FU], MAO_Z: V2 = [ZEX - 203 * FU, ZEY - 476 * FU];
const Envelope: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: FOLHA, border: `${w * 0.02}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 8px 0 rgba(0,0,0,.35)" }}>
    <svg viewBox="0 0 100 60" width="100%" height="100%" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}><path d="M0 0 L50 34 L100 0" fill="none" stroke={TINTA} strokeWidth="2.4" /></svg>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.08, textAlign: "center", fontFamily: "Anton", fontSize: w * 0.112, color: RUBI, whiteSpace: "nowrap" }}>WEIHNACHTSGELD</div>
  </div>
);
const DEN = DFF - 0.03, ENW = 165, ENH = 99;
const envMv = (t: number) => { const p = outC(lin(t, 55.22, 55.5)), x = MAO_C[0] + (MAO_Z[0] - MAO_C[0]) * p + ENW * 0.18 * (1 - 2 * p), y = MAO_C[1] + (MAO_Z[1] - MAO_C[1]) * p;
  return { dx: ((x - (MAO_C[0] + MAO_Z[0]) / 2) * F) / DEN, dy: ((y - MAO_C[1]) * F) / DEN, s: 0.4 + 0.6 * outC(lin(t, 52.31, 52.55)), rot: -6 + 10 * p }; };
// o livro delas («Bleib in Gottes Liebe», nota 29), perto da lente, no alto
const LINHAS: [string, number, number][] = [["Du erhältst von deinem", 51.26, 51.87], ["Arbeitgeber Weihnachtsgeld.", 51.87, 52.93], ["Musst du es ablehnen?", 53.39, 53.95]];
const Buch: React.FC = () => {
  const t = useNow();
  return (
    <div style={{ width: 960, height: 640, position: "relative", background: FOLHA, border: `9px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 16px 0 rgba(0,0,0,.45)", fontFamily: "Anton", color: TINTA, padding: "26px 44px" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 26, background: TINTA }} />
      <div style={{ fontSize: 40, letterSpacing: 3, textAlign: "center", borderBottom: `4px solid ${TINTA}`, paddingBottom: 10 }}>„BLEIB IN GOTTES LIEBE“</div>
      <div style={{ marginTop: 28 }}>
        {LINHAS.map(([s, a, b]) => <div key={s} style={{ position: "relative", fontSize: 64, lineHeight: 1.22, whiteSpace: "nowrap" }}>
          <div style={{ position: "absolute", left: -8, top: "18%", height: "70%", width: `${clamp((t - a) / (b - a)) * 104}%`, background: AMBAR, zIndex: 0 }} />
          <span style={{ position: "relative" }}>{s}</span></div>)}
      </div>
      <div style={{ position: "absolute", left: 44, right: 44, bottom: 22, fontSize: 36, display: "flex", justifyContent: "space-between", color: "rgba(17,17,17,.75)" }}><span>ZEUGEN JEHOVAS</span><span>ENDNOTE 29</span></div>
    </div>
  );
};
const Stempel: React.FC = () => (
  <div style={{ width: 820, height: 170, boxSizing: "border-box", border: `14px solid ${RUBI}`, borderRadius: 18, color: RUBI, fontFamily: "Anton", fontSize: 112, lineHeight: 1,
    display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", opacity: 0.95 }}>NICHT UNBEDINGT</div>
);
const buchPos = (t: number): Pos => ({ sx: 540, sy: 600 - 1100 * (1 - outC(lin(t, 50.28, 50.6))), rot: -2 * (1 - outC(lin(t, 50.28, 50.6))) });
const stempelPos = (t: number): Pos => { const p = clamp((t - 55.3) / 0.27); return { sx: 560, sy: 730, rot: -8, k: t < 55.57 ? 1 + 1.5 * (1 - p * p * p) : 1 - 0.04 * Math.exp(-(t - 55.57) / 0.08), o: clamp(p * 5) }; };
// a página que vira e cobre a lente (S3 → S4), presa à tela: o mesmo quadro nos dois planos
const folhaPos = (t: number): Pos => t < T3 ? { sx: 1760 - 1220 * Math.pow(lin(t, 56.5, T3), 1.6), sy: 960, rot: 6 * (1 - lin(t, 56.5, T3)) }
  : { sx: 540 - 1300 * Math.pow(lin(t, T3, 57.25), 1.4), sy: 960, rot: -5 * lin(t, T3, 57.25) };
const cam3: Key[] = [
  K(T2 - 1 / 30, [0, 0], 0), K(T2, [0, 0], 0), K(50.55, cF1, 1.0, 0, "o"), K(52.25, [cF1[0] + 3, cF1[1]], 1.03, 0, "l"),
  K(52.65, cF2, 1.4, 0, "o"), K(T3, [cF2[0] + 4, cF2[1]], 1.44, 0, "l"),
];
const s3: Shot = { a: T2, b: T3, fade: 0, hits: [55.57], focus: DFF, atmos: { poeira: 12, seed: 33, raios: { x: 0.7, ang: -14, forca: 0.3 } },
  layers: [...nitido(BGP("firma")),
    boneco("chef", CHX, CHY, DFF, FHW, chefP, { sharp: true, ...anda(-520, CHX, CHY) }),
    boneco("zeuge", ZEX, ZEY, DFF, FHW, zeugeP, { sharp: true, ...anda(520, ZEX, ZEY) }),
    H((w, h) => <Envelope w={w} h={h} />, (MAO_C[0] + MAO_Z[0]) / 2, MAO_C[1], DEN, ENW, ENH, { from: 52.31, mv: envMv }),
    naTela(cam3, 5.5, 960, 640, <Buch />, buchPos, { from: 50.28 }),
    naTela(cam3, 5.45, 820, 170, <Stempel />, stempelPos, { from: 55.3 }),
    naTela(cam3, 5.3, 1400, 2300, cheio(FOLHA, 1400, 2300, true), folhaPos, { from: 56.5 })],
  cam: cam3 };

// =====================================================================================================================
// S4 taufbuch: «heute» na Bíblia; 16 livros de lei; o papel do § 1
// =====================================================================================================================
const DTB = DS.taufbuch ?? [40, 34.32, 24.8, 12.02, 6];
const DBI = DTB[3] - 0.04, BIW = Wp(596, 522, DBI), BIWW = px(440 * PX, DBI), BIWH = px(212 * PX, DBI);
const Bibel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), hl = outC(lin(t, 57.55, 57.75)), k = w / 690;
  const linhas = (n: number) => Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 5 * k, margin: `${9 * k}px 0`, width: `${[94, 86, 91, 78][i % 4]}%`, background: "rgba(17,17,17,.38)" }} />);
  return (
    <div style={{ width: w, height: h, display: "flex", background: FOLHA, border: `${6 * k}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 12px 0 rgba(0,0,0,.45)" }}>
      <div style={{ flex: 1, padding: `${14 * k}px ${18 * k}px`, borderRight: `${4 * k}px solid ${TINTA}` }}>
        <div style={{ fontFamily: FRAKTUR, fontSize: 34 * k, textAlign: "center", lineHeight: 1.05 }}>Das Evangelium<br />St. Lukas</div>
        <div style={{ fontFamily: FRAKTUR, fontSize: 24 * k, textAlign: "center", margin: `${6 * k}px 0` }}>Kapitel 2</div>
        {linhas(5)}
      </div>
      <div style={{ flex: 1, padding: `${14 * k}px ${18 * k}px`, position: "relative" }}>
        {linhas(2)}
        <div style={{ fontFamily: FRAKTUR, fontSize: 36 * k, lineHeight: 1.25, color: TINTA }}>
          <span style={{ fontFamily: "Anton", fontSize: 20 * k, color: RUBI, marginRight: 6 * k }}>11</span>Denn euch ist{" "}
          <span style={{ position: "relative", display: "inline-block", transform: `scale(${1 + 0.25 * hl})`, transformOrigin: "50% 60%" }}>
            <span style={{ position: "absolute", left: -6 * k, right: -6 * k, top: "16%", bottom: "4%", background: AMBAR, opacity: hl }} />
            <span style={{ position: "relative" }}>heute</span></span>{" "}der Heiland geboren,
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 26 * k, color: RUBI, marginTop: 8 * k }}>LUKAS 2,11</div>
      </div>
    </div>
  );
};
const cT1 = ponto(BIW, DBI, 4.2, [540, 560]);
const DLB = 8.0;                                                          // a pilha de livros de lei (à frente do atril)
const LIVROS = Array.from({ length: 16 }, (_, i) => {
  const tl = 58.75 + i * (59.66 - 58.75) / 15, w = 430 + ((i * 37) % 90), sy = 1872 - i * 40, sx = 650 + ((i * 53) % 50) - 25;
  return { tl, w, sy, sx, rot: (((i * 71) % 7) - 3) * 0.9, cor: [TINTA, RUBI, FACE, TINTA][i % 4] };
});
const Livro: React.FC<{ w: number; h: number; cor: string }> = ({ w, h, cor }) => (
  <div style={{ width: w, height: h, background: cor, border: `4px solid ${TINTA}`, boxSizing: "border-box", borderRadius: 4, position: "relative", boxShadow: "0 5px 0 rgba(0,0,0,.35)" }}>
    <div style={{ position: "absolute", left: "12%", top: 0, bottom: 0, width: 10, background: cor === FACE ? TINTA : AMBAR }} />
    <div style={{ position: "absolute", right: "12%", top: 0, bottom: 0, width: 10, background: cor === FACE ? TINTA : AMBAR }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: -4, textAlign: "center", fontFamily: "Anton", fontSize: h * 0.8, lineHeight: 1, color: cor === FACE ? TINTA : FACE }}>§</div>
  </div>
);
const livroLayers = (): Layer[] => LIVROS.map((b) => {
  const [x, y] = mundo(cT1, DLB, 4.2, [b.sx, b.sy]), queda = ((b.sy + 200) * (DLB - 4.2)) / F;
  return H((w, h) => <Livro w={w} h={h} cor={b.cor} />, x, y, DLB - 0.001 * b.sy / 40, (b.w * (DLB - 4.2)) / F, (40 * (DLB - 4.2)) / F,
    { from: b.tl - 0.2, mv: (t: number) => { const p = clamp((t - (b.tl - 0.2)) / 0.2); return { dy: (-queda * (1 - p * p) * F) / DLB, rot: b.rot + 8 * (1 - p) }; } });
});
const [K4X, K4Y] = mundo(cT1, 8.5, 4.2, [205, 2070]), K4HW = (900 * (8.5 - 4.2)) / F;
const kon4 = pose([
  [T3, { expr: "wissend", olhar: [14, -12], cab: 4, boca: "fala" }],
  [57.55, { bd1: -140, bd2: -14, expr: "aha", olhar: [14, -16] }],
  [58.29, { bd1: -6, bd2: -4, expr: "nachdenklich", olhar: [20, 6], cab: 6 }],
  [59.66, { expr: "ueberrascht", cab: 0 }], ...pulo(59.66, 22),
  [60.51, { expr: "wissend", olhar: [12, -16], cab: 4 }],
  [61.75, { bd1: -95, bd2: -60, expr: "aha" }],
  [62.6, { bd1: -6, bd2: -4, expr: "nachdenklich", olhar: [16, -8] }],
]);
const Gesetz: React.FC = () => {
  const t = useNow();
  const dia = (s: string, at: number) => { const p = outC(lin(t, at, at + 0.18));
    return <span style={{ display: "inline-block", padding: "0 6px", background: p > 0 ? RUBI : "transparent", color: p > 0.5 ? FACE : TINTA, transform: `scale(${1 + 0.18 * p * (1 - lin(t, at + 0.3, at + 0.6))})` }}>{s}</span>; };
  return (
    <div style={{ width: 980, height: 620, background: FOLHA, border: `9px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 16px 0 rgba(0,0,0,.45)", fontFamily: "Anton", color: TINTA, padding: "24px 40px", position: "relative" }}>
      <div style={{ fontSize: 88, lineHeight: 1 }}>§ 1</div>
      <div style={{ fontSize: 38, color: "rgba(17,17,17,.6)", margin: "8px 0 12px" }}>(1) Gesetzliche Feiertage sind: …</div>
      <div style={{ fontSize: 58, lineHeight: 1.3, whiteSpace: "nowrap" }}>1. Weihnachtstag ({dia("25.", 60.51)} Dezember),</div>
      <div style={{ fontSize: 58, lineHeight: 1.3, whiteSpace: "nowrap" }}>2. Weihnachtstag ({dia("26.", 61.75)} Dezember)</div>
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 20, fontSize: 38, borderTop: `4px solid ${TINTA}`, paddingTop: 8 }}>SächsSFG § 1 Abs. 1</div>
    </div>
  );
};
const gesetzPos = (t: number): Pos => { const q = outC(lin(t, 59.95, 60.3)); return { sx: 540, sy: -420 + 1030 * q, k: 1, rot: -5 * (1 - q) }; };   // desce de cima: nunca atravessa a faixa da legenda
// a coluna escura que cruza a lente (S4 → S5), presa à tela
const COLUNA = <div style={{ width: 1500, height: 2300, background: TINTA, borderLeft: `14px solid ${AMBAR}`, borderRight: `14px solid ${AMBAR}`, boxSizing: "border-box",
  backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0) 46%, rgba(247,201,72,.35) 47%, rgba(247,201,72,.35) 48%, rgba(0,0,0,0) 49%)` }} />;
const colunaPos = (t: number): Pos => t < T4 ? { sx: 2000 - 1460 * Math.pow(lin(t, 63.12, T4), 1.5), sy: 960 } : { sx: 540 - 1500 * outC(lin(t, T4, 64.05)), sy: 960 };
const cam4: Key[] = [
  K(T3 - 1 / 30, [cT1[0] - 30, cT1[1]], 4.2), K(T3, [cT1[0] - 30, cT1[1]], 4.2), K(57.25, cT1, 4.2, 0, "o"), K(59.72, [cT1[0] + 3, cT1[1]], 4.25, 0, "l"),
  K(63.12, [cT1[0] + 6, cT1[1]], 4.3, 0, "l"), K(T4, [cT1[0] + 90, cT1[1]], 4.3, 0, "i"),
];
const s4: Shot = { a: T3, b: T4, fade: 0, hits: [59.66], focus: DBI, atmos: { poeira: 14, seed: 34, raios: { x: 0.62, ang: 18, forca: 0.35 } },
  layers: [...nitido(BGP("taufbuch")),
    H((w, h) => <Bibel w={w} h={h} />, BIW[0], BIW[1], DBI, BIWW, BIWH),
    ...livroLayers(),
    boneco("konrad", K4X, K4Y, 8.5, K4HW, kon4, { sharp: true }),
    naTela(cam4, 5.95, 980, 620, <Gesetz />, gesetzPos, { from: 59.95 }),
    naTela(cam4, 5.9, 1400, 2300, cheio(FOLHA, 1400, 2300, true), folhaPos, { to: 57.3 }),
    naTela(cam4, 5.9, 1500, 2300, COLUNA, colunaPos, { from: 63.1 })],
  cam: cam4 };

// =====================================================================================================================
// S5 sakristei: a cortiça, as três pistas, o alfinete, o mergulho no «1. SPUR»
// =====================================================================================================================
const DSK = DS.sakristei ?? [40, 38.72, 27.85, 17.49, 6];
const DBO = DSK[1] - 0.03;
const CARDS = [377, 497, 617].map((pxx, i) => ({ w: Wp(pxx, 432, DBO - 0.01), at: [66.35, 66.6, 66.85][i], txt: `${i + 1}. SPUR` }));
const CWW = px(92 * PX, DBO), CWH = px(122 * PX, DBO);
const Karte: React.FC<{ w: number; h: number; at: number; txt: string; pin: boolean }> = ({ w, h, at, txt, pin }) => {
  const t = useNow(), f = lin(t, at, at + 0.22), frente = f >= 0.5, sx = Math.abs(Math.cos(f * Math.PI));
  const pp = pin ? backOut(lin(t, 67.89, 68.05), 2) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scaleX(${Math.max(0.02, sx)})`, background: frente ? FACE : TINTA, border: `${w * 0.035}px solid ${frente ? TINTA : RUBI}`,
        boxSizing: "border-box", boxShadow: "0 6px 0 rgba(0,0,0,.4)" }}>
        {frente ? <div style={{ fontFamily: "Anton", fontSize: w * 0.26, color: TINTA, textAlign: "center", marginTop: h * 0.08, lineHeight: 1 }}>{txt}</div> : null}
      </div>
      <div style={{ position: "absolute", left: w / 2 - w * 0.06, top: -w * 0.02, width: w * 0.12, height: w * 0.12, borderRadius: "50%", background: RUBI, border: `${w * 0.02}px solid ${TINTA}` }} />
      {pp > 0 ? <div style={{ position: "absolute", left: w * 0.3 - w * 0.08, top: h * 0.32 - w * 0.08, width: w * 0.16, height: w * 0.16, borderRadius: "50%", background: RUBI,
        border: `${w * 0.025}px solid ${TINTA}`, transform: `scale(${pp})` }} /> : null}
    </div>
  );
};
const Titel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = backOut(lin(t, 63.8, 64.05), 2);
  return <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.08}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Anton", fontSize: h * 0.52, color: TINTA, whiteSpace: "nowrap", transform: `scale(${0.4 + 0.6 * p})`, opacity: t < 63.8 ? 0 : 1, boxShadow: "0 6px 0 rgba(0,0,0,.4)" }}>WARUM NICHT SEINE GEBURT?</div>;
};
const TIW = Wp(497, 300, DBO - 0.01);
const cS = ponto(Wp(497, 400, DBO), DBO, 12, [540, 600]);
const ALVO: V2 = [CARDS[0].w[0], CARDS[0].w[1] + 0.18 * CWH];
const [K5X, K5Y] = mundo(cS, DSK[3] - 0.02, 12, [330, 2080]), K5HW = (820 * (DSK[3] - 0.02 - 12)) / F;
const kon5 = pose([
  [T4, { expr: "nachdenklich", olhar: [16, -12], cab: 5, boca: "fala" }],
  [63.79, { expr: "skeptisch", olhar: [14, -14] }],
  [66.23, { expr: "wissend", olhar: [16, -16], cab: -3 }],
  [67.53, { expr: "aha", olhar: [18, -18], cab: 4 }],
  [67.89, { bd1: -150, bd2: -12, expr: "begeistert" }], ...pulo(67.89, 18),
]);
const cam5: Key[] = [
  K(T4 - 1 / 30, [cS[0] - 260, cS[1]], 12), K(T4, [cS[0] - 252, cS[1]], 12), K(64.1, cS, 12, 0, "o"), K(66.15, [cS[0] + 4, cS[1]], 12.12, 0, "l"),
  K(67.95, [cS[0] + 8, cS[1]], 12.3, 0, "l"),
  ...mergulho(67.95, B, [cS[0] + 8, cS[1]], 12.3, ALVO, DBO - 0.01, 150).slice(1),
];
const s5: Shot = { a: T4, b: B, fade: 0, focus: DBO, atmos: { poeira: 12, seed: 35, raios: { x: 0.86, ang: 22, forca: 0.32 } },
  layers: [...nitido(BGP("sakristei")),
    H((w, h) => <Titel w={w} h={h} />, TIW[0], TIW[1], DBO - 0.01, px(330 * PX, DBO), px(50 * PX, DBO)),
    ...CARDS.map((c, i) => H((w, h) => <Karte w={w} h={h} at={c.at} txt={c.txt} pin={i === 0} />, c.w[0], c.w[1], DBO - 0.01 - i * 0.001, CWW, CWH)),
    boneco("konrad", K5X, K5Y, DSK[3] - 0.02, K5HW, kon5, { sharp: true }),
    naTela(cam5, 12.6, 1500, 2300, COLUNA, colunaPos, { to: 64.1 }),
    naTela(cam5, 38.5, 1400, 2300, cheio(FACE), () => ({ sx: 540, sy: 960 }), { from: 2051 / 30 })],
  cam: cam5 };

export const CAP3: Shot[] = [s0, s1, s2, s3, s4, s5];
