// Küster Konrad ep. 4 · capítulo 2 · quadros 652–1530 (21,73 → 51,0 s) · «Bei Paulus. Korinth…» → o estúdio CHRIST × SKEPTIKER → preto.
// Plano 1 `korinth` (21,73 → 42,10): a gente entra andando (ninguém em quadro por 0,3 s); cartão KORINTH; o rolo desce do alto
//   do quadro com a citação (sem música; a câmera pousa em cada grupo) e quatro estandartes sobem nas palavras; em 36,55 os
//   grupos dão as costas e o piso racha (impacto); «Vier Lager» plano aberto, KEPHAS ganha «= PETRUS»; a rachadura abre em luz.
// Plano 2 `studio` (42,10 → 51,0): a luz encolhe no canhão; em 43,07 o letreiro NUR KLEINIGKEITEN? (impacto); chicote ao CHRIST,
//   chicote ao SKEPTIKER (a mesa com pão, cálice e três pratos afastados); as luzes apagam: preto chapado em 1530.
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, BG, CARTAO, DS, F, FACE, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Chave, Rig } from "../boneco";
import { Papyrus, Q } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;
const A1 = Q[1] / 30, B1 = 1263 / 30, B2 = Q[2] / 30;     // 21,733 · 42,10 · 51,0
const cena = (nome: string, fallback: number[]) => (DS[nome] ? BGP(nome) : BGP(nome, fallback));

// ---------- camada presa à lente (cartão, rolo, luz, escuro): o conteúdo mantém o tamanho em tela ----------
const LW = 1100, LH = 1940;
const fixo = (cam: Key[], d: number, render: (s: number, t: number) => React.ReactNode, ex: Partial<Layer> = {}): Layer => {
  const Inner: React.FC = () => {
    const t = useNow(), c = camAt(cam, t), s = d / Math.max(0.3, d - c[3]);
    return <div style={{ position: "relative", width: LW, height: LH }}>{render(s, t)}</div>;
  };
  return { html: <Inner />, w: LW, h: LH, x: 0, y: 0, d, sharp: true, mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; }, ...ex };
};
// põe `node` no ponto de tela (sx, sy), em tamanho de tela
const noPonto = (s: number, sx: number, sy: number, node: React.ReactNode, extra: React.CSSProperties = {}) => (
  <div style={{ position: "absolute", left: LW / 2 + (sx - 540) / s, top: LH / 2 + (sy - 960) / s, transform: `translate(-50%, -50%) scale(${1 / s})`, ...extra }}>{node}</div>
);
const DL = 5.5;
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => {
  const c = camAt(cam, t), k = F / Math.max(0.3, d - c[3]);
  return [540 + (x - c[1]) * k, 960 + (y - c[2]) * k];
};
// a luz que toma a lente: centro (fx, fy) %, raio r %, opacidade o
const luz = (fx: number, fy: number, r: number, o: number, ang = 0): React.CSSProperties => {
  const mask = `radial-gradient(circle at ${fx}% ${fy}%, #000 0%, #000 ${r}%, rgba(0,0,0,0) ${r * 1.7 + 1}%)`;
  return { position: "absolute", left: 0, top: 0, width: LW, height: LH, opacity: o, maskImage: mask, WebkitMaskImage: mask,
    background: `repeating-conic-gradient(from ${ang}deg at ${fx}% ${fy}%, rgba(255,176,70,.34) 0deg 4deg, rgba(255,176,70,0) 4deg 13deg), ` +
      `radial-gradient(circle at ${fx}% ${fy}%, #fffdf3 0%, #fff3cf ${r * 0.5}%, rgba(255,222,150,.92) ${r}%, rgba(255,205,110,0) ${r * 1.7 + 1}%)` };
};
const pct = (s: number, [sx, sy]: V2): V2 => [50 + ((sx - 540) / (LW * s)) * 100, 50 + ((sy - 960) / (LH * s)) * 100];

// ===================================================================================================================
// PLANO 1 · korinth (21,73 → 42,10)
// ===================================================================================================================
const DT0 = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];
const DK = DS.korinth ?? [40.0, 29.46, 12.73, 7.72, 6.0];
const dF = DK[3] - 0.02, dM = DK[2] - 0.02;          // chão da frente (p3) e chão do meio (p2)
const PYF = 1300, PYM = 1135;                          // pés (pintura) em cada fileira
const HWF = px(560, dF), HWM = px(400, dM);             // tamanho do corpo: 560 px de tela na frente, 400 no meio (z = 0)
// alvo de câmera: o ponto da pintura (ppx, ppy) na profundidade d vai para (sx, sy) de tela com a câmera em z
const alvo = (ppx: number, ppy: number, d: number, z: number, sy: number, sx = 540): V2 => {
  const [x, y] = Wp(ppx, ppy, d), s = (d - z) / 10;
  return [x - (sx - 540) * s, y - (sy - 960) * s];
};
const zFront = 0.6, zMid = 2.4;                         // z de pouso: fileira da frente (corpo ≈ 570 px) e do meio (≈ 450 px)

type Grupo = { sgn: number; nome: string; txt: string; bg: string; fg: string; fila: "f" | "m"; lx: number; fx: number; raise: number; lado: "e" | "d"; t0: [number, number]; fig: [string, string] };
const WCX = 35, WCY = -10, WZ = 0.1;                         // câmera do plano aberto
const sW = (d: number) => 10 / (d - WZ);
// onde ficam o líder e o seguidor para a haste cair no ponto X (px de tela) do plano aberto; sgn = lado da haste no líder
const pos = (fila: "f" | "m", X: number, sgn: number, fdx: number): [number, number] => {
  const d = fila === "f" ? dF : dM, u = (fila === "f" ? HWF : HWM) / 627, xw = WCX + (X - 540) / sW(d) - sgn * 70 * u, l = 512 + xw / ((1.5625 * d) / 10);
  return [l, l + fdx];
};
const GRUPOS: Grupo[] = [
  { nome: "paulus", txt: "PAULUS", bg: RUBI, fg: FACE, fila: "f", sgn: -1, lx: pos("f", 170, -1, 55)[0], fx: pos("f", 170, -1, 55)[1], raise: 28.37, lado: "e", t0: [24.25, 24.6], fig: ["korinther", "korintherin"] },
  { nome: "apollos", txt: "APOLLOS", bg: AMBAR, fg: TINTA, fila: "m", sgn: 1, lx: pos("m", 408, 1, 60)[0], fx: pos("m", 408, 1, 60)[1], raise: 30.28, lado: "e", t0: [24.0, 24.5], fig: ["korinther", "korinther"] },
  { nome: "kephas", txt: "KEPHAS", bg: FACE, fg: TINTA, fila: "m", sgn: 1, lx: pos("m", 672, 1, 60)[0], fx: pos("m", 672, 1, 60)[1], raise: 32.06, lado: "d", t0: [24.3, 24.8], fig: ["korinther", "korintherin"] },
  { nome: "christus", txt: "CHRISTUS", bg: TINTA, fg: AMBAR, fila: "f", sgn: 1, lx: pos("f", 925, 1, -60)[0], fx: pos("f", 925, 1, -60)[1], raise: 34.08, lado: "d", t0: [24.2, 24.9], fig: ["korintherin", "korinther"] },
];
const dFila = (g: Grupo) => (g.fila === "f" ? dF : dM);
const pyFila = (g: Grupo) => (g.fila === "f" ? PYF : PYM);
const hwFila = (g: Grupo) => (g.fila === "f" ? HWF : HWM);
const DUR = 1.4;

const gente = (g: Grupo, i: 0 | 1): Layer => {
  const d = dFila(g), py = pyFila(g), hw = hwFila(g), pxx = i === 0 ? g.lx : g.fx, t0 = g.t0[i];
  const [xw, yF] = Wp(pxx, py, d), xs = Wp(g.lado === "e" ? 120 : 925, py, d)[0];
  const lider = i === 0;
  const chaves: Chave[] = [
    [A1, { expr: "neutral" }], ...andar(t0, DUR),
    [t0 + DUR + 0.1, { expr: "ehrfuerchtig", olhar: [lider ? 8 : -8, -4] }],
    lider ? [g.raise, { expr: "begeistert", bd1: -145, bd2: -8, olhar: [0, -8] }] : [g.raise + 0.12, { expr: "begeistert", be1: 135, be2: 14, bd1: -140, bd2: -10, olhar: [0, -8] }],
    ...pulo(lider ? g.raise : g.raise + 0.12, 28),
    [34.95, { expr: "verwirrt", olhar: [0, -6] }],
    [36.55, { costas: true }],
  ];
  return boneco(g.fig[i], xw, yF, d, hw, pose(chaves), { sharp: true, schild: false, from: t0 - 0.05, caminho: vem(t0, DUR, [xs, yF], [xw, yF]) });
};

// estandarte (gonfalão): a haste atrás da mão, o pano com a palavra; sobe na palavra
const Flag: React.FC<{ w: number; h: number; txt: string; bg: string; fg: string; chF: number; y0F: number }> = ({ w, h, txt, bg, fg, chF, y0F }) => {
  const cw = w * 0.94, ch = h * chF, x0 = (w - cw) / 2, y0 = h * y0F, fs = Math.min(ch * 0.52, (cw * 0.84) / (txt.length * 0.42));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <rect x={w / 2 - h * 0.011} y={0} width={h * 0.022} height={h} fill={TINTA} />
      <rect x={x0 - h * 0.01} y={y0 - h * 0.022} width={cw + h * 0.02} height={h * 0.022} rx={h * 0.011} fill={TINTA} />
      <polygon points={`${x0},${y0} ${x0 + cw},${y0} ${x0 + cw},${y0 + ch} ${w / 2},${y0 + ch * 0.86} ${x0},${y0 + ch}`} fill={bg} stroke={TINTA} strokeWidth={h * 0.012} strokeLinejoin="round" />
      <text x={w / 2} y={y0 + ch * 0.46 + fs * 0.36} textAnchor="middle" fontFamily="Anton" fontSize={fs} fill={fg}>{txt}</text>
    </svg>
  );
};
// os quatro panos têm o mesmo tamanho de tela no plano aberto (210 × 100 px, topo em y 749) e descem de cima, de trás do rolo
const BX_CW = 210, BX_CH = 100, YTOP = 735;
const medidas = (g: Grupo) => {
  const dd = dFila(g), s = sW(dd), hw = hwFila(g), u = hw / 627, [xw, yF] = Wp(g.lx, pyFila(g), dd);
  const feetW = 960 + (yF - WCY) * s, hB = (feetW - YTOP) / s;
  return { dd, s, xp: xw + g.sgn * 70 * u, yF, feetW, hB };
};
const estandarte = (g: Grupo): Layer => {
  const { dd, s, xp, yF, hB } = medidas(g), d = dd - 0.01;
  return H((w, h) => <Flag w={w} h={h} txt={g.txt} bg={g.bg} fg={g.fg} chF={BX_CH / s / hB} y0F={14 / s / hB} />, xp, yF - hB / 2, d, BX_CW / s / 0.94, hB,
    { from: g.raise - 0.02, mv: (t) => ({ dy: (-(1 - outC(lin(t, g.raise, g.raise + 0.4))) * 0.95 * hB * F) / d }) });
};
const etiqueta = (g: Grupo, txt: string, from: number): Layer => {
  const { dd, s, xp, yF, feetW } = medidas(g);
  return T(txt, xp, yF - (feetW - 672) / s, dd - 0.02, 58, from, { ...PLACA, background: AMBAR, padding: "8px 22px", borderWidth: 7, boxShadow: "0 8px 0 rgba(0,0,0,.35)" });
};

// o arauto: entra andando pela direita, para no meio, ergue o rolo e sai
const [XH, YH] = Wp(500, 1335, dF);
const XHS = Wp(1010, 1335, dF)[0], XHE = Wp(1010, 1335, dF)[0];
const cH1 = vem(22.03, 1.7, [XHS, YH], [XH, YH]), cH2 = vem(26.5, 1.4, [XH, YH], [XHE, YH], 1, 1, (p) => p);
const herold = boneco("herold", XH, YH, dF, HWF, pose([
  [A1, { expr: "neutral" }], ...andar(22.03, 1.7), [23.8, { expr: "wissend", olhar: [8, -4] }],
  [25.35, { expr: "ehrfuerchtig", bd1: -120, bd2: -35, olhar: [0, -6] }], [26.4, { expr: "neutral", bd1: -6, bd2: -4 }], ...andar(26.5, 1.4),
]), { sharp: true, schild: false, caminho: (t) => (t < 26.45 ? cH1(t) : cH2(t)) });

// o piso racha entre eles
const Crack: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 36.55, 36.95)), g = lin(t, 40.5, 41.8);
  const d = "M 0.50 0.00 L 0.44 0.10 L 0.54 0.19 L 0.40 0.30 L 0.56 0.41 L 0.38 0.53 L 0.58 0.64 L 0.36 0.76 L 0.55 0.88 L 0.46 1.0";
  const ramo = "M 0.54 0.19 L 0.70 0.24 M 0.40 0.30 L 0.22 0.36 M 0.58 0.64 L 0.80 0.70 M 0.38 0.53 L 0.18 0.60";
  return (
    <svg viewBox="0 0 1 1" width={w} height={h} preserveAspectRatio="none" style={{ overflow: "visible", opacity: t < 36.55 ? 0 : 1 }}>
      <path d={d} pathLength={1} fill="none" stroke={AMBAR} strokeWidth={0.02 + g * 0.16} strokeLinejoin="miter" strokeDasharray="1 1" strokeDashoffset={1 - p} style={{ opacity: g, filter: `blur(${2 + g * 10}px)` }} />
      <path d={d} pathLength={1} fill="none" stroke={TINTA} strokeWidth={0.026 + g * 0.05} strokeLinejoin="miter" strokeDasharray="1 1" strokeDashoffset={1 - p} />
      <path d={d} pathLength={1} fill="none" stroke={g > 0.05 ? "#fffbe6" : "#000"} strokeWidth={0.008 + g * 0.05} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      <path d={ramo} fill="none" stroke={TINTA} strokeWidth={0.014} strokeLinecap="round" style={{ opacity: p }} />
    </svg>
  );
};
const [CRX, CRY] = Wp(512, 1285, dF + 0.009);
const crack = H((w, h) => <Crack w={w} h={h} />, CRX, CRY, dF + 0.009, px(760, dF + 0.009), px(420, dF + 0.009), { from: 36.5 });

// rolo (a carta de Paulo) e cartão, presos à lente
const PEDACOS: [string, number][] = [["daß unter euch einer spricht: ", 26.67], ["Ich bin paulisch, ", 28.15], ["der andere: Ich bin apollisch, ", 29.24],
  ["der dritte: Ich bin kephisch, ", 31.05], ["der vierte: Ich bin christisch. ", 32.98], ["Wie? Ist Christus nun zertrennt?", 34.91]];
const Rolo: React.FC<{ t: number }> = ({ t }) => {
  const p = outC(lin(t, 26.2, 26.72)), sai = lin(t, 36.6, 36.95), W = 940, Hh = 650;
  const idx = PEDACOS.reduce((a, [, s], i) => (t >= s - 0.05 ? i : a), -1);
  return (
    <div style={{ width: W, height: Hh, transform: `translateY(${-sai * 900}px)` }}>
      <div style={{ width: W, height: Hh, clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`, filter: "drop-shadow(0 10px 0 rgba(0,0,0,.35))" }}>
        <Papyrus w={W} h={Hh}>
          <div style={{ fontSize: 56, lineHeight: 1.2 }}>
            {PEDACOS.map(([s], i) => <span key={i} style={{ color: i === idx ? RUBI : i < idx ? TINTA : "rgba(17,17,17,.38)" }}>{s}</span>)}
            <div style={{ fontFamily: "Anton", fontSize: 36, color: RUBI, marginTop: 16, letterSpacing: 2 }}>1. KORINTHER 1,12–13</div>
          </div>
        </Papyrus>
      </div>
    </div>
  );
};
const Brief: React.FC<{ t: number }> = ({ t }) => {
  const q = backOut(lin(t, 22.1, 22.32), 2), sai = lin(t, 26.0, 26.15);
  return (
    <div style={{ transform: `scale(${0.6 + 0.4 * q})`, opacity: q > 0 ? 1 - sai : 0, textAlign: "center" }}>
      <div style={{ ...PLACA, background: AMBAR, fontSize: 54, whiteSpace: "nowrap" }}>BRIEF VON PAULUS</div>
      <div style={{ width: 0, height: 0, margin: "0 auto", borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `34px solid ${TINTA}` }} />
    </div>
  );
};
const Cartao: React.FC<{ t: number }> = ({ t }) => {
  const q = backOut(lin(t, 22.88, 23.1), 2), sai = lin(t, 26.0, 26.15);
  return <div style={{ ...CARTAO, fontSize: 54, whiteSpace: "nowrap", transform: `scale(${0.6 + 0.4 * q})`, opacity: q > 0 ? 1 - sai : 0 }}>KORINTH · UM 55 N. CHR.</div>;
};

// câmera
const aH1 = alvo(500, 1335, dF, 1.3, 1850), aH2 = alvo(500, 1335, dF, 1.5, 1880);
const mid = (g: Grupo) => (g.lx + g.fx) / 2;
const aP = alvo(mid(GRUPOS[0]), PYF, dF, zFront, 1850), aA = alvo(mid(GRUPOS[1]), PYM, dM, zMid, 1730), aK = alvo(mid(GRUPOS[2]), PYM, dM, zMid, 1730), aC = alvo(Math.min(mid(GRUPOS[3]), 700), PYF, dF, zFront, 1850);
const cam1: Key[] = [
  K(A1, [0, 0], 0), K(22.03, [0, 0], 0, 0, "l"),
  K(22.95, aH1, 1.3, 0, "o"), K(24.1, [aH1[0] + 14, aH1[1] - 6], 1.35, 0, "l"),               // pousa no arauto
  K(24.6, [0, -45], 0.3, 0, "o"), K(25.2, [8, -48], 0.32, 0, "l"),                               // a gente da casa chega
  K(25.4, aH2, 1.5, 0, "o"), K(26.3, [aH2[0] + 6, aH2[1] - 4], 1.52, 0, "l"),                   // ergue o rolo
  K(26.62, aP, zFront, 0, "o"), K(28.9, [aP[0] + 14, aP[1] - 8], zFront + 0.05, 0, "l"),        // Paulus
  K(29.3, aA, zMid, 0, "o"), K(30.95, [aA[0] + 12, aA[1] - 8], zMid + 0.1, 0, "l"),               // Apollos
  K(31.25, aK, zMid, 0, "o"), K(32.75, [aK[0] - 12, aK[1] - 8], zMid + 0.1, 0, "l"),        // Kephas
  K(33.1, aC, zFront, 0, "o"), K(34.7, [aC[0] - 12, aC[1] - 8], zFront + 0.05, 0, "l"),                // Christus
  K(35.25, [WCX, WCY], WZ, 0, "o"), K(36.9, [WCX, WCY], WZ + 0.02, 0, "l"),                                // «Wie? Ist Christus nun zertrennt?»: abre
  K(39.0, [WCX, WCY], WZ + 0.05, 0, "l"), K(41.2, [WCX, WCY], WZ + 0.1, 0, "l"),                              // Vier Lager
  K(B1, alvo(512, 1285, dF, 4.8, 960), 4.8, 0, "i"),                                          // mergulha na rachadura
];
const REFL: V2 = Wp(110, 36, DT0[1]);
const lenteLuz = fixo(cam1, DL, (s, t) => {
  const r = 3 + 160 * outC(lin(t, 41.55, B1)), c0 = proj(cam1, t, [CRX, CRY], dF), c1 = proj(cam2, B1, REFL, DT0[1]), u = outC(lin(t, 41.75, B1));
  const [fx, fy] = pct(s, [c0[0] + (c1[0] - c0[0]) * u, c0[1] + (c1[1] - c0[1]) * u]);
  return <div style={luz(fx, fy, r, lin(t, 41.5, 41.75), t * 50)} />;
}, { from: 41.5 });

const s1: Shot = { a: A1, b: B1, fade: 0, hits: [36.55], atmos: { poeira: 14, seed: 21 }, focus: 8, cam: cam1,
  layers: [...nitido(cena("korinth", [40.0, 29.46, 12.73, 7.72, 6.0])),
    crack,
    ...GRUPOS.flatMap((g) => [gente(g, 1), gente(g, 0)]),
    ...GRUPOS.map(estandarte),
    etiqueta(GRUPOS[2], "= PETRUS", 39.32),
    herold,
    fixo(cam1, DL, (s, t) => noPonto(s, 540, 250, <Cartao t={t} />), { from: 22.85, to: 26.2 }),
    fixo(cam1, DL, (s, t) => noPonto(s, 540, 440, <Brief t={t} />), { from: 22.08, to: 26.2 }),
    fixo(cam1, DL, (s, t) => noPonto(s, 540, 380, <Rolo t={t} />), { from: 26.15, to: 37.0 }),
    lenteLuz] };

// ===================================================================================================================
// PLANO 2 · studio (42,10 → 51,0)
// ===================================================================================================================
const DT = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];
const KD = DT[4] - 0.02, KH = px(560, KD), [KX, KY0] = Wp(512, 1336, KD), KY = KY0 - 135;
const PD = DT[2] + 0.9, PHh = px(700, PD);
const [CX, CY] = Wp(271, 680, PD), [SX, SY] = Wp(756, 680, PD);
const fC = rosto(CX, CY, PHh), fS = rosto(SX, SY, PHh), fK = rosto(KX, KY, KH);
const closeP = (f: V2, z: number): V2 => [f[0], f[1] + (400 * (PD - z)) / 10];

const kon = pose([
  [B1, { expr: "verwirrt", olhar: [-8, -14], cab: -3 }],
  [43.07, { expr: "schock", olhar: [0, -6], cab: 0, bd1: -40, be1: 40, bd2: -30, be2: 30 }], ...pulo(43.07, 34),
  [43.47, { expr: "nachdenklich", olhar: [-22, -6], cab: -8, bd1: -6, be1: 6, bd2: -4, be2: 4 }],           // «Christen»: olha o CHRIST
  [46.59, { expr: "wissend", olhar: [-10, -4], cab: -3 }],                                                  // «Christus»
  [47.43, { expr: "skeptisch", olhar: [22, -6], cab: 8 }],                                                  // «Skeptiker»: olha o outro lado
  [49.2, { expr: "verwirrt", olhar: [-20, -4], cab: -7 }], [49.83, { expr: "ueberrascht", olhar: [0, -8], cab: 0 }],
  [50.2, { expr: "nachdenklich", olhar: [-22, -4], cab: -8 }], [50.42, { olhar: [22, -4], cab: 8 }],         // olha de um lado para o outro
]);
const christ = pose([
  [B1, { expr: "neutral", olhar: [12, 0], cab: 3 }],
  [43.07, { expr: "ueberrascht", olhar: [0, -4] }],
  [43.47, { expr: "begeistert", bd1: -128, bd2: -20, olhar: [0, -6] }],                                       // «Christen»
  [44.54, { expr: "wissend", bd1: -40, bd2: -112 }],                                                        // «Uns trennen…»: mão no peito
  [45.57, { expr: "begeistert", bd1: -142, bd2: -14, be1: 142, be2: 14 }], ...pulo(45.57, 26),               // «wir glauben doch»
  [46.59, { expr: "ehrfuerchtig", bd1: -40, bd2: -112, be1: 6, be2: 4 }],                                    // «Christus»
  [47.43, { expr: "skeptisch", bd1: -6, bd2: -4, olhar: [18, 0], cab: 2 }],
  [49.83, { expr: "schock", olhar: [18, -14] }],
]);
const skep = pose([
  [B1, { expr: "skeptisch", olhar: [-12, 0], cab: -3 }],
  [43.07, { expr: "wuetend" }],
  [43.47, { expr: "skeptisch", bd1: -40, bd2: -100, be1: 40, be2: 100, olhar: [-18, 0] }],                    // braços cruzados
  [47.01, { expr: "ueberrascht", olhar: [-20, -4] }],
  [47.43, { expr: "wuetend", be1: 128, be2: 20, bd1: -6, bd2: -4, olhar: [0, -4] }],                           // «Skeptiker»
  [48.51, { expr: "skeptisch", be1: 40, be2: 110 }],                                                        // «Warum»
  [49.83, { expr: "begeistert", be1: 140, be2: 16, bd1: -140, bd2: -16 }], ...pulo(49.83, 24),               // «Abendmahl»
  [50.3, { expr: "wissend", bd1: -62, bd2: -60, be1: 62, be2: 60 }],
]);

const LETD = DT[1] - 0.5, [LTX, LTY] = Wp(535, 262, LETD);
const LETREIRO: React.CSSProperties = { color: "#ffe9a8", textShadow: "0 0 18px #ffd34d, 0 0 42px #ff9a2a" };
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 43.07, 43.3), 2.2);
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Anton", lineHeight: 1.05,
      transform: `scale(${0.6 + 0.4 * q})`, opacity: t < 43.07 ? 0 : 1 - lin(t, 44.0, 44.25), ...LETREIRO }}>
      <div style={{ fontSize: h * 0.30 }}>NUR</div><div style={{ fontSize: h * 0.21, whiteSpace: "nowrap" }}>KLEINIGKEITEN?</div>
    </div>
  );
};
const Sobe: React.FC<{ txt: string; from: number; to: number; w: number; h: number; style: React.CSSProperties }> = ({ txt, from, to, w, h, style }) => {
  const t = useNow(), q = backOut(lin(t, from, from + 0.22), 2.2), sai = lin(t, to - 0.15, to);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center",
      transform: `translateY(${(1 - q) * h * 0.9 + sai * h * 0.6}px) scale(${0.5 + 0.5 * q})`, opacity: q > 0 ? 1 - sai : 0 }}>
      <div style={{ ...PLACA, fontSize: h * 0.52, whiteSpace: "nowrap", ...style }}>{txt}</div>
    </div>
  );
};
const PLD = PD - 0.1;
const placa = (txt: string, f: V2, from: number, to: number, style: React.CSSProperties) =>
  H((w, h) => <Sobe txt={txt} from={from} to={to} w={w} h={h} style={style} />, f[0], f[1] - 0.45 * PHh, PLD, px(640, PLD), px(120, PLD), { from, to });

// a mesa: pão e cálice no meio, três pratos afastados (dois nas pontas, o terceiro empurrado para fora, no chão)
const TD = DT[2] - 0.02, [TX, TY] = Wp(512, 925, TD), TWW = px(1180, TD) * 0.9, THH = px(740, TD) * 0.9;
const Mesa: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 600 380" width={w} height={h} style={{ overflow: "visible" }}>
    <rect x={70} y={210} width={22} height={150} fill={TINTA} /><rect x={508} y={210} width={22} height={150} fill={TINTA} />
    <rect x={20} y={186} width={560} height={30} rx={5} fill={FACE} stroke={TINTA} strokeWidth={7} />
    <ellipse cx={86} cy={182} rx={52} ry={11} fill="#fffaf0" stroke={TINTA} strokeWidth={5} />
    <ellipse cx={514} cy={182} rx={52} ry={11} fill="#fffaf0" stroke={TINTA} strokeWidth={5} />
    <ellipse cx={150} cy={366} rx={60} ry={12} fill="#fffaf0" stroke={TINTA} strokeWidth={5} />
    <ellipse cx={262} cy={160} rx={58} ry={27} fill={AMBAR} stroke={TINTA} strokeWidth={6} />
    <path d="M 238 152 Q 262 138 288 152" fill="none" stroke={TINTA} strokeWidth={4} />
    <path d="M 330 100 L 380 100 L 372 142 Q 355 156 338 142 Z" fill={RUBI} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
    <rect x={352} y={146} width={6} height={22} fill={TINTA} /><ellipse cx={355} cy={172} rx={26} ry={7} fill={TINTA} />
  </svg>
);
const mesa = H((w, h) => <Mesa w={w} h={h} />, TX, TY - THH * 0.47, TD, TWW, THH);

const cam2: Key[] = [
  K(B1, [-260, -560], 0.5, 0), K(42.95, [-40, -150], 0.72, 0, "o"),
  K(43.07, [-30, -160], 0.74, 0, "l"), K(43.4, [0, -130], 0.9, 0, "l"),
  K(43.82, [0, -130], 0.9, 0, "l"), K(44.07, closeP(fC, 3.2), 3.2, -2, "o"), K(44.9, [fC[0] + 14, closeP(fC, 3.3)[1] - 12], 3.3, 0, "l"),     // chicote: CHRIST
  K(45.3, [fC[0] + 40, closeP(fC, 2.9)[1] - 40], 2.9, 1, "o"), K(46.95, [fC[0] + 50, closeP(fC, 2.95)[1] - 46], 2.95, 0, "l"),
  K(47.17, [0, -330], 1.4, 0, "l"), K(47.46, closeP(fS, 3.2), 3.2, 2, "o"),                                // chicote: SKEPTIKER (passa pela mesa)
  K(48.7, [fS[0] - 14, closeP(fS, 3.3)[1] - 12], 3.3, 0, "l"), K(49.05, [fS[0] - 40, closeP(fS, 2.9)[1] - 40], 2.9, -1, "o"),
  K(49.55, [fS[0] - 50, closeP(fS, 2.95)[1] - 46], 2.95, 0, "l"),
  K(49.82, [fS[0] * 0.62, -780], 2.4, 0, "o"), K(50.05, [fS[0] * 0.62 + 8, -784], 2.45, 0, "l"),              // a mesa à vista
  K(50.3, [0, -75], 0.9, 0, "o"), K(B2, [0, -77], 0.92, 0, "l"),                                          // o Konrad olha de lado a lado
];
const Refletor = (s: number, t: number) => {
  const q = outC(lin(t, B1, 42.85)), [fx, fy] = pct(s, proj(cam2, t, REFL, DT[1]));
  return <div style={luz(fx, fy, 160 * (1 - q) + 3, 1 - lin(t, 42.75, 42.95), t * 50)} />;
};
// luzes apagam: escuro com foco âmbar no Konrad, depois preto chapado
const Escuro = (s: number, t: number) => {
  const [fx, fy] = pct(s, proj(cam2, t, [KX, KY - KH * 0.55], KD)), o = outC(lin(t, 50.58, 50.72));
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, opacity: o,
    background: `radial-gradient(ellipse 17% 21% at ${fx}% ${fy}%, rgba(255,196,90,.30) 0%, rgba(255,180,70,.16) 55%, rgba(6,8,14,.94) 100%)` }} />;
};
const Preto = (_s: number, t: number) => <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: "#000", opacity: lin(t, 50.78, 50.95) }} />;

const s2: Shot = { a: B1, b: B2, fade: 0, hits: [43.07], atmos: { poeira: 16, seed: 63 }, cam: cam2,
  focus: (t) => (t < 43.6 ? 12 : t < 47.3 ? PD : t < 47.5 ? KD + 2 : t < 50.0 ? PD : KD),
  layers: [...cena("studio", [40.0, 40.0, 25.58, 11.84, 6.0]),
    H((w, h) => <Letreiro w={w} h={h} />, LTX, LTY, LETD, px(500, LETD), px(300, LETD), { from: 43.0 }),
    mesa,
    boneco("christ", CX, CY, PD, PHh, christ, { sharp: true }),
    boneco("skeptiker", SX, SY, PD, PHh, skep, { sharp: true }),
    placa("DERSELBE CHRISTUS!", fC, 46.25, 47.25, { transform: "rotate(-4deg)" }),
    placa("UND DAS ABENDMAHL?", fS, 49.83, 50.5, { background: RUBI, color: FACE, transform: "rotate(4deg)" }),
    { ...fixo(cam2, KD + 0.01, Escuro), from: 50.55 },
    boneco("konrad", KX, KY, KD, KH, kon, { sharp: true }),
    { ...fixo(cam2, DL, Refletor), to: 42.97 },
    { ...fixo(cam2, DL, Preto), from: 50.76 }] };

void BG; void T; void rosto; void ({} as Chave); void ({} as Rig);
export const CAP2: Shot[] = [s1, s2];
