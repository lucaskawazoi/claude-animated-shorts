import "./medidas";
// Capítulo 2 do ECR2 «Alcatraz, 1962» (108,22 → 158,99 s, «la pared»). Ver videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
// A · o corredor de canos atrás das celas (entra pelo portal da grade do cap. 1): a câmera sobe pelos canos, giz até o TECHO, e
//     cai de volta → B · RECUA para fora da grade (a mesma grade, agora vista da cela): o ombro de giz não passa, o retângulo
//     tracejado cresce até 25 × 33 cm; uma colher cruza a lente → C · John, no chão da cela dele, esfrega o cabo da colher no
//     concreto (lupa com faíscas); clarão de faísca → D · Frank fura a parede (IMPACTO «perforaron»), a câmera cola na parede e
//     a colher pica um furinho ao lado do outro em volta da grade; anoitece, relógio de giz entre os dois «CONTEO»; um cava →
//     corte no IMPACTO «vigilaba» → E · Clarence nas barras da cela dele, de olho no corredor; as luzes apagam → F · a mesma
//     parede à noite: lupa com papel higiênico, sabão e tinta; o pedaço da parede cai para dentro, Frank traz a grade falsa de
//     papelão, que fica igual à de verdade; «¿por qué alcanzó con una cuchara?»; a câmera recua para a cela inteira: 1909,
//     +50 AÑOS, manchas de umidade, goteira; uma gota cai na lente → G · o escritório do FBI: um preso (anônimo, não é West)
//     fala, o agente anota; o balão dele é o CORTE da parede: casca de CONCRETO, miolo de ARENA (IMPACTO); recua,
//     «SUSCRÍBETE» passa pendurado, e a câmera mergulha na foto da cela presa no quadro de cortiça (abre o cap. 3).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BG, BGP, F, K, O, T, CHALK, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, Pg, H, useNow, lin, GOLD, portalL, nitido } from "../camadas";
import type { V2 } from "../camadas";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as mesmas do cap0)
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
const GIZ = "rgba(250,248,240,.93)";
const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
// HTML que depende do tempo: o render de H roda uma vez, então o relógio é lido dentro de um componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// o cenário seguinte (ou o anterior) em miniatura, 1536 × 1024 escalado
const Porta: React.FC<{ w: number; h: number; bg: string; flip?: boolean; filtro?: string }> = ({ w, h, bg, flip, filtro }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
    <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
// camada presa à câmera, 2200 × 1300 px de tela (o quadro 1920 × 1080 começa em 140, 110); d à frente do resto e atrás da câmera
const TX = 140, TY = 110;
const tela = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// retângulo da pintura (x0, y0 → x1, y1, px da pintura) numa profundidade d; o conteúdo é desenhado em px da pintura
const zona = (x0: number, y0: number, x1: number, y1: number, d: number, node: React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const c = Wp((x0 + x1) / 2, (y0 + y1) / 2, d);
  return H((w, h) => (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: x1 - x0, height: y1 - y0, transform: `scale(${w / (x1 - x0)})`, transformOrigin: "0 0" }}>{node}</div>
    </div>), c[0], c[1], d, ((x1 - x0) * PX * d) / F, ((y1 - y0) * PX * d) / F, extra);
};
// retângulo de TELA (px de 1920 × 1080) com a câmera cam no tempo t, numa profundidade d; conteúdo em px de tela
const pantalla = (cam: Key[], t: number, d: number, x0: number, y0: number, x1: number, y1: number, node: React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const c = unproj(cam, t, [(x0 + x1) / 2, (y0 + y1) / 2], d), k = (d - camAt(cam, t)[3]) / F;
  return H((w, h) => (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: x1 - x0, height: y1 - y0, transform: `scale(${w / (x1 - x0)})`, transformOrigin: "0 0" }}>{node}</div>
    </div>), c[0], c[1], d, (x1 - x0) * k, (y1 - y0) * k, extra);
};
// mergulho ao contrário: começa com o portal enchendo o quadro e recua até [ate, zAte]
const recuo = (t0: number, t1: number, alvo: V2, d: number, hp: number, ate: V2, zAte: number): Key[] => {
  const m = mergulho(t0, t1, ate, zAte, alvo, d, hp);
  return m.map((_, i) => { const k = m[m.length - 1 - i]; return [t0 + t1 - k[0], k[1], k[2], k[3], 0, "l"] as Key; });
};
// mão do elenco: bolinha escura
const Mao: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #5a3a2a, #2a1810 70%)", border: `${w * 0.06}px solid #1a0e08` }} />;
// rótulo com seta (do cap0): texto centrado na camada, seta até (ax, ay) px da camada a partir do centro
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
// rótulo em TELA: texto centrado em (sx, sy), seta até (ax, ay), altura do texto hp; tudo em px de tela na câmera cam/t
const rotuloTela = (cam: Key[], t: number, d: number, txt: string, s: V2, a: V2, hp: number, from: number, to: number, cor?: string): Layer => {
  const w = hp * (txt.length * 0.56 + 0.8);
  return pantalla(cam, t, d, s[0] - w / 2, s[1] - hp / 2, s[0] + w / 2, s[1] + hp / 2,
    <Rotulo w={w} h={hp} txt={txt} from={from} ax={a[0] - s[0]} ay={a[1] - s[1]} cor={cor} />, { from, to });
};
// as palavras de impacto (início exato em palavras-filme.json)
const A = 108.22, FIM = 158.99;
const HITS = { perforaron: 120.672, vigilaba: 129.937, arena: 151.984 };
// cortes (quadro exato)
const T_S2 = 112.8, T_S3 = 116.5, T_S4 = 119.1, T_S4B = 121.4, T_S5B = fr(3899), T_S6 = 131.0, T_S7 = 145.3, T_S7B = 153.2;

// ---------------------------------------------------------------------------------------------------------------------
// a cela (cen-cela-1962) fatiada, e a grade de ventilação embaixo da pia (na pintura: moldura 670–808 × 515–594)
// ---------------------------------------------------------------------------------------------------------------------
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const cela = (flip = false): Layer[] => BGP("prof/cen-cela-1962", DS_CELA).map((l) => ({ ...l, flip }));
const VENT_D = 39.9, VENT_HP = 125, VX = 739, VY = 554;
const VC: V2 = Wp(VX, VY, VENT_D);
const CHAO = 700; // o chão é o plano y = 700 de mundo (linha 640 da pintura na parede do fundo)
// o anel de furos (o hueco que queriam: 25 × 33 cm a partir da grade de 15 × 23): 199 × 132 px da pintura
const RW = 199, RH = 132;
// grade de ventilação de verdade (metal, dá para ver através): moldura + treliça, px da pintura
const RejillaVer: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const b = h * 0.11, lw = Math.max(1.4, h * 0.035), passo = h * 0.16;
  const n = Math.ceil((w + h) / passo) + 2;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "hidden" }}>
        <defs><clipPath id="rvin"><rect x={b} y={b} width={w - 2 * b} height={h - 2 * b} /></clipPath></defs>
        <g clipPath="url(#rvin)" stroke="#1a1d1f" strokeWidth={lw}>
          {Array.from({ length: n }, (_, i) => <line key={"a" + i} x1={-h + i * passo} y1={0} x2={i * passo} y2={h} />)}
          {Array.from({ length: n }, (_, i) => <line key={"b" + i} x1={i * passo} y1={0} x2={-h + i * passo} y2={h} />)}
        </g>
        <rect x={b / 2} y={b / 2} width={w - b} height={h - b} fill="none" stroke="#4d5356" strokeWidth={b} rx={h * 0.04} />
        <rect x={b} y={b} width={w - 2 * b} height={h - 2 * b} fill="none" stroke="#202426" strokeWidth={lw} />
        {[[b / 2, b / 2], [w - b / 2, b / 2], [b / 2, h - b / 2], [w - b / 2, h - b / 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={b * 0.28} fill="#2a2e30" />)}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// A · o corredor de canos (A → T_S2). Abre em [0, 0] sem ninguém; giz em volta da traseira de uma grade da parede da
// direita («esa rejilla»); a câmera avança e sobe pelos canos, o giz sobe junto até o «TECHO»; cai de volta a [0, 0].
// ---------------------------------------------------------------------------------------------------------------------
const DS_TUBOS = [40, 20.54, 11.44, 7.71, 6.0];
const CAM1: Key[] = [
  K(A, [0, 0], 0, 0),
  K(108.95, [280, 340], 4.2, 0, "io"), K(109.9, [290, 345], 4.35, 0, "l"), // pousa na grade: o Frank espia (a parede da fatia p3 fica à direita dela)
  K(110.7, [-60, -40], 1.9, 0, "io"), K(111.55, [-110, -160], 2.7, 0, "io"),
  K(112.3, [-100, -240], 3.3, 0, "o"), K(112.52, [-95, -250], 3.35, 0, "l"), K(T_S2, [0, 0], 0, 0, "l"),
];
// círculo de giz que se desenha (px da zona)
const CirculoGiz: React.FC<{ w: number; h: number; from: number; to: number }> = ({ w, h, from, to }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.4), o = 1 - lin(NOW, to - 0.2, to);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.46} ry={h * 0.44} fill="none" stroke={GIZ} strokeWidth={4} strokeLinecap="round"
        pathLength={1} strokeDasharray={`${p} 1`} transform={`rotate(-8 ${w / 2} ${h / 2})`} />
    </svg>
  );
};
const circuloRejilla: Layer = zona(1040, 650, 1205, 910, 11.4, <CirculoGiz w={165} h={260} from={108.9} to={110.6} />, { from: 108.85, to: 110.6 });
// o Frank espia pela grade, do lado da cela (a grade é da fatia p2, d 11,44: moldura 1072–1173 × 672–888 da pintura); o vão interno
// é recortado em polígono, o rosto sobe por trás e as aletas de código passam na frente dele (os olhos ficam num vão entre aletas)
const Espia: React.FC = () => {
  const NOW = useNow(), sobe = outC(lin(NOW, 108.72, 108.98)), desce = io(lin(NOW, 110.45, 110.7));
  if (NOW < 108.72 || desce >= 1) return null;
  const s = 0.32, dy = 120 * (1 - sobe) + 150 * desce, dx = Math.sin(NOW * 2.2) * 3, olha = -4 * lin(NOW, 110.0, 110.25);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 101, height: 216, clipPath: "polygon(9.7px 24.7px, 81.3px 36px, 81.3px 181px, 9.7px 156px)", background: "#0d0a08" }}>
      <Img src={staticFile(`${DIR}c1-frank-pensa.png`)} maxRetries={10} style={{ position: "absolute", left: -21 + dx, top: 24 + dy + olha, width: 431 * s, filter: "brightness(.88)" }} />
      <svg viewBox="0 0 101 216" style={{ position: "absolute", inset: 0, width: 101, height: 216 }}>
        {[28, 49, 70, 91, 112, 133, 154, 175].map((y, i) => <g key={i}><line x1={0} y1={y} x2={101} y2={y + 16} stroke="#1c140f" strokeWidth={5.5} />
          <line x1={0} y1={y - 2.6} x2={101} y2={y + 13.4} stroke="#6b4a32" strokeWidth={1.3} /></g>)}
      </svg>
    </div>
  );
};
const espia: Layer = zona(1072, 672, 1173, 888, 11.42, <Espia />, { from: 108.7, to: 110.75 });
// a subida a giz pela escada de suportes da parede da esquerda (fatia p1, d 20,54): tracejado + bonequinho que trepa
const SUBIDA: V2[] = [[92, 590], [86, 470], [96, 330], [88, 190], [92, 52]];
const subida = (y: number) => {
  const pts: V2[] = [SUBIDA[0]];
  for (let i = 1; i < SUBIDA.length; i++) {
    const [ax, ay] = SUBIDA[i - 1], [bx, by] = SUBIDA[i];
    if (by >= y) { pts.push(SUBIDA[i]); continue; }
    if (ay > y) pts.push([ax + ((bx - ax) * (ay - y)) / (ay - by), y]);
    break;
  }
  return pts.map((q) => q.join(",")).join(" ");
};
const Trepa: React.FC = () => {
  const NOW = useNow(), p = lin(NOW, 110.75, 112.15), x0 = 92, y0 = 590, y1 = 52;
  const y = y0 + (y1 - y0) * p, br = Math.sin(NOW * 14);
  const lab = pop(NOW, 112.24, 0.25);
  return (
    <svg viewBox="0 0 260 640" style={{ position: "absolute", left: 0, top: 0, width: 260, height: 640, overflow: "visible" }}>
      <polyline points={subida(y)} fill="none" stroke={GIZ} strokeWidth={4.5} strokeDasharray="14 10" strokeLinecap="round" strokeLinejoin="round" />
      {p > 0 && p < 1.05 ? (
        <g transform={`translate(${x0 + 14} ${y - 8})`} stroke={GIZ} strokeWidth={3.5} strokeLinecap="round" fill="none">
          <circle cx={0} cy={-26} r={8} />
          <line x1={0} y1={-18} x2={0} y2={6} />
          <line x1={0} y1={-12} x2={-12} y2={-24 + 8 * br} /><line x1={0} y1={-12} x2={12} y2={-22 - 8 * br} />
          <line x1={0} y1={6} x2={-10} y2={18 - 6 * br} /><line x1={0} y1={6} x2={10} y2={18 + 6 * br} />
        </g>) : null}
      {NOW >= 112.24 ? (
        <g transform={`translate(${x0 + 96} ${y1 + 40}) scale(${lab})`}>
          <path d="M 0 -6 L 0 -58 M -14 -42 L 0 -60 L 14 -42" stroke={GIZ} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x={0} y={36} textAnchor="middle" fontFamily="Baloo" fontSize={42} fill={GIZ} style={{ letterSpacing: 2 }}>TECHO</text>
        </g>) : null}
    </svg>
  );
};
const trepa: Layer = zona(470, 100, 730, 740, 20.4, <Trepa />, { from: 110.7 });
const sTubos: Shot = { a: A, b: T_S2, fade: 0, atmos: { poeira: 12, seed: 21 }, focus: (t) => (t < 110.5 ? 11.4 : 20.4),
  layers: [FONTES, ...nitido(BGP("prof/cen-pasillo-tubos", DS_TUBOS)), espia, circuloRejilla, trepa], cam: CAM1 };

// ---------------------------------------------------------------------------------------------------------------------
// B · a cela do Frank (T_S2 → T_S3): o corredor é o portal da grade, enchendo o quadro; a câmera recua para fora da grade
// (a treliça aparece), e lá está o Frank medindo; ombro de giz que não passa, ✗; o retângulo tracejado cresce até o hueco.
// ---------------------------------------------------------------------------------------------------------------------
const F_A: V2 = [-277, 70], Z_A = 20;
const CAM2: Key[] = [
  ...recuo(T_S2, 113.55, VC, VENT_D, VENT_HP, F_A, Z_A),
  K(114.95, [F_A[0] + 12, F_A[1] - 4], Z_A + 0.5, 0, "l"),
  K(115.45, [VC[0] - 140, 96], 21.9, 0, "io"), // a cabeça do Frank inteira em cima, o anel acima da legenda embaixo
  K(T_S3, [VC[0] - 128, 92], 22.2, 0, "l"),
];
const portalTubos: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-pasillo-tubos" />, VC[0], VC[1], VENT_D, VENT_HP);
const rejillaVer = (extra: Partial<Layer> = {}): Layer => zona(VX - 76, VY - 48, VX + 76, VY + 48, VENT_D - 0.05, <RejillaVer w={152} h={96} />, extra);
// Frank de joelhos, medindo com as mãos (a mão da frente fica à esquerda da grade)
const FM = "c2-frank-mide", FM_D = 33.0, FM_HW = 1150;
const FM_X = unproj(CAM2, 113.9, [790, 540], FM_D)[0] - (0.93 - 0.5) * FM_HW * asp(FM);
const frankMide: Layer = Pg(FM, FM_X, CHAO, FM_D, FM_HW, { life: 0.6 });
// ombros de giz por cima da grade (maiores que ela) e o ✗ vermelho
const Ombros: React.FC<{ from: number; x: number }> = ({ from, x }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.35), q = lin(NOW, x, x + 0.18);
  return (
    <svg viewBox="0 0 300 210" style={{ position: "absolute", left: 0, top: 0, width: 300, height: 210, overflow: "visible" }}>
      <path d="M 40 205 C 40 140 70 104 112 96 C 124 94 128 86 128 78 M 172 78 C 172 86 176 94 188 96 C 230 104 260 140 260 205 M 128 78 A 34 34 0 1 1 172 78"
        fill="none" stroke={GIZ} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      {NOW >= x ? <g stroke="#e0302a" strokeWidth={9} strokeLinecap="round"><line x1={90} y1={70} x2={90 + 120 * q} y2={70 + 120 * q} /><line x1={210} y1={70} x2={210 - 120 * q} y2={70 + 120 * q} /></g> : null}
    </svg>
  );
};
const ombros: Layer = zona(VX - 150, VY - 120, VX + 150, VY + 90, VENT_D - 0.1, <Ombros from={113.85} x={114.37} />, { from: 113.8, to: 115.4,
  mv: (t) => ({ o: 1 - lin(t, 115.2, 115.4) }) });
// o retângulo tracejado que cresce da grade até o hueco
const Agranda: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow(), p = io(lin(NOW, from, from + 0.55));
  const w = 138 + (RW - 138) * p, h = 79 + (RH - 79) * p;
  return (
    <svg viewBox="0 0 260 180" style={{ position: "absolute", left: 0, top: 0, width: 260, height: 180, overflow: "visible" }}>
      <rect x={130 - w / 2} y={90 - h / 2} width={w} height={h} fill="none" stroke={GIZ} strokeWidth={4.5} strokeDasharray="12 8" rx={4} />
      {[-1, 1].map((sx) => [-1, 1].map((sy) => <path key={`${sx}${sy}`} d={`M ${130 + sx * 72} ${90 + sy * 42} L ${130 + sx * (w / 2 - 4)} ${90 + sy * (h / 2 - 4)}`}
        stroke={GIZ} strokeWidth={3} strokeLinecap="round" opacity={p > 0.05 ? 0.9 : 0} />))}
    </svg>
  );
};
const agranda: Layer = zona(VX - 130, VY - 90, VX + 130, VY + 90, VENT_D - 0.1, <Agranda from={115.38} />, { from: 115.35 });
const medida: Layer = (() => { const s = proj(CAM2, 116.0, Wp(VX, VY - RH / 2, VENT_D), VENT_D); const p = unproj(CAM2, 116.0, [s[0], s[1] - 58], 32.6);
  return T("25 × 33 cm", p[0], p[1], 32.6, (54 * (32.6 - camAt(CAM2, 116.0)[3])) / 32.6, 115.62, { ...CHALK, fontFamily: "Baloo" }, 0.3); })();
// a colher que cruza a lente na troca para o John (presa à tela, igual nos dois planos)
const Cruza: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = lin(NOW, 116.27, 116.67);
  if (u <= 0 || u >= 1) return null;
  const hh = 820, x = -760 + 3500 * u;
  return <Img src={staticFile(`${DIR}colher.png`)} maxRetries={10} style={{ position: "absolute", left: TX + x - hh / 2, top: TY + 560 - hh / 2 - 180 * Math.sin(u * Math.PI), height: hh,
    transform: `rotate(${-30 + 260 * u}deg)`, filter: "blur(3px)" }} />;
};
const sCelaGrade: Shot = { a: T_S2, b: T_S3, fade: 0, focus: (t) => (t < 113.3 ? VENT_D : t < 115.3 ? 36 : VENT_D - 1),
  layers: [FONTES, ...cela(false), portalTubos, rejillaVer({ mv: (t) => ({ o: lin(t, T_S2, 113.25) }) }), frankMide, ombros, agranda, medida,
    tela(CAM2, 24.6, (w, h) => <div style={{ width: w, height: h, position: "relative" }}><Cruza w={w} h={h} /></div>, { from: 116.2 })],
  cam: CAM2, atmos: { poeira: 10, seed: 22 } };

// ---------------------------------------------------------------------------------------------------------------------
// C · a cela do John (espelhada) (T_S3 → T_S4): sentado no chão, esfrega o cabo da colher no concreto; a câmera vai à lupa:
// o cabo raspando, faíscas, «PUNTA»; um clarão de faísca esconde a troca.
// ---------------------------------------------------------------------------------------------------------------------
const J = "c2-john-afila", J_D = 20.0, J_HW = 1150, J_X = -186;
const J_C: V2 = [J_X, CHAO - J_HW / 2];
const J_MAOS: V2 = [J_X + (0.77 - 0.5) * J_HW * asp(J), CHAO - J_HW * (1 - 0.886)];
const CAM3: Key[] = [
  K(T_S3, [J_C[0] - 250, J_C[1] - 60], 5.6, 0),
  K(116.95, [J_C[0] + 120, J_C[1] - 120], 6.6, 0, "o"), K(117.55, [J_C[0] + 135, J_C[1] - 125], 6.9, 0, "l"),
  K(118.0, [533, 73], 8.5, 0, "io"), K(T_S4, [545, 70], 8.8, 0, "l"),
];
// a lupa: o cabo da colher esfregando o chão, a mão do John segurando pela concha, faíscas
const LupaAfila: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, T_LUPA3, 0.3);
  if (NOW < T_LUPA3) return null;
  const S = w * 0.95, g = Math.sin(NOW * 32) * w * 0.045;
  const tip: V2 = [w * 0.5 + g, h * 0.74], ang = 100, L = 0.658 * S;
  const c: V2 = [tip[0] - L * Math.cos((ang * Math.PI) / 180), tip[1] - L * Math.sin((ang * Math.PI) / 180)];
  const bowl: V2 = [c[0] + 0.4525 * S * Math.cos(((ang + 180) * Math.PI) / 180), c[1] + 0.4525 * S * Math.sin(((ang + 180) * Math.PI) / 180)];
  const lab = NOW >= 118.62;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(circle at 45% 35%, #6b6f6a, #3f4340 70%)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.74, bottom: 0, background: "linear-gradient(#55595a, #2f3233)",
          boxShadow: "0 -3px 0 rgba(255,255,255,.15)" }} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.35, background: "repeating-radial-gradient(circle at 30% 80%, rgba(0,0,0,.25) 0 2px, rgba(0,0,0,0) 2px 9px)" }} />
        <Img src={staticFile(`${DIR}colher.png`)} maxRetries={10} style={{ position: "absolute", left: c[0] - S / 2, top: c[1] - S / 2, width: S, height: S, transform: `rotate(${ang - 45}deg)` }} />
        <svg style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
          <line x1={bowl[0]} y1={bowl[1]} x2={-w * 0.1} y2={-h * 0.15} stroke="#1a0e08" strokeWidth={w * 0.035} strokeLinecap="round" />
          {Array.from({ length: 16 }, (_, i) => {
            const fase = Math.floor(NOW * 15) + i * 7, a = -Math.PI * (0.15 + 0.7 * r01(fase, 2)), len = w * (0.05 + 0.12 * r01(fase, 3)), r0 = w * 0.02;
            return <line key={i} x1={tip[0] + Math.cos(a) * r0} y1={tip[1] + Math.sin(a) * r0} x2={tip[0] + Math.cos(a) * (r0 + len)} y2={tip[1] + Math.sin(a) * (r0 + len)}
              stroke={r01(fase, 4) > 0.5 ? "#ffd24a" : "#ff8a2a"} strokeWidth={w * 0.008} strokeLinecap="round" opacity={0.6 + 0.4 * r01(fase, 5)} />;
          })}
          <circle cx={tip[0]} cy={tip[1]} r={w * 0.035} fill="rgba(255,220,120,.85)" style={{ filter: `blur(${w * 0.01}px)` }} />
        </svg>
        <div style={{ position: "absolute", left: bowl[0] - w * 0.09, top: bowl[1] - w * 0.09 }}><Mao w={w * 0.18} h={w * 0.18} /></div>
      </div>
      <div style={{ position: "absolute", inset: -w * 0.025, borderRadius: "50%", border: `${w * 0.022}px solid ${GIZ}`, boxShadow: "0 0 10px rgba(255,255,255,.3)" }} />
      {lab ? <div style={{ position: "absolute", left: w * 0.6, top: h * 0.36, fontFamily: "Baloo", fontSize: w * 0.105, color: "#ffd84a", WebkitTextStroke: `${w * 0.014}px #000`,
        paintOrder: "stroke fill", transform: `scale(${pop(NOW, 118.62)})`, transformOrigin: "0 50%", whiteSpace: "nowrap" }}>PUNTA</div> : null}
      {lab ? <svg style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
        <path d={`M ${w * 0.62} ${h * 0.47} Q ${w * 0.58} ${h * 0.62} ${tip[0] + w * 0.04} ${tip[1] - h * 0.05}`} fill="none" stroke="#000" strokeWidth={w * 0.018} strokeLinecap="round" />
        <path d={`M ${w * 0.62} ${h * 0.47} Q ${w * 0.58} ${h * 0.62} ${tip[0] + w * 0.04} ${tip[1] - h * 0.05}`} fill="none" stroke="#ffd84a" strokeWidth={w * 0.009} strokeLinecap="round" />
      </svg> : null}
    </div>
  );
};
// a lupa presa à tela (d 12,6: à frente do catre, que é a fatia de 14,7), com os pontinhos de giz até as mãos (na câmera de 118,2 s)
const LUPA3: V2 = [1200, 410], LUPA3_R = 340, T_LUPA3 = 117.8;
const lupaAfila: Layer = (() => {
  const m = proj(CAM3, 118.2, J_MAOS, J_D), v: V2 = [LUPA3[0] - m[0], LUPA3[1] - m[1]], L = Math.hypot(v[0], v[1]), ke = (L - LUPA3_R - 30) / L;
  return tela(CAM3, 12.6, (w, h) => (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Vivo f={(NOW) => <>{[0.22, 0.5, 0.78].map((u, i) => { const r = 16 + 7 * i;
        return <div key={i} style={{ position: "absolute", left: TX + m[0] + v[0] * ke * u - r, top: TY + m[1] + v[1] * ke * u - r, width: 2 * r, height: 2 * r, boxSizing: "border-box",
          borderRadius: "50%", border: `${r * 0.34}px solid ${GIZ}`, transform: `scale(${pop(NOW, T_LUPA3 + i * 0.06, 0.2)})` }} />; })}</>} />
      <div style={{ position: "absolute", left: TX + LUPA3[0] - LUPA3_R, top: TY + LUPA3[1] - LUPA3_R }}><LupaAfila w={2 * LUPA3_R} h={2 * LUPA3_R} /></div>
    </div>), { from: T_LUPA3 - 0.05 });
})();
// clarão de faísca (presa à tela, igual nos dois planos)
const Clarao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = NOW < T_S4 ? lin(NOW, 118.98, T_S4) : 1 - lin(NOW, T_S4, 119.32);
  if (o <= 0) return null;
  return <div style={{ width: w, height: h, opacity: o, background: "radial-gradient(circle at 60% 60%, #fff 0%, #fff6dc 45%, #ffe7b0 100%)" }} />;
};
const sAfila: Shot = { a: T_S3, b: T_S4, fade: 0, focus: J_D,
  layers: [FONTES, ...cela(true), Pg(J, J_X, CHAO, J_D, J_HW, { life: 0.5, mv: (t) => ({ dx: Math.sin(t * 32) * 6 }) }), lupaAfila,
    tela(CAM3, 7.2, (w, h) => <div style={{ width: w, height: h, position: "relative" }}><Cruza w={w} h={h} /></div>, { to: 116.7 }),
    tela(CAM3, 9.4, (w, h) => <Clarao w={w} h={h} />, { from: 118.95 })],
  cam: CAM3, tone: "brightness(.92) saturate(.9)" };

// ---------------------------------------------------------------------------------------------------------------------
// D · a parede do Frank (T_S4 → T_S5B): giz de parede quebrada riscado (não romperam), IMPACTO «perforaron»: o primeiro
// furinho; a câmera cola na parede e a colher pica um furo ao lado do outro em volta da grade; brilho na «línea de
// puntitos»; recua: anoitece, relógio de giz entre «CONTEO 17:30» e «CONTEO 21:30»; pousa no Frank que cava; chicote.
// ---------------------------------------------------------------------------------------------------------------------
const F_A4: V2 = [-360, 10], RING_V: V2 = [VC[0] + 60, VC[1] - 20], F_W: V2 = [VC[0] + 160, VC[1] - 150], F_F: V2 = [-610, -20];
const CAM4: Key[] = [
  K(T_S4, F_A4, 19.5, 0), K(120.55, [F_A4[0] + 10, F_A4[1] + 2], 20.0, 0, "l"),
  K(HITS.perforaron + 0.12, [-300, -25], 21.0, 0, "o"), K(T_S4B, [-290, -20], 21.3, 0, "l"),
  K(122.1, RING_V, 28.0, 0, "io"), K(124.3, [RING_V[0] + 25, RING_V[1] + 8], 28.6, 0, "l"),
  K(125.34, [RING_V[0] + 30, RING_V[1] + 10], 29.2, 0, "o"), K(126.0, [RING_V[0] + 32, RING_V[1] + 10], 29.25, 0, "l"),
  K(127.0, F_W, 18.0, 0, "io"), K(128.6, [F_W[0] + 10, F_W[1] + 4], 18.3, 0, "l"),
  K(129.15, F_F, 21.5, 0, "o"), K(129.72, [F_F[0] + 8, F_F[1] + 2], 21.8, 0, "l"), K(T_S5B, [F_F[0] + 420, F_F[1] + 2], 21.8, 0, "i"),
];
// Frank raspando (cap0): a ponta da colher no meio do lado esquerdo do anel, medida na câmera de 120,6 s
const FR = "c0-frank-raspa", FR_D = 33.0;
const FR_TIP: V2 = unproj(CAM4, 120.6, proj(CAM4, 120.6, Wp(VX - RW / 2, VY, VENT_D - 0.05), VENT_D - 0.05), FR_D);
const FR_HW = (CHAO - FR_TIP[1]) / (1 - 0.61), FR_X = FR_TIP[0] - (0.955 - 0.5) * FR_HW * asp(FR);
const raspa = (a: number, b: number) => (t: number) => (t > a && t < b ? Math.sin(t * 38) * 9 : 0);
const jab = (t: number) => (t > HITS.perforaron - 0.12 && t < HITS.perforaron + 0.25 ? -30 * Math.sin(((t - HITS.perforaron + 0.12) / 0.37) * Math.PI) : 0);
// giz da parede quebrada, riscado: «no la rompieron»
const Grieta: React.FC = () => {
  const NOW = useNow(), p = lin(NOW, 119.43, 119.9), q = lin(NOW, 120.06, 120.22), o = 1 - lin(NOW, 120.42, 120.6);
  return (
    <svg viewBox="0 0 360 240" style={{ position: "absolute", left: 0, top: 0, width: 360, height: 240, overflow: "visible", opacity: o }}>
      <path d="M 30 30 L 95 70 L 80 105 L 150 120 L 140 160 L 215 150 L 240 195 L 300 185 L 335 225 M 150 120 L 190 85 L 250 80 M 140 160 L 110 205"
        fill="none" stroke={GIZ} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />
      {NOW >= 120.06 ? <g stroke="#e0302a" strokeWidth={11} strokeLinecap="round"><line x1={70} y1={40} x2={70 + 220 * q} y2={40 + 170 * q} /><line x1={290} y1={40} x2={290 - 220 * q} y2={40 + 170 * q} /></g> : null}
    </svg>
  );
};
const grieta: Layer = zona(VX - 180, VY - 140, VX + 180, VY + 100, VENT_D - 0.1, <Grieta />, { from: 119.4, to: 120.62 });
// os furinhos em volta da grade: o 0 no impacto (na colher do Frank), os outros um por um, sentido horário
type Furo = { x: number; y: number; t: number };
const NF = 58;
const FUROS: Furo[] = (() => {
  const P = 2 * (RW + RH), out: Furo[] = [];
  for (let i = 0; i < NF; i++) {
    let s = (RH / 2 + (i * P) / NF) % P, x: number, y: number; // começa no meio do lado esquerdo, sobe
    if (s < RH) { x = -RW / 2; y = RH / 2 - s; } else if ((s -= RH) < RW) { x = -RW / 2 + s; y = -RH / 2; }
    else if ((s -= RW) < RH) { x = RW / 2; y = -RH / 2 + s; } else { s -= RH; x = RW / 2 - s; y = RH / 2; }
    const t = i === 0 ? HITS.perforaron : 121.95 + ((i - 1) * (125.1 - 121.95)) / (NF - 2);
    out.push({ x: x + (r01(i, 9) - 0.5) * 2.4, y: y + (r01(i, 10) - 0.5) * 2.4, t });
  }
  return out;
})();
// furos (zona 300 × 220 com a grade no centro, px da pintura); some = quando a tinta cobre (sweep), cai = o anel some
const Furos: React.FC<{ some?: [number, number]; brilho?: number; cai?: number }> = ({ some, brilho, cai }) => {
  const NOW = useNow();
  if (cai !== undefined && NOW >= cai) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 220 }}>
      {FUROS.map((f, i) => {
        if (NOW < f.t) return null;
        const u = NOW - f.t, k = pop(NOW, f.t, 0.12);
        const o = some ? 1 - lin(NOW, some[0] + (i / NF) * (some[1] - some[0]) * 0.6, some[0] + (i / NF) * (some[1] - some[0]) * 0.6 + 0.25) : 1;
        const gl = brilho !== undefined ? Math.max(0, 1 - Math.abs(NOW - (brilho + (i / NF) * 0.55)) / 0.12) : 0;
        const x = 150 + f.x, y = 110 + f.y;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x - 3.6, top: y - 3.6, width: 7.2, height: 7.2, borderRadius: "50%", opacity: o,
              background: "radial-gradient(circle at 45% 40%, #0c0d0c 45%, #2c302b 70%, #9aa494 100%)", transform: `scale(${k})`,
              boxShadow: gl > 0 ? `0 0 ${6 * gl}px ${3 * gl}px rgba(255,250,230,${0.9 * gl})` : undefined }} />
            {u < 0.35 ? Array.from({ length: 5 }, (_, j) => <div key={j} style={{ position: "absolute", left: x + Math.cos(j * 1.3 + i) * u * 40, top: y + Math.sin(j * 1.3 + i) * u * 25 + u * u * 120,
              width: 2.2, height: 2.2, background: "#c9cec3", opacity: 1 - u / 0.35 }} />) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};
const furos = (extra: { some?: [number, number]; brilho?: number; cai?: number } = {}, lx: Partial<Layer> = {}): Layer =>
  zona(VX - 150, VY - 110, VX + 150, VY + 110, VENT_D - 0.08, <Furos {...extra} />, lx);
// a mão do Frank com a colher (pegando pela concha, a ponta afiada pica o furo), braço que vem da esquerda; px da pintura
const ManoPunta: React.FC = () => {
  const NOW = useNow(), o = lin(NOW, 121.7, 121.95) * (1 - lin(NOW, 125.15, 125.4));
  if (o <= 0) return null;
  let i = 1; while (i < NF - 1 && FUROS[i + 1].t <= NOW) i++;
  const f = FUROS[i], nx = FUROS[Math.min(NF - 1, i + 1)];
  const u = clamp((NOW - f.t) / Math.max(0.02, nx.t - f.t)), afasta = Math.sin(u * Math.PI) * 7;
  const tip: V2 = [250 + f.x + (nx.x - f.x) * io(u) - afasta * 0.7, 160 + f.y + (nx.y - f.y) * io(u) + afasta * 0.5];
  const S = 64, ang = 25, L = 0.658 * S;
  const c: V2 = [tip[0] - L * Math.cos((ang * Math.PI) / 180), tip[1] - L * Math.sin((ang * Math.PI) / 180)];
  const bowl: V2 = [c[0] - 0.4525 * S * Math.cos((ang * Math.PI) / 180), c[1] - 0.4525 * S * Math.sin((ang * Math.PI) / 180)];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 600, height: 320, opacity: o }}>
      <svg style={{ position: "absolute", inset: 0, width: 600, height: 320, overflow: "visible" }}>
        {/* o braço do Frank: manga azul da camisa com contorno, como o elenco */}
        <line x1={bowl[0]} y1={bowl[1]} x2={-120} y2={bowl[1] + 150} stroke="#1d1a17" strokeWidth={16} strokeLinecap="round" />
        <line x1={bowl[0] - 9} y1={bowl[1] + 11} x2={-120} y2={bowl[1] + 150} stroke="#86a6cf" strokeWidth={10} strokeLinecap="round" />
      </svg>
      <Img src={staticFile(`${DIR}colher.png`)} maxRetries={10} style={{ position: "absolute", left: c[0] - S / 2, top: c[1] - S / 2, width: S, height: S, transform: `rotate(${ang - 45}deg)` }} />
      <div style={{ position: "absolute", left: bowl[0] - 14, top: bowl[1] - 14 }}><Mao w={28} h={28} /></div>
    </div>
  );
};
const manoPunta: Layer = zona(VX - 250, VY - 160, VX + 350, VY + 160, VENT_D - 0.4, <ManoPunta />, { from: 121.65, to: 125.45 });
// o entardecer (presa à tela): véu laranja translúcido (mix-blend-mode não passa do invólucro da camada: virava laranja chapado)
const Tarde: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), o = 0.36 * lin(NOW, a, b);
  return <div style={{ width: w, height: h, opacity: o, background: "radial-gradient(ellipse at 30% 25%, rgba(255,190,110,1), rgba(205,110,60,1) 65%, rgba(90,50,40,1))" }} />;
};
// relógio de giz e os dois carimbos de contagem (px de tela na câmera de 127,8 s)
const Relogio: React.FC = () => {
  const NOW = useNow(), k = pop(NOW, 126.85, 0.3), p = io(lin(NOW, 127.72, 128.38));
  const hora = (5.5 + 4 * p) / 12 * 360, min = (30 + 240 * p) / 60 * 360;
  const sello = (txt: string, from: number, y: number, rot: number) => NOW >= from ? (
    <div style={{ position: "absolute", left: 230, top: y, transform: `rotate(${rot}deg) scale(${1 + 1.3 * (1 - outC((NOW - from) / 0.12))})`, transformOrigin: "50% 50%", opacity: clamp((NOW - from) / 0.04),
      fontFamily: "Baloo", fontSize: 50, lineHeight: 1.05, color: "#c81e1e", border: "7px solid #c81e1e", borderRadius: 12, padding: "2px 16px 0", background: "rgba(255,255,255,.86)", whiteSpace: "nowrap" }}>{txt}</div>) : null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 400 }}>
      <svg viewBox="0 0 640 400" style={{ position: "absolute", inset: 0, width: 640, height: 400, overflow: "visible", transform: `scale(${k})`, transformOrigin: "140px 200px" }}>
        <circle cx={140} cy={200} r={120} fill="rgba(20,20,20,.25)" stroke={GIZ} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={140 + Math.sin(a) * 100} y1={200 - Math.cos(a) * 100} x2={140 + Math.sin(a) * 112} y2={200 - Math.cos(a) * 112} stroke={GIZ} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />; })}
        <line x1={140} y1={200} x2={140 + Math.sin((hora * Math.PI) / 180) * 62} y2={200 - Math.cos((hora * Math.PI) / 180) * 62} stroke={GIZ} strokeWidth={11} strokeLinecap="round" />
        <line x1={140} y1={200} x2={140 + Math.sin((min * Math.PI) / 180) * 94} y2={200 - Math.cos((min * Math.PI) / 180) * 94} stroke={GIZ} strokeWidth={6} strokeLinecap="round" />
        <circle cx={140} cy={200} r={9} fill={GIZ} />
      </svg>
      {sello("CONTEO 17:30", 127.72, 80, -6)}
      {sello("CONTEO 21:30", 128.38, 250, 4)}
    </div>
  );
};
const relogio: Layer = pantalla(CAM4, 127.8, 34.5, 1120, 80, 1760, 480, <Relogio />, { from: 126.8 });
const celaFrank = (extra: Layer[], ate = 1e9): Layer[] => [FONTES, ...cela(false), { ...portalTubos, to: ate }, rejillaVer({ to: ate }), ...extra];
const frankRaspa = (a: number, b: number, extra: Partial<Layer> = {}): Layer => ({ ...Pg(FR, FR_X, CHAO, FR_D, FR_HW, { life: 0.3, ...extra }),
  mv: (t: number): Mv => ({ dx: ((raspa(a, b)(t) + jab(t)) * F) / FR_D, dy: (-Math.abs(raspa(a, b)(t)) * 0.4 * F) / FR_D }) });
const frankSai: Layer = (() => { const l = frankRaspa(0, 0); return { ...l, to: 121.96, mv: (t: number): Mv => ({ ...l.mv!(t), o: 1 - lin(t, 121.6, 121.95) }) }; })();
const sPared1: Shot = { a: T_S4, b: T_S4B, fade: 0, hits: [HITS.perforaron], focus: FR_D + 2,
  layers: celaFrank([grieta, furos(), frankRaspa(0, 0), tela(CAM4, 20.2, (w, h) => <Clarao w={w} h={h} />, { to: 119.35 })]), cam: CAM4, atmos: { poeira: 10, seed: 41 } };
const sPared2: Shot = { a: T_S4B, b: T_S5B, fade: 0.4, focus: (t) => (t < 126.3 ? VENT_D - 0.5 : t < 128.9 ? 36 : FR_D + 1),
  layers: celaFrank([furos({ brilho: 125.24 }), manoPunta, frankSai, { ...frankRaspa(126.2, 129.97), from: 126.2 }, relogio,
    tela(CAM4, 30.0, (w, h) => <Tarde w={w} h={h} a={126.1} b={126.9} />, { from: 126.1 })]), cam: CAM4, atmos: { poeira: 10, seed: 42 } };

// ---------------------------------------------------------------------------------------------------------------------
// E · a cela do Clarence (T_S5B → T_S6), entra no IMPACTO «vigilaba»: ele nas barras, de olho no corredor; «!»; as luzes
// apagam no «Antes de dormir» (o preto esconde a troca).
// ---------------------------------------------------------------------------------------------------------------------
const CL = "c2-clarence-vigia", CL_D = 15.2, CL_HW = 2000, CL_X = 0;
const CL_W = CL_HW * asp(CL);
const CL_PUNHOS: V2[] = [[0.258, 0.235], [0.745, 0.235]].map(([fx, fy]) => [CL_X + (fx - 0.5) * CL_W, CHAO - CL_HW * (1 - fy)]);
const CL_FACE: V2 = [CL_X + (0.506 - 0.5) * CL_W, CHAO - CL_HW * (1 - 0.156)];
const D_BARRA = 14.6;
// barras desenhadas (px da pintura, como no cap0): duas passam pelos punhos
const barraPx = (xw: number) => 768 + (xw * F) / CL_D / PX;
const BARRAS = (() => { const a = barraPx(CL_PUNHOS[0][0]), b = barraPx(CL_PUNHOS[1][0]), s = b - a; return [-3, -2, -1, 0, 1, 2, 3, 4].map((i) => a + i * s); })();
const Barras: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / 1536, lw = 18;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: h / k, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {BARRAS.map((x, i) => <div key={i} style={{ position: "absolute", left: x - lw / 2, width: lw, top: 0, bottom: 0,
          background: "linear-gradient(90deg, #0d1115, #3a444e 30%, #66717c 48%, #2a3138 70%, #0b0e11)", boxShadow: "5px 0 9px rgba(0,0,0,.5)" }} />)}
      </div>
    </div>
  );
};
const barras: Layer = (() => { const c = Wp(768, 512 - 300, D_BARRA); return H((w, h) => <Barras w={w} h={h} />, c[0], c[1], D_BARRA, (1536 * PX * D_BARRA) / F, (2200 * PX * D_BARRA) / F); })();
const Punho: React.FC<{ w: number; h: number; fx: number; fy: number }> = ({ w, h, fx, fy }) => {
  const ih = w / (2 * 0.1) / asp(CL), iw = ih * asp(CL);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(`${DIR}${CL}.png`)} maxRetries={10} style={{ position: "absolute", left: w / 2 - fx * iw, top: h / 2 - fy * ih, width: iw, height: ih }} />
    </div>
  );
};
const clMv = (t: number): Mv => ({ dx: 0, dy: (Math.sin(t * 2.4) * 4 * F) / CL_D });
const CAM5: Key[] = [
  K(T_S5B, [CL_X - 330, -880], 6.2, 0), K(130.35, [CL_X + 40, -905], 7.3, 0, "o"), K(T_S6, [CL_X + 46, -908], 7.5, 0, "l"),
];
// punhos recortados à frente das barras, casados com os do desenho na câmera parada de 130,5 s (a câmera está bem fora da origem)
const punhosCl: Layer[] = [[0.258, 0.235], [0.745, 0.235]].map(([fx, fy], i) => {
  const d = D_BARRA - 0.05, r = 0.1 * CL_W, z5 = camAt(CAM5, 130.5)[3], q = unproj(CAM5, 130.5, proj(CAM5, 130.5, CL_PUNHOS[i], CL_D), d), s = (2 * r * (d - z5)) / (CL_D - z5);
  return H((w, h) => <Punho w={w} h={h} fx={fx} fy={fy} />, q[0], q[1], d, s, s, { mv: (t) => { const m = clMv(t); return { dy: m.dy }; } });
});
const Olhar: React.FC = () => {
  const NOW = useNow(), p = lin(NOW, 130.0, 130.35);
  return (
    <svg viewBox="0 0 600 300" style={{ position: "absolute", left: 0, top: 0, width: 600, height: 300, overflow: "visible" }}>
      {[0, 1, 2].map((i) => <line key={i} x1={20} y1={150 + (i - 1) * 40} x2={20 + 520 * p} y2={150 + (i - 1) * 70} stroke={GIZ} strokeWidth={7} strokeDasharray="22 16" strokeLinecap="round" />)}
    </svg>
  );
};
const olhar: Layer = pantalla(CAM5, 130.5, 14.0, 1120, 260, 1720, 560, <Olhar />, { from: 129.98 });
const exclama: Layer = (() => { const p = unproj(CAM5, 130.5, [1180, 170], 14.1); return T("!", p[0], p[1], 14.1, (150 * (14.1 - camAt(CAM5, 130.5)[3])) / 14.1, 130.0, YELLOW, 0); })();
const Apagon: React.FC<{ w: number; h: number; a: number; b: number; sai?: boolean }> = ({ w, h, a, b, sai }) => {
  const NOW = useNow(), o = sai ? 1 - lin(NOW, a, b) : lin(NOW, a, b);
  if (o <= 0) return null;
  return <div style={{ width: w, height: h, opacity: o, background: "#040406" }} />;
};
const TONE_TARDE = "brightness(.78) saturate(.85) sepia(.28) contrast(1.06)";
const sVigia: Shot = { a: T_S5B, b: T_S6, fade: 0, hits: [HITS.vigilaba], tone: TONE_TARDE, focus: CL_D,
  layers: [FONTES, ...cela(true), { ...Pg(CL, CL_X, CHAO, CL_D, CL_HW, { life: 0.3 }), mv: clMv }, barras, ...punhosCl, olhar, exclama,
    tela(CAM5, 9.0, (w, h) => <Apagon w={w} h={h} a={130.72} b={130.95} />, { from: 130.7 })], cam: CAM5 };

// ---------------------------------------------------------------------------------------------------------------------
// F · a parede do Frank à noite (T_S6 → T_S7): lupa (papel higiênico, sabão, tinta) e a receita a giz; os furos somem na
// tinta; o pedaço da parede cai para dentro, Frank traz a grade falsa de papelão, que cobre o hueco igualzinha; Frank
// intrigado, colher e «?»; recua para a cela inteira: 1909, +50 AÑOS, manchas de umidade e goteira; a gota cai na lente.
// Cartões 135,5–139,62: nada importante acima de y 560 à direita de x 1280.
// ---------------------------------------------------------------------------------------------------------------------
const TONE_NOITE = "brightness(.66) saturate(.68) contrast(1.08) hue-rotate(6deg)";
const BV: V2 = [VC[0] - 106, VC[1] - 274], F6B: V2 = [-470, -90], F6C: V2 = [VC[0] + 450, VC[1] - 40], F6D: V2 = [-520, 0], WIDE: V2 = [-40, -60];
const CAM6: Key[] = [
  K(T_S6, F_A4, 18.5, 0), K(131.7, [F_A4[0] + 10, F_A4[1] + 2], 19.2, 0, "l"),
  K(132.25, BV, 19.0, 0, "io"), K(135.15, [BV[0] + 10, BV[1] - 5], 19.4, 0, "l"),
  K(135.75, F6B, 19.6, 0, "io"), K(137.3, [F6B[0] + 8, F6B[1]], 19.9, 0, "l"),
  K(137.85, F6C, 24.0, 0, "o"), K(139.6, [F6C[0] + 6, F6C[1] - 3], 24.4, 0, "l"),
  K(140.2, F6D, 21.0, 0, "io"), K(141.95, [F6D[0] + 8, F6D[1] - 4], 21.3, 0, "l"),
  K(143.05, WIDE, 3.5, 0, "io"), K(144.45, [WIDE[0] + 10, WIDE[1] - 10], 3.2, 0, "l"), K(T_S7, [WIDE[0] + 20, WIDE[1] - 30], 2.9, 0, "l"),
];
// a lupa do tapa-furo (px de tela na câmera de 133 s, d 32: à frente do vaso e da pia)
const LupaTapa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 131.75, 0.3) * (1 - outC(lin(NOW, 135.18, 135.38)));
  if (NOW < 131.75 || k <= 0.01) return null;
  const R = w * 0.14, cx = w / 2, cy = h / 2;
  const pa = lin(NOW, 132.92, 133.3), so = lin(NOW, 133.79, 134.35), pi = lin(NOW, 134.55, 135.0);
  const wall = "radial-gradient(circle at 40% 35%, #b7c7ae, #93a68c 70%, #7d9077)";
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: wall }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.4, background: "repeating-radial-gradient(circle at 70% 20%, rgba(60,70,55,.3) 0 3px, rgba(0,0,0,0) 3px 11px)" }} />
        <div style={{ position: "absolute", left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", background: "radial-gradient(circle at 45% 40%, #050505 50%, #2a2e29 75%, #879180)" }} />
        {pa > 0 ? <Img src={staticFile(`${DIR}c2-papel.png`)} maxRetries={10} style={{ position: "absolute", left: cx - R * 1.05 - (1 - pa) * w * 0.55, top: cy - R * 1.1 - (1 - pa) * h * 0.35,
          width: R * 2.1 * (1.5 - 0.5 * pa), transform: `rotate(${(1 - pa) * -120}deg)`, clipPath: pa >= 1 ? "circle(48% at 50% 50%)" : undefined }} /> : null}
        {so > 0 ? <div style={{ position: "absolute", left: cx - R * 1.05, top: cy - R * 1.05, width: R * 2.1, height: R * 2.1, borderRadius: "50%", opacity: so,
          background: "radial-gradient(circle at 45% 40%, #fbfaf3, #e6e4d6 70%, rgba(230,228,214,.5))" }} /> : null}
        {so > 0 && so < 1 ? <Img src={staticFile(`${DIR}c2-jabon.png`)} maxRetries={10} style={{ position: "absolute", left: cx - w * 0.2 + Math.sin(so * 18) * w * 0.12, top: cy - h * 0.16, width: w * 0.42 }} /> : null}
        {pi > 0 ? <div style={{ position: "absolute", inset: 0, background: wall, clipPath: `inset(0 ${(1 - pi) * 100}% 0 0)` }}>
          <div style={{ position: "absolute", left: cx - R * 1.3, top: cy - R * 1.3, width: R * 2.6, height: R * 2.6, borderRadius: "50%", background: "radial-gradient(circle, rgba(170,196,162,.9), rgba(170,196,162,0) 70%)" }} />
        </div> : null}
        {pi > 0 && pi < 1 ? <Img src={staticFile(`${DIR}c2-pincel.png`)} maxRetries={10} style={{ position: "absolute", left: pi * w - w * 0.42, top: cy - h * 0.42, width: w * 0.55, transform: "rotate(18deg)" }} /> : null}
      </div>
      <div style={{ position: "absolute", inset: -w * 0.025, borderRadius: "50%", border: `${w * 0.022}px solid ${GIZ}`, boxShadow: "0 0 10px rgba(255,255,255,.3)" }} />
    </div>
  );
};
const LUPA6: [number, number, number, number] = [1300, 100, 1860, 660];
const lupaTapa: Layer = pantalla(CAM6, 133.0, 32.0, ...LUPA6, <LupaTapa w={LUPA6[2] - LUPA6[0]} h={LUPA6[3] - LUPA6[1]} />, { from: 131.7, to: 135.4 });
// a receita a giz ao lado da lupa
const Receta: React.FC = () => {
  const NOW = useNow(), o = 1 - lin(NOW, 135.15, 135.35);
  const linha = (n: string, txt: string, from: number, y: number) => NOW >= from ? (
    <div style={{ position: "absolute", left: 0, top: y, transform: `scale(${pop(NOW, from)})`, transformOrigin: "0 50%", fontFamily: "Baloo", fontSize: 58, color: GIZ,
      textShadow: "0 0 6px rgba(0,0,0,.6)", whiteSpace: "nowrap" }}><span style={{ color: "#ffd84a" }}>{n}</span> {txt}</div>) : null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 560, height: 300, opacity: o }}>
      {linha("1", "PAPEL HIGIÉNICO", 132.92, 0)}
      {linha("2", "JABÓN", 133.79, 90)}
      {linha("3", "PINTURA", 134.55, 180)}
    </div>
  );
};
const receta: Layer = pantalla(CAM6, 133.0, 31.8, 600, 110, 1160, 410, <Receta />, { from: 132.9, to: 135.4 });
// o pedaço da parede (com a grade) cai para dentro e fica o hueco escuro
const Hueco: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.2);
  return <div style={{ position: "absolute", left: 0, top: 0, width: RW, height: RH, transform: `scale(${Math.min(1, k)})`,
    background: "radial-gradient(ellipse at 50% 45%, #020203 40%, #141613 80%, #3b4238)", borderRadius: 6,
    clipPath: "polygon(2% 6%, 18% 0%, 40% 3%, 62% 0%, 85% 2%, 100% 8%, 98% 35%, 100% 64%, 97% 93%, 80% 100%, 55% 97%, 30% 100%, 6% 96%, 0% 70%, 3% 40%)" }} />;
};
const hueco: Layer = zona(VX - RW / 2, VY - RH / 2, VX + RW / 2, VY + RH / 2, VENT_D - 0.06, <Hueco from={135.35} />, { from: 135.35 });
// recorte da pintura com a grade (o pedaço de parede), e a grade falsa (o mesmo desenho, em papelão: borda e sombra)
const Pedaco: React.FC<{ carton?: boolean }> = ({ carton }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: RW, height: RH, overflow: "hidden", borderRadius: carton ? 3 : 0,
    boxShadow: carton ? "inset 0 0 0 2px rgba(150,120,80,.65), inset 0 0 6px rgba(80,60,30,.4)" : undefined }}>
    <Img src={staticFile(`${DIR}cen-cela-1962.jpg`)} maxRetries={10} style={{ position: "absolute", left: -(VX - RW / 2), top: -(VY - RH / 2), width: 1536, height: 1024,
      filter: carton ? "saturate(.85) brightness(1.04)" : undefined }} />
  </div>
);
const pedaco: Layer = zona(VX - RW / 2, VY - RH / 2, VX + RW / 2, VY + RH / 2, VENT_D - 0.07, <Pedaco />, { from: 135.3, to: 135.75,
  mv: (t) => { const u = io(lin(t, 135.35, 135.72)); return { s: 1 - 0.45 * u, o: 1 - u, dy: -u * 30 }; } });
// Frank com a grade falsa; a grade sai das mãos dele e cobre o hueco
const FC = "c2-frank-carton", FC_D = 33.0, FC_HW = 1420;
const FC_X = FR_X + 40;
const FC_PANEL: V2 = [FC_X + (0.8 - 0.5) * FC_HW * asp(FC), CHAO - FC_HW * (1 - 0.26)];
const T_POE = 137.4;
const falsa: Layer = (() => {
  const dF = VENT_D - 0.09, s0 = proj(CAM6, T_POE, FC_PANEL, FC_D), s1 = proj(CAM6, T_POE, VC, dF);
  const w0 = (0.305 * FC_HW * asp(FC) * F) / (FC_D - camAt(CAM6, T_POE)[3]), w1 = (RW * PX * dF) / (dF - camAt(CAM6, T_POE)[3]);
  const kd = (dF - camAt(CAM6, T_POE)[3]) / F;
  return zona(VX - RW / 2, VY - RH / 2, VX + RW / 2, VY + RH / 2, VENT_D - 0.09, <Pedaco carton />, { from: T_POE,
    mv: (t) => { const u = io(lin(t, T_POE, T_POE + 0.42)); return { dx: (((s0[0] - s1[0]) * kd * (1 - u)) * F) / dF, dy: (((s0[1] - s1[1]) * kd * (1 - u)) * F) / dF,
      s: w0 / w1 + (1 - w0 / w1) * u, rot: 6 * (1 - u) }; } });
})();
const frankCarton: Layer = Pg(FC, FC_X, CHAO, FC_D, FC_HW, { life: 0.6, from: 135.27, to: T_POE });
const FM2_X = FR_X + 140;
const frankMide2: Layer = Pg(FM, FM2_X, CHAO, FM_D, FM_HW * 1.12, { life: 0.6, from: T_POE });
// rótulo «DE CARTÓN» (abaixo e à esquerda da grade falsa: o canto de cima à direita é do cartão)
const deCarton: Layer = (() => { const g = proj(CAM6, 138.5, Wp(VX - RW * 0.3, VY + RH * 0.2, VENT_D - 0.05), VENT_D - 0.05);
  return rotuloTela(CAM6, 138.5, 31.5, "DE CARTÓN", [g[0] - 260, g[1] - 330], [g[0] - 10, g[1] - 20], 92, 137.95, 139.7, "#ffd84a"); })();
// «¿por qué alcanzó con una cuchara?»: a colher boia ao lado do Frank e o «?» de giz
const colherQ: Layer = (() => { const p = unproj(CAM6, 141.0, [1080, 430], 31.0);
  return O("colher", p[0], p[1], 31.0, (300 * (31.0 - camAt(CAM6, 141.0)[3])) / F, { from: 140.25, to: 142.6, sharp: true,
    mv: (t) => ({ s: pop(t, 140.3, 0.3), rot: -20 + Math.sin(t * 3) * 6, dy: Math.sin(t * 2.2) * 6 }) }); })();
const preg: Layer = (() => { const p = unproj(CAM6, 141.6, [1330, 330], 30.8); return T("?", p[0], p[1], 30.8, (200 * (30.8 - camAt(CAM6, 141.6)[3])) / 30.8, 141.41, { ...CHALK, fontFamily: "Baloo" }, 0, 142.6); })();
// 1909 e +50 AÑOS a giz, soltos no ar à esquerda (câmera de 143,6 s)
const anio: Layer = (() => { const p = unproj(CAM6, 143.6, [520, 250], 22); return T("1909", p[0], p[1], 22, (105 * (22 - camAt(CAM6, 143.6)[3])) / 22, 142.42, { ...CHALK, fontFamily: "Baloo" }, 0.35); })();
const mas50: Layer = (() => { const p = unproj(CAM6, 143.6, [520, 370], 22); return T("+50 AÑOS", p[0], p[1], 22, (70 * (22 - camAt(CAM6, 143.6)[3])) / 22, 143.59, { ...CHALK, fontFamily: "Baloo", color: "#ffd84a" }, 0.4); })();
// umidade: manchas escuras que crescem na parede do fundo, e a goteira
const Manchas: React.FC = () => {
  const NOW = useNow(), o = lin(NOW, 144.45, 145.1);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 660, height: 640, opacity: o }}>
      {Array.from({ length: 11 }, (_, i) => {
        const r = 40 + 70 * r01(i, 2), x = 660 * r01(i, 3), y = 640 * (0.05 + 0.85 * r01(i, 4));
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r * 1.4, width: 2 * r, height: 2.8 * r, borderRadius: "45% 55% 40% 60%", mixBlendMode: "multiply",
          background: "radial-gradient(ellipse, rgba(52,70,44,.75), rgba(70,90,60,.35) 55%, rgba(70,90,60,0) 72%)", transform: `scale(${0.5 + 0.5 * o})` }} />;
      })}
    </div>
  );
};
const manchas: Layer = zona(420, 0, 1080, 640, VENT_D - 0.15, <Manchas />, { from: 144.4 });
const Gotas: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 700 }}>
      {Array.from({ length: 7 }, (_, i) => {
        const t0 = 144.5 + i * 0.11, u = ((NOW - t0) % 0.55 + 0.55) % 0.55;
        if (NOW < t0) return null;
        const x = 60 + 580 * r01(i, 6), y = 40 + u * u * 2200;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 9, height: 14, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "rgba(200,225,245,.85)" }} />;
      })}
    </div>
  );
};
const gotas: Layer = zona(420, -40, 1120, 660, 30.0, <Gotas />, { from: 144.5 });
// a gota que cai na lente e o respingo (presa à tela; o plano do FBI começa com o mesmo respingo se abrindo)
const Respingo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const cai = lin(NOW, 144.95, 145.2), sp = lin(NOW, 145.16, 145.3), sai = lin(NOW, 145.32, 145.65);
  if (NOW < 144.95 || sai >= 1) return null;
  const o = 0.94 * sp * (1 - sai);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {cai < 1 ? <div style={{ position: "absolute", left: TX + 960 - 30 * (1 + 6 * cai * cai), top: TY - 80 + 560 * cai, width: 60 * (1 + 6 * cai * cai), height: 84 * (1 + 6 * cai * cai),
        borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%", background: "radial-gradient(circle at 40% 35%, rgba(255,255,255,.95), rgba(170,205,230,.75) 45%, rgba(120,160,190,.55))" }} /> : null}
      {o > 0 ? <div style={{ position: "absolute", inset: 0, opacity: o, background: "radial-gradient(ellipse at 50% 50%, rgba(215,232,244,1) 0%, rgba(176,204,224,.97) 45%, rgba(150,180,205,.9) 75%, rgba(120,150,175,.85))" }} /> : null}
      {o > 0 ? Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = 380 + 520 * (sp * 0.5 + sai * 0.8);
        return <div key={i} style={{ position: "absolute", left: TX + 960 + Math.cos(a) * r - 26, top: TY + 540 + Math.sin(a) * r * 0.62 - 26, width: 52, height: 52, borderRadius: "50%", opacity: o,
          background: "radial-gradient(circle at 40% 35%, #fff, rgba(170,205,230,.6) 60%, rgba(170,205,230,0))" }} />; }) : null}
    </div>
  );
};
const sNoche: Shot = { a: T_S6, b: T_S7, fade: 0, tone: TONE_NOITE, focus: (t) => (t < 142.1 ? FR_D + 1 : 24),
  layers: celaFrank([furos({ some: [134.62, 135.1], cai: 135.35 }), frankRaspa(0, 0, { to: 135.27 }), lupaTapa, receta, hueco, pedaco, falsa, frankCarton, frankMide2, deCarton,
    colherQ, preg, anio, mas50, manchas, gotas,
    tela(CAM6, 19.3, (w, h) => <Apagon w={w} h={h} a={T_S6} b={131.3} sai />, { to: 131.35 }),
    tela(CAM6, 4.2, (w, h) => <Respingo w={w} h={h} />, { from: 144.9 })], 135.4),
  cam: CAM6, atmos: { poeira: 8, seed: 61 } };

// ---------------------------------------------------------------------------------------------------------------------
// G · o escritório do FBI (T_S7 → FIM): o respingo se abre; um preso (anônimo) fala, o agente anota; o balão dele é o corte
// da parede: casca de CONCRETO, miolo de ARENA (IMPACTO), gotas de umidade, a colher atravessando a primeira capa e a areia
// escorrendo. Cartão da parede do FBI 151,0–153,6 (canto de cima à direita livre). Recua; «SUSCRÍBETE» passa pendurado;
// mergulho na foto da cela presa no quadro de cortiça, que vira o catre do cap. 3.
// ---------------------------------------------------------------------------------------------------------------------
const PR = "c2-preso-habla", PR_D = 9.0, PR_HW = 650;
const PR_P: V2 = Wp(800, 880, PR_D);
const PR_FACE: V2 = [PR_P[0] + (0.338 - 0.5) * PR_HW * asp(PR), PR_P[1] - PR_HW * (1 - 0.128)];
const PR_BOCA: V2 = [PR_P[0] + (0.48 - 0.5) * PR_HW * asp(PR), PR_P[1] - PR_HW * (1 - 0.2)];
const AG = "c2-fbi-anota", AG_D = 9.6, AG_HW = 690;
const AG_P: V2 = Wp(1140, 845, AG_D);
const FOTO_D = 9.95, FOTO_HP = 110;
const FOTO: V2 = Wp(1250, 215, FOTO_D);
const BAL_CAM: V2 = [-344, -210], Z_BAL = 2.6;
const MID7: V2 = [(PR_P[0] + AG_P[0]) / 2 + 20, 95];
const CAM7: Key[] = [
  K(T_S7, [PR_FACE[0] + 80, PR_FACE[1] + 120], 3.6, 0), K(145.75, [PR_FACE[0] + 40, PR_FACE[1] + 110], 4.0, 0, "o"),
  K(146.45, MID7, 2.0, 0, "io"), K(146.95, [MID7[0] + 6, MID7[1] - 2], 2.2, 0, "l"),
  K(147.75, BAL_CAM, Z_BAL, 0, "io"), K(151.9, [BAL_CAM[0] + 6, BAL_CAM[1] - 4], Z_BAL + 0.15, 0, "l"),
  K(HITS.arena + 0.1, [BAL_CAM[0] + 10, BAL_CAM[1] - 6], Z_BAL + 0.4, 0, "o"), K(T_S7B, [BAL_CAM[0] + 12, BAL_CAM[1] - 8], Z_BAL + 0.45, 0, "l"),
  K(153.95, [150, -60], 1.6, 0, "io"), K(155.6, [170, -70], 1.8, 0, "l"), K(156.9, [260, -120], 2.2, 0, "l"),
  K(157.35, [FOTO[0] - 20, FOTO[1] + 10], 4.2, 0, "io"),
  ...mergulho(157.35, FIM, [FOTO[0] - 20, FOTO[1] + 10], 4.2, FOTO, FOTO_D, FOTO_HP).slice(1),
];
// o balão do preso: o corte da parede (px de tela na câmera de 149 s, d 8,6); a cauda aponta para a boca dele
const BAL: [number, number, number, number] = [210, 90, 1250, 770];
const Corte: React.FC<{ w: number; h: number; cauda: V2 }> = ({ w, h, cauda }) => {
  const NOW = useNow(), k = pop(NOW, 146.85, 0.3) * (1 - outC(lin(NOW, 153.3, 153.55)));
  if (NOW < 146.85 || k <= 0.01) return null;
  // a parede: casca fina (concreto) | miolo (areia) | casca fina; x em px do balão
  const x0 = 300, c1 = 352, c2 = 690, x1 = 742, y0 = 150, y1 = 590;
  const capa = NOW >= 148.18, arena = lin(NOW, 148.75, 150.3), concreto = NOW >= 150.81, ar = NOW >= HITS.arena;
  const fura = lin(NOW, 147.5, 148.1), escorre = lin(NOW, 149.5, 153.2), rot = lin(NOW, 147.7, 147.85);
  const gr = (i: number, j: number) => r01(i * 31 + j, 12);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: `${cauda[0]}px ${cauda[1]}px` }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
        <path d={`M 60 40 L ${w - 60} 40 Q ${w - 10} 40 ${w - 10} 90 L ${w - 10} ${h - 90} Q ${w - 10} ${h - 40} ${w - 60} ${h - 40} L ${w * 0.8} ${h - 40} L ${cauda[0]} ${cauda[1]} L ${w * 0.64} ${h - 40} L 60 ${h - 40} Q 10 ${h - 40} 10 ${h - 90} L 10 90 Q 10 40 60 40 Z`}
          fill="#fbf8ef" stroke="#1d1a17" strokeWidth={10} strokeLinejoin="round" />
        <defs>
          <pattern id="hach" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill="#8d918e" /><line x1={0} y1={0} x2={0} y2={14} stroke="#5f6461" strokeWidth={4} /></pattern>
          <clipPath id="miolo"><rect x={c1} y={y0} width={c2 - c1} height={y1 - y0} /></clipPath>
        </defs>
        {/* o miolo: vazio até «arena», depois areia que enche de baixo para cima */}
        <rect x={c1} y={y0} width={c2 - c1} height={y1 - y0} fill="#efe7d4" />
        <g clipPath="url(#miolo)">
          <rect x={c1} y={y1 - (y1 - y0) * arena} width={c2 - c1} height={(y1 - y0) * arena} fill="#d9b679" />
          {Array.from({ length: 230 }, (_, i) => { const x = c1 + 6 + (c2 - c1 - 12) * gr(i, 1), y = y0 + 6 + (y1 - y0 - 12) * gr(i, 2);
            return y > y1 - (y1 - y0) * arena ? <circle key={i} cx={x} cy={y} r={2 + 2.5 * gr(i, 3)} fill={gr(i, 4) > 0.5 ? "#b08a4c" : "#f0d9a6"} /> : null; })}
          {/* gotas de umidade dentro da parede */}
          {arena > 0.3 ? [0, 1, 2, 3, 4, 5].map((i) => { const x = c1 + 40 + (c2 - c1 - 80) * gr(i, 7), y = y0 + 40 + (y1 - y0 - 80) * gr(i, 8) + ((NOW * 30 + i * 37) % 60);
            return <path key={i} d={`M ${x} ${y - 16} Q ${x + 11} ${y} ${x} ${y + 8} Q ${x - 11} ${y} ${x} ${y - 16} Z`} fill="#5aa6e0" stroke="#1e4f78" strokeWidth={2.5} />; }) : null}
        </g>
        {/* as duas cascas de concreto */}
        <rect x={x0} y={y0} width={c1 - x0} height={y1 - y0} fill="url(#hach)" stroke="#2a2d2b" strokeWidth={5} />
        <rect x={c2} y={y0} width={x1 - c2} height={y1 - y0} fill="url(#hach)" stroke="#2a2d2b" strokeWidth={5} />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke="#2a2d2b" strokeWidth={6} />
        {capa ? <rect x={x0 - 8} y={y0 - 8} width={c1 - x0 + 16} height={y1 - y0 + 16} fill="none" stroke="#e0302a" strokeWidth={7} strokeDasharray="18 10" rx={8}
          opacity={1 - lin(NOW, 150.6, 150.8)} /> : null}
        {/* o furo na primeira capa e a areia escorrendo para o lado da cela */}
        {fura > 0 ? <rect x={x0 - 2} y={430} width={(c1 - x0 + 30) * fura} height={34} fill="#2b2320" /> : null}
        {escorre > 0 ? <path d={`M ${x0} 462 Q ${x0 - 40} 520 ${x0 - 70 - 40 * escorre} ${y1} L ${x0 + 10} ${y1} Z`} fill="#d9b679" stroke="#b08a4c" strokeWidth={3} /> : null}
        {escorre > 0 ? <ellipse cx={x0 - 50} cy={y1} rx={40 + 110 * escorre} ry={10 + 22 * escorre} fill="#d9b679" stroke="#b08a4c" strokeWidth={3} /> : null}
        <g opacity={rot}>
        <text x={x0 - 150} y={y0 - 30} fontFamily="Baloo" fontSize={40} fill="#5d564c" textAnchor="middle">CELDA</text>
        <text x={x1 + 150} y={y0 - 30} fontFamily="Baloo" fontSize={40} fill="#5d564c" textAnchor="middle">PASILLO</text>
        <path d={`M ${x0 - 210} ${y0 - 14} L ${x0 - 90} ${y0 - 14}`} stroke="#5d564c" strokeWidth={5} />
        <path d={`M ${x1 + 90} ${y0 - 14} L ${x1 + 210} ${y0 - 14}`} stroke="#5d564c" strokeWidth={5} />
        <g transform={`translate(${(x0 + x1) / 2} ${y0 - 62})`}>
          <rect x={-200} y={-28} width={400} height={56} rx={12} fill="#fff1b8" stroke="#c81e1e" strokeWidth={5} />
          <text x={0} y={14} textAnchor="middle" fontFamily="Baloo" fontSize={40} fill="#c81e1e" style={{ letterSpacing: 1 }}>SEGÚN UN PRESO</text>
        </g>
        </g>
      </svg>
      {/* a colher atravessa a primeira capa */}
      {fura > 0 ? <Img src={staticFile(`${DIR}colher.png`)} maxRetries={10} style={{ position: "absolute", left: x0 - 300 + 120 * fura - 160, top: 447 - 160, width: 320, height: 320, transform: "rotate(-45deg)" }} /> : null}
      {capa ? <div style={{ position: "absolute", left: x0 - 270, top: y0 + 40, fontFamily: "Baloo", fontSize: 50, lineHeight: 1, color: "#e0302a", transform: `scale(${pop(NOW, 148.18)})`,
        transformOrigin: "100% 50%", whiteSpace: "nowrap", opacity: 1 - lin(NOW, 150.6, 150.8) }}>1ª CAPA →</div> : null}
      {concreto ? <div style={{ position: "absolute", left: x0 - 300, top: y0 + 110, fontFamily: "Baloo", fontSize: 62, lineHeight: 1, color: "#fff", WebkitTextStroke: "11px #000", paintOrder: "stroke fill",
        transform: `scale(${pop(NOW, 150.81)})`, whiteSpace: "nowrap" }}>CONCRETO</div> : null}
      {ar ? <div style={{ position: "absolute", left: (c1 + c2) / 2 - 190, top: (y0 + y1) / 2 - 70, width: 380, textAlign: "center", fontFamily: "Baloo", fontSize: 110, lineHeight: 1,
        color: "#ffd84a", WebkitTextStroke: "14px #000", paintOrder: "stroke fill", transform: `scale(${pop(NOW, HITS.arena, 0.3)})`, whiteSpace: "nowrap" }}>ARENA</div> : null}
    </div>
  );
};
const balao: Layer = (() => {
  const b = proj(CAM7, 149.0, PR_BOCA, PR_D), w = BAL[2] - BAL[0], h = BAL[3] - BAL[1], base: V2 = [w * 0.72, h - 40];
  const ponta = (s: V2): V2 => [base[0] + 0.55 * (s[0] - BAL[0] - base[0]), base[1] + 0.55 * (s[1] - BAL[1] - base[1])];
  return pantalla(CAM7, 149.0, 8.6, ...BAL, <Corte w={BAL[2] - BAL[0]} h={BAL[3] - BAL[1]} cauda={ponta(b)} />, { from: 146.8, to: 153.6 });
})();
// a foto da cela presa no quadro de cortiça (é o portal do cap. 3: cen-cela-1962 inteira, ninguém dentro)
const FotoCela: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.07, bottom: -h * 0.16, background: "#f6f1e4", boxShadow: "0 4px 10px rgba(0,0,0,.45)" }} />
    <Porta w={w} h={h} bg="cen-cela-1962" />
    <div style={{ position: "absolute", left: w / 2 - h * 0.05, top: -h * 0.12, width: h * 0.1, height: h * 0.1, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)" }} />
  </div>
);
const fotoCela: Layer = portalL((w, h) => <FotoCela w={w} h={h} />, FOTO[0], FOTO[1], FOTO_D, FOTO_HP);
// «SUSCRÍBETE» pendurado: desce do alto, balança e sobe
const Letrero: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), desce = outC(lin(NOW, 155.99, 156.4)), sobe = io(lin(NOW, 157.05, 157.45));
  const y = -h * 1.6 * (1 - desce) - h * 1.8 * sobe, rot = Math.sin((NOW - 155.99) * 5) * 6 * Math.exp(-(NOW - 155.99) * 1.2);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translateY(${y}px) rotate(${rot}deg)`, transformOrigin: "50% -60%" }}>
      <svg style={{ position: "absolute", left: 0, top: -h * 0.9, width: w, height: h * 0.9, overflow: "visible" }}>
        <line x1={w * 0.2} y1={0} x2={w * 0.2} y2={h * 0.9} stroke="#3a2a18" strokeWidth={4} /><line x1={w * 0.8} y1={0} x2={w * 0.8} y2={h * 0.9} stroke="#3a2a18" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#3a2313, #24150b)", border: "6px solid #c9a24a", borderRadius: 12, boxShadow: "0 8px 18px rgba(0,0,0,.45)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...GOLD, fontFamily: "Baloo", fontSize: h * 0.52, lineHeight: 1 }}>SUSCRÍBETE</div>
      </div>
    </div>
  );
};
const letrero: Layer = pantalla(CAM7, 156.3, 6.5, 750, 180, 1170, 290, <Letrero w={420} h={110} />, { from: 155.95, to: 157.5 });
const preso: Layer = Pg(PR, PR_P[0], PR_P[1], PR_D, PR_HW, { life: 0.8, mv: (t) => ({ rot: Math.sin(t * 7) * 1.2 }) });
const agente: Layer = Pg(AG, AG_P[0], AG_P[1], AG_D, AG_HW, { flip: false, life: 0.5, mv: (t) => ({ dx: Math.sin(t * 13) * 2 }) });
const fbiLayers = (): Layer[] => [FONTES, BG("cen-fbi-1962"), fotoCela, agente, preso, balao, letrero];
const sFbi1: Shot = { a: T_S7, b: T_S7B, fade: 0, hits: [HITS.arena], focus: (t) => (t < 147.4 ? PR_D : 8.6),
  layers: [...fbiLayers(), tela(CAM7, 5.0, (w, h) => <Respingo w={w} h={h} />, { to: 145.7 })], cam: CAM7 };
const CAM7B: Key[] = CAM7.map((k) => (k[0] <= T_S7B + 1e-6 ? ([k[0], k[1], k[2], k[3] + 0.175, k[4], k[5]] as Key) : k));
const sFbi2: Shot = { a: T_S7B, b: FIM, fade: 0, focus: (t) => (t < 157.0 ? PR_D : FOTO_D), layers: fbiLayers(), cam: CAM7B };

export const SHOTS: Shot[] = [sTubos, sCelaGrade, sAfila, sPared1, sPared2, sVigia, sNoche, sFbi1, sFbi2];

// provas reais (public/edt/ecr2/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md: 12, 24, 04)
export const CARDS: Card[] = [
  { src: "c2-rejilla-carton", a: 135.5, b: 137.9, w: 430, titulo: "OBJETO REAL · 1962", sub: "Rejilla falsa de cartón pintado, con la placa de la que la recortaron", rot: 2 },
  { src: "c2-carpeta", a: 137.95, b: 139.62, w: 270, titulo: "OBJETO REAL · 1962", sub: "Tapa de carpeta recortada para otra rejilla falsa", rot: -2 },
  { src: "c2-parede-fbi", a: 151.0, b: 153.6, w: 540, titulo: "FOTO REAL · FBI, 1962", sub: "La pared de la celda: el hueco agrandado y una fila de agujeritos", rot: 2 },
];
