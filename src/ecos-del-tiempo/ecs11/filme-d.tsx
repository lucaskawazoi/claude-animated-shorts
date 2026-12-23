// ECS11, capítulo D (T_D → T_COLCHA): a pelea na praça e os nove chapéus; as tochas; as 96 marcas que viram bandeira; a cobija outra
// vez, o deserto, La Ascensión; e o fio no chão, que desta vez são eles que cruzam, acordados.
import "./medidas";
import React from "react";
import { Img } from "remotion";
import type { Key, Layer, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { Hc, KV, largura, ver } from "./pecas";
import type { Cam } from "./pecas";
import { CEN, CH, D, DF, FONTES, img } from "./comum";
import { Bandera } from "./banderas";
import { CamaView } from "./colcha";
import { em, fim, MARINO, q, T_COLCHA, T_D, TINTA, U } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { clamp, outC } from "../vertical/kit";

// ---------- ferramentas do capítulo (as mesmas do A) ----------
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const io = (p: number) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const mola = (t: number, t0: number, a: number) => (t < t0 ? 0 : a * Math.exp(-6.5 * (t - t0)) * Math.sin(21 * (t - t0)));
const passo = (t: number, per: number, k = 0) => (Math.floor(t / per + k) % 2 ? "2" : "1");
// folha do tamanho da pintura (1024×1536): tudo dentro dela se escreve em px da pintura
const Lz = (c: Cena, node: React.ReactNode, d: number, extra: Partial<Layer> = {}): Layer =>
  Hc(c, (w, h) => <div style={{ width: w, height: h, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transform: `scale(${w / 1024})`, transformOrigin: "0 0" }}>{node}</div></div>, [512, 768], d, 1024, 1536, extra);
type ImP = { s: string; x: number; y: number; ph: number; rot?: number; o?: number; sx?: number; sy?: number; sk?: number; filtro?: string; clip?: string };
const Im: React.FC<ImP> = ({ s, x, y, ph, rot = 0, o = 1, sx = 1, sy = 1, sk = 0, filtro, clip }) => {
  const w = largura({ src: s, px: 0, py: 0, ph, d: 1 });
  return <Img src={img(s)} maxRetries={10} style={{ position: "absolute", left: x - w / 2, top: y - ph, width: w, height: ph, opacity: o, filter: filtro, clipPath: clip, transform: `rotate(${rot}deg) skewX(${sk}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }} />;
};
const Somb: React.FC<{ x: number; y: number; w: number; f?: number; k?: number }> = ({ x, y, w, f = 0.5, k = 0.14 }) =>
  <div style={{ position: "absolute", left: x - w / 2, top: y - (w * k) / 2, width: w, height: w * k, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(20,10,5,${f}), rgba(20,10,5,0) 70%)` }} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1024} height={1536} viewBox="0 0 1024 1536" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
const Esc: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y}px`, transform: `scale(${s})` }}>{children}</div>;
const Polvo: React.FC<{ x: number; y: number; t0: number; n?: number; r?: number; cor?: string; seed?: number; dur?: number }> = ({ x, y, t0, n = 9, r = 60, cor = "214,176,120", seed = 1, dur = 0.75 }) => {
  const t = useNow(), p = (t - t0) / dur; if (p <= 0 || p >= 1) return null;
  return <>{Array.from({ length: n }, (_, i) => { const lado = (i / (n - 1)) * 2 - 1, k = outC(p), s = r * (0.35 + 0.9 * k) * (0.6 + 0.6 * r01(i, seed));
    return <div key={i} style={{ position: "absolute", left: x + lado * r * (0.8 + 2.2 * k) - s, top: y - r * (0.15 + 0.7 * k * r01(i, seed + 2)) - s, width: 2 * s, height: 2 * s, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.75), rgba(${cor},0) 68%)`, opacity: (1 - p) * 0.9 }} />; })}</>;
};
// pó rasteiro que o vento leva, da esquerda para a direita
const Viento: React.FC<{ y0: number; y1: number; n?: number; cor?: string; f?: number; vel?: number; seed?: number }> = ({ y0, y1, n = 14, cor = "244,214,164", f = 0.4, vel = 1, seed = 3 }) => { const t = useNow();
  return <>{Array.from({ length: n }, (_, i) => { const u = (t * vel * (0.34 + 0.3 * r01(i, seed)) + r01(i, seed + 1)) % 1, w = 150 + 220 * r01(i, seed + 2), h = w * (0.1 + 0.07 * r01(i, seed + 4));
    return <div key={i} style={{ position: "absolute", left: -260 + 1500 * u - w / 2, top: mix(y0, y1, r01(i, seed + 3)) - h / 2 + 9 * Math.sin(t * 3 + i), width: w, height: h, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(${cor},.8), rgba(${cor},0) 70%)`, opacity: f * Math.sin(Math.PI * u) }} />; })}
    <Svg>{Array.from({ length: n * 3 }, (_, i) => { const u = (t * vel * (0.7 + 0.6 * r01(i, seed + 5)) + r01(i, seed + 6)) % 1; return <ellipse key={i} cx={-60 + 1150 * u} cy={mix(y0, y1, r01(i, seed + 7)) - 26 * Math.abs(Math.sin(u * 14 + i))} rx={2.4 + 2 * r01(i, seed + 8)} ry={1.5} fill={`rgb(${cor})`} opacity={0.8 * Math.sin(Math.PI * u)} />; })}</Svg></>; };
const folha = (c: Cena): Layer[] => [FONTES, Lz(c, <Img src={img(`${c.nome}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536 }} />, CH)];
// câmera que cresce por igual (exponencial) até um ponto: o alvo desliza da posição que tinha na tela para o centro
const zoomA = (c: Cena, t0: number, t1: number, de: V2, m0: number, para: V2, m1: number, n = 26): Key[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, e = u * u * (3 - 2 * u), m = m0 * Math.pow(m1 / m0, e);
  return KV(t0 + (t1 - t0) * u, ver(c, [para[0] - ((para[0] - de[0]) * m0 * (1 - e)) / m, para[1] - ((para[1] - de[1]) * m0 * (1 - e)) / m], CH, m), 0, "l"); });

const PLA = CEN("cen-plaza-alba"), NOC = CEN("cen-plaza-noche"), ACU = CEN("cen-acuerdo"), CUA = CEN("cen-cuarto"), DES = CEN("cen-desierto"), ASC = CEN("cen-ascension");

// ---------- D1 · una pelea por las elecciones · balazos ----------
const T_PLA = em("plaza, una pelea"), T_PEL = em("una pelea"), T_ELE = em("elecciones"), T_BAL = q(em("balazos") + 0.06), T_NUE = q(em("nueve muertos") - 0.12), T_PERS = q(em("A muchos vecinos") - 0.08);
// os seis chapéus dos desenhos do susto, recortados: [desenho, x0, y0, x1, y1] em fração; giro que os deixa deitados
const CHAP: [string, number, number, number, number, number][] = [["bando-a-2", 0.085, 0, 0.322, 0.207, 37], ["bando-a-2", 0.425, 0.008, 0.682, 0.236, 34], ["bando-a-2", 0.735, 0.095, 1, 0.283, 20], ["bando-b-2", 0.02, 0, 0.224, 0.163, 22], ["bando-b-2", 0.355, 0, 0.558, 0.169, -27], ["bando-b-2", 0.695, 0.055, 0.902, 0.239, -31]];
const RAZ: Record<string, number> = { "bando-a-2": 946 / 939, "bando-b-2": 957 / 904 };
const Sombrero: React.FC<{ k: number; x: number; y: number; w: number; rot: number; ar?: number }> = ({ k, x, y, w, rot, ar = 0 }) => {
  const [s, x0, y0, x1, y1, nivel] = CHAP[k], W = w / (x1 - x0), H = W / RAZ[s], h = (y1 - y0) * H;
  return <><Somb x={x} y={y - 2} w={w * 1.5} f={0.9 * (1 - 0.85 * clamp(ar / 90))} k={0.26} /><div style={{ position: "absolute", left: x - w / 2, top: y - (Math.cos((rot * Math.PI) / 180) < -0.5 ? 0.4 : 0.2) * w - h / 2 - ar, width: w, height: h, overflow: "hidden", clipPath: k > 3 ? "polygon(0 0, 100% 0, 100% 100%, 30% 100%, 16% 62%, 0 62%)" : undefined, transform: `rotate(${rot + nivel}deg)` }}><Img src={img(s)} maxRetries={10} style={{ position: "absolute", left: -x0 * W, top: -y0 * H, width: W, height: H }} /></div></>;
};
// nove, exatos: [recorte, x, chão, largura, giro]; o 4 é o que rola. Do fundo para a frente
const NUEVE: [number, number, number, number, number][] = [[2, 262, 1004, 74, -4], [5, 768, 1012, 78, 5], [1, 392, 1020, 78, 186], [3, 640, 1004, 72, -5], [0, 306, 1092, 104, -6], [4, 752, 1100, 108, 4], [0, 618, 1108, 104, 187], [1, 318, 1290, 146, 5], [4, 690, 1304, 146, -3]];
const RUEDA = 8, PHB = 420, YG = 1330, AXG = 301, BXG = 738;
const Grupo: React.FC<{ l: "a" | "b" }> = ({ l }) => {
  const t = useNow(), a = l === "a", s = a ? -1 : 1, k = a ? 0 : 1.7, p = outC(lin(t, T_D - 0.35, T_PLA + 0.12)), anda = p < 0.97 ? 1 : 0, run = Math.max(0, t - T_BAL - 0.24 - (a ? 0 : 0.07));
  const lan = Math.max(0, Math.sin(t * 8.2 + k)) ** 2, x = (a ? AXG : BXG) + s * (1 - p) * 330 + s * (330 * run + 760 * run * run) - s * 22 * lan * (1 - anda), y = YG - (anda ? 13 * Math.abs(Math.sin(t * 13 + k)) : run > 0 ? 22 * Math.abs(Math.sin(t * 15 + k)) : 7 * lan);
  if (run > 1.1) return null;
  if (t < T_BAL) return <><Somb x={x} y={YG} w={450} /><Im s={`bando-${l}-1`} x={x} y={y} ph={PHB} sk={-s * -1 * (anda ? 3 : 7 * lan - 2)} rot={anda ? 1.6 * Math.sin(t * 13 + k) : 0} /></>;
  const clip = a ? "polygon(0 20.7%, 38% 20.7%, 38% 23.8%, 69.5% 23.8%, 69.5% 28.6%, 100% 28.6%, 100% 100%, 0 100%)" : "polygon(0 17.4%, 61% 17.4%, 61% 24.2%, 100% 24.2%, 100% 100%, 0 100%)";
  return <><Somb x={x} y={YG} w={450} /><Im s={`bando-${l}-2`} x={x} y={y + 10 * (1 - outC(lin(t, T_BAL, T_BAL + 0.2)))} ph={PHB} sx={run > 0 ? -1 : 1} sk={run > 0 ? -s * 9 : 0} rot={run > 0 ? 2 * Math.sin(t * 15) : mola(t, T_BAL, 4)} clip={clip} /></>;
};
const Vuelan: React.FC = () => { const t = useNow(); if (t < T_BAL) return null;
  return <>{NUEVE.map(([k, xf, yf, wf, r], i) => { const fora = i >= 6 || i === 2, a = CHAP[k], g = k < 3 ? [AXG, 946 / 939] : [BXG, 957 / 904], x0 = fora ? (xf < 512 ? 60 : 960) : g[0] + ((a[1] + a[3]) / 2 - 0.5) * PHB * g[1], y0 = fora ? 1180 : YG - PHB * (1 - a[4]) + 20, w0 = fora ? wf : (a[3] - a[1]) * PHB * g[1];
    const t0 = T_BAL + (fora ? 0.12 : 0), t1 = t0 + 0.82 + 0.07 * (i % 5), u = lin(t, t0, t1), xx = i === RUEDA ? 850 : xf, alto = (fora ? 260 : 330) * 4 * u * (1 - u) + (u >= 1 ? Math.abs(mola(t, t1, 16)) : 0);
    return u <= 0 ? null : <React.Fragment key={i}><Sombrero k={k} x={mix(x0, xx, u)} y={mix(fora ? y0 : YG, yf, u)} w={mix(w0, wf, u)} rot={r + (1 - u) * (i % 2 ? 420 : -390)} ar={alto + (fora ? 0 : (1 - u) * (YG - y0) - (1 - u) * 34)} /></React.Fragment>; })}</>; };
// a urna e as cédulas
const URN0: V2 = [515, 1292], URN1: V2 = [494, 1062], T_URN = T_ELE + 0.86;
const Urna: React.FC = () => { const t = useNow(), u = lin(t, T_ELE, T_URN), e = u, x = mix(URN0[0], URN1[0], e), y = mix(URN0[1], URN1[1], e), alto = 330 * 4 * u * (1 - u) + (u <= 0 ? 0 : Math.abs(mola(t, T_URN, 10))), s = mix(1, 0.62, e), rot = 98 * outC(u) + 360 * (u < 1 ? u : 1) + (t < T_ELE ? 2.5 * Math.sin(t * 13) * lin(t, T_PEL, T_ELE) : 0);
  return <><Somb x={x} y={y - 2} w={150 * s} f={0.55 * (1 - clamp(alto / 400))} k={0.2} /><Svg><g transform={`translate(${x} ${y - alto - 46 * s}) rotate(${rot}) scale(${s})`} stroke="#2f1b0e" strokeWidth={5} strokeLinejoin="round"><rect x={-56} y={-40} width={112} height={86} rx={5} fill="#8a5630" /><path d="M -50 -14 L 50 -14 M -50 18 L 50 18" stroke="#5f3819" strokeWidth={3} /><rect x={-62} y={-54} width={124} height={20} rx={5} fill="#a56c3c" /><rect x={-22} y={-49} width={44} height={8} rx={3} fill="#1c0f07" strokeWidth={0} />
    <rect x={-42} y={-10} width={84} height={34} rx={3} fill="#efe2c2" strokeWidth={3} /><text x={0} y={17} textAnchor="middle" fontFamily="Baloo" fontWeight={800} fontSize={27} fill="#2a1c12" stroke="none">VOTOS</text></g></Svg></>; };
const Cedulas: React.FC<{ pocas?: boolean }> = ({ pocas }) => { const t = useNow();
  return <Svg>{Array.from({ length: 36 }, (_, i) => { if (pocas && ![4, 9, 13, 21, 26, 31].includes(i)) return null; const T = 0.85 + 0.75 * r01(i, 6), u = lin(t, T_ELE + 0.02 + 0.3 * r01(i, 9), T_ELE + 0.02 + 0.3 * r01(i, 9) + T); if (u <= 0) return null; const xf = 130 + 770 * r01(i, 2), yf = i % 3 ? 985 + 190 * r01(i, 3) : 1215 + 230 * r01(i, 3), k = mix(0.5, 1, (yf - 985) / 460), x = mix(512, xf, outC(u) * 0.9 + 0.1 * u) + 16 * Math.sin(u * 11 + i) * (1 - u), y = mix(1130, yf, u) - 4 * (260 + 170 * r01(i, 4)) * u * (1 - u), pousa = u >= 1;
    return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k} ${k * (pousa ? 0.4 : 0.35 + 0.65 * Math.abs(Math.cos(u * 11 + i)))}) rotate(${((r01(i, 5) - 0.5) * 120 + (1 - u) * 400).toFixed(1)})`}>{pousa ? <rect x={-17} y={-22} width={40} height={54} fill="rgba(20,10,4,.4)" /> : null}<rect x={-20} y={-28} width={40} height={54} fill="#f0e6cc" stroke="#6b5433" strokeWidth={2} /><path d="M -12 -15 H 12 M -12 -5 H 12 M -12 5 H 4" stroke="#6a5a45" strokeWidth={2.6} /></g>; })}</Svg>; };
const D1: Shot = {
  a: T_D, b: T_NUE, focus: 10, fade: 0, desf: () => 0, tone: "sepia(.42) saturate(1.45) brightness(1.03) contrast(1.06)",
  cam: [KV(T_D, ver(PLA, [515, 855], D, 0.905)), KV(T_PEL - 0.14, ver(PLA, [515, 885], D, 0.98), 0, "l"), KV(T_PEL + 0.1, ver(PLA, [372, 1015], D, 2.25), -2, "io"), KV(em("por las elecciones") - 0.04, ver(PLA, [380, 1012], D, 2.35), -2, "l"), KV(em("por las elecciones") + 0.16, ver(PLA, [665, 1008], D, 2.3), 2, "io"), KV(T_ELE - 0.06, ver(PLA, [660, 1006], D, 2.38), 2, "l"),
    KV(T_ELE + 0.16, ver(PLA, [515, 985], D, 1.18), 0, "o"), KV(T_BAL - 0.03, ver(PLA, [515, 990], D, 1.26), 0, "l"), KV(T_BAL + 0.14, ver(PLA, [515, 878], D, 0.96), 0, "o"), KV(T_NUE, ver(PLA, [515, 880], D, 0.99), 0, "l")],
  layers: [...folha(PLA), Lz(PLA, <><Urna /><Grupo l="a" /><Grupo l="b" /><Cedulas /><Vuelan />{[[AXG - 90, 1], [BXG + 90, 5]].map(([x, s]) => <React.Fragment key={x}><Polvo x={x} y={YG} t0={T_PLA + 0.08} r={60} seed={s} /><Polvo x={x} y={YG} t0={T_BAL + 0.26} r={110} n={12} seed={s + 2} dur={1.1} /></React.Fragment>)}</>, D),
    Lz(PLA, <div style={{ position: "absolute", inset: -900, background: "#fff" }} />, DF - 0.5, { from: T_BAL - U / 2, to: T_BAL + 1.5 * U })],
  hits: [T_BAL], flash: [], linhas: false, atmos: { poeira: 22, raios: { x: 0.8, ang: 20, forca: 0.45 } },
};
// ---------- D2 · nueve muertos: nada se mexe além do pó e do último chapéu ----------
const T_PARA = T_NUE + 1.0;
const Quedan: React.FC = () => { const t = useNow(), p = outC(lin(t, T_NUE - 0.25, T_PARA));
  return <>{NUEVE.map(([k, x, y, w, r], i) => { const v = i === RUEDA ? (1 - p) * 220 : 0, g = i === RUEDA ? (v / (w * 0.5)) * 57.3 + mola(t, T_PARA - 0.25, 9) : 0; return <Sombrero key={i} k={k} x={x + v} y={y} w={w} rot={r + g} ar={i === RUEDA ? 9 * Math.abs(Math.sin((g * Math.PI) / 180)) : 0} />; })}</>; };
const D2: Shot = {
  a: T_NUE, b: T_PERS, focus: 10, fade: 0, desf: () => 0, tone: "sepia(.34) saturate(.8) brightness(1.16) contrast(1.02)",
  cam: [KV(T_NUE, ver(PLA, [715, 1212], D, 2.0)), KV(T_NUE + 0.42, ver(PLA, [690, 1205], D, 1.95), 0, "l"), KV(T_NUE + 1.35, ver(PLA, [512, 938], D, 1.04), 0, "io"), KV(T_PERS, ver(PLA, [512, 952], D, 1.075), 0, "l")],
  layers: [...folha(PLA), Lz(PLA, <><Cedulas pocas /><Urna /><Quedan /><Viento y0={985} y1={1420} n={12} cor="214,196,170" f={0.5} vel={0.5} /></>, D)],
  atmos: { poeira: 26 },
};

// ---------- D3 · los empezaron a perseguir ----------
const T_VENT = q(em("los empezaron") - 0.02), T_NOV = q(em("Y noventa y seis") - 0.08), T_CIERRA = em("perseguir. Y noventa") + 0.3;
const Antorcha: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => { const t = useNow(), a = 1 + 0.16 * Math.sin(t * 31 + k) + 0.08 * Math.sin(t * 47 + k * 2), b = 7 * Math.sin(t * 19 + k);
  return <><div style={{ position: "absolute", left: x - 260 * s, top: y - 300 * s, width: 520 * s, height: 520 * s, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,170,60,.62), rgba(255,120,30,.2) 38%, rgba(255,110,20,0) 68%)", opacity: 0.8 + 0.2 * a - 0.2 }} />
    <Svg><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -5 0 L 5 0 L 3 150 L -3 150 Z" fill="#1d100a" /><rect x={-10} y={-10} width={20} height={26} rx={5} fill="#3a2012" /><path d={`M -17 0 C -26 -26 ${-8 + b} ${-44 * a} ${b} ${-82 * a} C ${12 + b} ${-46 * a} 27 -26 17 0 Q 0 11 -17 0 Z`} fill="#ff9226" /><path d={`M -9 0 C -13 -15 ${-4 + b / 2} ${-26 * a} ${b / 2} ${-48 * a} C ${7 + b / 2} ${-26 * a} 14 -14 9 0 Q 0 6 -9 0 Z`} fill="#ffe08a" /></g></Svg></>; };
const Turba: React.FC = () => { const t = useNow(), u = t - T_PERS, s = 0.78 + 0.2 * u;
  return <Esc x={512} y={1180} s={s}>{([["b", 830, 1215, 330, 2.1], ["a", 215, 1215, 330, 0.9], ["b", 500, 1330, 420, 0]] as [string, number, number, number, number][]).map(([l, x, y, ph, k]) => <React.Fragment key={x}><Antorcha x={x + ph * 0.34} y={y - ph * 1.04 - 8 * Math.abs(Math.sin(t * 12 + k))} s={ph / 400} k={k} /><Im s={`bando-${l}-1`} x={x} y={y - 9 * Math.abs(Math.sin(t * 12 + k))} ph={ph} rot={1.5 * Math.sin(t * 12 + k)} filtro="brightness(.62) sepia(.65) saturate(1.7)" /><Antorcha x={x - ph * 0.42} y={y - ph * 0.86 - 8 * Math.abs(Math.sin(t * 12 + k + 1))} s={ph / 420} k={k + 3} /></React.Fragment>)}</Esc>; };
const D3a: Shot = {
  a: T_PERS, b: T_VENT, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_PERS, ver(NOC, [512, 930], D, 1.06), -1), KV(T_VENT, ver(NOC, [512, 985], D, 1.24), -1.6, "l")],
  layers: [...folha(NOC), Lz(NOC, <div style={{ position: "absolute", inset: -300, background: "linear-gradient(rgba(5,8,26,.7), rgba(10,8,20,.42))" }} />, D + 0.03), Lz(NOC, <Turba />, D)],
  atmos: { poeira: 14 },
};
// a janela por fora: três caras lá dentro, as tochas passam na frente, os postigos batem
const VX = 316, VY = 392, VW = 448, VH = 336;
const xT = (t: number) => mix(60, 1010, lin(t, T_VENT - 0.1, T_NOV + 0.05));
const Ventanal: React.FC = () => { const t = useNow(), ph = 560, w = (ph * 1205) / 978, x0 = VX + VW / 2 - w / 2, C = [0, 0.295, 0.655, 1], luz = Math.exp(-(((xT(t) - 540) / 330) ** 2)), c = t < T_CIERRA ? 0 : Math.min(1, ((t - T_CIERRA) / 0.13) ** 2), hoja = mix(0.17, 0.5, c) * VW, mad = "#5a3719";
  return <><div style={{ position: "absolute", left: VX, top: VY, width: VW, height: VH, overflow: "hidden", background: "radial-gradient(circle at 50% 30%, #7a4a20, #2b170b 75%)" }}>
      {[1, 0, 2].map((i) => { const a = C[i] * w, b = C[i + 1] * w, ag = 26 * outC(lin(t, em("perseguir. Y noventa") - 0.1 + i * 0.05, em("perseguir. Y noventa") + 0.1 + i * 0.05)), dx = [92, 0, -86][i] + 3 * Math.sin(t * 24 + i * 2);
        return <div key={i} style={{ position: "absolute", left: x0 - VX + a + dx, top: 34 + ag + 3 * Math.sin(t * 5 + i), width: b - a, height: ph, overflow: "hidden", transformOrigin: "50% 60%", transform: `rotate(${1.4 * Math.sin(t * 3 + i * 2)}deg)` }}><Img src={img(t >= em("empezaron") + i * 0.09 ? "vec-fila-2" : "vec-fila-1")} maxRetries={10} style={{ position: "absolute", left: -a, top: 0, width: w, height: ph }} /></div>; })}
      <div style={{ position: "absolute", inset: 0, background: `rgba(20,12,30,${0.42 * (1 - luz)})` }} /><div style={{ position: "absolute", left: xT(t) - VX - 330, top: -120, width: 660, height: 660, background: "radial-gradient(circle, rgba(255,150,50,.6), rgba(255,130,40,0) 66%)", mixBlendMode: "screen" }} /></div>
    <Svg><g stroke="#2a170a" strokeWidth={5} strokeLinejoin="round">{([[VX - 22, VY - 26, VW + 44, 30], [VX - 34, VY + VH - 4, VW + 68, 34], [VX - 22, VY, 24, VH], [VX + VW - 2, VY, 24, VH]] as number[][]).map(([x, y, w1, h1]) => <rect key={`${x}-${y}`} x={x} y={y} width={w1} height={h1} rx={4} fill={mad} />)}
      {[0, 1].map((i) => <g key={i} transform={`translate(${i ? VX + VW : VX} 0) scale(${i ? -1 : 1} 1)`}><rect x={c > 0 ? 0 : -hoja - 20} y={VY + 2} width={hoja} height={VH - 6} fill="#74491f" />{[0.33, 0.66].map((k) => <path key={k} d={`M ${(c > 0 ? 0 : -hoja - 20) + hoja * k} ${VY + 6} V ${VY + VH - 8}`} strokeWidth={3} />)}{[60, VH - 70].map((dy) => <rect key={dy} x={(c > 0 ? 0 : -hoja - 20) + 4} y={VY + dy} width={hoja - 8} height={20} fill="#8a5a2a" strokeWidth={3} />)}</g>)}</g></Svg></>; };
const Pasan: React.FC = () => { const t = useNow(), x = xT(t), b = (k: number) => 9 * Math.abs(Math.sin(t * 13 + k));
  return <><Antorcha x={x + 205} y={742 - b(1)} s={1.15} k={2} /><Im s="bando-b-1" x={x} y={1400 - b(0)} ph={620} sx={-1} rot={1.5 * Math.sin(t * 13)} filtro="brightness(.07)" /><Antorcha x={x - 190} y={760 - b(0)} s={1} k={5} /></>; };
const Pared: React.FC = () => { const t = useNow(); return <><div style={{ position: "absolute", inset: -300, background: "rgba(12,14,44,.52)" }} /><div style={{ position: "absolute", left: xT(t) - 620, top: 180, width: 1240, height: 1100, background: "radial-gradient(ellipse, rgba(255,140,40,.55), rgba(255,120,30,0) 66%)", mixBlendMode: "screen" }} /></>; };
const D3b: Shot = {
  a: T_VENT, b: T_NOV, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_VENT, ver(ACU, [530, 735], D, 1.33)), KV(T_CIERRA - 0.02, ver(ACU, [540, 700], D, 1.55), 0, "l"), KV(T_CIERRA + 0.16, ver(ACU, [540, 705], D, 1.47), 0, "o"), KV(T_NOV, ver(ACU, [540, 700], D, 1.52), 0, "l")],
  layers: [...folha(ACU), Lz(ACU, <Pared />, CH - 0.01), Lz(ACU, <Ventanal />, D), Lz(ACU, <Pasan />, DF)],
  atmos: { poeira: 10 },
};

// ---------- D4 · 96 familias firmaron una petición · la bandera mexicana ----------
const T_ROL = q(em("seis familias") + 0.12), T_M0 = T_ROL + 0.2, T_M1 = em("petición") + 0.42, T_BAN = em("bandera mexicana") - 0.04, T_ENT = q(em("Entonces Sebastián") - 0.1);
const T_LUZ = T_NOV - 5;
const Lampara: React.FC = () => { const t = useNow(), a = 26 * Math.sin((t - T_LUZ) * 2.4); return <div style={{ position: "absolute", left: 512 - 420 + a, top: 60, width: 840, height: 1100, background: "radial-gradient(ellipse at 50% 22%, rgba(255,196,110,.5), rgba(255,170,80,.14) 45%, rgba(255,160,70,0) 70%)", mixBlendMode: "screen", opacity: 0.85 + 0.12 * Math.sin(t * 9) }} />; };
const Mesa: React.FC<{ y?: number }> = ({ y = 1452 }) => <Im s="obj-mesa-larga" x={512} y={y} ph={270} />;
const T_FIR = [T_NOV + 0.42, T_NOV + 0.72];
const Firma: React.FC = () => { const t = useNow(), n = t > T_FIR[0] && t < T_FIR[1] ? "2" : "1";
  return <><Im s="vec-acuerdo-2" x={512 + 6 * Math.sin(t * 1.7)} y={1120} ph={350} filtro="brightness(.5)" /><Im s={`vec-firma-${n}`} x={512 + (n === "1" ? 3 * Math.sin(t * 22) : 0)} y={1212} ph={440} rot={0.9 * Math.sin(t * 3)} /><Mesa y={1462} /></>; };
const D4a: Shot = {
  a: T_NOV, b: T_ROL, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_NOV, ver(ACU, [445, 1085], D, 2.35), 1), KV(T_NOV + 0.28, ver(ACU, [450, 1080], D, 2.3), 1, "l"), KV(T_NOV + 0.62, ver(ACU, [512, 990], D, 1.6), 0, "io"), KV(T_ROL, ver(ACU, [512, 988], D, 1.68), 0, "l")],
  layers: [...folha(ACU), Lz(ACU, <><Lampara /><Firma /></>, D)], atmos: { poeira: 14 },
};
// 96 = 8 × 12, na ordem de uma onda em diagonal; cruzes de quem não sabia escrever e rubricas de quem sabia
const MARCAS = Array.from({ length: 96 }, (_, i) => ({ c: i % 8, f: Math.floor(i / 8), i })).map((m) => ({ ...m, o: m.f + m.c * 0.55 + 0.5 * r01(m.i, 3) })).sort((a, b) => a.o - b.o).map((m, k) => ({ ...m, t: T_M0 + (T_M1 - T_M0) * (k / 95) }));
const CRUZ = ["M -13 -12 L 13 12 M 12 -13 L -12 13", "M 0 -15 V 15 M -13 -3 H 13", "M -15 -9 L 14 10 M 9 -15 L -8 14"];
const RUBR = ["M -24 6 C -20 -18 -10 -18 -12 6 C -9 -14 1 -14 0 6 C 3 -12 12 -12 12 4 Q 18 9 26 -5", "M -20 -10 Q -27 14 -12 9 T 1 -8 Q 0 14 11 7 T 25 -7", "M -18 -15 H 0 M -8 -15 V 5 Q -9 15 -20 9 M 1 4 q 5 -12 9 -1 t 8 0 t 9 -2", "M -20 14 V -14 Q 3 -19 -2 -4 Q -6 2 -18 1 L 1 13 Q 12 3 26 9", "M 2 -13 A 12 11 0 1 0 3 -13 M 10 0 q 7 -9 9 1 t 8 -2 M -23 15 Q 0 9 25 14", "M -23 8 L -13 -13 L -6 8 L 2 -13 L 8 8 L 25 -3 M -20 15 H 21"];
const PW = 654, PH = (PW * 1100) / 511, PY = 372, PXL = 512 - PW / 2, MX0 = 512 - 3.5 * 68, MY0 = 474, DXM = 68, DYM = 43;
const Marcas: React.FC = () => { const t = useNow();
  return <Svg>{MARCAS.map(({ c, f, i, t: a }) => { const p = lin(t, a, a + 0.14); if (t < a) return null; const x = MX0 + c * DXM + 7 * (r01(i, 1) - 0.5), y = MY0 + f * DYM + 6 * (r01(i, 2) - 0.5), k = r01(i, 7), s = 0.9 + 0.25 * r01(i, 8), cor = k < 0.5 ? "#23150b" : k < 0.8 ? "#33210f" : "#1f1a2c";
    const d = r01(i, 9) < 0.4 ? CRUZ[Math.floor(3 * r01(i, 4))] : RUBR[Math.floor(6 * r01(i, 5))];
    return <path key={i} d={d} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(16 * (r01(i, 10) - 0.5)).toFixed(1)}) scale(${s.toFixed(2)})`} fill="none" stroke={cor} strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - p} />; })}</Svg>; };
const giroP = (t: number) => 180 * io(lin(t, T_BAN - 0.06, T_BAN + 0.42));
const Pergamino: React.FC = () => { const t = useNow(), u = outC(lin(t, T_ROL - 0.02, T_ROL + 0.42)), g = giroP(t); if (g >= 90) return null;
  const mid = u * PH * 0.82, y1 = PY + PH * 0.088, e = g / 90, onda = lin(t, T_BAN - 0.4, T_BAN) * 2.2, Pd = (top: number, h: number, off: number) => <div style={{ position: "absolute", left: PXL, top, width: PW, height: h, overflow: "hidden" }}><Img src={img("obj-pergamino")} maxRetries={10} style={{ position: "absolute", left: 0, top: -off, width: PW, height: PH }} /></div>;
  return <div style={{ position: "absolute", inset: 0, transformOrigin: `512px ${FLY}px`, transform: `perspective(1500px) rotateY(${g}deg) rotate(${onda * Math.sin(t * 15)}deg) skewY(${onda * 1.3 * Math.sin(t * 11)}deg) scale(1, ${1 - 0.68 * e})` }}>
    <div style={{ position: "absolute", left: PXL + 14, top: y1 + 10, width: PW - 28, height: mid + 60, boxShadow: "0 26px 60px rgba(0,0,0,.65)" }} />{Pd(y1, mid + 2, PH * 0.088)}<Marcas />{Pd(y1 + mid, PH * 0.092, PH * 0.908)}{Pd(PY, PH * 0.09, 0)}</div>; };
const Cuenta: React.FC = () => { const t = useNow(), n = MARCAS.filter((m) => t >= m.t).length, s = 0.7 + 0.3 * outC(lin(t, T_ROL + 0.05, T_ROL + 0.25)) + 0.16 * (t >= T_M1 ? Math.max(0, 1 - (t - T_M1) / 0.22) : 0), o = lin(t, T_ROL + 0.05, T_ROL + 0.15) * (1 - lin(t, T_ZOM - 0.08, T_ZOM + 0.06)); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: 212, top: 240, width: 600, height: 130, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, opacity: o, transform: `scale(${s})`, fontFamily: "Baloo", fontWeight: 800, lineHeight: 1, paintOrder: "stroke fill", color: "#ffd84a", WebkitTextStroke: "11px #1a0f08" }}><span style={{ fontSize: 124, minWidth: 140, textAlign: "right" }}>{n}</span><span style={{ fontSize: 62, color: "#fff" }}>FAMILIAS</span></div>; };
const T_ZOM = em("querían volver") - 0.02, FLX = 250, FLY = 540, FLW = 530;
const Ondea: React.FC = () => { const t = useNow(), g = giroP(t), sobe = outC(lin(t, T_BAN - 0.1, T_BAN + 0.25)); if (t < T_BAN - 0.1) return null;
  return <><Svg><g transform={`translate(0 ${(1 - sobe) * 900})`}><line x1={FLX - 8} y1={1230} x2={FLX - 8} y2={FLY - 200} stroke="#2f1b0e" strokeWidth={21} strokeLinecap="round" /><line x1={FLX - 8} y1={1230} x2={FLX - 8} y2={FLY - 200} stroke="#a06a3a" strokeWidth={13} strokeLinecap="round" /><circle cx={FLX - 8} cy={FLY - 208} r={14} fill="#e0b04c" stroke="#2f1b0e" strokeWidth={4} /></g></Svg>
    {g >= 90 ? <div style={{ position: "absolute", left: FLX, top: FLY - (FLW * 0.6) / 2, transformOrigin: `${512 - FLX}px 50%`, transform: `perspective(1500px) rotateY(${g - 180}deg)` }}><Bandera p="MX" w={FLW} fase={0.6} /></div> : null}</>; };
const Juran: React.FC = () => { const t = useNow(), n = t < em("mexicana") + 0.1 ? "1" : "2", e = outC(lin(t, T_BAN - 0.1, T_BAN + 0.3)); return <><Im s={`vec-acuerdo-${n}`} x={512} y={1206 + (1 - e) * 60 - Math.abs(mola(t, em("mexicana") + 0.1, 12))} ph={392} rot={0.5 * Math.sin(t * 2.2)} filtro={`brightness(${0.75 + 0.3 * e})`} /><Mesa y={1452} /></>; };
const D4b: Shot = {
  a: T_ROL, b: T_ENT, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_ROL, ver(ACU, [512, 768], D, 1.1)), KV(T_ROL + 0.45, ver(ACU, [512, 768], D, 1.0), 0, "o"), KV(T_ZOM - 0.05, ver(ACU, [512, 768], D, 1.02), 0, "l"), KV(T_ZOM + 0.35, ver(ACU, [430, 690], D, 1.72), -2, "io"), KV(T_BAN - 0.22, ver(ACU, [590, 790], D, 1.78), -2, "l"), KV(T_BAN + 0.24, ver(ACU, [512, 850], D, 1.0), 0, "io"), KV(em("mexicana") + 0.12, ver(ACU, [512, 850], D, 1.03), 0, "l"), KV(T_ENT, ver(ACU, [512, 820], D, 1.09), 0, "io")],
  layers: [...folha(ACU), Lz(ACU, <><Lampara /><Juran /></>, D), Lz(ACU, <Ondea />, D - 0.02), Lz(ACU, <><Pergamino /><Cuenta /></>, D - 0.03)], atmos: { poeira: 16 },
};

// ---------- D5 · doblaron la cobija ----------
const T_DES = q(em("cruzaron el desierto") - 0.06), T_DOB = em("doblaron") + 0.16, T_SE = em("Sebastián y Dolores doblaron"), T_DO = em("Dolores doblaron");
const Doblan: React.FC = () => { const t = useNow(), n = t < T_DOB ? "1" : "2", onda = t < T_DOB ? 1.1 * Math.sin(t * 7) : mola(t, T_DOB, 5);
  return <><Somb x={352} y={1412} w={230} /><Somb x={650} y={1412} w={250} /><Im s={`vie-dobla-${n}`} x={500 + (n === "2" ? 40 : 0)} y={1412} ph={590} sk={onda * 0.5} sy={1 - Math.abs(mola(t, T_DOB, 0.03))} /><Polvo x={510} y={1180} t0={T_DOB} r={44} cor="250,240,215" n={8} />
    <Somb x={722} y={1486} w={130} /><Im s="gallo-viejo-1" x={722} y={1486} ph={160} sx={-1} rot={7 * Math.max(0, Math.sin(t * 6)) + mola(t, T_DOB, 8)} /></>; };
const D5: Shot = {
  a: T_ENT, b: T_DES, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T_ENT, ver(CUA, [505, 1140], D, 2.5)), KV(T_ENT + 0.1, ver(CUA, [500, 1130], D, 2.4), 0, "l"), KV(T_SE + 0.08, ver(CUA, [385, 985], D, 2.0), 0, "io"), KV(T_DO - 0.1, ver(CUA, [390, 985], D, 2.06), 0, "l"), KV(T_DO + 0.16, ver(CUA, [635, 1010], D, 2.0), 0, "io"), KV(T_DOB - 0.06, ver(CUA, [630, 1010], D, 2.0), 0, "l"), KV(T_DOB + 0.3, ver(CUA, [515, 985], D, 1.17), 0, "io"), KV(T_DES, ver(CUA, [515, 1000], D, 1.24), 0, "l")],
  layers: [...folha(CUA), Lz(CUA, <Doblan />, D)], atmos: { poeira: 24, raios: { x: 0.2, ang: -18, forca: 0.5 } },
};

// ---------- a carroça de vinte anos depois ----------
const MADERA = "#7d4d28", MADERA2 = "#a06a3a", CONT = "#2f1b0e", CPH = 300, CW3 = (CPH * 1362) / 938;
const Cama: React.FC = () => (
  <g stroke={CONT} strokeWidth={4} strokeLinejoin="round"><path d="M -140 -190 L -140 60 M 230 -112 L 230 50" stroke={CONT} strokeWidth={20} /><path d="M -140 -186 L -140 58 M 230 -108 L 230 48" stroke={MADERA} strokeWidth={13} /><path d="M -185 -168 L -140 -205 L -140 -40 L -185 0 Z" fill={MADERA} />
    <path d="M -180 -50 L -136 -88 L 226 -88 L 184 -50 Z" fill="#f3ead2" /><rect x={-181} y={-51} width={366} height={46} rx={14} fill="#e4d6b4" /><path d="M 185 -84 L 230 -120 L 230 -34 L 185 0 Z" fill={MADERA} /><rect x={-190} y={-12} width={382} height={26} rx={5} fill={MADERA2} />
    {([[-187, -182], [187, -100]] as V2[]).map(([x, y]) => <g key={x}><rect x={x - 10} y={y} width={20} height={-y + 64} rx={4} fill={MADERA2} /><circle cx={x} cy={y - 7} r={12} fill={MADERA2} /></g>)}</g>
);
// a mesma cobija, agora com dois remendos azuis
const Cobija: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round"><path d="M -92 -92 Q 30 -106 176 -92 Q 168 -66 158 -52 Q 166 0 154 44 Q 128 58 104 42 Q 78 60 50 45 Q 22 60 -6 45 Q -36 60 -62 44 Q -88 54 -112 40 Q -98 -8 -110 -52 Q -104 -74 -92 -92 Z" fill="#e6d9ba" stroke={CONT} strokeWidth={4} /><path d="M -110 -52 Q 24 -62 158 -52" fill="none" stroke="#b69d6f" strokeWidth={4} opacity={0.8} /><path d="M -106 22 Q 24 34 157 24 M -105 31 Q 24 43 156 33" fill="none" stroke="#8a6a3c" strokeWidth={4} opacity={0.75} />
    {[-70, -22, 26, 70, 118].map((x, i) => <path key={x} d={`M ${x} -48 Q ${x + (i % 2 ? 11 : -9)} -10 ${x + 3} 40`} fill="none" stroke="#c3ab7e" strokeWidth={5} opacity={0.65} />)}{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${-106 + i * 16} ${46 + (i % 2) * 5} l ${i % 3 - 1} 14`} stroke="#d8c69c" strokeWidth={4} />)}
    {([[-52, -20, -8], [84, -14, 7]] as number[][]).map(([x, y, r]) => <rect key={x} x={x} y={y} width={36} height={32} transform={`rotate(${r} ${x} ${y})`} fill="#4b6c93" stroke="#efe5cb" strokeWidth={3} strokeDasharray="5 5" />)}</g>
);
const Carreta: React.FC<{ x: number; y: number; ang: number; gallo?: [number, string][]; canta?: number }> = ({ x, y, ang, gallo, canta = 1e9 }) => {
  const t = useNow(), inc = 1.5 * Math.sin(t * 6.1), bob = -4 * Math.abs(Math.sin(t * 6.1)), cx = x - 74, cy = y - CPH + 22, hub: V2 = [x - CW3 / 2 + 0.262 * CW3, y - CPH + 0.733 * CPH], r = 0.24 * CPH, salto = -3 * Math.abs(Math.sin(t * 12));
  let g = gallo?.[0][1]; for (const [a, s] of gallo ?? []) if (t >= a) g = s;
  const c = t > canta && t < canta + 0.62 ? 1 : 0;
  return <>
    <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y}px`, transform: `translateY(${bob}px) rotate(${inc}deg)` }}>
      <Svg><g transform={`translate(${cx} ${cy}) rotate(-2) scale(.85)`}><Cama /></g></Svg><Im s="obj-carreta" x={x} y={y} ph={CPH} />
      <div style={{ position: "absolute", left: hub[0] - r, top: hub[1] - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", transform: `rotate(${ang}rad)` }}><Img src={img("obj-carreta")} maxRetries={10} style={{ position: "absolute", left: -(hub[0] - r - (x - CW3 / 2)), top: -(hub[1] - r - (y - CPH)), width: CW3, height: CPH }} /></div>
      <Svg><g transform={`translate(${cx} ${cy - 2}) rotate(-2) scale(.85)`}><Cobija /></g></Svg>
      {g ? <Im s={g} x={x + 101} y={cy - 82} ph={180} rot={-inc * 0.8 + (c ? -9 + 3.5 * Math.sin(t * 46) : mola(t, canta + 0.62, 10))} /> : null}
      {c ? <Svg>{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1, a = -0.95 + i * 0.42, X = x + 152, Y = cy - 262; return <path key={i} d={`M ${X + Math.cos(a) * (26 + 40 * u)} ${Y + Math.sin(a) * (26 + 40 * u)} q ${8 * Math.cos(a) - 9} ${8 * Math.sin(a) + 7} ${15 * Math.cos(a)} ${15 * Math.sin(a)} t ${15 * Math.cos(a)} ${15 * Math.sin(a)}`} fill="none" stroke="#fff6df" strokeWidth={6} strokeLinecap="round" opacity={1 - u} />; })}</Svg> : null}
    </div>
    <Im s={`buey-${passo(t, 0.26)}`} x={x + 292} y={y + 4 + salto} ph={280} rot={0.7 * Math.sin(t * 12)} />
    <Im s={`vie-seb-guia-${passo(t, 0.26, 0.5)}`} x={x + 239} y={y + 16 + salto * 0.8} ph={370} rot={1.1 * Math.sin(t * 12 + 1)} />
  </>;
};
// sombra comprida do sol baixo à direita: cai para a esquerda e para a frente
const Larga: React.FC<{ x: number; y: number; w: number; l: number; f?: number }> = ({ x, y, w, l, f = 0.42 }) => <div style={{ position: "absolute", left: x - l, top: y - 6, width: l + w / 2, height: w * 0.3, transformOrigin: "100% 0", transform: "skewX(-52deg)", background: `linear-gradient(270deg, rgba(50,22,5,${f}), rgba(50,22,5,0))`, borderRadius: "40% 0 0 60%" }} />;

// ---------- D6 · cruzaron el desierto ----------
const T_LEV = q(em("y con sus vecinos") - 0.04), YD = 1330;
const Caravana: React.FC = () => { const t = useNow(), x = 470 + 105 * (t - T_DES), d = x - 312, b = (k: number) => -7 * Math.abs(Math.sin(t * 12 + k));
  return <><Larga x={x + 330} y={YD - 6} w={230} l={820} /><Larga x={d} y={YD + 8} w={90} l={330} /><Esc x={x} y={YD} s={0.79}><Somb x={x - 90} y={YD + 2} w={420} f={0.6} /><Somb x={x + 290} y={YD + 6} w={430} /><Carreta x={x} y={YD} ang={x / 57} /></Esc>
    <Im s={`vec-carga-${passo(t, 0.26)}`} x={d - 260} y={YD - 26 + b(0)} ph={270} rot={0.8 * Math.sin(t * 12)} /><Somb x={d} y={YD + 14} w={170} /><Im s={`vie-dol-camina-${passo(t, 0.26, 0.5)}`} x={d} y={YD + 16 + b(1)} ph={385} rot={1.1 * Math.sin(t * 12 + 1)} />
    <Polvo x={x - 120} y={YD} t0={T_DES + 0.15} r={46} /><Polvo x={x - 100} y={YD} t0={T_DES + 0.65} r={46} seed={4} /></>; };
const xDol = (t: number) => 158 + 105 * (t - T_DES);
const D6: Shot = {
  a: T_DES, b: T_LEV, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_DES, ver(DES, [xDol(T_DES) + 40, 1070], D, 2.0)), KV(T_DES + 0.4, ver(DES, [xDol(T_DES + 0.4) + 40, 1070], D, 1.92), 0, "l"), KV(T_DES + 0.82, ver(DES, [560, 828], D, 0.87), 0, "io"), KV(T_LEV, ver(DES, [575, 830], D, 0.88), 0, "l")],
  layers: [...folha(DES), Lz(DES, <><Caravana /><Viento y0={1180} y1={1450} /></>, D)], atmos: { poeira: 20, raios: { x: 0.9, ang: 24, forca: 0.45 } },
};

// ---------- D7 · levantaron otro pueblo · La Ascensión ----------
const T_MURO = em("levantaron otro") - 0.24, T_OTRO = q(em("otro pueblo") + 0.06), T_VEI = q(em("Veinte años") - 0.1), T_ASC = em("La Ascensión. Veinte");
const BW = 104, BH = 52, FILAS = 25, COLS = 9;
const Muro: React.FC<{ vai?: boolean }> = ({ vai }) => { const t = useNow(), dur = T_OTRO - 0.06 - T_MURO;
  return <Svg>{Array.from({ length: FILAS * COLS }, (_, n) => { const f = Math.floor(n / COLS), c = n % COLS, x0 = 200 + c * BW + (f % 2) * (BW / 2), y0 = 1500 - f * BH; let x = x0, y = y0, s = 1, g = 0, o = 1;
    if (!vai) { const a = T_MURO + (f / FILAS) * (dur - 0.2) + 0.05 * r01(n, 1), p = lin(t, a, a + 0.2); if (p <= 0) return null; const e = 1 - outC(p); x += (r01(n, 2) - 0.5) * 760 * e; y += 520 * e - 160 * Math.sin(p * Math.PI) * (1 - p); g = (r01(n, 3) - 0.5) * 150 * e; }
    else { const a = T_OTRO + 0.22 * r01(n, 4), p = lin(t, a, a + 0.55); if (p >= 1) return null; const e = io(p), al: V2 = x0 < 470 ? [60 + 400 * r01(n, 5), 610 + 170 * r01(n, 6)] : x0 > 800 ? [930 + 90 * r01(n, 5), 660 + 160 * r01(n, 6)] : [620 + 290 * r01(n, 5), 430 + 250 * r01(n, 6)]; // casa, casa da direita, igreja
      x += (al[0] - x0) * e; y += (al[1] - y0) * e - 150 * Math.sin(p * Math.PI); s = 1 - 0.78 * e; g = 220 * (r01(n, 3) - 0.5) * e; o = 1 - lin(p, 0.88, 1); }
    return <g key={n} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={o}><rect x={-BW / 2} y={-BH / 2} width={BW} height={BH} fill="#5f3520" /><rect x={-BW / 2 + 2} y={-BH / 2 + 2} width={BW - 5} height={BH - 6} rx={5} fill={`hsl(${20 + 5 * r01(n, 8)} 40% ${44 + 9 * r01(n, 7)}%)`} />
      <rect x={-BW / 2 + 4} y={-BH / 2 + 3} width={BW - 10} height={8} rx={4} fill="rgba(255,226,190,.32)" /><path d={`M ${-34 + 20 * r01(n, 9)} ${-6 + 10 * r01(n, 2)} l 15 3 M ${6 + 16 * r01(n, 6)} ${2 + 9 * r01(n, 3)} l 13 -4`} stroke="rgba(80,40,18,.5)" strokeWidth={2.6} strokeLinecap="round" /></g>; })}</Svg>;
};
const Levantan: React.FC = () => { const t = useNow(), u = t - T_LEV, b = (k: number) => -9 * Math.abs(Math.sin(t * 12.5 + k)), x = 380 + 190 * u;
  return <><Im s={`vec-carga-${passo(t, 0.25, 0.5)}`} x={760 + 120 * u} y={1130 + b(1) * 0.6} ph={250} filtro="brightness(.92)" /><Larga x={x + 160} y={1390} w={200} l={560} /><Somb x={x} y={1392} w={640} f={0.42} /><Im s={`vec-carga-${passo(t, 0.25)}`} x={x} y={1392 + b(0)} ph={470} rot={0.8 * Math.sin(t * 12.5)} /></>; };
const CAM_MURO = (c: Cena): Cam => ver(c, [606, 905], D, 1.1);
const D7a: Shot = {
  a: T_LEV, b: T_OTRO, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_LEV, ver(DES, [500, 1080], D, 1.5)), KV(T_MURO - 0.04, ver(DES, [560, 1070], D, 1.44), 0, "l"), KV(T_MURO + 0.36, CAM_MURO(DES), 0, "io")],
  layers: [...folha(DES), Lz(DES, <Levantan />, D), Lz(DES, <Muro />, D - 0.5, { from: T_MURO - U })], atmos: { poeira: 20, raios: { x: 0.9, ang: 24, forca: 0.45 } },
};
const Asta: React.FC<{ x: number; base: number; topo: number; w: number; e?: number; sube?: [number, number]; fase?: number }> = ({ x, base, topo, w, e = 7, sube, fase = 1.3 }) => { const t = useNow(), p = sube ? lin(t, sube[0], sube[1]) : 1, j = clamp(p + 0.05 * Math.sin(p * Math.PI * 6)), h = w * 0.6, y = topo + 12 + (1 - j) * (base - topo - h - 60);
  return <><Somb x={x} y={base} w={60} /><Svg><line x1={x} y1={base} x2={x} y2={topo} stroke={CONT} strokeWidth={e + 4} strokeLinecap="round" /><line x1={x} y1={base} x2={x} y2={topo} stroke={MADERA2} strokeWidth={e} strokeLinecap="round" /><circle cx={x} cy={topo - 5} r={e * 0.95} fill="#e0b04c" stroke={CONT} strokeWidth={2} /></Svg><div style={{ position: "absolute", left: x + e * 0.4, top: y }}><Bandera p="MX" w={w} caida={sube ? 0.75 * (1 - outC(lin(t, sube[1] - 0.1, sube[1] + 0.25))) : 0} fase={fase} /></div></>; };
const Humo: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 0 }) => { const t = useNow(); return <>{Array.from({ length: 6 }, (_, i) => { const u = (t * 0.28 + i / 6 + k) % 1, r = 8 + 34 * u; return <div key={i} style={{ position: "absolute", left: x + 46 * u * u + 8 * Math.sin(u * 7 + k * 9) - r, top: y - 150 * u - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "radial-gradient(circle, rgba(226,200,214,.5), rgba(226,200,214,0) 68%)", opacity: Math.min(1, u * 5) * (1 - u) }} />; })}</>; };
const SIN_CUERDA = "inset(0 14.5% 0 0)"; // Sebastián sem a ponta da corda, quando não há boi
const Pueblo: React.FC = () => { const t = useNow(), u = t - T_OTRO, x = 250 + 118 * u, b = (k: number) => -8 * Math.abs(Math.sin(t * 12 + k));
  return <><Humo x={95} y={600} /><Humo x={470} y={545} k={0.4} /><Asta x={560} base={838} topo={545} w={128} sube={[em("en Chihuahua") - 0.1, T_ASC + 0.12]} />{([[700, 905, 118, 0], [330, 925, 126, 0.5]] as number[][]).map(([x0, y, ph, k]) => <React.Fragment key={x0}><Somb x={x0 + 40 * u} y={y} w={ph * 1.4} f={0.4} /><Im s={`vec-carga-${passo(t, 0.27, k)}`} x={x0 + 40 * u} y={y - 2 * Math.abs(Math.sin(t * 11.6 + k))} ph={ph} filtro="brightness(.85)" /></React.Fragment>)}
    <Somb x={x + 195} y={1356} w={260} /><Im s={`vie-seb-guia-${passo(t, 0.26)}`} x={x + 195} y={1356 + b(0)} ph={440} rot={1.1 * Math.sin(t * 12)} clip={SIN_CUERDA} /><Somb x={x} y={1376} w={210} /><Im s={`vie-dol-camina-${passo(t, 0.26, 0.5)}`} x={x} y={1376 + b(1)} ph={425} rot={1.1 * Math.sin(t * 12 + 1)} /></>; };
const D7b: Shot = {
  a: T_OTRO, b: T_VEI, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_OTRO, CAM_MURO(ASC)), KV(T_OTRO + 0.08, CAM_MURO(ASC)), KV(em("en Chihuahua"), ver(ASC, [512, 805], D, 0.86), 0, "io"), KV(T_ASC - 0.12, ver(ASC, [512, 815], D, 0.88), 0, "l"), KV(T_ASC + 0.42, ver(ASC, [575, 905], D, 1.0), 0, "io"), KV(T_VEI, ver(ASC, [600, 905], D, 1.05), 0, "l")],
  layers: [...folha(ASC), Lz(ASC, <Pueblo />, D), Lz(ASC, <Muro vai />, D - 0.5)], atmos: { poeira: 20 },
};

// ---------- D8 · veinte años después de aquel baile ----------
const T_OTRA = q(em("otra vez se fueron") - 0.08), T_ANT = q(em("Antes, la frontera") - 0.08), T_CANTA = T_ANT - 0.8;
const Lejos: React.FC = () => { const t = useNow(), x = 300 + 44 * (t - T_VEI), y = 1000;
  return <><div style={{ position: "absolute", left: x - 330, top: y - 34, width: 330, height: 46, borderRadius: "50%", background: "radial-gradient(ellipse at 90% 60%, rgba(246,214,160,.75), rgba(246,214,160,0) 70%)" }} /><Larga x={x + 90} y={y - 3} w={90} l={330} f={0.5} /><Esc x={x} y={y} s={0.36}><Carreta x={x} y={y} ang={x / 26} gallo={[[0, "gallo-viejo-1"]]} /></Esc><Im s={`vec-carga-${passo(t, 0.26)}`} x={x - 155} y={y + 2 - 2 * Math.abs(Math.sin(t * 12))} ph={104} /></>; };
// o baile de vinte anos antes, na luz das nuvens
const Baile: React.FC = () => { const t = useNow(), a = em("aquel baile"), o = lin(t, em("años después") - 0.1, a) * (1 - lin(t, T_OTRA - 0.2, T_OTRA)), n = passo(t, 0.36);
  return o <= 0 ? null : <div style={{ position: "absolute", left: 512 - 260, top: 255, width: 520, height: 470, opacity: 0.8 * o, mixBlendMode: "screen", WebkitMaskImage: "radial-gradient(ellipse, #000 38%, transparent 70%)", maskImage: "radial-gradient(ellipse, #000 38%, transparent 70%)" }}><Img src={img(`par-baila-${n}`)} maxRetries={10} style={{ position: "absolute", left: 50, top: 32, width: 420, height: 398, filter: "sepia(1) saturate(1.7) brightness(1.12)", transform: `rotate(${3.5 * Math.sin((t * Math.PI) / 0.36)}deg) translateY(${-9 * Math.abs(Math.sin((t * Math.PI) / 0.36))}px)`, transformOrigin: "50% 90%" }} /></div>; };
const D8a: Shot = {
  a: T_VEI, b: T_OTRA, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T_VEI, ver(DES, [512, 742], D, 0.83)), KV(T_OTRA, ver(DES, [512, 722], D, 0.88), 0, "l")],
  layers: [...folha(DES), Lz(DES, <Baile />, D + 0.03), Lz(DES, <><Lejos /><Viento y0={960} y1={1400} n={16} /></>, D)], atmos: { poeira: 20, raios: { x: 0.9, ang: 24, forca: 0.5 } },
};
const xC = (t: number) => 380 + 78 * (t - T_OTRA);
const Cerca: React.FC = () => { const t = useNow(), x = xC(t); return <><Larga x={x + 380} y={YD + 40} w={270} l={960} /><Somb x={x - 90} y={YD + 42} w={420} f={0.6} /><Somb x={x + 290} y={YD + 46} w={430} /><Carreta x={x} y={YD + 40} ang={x / 72} gallo={[[0, "gallo-viejo-1"], [T_CANTA, "gallo-viejo-2"], [T_CANTA + 0.62, "gallo-viejo-1"]]} canta={T_CANTA} /><Polvo x={x - 120} y={YD + 40} t0={T_OTRA + 0.1} r={54} /><Polvo x={x - 120} y={YD + 40} t0={T_OTRA + 0.75} r={54} seed={5} /><Viento y0={1250} y1={1480} /></>; };
const D8b: Shot = {
  a: T_OTRA, b: T_ANT, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_OTRA, ver(DES, [xC(T_OTRA) + 190, 985], D, 1.16), 0.8), KV(T_CANTA - 0.45, ver(DES, [xC(T_CANTA - 0.45) + 175, 980], D, 1.22), 0.8, "l"), KV(T_CANTA + 0.02, ver(DES, [xC(T_CANTA) + 120, 990], D, 2.0), -1.5, "io"), KV(T_ANT, ver(DES, [xC(T_ANT) + 120, 985], D, 2.1), -1.5, "l")],
  layers: [...folha(DES), Lz(DES, <Cerca />, D)], atmos: { poeira: 20, raios: { x: 0.9, ang: 24, forca: 0.5 } },
};

// ---------- D9 · antes, la frontera los había cruzado a ellos, dormidos (a lembrança da abertura) ----------
const T_PIES = q(fim("ellos, dormidos") + 0.06), T_F0 = em("la frontera los") - 0.05, T_F1 = em("ellos, dormidos") + 0.1;
const Recuerdo: React.FC = () => { const t = useNow(), u = lin(t, T_ANT, T_PIES), w = mix(850, 640, u * u * (3 - 2 * u)), S = 1080 / w, cy = Math.max(960 / S, mix(768, 560, io(u)));
  return <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#120c08" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transformOrigin: "0 0", transform: `translate(${540 - 512 * S}px, ${960 - cy * S}px) scale(${S})`, filter: "sepia(.16) brightness(1.02)" }}>
    <CamaView c={{ n: "cama-1", fios: [{ de: 84, ate: 1235, t0: T_F0, t1: T_F1, solta: T_F0 + 0.6 * (T_F1 - T_F0) }], letras: [] }} t={t} /></div><div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 230px 70px rgba(255,236,196,.4)" }} /></div>; };
const D9: Shot = { a: T_ANT, b: T_PIES, focus: 10, fade: 0.14, desf: () => 0, cam: [[T_ANT, 0, 0, 0]], layers: [{ html: <Recuerdo />, w: 1080, h: 1920, x: 0, y: 0, d: 10, sharp: true }] };

// ---------- D10 · esta vez la cruzaron ellos, despiertos ----------
// YB = pés do lado de lá; YH = o fio; YF = pés do lado de cá. Ela passa primeiro, ele depois.
const YB = 1196, YH = 1250, YF = 1330, PC = 512, P0 = 600, P1 = 646, AW = 730 / 918, ESP = 26;
const T_E1 = fim("la cruzaron ellos") + 0.2, T_E2 = T_E1 + 0.72, T_H1 = T_E2 + 0.2, T_H2 = T_H1 + 0.72, T_DP = em("despiertos"), T_HOY = q(em("La Ascensión existe") - 0.08);
const cruza = (t: number, a: number, b: number) => 0.4 * outC(lin(t, a + 0.06, a + 0.3)) + 0.6 * io(lin(t, a + 0.4, b));
const POL = { // cada metade do casal, pelo contorno (fração da caixa); em raya-2 o risco preto pintado sob o pé fica de fora
  el1: [[0, 0], [58, 0], [58, 14], [55, 24], [56, 34], [57.8, 46], [57.5, 61], [54, 63], [51, 70], [50.7, 90], [53.5, 94], [53.5, 100], [0, 100]],
  el2: [[0, 0], [53, 0], [53, 13], [51, 22], [50.8, 32], [53, 42], [55.3, 45], [55, 55], [50, 56], [49.2, 70], [50, 75.5], [52.7, 76.5], [52.7, 85], [44, 89], [36, 93], [36, 100], [0, 100]],
  ella2: [[56, 0], [100, 0], [100, 93], [71, 93], [71, 96.6], [60.5, 96.6], [60.5, 93], [53, 93], [53, 86], [52.7, 74], [49.8, 73], [49.8, 60], [55, 56], [55.2, 46], [53, 42], [51.5, 36], [53, 28], [56, 22]],
  ella3: [[55, 0], [100, 0], [100, 100], [53.5, 100], [53.5, 94], [51.2, 93], [53, 80], [53.5, 64], [57.5, 62], [57.8, 50], [57.8, 46], [55.6, 36], [55.6, 26], [55, 20]],
} as Record<string, V2[]>;
const poli = (k: string) => `polygon(${POL[k].map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
const Cuerpo: React.FC<{ n: number; u: number; k?: string; fase: number }> = ({ n, u, k, fase }) => { const t = useNow(), ph = mix(P0, P1, u), w = ph * AW, y = mix(YB, YF, u) - (u > 0 && u < 1 ? 12 * Math.sin(Math.PI * u) : 0), pes = k ? (k.startsWith("ella") ? [0.23] : [-0.14]) : [0.23, -0.14];
  return <>{pes.map((p) => <React.Fragment key={p}><div style={{ position: "absolute", left: PC + p * w - 300, top: y - 12, width: 330, height: 74, transformOrigin: "100% 0", transform: "skewX(-48deg)", background: "radial-gradient(ellipse at 78% 22%, rgba(60,26,6,.55), rgba(60,26,6,0) 68%)" }} /><Somb x={PC + p * w} y={y - 7} w={p > 0 ? 250 : 220} f={0.62} k={0.2} /></React.Fragment>)}
    <Img src={img(`vie-raya-${n}`)} maxRetries={10} style={{ position: "absolute", left: PC - w / 2, top: y - ph, width: w, height: ph, clipPath: k ? poli(k) : undefined, transformOrigin: "50% 100%", transform: `skewX(${(0.45 * Math.sin(t * 1.9 + fase) + 0.2 * Math.sin(t * 4.3 + fase)).toFixed(3)}deg) scaleY(${(1 + 0.004 * Math.sin(t * 2.4 + fase)).toFixed(4)})` }} /></>; };
// o fio no chão, com o vento: ondas curtas que correm por ele e uma rajada quando a saia passa
const Soga: React.FC<{ pts: (t: number) => V2[]; e: number }> = ({ pts, e }) => { const t = useNow(), P = pts(t), C: V2[] = [];
  for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]]; for (let k = 0; k < 8; k++) { const u = k / 8, u2 = u * u, u3 = u2 * u; C.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3)) as V2); } }
  const lin2 = (off: number) => "M " + C.map(([x, y], i) => { const [x1, y1] = C[Math.min(C.length - 1, i + 1)], [x0, y0] = C[Math.max(0, i - 1)], L = Math.hypot(x1 - x0, y1 - y0) || 1; return `${(x - ((y1 - y0) / L) * off).toFixed(1)} ${(y + ((x1 - x0) / L) * off).toFixed(1)}`; }).join(" L ");
  const tr: React.ReactNode[] = []; let s = 0, n = 0; const p = e * 0.62, r = e / 2;
  for (let i = 1; i < C.length; i++) { const [x0, y0] = C[i - 1], [x1, y1] = C[i], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let f = p - s; while (f <= L) { const x = x0 + ux * f, y = y0 + uy * f, pt = (a: number, b: number) => `${(x + ux * a - uy * b).toFixed(1)} ${(y + uy * a + ux * b).toFixed(1)}`; n++;
      tr.push(<path key={n} d={`M ${pt(-r * 0.95, r * 0.98)} C ${pt(-r * 0.2, r * 0.8)}, ${pt(r * 0.2, -r * 0.8)}, ${pt(r * 0.95, -r * 0.98)}`} stroke="#7d0d14" strokeWidth={e * 0.11} fill="none" strokeLinecap="round" />, <path key={`b${n}`} d={`M ${pt(-r * 0.2, r * 0.35)} C ${pt(r * 0.15, r * 0.1)}, ${pt(r * 0.4, -r * 0.35)}, ${pt(r * 0.85, -r * 0.62)}`} stroke="#ff7d70" strokeWidth={e * 0.12} fill="none" strokeLinecap="round" opacity={0.85} />);
      if (n % 4 === 0) { const la = r01(n, 2) < 0.5 ? -1 : 1, vi = 3 * Math.sin(t * 9 + n); tr.push(<path key={`c${n}`} d={`M ${pt(0, la * r)} q ${4 + vi} ${la * 4} ${7 + vi} ${la * (6 + 4 * r01(n, 3))}`} stroke="#b51a24" strokeWidth={1.3} fill="none" strokeLinecap="round" />); } f += p; } s = L - (f - p); }
  return <Svg>{[1.75, 1.45, 1.15, 0.85].map((k) => <path key={k} d={lin2(0)} transform={`translate(-5 ${e * 0.6})`} stroke="rgba(52,18,2,.2)" strokeWidth={e * k} fill="none" />)}<path d={lin2(0)} transform={`translate(-1 ${e * 0.2})`} stroke="rgba(40,12,2,.6)" strokeWidth={e * 1.12} fill="none" /><path d={lin2(0)} stroke="#6b0a11" strokeWidth={e * 1.16} fill="none" /><path d={lin2(0)} stroke="#d3202a" strokeWidth={e * 0.94} fill="none" />{tr}<path d={lin2(e * 0.31)} stroke="rgba(70,0,8,.38)" strokeWidth={e * 0.34} fill="none" /><path d={lin2(-e * 0.33)} stroke="rgba(255,200,180,.3)" strokeWidth={e * 0.12} fill="none" /></Svg>; };
const hiloSuelo = (t: number): V2[] => { const raf = 1 + 1.6 * Math.exp(-(((t - T_E1 - 0.35) / 0.35) ** 2)) + 1.2 * Math.exp(-(((t - T_H1 - 0.35) / 0.35) ** 2)) + 0.9 * Math.max(0, Math.sin(t * 1.7)) ** 3;
  return Array.from({ length: 22 }, (_, i) => { const x = -190 + i * 67; return [x, YH + 8 * Math.sin(x / 150 + 0.9) + 4 * Math.sin(x / 61) + raf * (3.1 * Math.sin(x * 0.031 - t * 13) + 1.7 * Math.sin(x * 0.052 - t * 21))] as V2; }); };
const Suelo: React.FC = () => { const t = useNow(); return <Svg>
  {Array.from({ length: 26 }, (_, n) => { const u = Math.pow(n / 25, 0.62), y = mix(YB - 6, 902, u), k = Math.max(0.1, (y - 868) / (YB - 868)), z = n % 2 ? 1 : -1; return [[PC + 112, 15], [PC - 68, 17]].map(([x0, r]) => <ellipse key={`${n}-${x0}`} cx={mix(x0, 548, 1 - k) + z * 21 * k} cy={y} rx={r * k} ry={r * 0.42 * k} fill="rgba(70,32,8,.5)" />); })}
  {Array.from({ length: 34 }, (_, i) => { const x = 20 + 980 * r01(i, 11), y = 1120 + 390 * r01(i, 12), r = (3 + 7 * r01(i, 13)) * (0.6 + (y - 1120) / 420); return Math.abs(y - YH) < 30 ? null : <g key={i}><ellipse cx={x - r * 0.7} cy={y + r * 0.35} rx={r * 1.7} ry={r * 0.5} fill="rgba(60,26,6,.45)" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.68} fill="#a8713c" stroke="#5a3215" strokeWidth={1.6} /><ellipse cx={x + r * 0.25} cy={y - r * 0.25} rx={r * 0.42} ry={r * 0.2} fill="#f0cb92" /></g>; })}
  {([[196, 1178, 1], [838, 1160, 0.9], [905, 1392, 1.5], [128, 1420, 1.6]] as number[][]).map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 9 }, (_, k) => { const a = -24 + 6 * k + 9 * Math.sin(t * 5 + k * 0.5 + i) + 9; return <path key={k} d={`M ${(k - 4) * 2.4} 0 q ${a * 0.3} -17 ${a} ${-30 - 9 * r01(k, i)}`} fill="none" stroke={k % 2 ? "#b98d3f" : "#8a6428"} strokeWidth={2.6} strokeLinecap="round" />; })}</g>)}</Svg>; };
const Cruce: React.FC = () => { const t = useNow(), uE = cruza(t, T_E1, T_E2), uH = cruza(t, T_H1, T_H2), nE = t < T_E1 ? 1 : t < T_E2 - 0.03 ? 2 : 3, nH = t < T_H1 ? 1 : t < T_H2 - 0.03 ? 2 : 3;
  const hilo = <Soga key="h" pts={hiloSuelo} e={ESP} />, ella = <Cuerpo key="ella" n={nE} u={uE} k={`ella${nE}`} fase={0.4} />, el = <Cuerpo key="el" n={nH} u={uH} k={`el${nH}`} fase={0.4} />;
  const gente = t < T_E1 ? [<Cuerpo key="p" n={1} u={0} fase={0.4} />, hilo] : t >= T_H2 - 0.03 ? [hilo, <Cuerpo key="p" n={3} u={uH} fase={0.4} />] : uE < 0.5 ? [ella, el, hilo] : uH < 0.5 ? [el, hilo, ella] : [hilo, el, ella];
  return <><Suelo /><Viento y0={1090} y1={1215} n={10} f={0.4} vel={1.1} seed={9} />{gente}<Polvo x={PC + 118} y={YF} t0={T_E2 - 0.05} r={34} n={8} cor="236,200,146" /><Polvo x={PC - 70} y={YF} t0={T_H2 - 0.05} r={34} n={8} cor="236,200,146" seed={6} /><Viento y0={1370} y1={1500} n={10} f={0.34} vel={1.25} /></>; };
const D10: Shot = {
  a: T_PIES, b: T_HOY, focus: 10, fade: 0, desf: () => 0, tone: "saturate(1.05)",
  cam: [KV(T_PIES, ver(DES, [548, 775], D, 2.0)), KV(em("Esta vez la") - 0.12, ver(DES, [548, 782], D, 2.12), 0, "l"), KV(em("la cruzaron ellos") + 0.12, ver(DES, [540, 1206], D, 2.1), 0, "io"), KV(T_E1 - 0.05, ver(DES, [548, 1208], D, 2.2), 0, "l"), KV(T_E1 + 0.35, ver(DES, [600, 1206], D, 2.12), 0, "io"), KV(T_E2 + 0.1, ver(DES, [604, 1210], D, 2.12), 0, "l"),
    KV(T_H1 + 0.2, ver(DES, [470, 1210], D, 2.12), 0, "io"), KV(T_H2 + 0.12, ver(DES, [480, 1210], D, 2.1), 0, "l"), KV(T_DP + 0.02, ver(DES, [548, 868], D, 1.92), 0, "io"), KV(fim("despiertos") + 0.02, ver(DES, [548, 862], D, 2.02), 0, "l"), KV(fim("despiertos") + 0.62, ver(DES, [512, 900], D, 0.97), 0, "io"), KV(T_HOY, ver(DES, [512, 898], D, 0.99), 0, "l")],
  layers: [...folha(DES), Lz(DES, <Cruce />, D)], atmos: { poeira: 18, raios: { x: 0.92, ang: 24, forca: 0.4 } },
};

// ---------- D11 · existe todavía, y sigue en México · a janela acesa ----------
const VEN: V2 = [159, 737], T_ZW = em("en México. Así") - 0.42, T_LL = T_COLCHA - 0.14;
// vidros que acendem um a um: [x, y, largura, altura, quando]; antes estão apagados por cima da pintura
const LUCES: [number, number, number, number, number][] = [[987, 773, 44, 76, 0.45], [516, 582, 18, 24, 0.8], [457, 583, 14, 20, 0.62], [660, 652, 34, 76, 1.05], [380, 715, 26, 44, 1.25], [122, 583, 13, 18, 0.95], [20, 580, 14, 18, 1.4]];
const Ventana: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(), on = lin(t, T_HOY + 0.22, T_HOY + 0.34), v = Math.sin(t * 2.1);
  return <svg width={w} height={h} viewBox="0 0 60 78" style={{ overflow: "visible" }}><defs><radialGradient id="luzV" cx=".5" cy=".55" r=".75"><stop offset="0" stopColor="#fff0bd" /><stop offset=".45" stopColor="#ffc65e" /><stop offset="1" stopColor="#d9812a" /></radialGradient></defs>
    <radialGradient id="haloV"><stop offset="0" stopColor="rgba(255,180,80,.55)" /><stop offset="1" stopColor="rgba(255,160,60,0)" /></radialGradient><ellipse cx={30} cy={40} rx={86} ry={92} fill="url(#haloV)" opacity={on} /><rect x={1} y={1} width={58} height={74} rx={2} fill="#3d2411" /><rect x={5} y={5} width={50} height={65} fill="#2b2233" /><g opacity={on}><rect x={5} y={5} width={50} height={65} fill="url(#luzV)" />
      {[1, -1].map((l) => <g key={l} transform={l > 0 ? undefined : "translate(60 0) scale(-1 1)"}><path d={`M 5 5 H 25 C 24 ${22 + v}, 18 38, 9.5 46 L 5 47 Z`} fill="#f4e6c6" stroke="#a97f48" strokeWidth={0.5} /><path d={`M 5 47 L 9.5 47 C ${14 + v * 0.7} 54, ${14.5 + v} 62, ${12.5 + v} 70 H 5 Z`} fill="#ead8b2" stroke="#a97f48" strokeWidth={0.5} />{[10, 15, 20].map((x) => <path key={x} d={`M ${x} 5 C ${x - 0.5} 22, ${x - 4} 36, ${6 + (x - 10) * 0.25} 46`} stroke="#cdb07c" strokeWidth={0.55} fill="none" />)}<rect x={4.5} y={45} width={6} height={3} rx={1.2} fill="#8a5a2a" /></g>)}
      <g transform="translate(30 70)"><radialGradient id="lampV"><stop offset="0" stopColor="#fffbe6" /><stop offset=".35" stopColor="rgba(255,244,200,.7)" /><stop offset="1" stopColor="rgba(255,226,150,0)" /></radialGradient><circle cy={-14} r={27} fill="url(#lampV)" opacity={0.9 + 0.1 * Math.sin(t * 13)} /><path d="M -5 0 H 5 L 3.4 -3 H -3.4 Z M -4.4 -3 Q 0 -8 4.4 -3 Z" fill="#7a4a1e" stroke="#3a200c" strokeWidth={0.5} /><path d="M -3 -7 C -5.4 -12 -3.4 -16 -2.2 -21 H 2.2 C 3.4 -16 5.4 -12 3 -7 Z" fill="rgba(255,255,240,.5)" stroke="#b98f55" strokeWidth={0.4} /><path d={`M -1.5 -8 Q -2 -11 ${0.5 * Math.sin(t * 17)} ${-15 - Math.sin(t * 23)} Q 2 -11 1.5 -8 Z`} fill="#fff" stroke="#ffb43c" strokeWidth={0.7} /></g></g>
    <rect x={5} y={5} width={50} height={65} fill="none" stroke="#24140a" strokeWidth={1.2} /><rect x={-3} y={70} width={66} height={7} rx={1.5} fill="#6d4522" stroke="#24140a" strokeWidth={1.2} /></svg>; };
const Noche: React.FC = () => { const t = useNow(), u = t - T_HOY, x = 640 - 74 * u, b = (k: number) => -4 * Math.abs(Math.sin(t * 12 + k)), k = 1 - 0.04 * u;
  return <>{LUCES.map(([lx, ly, w, h, a], i) => { const p = lin(u, a, a + 0.1); return <React.Fragment key={i}><div style={{ position: "absolute", left: lx - w / 2, top: ly - h / 2, width: w, height: h, borderRadius: 3, background: "#2c2032", opacity: 0.86 * (1 - p) }} /><div style={{ position: "absolute", left: lx - w * 1.7, top: ly - h * 1.2, width: w * 3.4, height: h * 2.4, background: "radial-gradient(ellipse, rgba(255,186,90,.6), rgba(255,160,60,0) 68%)", mixBlendMode: "screen", opacity: p * (0.8 + 0.5 * Math.max(0, 1 - (u - a) / 0.35)) }} /></React.Fragment>; })}
    <Humo x={95} y={600} /><Humo x={470} y={545} k={0.4} /><Asta x={262} base={614} topo={428} w={150} fase={2.1} />
    <Esc x={x} y={930} s={k}><Somb x={x - 78} y={926} w={120} /><Im s={`vie-seb-guia-${passo(t, 0.27)}`} x={x - 78} y={926 + b(0)} ph={212} sx={-1} rot={-1 * Math.sin(t * 11.6)} clip={SIN_CUERDA} filtro="brightness(.88)" /><Somb x={x + 24} y={940} w={104} /><Im s={`vie-dol-camina-${passo(t, 0.27, 0.5)}`} x={x + 24} y={940 + b(1)} ph={206} sx={-1} rot={-1 * Math.sin(t * 11.6 + 1)} filtro="brightness(.88)" /></Esc></>; };
const D11: Shot = {
  a: T_HOY, b: T_COLCHA, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T_HOY, ver(ASC, [512, 700], CH, 0.9)), KV(em("todavía") + 0.1, ver(ASC, [420, 760], CH, 1.12), 0, "io"), ...zoomA(ASC, T_ZW, T_LL, [414, 758], 1.14, VEN, 22), KV(T_COLCHA + 0.2, ver(ASC, VEN, CH, 24), 0, "l")],
  layers: [...folha(ASC), Lz(ASC, <Noche />, CH - 0.002), Hc(ASC, (w, h) => <Ventana w={w} h={h} />, VEN, CH - 0.004, 60, 78)], atmos: { poeira: 18 },
};

export const SHOTS_D: Shot[] = [D1, D2, D3a, D3b, D4a, D4b, D5, D6, D7a, D7b, D8a, D8b, D9, D10, D11];
export const CARTOES_D: Cartao[] = [];
export const ROTULOS_D: Rotulo[] = [
  { a: T_PEL, b: T_BAL - 0.12, txt: "LA MESILLA · 1871", cor: "branco" },
  { a: T_ASC - 0.04, b: T_VEI - 0.02, txt: "LA ASCENSIÓN · 1872", cor: "ouro" },
  { a: em("Veinte años") + 0.06, b: T_OTRA - 0.02, txt: "20 AÑOS DESPUÉS", cor: "branco" },
];
// SOM: T_D → praça à tarde, dois grupos de botas chegando, vozes de homem gritando, crescendo até o tiro
// SOM: em("elecciones") → pancada de madeira (a urna voa) e papéis no ar
// SOM: em("balazos") + 0.06 → UM estampido seco com eco na praça; corrida que se afasta; depois NADA (só vento) até em("A muchos vecinos")
// SOM: em("nueve muertos") → um chapéu rolando na terra e parando, baixinho, 1 s
// SOM: em("A muchos vecinos") → tochas (fogo), passos de muita gente; em("perseguir") + 0.3 → dois postigos batem, secos
// SOM: em("Y noventa y seis") → pena no papel; em("seis familias") + 0.12 → pergaminho desenrola; daí até em("petición") + 0.42 → 96 riscos de pena em onda
// SOM: em("bandera mexicana") → pano que vira e estala ao vento
// SOM: em("doblaron") + 0.16 → lã dobrada, fofa; em("cruzaron el desierto") → carroça, cascos, vento seco
// SOM: em("levantaron otro") − 0.24 → tijolos encaixando em rajada, como no capítulo A
// SOM: em("Antes, la frontera") − 0.88 → o galo velho canta torto, rouco, falhando no fim
// SOM: em("la frontera los") → o mesmo som do fio passando sobre a cama da abertura, abafado (lembrança)
// SOM: em("Esta vez la") → vento e o zumbido baixo do fio; fim("la cruzaron ellos") + 0.92 → a bota dela na terra; + 1.96 → a sandália dele na terra; nada mais até em("despiertos")
