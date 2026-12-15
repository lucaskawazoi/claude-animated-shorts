import { t, fim, SEC } from "./cinco-base";
// Capítulo 3 de «A 5x2 e a Gol» (Quem Paga?, em pé, filme em camadas, quarta 16/12): SEC.p8.start → SEC.p10.start (p8–p9).
// P · a prensa (cen-divisao, p8): a máquina de divisão vira prensa de holerites. Dois holerites «EMPREGADO: VOCÊ» de pé na
//     mesa da prensa; o pistão «A CONTA» desce em «quebra» (impacto) e racha o «SALÁRIO: IGUAL» do holerite da direita;
//     aperta em «quando a conta aperta»; em «seja querosene» cai o galão «QUEROSENE» em cima do pistão, em «seja lei» o livro
//     «LEI 5x2» (papel «conta nossa» da hora mais cara); o pistão sobe e em «quem a empresa ainda precisa» o da esquerda sai
//     inteiro e o negociador de terno (F, entra andando) carimba «PRECISA» (impacto); o da direita sai partido ao meio. Em
//     «todo patrão» a câmera recua e caem três placas (PADARIA, OFICINA, SALÃO); o pistão bate em «agora» (impacto) e o
//     carimbo «BEM AGORA» desce depois da palavra. Chicote com borrão entre «quem» e «sobra».
// E · a fila de bonés (cen-escada, BG inteiro, p9): bonés pendurados num corrimão por ordem de entrada, do topo da escada
//     (porta de aço) até embaixo; quem narra (A) à direita, o copiloto «NOVATO» embaixo, sob o gancho vazio «ÚLTIMO». Papel
//     do acordo (cláusula 3.2, § 1º, texto 2025/26, o único lido); a caneta vermelha desce pela fila e circula «ÚLTIMO»
//     (impacto); a meia folha «MEIO EXPEDIENTE» desce a fila; carimbo «HIPÓTESE» em «confirmou» (impacto); a meia folha cai
//     nas mãos do novato em «paga»; a porta do topo abre e a câmera mergulha nela: a porta do cofre (capítulo 4).
// Limites de fato: ninguém cai «demitido»; a fila é do acordo (demissão), o meio expediente seguir a fila é HIPÓTESE.
// Impactos: «quebra», «precisa», «agora», «último», «confirmou».
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, BG, mergulhoJanela, outC, clamp } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, DIM, asp, pxc } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz, borrao, duas, Placa } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const A3 = SEC.p8.start, B3 = SEC.p10.start;
const T_QUEBRA = t("p8", "quebra"), T_QUANDO = t("p8", "quando"), F_APERTA = fim("p8", "aperta");
const T_QUER = t("p8", "querosene"), F_QUER = fim("p8", "querosene"), T_LEI = t("p8", "lei"), F_LEI = fim("p8", "lei");
const T_SAL = t("p8", "salário"), T_PRA = t("p8", "pra"), F_AINDA = fim("p8", "ainda"), T_PRECISA = t("p8", "precisa");
const T_E5 = t("p8", "E", 2), T_APERTA2 = t("p8", "aperta", 2), F_CONTA2 = fim("p8", "conta", 2), T_TODO = t("p8", "todo");
const F_BEM = fim("p8", "bem"), T_AGORA = t("p8", "agora"), F_AGORA = fim("p8", "agora");
const T_QUEM9 = t("p9", "quem"), F_QUEM9 = fim("p9", "quem"), F_SOBRA = fim("p9", "sobra");
const T_ACORDO = t("p9", "acordo"), T_DEMISSAO = t("p9", "demissão"), T_ULTIMO = t("p9", "último"), F_ULTIMO = fim("p9", "último");
const T_SE = t("p9", "Se"), T_SEGUIR = t("p9", "seguir"), F_FILA = fim("p9", "fila"), T_NINGUEM = t("p9", "ninguém"), F_NINGUEM = fim("p9", "ninguém");
const T_CONF = t("p9", "confirmou"), T_PAGA = t("p9", "paga"), T_ULTIMO2 = t("p9", "último", 2);
const T_WH = (F_QUEM9 + t("p9", "sobra")) / 2;   // chicote entre «quem» e «sobra» (≈ 67,70)

// =====================================================================================================================
// utilitários (os do mega2.tsx)
// =====================================================================================================================
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
const ESC = cena("cen-escada", [], 1024, 1536);
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
const cabeEm = (c: Cena, folga = 6) => ([x, y]: V2, z: number): V2 => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    if (i === 0 || z > d - 0.3) return;
    const b = (BORDAS as Record<string, number[]>)[`${c.nome}-p${i}`] ?? [1, 1, 1, 1];
    const hx = ((c.h * c.W) / c.H / 2) * d / F - (FRAME.W2 * (d - z)) / F, hy = (c.h / 2) * d / F - (FRAME.H2 * (d - z)) / F;
    if (b[1] > 0.02) x1 = Math.min(x1, hx - folga);
    if (b[3] > 0.02) x0 = Math.max(x0, -hx + folga);
    if (b[0] > 0.02) y0 = Math.max(y0, -hy + folga);
    if (b[2] > 0.02) y1 = Math.min(y1, hy - folga);
  });
  return [Math.max(x0, Math.min(x1, x)), Math.max(y0, Math.min(y1, y))];
};
const KC = (c: Cena) => (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, cabeEm(c)(p, z), z, r, e);
// BG inteiro 1024×1536 a d = 10 (como a rua gelada do mega2): folga de ±260 dos lados e ±240 em cima e embaixo
const kE = (tt: number, p: V2, z: number, r = 0, e?: Key[5]) =>
  K(tt, [Math.max(-250 - 54 * z, Math.min(250 + 54 * z, p[0])), Math.max(-230 - 96 * z, Math.min(230 + 96 * z, p[1]))], z, r, e);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, o: Partial<Layer> & { anda?: (tt: number) => Mv } = {}): Layer => {
  const { anda, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), fl = o.flip ? -1 : 1;
  const cab = (src: string) => -fl * (DIM[src].head![0] - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    ...resto,
    mv: mvW(d, (tt) => { const m = anda?.(tt) ?? {}; return { ...m, dx: cab(qual(poses, tt)) + (m.dx ?? 0) }; }),
  };
};
const entra = (t0: number, t1: number, dx0: number) => (tt: number): Mv => {
  const p = lin(tt, t0, t1);
  return { dx: dx0 * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin((tt - t0) * 11)) * 16 : 0, rot: p > 0 && p < 1 ? 2.5 * Math.sin((tt - t0) * 11) : 0 };
};
const Filtro: React.FC<{ id: string; b: (tt: number) => number }> = ({ id, b }) => {
  const NOW = useNow(), v = Math.max(0, b(NOW));
  return (
    <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
      <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation={`${v.toFixed(1)} ${(v * 0.05).toFixed(2)}`} />
      </filter>
    </svg>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => number): Layer => ({ html: <Filtro id={id} b={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,240,210", ds = [5, 8, 13]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// trilha por quadros-chave [t, x, y, rot] (interpolação suave)
type Q4 = [number, number, number, number];
const trilha = (tt: number, q: Q4[]): [number, number, number] => {
  if (tt <= q[0][0]) return [q[0][1], q[0][2], q[0][3]];
  for (let i = 1; i < q.length; i++) if (tt < q[i][0]) {
    const a = q[i - 1], b = q[i], p = (tt - a[0]) / (b[0] - a[0]), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e];
  }
  const z = q[q.length - 1]; return [z[1], z[2], z[3]];
};
// papéis que entram voando na frente da câmera e saem antes dela andar
const voa = (d: number, a: number, b: number, lado: 1 | -1) => mvW(d, (tt) => {
  const q = 1 - outC(lin(tt, a, a + 0.22)), e = Math.pow(lin(tt, b, b + 0.26), 2);
  return { dx: lado * (q * 110 + e * 90), dy: q * 50 - e * 140, rot: lado * (q * 14 + e * 10), o: 1 - lin(tt, b + 0.05, b + 0.26) };
});

// camada presa na tela (mega2.tsx): centro (x, y) em px do quadro e altura h, qualquer que seja a câmera; entra voando de lado
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s) };
  } });
const pino = (keys: Key[], L: Layer, fy: number, hh: number, a: number, b: number, lado: 1 | -1, sai = true): Layer => {
  const q = (tt: number) => 1 - outC(lin(tt, a, a + 0.22)), e = (tt: number) => (sai ? Math.pow(lin(tt, b, b + 0.26), 2) : 0);
  const P = presa(keys, L, (tt) => ({ x: W() / 2 + lado * (q(tt) * 160 + e(tt) * 140), y: fy * HQ() + q(tt) * 70 - e(tt) * 500, h: hh }));
  return { ...P, mv: (tt) => ({ ...P.mv!(tt), rot: lado * (q(tt) * 14 + e(tt) * 10), o: clamp(lin(tt, a, a + 0.06)) * (sai ? 1 - lin(tt, b + 0.05, b + 0.26) : 1) }) };
};

// ---------- papel, caneta e carimbo ----------
const FOLHA: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 8, color: "#1c1a17",
  boxShadow: "0 22px 50px rgba(0,0,0,.6), inset 0 0 0 2px rgba(120,100,60,.25)" };
const Caneta: React.FC = () => (
  <svg width={40} height={170} viewBox="0 0 40 170" style={{ position: "absolute", left: -6, top: -164, transform: "rotate(28deg)", transformOrigin: "6px 164px" }}>
    <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
    <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
    <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
  </svg>
);
const Circulo: React.FC<{ t0: number; dur?: number; A?: number; esp?: number }> = ({ t0, dur = 0.5, A = 2.8, esp = 7 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur);
  if (p <= 0) return null;
  const fi = ((200 + 360 * p) * Math.PI) / 180, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  const mask = `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`;
  return (
    <>
      <div style={{ position: "absolute", left: "-6%", top: "-22%", width: "112%", height: "144%", borderRadius: "50%", border: `${esp}px solid #d41e1e`,
        boxSizing: "border-box", transform: "rotate(-3deg)", WebkitMaskImage: mask, maskImage: mask }} />
      {p < 1 ? <div style={{ position: "absolute", left: `${-6 + 1.12 * ux}%`, top: `${-22 + 1.44 * uy}%`, width: 0, height: 0 }}><Caneta /></div> : null}
    </>
  );
};
const Marca: React.FC<{ t0: number; dur?: number; A?: number; children: React.ReactNode }> = ({ t0, dur, A, children }) => (
  <span style={{ position: "relative", display: "inline-block" }}>{children}<Circulo t0={t0} dur={dur} A={A} /></span>
);
// carimbo com fundo claro (o Stamp do kit usa multiply e some no escuro)
const Carimbo: React.FC<{ txt: string; t0: number; w: number; h: number; rot?: number; fs?: number }> = ({ txt, t0, w, h, rot = -8, fs }) => {
  const NOW = useNow(), k = 1 + 1.3 * (1 - outC((NOW - t0) / 0.12)), f = fs ?? h * 0.62;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp((NOW - t0) / 0.04) }}>
      <div style={{ ...BALOO, fontSize: f, lineHeight: 1.05, color: "#c81e1e", border: `${f * 0.11}px solid #c81e1e`, borderRadius: f * 0.16,
        padding: `${f * 0.06}px ${f * 0.22}px 0`, background: "rgba(255,248,236,.9)", whiteSpace: "nowrap", letterSpacing: f * 0.04,
        transform: `rotate(${rot}deg) scale(${k})`, boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>{txt}</div>
    </div>
  );
};

// =====================================================================================================================
// P · A PRENSA (A3 → T_WH)
// =====================================================================================================================
const D_M = 13.87 - 0.02, D_PR = D_M - 0.03;
// a prensa inteira numa camada desenhada em px da pintura (x 180–900, y 160–1140)
const X0 = 180, Y0 = 160, PW = 720, PH = 980;
const RAM = { x0: 330, x1: 700, y0: 500, y1: 580 };    // pistão «A CONTA» em repouso
const HOL = { w: 170, h: 230, yb: 940 };               // holerite de pé na mesa (base y = 1000)
const ramY = (tt: number) => {
  const pts: [number, number, string?][] = [[A3, 0], [T_QUEBRA - 0.2, 0], [T_QUEBRA, 132, "i"], [T_QUEBRA + 0.25, 96], [T_QUANDO + 0.05, 96], [F_APERTA, 130],
    [F_QUER, 130], [F_QUER + 0.06, 142], [F_QUER + 0.25, 138], [F_LEI, 138], [F_LEI + 0.06, 148], [F_LEI + 0.3, 146], [T_PRA - 0.15, 0], [T_APERTA2 - 0.1, 0],
    [T_APERTA2 + 0.18, 250, "i"], [F_CONTA2 + 0.05, 250], [T_TODO + 0.1, 0], [T_AGORA - 0.2, 0], [T_AGORA, 195, "i"], [T_WH + 1, 195]];   // «agora»: 195 (não 250), «A CONTA» acima da faixa da legenda
  if (tt <= pts[0][0]) return 0;
  for (let i = 1; i < pts.length; i++) if (tt < pts[i][0]) {
    const a = pts[i - 1], b = pts[i], p = (tt - a[0]) / (b[0] - a[0]);
    const e = b[2] === "i" ? p * p * p : p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    return a[1] + (b[1] - a[1]) * e;
  }
  return pts[pts.length - 1][1];
};
// um holerite (desenho 340×460); parte: "todo" | "cima" | "baixo"; racha: a partir de quando aparece a rachadura do meio
const Holerite: React.FC<{ parte?: "todo" | "cima" | "baixo"; racha?: number; carimbo?: number }> = ({ parte = "todo", racha, carimbo }) => {
  const NOW = useNow(), rachado = racha !== undefined && NOW >= racha;
  const corte = "polygon(0 0, 100% 0, 100% 49%, 88% 53%, 74% 47%, 60% 54%, 46% 48%, 32% 55%, 18% 47%, 6% 53%, 0 49%)";
  const corteB = "polygon(0 49%, 6% 53%, 18% 47%, 32% 55%, 46% 48%, 60% 54%, 74% 47%, 88% 53%, 100% 49%, 100% 100%, 0 100%)";
  const L = (fs: number, txt: React.ReactNode, cor = "#1c1a17", extra: React.CSSProperties = {}) =>
    <div style={{ fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap", color: cor, ...extra }}>{txt}</div>;
  return (
    <div style={{ width: 340, height: 460, position: "relative", clipPath: parte === "cima" ? corte : parte === "baixo" ? corteB : undefined }}>
      <div style={{ ...FOLHA, position: "absolute", inset: 0, padding: "18px 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {L(40, "HOLERITE", "#1c1a17", { letterSpacing: 3 })}
        <div style={{ height: 3, width: "100%", background: "#1c1a17", margin: "4px 0 10px" }} />
        {L(31, "EMPREGADO: VOCÊ")}
        <div style={{ height: 14 }} />
        {L(24, "JORNADA SEMANAL", "#5b5446")}
        {L(46, "44 h → 42 h")}
        <div style={{ height: 14 }} />
        {L(36, "SALÁRIO: IGUAL", "#0d5a2a")}
        <div style={{ flex: 1 }} />
        {L(19, "VALOR DA HORA ........", "#8a7f68")}
      </div>
      {rachado && parte === "todo" ? (
        <svg width={340} height={460} style={{ position: "absolute", left: 0, top: 0 }}>
          <polyline points="0,225 20,244 62,216 108,252 156,220 204,248 252,216 300,244 340,225" fill="none" stroke="#3a1a12"
            strokeWidth={5} strokeDasharray={600} strokeDashoffset={600 * (1 - clamp((NOW - racha!) / 0.12))} />
        </svg>
      ) : null}
      {carimbo !== undefined && NOW >= carimbo ? (
        <div style={{ position: "absolute", left: 0, top: 150, width: 340, height: 150 }}>
          <Carimbo txt="PRECISA" t0={carimbo} w={340} h={150} fs={64} rot={-12} />
        </div>
      ) : null}
    </div>
  );
};
const T_SAI = T_PRA - 0.12, T_PISO = T_E5 + 0.05;
const HOL_E: Q4[] = [[T_SAI, 400, 825, 0], [T_SAI + 0.4, 365, 835, -4], [T_PISO, 365, 835, -4], [T_PISO + 0.4, 300, 1290, -8]];
const HOL_C: Q4[] = [[T_SAI, 620, 825, 0], [T_SAI + 0.4, 705, 760, 13], [T_PISO, 705, 760, 13], [T_PISO + 0.45, 560, 1295, 24]];
const HOL_B: Q4[] = [[T_SAI, 620, 825, 0], [T_SAI + 0.4, 655, 888, -6], [T_PISO, 655, 888, -6], [T_PISO + 0.45, 640, 1310, -10]];
// pesos que caem em cima do pistão (base no topo do pistão), com quique
const cai = (tt: number, t1: number) => {
  if (tt < t1 - 0.3) return null;
  if (tt < t1) return -700 * (1 - Math.pow((tt - (t1 - 0.3)) / 0.3, 2));
  const a = tt - t1; return -Math.abs(Math.sin(a * 16)) * 30 * Math.exp(-a * 9);
};
const Prensa: React.FC = () => {
  const NOW = useNow(), dy = ramY(NOW), rt = RAM.y0 + dy, rb = RAM.y1 + dy;
  const sq = Math.max(0, rb - (HOL.yb - HOL.h)) / HOL.h;                     // quanto o holerite está espremido
  const loc = (x: number, y: number) => ({ left: x - X0, top: y - Y0 });
  const hol = (q: Q4[], parte: "todo" | "cima" | "baixo", extra: { racha?: number; carimbo?: number } = {}) => {
    const [x, y, r] = trilha(NOW, q), s = NOW < T_SAI ? 1 - Math.min(0.12, sq) : 1;
    return (
      <div key={parte + q[0][1]} style={{ position: "absolute", ...loc(x - HOL.w / 2, y - HOL.h / 2), width: HOL.w, height: HOL.h,
        transform: `rotate(${r}deg) scaleY(${s})`, transformOrigin: "50% 100%" }}>
        <div style={{ width: 340, height: 460, transform: `scale(${HOL.w / 340})`, transformOrigin: "0 0" }}><Holerite parte={parte} {...extra} /></div>
      </div>
    );
  };
  const gal = cai(NOW, F_QUER + 0.06), liv = cai(NOW, F_LEI);
  const ACO = "linear-gradient(90deg, #5d6670, #c9d1d9 30%, #8a949e 55%, #4a525a)";
  return (
    <div style={{ width: PW, height: PH, position: "relative" }}>
      {/* cilindros fixos e hastes que descem com o pistão */}
      {[RAM.x0 + 50, RAM.x1 - 50].map((x, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", ...loc(x - 12, 250), width: 24, height: rt - 250, background: ACO, boxShadow: "0 0 8px rgba(0,0,0,.5)" }} />
          <div style={{ position: "absolute", ...loc(x - 26, 210), width: 52, height: 190, borderRadius: 8, background: "linear-gradient(90deg, #3a2a10, #c8a050 35%, #8a6420 60%, #3a2a10)",
            boxShadow: "0 6px 14px rgba(0,0,0,.55)" }} />
        </React.Fragment>
      ))}
      {/* mesa */}
      <div style={{ position: "absolute", ...loc(320, HOL.yb), width: 400, height: 44, borderRadius: 6, background: "linear-gradient(#aeb7c0, #5a636c 60%, #31373d)",
        boxShadow: "0 14px 24px rgba(0,0,0,.6)" }} />
      {hol(HOL_E, "todo", { carimbo: T_PRECISA })}
      {NOW < T_SAI ? hol(HOL_C, "todo", { racha: T_QUEBRA }) : [hol(HOL_C, "cima"), hol(HOL_B, "baixo")]}
      {/* pistão «A CONTA» */}
      <div style={{ ...BALOO, position: "absolute", ...loc(RAM.x0, rt), width: RAM.x1 - RAM.x0, height: RAM.y1 - RAM.y0, borderRadius: 8, boxSizing: "border-box",
        background: "linear-gradient(#e3e8ee, #8d97a2 45%, #4b535c)", border: "4px solid #262b30", boxShadow: "0 18px 30px rgba(0,0,0,.6)",
        display: "flex", alignItems: "center", justifyContent: "center", color: "#7a1010", fontSize: 50, letterSpacing: 4, whiteSpace: "nowrap",
        textShadow: "0 2px 0 rgba(255,255,255,.5)" }}>A CONTA</div>
      {/* galão «QUEROSENE» e livro «LEI 5x2» */}
      {gal !== null ? (
        <div style={{ position: "absolute", ...loc(370, rt - 198 + gal), width: 130, height: 198 }}>
          <Img src={staticFile(FRAME.dir + "q-galao.png")} maxRetries={10} style={{ width: 130, height: 198 }} />
          <div style={{ ...BALOO, position: "absolute", left: 4, top: 92, width: 122, height: 38, background: "#ffd23f", border: "3px solid #1c1a17", borderRadius: 4,
            boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#1c1a17", whiteSpace: "nowrap" }}>QUEROSENE</div>
        </div>
      ) : null}
      {liv !== null ? (
        <div style={{ position: "absolute", ...loc(530, rt - 180 + liv), width: 121, height: 180 }}>
          <Img src={staticFile(FRAME.dir + "q-livro-grosso.png")} maxRetries={10} style={{ width: 121, height: 180 }} />
          <div style={{ ...BALOO, position: "absolute", left: 10, top: 40, width: 92, textAlign: "center", color: "#f5cf6e", lineHeight: 1.05,
            textShadow: "0 2px 0 #3a2406" }}><div style={{ fontSize: 30 }}>LEI</div><div style={{ fontSize: 40 }}>5x2</div></div>
        </div>
      ) : null}
    </div>
  );
};
const PRENSA = Hw(<Prensa />, Wc(DIV, X0 + PW / 2, Y0 + PH / 2, D_PR), D_PR, pw(DIV, PW, D_PR), pw(DIV, PH, D_PR), PW, PH);

// gente: quem narra (A) à direita, de frente para a prensa; o negociador de terno (F) entra pela esquerda e carimba
const D_A = D_M - 0.06, D_F = D_M;
const A_POSES: Pose = [[0, "a-anda"], [T_QUANDO - 0.04, "a-explica"], [T_QUER - 0.04, "a-aponta"], [T_SAL - 0.04, "a-tantofaz"], [T_PRECISA, "a-encara"],
  [T_E5 - 0.04, "a-explica"], [T_TODO - 0.04, "a-aponta"], [T_AGORA, "a-encara"]];
const T_A_ENTRA = A3 + 0.34, T_F_ENTRA = T_SAL - 0.3;
const aP = gente(DIV, A_POSES, 742, 1138, D_A, 470, { flip: true, from: T_A_ENTRA, anda: entra(T_A_ENTRA, T_A_ENTRA + 0.62, pw(DIV, 420, D_A)) });
const fP = gente(DIV, [[0, "f-linha"], [T_PRECISA - 0.12, "f-carimba"], [T_E5 + 0.3, "f-linha"]], 240, 1045, D_F, 430,
  { from: T_F_ENTRA, anda: entra(T_F_ENTRA, T_F_ENTRA + 0.6, -pw(DIV, 380, D_F)) });

// papel «conta nossa» (a hora mais cara), entra voando quando o livro cai
const CN_W = 760, CN_H = 300, T_CN = T_LEI + 0.25, T_CN_SAI = T_PRA - 0.15;
const ContaNossa: React.FC = () => (
  <div style={{ ...FOLHA, width: CN_W, height: CN_H, padding: "14px 30px", textAlign: "center" }}>
    <div style={{ fontSize: 34, lineHeight: 1.15, whiteSpace: "nowrap" }}>LEI 5x2 · para quem fazia 44 h:</div>
    <div style={{ height: 3, background: "#1c1a17", margin: "6px 0 8px" }} />
    <div style={{ fontSize: 44, lineHeight: 1.12, whiteSpace: "nowrap" }}>a hora sai <span style={{ color: "#c81e1e" }}>4,8%</span> mais cara</div>
    <div style={{ fontSize: 44, lineHeight: 1.12, whiteSpace: "nowrap" }}>agora e <span style={{ color: "#c81e1e" }}>10%</span> em 2027</div>
    <div style={{ display: "inline-block", marginTop: 10, fontSize: 26, lineHeight: 1.2, whiteSpace: "nowrap", color: "#fff", background: "#5b5446", borderRadius: 8, padding: "2px 14px" }}>
      conta nossa: 44 ÷ 42 e 44 ÷ 40</div>
  </div>
);

// ---------- câmera da prensa ----------
const kP = KC(DIV);
const PR_C = Wc(DIV, 520, 760, D_PR), HOL_P = Wc(DIV, 510, 820, D_PR), PESO_P = Wc(DIV, 520, 707, D_PR), FE_P = Wc(DIV, 330, 820, D_PR);
const MAQ = Wc(DIV, 512, 640, D_PR);
const C_TODO = mira(MAQ, D_PR, 0.3, 0.5, 0.48);
const camP: Key[] = [
  K(A3, [0, 0], 0, 0),
  kP(T_QUEBRA - 0.05, mira(PR_C, D_PR, 1.6, 0.52, 0.47), 1.6, 0.5, "io"),     // a prensa; o pistão desce (impacto)
  kP(F_APERTA, mira(HOL_P, D_PR, 3.2, 0.5, 0.42), 3.2, -0.4, "io"),           // a conta aperta: os holerites espremidos
  kP(F_QUER - 0.1, mira(PESO_P, D_PR, 2.6, 0.46, 0.5), 2.6, 0.3, "io"),      // sobe: o galão cai
  kP(T_LEI + 0.1, soma(mira(PESO_P, D_PR, 2.6, 0.46, 0.5), [6, 6]), 2.75, 0, "l"),
  kP(T_PRA - 0.45, mira(PESO_P, D_PR, 2.3, 0.46, 0.5), 2.3, 0, "io"),         // o livro cai; o papel da conta nossa por cima
  kP(T_PRA + 0.15, mira(PR_C, D_PR, 2.0, 0.5, 0.45), 2.0, 0, "io"),            // o pistão sobe; os holerites saem
  kP(T_PRECISA + 0.05, mira(FE_P, D_PR, 2.8, 0.5, 0.42), 2.8, -0.6, "o"),     // F carimba «PRECISA» (impacto)
  kP(T_E5 + 0.05, soma(mira(FE_P, D_PR, 2.8, 0.5, 0.42), [8, 4]), 2.95, 0, "l"),
  kP(F_CONTA2, mira(PR_C, D_PR, 1.5, 0.5, 0.45), 1.5, 0, "io"),               // a 5x2 aperta (o pistão bate na mesa vazia)
  kP(T_TODO + 0.55, C_TODO, 0.3, 0.4, "io"),                                    // recua: as placas de todo patrão
  kP(T_AGORA, soma(C_TODO, [0, -6]), 0.55, 0, "o"),                             // agora (impacto)
  kP(T_WH - 0.12, soma(C_TODO, [4, -10]), 0.8, 0, "l"),
];
camP.push(kP(T_WH, soma(C_TODO, [240, -30]), 1.1, 7, "i"));                    // chicote (o borrão faz o resto)
// placas de todo patrão: caem uma a uma em «todo patrão»
const D_PL = 12.6;
const placa = (txt: string, px: number, i: number) => Hw(<Placa txt={txt} t0={T_TODO + 0.05 + i * 0.12} fs={80} />, Wc(DIV, px, 250, D_PL), D_PL,
  pw(DIV, 172, D_PL), pw(DIV, 172 * 300 / 420, D_PL), 420, 300, { from: T_TODO });
// carimbo «BEM AGORA» depois de «agora», no meio do quadro
const cBA = camAt(camP, T_AGORA + 0.3);
const BEM = Hz(<Carimbo txt="BEM AGORA" t0={T_AGORA} w={760} h={220} fs={120} rot={-8} />, ponto([cBA[1], cBA[2], cBA[3]], 8, 0.5, 0.34), 8, 760, 220, cBA[3],
  { from: T_AGORA });
const CN = pino(camP, Hz(<ContaNossa />, [0, 0], 8.6, CN_W, CN_H, 0, { from: T_CN, to: T_CN_SAI + 0.3 }), 0.2, CN_H, T_CN, T_CN_SAI, -1);

const sP: Shot = {
  a: A3, b: T_WH, fade: 0, hits: [T_QUEBRA, T_PRECISA, T_AGORA], focus: D_PR, cam: camP, tone: "url(#c3chP)",
  layers: [filtroL("c3chP", camP, (tt) => sino(tt, T_WH - 0.24, T_WH, T_WH + 1, 48)),
    FONT, ...nitido(fatias(DIV)), ...poeira(14, 37, A3 + 0.3, T_WH + 0.1, "215,235,255"),
    fP, PRENSA, aP, placa("PADARIA", 342, 0), placa("OFICINA", 515, 1), placa("SALÃO", 688, 2), CN, BEM,
  ],
};

// =====================================================================================================================
// E · A FILA DE BONÉS (T_WH → B3), escada escura, BG inteiro
// =====================================================================================================================
const D_BG = 10, D_FILA = 9.6, D_NOV = 9.75, D_AE = 9.0;
// corrimão: do pé da porta (topo da escada) até embaixo, à esquerda; ganchos por ordem de entrada
const FX0 = 180, FY0 = 470, FW = 460, FH = 520;                 // região da camada da fila (px da pintura)
const TOPO: V2 = [432, 548], PE: V2 = [300, 800];               // ponta de cima e de baixo do corrimão
const naFila = (u: number): V2 => [TOPO[0] + (PE[0] - TOPO[0]) * u, TOPO[1] + (PE[1] - TOPO[1]) * u];
const BONES = [0, 0.2, 0.4, 0.6];                               // depois, «…» e o gancho vazio do último
const T_CAN0 = T_DEMISSAO, T_CAN1 = T_ULTIMO;                   // a caneta desce a fila
const T_ME0 = T_SE + 0.05, T_ME1 = F_FILA - 0.1;                // a meia folha «MEIO EXPEDIENTE» desce a fila
const T_MAOS0 = T_PAGA, T_MAOS1 = T_PAGA + 0.35;                // e cai nas mãos do novato
const NOV = { px: 525, py: 1092, ph: 430 };
const Fila: React.FC = () => {
  const NOW = useNow(), loc = (x: number, y: number) => ({ left: x - FX0, top: y - FY0 });
  const [ux, uy] = naFila(1), tagRot = 3 * Math.sin(NOW * 1.6) + (NOW >= T_ULTIMO ? 9 * Math.exp(-3 * (NOW - T_ULTIMO)) * Math.sin(11 * (NOW - T_ULTIMO)) : 0);
  // caneta: ponta em cima de cada boné, descendo até o gancho do último
  const cu = lin(NOW, T_CAN0, T_CAN1), cOn = NOW >= T_CAN0 - 0.15 && NOW < T_ULTIMO + 0.05;
  const [cx, cy] = naFila(cu * 0.97);
  // meia folha: desce a fila e depois cai nas mãos do novato
  const mu = lin(NOW, T_ME0, T_ME1), [mx0, my0] = naFila(mu);
  const mm = outC(lin(NOW, T_MAOS0, T_MAOS1)), mx = mx0 + (NOV.px + 6 - mx0) * mm, my = my0 + 62 + (868 - (my0 + 62)) * mm;
  const meOn = NOW >= T_ME0 - 0.2;
  // no mergulho a etiqueta «ÚLTIMO» e a meia folha somem antes de a câmera cortá-las na borda (antes de 76,5 s)
  const sai = 1 - lin(NOW, T_MERG - 0.14, T_MERG + 0.04), saiT = 1 - lin(NOW, T_PAGA + 0.05, T_PAGA + 0.3);   // a etiqueta encosta na borda antes
  return (
    <div style={{ width: FW, height: FH, position: "relative" }}>
      <svg width={FW} height={FH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs><linearGradient id="c3-latao" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2d88e" /><stop offset=".5" stopColor="#b8862b" /><stop offset="1" stopColor="#5e3f10" /></linearGradient></defs>
        {/* postes do corrimão */}
        {[0, 0.5, 1].map((u) => { const [x, y] = naFila(u); return <rect key={u} x={x - FX0 - 5} y={y - FY0} width={10} height={130 + 70 * u} fill="#3a2a14" />; })}
        <line x1={TOPO[0] - FX0} y1={TOPO[1] - FY0} x2={PE[0] - FX0} y2={PE[1] - FY0} stroke="url(#c3-latao)" strokeWidth={12} strokeLinecap="round" />
        {[...BONES, 1].map((u) => { const [x, y] = naFila(u); return <rect key={"g" + u} x={x - FX0 - 3} y={y - FY0} width={6} height={22 + 10 * u} rx={3} fill="#d9b25a" />; })}
      </svg>
      {BONES.map((u, i) => {
        const [x, y] = naFila(u), w = 82 + 46 * u, h = (w * 719) / 904, bal = 2.5 * Math.sin(NOW * 1.3 + i * 1.7);
        return (
          <div key={i} style={{ position: "absolute", ...loc(x - w / 2, y + 18 + 8 * u), width: w, height: h, transform: `rotate(${bal}deg)`, transformOrigin: "50% 0" }}>
            <Img src={staticFile(FRAME.dir + "q-bone-copiloto.png")} maxRetries={10} style={{ width: w, height: h, filter: "drop-shadow(0 6px 6px rgba(0,0,0,.6))" }} />
            {i === 0 ? <div style={{ ...BALOO, position: "absolute", left: w * 0.5 - 22, top: h * 0.95, width: 44, height: 30, background: "#efe6cf", borderRadius: 4,
              fontSize: 22, lineHeight: "32px", textAlign: "center", color: "#1c1a17" }}>1º</div> : null}
          </div>
        );
      })}
      {/* «…» entre o 4º e o último */}
      {(() => { const [x, y] = naFila(0.8); return <div style={{ ...BALOO, position: "absolute", ...loc(x - 40, y + 14), width: 80, textAlign: "center", fontSize: 54, lineHeight: 1, color: "#d9b25a" }}>…</div>; })()}
      {/* o gancho vazio do último, com a etiqueta */}
      <div style={{ position: "absolute", ...loc(ux - 75, uy + 36), width: 150, height: 52, transform: `rotate(${tagRot}deg)`, transformOrigin: "50% -20px", opacity: saiT }}>
        <div style={{ position: "absolute", left: 74, top: -20, width: 2, height: 22, background: "#efe6cf" }} />
        <div style={{ ...BALOO, width: 150, height: 52, background: "#efe6cf", border: "3px solid #1c1a17", borderRadius: 6, boxSizing: "border-box", fontSize: 32, lineHeight: "50px",
          textAlign: "center", color: "#1c1a17", position: "relative" }}>ÚLTIMO<Circulo t0={T_ULTIMO + 0.02} dur={0.45} A={2.6} esp={6} /></div>
      </div>
      {cOn ? <div style={{ position: "absolute", ...loc(cx, cy - 8), width: 0, height: 0 }}><div style={{ transform: "scale(.8)" }}><Caneta /></div></div> : null}
      {meOn ? (
        <div style={{ ...BALOO, position: "absolute", ...loc(mx - 104, my - 44), width: 208, height: 88, opacity: sai * clamp((NOW - (T_ME0 - 0.2)) / 0.2),
          transform: `rotate(${-6 + 10 * Math.sin(NOW * 2.2) * (1 - mm)}deg)`, clipPath: "polygon(0 0, 100% 0, 100% 86%, 88% 100%, 74% 88%, 60% 100%, 46% 88%, 32% 100%, 18% 88%, 6% 100%, 0 88%)" }}>
          <div style={{ ...FOLHA, width: 208, height: 88, padding: "6px 8px", textAlign: "center" }}>
            <div style={{ fontSize: 24, lineHeight: 1.1, whiteSpace: "nowrap", color: "#c81e1e" }}>MEIO EXPEDIENTE</div>
            <div style={{ fontSize: 24, lineHeight: 1.1, whiteSpace: "nowrap", color: "#c81e1e" }}>MEIO SALÁRIO</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
const FILA = Hw(<Fila />, Wc(ESC, FX0 + FW / 2, FY0 + FH / 2, D_FILA), D_FILA, pw(ESC, FW, D_FILA), pw(ESC, FH, D_FILA), FW, FH, { sharp: true });
// o novato (copiloto mais novo, boné nas mãos) com o crachá «NOVATO»
const Novato: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), iw = h * asp("q-copiloto-b"), ox = (w - iw) / 2, s = 1 + 0.006 * Math.sin(NOW * 2.1);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scaleY(${s})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: ox + iw * 0.1, top: h * 0.965, width: iw * 0.8, height: h * 0.05, background: "radial-gradient(ellipse, rgba(0,0,0,.6), rgba(0,0,0,0) 70%)" }} />
      <Img src={staticFile(FRAME.dir + "q-copiloto-b.png")} maxRetries={10} style={{ position: "absolute", left: ox, top: 0, width: iw, height: h }} />
      <div style={{ ...BALOO, position: "absolute", left: ox + iw * 0.5, top: h * 0.33, width: iw * 0.44, height: h * 0.05, background: "#fdfbf2", border: `${h * 0.004}px solid #1c1a17`,
        borderRadius: h * 0.006, boxSizing: "border-box", fontSize: h * 0.034, lineHeight: `${h * 0.046}px`, textAlign: "center", color: "#1d3a6a", whiteSpace: "nowrap" }}>NOVATO</div>
    </div>
  );
};
const NOVATO = (() => {
  const [x, yF] = Wc(ESC, NOV.px, NOV.py, D_NOV), hw = pw(ESC, NOV.ph, D_NOV), ww = hw * asp("q-copiloto-b") * 1.15;
  return H((w, h) => <Novato w={w} h={h} />, x, yF - hw / 2, D_NOV, ww, hw, { sharp: true });
})();
const A_POSES_E: Pose = [[0, "a-olhatras"], [T_ACORDO - 0.04, "a-le"], [T_DEMISSAO - 0.04, "a-aponta"], [T_SE - 0.04, "a-explica"], [T_NINGUEM - 0.04, "a-encara"]];
const aE = gente(ESC, A_POSES_E, 760, 1130, D_AE, 440, { flip: true });

// a porta de aço no topo da escada: abre e mostra a porta do cofre (janela em pé na escala do capítulo 4, ninguém dentro)
const D_POR = D_BG - 0.03, POR_C = Wc(ESC, 512, 392, D_POR), POR_PH = 232, POR_HP = POR_PH * pxc(ESC) * (D_POR / D_BG);
const POR_PW = (POR_PH * 9) / 16;
const T_ABRE = T_PAGA + 0.1, T_MERG = T_ULTIMO2 - 0.32;
const Batente: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), luz = clamp(lin(NOW, T_ABRE, T_ABRE + 0.3));
  const b = w * 0.16;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", border: `${b}px solid #3c434b`, borderTopWidth: b * 0.98, borderBottomWidth: b * 0.5,
        boxShadow: `inset 0 0 0 ${b * 0.18}px #1a1d21, 0 0 ${w * 0.4 * luz}px ${w * 0.08 * luz}px rgba(120,170,255,${0.5 * luz})` }} />
      {[0.1, 0.3, 0.5, 0.7, 0.9].map((y) => [b * 0.5, w - b * 0.5].map((x) => (
        <div key={`${x}-${y}`} style={{ position: "absolute", left: x - b * 0.12, top: h * y, width: b * 0.24, height: b * 0.24, borderRadius: "50%", background: "#8a949e" }} />)))}
    </div>
  );
};
const Folha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = outC(lin(NOW, T_ABRE, T_ABRE + 0.35));
  if (p >= 1) return null;
  return (
    <div style={{ width: w, height: h, transform: `perspective(${w * 3}px) rotateY(${-100 * p}deg)`, transformOrigin: "0 50%",
      background: "linear-gradient(90deg, #4e5760, #7d8790 40%, #3d454d)", border: `${w * 0.03}px solid #1a1d21`, boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: w * 0.78, top: h * 0.5, width: w * 0.1, height: h * 0.1, borderRadius: w * 0.02, background: "#c9a24a" }} />
    </div>
  );
};
const BATENTE = H((w, h) => <Batente w={w} h={h} />, POR_C[0], POR_C[1], D_POR - 0.02, pw(ESC, POR_PW * 1.5, D_POR - 0.02) , pw(ESC, POR_PH * 1.28, D_POR - 0.02), { sharp: true });
const FOLHA_PORTA = H((w, h) => <Folha w={w} h={h} />, POR_C[0], POR_C[1], D_POR - 0.01, pw(ESC, POR_PW, D_POR - 0.01), pw(ESC, POR_PH, D_POR - 0.01), { sharp: true });

// papel de prova do acordo (o texto lido é o de 2025/26; o de 2026/27 foi aprovado e não foi lido)
const AC_W = 780, AC_H = 410, T_AC = T_ACORDO - 0.06, T_AC_SAI = T_DEMISSAO - 0.08;
const Acordo: React.FC = () => (
  <div style={{ ...FOLHA, width: AC_W, height: AC_H, padding: "14px 34px" }}>
    <div style={{ fontSize: 34, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap" }}>ACORDO COLETIVO · PILOTOS GOL</div>
    <div style={{ fontSize: 25, lineHeight: 1.3, textAlign: "center", whiteSpace: "nowrap", color: "#5b5446" }}>SNA × Gol, 2025/26 · cláusula 3.2, § 1º</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "8px 0 10px" }} />
    <div style={{ fontSize: 34, lineHeight: 1.28 }}>
      <div style={{ whiteSpace: "nowrap" }}>«A redução de força de trabalho sempre</div>
      <div style={{ whiteSpace: "nowrap" }}>ocorrerá <Marca t0={T_AC + 0.6} dur={0.55} A={5.2}>a partir do último copiloto</Marca></div>
      <div style={{ whiteSpace: "nowrap" }}>na Lista Única de Tripulantes</div>
      <div style={{ whiteSpace: "nowrap" }}>Técnicos de Voo (…)»</div>
    </div>
  </div>
);

// ---------- câmera da fila ----------
const Q_C = Wc(ESC, 470, 790, D_FILA), TOPO_P = Wc(ESC, TOPO[0], TOPO[1] + 40, D_FILA), PE_P = Wc(ESC, PE[0] + 110, PE[1], D_FILA);
const NOV_P = Wc(ESC, NOV.px, 760, D_NOV);
const C_Q = mira(Q_C, D_FILA, 0.6, 0.5, 0.47);
const camE: Key[] = [
  kE(T_WH, soma(C_Q, [-260, 30]), 0.9, -6),
  kE(T_WH + 0.32, C_Q, 0.6, 0, "o"),                                      // chicote de volta: a fila inteira
  kE(T_AC, soma(C_Q, [4, -8]), 0.75, 0, "l"),                            // o papel do acordo
  kE(T_AC_SAI - 0.05, soma(C_Q, [12, -18]), 1.0, 0, "l"),
  kE(T_CAN0 + 0.3, mira(TOPO_P, D_FILA, 1.6, 0.5, 0.37), 1.6, 0.4, "io"), // a caneta no 1º boné
  kE(T_ULTIMO + 0.02, mira(PE_P, D_FILA, 1.9, 0.5, 0.34), 1.9, -0.5, "io"), // desce até o último (impacto)
  kE(T_SE - 0.05, soma(mira(PE_P, D_FILA, 1.9, 0.5, 0.34), [8, 6]), 2.0, 0, "l"),
  kE(T_SEGUIR, mira(TOPO_P, D_FILA, 1.4, 0.5, 0.28), 1.4, 0.3, "io"),   // a meia folha sai do topo
  kE(F_FILA, mira(PE_P, D_FILA, 1.6, 0.5, 0.34), 1.6, 0, "io"),         // e desce a fila
  kE(T_CONF + 0.1, soma(C_Q, [0, -20]), 0.3, 0.5, "o"),                   // «HIPÓTESE» (impacto)
  kE(T_PAGA - 0.05, soma(C_Q, [6, -26]), 0.45, 0, "l"),
  kE(T_MERG - 0.02, mira(NOV_P, D_NOV, 1.3, 0.48, 0.56), 1.3, 0, "io"),  // paga quem chegou por último: a meia folha nas mãos
];
const cE0 = camAt(camE, T_MERG);
camE.push(...mergulhoJanela(T_MERG, B3 - 0.03, [cE0[1], cE0[2]], cE0[3], POR_C, D_POR, POR_HP, 9)
  .map((k, i, a) => [k[0], k[1], k[2], k[3], -1.8 * Math.sin((Math.PI * i) / (a.length - 1)), "l"] as Key));
const focoE = (tt: number) => (tt >= T_MERG ? borrao(camE, D_POR, T_MERG, B3 - 0.03, 3)(tt) : D_FILA);
const cAc = camAt(camE, (T_AC + T_AC_SAI) / 2);
const ACORDO = Hz(<Acordo />, ponto([cAc[1], cAc[2], cAc[3]], 5, 0.5, 0.27), 5, AC_W, AC_H, cAc[3], { from: T_AC, to: T_AC_SAI + 0.3, mv: voa(5, T_AC, T_AC_SAI, 1) });
const HIPO0 = presa(camE, Hz(<Carimbo txt="HIPÓTESE" t0={T_CONF} w={800} h={230} fs={124} rot={-9} />, [0, 0], 5, 800, 230, 0, { from: T_CONF, to: T_PAGA + 0.45 }),
  () => ({ x: W() / 2, y: 0.4 * HQ(), h: 230 }));
const HIPO: Layer = { ...HIPO0, mv: (tt) => ({ ...HIPO0.mv!(tt), o: 1 - lin(tt, T_PAGA + 0.1, T_PAGA + 0.4) }) };
// luz fria que desce pela escada (o facho do teto)
const Facho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 0.32 + 0.08 * Math.sin(NOW * 1.3) + 0.25 * clamp(lin(NOW, T_ABRE, T_ABRE + 0.3));
  return <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: o, background: "radial-gradient(ellipse 40% 60% at 50% 30%, rgba(150,190,255,.55), rgba(150,190,255,0) 70%)" }} />;
};
const FACHO = H((w, h) => <Facho w={w} h={h} />, Wc(ESC, 512, 520, 9.9)[0], Wc(ESC, 512, 520, 9.9)[1], 9.9, pw(ESC, 520, 9.9), pw(ESC, 700, 9.9), { sharp: true });

const sE: Shot = {
  a: T_WH, b: B3, fade: 0, hits: [T_ULTIMO, T_CONF], focus: focoE, cam: camE, tone: "url(#c3chE)",
  layers: [filtroL("c3chE", camE, (tt) => sino(tt, T_WH - 1, T_WH, T_WH + 0.3, 48)),
    FONT, { ...BG(ESC.nome, D_BG, ESC.h, 0, ESC.W / ESC.H), sharp: true }, FACHO,
    ...duas(janelaL(COF, [], POR_C[0], POR_C[1], D_POR, POR_HP, 9 / 16, { moldura: "nenhuma" }), T_MERG),
    FOLHA_PORTA, BATENTE, NOVATO, FILA, aE, ...poeira(10, 53, T_WH, T_MERG + 0.1, "190,215,255"), ACORDO, HIPO,
  ],
};

export const SHOTS: Shot[] = [sP, sE];
// para a sonda (o filme não usa)
export const SONDA = { camP, camE, T_WH, A3, B3, POR_C, POR_HP, T_ULTIMO, T_CONF, F_NINGUEM, F_SOBRA, T_SEGUIR, T_LEI, F_AINDA, F_BEM, T_QUEM9 };
