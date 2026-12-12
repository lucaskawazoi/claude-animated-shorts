// Küster Konrad ep. 5, capítulo 3 (quadros 1262 → 2192, 42,07 → 73,07 s): «a regra, o espelho, a pergunta».
//  s1 (1262 → 1503) preto chapado → um foco acende num «4» de papel pendurado por fios; em «Zufall» (45,91, impacto) os fios
//      arrebentam, o 4 bate no chão e racha em duas metades que se afastam sobre uma régua de papel; descem dois cartões «?»
//      (sinete | roda) e o contador «1000+ JAHRE»; uma folha FACE sobe e cobre a lente («a linha do tempo vira o tampo da mesa»).
//  s2 (1503 → 1953) a stube à noite (fatias escurecidas, janela acesa): a folha continua subindo e revela a coroa na mesa; o Konrad
//      acende 1 · 2 · 4 velas com um acendedor no fim de «Kerze», «zwei», «vier»; «Heiligabend»: neve e estrela na janela; ele vai
//      ao meio da mesa, a Bíblia desliza à esquerda: «VERSPRECHEN» × «ZÄHLER»; «heller»: a sala clareia em 4 degraus e o contador
//      enche; em «Also:» ele joga um cartão em branco na lente (papel FOLHA chapado).
//  s3 (1953 → 2192) a sakristei: o cartão sai da lente e pousa no quadro de cortiça; «WER HAT DIE VIER BESTIMMT?» se escreve na
//      fala; «HAMBURG?» (69,85) e «ROM?» (71,29) chegam com fio vermelho; mergulho no «HAMBURG?» até o papel FOLHA encher a lente.
// Peças novas (só aqui): Quatro (o 4 de papel e as metades), Fios, Regua, CartaoQ (sinete/roda), Contador, Foco, Cone, Fatia
// (fatia da stube com brilho controlado = a noite), Janela (brilho, neve, estrela), MesaN (a Mesa do comum com toalha de altura
// fixa e frente longa), Acendedor, Etiqueta, AdventPlaca, Biblia, ZaehlerPlaca, Cartao (cartões do quadro), Fios3.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMBAR, DS, F, FACE, FOLHA, FRAKTUR, H, K, PH, PLACA, PW, RUBI, T, TINTA, Wp, BGP, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import { Kranz, Q, velaXY } from "./comum";

// ---------- câmera ↔ mundo ----------
type Cam = [number, number, number];                                        // alvo x, alvo y, z
const at = (sx: number, sy: number, d: number, c: Cam): V2 => [c[0] + ((sx - 540) * (d - c[2])) / F, c[1] + ((sy - 960) * (d - c[2])) / F];
const sz = (px: number, d: number, c: Cam) => (px * (d - c[2])) / F;        // px de tela sob a câmera c → tamanho de mundo em d
const tela = (w: V2, d: number, c: Cam): V2 => [540 + ((w[0] - c[0]) * F) / (d - c[2]), 960 + ((w[1] - c[1]) * F) / (d - c[2])];
const KC = (t: number, c: Cam, e?: Key[5]): Key => K(t, [c[0], c[1]], c[2], 0, e);
const camDe = (keys: Key[], t: number): Cam => { const k = camAt(keys, t); return [k[1], k[2], k[3]]; };
const pop = (t: number, t0: number, d = 0.22) => (t < t0 ? 0 : Math.min(1.08, 0.55 + 0.45 * backOut((t - t0) / d, 2)));
// mão do boneco (rig com braço a1/a2, s = 1 direito, −1 esquerdo) → mundo; pés em (xw, yF), u = mundo por unidade do desenho
const mao = (xw: number, yF: number, u: number, a1: number, a2: number, s = 1): V2 => {
  const r = (a: number) => (a * Math.PI) / 180;
  const ex = s * 50 - 105 * Math.sin(r(a1)), ey = -330 + 105 * Math.cos(r(a1));
  return [xw + (ex - 101 * Math.sin(r(a1 + a2))) * u, yF + (ey + 101 * Math.cos(r(a1 + a2)) - 19) * u];
};

const A = Q[2] / 30, B = Q[3] / 30;                                         // 42,067 e 73,067
const T12 = 1503 / 30, T23 = 1953 / 30;                                     // 50,1 (s1 → s2) e 65,1 (s2 → s3)

// =====================================================================================================================
// s1 · o 4 de papel no escuro
// =====================================================================================================================
const R1: Cam = [0, 0, 0];
const D4 = 9, DKO1 = 6;
const P4 = at(540, 560, D4, R1), W4 = sz(400, D4, R1), H4 = sz(560, D4, R1);
const Q4 = "M240 20 L330 20 L330 360 L390 360 L390 440 L330 440 L330 540 L240 540 L240 440 L20 440 L20 365 Z M240 150 L240 360 L112 360 Z";
const ZZ = Array.from({ length: 11 }, (_, i) => [64 + ((((Math.sin(i * 12.9 + 3.3) * 43758.5) % 1) + 1) % 1 - 0.5) * 9, i * 10] as [number, number]);
const zz = ZZ.map(([x, y]) => `${x.toFixed(1)}% ${y}%`).join(", ");
const CLIP4 = { L: `polygon(-6% -6%, ${ZZ[0][0].toFixed(1)}% -6%, ${zz}, ${ZZ[10][0].toFixed(1)}% 106%, -6% 106%)`,
  R: `polygon(106% -6%, ${ZZ[0][0].toFixed(1)}% -6%, ${zz}, ${ZZ[10][0].toFixed(1)}% 106%, 106% 106%)` };
const Quatro: React.FC<{ w: number; h: number; k: "L" | "R" }> = ({ w, h, k }) => (
  <div style={{ width: w, height: h, clipPath: CLIP4[k] }}>
    <svg viewBox="0 0 400 560" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <path d={Q4} transform="translate(12 14)" fill="rgba(0,0,0,.5)" fillRule="evenodd" />
      <path d={Q4} fill={FACE} stroke={TINTA} strokeWidth={13} strokeLinejoin="round" fillRule="evenodd" />
      <path d="M262 60 V320 M60 400 H220" stroke={TINTA} strokeOpacity={0.1} strokeWidth={5} />
    </svg>
  </div>
);
const CAI = 45.62, BATE = 45.91;                                            // os fios arrebentam; o 4 bate no chão («Zufall»)
const mv4 = (k: "L" | "R") => (t: number) => {
  const q = lin(t, CAI, BATE), cai = 100 * q * q, s = k === "L" ? -1 : 1;
  const quica = t > BATE ? -16 * Math.sin(Math.PI * lin(t, BATE, BATE + 0.16)) : 0;
  const racha = outC(lin(t, BATE, BATE + 0.14)), sai = outC(lin(t, 46.6, 47.35));
  const bal = t < CAI ? 1.4 * Math.sin(t * 2.3) : 0;
  return { dx: s * 16 * racha + (k === "L" ? -200 : 170) * sai, dy: cai + quica, rot: bal + s * 5 * racha * (1 - sai) };
};
const Fios: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), sobe = t < CAI ? 0 : (t - CAI) * 5200;
  return (
    <svg viewBox="0 0 400 560" width={w} height={h} style={{ display: "block", overflow: "visible", opacity: t < CAI + 0.18 ? 1 : 0 }}>
      <g transform={`translate(0 ${-sobe}) rotate(${t < CAI ? 1.4 * Math.sin(t * 2.3) : 0} 200 280)`} stroke={FACE} strokeOpacity={0.7} strokeWidth={4}>
        <line x1={150} y1={200} x2={150} y2={-1500} /><line x1={285} y1={24} x2={285} y2={-1500} />
      </g>
    </svg>
  );
};
// a régua de papel no chão (abre do meio para as pontas junto com as metades)
const Regua: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 46.62, 47.38));
  return (
    <div style={{ width: w, height: h, clipPath: `inset(0 ${50 * (1 - p)}% 0 ${50 * (1 - p)}%)` }}>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block" }}>
        <rect x={0} y={0} width={w} height={h} fill={FACE} stroke={TINTA} strokeWidth={4} />
        {Array.from({ length: Math.floor(w / 18) }, (_, i) => <line key={i} x1={9 + i * 18} y1={0} x2={9 + i * 18} y2={i % 5 === 0 ? h * 0.7 : h * 0.38} stroke={TINTA} strokeWidth={i % 5 === 0 ? 4 : 2.5} />)}
      </svg>
    </div>
  );
};
// cartão pendurado com «?»: sinete (Roma) ou roda (Hamburgo) — sem anos ainda
const CartaoQ: React.FC<{ w: number; h: number; tipo: "siegel" | "rad" }> = ({ w, h, tipo }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w / 2 - 3, bottom: h, width: 6, height: 1500, background: FACE, opacity: 0.7 }} />
    <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `7px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 12px 0 rgba(0,0,0,.45)" }}>
      <svg viewBox="0 0 250 210" width="100%" height="100%" style={{ display: "block" }}>
        {tipo === "siegel" ? <g>
          <path d={Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r = 74 + (i % 2 ? 7 : 0); return `${i ? "L" : "M"}${125 + r * Math.cos(a)} ${105 + r * Math.sin(a)}`; }).join(" ") + " Z"}
            fill={RUBI} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={125} cy={105} r={52} fill="none" stroke={TINTA} strokeOpacity={0.45} strokeWidth={5} />
          <text x={125} y={138} textAnchor="middle" fontFamily="Anton" fontSize={92} fill={FACE}>?</text>
        </g> : <g>
          {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={125} y1={105} x2={125 + 70 * Math.cos(a)} y2={105 + 70 * Math.sin(a)} stroke={TINTA} strokeWidth={9} />; })}
          <circle cx={125} cy={105} r={72} fill="none" stroke={TINTA} strokeWidth={16} />
          <circle cx={125} cy={105} r={30} fill={FOLHA} stroke={TINTA} strokeWidth={7} />
          <text x={125} y={138} textAnchor="middle" fontFamily="Anton" fontSize={92} fill={RUBI} stroke={FOLHA} strokeWidth={5} paintOrder="stroke fill">?</text>
        </g>}
      </svg>
    </div>
  </div>
);
const CARTAO_T = 47.71;                                                     // fim de «Entscheidungen»: os cartões descem
const mvCartao = (atraso: number) => (t: number) => { const p = lin(t, CARTAO_T + atraso, CARTAO_T + atraso + 0.4); return { dy: -900 * (1 - backOut(p, 1.3)) }; };
const Contador: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), n = Math.round(1000 * outC(lin(t, 48.2, 48.63))), mais = t >= 48.89;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, fontSize: 64, transform: `scale(${pop(t, mais ? 48.89 : 48.1)})`, whiteSpace: "nowrap" }}>
        {n}{mais ? <span style={{ color: RUBI }}>+</span> : null} JAHRE
      </div>
    </div>
  );
};
const Foco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = Math.max(0.0005, outC(lin(t, 42.22, 42.8)));
  return <div style={{ width: w, height: h, background: `radial-gradient(ellipse ${720 * k}px ${1200 * k}px at ${w / 2 + 20}px ${h / 2 + 50}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 54%, rgba(0,0,0,.92) 90%, #000 100%)` }} />;
};
const Cone: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), o = lin(t, 42.25, 42.75);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", opacity: o }}>
      <defs><linearGradient id="c3cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={AMBAR} stopOpacity={0.2} /><stop offset="1" stopColor={AMBAR} stopOpacity={0.05} /></linearGradient></defs>
      <path d={`M${w / 2 - w * 0.07} 0 L${w / 2 + w * 0.07} 0 L${w * 0.95} ${h} L${w * 0.05} ${h} Z`} fill="url(#c3cone)" />
    </svg>
  );
};
const KO1 = at(725, 1280, DKO1, R1), U1 = sz(140, DKO1, R1) / 118, HW1 = 627 * U1, YF1 = KO1[1] + 509 * U1;
const kon1 = pose([
  [A, { expr: "wissend", olhar: [-14, -16], cab: -6, boca: "fala" }],
  [43.45, { expr: "skeptisch", olhar: [-16, -18] }],                                          // «vorbei»
  [44.39, { expr: "aha", olhar: [-18, -20], be1: 130, be2: -30 }],                            // «Zahl»: aponta o 4
  [BATE, { expr: "schock", olhar: [-12, -10], be1: 40, be2: 10 }], ...pulo(BATE, 26),         // «Zufall»
  [46.93, { expr: "wissend", olhar: [-10, -12], cab: -2, be1: 110, be2: -20, bd1: -110, bd2: 20 }], // «zwei»: um braço para cada lado
  [48.32, { expr: "ueberrascht", olhar: [0, -16] }],                                          // «tausend»
  [49.68, { expr: "nachdenklich", olhar: [-6, -10], be1: 6, be2: 4, bd1: -6, bd2: -4 }],
]);
const FOLHA_T0 = 49.72;                                                     // a folha FACE sobe e cobre a lente em T12
const s1: Shot = { a: A, b: T12, fade: 0, hits: [BATE], atmos: { poeira: 14, seed: 53 }, focus: D4,
  layers: [
    H((w, h) => <div style={{ width: w, height: h, background: "#000" }} />, 0, 0, 40, 14400, 15600),
    H((w, h) => <div style={{ width: w, height: h, background: "linear-gradient(rgba(243,230,196,.09), rgba(243,230,196,0) 70%)" }} />, ...at(540, 1460, 9.06, R1), 9.06, sz(2600, 9.06, R1), sz(1040, 9.06, R1)),
    H((w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse, rgba(247,201,72,.3), rgba(247,201,72,0) 70%)" }} />, ...at(540, 946, 9.05, R1), 9.05, sz(980, 9.05, R1), sz(150, 9.05, R1)),
    H((w, h) => <Cone w={w} h={h} />, ...at(540, 400, 9.1, R1), 9.1, sz(1000, 9.1, R1), sz(1100, 9.1, R1)),
    H((w, h) => <Fios w={w} h={h} />, P4[0], P4[1], D4 + 0.01, W4, H4, { to: CAI + 0.2 }),
    H((w, h) => <Regua w={w} h={h} />, ...at(530, 953, 8.95, R1), 8.95, sz(740, 8.95, R1), sz(30, 8.95, R1), { from: 46.6 }),
    H((w, h) => <Quatro w={w} h={h} k="L" />, P4[0], P4[1], D4, W4, H4, { mv: mv4("L") }),
    H((w, h) => <Quatro w={w} h={h} k="R" />, P4[0], P4[1], D4 - 0.001, W4, H4, { mv: mv4("R") }),
    H((w, h) => <CartaoQ w={w} h={h} tipo="siegel" />, ...at(280, 330, 8.9, R1), 8.9, sz(250, 8.9, R1), sz(210, 8.9, R1), { from: CARTAO_T, mv: mvCartao(0) }),
    H((w, h) => <CartaoQ w={w} h={h} tipo="rad" />, ...at(836, 330, 8.9, R1), 8.9, sz(250, 8.9, R1), sz(210, 8.9, R1), { from: CARTAO_T + 0.08, mv: mvCartao(0.08) }),
    H((w, h) => <Contador w={w} h={h} />, ...at(540, 790, 8.8, R1), 8.8, sz(520, 8.8, R1), sz(130, 8.8, R1), { from: 48.1 }),
    boneco("konrad", KO1[0], YF1, DKO1, HW1, kon1, { sharp: true }),
    H((w, h) => <Foco w={w} h={h} />, ...at(540, 960, 4.9, R1), 4.9, 1250, 1900),
    H((w, h) => <div style={{ width: w, height: h, background: FACE }} />, 0, -20, 3, 700, 1100, { from: FOLHA_T0 - 0.02, mv: (t) => ({ dy: 2650 * (1 - lin(t, FOLHA_T0, T12)) }) }),
  ],
  cam: [KC(A, [0, 0, 0]), KC(42.8, [0, -10, 0.3], "o"), KC(44.2, [6, -12, 0.36], "l"),
    KC(44.8, [0, 0, 1.0], "o"), KC(45.85, [0, 0, 1.04], "l"), KC(46.35, [0, 0, 1.04], "l"),
    KC(46.95, [0, -10, 0.15], "o"), KC(48.3, [-6, -12, 0.2], "l"), KC(48.85, [0, -20, 0.45], "o"), KC(T12, [0, -20, 0.47], "l")] };

// =====================================================================================================================
// s2 · a stube à noite: 1 · 2 · 4 velas, Heiligabend, o espelho (Bíblia × mesa alemã), «heller»
// =====================================================================================================================
const C1: Cam = [0, 0, 1.0];
const DK = 5.5, DM = 5.6, DKO = 6.6, DBI = 5.55, DPL = 5.45, DTG = 5.46, DAZ = 5.48, DCA = 4.5;
// a coroa no terço de baixo (chamas abaixo da legenda), o Konrad atrás da mesa no terço de cima
const KZ = at(600, 1351, DK, C1), KZW = sz(644, DK, C1), KZH = sz(440, DK, C1);
const U2 = sz(105, DKO, C1) / 118, HW2 = 627 * U2, KOH = at(260, 640, DKO, C1), KX2 = KOH[0], YF2 = KOH[1] + 509 * U2;
const MT = at(0, 1060, DM, C1)[1], MX = -60, MW = 1300, MH = 1560, TOALHA = 260;
const W0: Cam = [-60, -30, 0.1], C2: Cam = [20, 10, 1.15], C3: Cam = [0, -10, 0.9], CH: Cam = [40, -20, 0.6], CM: Cam = [-105.6, -40, 0.3], CM2: Cam = [-104, -38, 0.36];
const KX2B = CM[0];                                                         // no espelho ele fica no meio do quadro
const ACENDE: Record<number, number> = { 1: 53.53, 2: 54.61, 3: 56.05, 0: 56.05 };  // «Kerze» · «zwei» · «vier»
const NUMERO: Record<number, string> = { 1: "1", 2: "2", 3: "3", 0: "4" };
const luzK = (i: number, t: number) => clamp((t - ACENDE[i]) / 0.1);
const DEGRAUS = [63.11, 63.51, 63.75, 64.32];                               // «Woche» · «Woche» · «wird» · «heller»
const luzSala = (t: number) => 0.32 + DEGRAUS.reduce((s, d) => s + 0.17 * outC(lin(t, d, d + 0.12)), 0);
const pavio = (i: number): V2 => { const [fx, fy] = velaXY(i, 4); return [KZ[0] + (fx - 0.5) * KZW, KZ[1] + (fy - 0.5) * KZH]; };

const Fatia: React.FC<{ w: number; h: number; i: number }> = ({ w, h, i }) => {
  const b = luzSala(useNow());
  return <Img src={staticFile(`glaube/prof/stube-p${i}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: `brightness(${b.toFixed(3)}) saturate(${(0.7 + 0.3 * b).toFixed(3)})` }} />;
};
const NOITE: Layer[] = (DS.stube ?? [40, 38.21, 33.95, 18.57, 6]).map((d, i) =>
  H((w, h) => <Fatia w={w} h={h} i={i} />, 0, 0, d, (1600 * d) / F, (2400 * d) / F, i === 0 ? { cover: PW / PH } : {}));
// o vidro da janela (pintura 655–950 × 200–600), entre a fatia do fundo (p0) e a parede (p1): brilho, neve e estrela
const JAN = { x: 802, y: 400, w: 290, h: 400 }, DJ = 39.4, ESTRELA = 57.49;
const FLOCOS = Array.from({ length: 26 }, (_, i) => ({ x: ((Math.sin(i * 91.7) * 1e4) % 1 + 1) % 1, y0: ((Math.sin(i * 37.1) * 1e4) % 1 + 1) % 1, r: 3 + (i % 4) * 1.6, v: 0.16 + (i % 5) * 0.03 }));
const Janela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), neve = lin(t, 57.2, 57.5), e = pop(t, ESTRELA, 0.26);
  const R = w * 0.16, sx = w * 0.32, sy = h * 0.24;
  const est = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? R * 0.45 : R; return `${k ? "L" : "M"}${sx + r * Math.cos(a)} ${sy + r * Math.sin(a)}`; }).join(" ") + " Z";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block" }}>
      <defs><radialGradient id="c3jan" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor={AMBAR} stopOpacity={0.42} /><stop offset="1" stopColor={AMBAR} stopOpacity={0.1} /></radialGradient>
        <radialGradient id="c3est"><stop offset="0" stopColor={AMBAR} stopOpacity={0.75} /><stop offset="1" stopColor={AMBAR} stopOpacity={0} /></radialGradient></defs>
      <rect x={0} y={0} width={w} height={h} fill="url(#c3jan)" />
      {neve > 0 ? FLOCOS.map((f, i) => { const y = ((f.y0 + (t - 57.2) * f.v) % 1) * h, x = f.x * w + Math.sin(t * 1.3 + i) * 6;
        return <circle key={i} cx={x} cy={y} r={f.r} fill={FACE} stroke={TINTA} strokeWidth={1.2} opacity={neve} />; }) : null}
      {e > 0 ? <g transform={`translate(${sx} ${sy}) scale(${e}) translate(${-sx} ${-sy})`}>
        <circle cx={sx} cy={sy} r={R * 2.2} fill="url(#c3est)" opacity={0.8 + 0.2 * Math.sin(t * 6)} />
        <path d={est} fill={AMBAR} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      </g> : null}
    </svg>
  );
};
// a Mesa do comum, com toalha de altura fixa (a câmera desce e sobe: a frente preta precisa ir até bem embaixo)
const dentes = (n: number, a: number, b: number) => Array.from({ length: n + 1 }, (_, k) => `${100 - (k * 100) / n}% ${k % 2 ? b : a}%`).join(",");
const MesaN: React.FC<{ w: number; h: number; toalha: number; run: [number, number] }> = ({ w, h, toalha, run }) => {
  const b = luzSala(useNow()), th = (toalha / h) * 100;
  return (
    <div style={{ width: w, height: h, position: "relative", background: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: FACE, clipPath: `polygon(0 0,100% 0,${dentes(80, th * 0.86, th)})` }} />
      <div style={{ position: "absolute", left: `${run[0] * 100}%`, width: `${(run[1] - run[0]) * 100}%`, top: 0, bottom: 0, background: RUBI, clipPath: `polygon(0 0,100% 0,${dentes(16, th * 1.02, th * 1.16)})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: toalha * 1.2, background: TINTA, opacity: 0.42 * (1 - (b - 0.32) / 0.68) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: Math.max(3, toalha * 0.02), background: TINTA, opacity: 0.5 }} />
    </div>
  );
};
// etiqueta com o número de cada vela (pendurada no corpo da vela quando ela acende)
const Etiqueta: React.FC<{ w: number; h: number; n: string; t0: number }> = ({ w, h, n, t0 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, transform: `scale(${pop(t, t0)}) rotate(-4deg)`, background: FOLHA, border: `${Math.max(3, w * 0.06)}px solid ${TINTA}`, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.68, color: n === "4" ? RUBI : TINTA, boxShadow: "0 5px 0 rgba(0,0,0,.4)" }}>{n}</div>
  );
};
const QUARTO = 55.69;                                                        // fim de «vierten»: a placa já diz «4. ADVENT»
const AdventPlaca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), n = t >= QUARTO ? 4 : t >= ACENDE[2] ? 2 : 1, t0 = n === 4 ? QUARTO : n === 2 ? ACENDE[2] : ACENDE[1];
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, fontSize: 66, whiteSpace: "nowrap", transform: `scale(${pop(t, t0)})` }}><span style={{ color: n === 4 ? RUBI : TINTA }}>{n}.</span> ADVENT</div>
    </div>
  );
};
// o acendedor: vareta que sobe de baixo do quadro até o pavio (nunca cruza a faixa da legenda), acende no fim da palavra e volta
const Acendedor: React.FC<{ w: number; h: number; box: V2; alvo: V2; t0: number; tl: number }> = ({ w, h, box, alvo, t0, tl }) => {
  const t = useNow(), c = camDe(CAM2, t);
  const loc = (s: V2): V2 => { const q = at(s[0], s[1], DAZ, c); return [((q[0] - box[0]) * F) / DAZ + w / 2, ((q[1] - box[1]) * F) / DAZ + h / 2]; };
  const sp = tela(alvo, DK, c), [px, py] = loc(sp), [hx, hy] = loc([sp[0] + 170, 2080]);
  const p = outC(lin(t, t0, t0 + 0.32)) * (1 - outC(lin(t, tl + 0.18, tl + 0.42)));
  if (p <= 0.001) return null;
  const ex = hx + (px - hx) * p * 0.97, ey = hy + (py - hy) * p * 0.97, fl = 1 + 0.12 * Math.sin(t * 31);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <line x1={hx} y1={hy} x2={ex} y2={ey} stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
      <line x1={hx} y1={hy} x2={ex} y2={ey} stroke={FACE} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={ex} cy={ey - 9 * fl} rx={7} ry={13 * fl} fill={AMBAR} stroke={TINTA} strokeWidth={2.5} />
    </svg>
  );
};
const BRACO: Record<string, [number, number]> = { e1: [-20, -15], e2: [-10, -10], e3: [-55, -15] };
const acendedor = (i: number, t0: number): Layer => {
  const alvo = pavio(i), box: V2 = [alvo[0], alvo[1] + 220];
  return H((w, h) => <Acendedor w={w} h={h} box={box} alvo={alvo} t0={t0} tl={ACENDE[i]} />, box[0], box[1], DAZ, 900, 900, { from: t0, to: ACENDE[i] + 0.45 });
};
// a Bíblia aberta na mesa (Jesaja 9): a linha «großes Licht» acende em «Versprechen»
const Biblia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), luz = outC(lin(t, 59.2, 59.63));
  const pag: React.CSSProperties = { position: "absolute", top: 0, bottom: h * 0.06, width: w * 0.475, background: FOLHA, border: `4px solid ${TINTA}`, boxSizing: "border-box",
    fontFamily: FRAKTUR, fontSize: 41, lineHeight: 1.1, color: TINTA, padding: "20px 12px", textAlign: "center" };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: luz }}>
        {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.3; return <line key={i} x1={w * 0.74 + Math.cos(a) * 60} y1={h * 0.5 + Math.sin(a) * 60} x2={w * 0.74 + Math.cos(a) * 150} y2={h * 0.5 + Math.sin(a) * 150} stroke={AMBAR} strokeWidth={8} strokeLinecap="round" />; })}
      </svg>
      <div style={{ position: "absolute", left: -6, right: -6, top: h * 0.05, bottom: 0, background: TINTA, borderRadius: 8 }} />
      <div style={{ ...pag, left: w * 0.02 }}>Das Volk,<br />das im<br />Finstern<br />wandelt,</div>
      <div style={{ ...pag, right: w * 0.02 }}>sieht ein<br /><span style={{ background: `rgba(247,201,72,${0.9 * luz})`, padding: "0 4px" }}>großes<br />Licht.</span>
        <div style={{ fontFamily: "Anton", fontSize: 44, color: RUBI, marginTop: 8 }}>JESAJA 9</div></div>
      <div style={{ position: "absolute", left: w / 2 - 3, top: 0, bottom: h * 0.06, width: 6, background: TINTA }} />
    </div>
  );
};
const ZaehlerPlaca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, transform: `scale(${pop(t, 62.27)})`, padding: "10px 30px 16px" }}>
        <div style={{ fontSize: 68 }}>ZÄHLER</div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
          {DEGRAUS.map((d, i) => <div key={i} style={{ width: 40, height: 40, border: `6px solid ${TINTA}`, boxSizing: "border-box", background: t >= d ? AMBAR : "transparent", transform: `scale(${t >= d ? pop(t, d, 0.16) : 1})` }} />)}
        </div>
      </div>
    </div>
  );
};
const kon2 = pose([
  [T12, { expr: "wissend", olhar: [16, 12], cab: 4, boca: "fala" }],
  [50.55, { expr: "aha", olhar: [12, 4], be1: 135, be2: -35 }],                                   // «Regel»: dedo para o alto
  [51.43, { expr: "zwinkern", olhar: [14, 8] }],                                                  // «jeder»
  [52.65, { expr: "nachdenklich", olhar: [18, 18], cab: 6, be1: 6, be2: 4, bd1: BRACO.e1[0], bd2: BRACO.e1[1] }], // «Advent»: o acendedor
  [ACENDE[1], { expr: "aha", olhar: [16, 18] }],                                                  // «Kerze»: 1ª vela
  [53.95, { expr: "wissend", olhar: [6, 20], bd1: BRACO.e2[0], bd2: BRACO.e2[1] }],               // vai à 2ª
  [ACENDE[2], { expr: "begeistert" }],                                                            // «zwei»
  [55.2, { expr: "wissend", olhar: [18, 12], bd1: BRACO.e3[0], bd2: BRACO.e3[1] }],               // estica até a 3ª
  [ACENDE[3], { expr: "begeistert", olhar: [16, 4] }], ...pulo(ACENDE[3], 18),                     // «alle vier»
  [56.5, { bd1: -6, bd2: -4 }],
  [56.84, { expr: "ehrfuerchtig", olhar: [18, -16], cab: 8 }],                                    // «Heiligabend»: a janela
  [ESTRELA, { expr: "aha", olhar: [18, -18] }],                                                   // a estrela
  ...andar(57.65, 0.56),                                                                          // vai ao meio da mesa
  [58.22, { expr: "nachdenklich", olhar: [-18, 12], cab: -6 }],                                   // «Bibel»
  [59.63, { expr: "ehrfuerchtig", olhar: [-16, 6], be1: 100, be2: -30 }],                         // «Versprechen»
  [60.69, { expr: "wissend", olhar: [18, 12], cab: 6, be1: 6, be2: 4, bd1: -75, bd2: -10 }],      // «Tisch»
  [62.27, { expr: "aha", bd1: -125, bd2: 20 }],                                                   // «Zähler»
  [63.11, { expr: "ueberrascht", olhar: [0, -10], cab: 0, bd1: -6, bd2: -4 }],                    // «Woche für Woche»
  [64.32, { expr: "begeistert", olhar: [0, -6] }],                                                // «heller»
  [64.45, { expr: "wissend", olhar: [4, -4], bd1: -150, bd2: -20 }],                              // pega o cartão
  [64.82, { expr: "zwinkern", bd1: -40, bd2: -60 }],                                              // «Also:»: joga na lente
]);
// o cartão em branco que o Konrad joga na lente (na frente de tudo: d 4,5)
const JOGA = 64.82, MAO_C = tela(mao(KX2B, YF2, U2, -150, -20), DKO, CM), CART2 = at(MAO_C[0] + 10, MAO_C[1] - 50, DCA, CM), CART2W = sz(190, DCA, CM), CART2H = sz(130, DCA, CM);
const mvCart2 = (t: number) => {
  const p = lin(t, JOGA, T23 - 0.04), e = p * p * p, s = 1 + 17 * e, wob = t < JOGA ? Math.sin(t * 9) * 3 : 0;
  return { dx: ((CM[0] - CART2[0]) * F * e) / DCA, dy: ((CM[1] - CART2[1]) * F * e) / DCA, s: s * pop(t, 64.45, 0.2), rot: wob + 12 * e };
};
const CAM2: Key[] = [KC(T12, W0), KC(50.7, [-58, -28, 0.15], "o"), KC(51.95, [-56, -26, 0.2], "l"),
  KC(52.4, C1, "o"), KC(53.95, [4, 0, 1.03], "l"),
  KC(54.3, C2, "o"), KC(55.15, [22, 10, 1.17], "l"),
  KC(55.5, C3, "o"), KC(56.55, [0, -10, 0.93], "l"),
  KC(56.95, CH, "o"), KC(57.6, [44, -18, 0.62], "l"),
  KC(58.15, CM, "o"), KC(60.45, [-105, -39, 0.32], "l"),
  KC(60.8, CM2, "o"), KC(62.55, [-103, -38, 0.38], "l"),
  KC(62.9, CM, "o"), KC(T23, CM, "l")];
const MESA_Y = MT + MH / 2, RUN: [number, number] = [(KZ[0] - 120 - (MX - MW / 2)) / MW, (KZ[0] + 120 - (MX - MW / 2)) / MW];
const s2: Shot = { a: T12, b: T23, fade: 0, atmos: { poeira: 10, seed: 17 }, focus: DK,
  layers: [
    ...NOITE,
    H((w, h) => <Janela w={w} h={h} />, ...Wp(JAN.x, JAN.y, DJ), DJ, (JAN.w * 1.5625 * DJ) / F, (JAN.h * 1.5625 * DJ) / F),
    boneco("konrad", KX2, YF2, DKO, HW2, kon2, { sharp: true, caminho: vem(57.65, 0.56, [KX2, YF2], [KX2B, YF2], 1, 1, (p) => p) }),
    H((w, h) => <MesaN w={w} h={h} toalha={(TOALHA * F) / DM} run={RUN} />, MX, MESA_Y, DM, MW, MH),
    H((w, h) => <Kranz w={w} h={h} luz={luzK} id="c3k" />, KZ[0], KZ[1], DK, KZW, KZH),
    H((w, h) => <Biblia w={w} h={h} />, ...at(282, 1335, DBI, CM), DBI, sz(500, DBI, CM), sz(340, DBI, CM),
      { from: 58.0, mv: (t) => { const q = outC(lin(t, 58.08, 58.4)); return { dx: -760 * (1 - q), rot: -8 * (1 - q) }; } }),         // desliza da esquerda na altura da mesa (não cruza a legenda)
    ...[1, 2, 3, 0].map((i) => { const [x, y] = pavio(i); return H((w, h) => <Etiqueta w={w} h={h} n={NUMERO[i]} t0={ACENDE[i]} />, x, y + 0.17 * KZH, DTG, sz(58, DTG, C1), sz(66, DTG, C1), { from: ACENDE[i] }); }),
    acendedor(1, 53.05), acendedor(2, 54.18), acendedor(3, 55.5),
    H((w, h) => <AdventPlaca w={w} h={h} />, ...at(790, 400, DPL, C1), DPL, sz(440, DPL, C1), sz(130, DPL, C1), { from: ACENDE[1], to: 56.9 }),
    T("VERSPRECHEN", ...at(262, 908, DPL, CM), DPL, 70, 59.63, PLACA),
    H((w, h) => <ZaehlerPlaca w={w} h={h} />, ...at(820, 885, DPL, CM), DPL, sz(360, DPL, CM), sz(200, DPL, CM), { from: 62.27 }),
    H((w, h) => <div style={{ width: w, height: h, background: FOLHA, border: `6px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 8px 0 rgba(0,0,0,.4)" }} />,
      CART2[0], CART2[1], DCA, CART2W, CART2H, { from: 64.45, mv: mvCart2 }),
    H((w, h) => <div style={{ width: w, height: h, background: FACE }} />, ...at(540, 960, 3, W0), 3, 700, 1100, { to: T12 + 0.4, mv: (t) => ({ dy: -2842 * lin(t, T12, T12 + 0.33) }) }),
  ],
  cam: CAM2 };

// =====================================================================================================================
// s3 · a sakristei: o quadro de cortiça, «WER HAT DIE VIER BESTIMMT?», «HAMBURG?», «ROM?», mergulho no «HAMBURG?»
// =====================================================================================================================
const DS3 = [30, 20, 14, 10.5, 6.5];                                        // fatias achatadas como no ep. 4 (sakristei)
const DB = 19.85, DFIO = 19.86, DESC = 19.95, DNEAR = 4.0;
const CB: Cam = [100, -534, 3.0], CQ: Cam = [-60, -1100, 7], CHB: Cam = [150, -560, 3.6], CRO: Cam = [70, -590, 3.5];
const CD = { main: { x: 470, y: 300, w: 250, h: 120 }, ham: { x: 590, y: 485, w: 160, h: 84 }, rom: { x: 395, y: 485, w: 130, h: 84 } };
const POUSA = 65.85, HAMB = 69.85, ROMT = 71.29;
const pw = (v: number, d = DB) => (v * 1.5625 * d) / F;                     // px de pintura → mundo em d
const Cartao: React.FC<{ w: number; h: number; linhas: string[]; t0: number; esc?: [number, number]; vira?: number }> = ({ w, h, linhas, t0, esc, vira }) => {
  const t = useNow(), p = esc ? clamp((t - esc[0]) / (esc[1] - esc[0])) : 1;
  const sx = vira !== undefined ? Math.max(0.02, Math.abs(Math.cos(lin(t, vira - 0.26, vira) * Math.PI))) : 1, frente = vira === undefined || t >= vira - 0.13;
  const pino = t >= t0 ? 1 + 0.25 * Math.exp(-(t - t0) / 0.06) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scaleX(${sx})` }}>
      <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `${Math.max(4, h * 0.045)}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)` }} />
      {frente ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.1, height: h * (linhas.length > 1 ? 0.8 : 0.48), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "Anton", fontSize: linhas.length > 1 ? h * 0.26 : h * 0.4, lineHeight: 1.08, color: TINTA, clipPath: `inset(-10% ${(1 - p) * 100}% -10% -2%)` }}>
        {linhas.map((l, i) => <div key={i}>{l}</div>)}</div> : null}
      {pino ? <div style={{ position: "absolute", left: w / 2 - h * 0.07, top: -h * 0.04, width: h * 0.14, height: h * 0.14, borderRadius: "50%", background: RUBI, border: `3px solid ${TINTA}`, transform: `scale(${pino})` }} /> : null}
    </div>
  );
};
const cartao = (c: { x: number; y: number; w: number; h: number }, linhas: string[], t0: number, extra: Partial<Layer>, esc?: [number, number], vira?: number): Layer =>
  H((w, h) => <Cartao w={w} h={h} linhas={linhas} t0={t0} esc={esc} vira={vira} />, ...Wp(c.x, c.y, DB), DB, pw(c.w), pw(c.h), extra);
// fios vermelhos do cartão da pergunta até os dois cartões (pintura 1024 × 1536)
const Fios3: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), de = { x: CD.main.x, y: CD.main.y + CD.main.h / 2 };
  const fio = (c: { x: number; y: number; h: number }, t1: number, k: number) => {
    const p = outC(lin(t, t1 - 0.25, t1)), x2 = de.x + (c.x - de.x) * p, y2 = de.y + (c.y - c.h / 2 - de.y) * p;
    return p > 0 ? <g key={k}>
      <line x1={de.x} y1={de.y} x2={x2} y2={y2} stroke={AMBAR} strokeWidth={10} strokeLinecap="round" opacity={0.55 * (1 - lin(t, t1, t1 + 0.5))} />
      <line x1={de.x} y1={de.y} x2={x2} y2={y2} stroke={RUBI} strokeWidth={4.5} strokeLinecap="round" /></g> : null;
  };
  return <svg viewBox="0 0 1024 1536" width={w} height={h} style={{ display: "block", overflow: "visible" }}>{fio(CD.ham, HAMB, 0)}{fio(CD.rom, ROMT, 1)}</svg>;
};
// o cartão que sai da lente: na frente de tudo (d 2,9) até pousar exatamente sobre o cartão do quadro, e então troca por ele
const MAIN_W = Wp(CD.main.x, CD.main.y, DB), MAIN_S = tela(MAIN_W, DB, CB), MAIN_SW = (pw(CD.main.w) * F) / (DB - CB[2]), MAIN_SH = (pw(CD.main.h) * F) / (DB - CB[2]);
const NEAR = at(MAIN_S[0], MAIN_S[1], DNEAR, CB), S0 = (1920 / MAIN_SH) * 1.2;
const mvNear = (t: number) => {
  const p = outC(lin(t, T23, POUSA)), q = 1 - p;
  return { dx: ((CB[0] - NEAR[0]) * F * q) / DNEAR, dy: ((CB[1] - NEAR[1]) * F * q) / DNEAR, s: Math.pow(S0, q), rot: -24 * q * (1 - q) };
};
const KD3 = 10, KH3 = at(790, 1330, KD3, CB), U3 = sz(140, KD3, CB) / 118, HW3 = 627 * U3, YF3 = KH3[1] + 509 * U3;
const kon3 = pose([
  [T23, { expr: "wissend", olhar: [-16, -18], cab: -6, boca: "fala" }],
  [65.72, { expr: "nachdenklich", olhar: [-18, -20], be1: 120, be2: -20 }],                       // «Wenn der Kranz…»: aponta o cartão
  [67.07, { expr: "skeptisch", olhar: [-14, -16], be1: 6, be2: 4 }],                              // «…in der Bibel steht»
  [68.45, { expr: "verwirrt", olhar: [-16, -22], cab: -8 }],                                      // «bestimmt?»
  [69.21, { expr: "aha", olhar: [-10, -16], cab: -2, be1: 100, be2: -10 }],                       // «Theologe in Hamburg?»
  [70.73, { expr: "nachdenklich", olhar: [-20, -16], be1: 130, be2: -30 }],                       // «Papst in Rom?»
  [71.6, { expr: "wissend", be1: 6, be2: 4 }],
  [72.41, { expr: "aha", olhar: [-12, -18], be1: 110, be2: -20 }],                                // «der Spur»: aponta o HAMBURG?
]);
const BRANCO = { x: CD.ham.x, y: CD.ham.y - CD.ham.h / 2 + 0.77 * CD.ham.h, h: 0.34 * CD.ham.h };   // a parte sem letra do «HAMBURG?»
const ALVO = Wp(BRANCO.x, BRANCO.y, DB);
const s3: Shot = { a: T23, b: B, fade: 0, atmos: { poeira: 8, seed: 71 }, focus: 19,
  layers: [
    ...nitido(BGP("sakristei", DS3)),
    H((w, h) => <div style={{ width: w, height: h, background: TINTA, opacity: 0.5 }} />, ...Wp(499, 407, DESC), DESC, pw(364, DESC), pw(400, DESC)),
    H((w, h) => <Fios3 w={w} h={h} />, 0, 0, DFIO, pw(1024, DFIO), pw(1536, DFIO)),
    cartao(CD.main, ["WER HAT DIE", "VIER BESTIMMT?"], POUSA + 0.03, { from: POUSA }, [67.68, 68.4]),
    cartao(CD.ham, ["HAMBURG?"], HAMB, { from: HAMB - 0.27 }, undefined, HAMB),
    cartao(CD.rom, ["ROM?"], ROMT, { from: ROMT - 0.27 }, undefined, ROMT),
    boneco("konrad", KH3[0], YF3, KD3, HW3, kon3, { sharp: true }),
    H((w, h) => <Cartao w={w} h={h} linhas={[""]} t0={99} />, NEAR[0], NEAR[1], DNEAR, sz(MAIN_SW, DNEAR, CB), sz(MAIN_SH, DNEAR, CB), { to: POUSA + 0.01, mv: mvNear }),
    H((w, h) => <div style={{ width: w, height: h, background: FOLHA }} />, ALVO[0], ALVO[1], 19.8, 200, 300, { from: 72.95, mv: (t) => ({ o: lin(t, 72.96, 73.04) }) }),
  ],
  cam: [KC(T23, CB), KC(65.9, [100, -534, 3.05], "l"),
    KC(66.3, [110, -545, 3.35], "o"), KC(67.35, [112, -548, 3.4], "l"),
    KC(67.7, CQ, "o"), KC(68.75, [-58, -1095, 7.1], "l"),
    KC(69.1, CHB, "o"), KC(70.45, [152, -562, 3.65], "l"),
    KC(70.8, CRO, "o"), KC(72.0, [72, -592, 3.55], "l"),
    ...mergulho(72.0, B - 1 / 30, [72, -592], 3.55, ALVO, DB, BRANCO.h * 1.5625).slice(1)] };

export const CAP3: Shot[] = [s1, s2, s3];
