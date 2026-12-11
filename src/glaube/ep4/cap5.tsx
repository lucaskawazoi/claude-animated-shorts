// Küster Konrad ep. 4, capítulo 5 (quadros 3234–4125, 107,8 → 137,5 s): «Macht», o Fürst e o sinete, Augsburg 1999, o carimbo.
// S1 residenz 107,8 → 113,7 (abre em FACE chapado; a folha cai; Skeptiker «NUR MACHT?», Konrad concorda)
// S2 residenz 113,7 → 117,9 (cartão 1555; o Fürst solta o sinete sobre o mapa de papel no chão: impacto 117,11, Bayern vira RUBI)
// S3 residenz 117,9 → 123,5 (câmera pousa no mapa: BAYERN / NORDEN; «3. SPUR»; o ponto de Augsburg abre e a câmera mergulha)
// S4 augsburg 123,5 → 132,5 (assinatura da declaração; aperto de mão; mergulho no documento)
// S5 hagia 132,5 → 136,9 (Papst e Patriarch; o Bannbrief no altar; o ÚNICO carimbo do episódio em 136,81: impacto)
// S6 hagia 136,9 → 137,5 (a câmera mergulha na tinta: RUBI chapado em 4125)
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { BGP, CARTAO, Cena, DS, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, T, TINTA, AMBAR, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { boneco, pose, pulo, rosto } from "../boneco";
import { Bannbrief, HAGIA, Q } from "./comum";

const A = Q[4] / 30, B = Q[5] / 30;                  // 107,8 e 137,5
const px = (tela: number, d: number) => (tela * d) / 10;
// alvo de câmera que põe o ponto de mundo w (profundidade d) no ponto de tela s, com a câmera em z
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
// o contrário: que ponto de mundo cai em s com a câmera em c, z
const mundo = (c: V2, d: number, z: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => { const c = camAt(cam, t), k = F / Math.max(0.3, d - c[3]); return [540 + (x - c[1]) * k, 960 + (y - c[2]) * k]; };

// Camada presa à TELA (some junto com a câmera): (sx, sy) em px de tela, k = escala na tela, tamanho w × h autorado em px de tela.
type Pos = { sx: number; sy: number; k?: number; rot?: number; o?: number };
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Pos, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], s = F / dist, p = at(t);
    return { dx: (((p.sx - 540) / s + c[1]) * F) / d, dy: (((p.sy - 960) / s + c[2]) * F) / d, s: ((p.k ?? 1) * dist) / d, rot: p.rot, o: p.o };
  },
});
const Pop: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useNow(), q = backOut((t - from) / 0.22, 2), sai = lin(t, to - 0.15, to);
  return <div style={{ transform: `scale(${(0.5 + 0.5 * q) * (1 - 0.15 * sai)})`, opacity: t < from ? 0 : 1 - sai }}>{children}</div>;
};
const cartao = (cam: Key[], txt: string, from: number, to: number, sy: number, size = 84, estilo: React.CSSProperties = CARTAO): Layer =>
  naTela(cam, 5.5, 1000, 200, <div style={{ width: 1000, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Pop from={from} to={to}><div style={{ ...estilo, fontSize: size, whiteSpace: "nowrap", lineHeight: 1.1 }}>{txt}</div></Pop></div>, () => ({ sx: 540, sy }), { from, to: to + 0.05 });

// =====================================================================================================================
// residenz
// =====================================================================================================================
const DR = DS.residenz ?? [40, 38.78, 33.69, 22.02, 6];
const DK = DR[4] - 0.02, KHW = px(520, DK);                              // chão da frente (p4, y ≥ 1227 da pintura)
const [KOX, KOY] = Wp(290, 1320, DK), [SKX, SKY] = Wp(730, 1320, DK);
const fK = rosto(KOX, KOY, KHW), fS = rosto(SKX, SKY, KHW);
const cS = ponto(fS, DK, 1.4, [720, 1370]), cK = ponto(fK, DK, 1.4, [380, 1370]);
const PL = mundo(cS, 5.9, 1.4, [290, 1235]);

// a folha FACE que cai: chapada no quadro 3234 (igual ao fim do cap. 4), cai a partir de 108,15
const folha = (cam: Key[]): Layer => naTela(cam, 5.5, 1500, 2400, <div style={{ width: 1500, height: 2400, background: FACE, boxShadow: "0 0 70px rgba(0,0,0,.55)" }} />,
  (t) => { const q = clamp((t - 108.15) / 0.75); return { sx: 540 + 120 * q * Math.sin(q * 5) + 150 * q, sy: 960 + 2900 * q * q, rot: 16 * q }; }, { to: 109.0 });

const konS1 = pose([
  [A, { expr: "neutral", olhar: [16, -4], cab: 3, boca: "fala" }],
  [108.74, { expr: "verwirrt", olhar: [18, -6] }],
  [110.59, { expr: "nachdenklich", olhar: [18, -2], cab: 4 }],
  [111.79, { expr: "wissend", cab: -7, olhar: [16, -2] }],
  [111.95, { cab: 5 }, 0.12], [112.1, { cab: -5 }, 0.12], [112.25, { cab: 2 }],
  [112.58, { expr: "wissend", bd1: -100, bd2: -35 }],
  [113.15, { expr: "aha", cab: -4 }], ...pulo(113.15, 22),
]);
const skepS1 = pose([
  [A, { expr: "skeptisch", olhar: [-16, 0], cab: -3, bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [108.74, { expr: "wuetend", olhar: [-18, -2] }],
  [109.31, { expr: "skeptisch", cab: -5 }],
  [110.59, { expr: "wuetend", bd1: -135, bd2: -20, be1: 6, be2: 4, cab: 4 }], ...pulo(110.59, 24),
  [111.79, { expr: "skeptisch", bd1: -40, bd2: -100, be1: 40, be2: 100, cab: -3 }],
]);

const cam1: Key[] = [
  K(A, [0, 0], 0), K(108.2, [0, 0], 0.12, 0, "l"),
  K(109.15, cS, 1.4, 0, "o"), K(110.95, [cS[0] + 10, cS[1]], 1.5, 0, "l"),
  K(111.45, cK, 1.4, 0, "o"), K(113.1, [cK[0] - 8, cK[1]], 1.5, 0, "l"),
  K(113.7, [0, -20], 0.3, 0, "o"),
];
const s1: Shot = { a: A, b: 113.7, fade: 0, focus: DK, atmos: { poeira: 12, seed: 71, raios: { x: 0.5, ang: -18, forca: 0.28 } },
  layers: [...nitido(BGP("residenz")),
    boneco("konrad", KOX, KOY, DK, KHW, konS1, { sharp: true, to: 113.85 }),
    boneco("skeptiker", SKX, SKY, DK, KHW, skepS1, { sharp: true, to: 113.85 }),
    T("NUR MACHT?", PL[0], PL[1], 5.9, 58, 110.6, PLACA, 0, 111.9),
    folha(cam1)],
  cam: cam1 };

// ---------- o Fürst, o sinete e o mapa ----------
const DF = DR[2] + 2.5, FHW = (430 * PX * DF) / F, FU = FHW / 627;
const [FX, FY] = Wp(612, 905, DF);
const HAND: V2 = [FX + 246 * FU, FY - 383 * FU];                        // mão com o braço em bd1 −95, bd2 −10
const fuerstP = pose([
  [113.7, { o: 0, expr: "wissend", olhar: [0, 0] }],
  [113.72, { o: 1 }, 0.03],
  [114.65, { expr: "nachdenklich", olhar: [-12, 6] }],
  [115.35, { expr: "wissend", bd1: -95, bd2: -10, olhar: [0, 4] }],
  [115.65, { expr: "ehrfuerchtig" }], ...pulo(115.65, 20),
  [116.8, { bd1: -45, bd2: -6 }, 0.14],
  [117.11, { expr: "wissend", bd1: -6, bd2: -4 }],
]);
const Sinete: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 120 150" width={w} height={h} style={{ overflow: "visible" }}>
    <rect x="44" y="4" width="32" height="58" rx="12" fill={TINTA} />
    <rect x="28" y="58" width="64" height="14" rx="4" fill={TINTA} />
    <rect x="20" y="70" width="80" height="62" rx="8" fill={AMBAR} stroke={TINTA} strokeWidth="7" />
    <circle cx="60" cy="101" r="20" fill="none" stroke={TINTA} strokeWidth="6" />
  </svg>
);

const DM = 5.9, MX = 0, MY = (1500 - 960) * DM / 10, MAPW = 860, MAPH = 1160, PERSP = 1300;
const mp = ([lon, lat]: V2): V2 => [20 + (lon - 5.8) * 0.63 * 144, 30 + (55.0 - lat) * 144];
const ring = (pts: V2[]) => "M" + pts.map((p) => mp(p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const LAND = ring([[7.2,53.25],[7.1,53.6],[8.1,53.7],[8.5,53.6],[8.7,53.87],[9.0,53.85],[8.85,54.1],[8.6,54.3],[9.0,54.5],[8.7,54.9],[9.4,54.8],[9.9,54.8],[10.0,54.45],[10.9,54.35],[10.85,53.95],[11.45,53.95],[12.1,54.15],[12.5,54.45],[13.1,54.3],[13.6,54.6],[14.2,53.92],[14.4,53.3],[14.15,52.85],[14.6,52.45],[14.75,51.7],[15.03,51.25],[14.8,50.87],[14.3,51.0],[13.5,50.7],[12.95,50.4],[12.1,50.3],[12.2,50.1],[12.5,49.7],[12.8,49.35],[13.4,49.0],[13.83,48.77],[13.45,48.55],[13.0,48.25],[12.9,47.75],[13.0,47.48],[12.2,47.65],[11.1,47.4],[10.45,47.57],[10.2,47.28],[9.6,47.55],[9.0,47.7],[8.6,47.75],[8.0,47.56],[7.6,47.6],[7.6,48.0],[7.8,48.6],[8.2,49.0],[7.5,49.1],[6.75,49.15],[6.36,49.5],[6.1,50.05],[6.3,50.5],[6.0,50.75],[5.9,51.05],[6.2,51.5],[5.95,51.83],[6.8,51.95],[7.05,52.25],[6.7,52.55],[7.05,52.65]]);
const BAYERN = ring([[9.0,50.1],[9.5,50.25],[10.05,50.5],[10.45,50.4],[10.85,50.25],[11.25,50.5],[11.9,50.4],[12.1,50.3],[12.2,50.1],[12.5,49.7],[12.8,49.35],[13.4,49.0],[13.83,48.77],[13.45,48.55],[13.0,48.25],[12.9,47.75],[13.0,47.48],[12.2,47.65],[11.1,47.4],[10.45,47.57],[10.2,47.28],[9.6,47.55],[10.1,48.0],[10.0,48.4],[10.45,48.7],[10.2,49.0],[10.1,49.4],[9.5,49.65],[9.3,49.75],[9.05,49.85]]);
const NORD_Y = 30 + 3 * 144;                                                       // o Norden = tudo acima desta linha (lat ≈ 51,8)
const BAYPT = mp([11.2, 49.3]), NORPT = mp([9.8, 53.2]), AUGPT = mp([10.9, 48.37]);
const tiltAt = (t: number) => 58 - 40 * outC(lin(t, 117.3, 118.4));       // 58° (no chão) → 18°
// ponto (px autorados) do mapa → mundo, com a inclinação a (graus)
const mapaMundo = ([mx, my]: V2, a: number): V2 => {
  const r = (a * Math.PI) / 180, x = mx - MAPW / 2, y = my - MAPH / 2, f = PERSP / (PERSP - y * Math.sin(r));
  return [MX + (x * f * DM) / F, MY + (y * Math.cos(r) * f * DM) / F];
};
// ponto do mapa → tela no instante t, com a inclinação do instante
const mapaTela = (cam: Key[], t: number, pt: V2): V2 => proj(cam, t, mapaMundo(pt, tiltAt(t)), DM);
// câmera [x, y] que põe o ponto do mapa (inclinação final de 18°) em s, com a câmera em z
const camMapa = (pt: V2, z: number, [sx, sy]: V2): V2 => { const w = mapaMundo(pt, 18), s = F / (DM - z); return [w[0] - (sx - 540) / s, w[1] - (sy - 960) / s]; };

const Karte: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), a = tiltAt(t), u = backOut(lin(t, 114.0, 114.5), 1.4);
  const rB = 1100 * outC(lin(t, 117.11, 117.55)), rN = 1100 * outC(lin(t, 119.96, 120.4));
  const lab = (txt: string, x: number, y: number, from: number, bg: string, fg: string, fs = 64) => {
    const fo = 1 - lin(t, 122.3, 122.5);
    if (t < from || fo <= 0) return null;
    const k = 0.55 + 0.45 * backOut((t - from) / 0.22, 2), wd = txt.length * fs * 0.5 + 56;
    return <g opacity={fo} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-wd / 2} y={-fs * 0.72} width={wd} height={fs * 1.44} rx="8" fill={bg} stroke={TINTA} strokeWidth="6" />
      <text x="0" y={fs * 0.36} textAnchor="middle" fontFamily="Anton" fontSize={fs} fill={fg}>{txt}</text></g>;
  };
  return (
    <div style={{ width: w, height: h, opacity: t < 114.0 ? 0 : 1, transform: `perspective(${PERSP}px) rotateX(${a}deg) scaleY(${0.25 + 0.75 * u})` }}>
      <svg viewBox={`0 0 ${MAPW} ${MAPH}`} width={w} height={h} style={{ overflow: "visible" }}>
        <defs>
          <clipPath id="de-land"><path d={LAND} /></clipPath><clipPath id="de-bay"><path d={BAYERN} /></clipPath><clipPath id="de-nrd"><rect x="0" y="0" width={MAPW} height={NORD_Y} /></clipPath>
        </defs>
        <path d={LAND} fill="rgba(0,0,0,.35)" transform="translate(0 18)" />
        <path d={LAND} fill={FACE} stroke={FACE} strokeWidth="34" strokeLinejoin="round" />
        <path d={LAND} fill={FOLHA} />
        <g clipPath="url(#de-bay)"><circle cx={BAYPT[0]} cy={BAYPT[1]} r={rB} fill={RUBI} /></g>
        <g clipPath="url(#de-land)"><g clipPath="url(#de-nrd)"><circle cx={NORPT[0]} cy={NORPT[1]} r={rN} fill={TINTA} /></g></g>
        <path d={LAND} fill="none" stroke={TINTA} strokeWidth="9" strokeLinejoin="round" />
        {lab("BAYERN", ...mp([11.3, 49.95]), 117.97, FACE, TINTA, 70)}
        {lab("KATHOLISCH", ...[mp([11.3, 49.95])[0], mp([11.3, 49.95])[1] + 86], 118.73, RUBI, FACE, 52)}
        {lab("NORDEN", ...mp([9.9, 53.4]), 119.72, FACE, TINTA, 70)}
        {lab("EVANGELISCH", ...[mp([9.9, 53.4])[0], mp([9.9, 53.4])[1] + 86], 120.11, TINTA, FACE, 48)}
      </svg>
    </div>
  );
};
const karte = H((w, h) => <Karte w={w} h={h} />, MX, MY, DM, px(MAPW, DM), px(MAPH, DM), { from: 113.95 });

// o sinete que cai: de `de` (tela) até o ponto sobre o mapa (a cada instante), pousa, e sobe e some em tLift
const selo = (cam: Key[], t0: number, t1: number, de: V2, para: (t: number) => V2, tLift: number): Layer =>
  naTela(cam, 5.8, 130, 162, <Sinete w={130} h={162} />, (t) => {
    const p = clamp((t - t0) / (t1 - t0)), b = para(t), k = (0.35 + 0.8 * p), lift = clamp((t - tLift) / 0.4);
    return { sx: de[0] + (b[0] - de[0]) * p, sy: de[1] + (b[1] - 90 * k - de[1]) * p * p - 900 * lift * lift, k, rot: -14 * (1 - p), o: 1 - lift };
  }, { from: t0, to: tLift + 0.45 });

const camR2: Key[] = [
  K(113.7, [0, -20], 0.3), K(114.6, [0, 6], 0.5, 0, "io"), K(116.2, [0, 20], 0.55, 0, "l"),
  K(116.6, [0, 150], 0.5, 0, "o"), K(117.2, [0, 190], 0.42, 0, "l"), K(117.6, [0, 246], 0.3, 0, "o"), K(117.9, [0, 246], 0.3, 0, "l"),
];
const HAND_T = proj(camR2, 116.8, HAND, DF - 0.05);
const fuerst = boneco("fuerst", FX, FY, DF, FHW, fuerstP, { sharp: true });
const baseR = (comFuerst: boolean): Layer[] => [...nitido(BGP("residenz")), ...(comFuerst ? [fuerst] : []), karte];
const s2: Shot = { a: 113.7, b: 117.9, fade: 0.05, hits: [117.11], focus: DK, atmos: { poeira: 12, seed: 72, raios: { x: 0.5, ang: -18, forca: 0.28 } },
  layers: [...baseR(true),
    H((w, h) => <Sinete w={w} h={h} />, HAND[0], HAND[1] - px(40, DF - 0.05), DF - 0.05, px(60, DF - 0.05), px(76, DF - 0.05), { from: 115.5, to: 116.82 }),
    cartao(camR2, "1555", 113.93, 116.6, 330, 150),
    selo(camR2, 116.8, 117.11, HAND_T, (t) => mapaTela(camR2, t, BAYPT), 117.4)],
  cam: camR2 };

// ---------- S3: o mapa ----------
const konS3 = pose([
  [117.9, { expr: "wissend", olhar: [18, -8], cab: 4, boca: "fala" }],
  [117.97, { bd1: -100, bd2: -20, expr: "aha" }], [118.9, { bd1: -6, bd2: -4, expr: "wissend" }],
  [119.72, { bd1: -125, bd2: -20, expr: "aha" }], ...pulo(119.72, 20), [120.9, { bd1: -6, bd2: -4, expr: "nachdenklich" }],
  [122.07, { expr: "verwirrt", olhar: [18, -6] }],
]);
const DKON = 5.85, KONHW = px(430, DKON);
const [KNX, KNY] = mundo(camMapa(mp([11.3, 49.6]), 0.5, [540, 1250]), DKON, 0.5, [175, 1990]);
const AUGW = mapaMundo(AUGPT, 18), DPO = DM - 0.02, HPO = 760;
const camR3: Key[] = [
  K(117.9, [0, 246], 0.3), K(118.0, camMapa(mp([11.3, 49.6]), 0.5, [540, 1250]), 0.5, 0, "o"), K(119.5, camMapa(mp([11.3, 49.6]), 0.55, [540, 1250]), 0.55, 0, "l"),
  K(119.62, camMapa(NORPT, 0.7, [540, 760]), 0.7, 0, "o"), K(121.0, camMapa(NORPT, 0.75, [540, 760]), 0.75, 0, "l"),
  K(121.25, camMapa(mp([10.3, 51.2]), 0.3, [540, 1090]), 0.3, 0, "o"), K(122.6, camMapa(mp([10.3, 51.2]), 0.32, [540, 1090]), 0.32, 0, "l"),
];
const dive3 = mergulho(122.6, 123.5, [camR3[camR3.length - 1][1], camR3[camR3.length - 1][2]], 0.32, AUGW, DPO, HPO);
camR3.push(...dive3.slice(1));
// o ponto de Augsburg: dot RUBI que cresce; abre num círculo com a cena de Augsburg que vira o portal do mergulho
const Ponto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), dot = 34 * backOut(lin(t, 122.0, 122.3), 2) * (1 - lin(t, 122.55, 122.62));
  const abre = outC(lin(t, 122.55, 122.75)), u = lin(t, 122.7, 123.5), r = abre * 34 + 520 * Math.pow(u, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {r > 0 ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="augsburg" w={w} h={h} /></div> : null}
      {r > 0 && r < 330 ? <div style={{ position: "absolute", left: w / 2 - r - 4, top: h / 2 - r - 4, width: 2 * r + 8, height: 2 * r + 8, borderRadius: "50%", boxSizing: "border-box",
        border: `9px solid ${RUBI}`, opacity: 1 - lin(r, 150, 330) }} /> : null}
      {dot > 0.5 ? <div style={{ position: "absolute", left: w / 2 - dot, top: h / 2 - dot, width: 2 * dot, height: 2 * dot, borderRadius: "50%", background: RUBI, border: `6px solid ${TINTA}`, boxSizing: "border-box" }} /> : null}
    </div>
  );
};
const NORTH_AT = (t: number) => mapaTela(camR3, t, NORPT);
const s3: Shot = { a: 117.9, b: 123.5, fade: 0.05, focus: DK, atmos: { poeira: 10, seed: 73, raios: { x: 0.5, ang: -18, forca: 0.25 } },
  layers: [...baseR(false),
    boneco("konrad", KNX, KNY, DKON, KONHW, konS3, { sharp: true }),
    selo(camR3, 119.62, 119.96, [440, -200], NORTH_AT, 120.1),
    H((w, h) => <Ponto w={w} h={h} />, AUGW[0], AUGW[1], DPO, px((HPO * 2) / 3, DPO), px(HPO, DPO), { from: 121.98 }),
    cartao(camR3, "3. SPUR", 121.34, 122.45, 330, 120)],
  cam: camR3 };

// =====================================================================================================================
// augsburg
// =====================================================================================================================
const DA = DS.augsburg ?? [40, 33.96, 17.28, 10.4, 6];
const DP = 14.0, PHW = (280 * PX * DP) / F;
const [KAX, KAY] = Wp(415, 800, DP), [LUX, LUY] = Wp(605, 800, DP);
const DD = DA[3] - 0.04, docW = Wp(512, 975, DD);
const DWW = 620, DHH = 430;
const Erklaerung: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ap = backOut((t - 124.5) / 0.25, 2), s1p = clamp((t - 126.0) / 0.6), s2p = clamp((t - 126.72) / 0.6);
  const bar = (n: number) => Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 9, margin: "11px 0", width: `${[96, 84, 92, 70][i % 4]}%`, background: "rgba(17,17,17,.5)", borderRadius: 4 }} />);
  const sig = (p: number, d: string) => <svg viewBox="0 0 200 80" width={w * 0.4} height={w * 0.16} style={{ overflow: "visible" }}>
    <path d={d} pathLength={1} fill="none" stroke={TINTA} strokeWidth="5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - p} /></svg>;
  return (
    <div style={{ width: w, height: h, background: FOLHA, border: `8px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 12px 0 rgba(0,0,0,.4)", fontFamily: "Anton", color: TINTA, padding: "26px 40px",
      transform: `scale(${0.4 + 0.6 * ap})`, opacity: t < 124.5 ? 0 : 1 }}>
      <div style={{ fontSize: 66, textAlign: "center", lineHeight: 1.02, color: TINTA, opacity: 1 - lin(t, 131.3, 131.5) }}>GEMEINSAME<br />ERKLÄRUNG</div>
      <div style={{ margin: "16px 0 0" }}>{bar(3)}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
        <div style={{ width: "44%", borderBottom: `5px solid ${TINTA}`, height: 84, display: "flex", alignItems: "flex-end" }}>{sig(s1p, "M6 56 C30 4 44 76 66 30 S104 14 120 48 S160 24 190 40")}</div>
        <div style={{ width: "44%", borderBottom: `5px solid ${TINTA}`, height: 84, display: "flex", alignItems: "flex-end" }}>{sig(s2p, "M6 44 C24 74 40 4 70 40 S110 70 130 30 S170 10 192 50")}</div>
      </div>
    </div>
  );
};
const DOCOFF = (ax: number, ay: number): V2 => [docW[0] + ((ax - DWW / 2) * DD) / F, docW[1] + ((ay - DHH / 2) * DD) / F];
const katP = pose([
  [123.5, { o: 0, expr: "neutral", olhar: [14, 0], cab: 2 }], [123.62, { o: 1 }, 0.2],
  [125.51, { expr: "wissend" }],
  [126.0, { bd1: -22, bd2: -62, cab: 8, olhar: [4, 16] }], [126.7, { bd1: -6, bd2: -4, cab: 0, olhar: [14, 0], expr: "wissend" }],
  [128.58, { expr: "aha" }], [130.69, { expr: "ehrfuerchtig" }],
  [131.4, { bd1: -112, bd2: -4, expr: "begeistert" }], ...pulo(131.57, 18),
]);
const luthP = pose([
  [123.5, { o: 0, expr: "neutral", olhar: [-14, 0], cab: -2 }], [123.7, { o: 1 }, 0.2],
  [126.03, { expr: "wissend" }],
  [126.72, { be1: 22, be2: 62, cab: -8, olhar: [-4, 16] }], [127.4, { be1: 6, be2: 4, cab: 0, olhar: [-14, 0], expr: "wissend" }],
  [128.58, { expr: "aha" }], [130.69, { expr: "ehrfuerchtig" }],
  [131.4, { be1: 112, be2: 4, expr: "begeistert" }], ...pulo(131.57, 18),
]);
const fKA = rosto(KAX, KAY, PHW), fLU = rosto(LUX, LUY, PHW);
const midP: V2 = [(fKA[0] + fLU[0]) / 2, (fKA[1] + fLU[1]) / 2];
const camA: Key[] = [
  K(123.5, [0, 0], 0), K(124.3, [0, 10], 0.4, 0, "l"),
  K(124.75, ponto(docW, DD, 3.0, [540, 1430]), 3.0, 0, "o"), K(125.9, ponto(docW, DD, 3.1, [540, 1430]), 3.1, 0, "l"),
  K(125.95, ponto(docW, DD, 3.5, [540, 1480]), 3.5, 0, "o"), K(127.5, ponto(docW, DD, 3.6, [540, 1480]), 3.6, 0, "l"),
  K(127.6, ponto(DOCOFF(310, 90), DD, 3.6, [540, 1330]), 3.6, 0, "o"), K(128.5, ponto(DOCOFF(310, 90), DD, 3.65, [540, 1330]), 3.65, 0, "l"),
  K(128.6, ponto(docW, DD, 3.1, [540, 1430]), 3.1, 0, "o"), K(131.3, ponto(docW, DD, 3.3, [540, 1430]), 3.3, 0, "l"),
  K(131.4, ponto(docW, DD, 3.5, [540, 1440]), 3.5, 0, "o"), K(131.7, ponto(docW, DD, 3.5, [540, 1440]), 3.5, 0, "l"),
];
const B4 = 132.5, HPD = 760;
camA.push(...mergulho(131.7, B4, [camA[camA.length - 1][1], camA[camA.length - 1][2]], 3.5, docW, DD - 0.02, HPD).slice(1));
const PortalDoc: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), u = lin(t, 131.8, B4), r = 20 * outC(lin(t, 131.55, 131.75)) + 520 * Math.pow(u, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {r > 1 ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="hagia" w={w} h={h} /></div> : null}
      {r > 1 && r < 330 ? <div style={{ position: "absolute", left: w / 2 - r - 4, top: h / 2 - r - 4, width: 2 * r + 8, height: 2 * r + 8, borderRadius: "50%", boxSizing: "border-box",
        border: `9px solid ${AMBAR}`, opacity: 1 - lin(r, 150, 330) }} /> : null}
    </div>
  );
};
const s4: Shot = { a: 123.5, b: B4, fade: 0, focus: DD, atmos: { poeira: 14, seed: 74, raios: { x: 0.72, ang: 20, forca: 0.3 } },
  layers: [...nitido(BGP("augsburg")),
    boneco("katholik", KAX, KAY, DP, PHW, katP, { sharp: true }),
    boneco("lutheraner", LUX, LUY, DP, PHW, luthP, { sharp: true }),
    H((w, h) => <Erklaerung w={w} h={h} />, docW[0], docW[1], DD, px(DWW, DD), px(DHH, DD)),
    H((w, h) => <PortalDoc w={w} h={h} />, docW[0], docW[1], DD - 0.02, px((HPD * 2) / 3, DD - 0.02), px(HPD, DD - 0.02), { from: 131.5 }),
    cartao(camA, "AUGSBURG · 31.10.1999", 123.82, 125.5, 330, 64)],
  cam: camA };

// =====================================================================================================================
// hagia
// =====================================================================================================================
const DH = DS.hagia ?? [40, 36.49, 30.01, 14.5, 6];
const DBB = DH[2] - 0.11, DPE = DH[2] - 0.21, DST = DH[2] - 0.15;
const BBW = 520, BBH = 580;                                              // Bannbrief (mundo)
const BBC = Wp(HAGIA.altar[0], 975, DBB);                                // centro; a base fica no tampo do altar
const PEHW = 560;
const [PAX, PAY] = [BBC[0] - 300, Wp(0, 1176, DPE)[1]], [PTX, PTY] = [BBC[0] + 300, Wp(0, 1176, DPE)[1]];
const papstP = pose([
  [B4, { expr: "neutral", olhar: [18, 0], cab: 2, o: 0 }], [134.35, { o: 1 }, 0.12],
  [134.4, { expr: "wissend", bd1: -60, bd2: -30 }], [134.9, { bd1: -6, bd2: -4 }],
  [136.23, { expr: "ehrfuerchtig", cab: 5 }],
  [136.81, { expr: "ueberrascht", cab: 0 }],
]);
const patrP = pose([
  [B4, { expr: "neutral", olhar: [-18, 0], cab: -2, o: 0 }], [134.75, { o: 1 }, 0.12],
  [134.79, { expr: "wissend", be1: 60, be2: 30 }], [135.3, { be1: 6, be2: 4 }],
  [136.23, { expr: "ehrfuerchtig", cab: -5 }],
  [136.81, { expr: "ueberrascht", cab: 0 }],
]);
const STW = 600, STH = 270, STC: V2 = [BBC[0], BBC[1] - 70];
const Carimbo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), bw = w * 0.04;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", border: `${bw}px solid ${RUBI}`, borderRadius: w * 0.02, color: RUBI, fontFamily: "Anton", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", lineHeight: 1, opacity: t < 136.4 ? 0 : 0.96, transform: "rotate(-7deg)" }}>
      <div style={{ fontSize: w * 0.165, letterSpacing: w * 0.004 }}>AUFGEHOBEN</div>
      <div style={{ fontSize: w * 0.15, marginTop: h * 0.03 }}>· 1965 ·</div>
    </div>
  );
};
const altC = ponto(BBC, DBB, 14, [540, 800]);
const camH: Key[] = [
  K(B4, [0, 0], 0), K(133.0, altC, 14, 0, "o"), K(134.2, [altC[0], altC[1]], 14.2, 0, "l"),
  K(134.35, ponto([BBC[0] - 160, BBC[1]], DBB, 14, [540, 930]), 14, 0, "o"), K(134.75, ponto([BBC[0] - 160, BBC[1]], DBB, 14.3, [540, 930]), 14.3, 0, "l"),
  K(134.78, ponto([BBC[0] + 160, BBC[1]], DBB, 14.3, [540, 930]), 14.3, 0, "o"), K(135.2, ponto([BBC[0] + 160, BBC[1]], DBB, 14.6, [540, 930]), 14.6, 0, "l"),
  K(135.3, ponto(BBC, DBB, 20.5, [540, 805]), 20.5, 0, "o"), K(136.9, ponto(BBC, DBB, 20.55, [540, 805]), 20.55, 0, "l"),
];
const carimbo = H((w, h) => <Carimbo w={w} h={h} />, STC[0], STC[1], DST, STW, STH, {
  from: 136.4, mv: (t) => { const p = clamp((t - 136.4) / 0.41), q = p * p * p; return { s: t < 136.81 ? 1 + 1.6 * (1 - q) : 1 - 0.04 * Math.exp(-(t - 136.81) / 0.08), o: clamp(p * 6) }; } });
const hagiaBase = (): Layer[] => [...nitido(BGP("hagia")).map((l, i) => (i >= 3 ? { ...l, mv: (t: number) => ({ o: 1 - lin(t, 132.6, 132.9) }), to: 132.95 } : l)),
  H((w, h) => <Bannbrief w={w} h={h} />, BBC[0], BBC[1], DBB, BBW, BBH),
  boneco("papst", PAX, PAY, DPE, PEHW, papstP, { sharp: true }),
  boneco("patriarch", PTX, PTY, DPE, PEHW, patrP, { sharp: true }),
  carimbo];
const s5: Shot = { a: B4, b: 4107 / 30, fade: 0, hits: [136.81], focus: DBB, atmos: { poeira: 12, seed: 75, raios: { x: 0.5, ang: -18, forca: 0.4 } }, layers: hagiaBase(), cam: camH };

// ---------- S6: a câmera mergulha na tinta ----------
const camH6: Key[] = [K(4107 / 30, ponto(BBC, DBB, 20.55, [540, 805]), 20.55), K(137.0, ponto(BBC, DBB, 20.55, [540, 805]), 20.55, 0, "l"), K(B, ponto(STC, DST, 26.0, [540, 960]), 26.0, 0, "i")];
const Tinta: React.FC = () => {
  const t = useNow(), [sx, sy] = proj(camH6, t, STC, DST), r = 3200 * Math.pow(lin(t, 137.0, 137.42), 2.4);
  return <div style={{ position: "absolute", left: 750 + (sx - 540), top: 1200 + (sy - 960), width: 2 * r, height: 2 * r, marginLeft: -r, marginTop: -r, borderRadius: "50%", background: RUBI }} />;
};
const s6: Shot = { a: 4107 / 30, b: B, fade: 0.05, focus: DBB,
  layers: [...hagiaBase(),
    naTela(camH6, DBB - 0.3, 1500, 2400, <div style={{ width: 1500, height: 2400, position: "relative", overflow: "hidden" }}><Tinta /></div>, () => ({ sx: 540, sy: 960 }), { from: 136.95 }),
    naTela(camH6, DBB - 0.3, 1500, 2400, <div style={{ width: 1500, height: 2400, background: RUBI }} />, () => ({ sx: 540, sy: 960 }), { from: 137.43 })],
  cam: camH6 };

export const CAP5: Shot[] = [s1, s2, s3, s4, s5, s6];
