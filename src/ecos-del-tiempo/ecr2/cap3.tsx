import "./medidas";
// Capítulo 3 do ECR2 «Alcatraz, 1962» (158,99 → 198,25 s, «las cabezas»). Uma câmera só:
// A  a cela vazia (o catre do cap. 2): a porta de barras bate, «?» sobre o travesseiro vazio; a lanterna ofusca a lente →
// B  a fila de celas à noite: o guarda passa contando, cama por cama (1, 2, «¿3?» no travesseiro vazio); a câmera entra na
//    cela casada com a pintura →
// C  duas mãos descem a cabeça falsa no travesseiro; IMPACTO «Cabezas» na cabeça → corte casado na pancada →
// D  a oficina (a cela do Clarence, espelhada): ele modela a cabeça crua de cimento (CEMENTO), o pincel a pinta (PINTURA
//    COLOR PIEL), o sabão (JABÓN), as sobrancelhas (CEJAS) e o cabelo da barbearia (PELO DE VERDAD); cartões do FBI e do NPS
//    no canto de cima à direita; «chiquita»: Oink na palma dele e a câmera entra em Oink até ele encher a lente →
// E  a fila de celas outra vez: os dois irmãos, cada um na sua cela, orgulhosos; IMPACTO «Oink» (plaquinha, corações);
//    «ni siquiera estaban bien hechas»: giz nos defeitos, carimbo MAL HECHAS; a cena escurece e vira quadro de giz: FBI 2018,
//    três réplicas, a régua: cabeça de verdade × cabeça falsa, IMPACTO «+25 %» →
// F  a cela à noite: o guarda chega, «John Martini, historiador», ele ESPERAVA ver uma cabeça (balão), a lanterna mostra a
//    cabeça, «ok» satisfeito (a câmera pousa e segura na cara dele); a grade de ventilação cai e a câmera mergulha no buraco:
//    o corredor de canos (o cap. 4 abre ali).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BGP, F, K, O, T, CHALK, LABEL, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, Pg, H, useNow, lin, SIGN, portalL, STAMPL } from "../camadas";
import type { V2 } from "../camadas";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as mesmas do cap. 0)
// ---------------------------------------------------------------------------------------------------------------------
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
// alvo da câmera para o ponto p (profundidade d) cair no ponto s da tela com a câmera em z
const mira = (p: V2, d: number, z: number, s: V2): V2 => [p[0] - ((s[0] - 960) * (d - z)) / F, p[1] - ((s[1] - 540) * (d - z)) / F];
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const kf = (t: number, ks: number[][], e: (p: number) => number = (p) => p): number[] => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const p = e((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
    return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * p);
  }
  return ks[ks.length - 1].slice(1);
};
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
// camada de tela «na» câmera de um plano no instante tRef: ponto de tela → mundo na profundidade d, e px de tela → mundo
const tela = (cam: Key[], tRef: number, d: number) => ({ p: (s: V2): V2 => unproj(cam, tRef, s, d), k: (d - camAt(cam, tRef)[3]) / F, d });
type Tela = ReturnType<typeof tela>;
// texto de giz/rótulo com tamanho em px de TELA (na câmera de referência)
const TT = (P: Tela, txt: string, s: V2, px: number, from: number, style: React.CSSProperties, write = 0, to?: number) => {
  const p = P.p(s);
  return T(txt, p[0], p[1], P.d, (px * P.k * F) / P.d, from, style, write, to);
};
// camada HTML com tamanho em px de TELA (na câmera de referência)
const HT = (P: Tela, node: (w: number, h: number) => React.ReactNode, s: V2, w: number, h: number, extra: Partial<Layer> = {}): Layer => {
  const p = P.p(s);
  return H(node, p[0], p[1], P.d, w * P.k, h * P.k, extra);
};

const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir ainda aponta para ponzi/ quando o H() desenha
const TONE_NOITE = "brightness(.72) saturate(.8) contrast(1.06)";
const TONE_OFICINA = "sepia(.16) saturate(.95) brightness(.97)";
// HTML que depende do tempo: o relógio é lido dentro do componente (o H() desenha uma vez só)
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// camada presa à câmera (cobre a tela em qualquer posição dela); HTML 2200 × 1300 = tela com 140/110 px de folga
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const Escuro: React.FC<{ w: number; h: number; o: (t: number) => number; cor?: string }> = ({ w, h, o, cor = "#05070a" }) => {
  const NOW = useNow(), a = o(NOW);
  if (a <= 0.003) return null;
  return <div style={{ width: w, height: h, background: cor, opacity: a }} />;
};
const Clarao: React.FC<{ w: number; h: number; o: (t: number) => number }> = ({ w, h, o }) => {
  const NOW = useNow(), a = o(NOW);
  if (a <= 0.003) return null;
  return <div style={{ width: w, height: h, opacity: a, background: "radial-gradient(ellipse at 70% 45%, rgba(255,252,240,1) 0%, rgba(255,246,222,.97) 45%, rgba(255,240,210,.9) 100%)" }} />;
};

// ---------------------------------------------------------------------------------------------------------------------
// a cela: fatiada (por dentro) ou pintura inteira (painel na fila de celas, vista do corredor)
// ---------------------------------------------------------------------------------------------------------------------
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const D_BARRA = 14.6;
// batente que continua além da borda da pintura (a câmera de dentro pode passar da borda sem mostrar o vazio)
const Batente: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, background: "linear-gradient(90deg, #10161d, #1f2a35 50%, #10161d)" }} />;
const EDGE = 768 * PX * 1.47; // borda da pintura em mundo na profundidade do batente (14,7)
// porta = false: sem a fatia do batente (14,7) — a câmera de dentro da cela (oficina) chega perto da mesa e o batente
// taparia a ponta dela
const cela = (flip: boolean, porta = true): Layer[] => porta ? [
  ...BGP("prof/cen-cela-1962", DS_CELA).map((l) => ({ ...l, flip, sharp: true })),
  H((w, h) => <Batente w={w} h={h} />, -EDGE - 1000, 0, 14.72, 2000, 3600),
  H((w, h) => <Batente w={w} h={h} />, EDGE + 1000, 0, 14.72, 2000, 3600),
] : BGP("prof/cen-cela-1962", DS_CELA).slice(0, -1).map((l) => ({ ...l, flip, sharp: true }));
// barras (desenho do cap. 0), em px da pintura; de Y0B a Y1B
type Grade = { xs: number[]; cruz: number[]; lw?: number };
const Y0B = -420, Y1B = 1480;
const GradeDesenho: React.FC<{ g: Grade; y0: number; y1: number; x0?: number; x1?: number }> = ({ g, y0, y1, x0 = 140, x1 = 1400 }) => {
  const lw = g.lw ?? 18;
  return (
    <>
      {g.cruz.map((y, i) => <div key={"c" + i} style={{ position: "absolute", left: x0, width: x1 - x0, top: y - y0 - 8, height: 16,
        background: "linear-gradient(#0e1216, #4b5560 40%, #2a3138 70%, #0b0e11)", boxShadow: "0 4px 7px rgba(0,0,0,.55)" }} />)}
      {g.xs.map((x, i) => <div key={i} style={{ position: "absolute", left: x - lw / 2, width: lw, top: 0, height: y1 - y0,
        background: "linear-gradient(90deg, #0d1115, #3a444e 30%, #66717c 48%, #2a3138 70%, #0b0e11)", boxShadow: "5px 0 9px rgba(0,0,0,.5)" }} />)}
    </>
  );
};
const grade = (g: Grade, d: number, extra: Partial<Layer> = {}): Layer => {
  const c = Wp(768, (Y0B + Y1B) / 2, d);
  return H((w) => (
    <div style={{ width: w, height: ((Y1B - Y0B) * w) / 1536, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: Y1B - Y0B, transform: `scale(${w / 1536})`, transformOrigin: "0 0" }}>
        <GradeDesenho g={g} y0={Y0B} y1={Y1B} />
      </div>
    </div>), c[0], c[1], d, (1536 * PX * d) / F, ((Y1B - Y0B) * PX * d) / F, extra);
};
const GRADE_N: Grade = { xs: [222.7, 395.3, 567.9, 740.5, 913.1, 1085.7, 1258.3], cruz: [64, 300, 1000] };
// painel da fila (pintura inteira em d 10, 1400 px de altura com a câmera em z = 0: 2100 px de largura por cela)
const PW = 1536 * PX;
// d = profundidade do painel (as barras ficam 1,5% à frente); x0 em px de camada
const painel = (x0: number, flip: boolean, d = 10): Layer[] => [
  O("cen-cela-1962.jpg", (x0 * d) / F, 0, d, (1400 * d) / F, { flip, sharp: true }),
  { ...grade(GRADE_N, d * 0.985, { flip }), x: x0 },
];
// ponto da pintura num painel da fila → coordenadas de camada (= tela com a câmera em [0, 0, 0])
const PP = (px: number, py: number, x0: number, flip = false): V2 => [x0 + ((flip ? 1536 - px : px) - 768) * PX, (py - 512) * PX];
const LW = (l: V2, d: number): V2 => [(l[0] * d) / F, (l[1] * d) / F]; // camada → mundo

// ---------------------------------------------------------------------------------------------------------------------
// peças
// ---------------------------------------------------------------------------------------------------------------------
// facho de lanterna desenhado em px de tela (camada presa à câmera): a = a lanterna, b = onde a luz cai
type Luz = { a: V2; b: V2; o: number; r?: number };
const Feixe: React.FC<{ w: number; h: number; f: (t: number) => Luz | null; id: string }> = ({ w, h, f, id }) => {
  const NOW = useNow(), q = f(NOW);
  if (!q || q.o <= 0.01) return null;
  const ox = (w - 1920) / 2, oy = (h - 1080) / 2, r = q.r ?? 90;
  const [ax, ay] = [q.a[0] + ox, q.a[1] + oy], [bx, by] = [q.b[0] + ox, q.b[1] + oy];
  const ang = Math.atan2(by - ay, bx - ax), nx = -Math.sin(ang), ny = Math.cos(ang);
  const pts = [[ax + nx * 9, ay + ny * 9], [bx + nx * r, by + ny * r], [bx - nx * r, by - ny * r], [ax - nx * 9, ay - ny * 9]].map((p) => p.join(",")).join(" ");
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, mixBlendMode: "screen", opacity: q.o, overflow: "visible" }}>
      <defs>
        <linearGradient id={`fx${id}`} gradientUnits="userSpaceOnUse" x1={ax} y1={ay} x2={bx} y2={by}>
          <stop offset="0" stopColor="rgba(255,248,222,.85)" /><stop offset="1" stopColor="rgba(255,236,190,.22)" />
        </linearGradient>
        <radialGradient id={`fp${id}`}><stop offset="0" stopColor="rgba(255,244,214,.85)" /><stop offset=".5" stopColor="rgba(255,236,196,.35)" /><stop offset="1" stopColor="rgba(255,236,196,0)" /></radialGradient>
      </defs>
      <polygon points={pts} fill={`url(#fx${id})`} style={{ filter: "blur(7px)" }} />
      <ellipse cx={bx} cy={by} rx={r * 1.35} ry={r * 1.0} fill={`url(#fp${id})`} />
    </svg>
  );
};
// preso dormindo (cabeça redonda no traço do elenco), no travesseiro do painel
const Dormido: React.FC<{ w: number; h: number; k: number }> = ({ w, h, k }) => {
  const NOW = useNow(), z = (NOW * 0.6 + k) % 1;
  return (
    <svg viewBox="0 0 100 100" style={{ width: w, height: h, overflow: "visible" }}>
      <circle cx={50} cy={58} r={33} fill="#fbf6ee" stroke="#3a2418" strokeWidth={5} />
      <path d={k > 0.5 ? "M 18 52 C 16 22 40 14 58 20 C 76 24 86 38 82 52 C 70 40 44 36 18 52 Z" : "M 20 50 C 20 26 44 18 62 24 C 80 30 84 42 82 50 C 72 44 52 30 20 50 Z"}
        fill={k > 0.5 ? "#4a2c18" : "#2a1c14"} stroke="#3a2418" strokeWidth={3} />
      <path d="M 33 64 q 6 5 12 0 M 57 64 q 6 5 12 0" fill="none" stroke="#3a2418" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={30} cy={74} r={6} fill="rgba(240,150,150,.55)" /><circle cx={72} cy={74} r={6} fill="rgba(240,150,150,.55)" />
      <text x={86 + z * 10} y={20 - z * 26} fontFamily="Baloo" fontSize={22 + z * 8} fill="rgba(250,248,240,.9)" opacity={1 - z}>z</text>
    </svg>
  );
};
// rótulo com seta (desenho do cap. 0): texto em (x, y), seta até o alvo (em px da camada a partir do centro do texto)
const Rotulo: React.FC<{ w: number; h: number; txt: string; from: number; ax: number; ay: number; cor?: string }> = ({ w, h, txt, from, ax, ay, cor = "#fff" }) => {
  const NOW = useNow(), k = pop(NOW, from), lp = clamp((NOW - from - 0.05) / 0.2);
  const fs = h * 0.72;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg style={{ position: "absolute", left: w / 2, top: h / 2, overflow: "visible", width: 1, height: 1 }}>
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke="#000" strokeWidth={h * 0.14} strokeLinecap="round" />
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke={cor} strokeWidth={h * 0.07} strokeLinecap="round" />
        {lp >= 1 ? <circle cx={ax} cy={ay} r={h * 0.13} fill={cor} stroke="#000" strokeWidth={h * 0.05} /> : null}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`,
        fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.16}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// rótulo posto em px de TELA na câmera de referência; o alvo é um ponto de mundo (alvo, dAlvo)
const rotuloT = (P: Tela, cam: Key[], txt: string, s: V2, alvo: V2, dAlvo: number, from: number, to: number, cor?: string, px = 58): Layer => {
  const a = proj(cam, (from + to) / 2, alvo, dAlvo);
  const w = px * (txt.length * 0.56 + 0.8), p = P.p(s);
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={(a[0] - s[0]) * (ww / w)} ay={(a[1] - s[1]) * (ww / w)} cor={cor} />,
    p[0], p[1], P.d, w * P.k, px * P.k, { from, to });
};
// o cenário seguinte em miniatura (portal)
const Porta: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
    <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
  </div>
);
// a grade de ventilação (a falsa, de papelão pintado) que cai e abre o buraco
const Rejilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${h * 0.13}px solid #575c5e`, borderRadius: h * 0.05,
    background: "repeating-linear-gradient(45deg, #121516 0 3px, rgba(74,80,84,.95) 3px 7px), repeating-linear-gradient(-45deg, #121516 0 3px, rgba(60,66,70,.9) 3px 7px)",
    boxShadow: "inset 0 0 8px rgba(0,0,0,.85), 0 2px 4px rgba(0,0,0,.5)" }} />
);

// ---------------------------------------------------------------------------------------------------------------------
// tempos (palavras-filme.json) e cortes
// ---------------------------------------------------------------------------------------------------------------------
const A0 = 158.99, FIM = 198.25;
const HITS = { cabezas: 166.514, oink: 175.84, veinticinco: 185.093 };
const T_A = 160.32, T_B = 164.25, T_C = 166.75, T_D = 173.9, T_G = 188.95;

// ---------------------------------------------------------------------------------------------------------------------
// A · a cela vazia (A0 → T_A): abre na pintura (o portal do cap. 2), a porta de barras corre e bate, a câmera vai ao
// travesseiro vazio, «?»; a lanterna do guarda entra pela direita e ofusca a lente (esconde a troca para a fila de celas).
// ---------------------------------------------------------------------------------------------------------------------
const TRAV: V2 = Wp(505, 410, 33.22);
const CAM_A: Key[] = [K(A0, [0, 0], 0, 0), K(159.3, [0, 0], 0, 0, "l"), K(159.95, [-360, -185], 4.3, 0, "io"), K(T_A, [-372, -192], 4.6, 0, "l")];
const portaBate = (t: number) => { const u = lin(t, 159.38, 159.86); return u < 1 ? 1900 * (1 - u * u) : -14 * Math.exp(-(t - 159.86) / 0.08) * Math.cos((t - 159.86) * 60); };
const interroga1: Layer = (() => { const p = Wp(505, 268, 33.0); return T("?", p[0], p[1], 33.0, 120, 159.48, { ...CHALK, fontFamily: "Baloo" }, 0, T_A + 0.1); })();
// o facho que entra pela direita (159,95 → T_A) e o clarão que enche a lente
const facheA = (t: number): Luz | null => t < 159.92 ? null : { a: [2100 - 300 * lin(t, 159.92, T_A), 520], b: proj(CAM_A, t, TRAV, 33.22), o: 0.9 * lin(t, 159.92, 160.05), r: 120 };
const clarao = (t: number) => (t < 160.08 ? 0 : t <= T_A ? Math.pow(lin(t, 160.08, T_A), 1.6) * 0.97 : 0.97 * (1 - io(lin(t, T_A, 160.62))));
const sAbre: Shot = { a: A0, b: T_A, fade: 0, focus: 20, atmos: { poeira: 10, seed: 31 },
  layers: [FONTES, ...cela(false), grade(GRADE_N, D_BARRA, { mv: (t) => ({ dx: portaBate(t) }) }), interroga1,
    hud(CAM_A, 6, (w, h) => <Feixe w={w} h={h} f={facheA} id="a" />), hud(CAM_A, 5.9, (w, h) => <Clarao w={w} h={h} o={clarao} />)],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · a fila de celas à noite (T_A → T_B): quatro celas lado a lado (pintura inteira, barras na frente); o guarda passa com
// a lanterna contando: 1, 2 e «¿3?» no travesseiro vazio; a câmera chega na cela 3 em [0, 0, 0] (a mesma pintura fatiada
// do plano seguinte).
// ---------------------------------------------------------------------------------------------------------------------
const XF = [-3 * PW, -2 * PW, -PW, 0, PW]; // celas: 0 (normal), 1 (espelhada), 2 (normal), 3 = a nossa (normal), 4 (espelhada)
const filaB: Layer[] = [...painel(XF[0], true), ...painel(XF[1], false), ...painel(XF[2], true), ...painel(XF[3], false), ...painel(XF[4], true)];
// os travesseiros da fila (camada): celas 1 e 2 com um preso dormindo; a 3 vazia
const TB1 = PP(505, 398, XF[1]), TB2 = PP(505, 398, XF[2], true), TB3 = PP(505, 398, XF[3]);
const dormido = (l: V2, k: number): Layer => { const p = LW(l, 9.98); return H((w, h) => <Dormido w={w} h={h} k={k} />, p[0], p[1] + 8, 9.98, 118, 118); };
const G2 = "c3-guarda-cuenta", G2_D = 8.6, G2_HW = 795, G2_YF = 581;
const CAM_B: Key[] = [
  K(T_A, [TB1[0] - 80, 0], -1.6, 0), K(161.25, [TB1[0] + 80, -10], -1.6, 0, "l"),
  K(162.15, [TB2[0] - 80, -10], -1.6, 0, "io"), K(162.7, [TB2[0] + 40, -10], -1.6, 0, "l"),
  K(163.35, [TB3[0] - 110, -10], -1.55, 0, "io"), K(163.75, [TB3[0] - 40, -8], -1.45, 0, "l"), K(T_B, [0, 0], 0, 0, "io"),
];
// o guarda anda com a câmera (≈ 370 px da esquerda) e para na cela 3 (163,35); a câmera segue até [0, 0, 0] e ele sai
// pela esquerda antes do corte
const G2_PARA = 163.35;
const g2x = (t: number) => camAt(CAM_B, Math.min(t, G2_PARA))[1] - 600;
const g2Mv = (t: number): Mv => ({ ...desl(G2_D, g2x(t), -passo(t, T_A, G2_PARA, 12)), rot: t < G2_PARA ? Math.sin(t * 9.5) * 2 : 0 });
const guardaB: Layer = { ...Pg(G2, 0, G2_YF, G2_D, G2_HW, { life: 0 }), mv: g2Mv };
const alvoB = (t: number): V2 => kf(t, [[T_A, ...TB1], [161.55, ...TB1], [161.95, ...TB2], [162.85, ...TB2], [163.25, ...TB3]], io) as unknown as V2;
const facheB = (t: number): Luz | null => ({
  a: proj(CAM_B, t, pt(G2, g2x(t), 0.98, 0.475, G2_HW, G2_YF), G2_D), b: proj(CAM_B, t, alvoB(t), 10),
  o: 0.85 * lin(t, T_A, T_A + 0.15) * (1 - lin(t, 163.95, 164.2)), r: 95,
});
const conta = (txt: string, l: V2, from: number, style: React.CSSProperties): Layer => { const p = LW([l[0], l[1] - 190], 9.8); return T(txt, p[0], p[1], 9.8, 96, from, style, 0, 164.15); };
const NOITE_P = LW([TB1[0] - 520, -425], 9.8);
const sFila: Shot = { a: T_A, b: T_B, fade: 0, tone: TONE_NOITE, focus: 10,
  layers: [FONTES, ...filaB, dormido(TB1, 0.2), dormido(TB2, 0.7),
    T("11 DE JUNIO DE 1962 · NOCHE", NOITE_P[0], NOITE_P[1], 9.8, 40, T_A + 0.1, SIGN, 0.45, 162.0),
    conta("1", TB1, 160.95, { ...CHALK, fontFamily: "Baloo" }), conta("2", TB2, 162.32, { ...CHALK, fontFamily: "Baloo" }),
    conta("¿3?", TB3, 163.53, { ...LABEL, color: "#ff4b3e", fontFamily: "Baloo" }),
    guardaB, hud(CAM_B, 8.7, (w, h) => <Feixe w={w} h={h} f={facheB} id="b" />), hud(CAM_B, 4, (w, h) => <Clarao w={w} h={h} o={clarao} />, { to: 160.7 })],
  cam: CAM_B };

// ---------------------------------------------------------------------------------------------------------------------
// C · a cela 3 por dentro (T_B → T_C): duas mãos (braços de traço, como o elenco) descem a cabeça falsa no travesseiro vazio,
// a ponta do cobertor cobre o pescoço; IMPACTO «Cabezas»: a câmera soca até a cabeça. Cartão da cama (FBI) no canto.
// ---------------------------------------------------------------------------------------------------------------------
const HW_CAB = 433, W_CAB = HW_CAB * asp("cabeca");
const HA: V2 = Wp(1536 - 1035, 378, 33.05);
const desce = (t: number) => (t < 166.38 ? -760 * (1 - io(lin(t, 164.6, 166.38))) : -10 * Math.exp(-(t - 166.38) / 0.06) * Math.sin((t - 166.38) * 40));
const cabecaC: Layer = O("cabeca", HA[0], HA[1], 33.05, HW_CAB, { flip: true, sharp: true, mv: (t) => desl(33.05, 0, desce(t)) });
const Bracos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  // as mãos soltam a cabeça e somem para cima antes da pancada (166,51) aparecer limpa
  const NOW = useNow(), u = io(lin(NOW, 166.38, 166.56));
  if (u >= 1) return null;
  // mangas azuis (camisa do elenco) com contorno escuro; mãos marrons redondas dos lados da cabeça, na altura da orelha
  const hy = 0.86 * h - u * 0.75 * h, sx = 0.34 * w + u * 0.12 * w, r = 0.12 * w;
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      {[-1, 1].map((s) => <line key={"c" + s} x1={w / 2 + s * 0.3 * w} y1={-h * 0.1} x2={w / 2 + s * sx} y2={hy} stroke="#1a120c" strokeWidth={w * 0.2} strokeLinecap="round" />)}
      {[-1, 1].map((s) => <line key={s} x1={w / 2 + s * 0.3 * w} y1={-h * 0.1} x2={w / 2 + s * sx} y2={hy} stroke="#7f9cc2" strokeWidth={w * 0.14} strokeLinecap="round" />)}
      {[-1, 1].map((s) => <circle key={"m" + s} cx={w / 2 + s * sx} cy={hy} r={r} fill="#4a2c1c" stroke="#1a0e08" strokeWidth={r * 0.22} />)}
    </svg>
  );
};
const BR_H = 2200;
const bracos: Layer = H((w, h) => <Bracos w={w} h={h} />, HA[0], HA[1] - (0.86 - 0.5) * BR_H, 33.0, W_CAB * 1.6, BR_H,
  { from: 164.5, mv: (t) => desl(33.0, 0, t < 166.4 ? desce(t) : 0) });
const CAM_C: Key[] = [
  K(T_B, [0, 0], 0, 0), K(165.15, [-420, -232], 4.2, 0, "io"), K(166.45, [-440, -246], 4.6, 0, "l"),
  K(HITS.cabezas + 0.14, [-1150, -585], 15.6, 0, "o"), K(T_C, [-1158, -590], 15.75, 0, "l"),
];
const sMuneco: Shot = { a: T_B, b: T_C, fade: 0, tone: TONE_NOITE, hits: [HITS.cabezas], focus: 30, atmos: { poeira: 8, seed: 33 },
  layers: [FONTES, ...cela(false), grade(GRADE_N, D_BARRA), cabecaC, bracos], cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// D · a oficina (T_C → T_D): na pancada, a cabeça pronta vira a cabeça crua de cimento no mesmo lugar da tela; a câmera
// recua e mostra o Clarence (cela dele, espelhada: a mesa à esquerda) modelando. CEMENTO · PINTURA COLOR PIEL (o pincel
// passa e a cor entra) · JABÓN · CEJAS · PELO DE VERDAD. «A una chiquita»: Oink na palma; a câmera entra nele até ele
// encher a lente. Cartões de 166,6 a 173,35 no canto de cima à direita: tudo do centro para a esquerda e para baixo.
// ---------------------------------------------------------------------------------------------------------------------
const CL = "c3-clarence-modela", CL2 = "c3-clarence-orgulloso", CL_D = 20.0, CL_HW = 700 * PX * 2.0;
const CL_P: V2 = Wp(544, 830, CL_D);
const CAB_D = 19.9, CAB_HW = 150 * PX * 1.99, CAB_W = CAB_HW * asp("c3-cabeza-gris");
const CAB: V2 = Wp(414, 365, CAB_D);
const JAB_D = 19.85, JAB: V2 = Wp(262, 420, JAB_D), JAB_HW = 78 * PX * 1.985;
const OINK_D = 19.85, OINK_HW = 0.08 * CL_HW;
const PALMA: V2 = pt(CL2, CL_P[0], 0.86, 0.285, CL_HW, CL_P[1], true);
const OINK: V2 = [PALMA[0] - 4, PALMA[1] - 0.5 * OINK_HW + 8];
// a cabeça crua (cinza) que o pincel pinta de cor de pele; sobrancelhas na palavra
const pinta = (t: number) => lin(t, 168.32, 169.25);
const Cabeca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = pinta(NOW), sb = lin(NOW, 171.5, 171.85);
  const img = (f?: string, clip?: string) => <Img src={staticFile(`${DIR}c3-cabeza-gris.png`)} maxRetries={10}
    style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: f, clipPath: clip }} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {img()}
      {p > 0 ? img("sepia(.85) saturate(2.4) hue-rotate(-22deg) brightness(1.12) contrast(.95)", `inset(0 0 ${(1 - p) * 100}% 0)`) : null}
      {sb > 0 ? (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
          <path d="M 20 26.2 Q 30 23.6 41 25.6" stroke="#3b2414" strokeWidth={2.6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${sb} 1`} />
          <path d="M 1.5 27 Q 6 25.4 11 26" stroke="#3b2414" strokeWidth={2.2} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${sb} 1`} />
        </svg>) : null}
    </div>
  );
};
// a cabeça pronta vai para a ponta da mesa antes de Oink aparecer
const cabMv = (t: number): Mv => desl(CAB_D, -260 * io(lin(t, 172.95, 173.3)), 0);
const cabecaD: Layer = H((w, h) => <Cabeca w={w} h={h} />, CAB[0], CAB[1], CAB_D, CAB_W, CAB_HW, { mv: cabMv });
const pelo: Layer = O("c3-pelo", CAB[0] + 0.1 * CAB_W, CAB[1] - 0.36 * CAB_HW, CAB_D - 0.03, CAB_HW * 0.5, { from: 171.9, sharp: true,
  mv: (t) => { const u = outC(lin(t, 171.9, 172.08)), c = cabMv(t); return { dx: c.dx, dy: (c.dy ?? 0) - ((1 - u) * 600 * F) / CAB_D, rot: (1 - u) * -25, s: 1.06 - 0.06 * u }; } });
// o pincel: entra pela direita, pinta em zigue-zague de cima para baixo (168,32 → 169,25) e sai
const Pincel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 40 200" style={{ width: w, height: h, overflow: "visible" }}>
    <rect x={14} y={60} width={12} height={140} rx={5} fill="#a8743f" stroke="#3a2418" strokeWidth={3} />
    <rect x={11} y={42} width={18} height={24} rx={3} fill="#b9bfc4" stroke="#3a2418" strokeWidth={3} />
    <path d="M 10 44 L 30 44 L 26 6 Q 20 -4 14 6 Z" fill="#e8a990" stroke="#3a2418" strokeWidth={3} />
  </svg>
);
const PIN_HW = CAB_HW * 0.62;
const pincelD: Layer = { ...H((w, h) => <Pincel w={w} h={h} />, CAB[0], CAB[1], CAB_D - 0.06, PIN_HW * 0.2, PIN_HW), from: 168.1, to: 169.6,
  mv: (t) => {
    const p = pinta(t), ent = outC(lin(t, 168.1, 168.32)), sai = io(lin(t, 169.25, 169.6));
    const x = (Math.sin(p * Math.PI * 7) * 0.32 + (1 - ent) * 1.6 + sai * 1.8) * CAB_W, y = (-0.32 + 0.62 * p - sai * 0.4) * CAB_HW - 0.42 * PIN_HW;
    return { ...desl(CAB_D - 0.06, x, y), rot: -32 + Math.sin(p * Math.PI * 7) * 10 };
  } };
const jabon: Layer = O("c3-jabon", JAB[0], JAB[1], JAB_D, JAB_HW, { from: 170.42, sharp: true, mv: (t) => ({ s: pop(t, 170.42, 0.28) }) });
// Clarence: modela (a cabeça entre as mãos) até 173,18, depois orgulhoso com Oink na palma
const vivoCl = (t: number): Mv => ({ rot: 0.6 * Math.sin(t * 2.4), dy: t < 173.18 ? -Math.abs(Math.sin(t * 7)) * 6 : 0 });
const clarenceD: Layer[] = [
  { ...Pg(CL, CL_P[0], CL_P[1], CL_D, CL_HW, { flip: true, life: 0, to: 173.18 }), mv: vivoCl },
  { ...Pg(CL2, CL_P[0], CL_P[1], CL_D, CL_HW, { flip: true, life: 0, from: 173.18 }), mv: (t) => ({ s: t < 173.33 ? 1 + 0.04 * (1 - lin(t, 173.18, 173.33)) : 1 }) },
];
const oinkD: Layer = O("c3-oink", OINK[0], OINK[1], OINK_D, OINK_HW, { from: 173.5, sharp: true, mv: (t) => ({ s: pop(t, 173.5, 0.3) }) });
// ponto do rosto de Oink que fica no centro da lente no corte (a pele entre o olho e a boca)
const OINK_PELE: V2 = [OINK[0] + (0.42 - 0.5) * OINK_HW * asp("c3-oink"), OINK[1] + (0.6 - 0.5) * OINK_HW];
const CAB_S0: V2 = [929, 526];
const CAM_D: Key[] = [
  K(T_C, mira(CAB, CAB_D, 3.45, CAB_S0), 3.45, 0),
  K(167.5, mira(CAB, CAB_D, 2.1, [700, 650]), 2.1, 0, "o"), K(168.15, mira(CAB, CAB_D, 2.25, [690, 646]), 2.25, 0, "l"),
  K(168.75, mira(CAB, CAB_D, 4.6, [760, 610]), 4.6, 0, "io"), K(169.75, mira(CAB, CAB_D, 4.8, [752, 606]), 4.8, 0, "l"),
  // «jabón»: a cabeça segue no centro e o sabão entra à esquerda dela (o rosto do Clarence fica fora do canto do cartão)
  K(170.35, mira(CAB, CAB_D, 4.6, [660, 680]), 4.6, 0, "io"), K(171.1, mira(CAB, CAB_D, 4.8, [656, 676]), 4.8, 0, "l"),
  K(171.6, mira(CAB, CAB_D, 6.0, [820, 650]), 6.0, 0, "io"), K(172.85, mira(CAB, CAB_D, 6.3, [815, 646]), 6.3, 0, "l"),
  K(173.4, mira(OINK, OINK_D, 6.6, [880, 560]), 6.6, 0, "io"), K(173.6, mira(OINK, OINK_D, 7.0, [880, 560]), 7.0, 0, "l"),
  // z linear: Oink cresce cada vez mais rápido (≈ 1000 px um quadro antes) e enche a lente no corte
  K(T_D, mira(OINK_PELE, OINK_D, OINK_D - 0.3, [960, 540]), OINK_D - 0.3, 0, "l"),
];
// rótulos (px de tela na câmera da hora em que aparecem); à frente da parede da frente da cela (fatia 15,52), que
// fica à esquerda na cela espelhada
const RD = 15.2;
const rotulosD: Layer[] = [
  rotuloT(tela(CAM_D, 168.0, RD), CAM_D, "CEMENTO", [330, 470], [CAB[0] - 0.3 * CAB_W, CAB[1] - 0.05 * CAB_HW], CAB_D, 167.77, 168.3),
  rotuloT(tela(CAM_D, 168.9, RD), CAM_D, "PINTURA COLOR PIEL", [470, 330], [CAB[0] - 0.1 * CAB_W, CAB[1] - 0.2 * CAB_HW], CAB_D, 168.31, 169.75, "#ffd84a"),
  rotuloT(tela(CAM_D, 170.7, RD), CAM_D, "JABÓN", [430, 560], [JAB[0], JAB[1] - 0.1 * JAB_HW], JAB_D, 170.46, 171.15),
  rotuloT(tela(CAM_D, 172.0, RD), CAM_D, "CEJAS", [380, 440], [CAB[0] - 0.12 * CAB_W, CAB[1] - 0.24 * CAB_HW], CAB_D, 171.48, 172.9),
  rotuloT(tela(CAM_D, 172.3, RD), CAM_D, "PELO DE VERDAD", [500, 250], [CAB[0], CAB[1] - 0.42 * CAB_HW], CAB_D, 172.0, 172.95, "#ffd84a"),
];
const sTaller: Shot = { a: T_C, b: T_D, fade: 0, tone: TONE_OFICINA, hits: [HITS.cabezas], focus: CL_D, atmos: { poeira: 14, seed: 34 },
  layers: [FONTES, ...cela(true, false), ...clarenceD, cabecaD, pelo, pincelD, jabon, oinkD, ...rotulosD], cam: CAM_D };

// ---------------------------------------------------------------------------------------------------------------------
// E · os irmãos (T_D → T_G): a fila de celas outra vez; a câmera sai de dentro de Oink (o mesmo enquadramento do corte) e
// recua: Clarence na cela dele com Oink na palma, John na cela vizinha, orgulhosos. IMPACTO «Oink»: a plaquinha, corações.
// «Ni siquiera estaban bien hechas»: giz nos defeitos, carimbo MAL HECHAS. A cena escurece e vira quadro de giz: «FBI ·
// 2018», três réplicas, as duas cabeças lado a lado com a régua; IMPACTO «+25 %». Um plano só (os 3% de zoom do impacto
// seguem até o fim, sem corte no meio). Escurece de vez em 188,95 e o plano seguinte (a cela à noite) acende por baixo do escuro.
// ---------------------------------------------------------------------------------------------------------------------
// A fila daqui fica em d 20 (o dobro da do plano B, mesma imagem com a câmera em z = 0): Oink, na palma, precisa de tamanho de
// mundo para a câmera encher a lente com ele sem passar da distância mínima de desenho (0,25).
const DR = 20;
const XE_C = 0, XE_J = -PW; // cela do Clarence (espelhada) e a do John (normal), lado a lado: o pilar entre elas em −PW/2
const filaE: Layer[] = [...painel(-2 * PW, true, DR), ...painel(XE_J, false, DR), ...painel(XE_C, true, DR), ...painel(PW, false, DR)];
const DE = 19.9, HE = 957; // os irmãos: dentro da cela, atrás das barras (19,7); 957 px de altura com a câmera em z = 0
const PE_C: V2 = PP(992, 830, XE_C, true), PE_J: V2 = PP(992, 830, XE_J);
const ehw = (HE * DE) / F;
const pulo = (t: number) => (t > HITS.oink && t < HITS.oink + 0.45 ? -Math.sin(((t - HITS.oink) / 0.45) * Math.PI) * 120 : 0);
const clarenceE: Layer = { ...Pg(CL2, LW(PE_C, DE)[0], LW(PE_C, DE)[1], DE, ehw, { flip: true, life: 0.5 }), mv: (t) => desl(DE, 0, pulo(t)) };
const johnE: Layer = { ...Pg("c3-john-orgulloso", LW(PE_J, DE)[0], LW(PE_J, DE)[1], DE, ehw * 1.02, { flip: true, life: 0.8 }), mv: (t) => desl(DE, 0, pulo(t - 0.06)) };
// Oink à frente das barras (19,7): o Clarence o mostra pelo meio da grade (atrás dela a cruzeta passaria no rosto dele)
const OE_D = 19.6, OE_HW = 0.08 * ehw * (OE_D / DE);
const PALMA_E: V2 = pt(CL2, LW(PE_C, DE)[0], 0.86, 0.285, ehw, LW(PE_C, DE)[1], true);
const OINK_E: V2 = [(PALMA_E[0] * OE_D) / DE, (PALMA_E[1] * OE_D) / DE - 0.5 * OE_HW + 10];
const oinkMv = (t: number): Mv => desl(OE_D, 0, (pulo(t) * OE_D) / DE);
const zOink = (hTela: number) => OE_D - (OE_HW * F) / hTela; // z da câmera para Oink ter hTela px de altura
const PW_W = (PW * DR) / F; // largura de uma cela em mundo nesta fila
const oinkE: Layer = O("c3-oink", OINK_E[0], OINK_E[1], OE_D, OE_HW, { sharp: true, mv: oinkMv });
const OINK_PELE_E: V2 = [OINK_E[0] + (0.42 - 0.5) * OE_HW * asp("c3-oink"), OINK_E[1] + (0.6 - 0.5) * OE_HW];
// o corte casado: no fim do plano D, a pele de Oink no centro com altura hD; aqui a mesma altura no mesmo ponto
const hD = (OINK_HW * F) / (OINK_D - camAt(CAM_D, T_D)[3]);
const ZE0 = OE_D - (OE_HW * F) / hD;
// a plaquinha «OINK» (papelão, barbante) que cai pendurada no pescoço dele, e o estouro de corações
const Placa: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), u = NOW - from;
  if (u < 0) return null;
  const sw = 14 * Math.exp(-u / 0.5) * Math.sin(u * 13);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${sw}deg) scale(${pop(NOW, from, 0.22)})`, transformOrigin: "50% 0%" }}>
      <svg viewBox="0 0 100 60" style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.4, overflow: "visible" }}>
        <path d="M 22 58 L 50 4 L 78 58" fill="none" stroke="#8a6a44" strokeWidth={2.4} />
      </svg>
      <div style={{ position: "absolute", left: w * 0.04, top: h * 0.38, width: w * 0.92, height: h * 0.6, background: "linear-gradient(170deg, #d9b98a, #c49f6c)", borderRadius: h * 0.06,
        border: `${h * 0.03}px solid #7a5530`, boxShadow: "0 3px 6px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Caveat", fontWeight: 700, fontSize: h * 0.5, color: "#2a1a10", letterSpacing: h * 0.03 }}>OINK</div>
    </div>
  );
};
const Coracoes: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), u = NOW - from;
  if (u < 0 || u > 1.1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 11 }, (_, i) => {
        const a = (i / 11) * Math.PI * 2 + r01(i, 4) * 0.4, R = w * (0.12 + 0.36 * outC(u / 0.7)) * (0.7 + 0.5 * r01(i, 5));
        const x = w / 2 + Math.cos(a) * R, y = h / 2 + Math.sin(a) * R * 0.8 - u * h * 0.12, s = w * (0.05 + 0.04 * r01(i, 6)) * (1 - lin(u, 0.7, 1.1));
        return i % 3 === 0
          ? <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, background: "#fff6c8", clipPath: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)" }} />
          : <svg key={i} viewBox="0 0 20 18" style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s * 0.9 }}><path d="M10 17 C -6 6 4 -4 10 4 C 16 -4 26 6 10 17 Z" fill="#ff7aa2" stroke="#6a1430" strokeWidth={1.4} /></svg>;
      })}
    </div>
  );
};
const placa: Layer = H((w, h) => <Placa w={w} h={h} from={HITS.oink} />, OINK_E[0], OINK_E[1] + 0.62 * OE_HW, OE_D - 0.02, OE_HW * 1.35, OE_HW * 0.95, { mv: oinkMv });
const coracoes: Layer = H((w, h) => <Coracoes w={w} h={h} from={HITS.oink} />, OINK_E[0], OINK_E[1], OE_D - 0.03, OE_HW * 4.5, OE_HW * 3.6, { from: HITS.oink, to: HITS.oink + 1.15 });
// giz nos defeitos de Oink (178,49 →) e o carimbo MAL HECHAS (180,0)
const Circulo: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.28);
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: w, height: h, overflow: "visible" }}>
      <ellipse cx={50} cy={50} rx={46} ry={42} fill="none" stroke="rgba(255,90,80,.95)" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} transform="rotate(-8 50 50)" />
    </svg>
  );
};
const ow = OE_HW * asp("c3-oink");
const circulo = (fx: number, fy: number, rw: number, rh: number, from: number): Layer =>
  H((w, h) => <Circulo w={w} h={h} from={from} />, OINK_E[0] + (fx - 0.5) * ow, OINK_E[1] + (fy - 0.5) * OE_HW, OE_D - 0.04, rw * ow, rh * OE_HW, { from, to: 180.25, mv: oinkMv });
const defeitos: Layer[] = [circulo(0.47, 0.44, 0.52, 0.2, 178.49), circulo(0.14, 0.6, 0.22, 0.17, 178.98), circulo(0.36, 0.68, 0.36, 0.13, 179.38)];
// o carimbo na palavra «hechas» (179,61), ainda no close; o escuro só começa depois
const malHechas: Layer = STAMPL("MAL HECHAS", OINK_E[0] + 0.05 * ow, OINK_E[1] + 0.05 * OE_HW, OE_D - 0.06, ow * 1.15, 179.62, -10, { to: 180.6 });
// a câmera (mundo em d 20: posições e recuos em dobro dos da fila do plano B)
const PILAR = ((XE_C - PW / 2) * DR) / F;
const CAM_E: Key[] = [
  K(T_D, mira(OINK_PELE_E, OE_D, ZE0, [960, 540]), ZE0, 0),
  K(174.35, mira(OINK_E, OE_D, zOink(300), [1000, 520]), zOink(300), 0, "io"),
  K(174.85, [PILAR, -80], -3.0, 0, "io"), K(175.75, [PILAR + 30, -80], -2.8, 0, "l"),
  K(HITS.oink + 0.16, mira(OINK_E, OE_D, zOink(150), [1050, 470]), zOink(150), 0, "o"), K(176.45, mira(OINK_E, OE_D, zOink(158), [1045, 468]), zOink(158), 0, "l"),
  // close: Oink alto no quadro para a plaquinha ficar acima da faixa da legenda (y < 860)
  K(177.35, mira(OINK_E, OE_D, zOink(400), [960, 400]), zOink(400), 0, "io"), K(180.15, mira(OINK_E, OE_D, zOink(420), [960, 402]), zOink(420), 0, "l"),
  K(180.9, [PILAR, -120], -2.4, 0, "io"), K(183.2, [PILAR, -110], -2.0, 0, "l"),
  K(183.8, [PILAR, -90], -1.4, 0, "io"), K(185.0, [PILAR, -90], -1.2, 0, "l"),
];
// o quadro de giz (180,2 → 188,95): px de tela na câmera de 184,4; à frente do escuro (19,5), que fica à frente das barras.
// Fundo de lousa (verde-ardósia, não preto); a foto real das quatro cabeças entra como cartão no canto de cima à direita
// (CARDS) e o quadro fica do centro para a esquerda. Tudo cabe em x 227–1693, y 140–790 nesta câmera: com o zoom máximo
// (≈ 1,2 depois do impacto) continua dentro de x 80–1840, y 60–840. Passa para a cela por dissolução (sGuardia), sem preto.
const DB = 17, DK = 19.5;
const LOUSA = "radial-gradient(ellipse at 50% 45%, #3d4d47, #2a3834 60%, #1f2a27)";
const escuro = (t: number) => (t < 180.2 ? 0 : 0.9 * io(lin(t, 180.2, 180.8)));
const PB = tela(CAM_E, 184.4, DB);
const giz: React.CSSProperties = { ...CHALK, fontFamily: "Baloo" };
const ATE = 189.3; // os textos do quadro ficam até o fim da dissolução para a cela
// «FBI · 2018» presa à tela (entra enquanto a câmera ainda recua do close de Oink; no mundo ela passaria pela borda)
const Etiqueta: React.FC<{ w: number; h: number; a: number; x: number; y: number; txt: string }> = ({ w, h, a, x, y, txt }) => {
  const NOW = useNow(), o = lin(NOW, a, a + 0.2);
  if (o <= 0.003) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ ...giz, position: "absolute", left: (w - 1920) / 2 + x, top: (h - 1080) / 2 + y, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * o})`, opacity: o,
        fontSize: 56, lineHeight: 1.15, border: "5px solid rgba(250,248,240,.85)", borderRadius: 12, padding: "0 22px", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// as três réplicas (182,24): saem da «impressora» uma a uma, depois dão lugar à régua
const replica = (i: number): Layer => {
  const s: V2 = [520 + i * 300, 470], p = PB.p(s), a = 182.24 + i * 0.13;
  return O("cabeca", p[0], p[1], DB, 170 * PB.k, { from: a, to: 183.75, sharp: true, flip: i === 1,
    mv: (t) => ({ s: pop(t, a, 0.25) * (1 - 0.6 * io(lin(t, 183.2, 183.7))), o: 1 - lin(t, 183.3, 183.7), rot: (i - 1) * 4 }) });
};
const replicas: Layer[] = [0, 1, 2].map(replica);
const replicasTxt: Layer = TT(PB, "RÉPLICAS", [820, 650], 54, 182.3, giz, 0, 183.6);
// as duas cabeças em giz (perfil), a régua e «+25 %»
const PERFIL = "M 34 128 L 34 104 C 20 98 12 82 14 62 C 12 30 32 8 60 8 C 84 8 98 26 96 50 C 96 56 100 62 104 70 C 106 75 101 77 97 77 C 97 84 95 90 93 93 C 91 97 87 99 81 99 C 77 101 75 110 75 128";
const Cabeca2: React.FC<{ w: number; h: number; from: number; falsa?: boolean }> = ({ w, h, from, falsa }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.45);
  const g = falsa ? 1 + 0.25 * (NOW < HITS.veinticinco ? 0 : outC(lin(NOW, HITS.veinticinco, HITS.veinticinco + 0.18)) + 0.06 * Math.exp(-(NOW - HITS.veinticinco) / 0.12) * Math.sin((NOW - HITS.veinticinco) * 40)) : 1;
  return (
    <svg viewBox="0 0 120 130" style={{ width: w, height: h, overflow: "visible" }}>
      <g transform={`translate(60 128) scale(${g}) translate(-60 -128)`}>
        {falsa ? <path d={PERFIL} fill="rgba(232,150,128,.5)" opacity={p} /> : null}
        <path d={PERFIL} fill="none" stroke={falsa ? "#ffd84a" : "rgba(250,248,240,.95)"} strokeWidth={falsa ? 4 : 3.4} strokeLinejoin="round"
          pathLength={falsa ? 1 : undefined} strokeDasharray={falsa ? `${p} 1` : "7 5"} opacity={falsa ? 1 : p} />
      </g>
    </svg>
  );
};
const C2_H = 280, C2_W = (C2_H * 120) / 130, BASE = 700, R_H = 440; // R_H: altura da régua (px de tela)
const X_REAL = 560, X_FALSA = 1040, X_REGUA = 800;
const cab2 = (falsa: boolean): Layer => HT(PB, (w, h) => <Cabeca2 w={w} h={h} from={falsa ? 184.0 : 183.7} falsa={falsa} />, [falsa ? X_FALSA : X_REAL, BASE - C2_H / 2], C2_W, C2_H,
  { from: 183.7 });
const Regua: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.4), g = NOW < HITS.veinticinco ? 0 : outC(lin(NOW, HITS.veinticinco, HITS.veinticinco + 0.18));
  const y0 = h, yR = h - C2_H * (h / R_H), yF = h - C2_H * 1.25 * (h / R_H);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", opacity: p }}>
      <line x1={w / 2} y1={y0} x2={w / 2} y2={y0 - h * p} stroke="rgba(250,248,240,.95)" strokeWidth={5} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={w / 2 - (i % 5 === 0 ? 18 : 10)} x2={w / 2 + (i % 5 === 0 ? 18 : 10)} y1={y0 - (i * h) / 20} y2={y0 - (i * h) / 20} stroke="rgba(250,248,240,.9)" strokeWidth={3} opacity={p} />)}
      <line x1={-w * 1.2} x2={w / 2} y1={yR} y2={yR} stroke="rgba(250,248,240,.8)" strokeWidth={3} strokeDasharray="10 8" />
      {g > 0 ? <line x1={w / 2} x2={w * 2.4} y1={yR + (yF - yR) * g} y2={yR + (yF - yR) * g} stroke="#ffd84a" strokeWidth={3.5} strokeDasharray="10 8" /> : null}
    </svg>
  );
};
const regua: Layer = HT(PB, (w, h) => <Regua w={w} h={h} from={184.45} />, [X_REGUA, BASE - R_H / 2], 120, R_H, { from: 184.45 });
const mais25: Layer = TT(PB, "+25 %", [X_FALSA, 270], 110, HITS.veinticinco, YELLOW, 0, ATE);
const labelsB: Layer[] = [
  TT(PB, "CABEZA FALSA", [X_FALSA, 745], 44, 186.78, { ...LABEL, color: "#ffd84a" }, 0, ATE),
  TT(PB, "CABEZA DE VERDAD", [X_REAL, 745], 44, 187.6, LABEL, 0, ATE),
];
// no impacto a câmera avança reto para o centro do quadro (nada sai pela borda nem entra embaixo do cartão)
const CAM_E2: Key[] = [...CAM_E,
  K(HITS.veinticinco + 0.15, mira(PB.p([960, 540]), DB, 0.6, [960, 540]), 0.6, 0, "o"),
  K(186.2, mira(PB.p([960, 540]), DB, 0.8, [960, 540]), 0.8, 0, "l"), K(187.4, [PILAR, -100], 0.4, 0, "io"), K(T_G, [PILAR + 20, -100], 0.7, 0, "l")];
// y 165: com o soco de zoom do impacto (≈ 1,15) a caixa ainda fica abaixo de y 60
const titulo2018: Layer = hud(CAM_E2, DB, (w, h) => <Etiqueta w={w} h={h} a={180.39} x={480} y={165} txt="FBI · 2018" />, { from: 180.35 });
const quadro: Layer[] = [titulo2018, ...replicas, replicasTxt, cab2(false), cab2(true), regua, mais25, ...labelsB];
const layersE: Layer[] = [FONTES, ...filaE, clarenceE, johnE, oinkE, placa, coracoes, ...defeitos, malHechas,
  hud(CAM_E2, DK, (w, h) => <Escuro w={w} h={h} o={escuro} cor={LOUSA} />, { from: 180.0 }), ...quadro];
const sIrmaos: Shot = { a: T_D, b: T_G, fade: 0, hits: [HITS.oink, HITS.veinticinco], focus: DE, layers: layersE, cam: CAM_E2 };

// ---------------------------------------------------------------------------------------------------------------------
// F · a cela à noite (T_G → FIM): dissolve do quadro de giz; a cabeça falsa no travesseiro; o guarda entra pela direita;
// crédito «Según John Martini, historiador de Alcatraz» no canto; clique da lanterna, o balão do que ele ESPERA ver (cabeça no travesseiro), a
// luz cai na cabeça; «ok» satisfeito: a câmera pousa e segura na cara dele; a grade cai e a câmera mergulha no buraco:
// o corredor de canos enche o quadro em FIM (o cap. 4 abre ali, câmera [0, 0]).
// ---------------------------------------------------------------------------------------------------------------------
const G8 = "c3-guarda-cuenta", G8OK = "c3-guarda-ok", G8_D = 13.8, G8_HW = 1250, G8_YF = 800;
const g8x = (t: number) => kf(t, [[189.55, 2350], [191.15, 700]], (p) => 1 - Math.pow(1 - p, 2))[0];
const g8Mv = (t: number): Mv => ({ ...desl(G8_D, g8x(t), -passo(t, 189.55, 191.15, 14)), rot: t < 191.15 ? Math.sin(t * 9.5) * 2 : 0 });
const guardaF: Layer[] = [
  { ...Pg(G8, 0, G8_YF, G8_D, G8_HW, { flip: true, life: 0.4, from: 189.5, to: 197.06 }), mv: g8Mv },
  { ...Pg(G8OK, 0, G8_YF, G8_D, G8_HW, { life: 0.6, from: 197.06 }), mv: (t) => ({ ...desl(G8_D, g8x(t), 0), s: t < 197.2 ? 1 + 0.05 * (1 - lin(t, 197.06, 197.2)) : 1 }) },
];
const ROSTO = (t: number): V2 => pt(G8, g8x(t), 0.505, 0.223, G8_HW, G8_YF, true);
const CABEZA_F: V2 = HA;
const cabecaF: Layer = O("cabeca", HA[0], HA[1], 33.05, HW_CAB, { flip: true, sharp: true });
const VENT_D = 39.9, VENT_HP = 125;
const VENT_M: V2 = Wp(740, 554, VENT_D);
const REJ_W = 150, REJ_H = 90;
const rejilla: Layer = H((w, h) => <Rejilla w={w} h={h} />, VENT_M[0], VENT_M[1], VENT_D - 0.05, (REJ_W * PX * (VENT_D - 0.05)) / F, (REJ_H * PX * (VENT_D - 0.05)) / F,
  { mv: (t) => { const u = clamp((t - 197.7) / 0.32); return { dy: u * u * REJ_H * PX * 1.4, rot: u * 14, o: u >= 1 ? 0 : 1 }; } });
const ventTubos: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-pasillo-tubos" />, VENT_M[0], VENT_M[1], VENT_D, VENT_HP);
const RF = ROSTO(197.0);
const CAM_F: Key[] = [
  K(T_G, [0, 0], 0.8, 0), K(189.6, [0, 0], 1.0, 0, "l"),
  K(191.1, [230, -30], 1.7, 0, "io"), K(193.85, [255, -40], 2.0, 0, "l"),
  K(194.45, [150, -70], 2.5, 0, "io"), K(195.65, [140, -76], 2.7, 0, "l"),
  K(196.35, [RF[0] - 40, RF[1] + 60], 7.0, 0, "io"), K(197.75, [RF[0] - 34, RF[1] + 56], 7.25, 0, "l"),
  ...mergulho(197.75, FIM, [RF[0] - 34, RF[1] + 56], 7.25, VENT_M, VENT_D, VENT_HP).slice(1),
];
// a lanterna: liga no clique (193,9), a luz desce do chão até a cabeça (195,31) e fica nela (pt já espelha o fx)
const LANT = (t: number): V2 => pt(G8, g8x(t), 0.98, 0.475, G8_HW, G8_YF, true);
const alvoF = (t: number): V2 => {
  const chao = Wp(700, 820, 20.43), p = io(lin(t, 194.3, 195.3));
  const a = proj(CAM_F, t, chao, 20.43), b = proj(CAM_F, t, CABEZA_F, 33.05);
  return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
};
const facheF = (t: number): Luz | null => t < 193.88 || t > 197.06 ? null : { a: proj(CAM_F, t, LANT(t), G8_D), b: alvoF(t), o: 0.85 * lin(t, 193.88, 194.0), r: 70 };
// o balão: o que ele espera ver (uma cabeça no travesseiro)
const Balao: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow();
  if (NOW < a || NOW > b + 0.25) return null;
  const k = NOW > b ? 1 - lin(NOW, b, b + 0.25) : pop(NOW, a, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: "85% 100%", opacity: NOW > b ? 1 - lin(NOW, b, b + 0.25) : 1 }}>
      <svg viewBox="0 0 200 160" style={{ width: w, height: h, overflow: "visible" }}>
        <circle cx={176} cy={150} r={6} fill="#fbf7ee" stroke="#3a2418" strokeWidth={2.5} />
        <circle cx={160} cy={134} r={10} fill="#fbf7ee" stroke="#3a2418" strokeWidth={2.5} />
        <path d="M 40 112 C 12 112 6 82 26 72 C 14 44 44 26 66 38 C 76 14 118 12 130 34 C 156 22 186 42 176 68 C 196 82 186 114 158 112 C 146 128 112 130 100 118 C 84 132 52 130 40 112 Z" fill="#fbf7ee" stroke="#3a2418" strokeWidth={3} />
        <rect x={52} y={66} width={96} height={30} rx={10} fill="#ffffff" stroke="#8a8a8a" strokeWidth={2.5} />
        <path d="M 40 100 C 70 86 120 92 160 100 L 160 112 L 40 112 Z" fill="#5a5c63" stroke="#3a3b40" strokeWidth={2} />
        <circle cx={84} cy={70} r={17} fill="#f2c8b0" stroke="#3a2418" strokeWidth={2.5} />
        <path d="M 67 66 C 68 50 96 48 101 64 C 92 58 78 58 67 66 Z" fill="#3a2418" />
        <path d="M 76 74 q 4 3 8 0 M 88 74 q 4 3 8 0" fill="none" stroke="#3a2418" strokeWidth={2} strokeLinecap="round" />
        <text x={110} y={58} fontFamily="Baloo" fontSize={20} fill="#3a2418">z z</text>
      </svg>
    </div>
  );
};
const balao: Layer = (() => {
  const r = ROSTO(195.0), d = G8_D - 0.1, s = proj(CAM_F, 195.0, r, G8_D), q = unproj(CAM_F, 195.0, [s[0] - 330, s[1] - 250], d), k = (d - camAt(CAM_F, 195.0)[3]) / F;
  return H((w, h) => <Balao w={w} h={h} a={194.2} b={196.3} />, q[0], q[1], d, 380 * k, 304 * k, { from: 194.2, to: 196.6 });
})();
// crédito da citação (FATOS: John Martini, NPR-2018: os guardas «just expected to see heads in those beds»): preso à tela,
// no canto de cima à esquerda, sem apontar para ninguém (o guarda de 1962 não é o historiador)
const Credito: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), o = lin(NOW, a, a + 0.25) * (1 - lin(NOW, b - 0.25, b));
  if (o <= 0.003) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: (w - 1920) / 2 + 96, top: (h - 1080) / 2 + 76, opacity: o, display: "flex", alignItems: "center", gap: 14,
        padding: "8px 22px 6px 16px", background: "rgba(12,10,8,.62)", borderLeft: "5px solid #e8c77a", borderRadius: 6,
        fontFamily: "Baloo", fontSize: 36, lineHeight: 1.1, color: "#fff8ea", whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 54, lineHeight: 0.6, color: "#e8c77a", marginTop: 14 }}>“</span>
        <span>Según John Martini, historiador de Alcatraz</span>
      </div>
    </div>
  );
};
// entra na cela por dissolução a partir do quadro de giz (sem descer ao preto)
const sGuardia: Shot = { a: T_G, b: FIM, fade: 0.5, tone: TONE_NOITE, focus: (t) => (t < 196.2 ? 30 : t < 197.68 ? G8_D : G8_D + 26 * lin(t, 197.68, FIM)), atmos: { poeira: 10, seed: 36 },
  layers: [FONTES, ...cela(false), grade(GRADE_N, D_BARRA), ventTubos, rejilla, cabecaF, ...guardaF, balao,
    hud(CAM_F, 13.7, (w, h) => <Feixe w={w} h={h} f={facheF} id="f" />, { to: 197.1 }),
    // sai antes de o balão (que sobe com a câmera) chegar ao canto
    hud(CAM_F, 13.6, (w, h) => <Credito w={w} h={h} a={191.45} b={195.85} />, { from: 191.4, to: 195.9 })],
  cam: CAM_F };

export const SHOTS: Shot[] = [sAbre, sFila, sMuneco, sTaller, sIrmaos, sGuardia];

// Fotos e papéis reais (public/edt/ecr2/arquivo/; licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md)
export const CARDS: Card[] = [
  { src: "cama-fbi", a: 164.5, b: 166.45, w: 380, titulo: "FOTO REAL · FBI, 1962", sub: "La cama de Clarence Anglin, con su cabeza falsa", rot: 3 },
  { src: "c3-cuatro-cabezas", a: 166.6, b: 169.05, w: 560, titulo: "FOTO REAL · FBI, 1962", sub: "Las cuatro cabezas halladas en las celdas", rot: -2 },
  // a recompensa do capítulo (réplicas de 2018 e +25 %): a foto das cabeças originais ao lado do quadro
  { src: "c3-cuatro-cabezas", a: 180.45, b: 188.9, w: 500, titulo: "FOTO REAL · FBI, 1962", sub: "Las cabezas originales", rot: 2 },
  { src: "c3-laudo", a: 169.15, b: 171.2, w: 700, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "Laboratorio: cemento portland y pintura color piel; la de Clarence, de jabón", rot: 1.5 },
  { src: "c3-cabeza-west", a: 171.3, b: 173.35, w: 420, titulo: "FOTO REAL · CABEZA DE 1962", sub: "La de Allen West: cejas y pelo de verdad", rot: -3 },
];
