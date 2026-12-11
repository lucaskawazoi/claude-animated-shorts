import "./medidas";
// Capítulo 7 do ECR2 «Alcatraz, 1962» (360,51 → 436,19 s, «el agua»): o «ficar mais inteligente» do filme, a maré.
// A mesa do arquivo (o delegado abre a pasta) → mergulho na foto presa à pasta: a margem à noite, a balsa some, o farol
// procura; West conta o plano num balão (a faca, a balsa afundando na isla Ángel) → uma onda cobre a lente: Fort Point em
// dezembro de 1962, o preso que chegou nadando, tremendo ao pé da Golden Gate → a câmera recua e era a foto na caixa do
// arquivo → a carta náutica da mesa acende e sobe até virar a tela do modelo de Delft: balsas-ponto a cada meia hora,
// vermelhas para o oceano, laranja de volta à baía, a verde chega à terra junto à ponte; MEDIA HORA carimbado; a régua
// 21:30 → 01:45 (o FBI carimba 22:30, West sozinho à 1:45, a meia hora encaixa com um clique); a carta volta («but
// barely!»); a balsa verde de novo, algo cai e deriva até a isla Ángel: o remo → o mapa desce sobre a mesa ([0, 0], vazio).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BG, BGP, F, K, O, T, CHALK, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, Pg, H, useNow, lin, SIGN, portalL, nitido } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as do cap. 0)
// ---------------------------------------------------------------------------------------------------------------------
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
const io = (p: number) => { const q = clamp(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
const lerp = (a: V2, b: V2, u: number): V2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
// camada presa à câmera (cobre a tela qualquer que seja a câmera); o HTML tem 2200 × 1300 e a tela fica em (140, 110)
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// voo de câmera de A = [x, y, z] a B com a distância até o plano d em progressão geométrica (zoom de velocidade constante,
// como o mergulho do kit), começando rápido e assentando: é o recuo de dentro de um portal
const voo = (t0: number, t1: number, a: [number, number, number], b: [number, number, number], d: number, n = 9): Key[] =>
  Array.from({ length: n }, (_, i) => {
    const s = i / (n - 1), u = 1 - Math.pow(1 - s, 1.35);
    const d0 = d - a[2], d1 = d - b[2], dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + s * (t1 - t0), a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, d - dist, 0, "l"] as Key;
  });
// homografia: o retângulo w × h (origem no canto) vai para o quadrilátero q = [sup. esq., sup. dir., inf. dir., inf. esq.]
const homografia = (w: number, h: number, q: V2[]): string => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den, hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
};
// o cenário seguinte em miniatura (1536 × 1024 escalado), com o que estiver «dentro» desenhado em px da pintura
const Porta: React.FC<{ w: number; h: number; bg: string; filtro?: string; dentro?: React.ReactNode }> = ({ w, h, bg, filtro, dentro }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
      {dentro}
    </div>
  </div>
);
// recorte desenhado em px de uma pintura: centro (cx, cy) (ou o pé, com base), largura w
const Peca: React.FC<{ src: string; cx: number; cy: number; w: number; rot?: number; base?: boolean; o?: number }> = ({ src, cx, cy, w, rot = 0, base, o = 1 }) => {
  const h = w / asp(src);
  return <Img src={staticFile(`${DIR}${src}.png`)} maxRetries={10} style={{ position: "absolute", left: cx - w / 2, top: base ? cy - h : cy - h / 2, width: w, height: h,
    transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: base ? "50% 100%" : "50% 50%", opacity: o }} />;
};
const Mao: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #5a3a2a, #2a1810 70%)", border: `${w * 0.06}px solid #1a0e08` }} />;

// ---------------------------------------------------------------------------------------------------------------------
// tempo (absoluto no filme, palavras-filme.json)
// ---------------------------------------------------------------------------------------------------------------------
const A = 360.51, T1 = 364.4, T2 = 374.85, T3A = 380.4, T3 = 383.0, T4 = 385.62, T5 = 432.7, T6 = 434.95, FIM = 436.19;
const HIT = { vivo: 378.724, holandeses: 385.957, oceano: 393.992, media: 408.679, remo: 431.98 };

// ---------------------------------------------------------------------------------------------------------------------
// A · a mesa do arquivo (A → T1): ninguém 0,3 s; o delegado entra pela direita atrás da mesa com a pasta aberta virada para
// nós; na foto presa à pasta (a margem à noite com a balsa) a caneta vermelha circula a balsa em «otra cosa»; mergulho.
// ---------------------------------------------------------------------------------------------------------------------
const DS_MESA = [40, 33.61, 11.86, 8.33, 6.0];
const mesa = (): Layer[] => nitido(BGP("prof/cen-archivo-mesa", DS_MESA));
const MA = "c7-marshal-abre", MA_D = 18, MA_HW = (430 * PX * MA_D) / F; // 430 px da pintura de altura, atrás da mesa
const MA_P: V2 = Wp(905, 600, MA_D);                                    // pés (escondidos pela mesa, fatia p2)
const maPt = (fx: number, fy: number): V2 => pt(MA, MA_P[0], fx, fy, MA_HW, MA_P[1]);
const maAnda = (t: number) => (1 - outC(lin(t, 360.82, 361.6))) * 1800;
const maBob = (t: number) => -passo(t, 360.82, 361.6, 12) + Math.sin(t * 2.3) * 3 * (1 - lin(t, 362.45, 362.85));
const maMv = (d: number) => (t: number): Mv => desl(d, maAnda(t), maBob(t));
// a página da direita da pasta (recorte 634 × 1387: x 333–541, y 533–777) coberta por uma página nossa, com a foto presa
const PAG_C = maPt(437 / 634, 655 / 1387), PAG_W = (208 / 1387) * MA_HW, PAG_H = (244 / 1387) * MA_HW, PAG_D = MA_D - 0.03;
const PU = 1000, PV = 1173; // unidades da página
const FOTO_C: V2 = [PAG_C[0], PAG_C[1] + (338.5 / PV - 0.5) * PAG_H], FOTO_D = MA_D - 0.05, FOTO_HW = (507 / PV) * PAG_H;
const FOTO_HP = (FOTO_HW * F) / FOTO_D;
// a balsa na margem: na foto e no plano seguinte, no mesmo ponto da pintura
const RAFT_D = 12.8, RAFT_PX: V2 = [960, 630], RAFT_WPX = 170; // mais para dentro (a câmera chega nela sem mostrar a borda das fatias) e
// na fatia da água da frente (d 12,86): na de trás, a onda da frente a cobria assim que a câmera andava
const RAFT: V2 = Wp(RAFT_PX[0], RAFT_PX[1], RAFT_D), RAFT_HW = ((RAFT_WPX / 1.592) * PX * RAFT_D) / F;
const Pagina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), hl = lin(NOW, 362.05, 362.4);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PU, height: PV, transform: `scale(${w / PU})`, transformOrigin: "0 0",
        background: "linear-gradient(175deg, #fbf8ef, #efe8d6)", boxShadow: "inset 0 0 30px rgba(120,90,40,.25)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700,
          fontSize: 58, color: "#3a3228", letterSpacing: 4 }}>FBI · 1962</div>
        {[660, 735, 810, 885, 960, 1035, 1100].map((v, i) => (
          <div key={i} style={{ position: "absolute", left: 90, top: v, width: [780, 700, 820, 640, 760, 560, 700][i], height: 26, borderRadius: 13, background: "rgba(90,80,70,.35)" }} />
        ))}
        <div style={{ position: "absolute", left: 80, top: 722, width: 720 * hl, height: 52, background: "rgba(255,214,60,.6)", borderRadius: 8 }} />
      </div>
    </div>
  );
};
// a foto presa (margem à noite + a balsa); a caneta circula a balsa e some no mergulho
const DentroFoto: React.FC = () => {
  const NOW = useNow(), p = lin(NOW, 362.4, 362.85), o = 1 - lin(NOW, 363.0, 363.45);
  return (
    <>
      <Peca src="balsa" cx={RAFT_PX[0]} cy={RAFT_PX[1]} w={RAFT_WPX} />
      {o > 0 && p > 0 ? (
        <svg viewBox="0 0 1536 1024" style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, opacity: o }}>
          <ellipse cx={RAFT_PX[0]} cy={RAFT_PX[1] - 4} rx={190} ry={125} fill="none" stroke="#e0261e" strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`}
            transform={`rotate(-8 ${RAFT_PX[0]} ${RAFT_PX[1]})`} />
        </svg>) : null}
    </>
  );
};
const FotoClip: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.07, bottom: -h * 0.16, background: "#f7f2e6", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
    <Porta w={w} h={h} bg="cen-orilla-noche" dentro={<DentroFoto />} />
    <svg viewBox="0 0 30 80" style={{ position: "absolute", left: w * 0.1, top: -h * 0.2, width: w * 0.09, height: h * 0.42, overflow: "visible" }}>
      <path d="M8 70 L8 14 A7 7 0 0 1 22 14 L22 62 A4 4 0 0 1 14 62 L14 20" fill="none" stroke="#9aa4ad" strokeWidth={3.2} strokeLinecap="round" />
    </svg>
  </div>
);
const marshal: Layer = { ...Pg(MA, MA_P[0], MA_P[1], MA_D, MA_HW, { life: 0, shadow: false }), mv: maMv(MA_D) };
const pagina: Layer = H((w, h) => <Pagina w={w} h={h} />, PAG_C[0], PAG_C[1], PAG_D, PAG_W, PAG_H, { mv: maMv(PAG_D) });
const fotoPasta: Layer = portalL((w, h) => <FotoClip w={w} h={h} />, FOTO_C[0], FOTO_C[1], FOTO_D, FOTO_HP, { mv: maMv(FOTO_D) });
const MA_VIEW = maPt(0.55, 0.37);
// a página de perto (foto com ≈ 300 px de altura, a linha marcada embaixo) para a caneta circular a balsa em «otra cosa»
const PAG_VIEW: V2 = [PAG_C[0], PAG_C[1] + (430 / PV - 0.5) * PAG_H], PAG_Z = FOTO_D - (FOTO_HW * F) / 300;
const CAM1: Key[] = [
  K(A, [0, 0], 0, 0), K(360.85, [0, 0], 0.15, 0, "l"), K(361.5, MA_VIEW, 7.4, 0, "io"), K(361.98, [MA_VIEW[0] + 6, MA_VIEW[1] - 3], 7.6, 0, "l"),
  K(362.4, PAG_VIEW, PAG_Z, 0, "io"), K(362.95, [PAG_VIEW[0] + 3, PAG_VIEW[1] - 6], PAG_Z + 0.12, 0, "l"),
  ...mergulho(362.95, T1, [PAG_VIEW[0] + 3, PAG_VIEW[1] - 6], PAG_Z + 0.12, FOTO_C, FOTO_D, FOTO_HP).slice(1),
];
const sMesa: Shot = { a: A, b: T1, fade: 0, focus: MA_D, layers: [FONTES, ...mesa(), marshal, pagina, fotoPasta], cam: CAM1 };

// ---------------------------------------------------------------------------------------------------------------------
// B · a margem à noite (T1 → T2): a balsa boiando («Empecemos por la balsa»), afunda e some («Nunca apareció»), o farol
// da torre varre a água vazia, «¿SE HUNDIÓ?» a giz; West entra pelas pedras e conta, num balão: a faca, a balsa furada
// afundando na isla Ángel, «EL PLAN». «¿Y esa agua se puede cruzar?»: a câmera desce à água e uma onda cobre a lente.
// ---------------------------------------------------------------------------------------------------------------------
const DS_ORILLA = [40, 40, 22.92, 12.86, 9];
const afundaR = (t: number) => io(lin(t, 366.45, 367.25));
const balsaR: Layer = O("balsa", RAFT[0], RAFT[1], RAFT_D, RAFT_HW, { sharp: true, to: 367.3,
  mv: (t) => { const s = afundaR(t), e = clamp((t - T1) / 0.4); return { dy: ((Math.sin((t - T1) * 2.2) * 6 + s * 70) * F) / RAFT_D, rot: e * Math.sin((t - T1) * 1.7) * 3 + s * 10, o: 1 - s }; } });
// o farol da torre (lanterna em (397, 196) da pintura, fatia d 22,92) varrendo a água
const FAROL: V2 = Wp(397, 196, 22.85), L_FACHO = 2600, W_FACHO = 900;
const FachoFarol: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w / 2, top: 0, width: w / 2, height: h, clipPath: "polygon(0% 47%, 100% 0%, 100% 100%, 0% 53%)",
      background: "linear-gradient(90deg, rgba(240,248,255,.62), rgba(220,235,255,.22) 55%, rgba(220,235,255,0))", filter: `blur(${h * 0.025}px)` }} />
  </div>
);
const facho: Layer = H((w, h) => <FachoFarol w={w} h={h} />, FAROL[0], FAROL[1], 22.85, 2 * L_FACHO, W_FACHO, { from: 366.25, to: 369.45,
  mv: (t) => ({ rot: 31 + 9 * Math.sin((t - 366.25) * 1.15 - 0.6), o: lin(t, 366.25, 366.55) * (1 - lin(t, 369.0, 369.45)) }) });
// West NÃO pisa na margem: o filme já mostrou que ele nunca saiu e voltou para a cela. Ele conta o plano num quadro à parte,
// dentro da cela (cen-cela-1962), que aparece sobre a água; o balão sai da boca dele nesse quadro. (W_P/W_HW só ancoram a boca.)
const AC = "c7-allen-cuenta", W_D = 12.8, W_HW = 430;
const W_P: V2 = Wp(610, 738, W_D);
const W_BOCA = pt(AC, W_P[0], 0.9, 0.2, W_HW, W_P[1]);
const CI_W = 450, CI_H = 300, CI_D = 12.79, CI_MX = 0.72, CI_MY = 0.3; // quadro da cela (1,5 : 1) e a boca dele nele
const CI_C: V2 = [W_BOCA[0] - (CI_MX - 0.5) * CI_W, W_BOCA[1] - (CI_MY - 0.5) * CI_H];
const WestCela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const hp = 1.3 * 1024, wp = hp * asp(AC), mx = CI_MX * 1536, my = CI_MY * 1024; // px da pintura da cela; pés abaixo do quadro
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -h * 0.035, background: "#1b1410", borderRadius: h * 0.02, boxShadow: "0 6px 18px rgba(0,0,0,.6)" }} />
      <Porta w={w} h={h} bg="cen-cela-1962" dentro={<Peca src={AC} cx={mx - 0.9 * wp + wp / 2} cy={my + 0.8 * hp} w={wp} base />} />
      <div style={{ position: "absolute", left: h * 0.04, top: h * 0.04, fontFamily: "Baloo", fontSize: h * 0.085, lineHeight: 1.2, whiteSpace: "nowrap", ...SIGN,
        padding: `0 ${h * 0.04}px`, borderWidth: h * 0.012, letterSpacing: 2 }}>WEST, EN SU CELDA</div>
    </div>
  );
};
const west: Layer = H((w, h) => <WestCela w={w} h={h} />, CI_C[0], CI_C[1], CI_D, CI_W, CI_H, { from: 369.12, to: 373.3,
  mv: (t) => ({ s: 0.85 + 0.15 * outC(lin(t, 369.15, 369.4)), o: lin(t, 369.12, 369.3) * (1 - lin(t, 373.0, 373.25)) }) });
const GLOBO_D = 12.75, GLOBO_WW = 500, GLOBO_HW = (GLOBO_WW * 440) / 640;
const GLOBO_C: V2 = [W_BOCA[0] + 0.5 * GLOBO_WW - 10, W_BOCA[1] - 0.5 * GLOBO_HW - 70];
// o balão (640 × 440 unidades): a ilha, a balsa, a faca; em «hundirla» a faca desce e a balsa afunda com bolhas
const Globo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / 640;
  const k = NOW > 372.95 ? 1 - io(lin(NOW, 372.95, 373.2)) : pop(NOW, 369.75, 0.3);
  const fa = pop(NOW, 369.86, 0.3), giro = (1 - outC(lin(NOW, 369.86, 370.25))) * 300;
  const fd = outC(lin(NOW, 371.49, 371.62)), af = io(lin(NOW, 371.65, 372.65));
  const plano = NOW >= 372.27 ? 1 + 1.3 * (1 - outC((NOW - 372.27) / 0.12)) : 0;
  return (
    <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: "4% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 440, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <svg viewBox="0 0 640 440" style={{ position: "absolute", inset: 0, width: 640, height: 440, overflow: "visible" }}>
          <path d="M 70 12 H 590 Q 630 12 630 52 V 322 Q 630 362 590 362 H 150 L 18 436 L 96 362 H 70 Q 30 362 30 322 V 52 Q 30 12 70 12 Z" fill="#fbf8f0" stroke="#2a2018" strokeWidth={7} strokeLinejoin="round" />
        </svg>
        <div style={{ position: "absolute", left: 50, top: 32, width: 560, height: 312, borderRadius: 30, overflow: "hidden", background: "linear-gradient(#1b2a48, #3a5684 70%, #50709c)" }}>
          <div style={{ position: "absolute", left: 300, top: 120, width: 300, height: 150, background: "#17232a", borderRadius: "55% 45% 0 0 / 80% 70% 0 0" }} />
          <div style={{ position: "absolute", left: 330, top: 88, fontFamily: "Baloo", fontSize: 30, color: "#fff", WebkitTextStroke: "6px #000", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>ISLA ÁNGEL</div>
          <div style={{ position: "absolute", left: 0, top: 236, width: 560, height: 80, background: "linear-gradient(#173a5c, #0b1d30)" }} />
          <div style={{ position: "absolute", left: 40, top: 196 + 70 * af, width: 230, height: 230 / 1.592, transform: `rotate(${-4 + 16 * af}deg)`, opacity: 1 - 0.85 * af }}>
            <Img src={staticFile(`${DIR}balsa.png`)} maxRetries={10} style={{ width: "100%", height: "100%" }} />
          </div>
          <div style={{ position: "absolute", left: 0, top: 262, width: 560, height: 60, background: "linear-gradient(rgba(20,55,85,.0), rgba(14,40,64,.92) 40%, #0b1d30)" }} />
          <svg viewBox="0 0 560 312" style={{ position: "absolute", inset: 0, width: 560, height: 312 }}>
            <path d={`M 0 ${242 + Math.sin(NOW * 3) * 3} q 35 -10 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0`} fill="none" stroke="rgba(200,225,250,.7)" strokeWidth={4} />
            {Array.from({ length: 9 }, (_, i) => {
              const t0 = 371.7 + i * 0.11, u = NOW - t0; if (u < 0 || u > 0.8) return null;
              return <circle key={i} cx={120 + 60 * r01(i, 2) + Math.sin(u * 9 + i) * 6} cy={270 - u * 120} r={5 + 6 * r01(i, 3)} fill="none" stroke="rgba(220,240,255,.9)" strokeWidth={3} />;
            })}
          </svg>
          {fa > 0.01 ? (
            <div style={{ position: "absolute", left: 92, top: 26 + 96 * fd + 70 * af, width: 120, height: 120 / asp("c7-cuchillo"), transform: `scale(${fa}) rotate(${-45 + giro}deg)` }}>
              <Img src={staticFile(`${DIR}c7-cuchillo.png`)} maxRetries={10} style={{ width: "100%", height: "100%" }} />
            </div>) : null}
          {fd > 0 && af < 0.6 ? <div style={{ position: "absolute", left: 160, top: 196, fontFamily: "Baloo", fontSize: 34, color: "#fff", WebkitTextStroke: "6px #000", paintOrder: "stroke fill",
            opacity: 1 - lin(NOW, 372.0, 372.3), transform: `translateY(${-30 * lin(NOW, 371.5, 372.3)}px)` }}>¡PSSS!</div> : null}
        </div>
        {plano > 0 ? (
          <div style={{ position: "absolute", left: 360, top: 230, transform: `rotate(-9deg) scale(${plano})`, fontFamily: "Baloo", fontSize: 62, lineHeight: 1, color: "#c81e1e",
            border: "8px solid #c81e1e", borderRadius: 14, padding: "6px 18px 0", background: "rgba(255,255,255,.88)", whiteSpace: "nowrap" }}>EL PLAN</div>) : null}
      </div>
    </div>
  );
};
const globo: Layer = H((w, h) => <Globo w={w} h={h} />, GLOBO_C[0], GLOBO_C[1], GLOBO_D, GLOBO_WW, GLOBO_HW, { from: 369.7, to: 373.25 });
// a onda que cobre a lente (sobe de 374,45 até o corte, e no plano seguinte desce e revela Fort Point)
const Ola: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const c = NOW < T2 ? io(lin(NOW, 374.25, T2)) : 1 - io(lin(NOW, T2 + 0.02, 375.3));
  if (c <= 0.001) return null;
  const top = h * (1.05 - 1.4 * c);
  const pts = Array.from({ length: 41 }, (_, i) => `${(i / 40) * w},${top + Math.sin(i * 0.8 + NOW * 9) * h * 0.035 + Math.sin(i * 2.1 - NOW * 13) * h * 0.018}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      <defs><linearGradient id="c7ola" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d7f8c" /><stop offset=".3" stopColor="#1f4a5c" /><stop offset="1" stopColor="#0a2332" /></linearGradient></defs>
      <polygon points={`0,${h * 1.6} ${pts} ${w},${h * 1.6}`} fill="url(#c7ola)" />
      <polyline points={pts} fill="none" stroke="rgba(235,245,250,.95)" strokeWidth={h * 0.03} strokeLinejoin="round" />
      {Array.from({ length: 26 }, (_, i) => {
        const x = w * r01(i, 4), y = top - h * (0.02 + 0.12 * r01(i, 5)) * (0.5 + c) + Math.sin(NOW * 7 + i) * 8;
        return <circle key={i} cx={x} cy={y} r={h * (0.006 + 0.012 * r01(i, 6))} fill="rgba(235,245,250,.9)" />;
      })}
    </svg>
  );
};
const GIZ_HUNDE: V2 = [RAFT[0] + 130, RAFT[1] - 200]; // acima de onde a balsa afundou (d 20)
const seHunde: Layer = T("¿SE HUNDIÓ?", GIZ_HUNDE[0], GIZ_HUNDE[1], 20.0, 64, 368.28, { ...CHALK, fontFamily: "Baloo" }, 0.35, 369.6);
const AGUA: V2 = Wp(1150, 750, 12.86);
const W_VIEW: V2 = [(W_BOCA[0] + GLOBO_C[0]) / 2 + 20, (W_BOCA[1] + GLOBO_C[1]) / 2 + 70];
// a borda de uma fatia em d não aparece se |x| ≤ 105 d − 96 (d − z) e |y| ≤ 70 d − 54 (d − z); a da frente (d 9) é a que manda
const CAM2: Key[] = [
  K(T1, [0, 0], 0, 0),
  K(365.55, [RAFT[0] - 20, RAFT[1] - 40], 6.0, 0, "io"), K(366.35, [RAFT[0] - 12, RAFT[1] - 44], 6.3, 0, "l"),
  K(367.35, [RAFT[0] - 260, RAFT[1] - 170], 3.8, 0, "io"), K(368.95, [RAFT[0] - 235, RAFT[1] - 160], 4.0, 0, "l"),
  K(369.85, W_VIEW, 4.6, 0, "io"), K(372.8, [W_VIEW[0] + 12, W_VIEW[1] - 6], 5.0, 0, "l"),
  K(373.75, [AGUA[0] - 80, AGUA[1] - 150], 6.0, 0, "io"), K(T2, AGUA, 8.6, 0, "i"),
];
const sOrilla: Shot = { a: T1, b: T2, fade: 0, focus: (t) => (t < 369.0 ? RAFT_D : W_D),
  layers: [FONTES, ...nitido(BGP("prof/cen-orilla-noche", DS_ORILLA)), balsaR, facho, seHunde, west, globo,
    hud(CAM2, 10.4, (w, h) => <Ola w={w} h={h} />, { from: 374.4 })],
  cam: CAM2 };

// ---------------------------------------------------------------------------------------------------------------------
// C · Fort Point, dezembro de 1962 (T2 → T3): a onda desce; «DICIEMBRE DE 1962»; o preso nada até as pedras; IMPACTO em
// «vivo»: ele sobe na pedra, encharcado e tremendo; a câmera sobe até o pilar da Golden Gate («PUENTE GOLDEN GATE») e
// enquadra o homem pequeno ao pé da ponte. Cenário sem fatias, em h 1800 (folga para a câmera chegar ao nadador sem borda).
// Dividido em T3A (o impacto deixa 3% de zoom; o plano seguinte tem de casar com a foto da caixa).
// ---------------------------------------------------------------------------------------------------------------------
const FP = "c7-cen-fort-point", FP_H = 1800, FP_PX = FP_H / 1024;
const fpW = (px: number, py: number): V2 => [(px - 768) * FP_PX, (py - 512) * FP_PX];
const NN = "c7-nadador-nada", NN_D = 9.98, NN_WW = 250 * FP_PX, NN_HW = NN_WW / asp(NN);
const nadaX = (t: number) => 330 + 140 * lin(t, 376.15, 378.45);
const nadaP = (t: number): V2 => fpW(nadaX(t), 716 + Math.sin(t * 6.5) * 3);
// o nadador cortado na linha d'água (o que fica abaixo some no mar), com a espuma da braçada por cima do corte
const Nadador: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), wl = 0.63;
  const pts = Array.from({ length: 21 }, (_, i) => `${-0.08 * w + (i / 20) * 1.16 * w},${h * (wl + 0.01) + Math.sin(i * 1.3 + NOW * 9) * h * 0.025}`).join(" ");
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * wl, overflow: "hidden" }}>
        <Img src={staticFile(`${DIR}${NN}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
        <polyline points={pts} fill="none" stroke="rgba(236,242,247,.9)" strokeWidth={h * 0.05} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 12 }, (_, i) => {
          const per = 0.5 + 0.3 * r01(i, 2), u = ((NOW + r01(i, 3) * per) % per) / per, x = w * (0.08 + 0.84 * r01(i, 4));
          return <circle key={i} cx={x} cy={h * wl - Math.sin(u * Math.PI) * h * (0.12 + 0.18 * r01(i, 5))} r={h * (0.018 + 0.02 * r01(i, 6))} fill="rgba(236,242,247,.85)" opacity={1 - u} />;
        })}
      </svg>
    </div>
  );
};
const nadador: Layer = H((w, h) => <Nadador w={w} h={h} />, 0, 0, NN_D, NN_WW, NN_HW, { from: 376.1, to: 378.56,
  mv: (t) => { const p = nadaP(t), sobe = 1 - outC(lin(t, 376.1, 376.5)); return { ...desl(NN_D, p[0], p[1] + sobe * 60), rot: Math.sin(t * 6.5) * 4, o: lin(t, 376.1, 376.35) }; } });
// nas pedras: c7-nadador-rocas, pé em (555, 692) da pintura, 160 px de altura; sobe da água no impacto e treme
const NR = "c7-nadador-rocas", NR_D = 9.97, NR_HW = 160 * FP_PX;
const NR_P: V2 = fpW(555, 692);
const treme = (t: number) => (t > 378.8 ? Math.sin(t * 55) * 3 + Math.sin(t * 31) * 1.5 : 0);
const nadaRocas: Layer = { ...Pg(NR, NR_P[0], NR_P[1], NR_D, NR_HW, { life: 0.6, from: 378.5 }),
  mv: (t) => { const u = outC(lin(t, 378.5, HIT.vivo)); return { ...desl(NR_D, treme(t), (1 - u) * 170), s: 0.9 + 0.1 * u }; } };
const Borrifo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = clamp(p / 0.06) * (1 - lin(NOW, t0 + 0.25, t0 + 0.6));
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 10 }, (_, i) => {
        const r = h * (0.12 + 0.12 * r01(i, 8)) * (0.7 + 1.2 * clamp(p / 0.4));
        return <div key={i} style={{ position: "absolute", left: w * (0.1 + 0.8 * r01(i, 9)) - r, top: h * (0.8 - 0.4 * r01(i, 10)) - r - p * h * 0.5 * r01(i, 11),
          width: 2 * r, height: 2 * r, borderRadius: "50%", background: "radial-gradient(circle, rgba(235,242,248,.95), rgba(205,218,230,.55) 45%, rgba(205,218,230,0) 70%)" }} />;
      })}
    </div>
  );
};
const borrifoNR: Layer = H((w, h) => <Borrifo w={w} h={h} t0={378.5} />, NR_P[0], NR_P[1] - 60, NR_D - 0.03, 420, 300, { from: 378.5, to: 379.2 });
// gotas que pingam dele (somem antes do corte para a foto)
const Gotas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 378.9, 379.2) * (1 - lin(NOW, 382.4, 382.75));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 10 }, (_, i) => {
        const per = 0.7 + 0.5 * r01(i, 2), u = ((NOW + r01(i, 3) * per) % per) / per;
        return <div key={i} style={{ position: "absolute", left: w * (0.2 + 0.6 * r01(i, 4)), top: h * (0.2 + 0.55 * r01(i, 5)) + u * h * 0.35, width: w * 0.025, height: w * 0.04,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "rgba(170,215,250,.9)", opacity: 1 - u }} />;
      })}
    </div>
  );
};
const gotas: Layer = H((w, h) => <Gotas w={w} h={h} />, NR_P[0], NR_P[1] - 0.5 * NR_HW, NR_D - 0.02, NR_HW * 0.7, NR_HW, { from: 378.85, to: 382.8, mv: (t) => desl(NR_D - 0.02, treme(t), 0) });
const NR_FACE = pt(NR, NR_P[0], 0.426, 0.181, NR_HW, NR_P[1]);
const ROCK_C: V2 = [NR_P[0] + 20, NR_P[1] - 0.55 * NR_HW];
const nadaC = (t: number): V2 => fpW(nadaX(t) + 50, 690);
const CAM3A: Key[] = [
  K(T2, [0, 0], 0, 0), K(376.0, fpW(470, 640), 2.4, 0, "io"), K(376.8, nadaC(376.8), 4.6, 0, "io"), K(378.3, nadaC(378.3), 4.9, 0, "l"),
  K(378.78, ROCK_C, 5.8, 0, "o"), K(T3A, [ROCK_C[0] + 8, ROCK_C[1] - 5], 6.1, 0, "l"),
];
const Z3A = 10 - (10 - 6.1) / 1.03; // a câmera do plano seguinte começa com os 3% de zoom que o impacto deixou
const CAM3B: Key[] = [K(T3A, [ROCK_C[0] + 8, ROCK_C[1] - 5], Z3A, 0), K(381.5, [-40, -60], 1.0, 0, "io"), K(T3, [-36, -64], 1.05, 0, "l")];
// a placa da data presa à tela (no cenário ela saía pelo alto quando a câmera descia até o nadador)
const Placa: React.FC<{ txt: string; x: number; y: number; a: number; b: number }> = ({ txt, x, y, a, b }) => {
  const NOW = useNow(), p = clamp((NOW - a) / 0.45), o = 1 - lin(NOW, b - 0.3, b);
  return NOW < a || o <= 0 ? null : (
    <div style={{ position: "absolute", left: 140 + x, top: 110 + y, transform: "translateX(-50%)", opacity: o }}>
      <div style={{ fontFamily: "Baloo", fontSize: 40, lineHeight: 1.2, whiteSpace: "nowrap", ...SIGN, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{txt}</div>
    </div>);
};
const dic: Layer = hud(CAM3A, 7, () => <Placa txt="DICIEMBRE DE 1962" x={960} y={60} a={375.3} b={378.2} />, { from: 375.3, to: 378.2 });
const puente: Layer = (() => { const p = unproj(CAM3B, 382.2, [560, 300], 9.9);
  return { ...T("PUENTE GOLDEN GATE", p[0], p[1], 9.9, 40, 381.65, SIGN, 0.4, 382.9), mv: (t: number) => ({ o: 1 - lin(t, 382.55, 382.85) }) }; })();
const fortLayers: Layer[] = [FONTES, BG(FP, 10, FP_H), nadador, nadaRocas, borrifoNR, gotas];
const sFort1: Shot = { a: T2, b: T3A, fade: 0, hits: [HIT.vivo], focus: 10,
  layers: [...fortLayers, dic, hud(CAM3A, 2.0, (w, h) => <Ola w={w} h={h} />, { to: 375.35 })], cam: CAM3A };
const sFort2: Shot = { a: T3A, b: T3, fade: 0, focus: 10, layers: [...fortLayers, puente], cam: CAM3B };

// ---------------------------------------------------------------------------------------------------------------------
// D · de volta à mesa (T3 → T4): a câmera recua de dentro da foto (é a foto da Golden Gate na caixa do arquivo, que gira
// para o lugar e perde a cor); vai até a carta náutica, que acende e sobe até encher o quadro: é a tela do modelo.
// ---------------------------------------------------------------------------------------------------------------------
const CX_D = 8.3, CX_HP = 124, CX_C: V2 = Wp(118, 548, CX_D);   // a foto em pé na caixa (fatia p3), girada −11°
const KF = (CX_HP * CX_D) / F / FP_H;                           // mundo do plano C → mundo da mesa dentro da foto
const C3 = camAt(CAM3B, T3);
const S4_INI: [number, number, number] = [CX_C[0] + KF * C3[1], CX_C[1] + KF * C3[2], CX_D - KF * (10 - C3[3])];
const fotoGira = (t: number) => io(lin(t, 383.3, 383.95));
const FotoCaixa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), g = io(lin(NOW, 383.2, 383.95));
  const k = h / 1024, nw = 160 * k * asp(NR); // o preso nas pedras, parado como estava no corte
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -h * 0.07, background: "#f2ede0", boxShadow: "0 3px 8px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", inset: 0, filter: g > 0.01 ? `grayscale(${g}) sepia(${0.35 * g}) contrast(${1 + 0.08 * g})` : undefined }}>
        <Porta w={w} h={h} bg={FP} dentro={<Img src={staticFile(`${DIR}${NR}.png`)} maxRetries={10} style={{ position: "absolute", left: 555 - (nw / k) / 2, top: 692 - 160, width: nw / k, height: 160 }} />} />
      </div>
    </div>
  );
};
const fotoCaixa: Layer = portalL((w, h) => <FotoCaixa w={w} h={h} />, CX_C[0], CX_C[1], CX_D, CX_HP, { mv: (t) => ({ rot: -11 * fotoGira(t) }) });
// a carta náutica pintada (cantos em px da pintura e a fatia de cada um) e a tela do mapa que sobe dela
const CARTA_Q: [number, number, number][] = [[500, 620, 11.86], [1462, 535, 11.86], [1590, 812, 8.33], [745, 910, 8.33]];
const CARTA_W = CARTA_Q.map(([px, py, d]) => ({ w: Wp(px, py, d), d }));
const TELA: V2[] = [[0, 0], [1920, 0], [1920, 1080], [0, 1080]];
// u = 0: o mapa deitado na carta; u = 1: o mapa enche a tela. o = opacidade; scan = a faixa de luz que acende o mapa
const MapaMesa: React.FC<{ cam: Key[]; u: (t: number) => number; o: (t: number) => number; scan?: [number, number] }> = ({ cam, u, o, scan }) => {
  const NOW = useNow(), uu = u(NOW), oo = o(NOW);
  if (oo <= 0.001) return null;
  const q = CARTA_W.map((c, i) => lerp(proj(cam, NOW, c.w, c.d), TELA[i], uu));
  const sp = scan ? lin(NOW, scan[0], scan[1]) : 1;
  return (
    <div style={{ position: "absolute", left: 140, top: 110, width: 1920, height: 1080, opacity: oo }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: homografia(1920, 1080, q), overflow: "hidden" }}>
        <Mapa w={1920} h={1080} vista="quadro" />
        {sp < 1 ? <div style={{ position: "absolute", left: 0, top: 1080 * sp - 160, width: 1920, height: 220, background: "linear-gradient(rgba(120,230,255,0), rgba(160,240,255,.75) 55%, rgba(120,230,255,0))" }} /> : null}
      </div>
    </div>
  );
};
const S4_PULL: [number, number, number] = [-330, 60, 3.3];
const CHART_VIEW: V2 = [300, 220];
const CAM4: Key[] = [...voo(T3, 383.9, S4_INI, S4_PULL, CX_D), K(384.55, CHART_VIEW, 2.55, 0, "io"), K(T4, [CHART_VIEW[0] + 6, CHART_VIEW[1] - 4], 2.75, 0, "l")];
// sem o delegado aqui: atrás da mesa, com a câmera baixa na caixa, a cabeça dele ficava cortada no alto do quadro
const sCaixa: Shot = { a: T3, b: T4, fade: 0, focus: 10,
  layers: [FONTES, ...mesa(), fotoCaixa,
    hud(CAM4, 4.5, () => <MapaMesa cam={CAM4} u={(t) => io(lin(t, 384.6, T4))} o={(t) => lin(t, 384.1, 384.45)} scan={[384.12, 384.62]} />, { from: 384.1 })],
  cam: CAM4 };

// ---------------------------------------------------------------------------------------------------------------------
// E · o modelo de marés de Delft (T4 → T6). Mapa em coordenadas do quadro (1920 × 1080 com a câmera em [0, 0]; o mapa
// vai de −480 a 2400 e de −270 a 1350 para a câmera andar). Geografia simplificada da baía a partir de latitude e longitude:
// oceano à esquerda, Golden Gate no estreito, Alcatraz no meio, a isla Ángel ao norte, Horseshoe Bay junto à ponte.
// ---------------------------------------------------------------------------------------------------------------------
const TERRA = [
  "M -480 -270 L 960 -270 L 930 -100 L 880 40 L 840 110 L 790 150 L 745 140 L 700 190 L 650 170 L 600 200 L 585 268 L 612 350 L 640 430 L 672 470 L 668 505 L 650 525 L 626 558 L 560 585 L 470 610 L 380 628 L 281 639 L 240 580 L 206 501 L 120 400 L 0 300 L -480 250 Z",
  "M 1500 -270 L 2400 -270 L 2400 1350 L 1900 1350 L 1860 1000 L 1850 780 L 1855 480 L 1800 300 L 1780 170 L 1700 60 L 1600 -40 Z",
  "M 411 1350 L 411 960 L 446 890 L 500 800 L 570 740 L 638 687 L 700 700 L 790 730 L 891 734 L 980 712 L 1063 700 L 1110 705 L 1180 760 L 1221 821 L 1248 950 L 1290 1350 Z",
  "M 862 230 L 880 175 L 930 138 L 990 140 L 1045 180 L 1058 250 L 1030 310 L 970 345 L 905 335 L 868 290 Z",
  "M 1350 545 L 1392 548 L 1398 612 L 1352 615 Z",
  "M 1405 672 L 1450 668 L 1458 705 L 1410 712 Z",
];
const ALC: V2 = [1008, 547];
const HORAS = ["22:00", "22:30", "23:00", "23:30", "01:00", "01:30", "02:00"];
const SOLTA = [388.55, 388.86, 389.17, 389.48, 389.84, 390.15, 390.46];
const FILA = (i: number): V2 => [820 + 62 * i, 607];
// as vermelhas param à vista, já no oceano (a câmera do impacto «océano» as enquadra)
const rotaR = (i: number): V2[] => { const k = i - 1; return [FILA(i), [790, 620 + 13 * k], [700, 627 + 12 * k], [636, 630 + 10 * k], [540, 636 + 10 * k], [420, 650 + 12 * k], [280, 680 + 20 * k], [110, 690 + 45 * k]]; };
const rotaO = (i: number): V2[] => { const k = i - 5; return [FILA(i), [1120, 640 + 14 * k], [1240, 592 + 14 * k], [1380, 505 + 14 * k], [1520, 440 + 14 * k], [1650, 402 + 14 * k]]; };
const ROTA_V: V2[] = [FILA(3), [960, 588], [880, 565], [800, 550], [730, 532], [692, 514], [664, 500]];
const PLANO_A: V2[] = [ALC, [996, 470], [978, 405], [964, 352]];
const REMO_P: V2 = [942, 368];
const ESTREITO: V2[] = [[1300, 560], [1100, 600], [1008, 600], [880, 612], [760, 622], [640, 628], [520, 634], [380, 660], [220, 710], [40, 780], [-200, 860]];
const compr = (p: V2[]) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; };
const ponto = (p: V2[], u: number): V2 => {
  const L = compr(p), s = clamp(u) * L[L.length - 1];
  for (let i = 1; i < p.length; i++) if (s <= L[i] || i === p.length - 1) { const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return lerp(p[i - 1], p[i], clamp(k)); }
  return p[0];
};
const trecho = (p: V2[], u: number): V2[] => {
  const L = compr(p), s = clamp(u) * L[L.length - 1], out: V2[] = [p[0]];
  for (let i = 1; i < p.length; i++) { if (L[i] < s) out.push(p[i]); else { out.push(ponto(p, u)); break; } }
  return out;
};
const pl = (p: V2[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const pR = (i: number, t: number) => io(lin(t, 392.97 + 0.07 * i, 394.45 + 0.07 * i));
const pO = (i: number, t: number) => io(lin(t, 396.29 + 0.07 * (i - 4), 398.6 + 0.07 * (i - 4)));
const pV = (t: number) => io(lin(t, 402.67, 404.62));
const pFant = (t: number) => io(lin(t, 426.75, 429.6));       // a balsa verde de novo, para mostrar o que cai
const T_CAI = 428.21;
const DROP = ponto(ROTA_V, pFant(T_CAI));
const DERIVA: V2[] = [DROP, [DROP[0] + 15, DROP[1] - 55], [896, 440], [924, 396], REMO_P];
const pD = (t: number) => io(lin(t, 428.93, 430.84));
const COR = { base: "#e8f0f6", r: "#ff4d4d", o: "#ffa53a", v: "#3dff8a", d: "#ffd84a" };
const grupo = (i: number) => (i < 3 ? "r" : i === 3 ? "v" : "o") as "r" | "o" | "v";
const emFoco = (t: number) => (t < 391.07 ? null : t < 394.74 ? "r" : t < 399.52 ? "o" : "v");
// fluxo da maré no estreito: + = vazante (para o oceano), − = enchente; integral da velocidade
const fluxo = (t: number) => {
  const tr: [number, number][] = [[386.0, 1], [394.74, -1], [399.52, 1], [426.63, -0.6]];
  let s = 0;
  for (let i = 0; i < tr.length; i++) { const a = tr[i][0], b = i + 1 < tr.length ? tr[i + 1][0] : Infinity; if (t <= a) break; s += (Math.min(t, b) - a) * tr[i][1]; }
  return s;
};
// a câmera do mapa (quando ele está no mundo): um rótulo que cairia na faixa da legenda (860–1000) apaga enquanto estiver lá
const MapaCam = React.createContext<Key[] | null>(null);
const naFaixa = (cam: Key[] | null, t: number, x: number, y: number, meia: number) => {
  if (!cam) return 1;
  const c = camAt(cam, t), sy = proj(cam, t, [x - 960, y - 540], 10)[1], m = (meia * F) / (10 - c[3]);
  return 1 - clamp((Math.min(sy + m, 1000) - Math.max(sy - m, 860) + 20) / 20);
};
const Texto: React.FC<{ x: number; y: number; txt: string; size: number; cor?: string; o?: number; k?: number; anchor?: "start" | "middle" | "end" }> = ({ x, y, txt, size, cor = "#fff", o = 1, k = 1, anchor = "middle" }) => {
  const cam = React.useContext(MapaCam), oo = o * naFaixa(cam, useNow(), x, y, size * 0.6 * k);
  return oo <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={oo}>
      <text x={0} y={0} textAnchor={anchor} dominantBaseline="middle" fontFamily="Baloo" fontSize={size} fill={cor} stroke="#061018" strokeWidth={size * 0.2} paintOrder="stroke fill" strokeLinejoin="round">{txt}</text>
    </g>
  );
};
const Balsinha: React.FC<{ p: V2; cor: string; o: number; k: number; hora?: string; remos?: number }> = ({ p, cor, o, k, hora, remos }) => (
  <g transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${k})`} opacity={o}>
    <circle cx={0} cy={0} r={30} fill={cor} opacity={0.22} />
    {remos !== undefined ? <g stroke="#3a2410" strokeWidth={4} strokeLinecap="round">
      <line x1={-18} y1={4} x2={-18 - 16 * Math.cos(remos)} y2={4 + 14 * Math.sin(remos)} /><line x1={18} y1={4} x2={18 + 16 * Math.cos(remos)} y2={4 + 14 * Math.sin(remos)} /></g> : null}
    <rect x={-20} y={-6} width={40} height={18} rx={9} fill={cor} stroke="#061018" strokeWidth={3} />
    {[-10, 0, 10].map((dx) => <circle key={dx} cx={dx} cy={-6} r={5.5} fill="#fff" stroke="#061018" strokeWidth={2} />)}
    {hora ? <text x={0} y={-24} textAnchor="middle" fontFamily="Baloo" fontSize={16} fill="#fff" stroke="#061018" strokeWidth={4} paintOrder="stroke fill">{hora}</text> : null}
  </g>
);
const Mapa: React.FC<{ w: number; h: number; vista: "mundo" | "quadro" }> = ({ w, h, vista }) => {
  const NOW = useNow(), foco = emFoco(NOW);
  const vb = vista === "mundo" ? "-480 -270 2880 1620" : "0 0 1920 1080";
  const balsas = HORAS.map((hora, i) => {
    if (NOW < SOLTA[i]) return null;
    const g = grupo(i), hop = outC(lin(NOW, SOLTA[i], SOLTA[i] + 0.3));
    let p: V2 = lerp(ALC, FILA(i), hop); p = [p[0], p[1] - 40 * Math.sin(Math.PI * hop)];
    if (g === "r") p = ponto(rotaR(i), pR(i, NOW)); else if (g === "o") p = ponto(rotaO(i), pO(i, NOW)); else p = ponto(ROTA_V, pV(NOW));
    if (hop < 1) { const q = lerp(ALC, FILA(i), hop); p = [q[0], q[1] - 40 * Math.sin(Math.PI * hop)]; }
    const cor = g === "r" && NOW >= 391.07 ? COR.r : g === "o" && NOW >= 394.74 ? COR.o : g === "v" && NOW >= 399.52 ? COR.v : COR.base;
    const o = foco === null || foco === g ? 1 : g === "v" || NOW < 399.52 ? 0.4 : 0.28;
    const k = pop(NOW, SOLTA[i], 0.3) * (foco === g ? 1.2 : 1) * (g === "v" && NOW >= 399.52 ? 1.15 : 1);
    const remos = g === "v" && NOW >= 402.67 && NOW < 404.7 ? 0.5 + 0.6 * Math.sin(NOW * 14) : undefined;
    return <Balsinha key={i} p={p} cor={cor} o={o} k={k} hora={hora} remos={remos} />;
  });
  const rastros = HORAS.map((_, i) => {
    const g = grupo(i);
    if (g === "r" && NOW >= 392.97) return <polyline key={i} points={pl(trecho(rotaR(i), pR(i, NOW)))} fill="none" stroke={COR.r} strokeWidth={4} strokeDasharray="10 7" opacity={0.75} />;
    if (g === "o" && NOW >= 396.29) return <polyline key={i} points={pl(trecho(rotaO(i), pO(i, NOW)))} fill="none" stroke={COR.o} strokeWidth={4} strokeDasharray="10 7" opacity={0.75} />;
    if (g === "v" && NOW >= 402.67) return (<g key={i}>
      <polyline points={pl(trecho(ROTA_V, pV(NOW)))} fill="none" stroke={COR.v} strokeWidth={16} opacity={0.18 + 0.3 * lin(NOW, 434.43, 434.7)} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pl(trecho(ROTA_V, pV(NOW)))} fill="none" stroke={COR.v} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>);
    return null;
  });
  const fx = fluxo(NOW), fo = 0.32 * lin(NOW, 386.4, 387.2) * (1 - lin(NOW, 431.8, 432.4));
  const amanhece = io(lin(NOW, 397.9, 398.8)) * (1 - lin(NOW, 399.5, 400.2)), sol = io(lin(NOW, 398.0, 398.9));
  const escurece = 0.72 * (lin(NOW, 411.55, 411.95) - lin(NOW, 426.5, 426.85));
  const anel = NOW > 406.7 && NOW < 408.7 ? (NOW * 1.4) % 1 : -1;
  const ponte = lin(NOW, 407.6, 407.9) * (1 - lin(NOW, 408.6, 409.0));
  const plano = lin(NOW, 405.25, 405.7);
  const selo = NOW >= HIT.media ? 1 + 1.3 * (1 - outC((NOW - HIT.media) / 0.12)) + 0.06 * Math.sin(clamp((NOW - 409.43) / 0.16) * Math.PI) : 0;
  const seloO = 1 - lin(NOW, 411.3, 411.7);
  const fant = NOW >= 426.68 && NOW < 429.9 ? ponto(ROTA_V, pFant(NOW)) : null;
  const deriva = NOW >= T_CAI ? ponto(DERIVA, pD(NOW)) : null;
  const remo = NOW >= HIT.remo ? pop(NOW, HIT.remo, 0.3) : 0;
  const cuadra = lin(NOW, 434.43, 434.7);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
    <svg viewBox={vb} style={{ width: w, height: h, display: "block" }}>
      <defs>
        <radialGradient id={`c7agua-${vista}`} cx="50%" cy="50%" r="70%"><stop offset="0" stopColor="#14385a" /><stop offset="1" stopColor="#081a2c" /></radialGradient>
        <linearGradient id={`c7aman-${vista}`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="rgba(255,165,80,.55)" /><stop offset=".55" stopColor="rgba(255,165,80,.12)" /><stop offset="1" stopColor="rgba(255,165,80,0)" /></linearGradient>
      </defs>
      <rect x={-480} y={-270} width={2880} height={1620} fill={`url(#c7agua-${vista})`} />
      {Array.from({ length: 25 }, (_, i) => <line key={"v" + i} x1={-480 + i * 120} y1={-270} x2={-480 + i * 120} y2={1350} stroke="rgba(110,190,240,.09)" strokeWidth={2} />)}
      {Array.from({ length: 14 }, (_, i) => <line key={"h" + i} x1={-480} y1={-270 + i * 120} x2={2400} y2={-270 + i * 120} stroke="rgba(110,190,240,.09)" strokeWidth={2} />)}
      {Array.from({ length: 18 }, (_, i) => {
        const s = (((i / 18 + fx * 0.05) % 1) + 1) % 1, a = ponto(ESTREITO, s), b = ponto(ESTREITO, s + 0.025 * Math.sign(fx || 1));
        return <line key={"f" + i} x1={a[0]} y1={a[1] + 18 * (r01(i, 3) - 0.5)} x2={b[0]} y2={b[1] + 18 * (r01(i, 3) - 0.5)} stroke="rgba(170,230,255,1)" strokeWidth={3} strokeLinecap="round" opacity={fo} />;
      })}
      {TERRA.map((d, i) => <path key={i} d={d} fill="#1c2c31" stroke="#5ccfff" strokeWidth={3} strokeLinejoin="round" />)}
      <ellipse cx={ALC[0]} cy={ALC[1]} rx={22} ry={10} transform={`rotate(-25 ${ALC[0]} ${ALC[1]})`} fill="#3a4a50" stroke="#ffd84a" strokeWidth={3} />
      <line x1={626} y1={558} x2={638} y2={687} stroke="#ff7a45" strokeWidth={20} opacity={0.35 * ponte} strokeLinecap="round" />
      <line x1={626} y1={558} x2={638} y2={687} stroke="#ff6a3d" strokeWidth={8} strokeLinecap="round" />
      {[0.3, 0.7].map((u) => <rect key={u} x={626 + 12 * u - 7} y={558 + 129 * u - 4} width={14} height={8} fill="#ff6a3d" stroke="#2a0d05" strokeWidth={2} />)}
      <Texto x={330} y={210} txt="MARIN" size={34} o={0.8} />
      <Texto x={150} y={820} txt="OCÉANO" size={36} cor="#9fd8ff" o={0.9} />
      <Texto x={150} y={862} txt="PACÍFICO" size={36} cor="#9fd8ff" o={0.9} />
      <Texto x={800} y={810} txt="SAN FRANCISCO" size={34} o={0.8} />
      <Texto x={1580} y={560} txt="BAHÍA" size={38} cor="#9fd8ff" o={0.9} />
      <Texto x={640} y={735} txt="GOLDEN GATE" size={26} cor="#ffb08a" />
      <Texto x={960} y={100} txt="ISLA ÁNGEL" size={30} cor={plano > 0 && NOW < 408.6 ? "#ffd84a" : "#fff"} />
      <Texto x={ALC[0]} y={512} txt="ALCATRAZ" size={26} cor="#ffd84a" />
      <g transform="translate(1830 96)" opacity={0.85}>
        <circle r={38} fill="rgba(6,16,24,.6)" stroke="#5ccfff" strokeWidth={3} />
        <path d="M 0 -30 L 10 6 L 0 0 L -10 6 Z" fill={NOW > 402.67 && NOW < 405 ? COR.v : "#fff"} />
        <text x={0} y={26} textAnchor="middle" fontFamily="Baloo" fontSize={20} fill="#fff">N</text>
      </g>
      {plano > 0 ? <polyline points={pl(trecho(PLANO_A, plano))} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 10" opacity={0.85 * (1 - lin(NOW, 411.3, 411.7))} /> : null}
      {plano >= 1 && NOW < 411.7 ? <Texto x={PLANO_A[3][0]} y={PLANO_A[3][1] + 4} txt="✗" size={54} cor={COR.r} k={pop(NOW, 405.7, 0.2)} /> : null}
      {rastros}
      {balsas}
      {anel >= 0 ? <circle cx={664} cy={500} r={22 + 40 * anel} fill="none" stroke={COR.v} strokeWidth={5} opacity={1 - anel} /> : null}
      <Texto x={860} y={672} txt="ANTES DE 23:30" size={30} cor={COR.r} o={lin(NOW, 391.5, 391.7) * (1 - lin(NOW, 394.6, 395.0))} k={pop(NOW, 391.5)} />
      <Texto x={150} y={590} txt="OCÉANO ✗" size={40} cor={COR.r} o={NOW >= HIT.oceano ? 1 : 0} k={pop(NOW, HIT.oceano)} />
      <Texto x={1170} y={690} txt="DE MADRUGADA" size={30} cor={COR.o} o={lin(NOW, 395.2, 395.4) * (1 - lin(NOW, 399.4, 399.8))} k={pop(NOW, 395.2)} />
      <rect x={-480} y={-270} width={2880} height={1620} fill={`url(#c7aman-${vista})`} opacity={amanhece} />
      {sol > 0 ? <g opacity={1 - lin(NOW, 399.5, 400.2)}>
        <circle cx={1690} cy={340 - 50 * sol} r={34} fill="#ffcf5a" stroke="#7a3a08" strokeWidth={4} />
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={1690 + Math.cos(a) * 44} y1={340 - 50 * sol + Math.sin(a) * 44} x2={1690 + Math.cos(a) * 60} y2={340 - 50 * sol + Math.sin(a) * 60} stroke="#ffcf5a" strokeWidth={5} strokeLinecap="round" />; })}
        <Texto x={1640} y={480} txt="AMANECER ✗" size={32} cor={COR.o} o={NOW >= 398.76 ? 1 : 0} k={pop(NOW, 398.76)} />
      </g> : null}
      <Texto x={1008} y={652} txt="23:30 – 24:00" size={34} cor={COR.v} o={lin(NOW, 400.8, 401.0) * (1 - lin(NOW, 411.3, 411.7))} k={pop(NOW, 400.8)} />
      {NOW > 403.0 && NOW < 405.2 ? (() => { const p = ponto(ROTA_V, pV(NOW)); const o = lin(NOW, 403.0, 403.2) * (1 - lin(NOW, 404.9, 405.2));
        return <g opacity={o}><line x1={p[0]} y1={p[1] - 30} x2={p[0]} y2={p[1] - 92} stroke={COR.v} strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${p[0] - 14} ${p[1] - 80} L ${p[0]} ${p[1] - 100} L ${p[0] + 14} ${p[1] - 80}`} fill="none" stroke={COR.v} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <Texto x={p[0] + 16} y={p[1] - 118} txt="AL NORTE" size={28} cor={COR.v} /></g>; })() : null}
      <Texto x={520} y={452} txt="TIERRA ✓" size={42} cor={COR.v} o={NOW >= 404.64 ? 1 : 0} k={pop(NOW, 404.64) * (1 + 0.12 * cuadra * Math.abs(Math.sin(NOW * 6)))} />
      {selo > 0 && seloO > 0 ? (
        <g transform={`translate(790 432) rotate(-8) scale(${selo})`} opacity={seloO}>
          <rect x={-275} y={-56} width={550} height={112} rx={16} fill="rgba(255,255,255,.88)" stroke="#c81e1e" strokeWidth={10} />
          <text x={0} y={6} textAnchor="middle" dominantBaseline="middle" fontFamily="Baloo" fontSize={72} fill="#c81e1e">MEDIA HORA</text>
        </g>) : null}
      {fant ? <Balsinha p={fant} cor={COR.v} o={lin(NOW, 426.68, 426.85) * (1 - lin(NOW, 429.5, 429.9))} k={pop(NOW, 426.68, 0.3) * 1.15} /> : null}
      {NOW >= T_CAI ? <polyline points={pl(trecho(DERIVA, pD(NOW)))} fill="none" stroke={cuadra > 0 ? COR.v : COR.d} strokeWidth={4 + 3 * cuadra} strokeDasharray="4 8" strokeLinecap="round" /> : null}
      {NOW >= T_CAI && NOW < T_CAI + 0.6 ? <circle cx={DROP[0]} cy={DROP[1]} r={10 + 50 * lin(NOW, T_CAI, T_CAI + 0.6)} fill="none" stroke={COR.d} strokeWidth={4} opacity={1 - lin(NOW, T_CAI, T_CAI + 0.6)} /> : null}
      {deriva && NOW < HIT.remo + 0.2 ? <circle cx={deriva[0]} cy={deriva[1]} r={9} fill={COR.d} stroke="#061018" strokeWidth={3} /> : null}
      {remo > 0 ? <g>
        {NOW < HIT.remo + 0.6 ? <circle cx={REMO_P[0]} cy={REMO_P[1]} r={20 + 70 * lin(NOW, HIT.remo, HIT.remo + 0.6)} fill="none" stroke={COR.d} strokeWidth={5} opacity={1 - lin(NOW, HIT.remo, HIT.remo + 0.6)} /> : null}
        <Texto x={REMO_P[0] + 70} y={REMO_P[1] + 52} txt="REMO" size={34} cor={COR.d} k={remo} />
      </g> : null}
      <rect x={-480} y={-270} width={2880} height={1620} fill="#02060c" opacity={escurece} />
    </svg>
    {remo > 0 ? (() => { // o remo é <Img> (o <image> do SVG não espera carregar no render)
      const k = vista === "mundo" ? w / 2880 : w / 1920, o0 = vista === "mundo" ? 480 : 0, o1 = vista === "mundo" ? 270 : 0, rw = 110 * k, rh = rw / asp("c7-remo");
      return <Img src={staticFile(`${DIR}c7-remo.png`)} maxRetries={10} style={{ position: "absolute", left: (REMO_P[0] + o0) * k - rw / 2, top: (REMO_P[1] + o1) * k - rh / 2,
        width: rw, height: rh, transform: `rotate(-20deg) scale(${remo})` }} />; })() : null}
    </div>
  );
};
const mapa = (cam: Key[]): Layer => H((w, h) => <MapaCam.Provider value={cam}><Mapa w={w} h={h} vista="mundo" /></MapaCam.Provider>, 0, 0, 10, 2880, 1620, { sharp: true });
// o painel do modelo (preso à tela, canto de cima à esquerda): título, a noite e o relógio da simulação
const relogio = (t: number): [string, string] => {
  if (t < SOLTA[0]) return ["20:00", COR.base];
  if (t < 390.9) { let i = 0; for (let k = 0; k < SOLTA.length; k++) if (t >= SOLTA[k]) i = k; return [HORAS[i], COR.base]; }
  if (t < 394.74) return ["ANTES DE 23:30", COR.r];
  if (t < 398.76) return ["DE MADRUGADA", COR.o];
  if (t < 399.52) return ["06:00 · AMANECER", COR.o];
  return ["23:30 – 24:00", COR.v];
};
const Painel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 386.4, 386.8) * (1 - lin(NOW, 411.2, 411.5)) + lin(NOW, 427.0, 427.3) * (1 - lin(NOW, 432.0, 432.35));
  if (o <= 0.001) return null;
  const [rel, cor] = relogio(NOW);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 140 + 44, top: 110 + 38, padding: "12px 22px 10px", background: "rgba(4,14,24,.82)", border: "3px solid #5ccfff", borderRadius: 14, opacity: o }}>
        <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 22, color: "#7fe0ff", letterSpacing: 2 }}>SIMULACIÓN DE MAREAS · 2014</div>
        <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 19, color: "#cfe6f2", letterSpacing: 1, marginTop: 2 }}>NOCHE DEL 11 DE JUNIO DE 1962</div>
        <div style={{ fontFamily: "Baloo", fontSize: 46, lineHeight: 1.15, color: cor, marginTop: 2 }}>{rel}</div>
      </div>
    </div>
  );
};

// a régua do tempo (desenhada em px do quadro, camada em d 9): um balcão com a noite de 21:30 a 01:45
const RX0 = 260, RX1 = 1660, MINS = 255, RAIL_Y = 600, RAIL_H = 56;
const rx = (m: number) => RX0 + (m / MINS) * (RX1 - RX0);   // minutos depois de 21:30
const RG_D = 9.0, RG_K = RG_D / F;
const Regua: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const o = lin(NOW, 411.75, 412.05) * (1 - lin(NOW, 422.6, 422.9));
  if (o <= 0.001) return null;
  const sobe = 1 - outC(lin(NOW, 411.75, 412.2));
  const cinza = lin(NOW, 416.67, 416.8), janela = lin(NOW, 420.5, 420.8);
  const cai = outC(lin(NOW, 421.75, 422.43)), clic = NOW >= 422.43 ? Math.max(0, 1 - (NOW - 422.43) / 0.35) : 0;
  const marca = (m: number, txt: string, cor = "#e8f0f6") => (
    <React.Fragment key={txt}>
      <div style={{ position: "absolute", left: rx(m) - 2, top: RAIL_Y, width: 4, height: 16, background: "#5ccfff" }} />
      <div style={{ position: "absolute", left: rx(m) - 60, top: RAIL_Y + 14, width: 120, textAlign: "center", fontFamily: "Baloo", fontSize: 30, lineHeight: 1.2, color: cor,
        WebkitTextStroke: "5px #061018", paintOrder: "stroke fill" }}>{txt}</div>
    </React.Fragment>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920}) translateY(${sobe * 320}px)`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 180, top: RAIL_Y - 8, width: 1660, height: 250, background: "linear-gradient(#0d2238, #06121f)", border: "4px solid #5ccfff", borderRadius: 18,
          boxShadow: "0 0 40px rgba(92,207,255,.25)" }} />
        <div style={{ position: "absolute", left: RX0, top: RAIL_Y, width: RX1 - RX0, height: RAIL_H, background: "#1d3a55", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: RX0, top: RAIL_Y, width: rx(60) - RX0, height: RAIL_H, opacity: cinza, borderRadius: 8,
          background: "repeating-linear-gradient(45deg, #5d6670 0 10px, #3a424a 10px 20px)" }} />
        <div style={{ position: "absolute", left: rx(60), top: RAIL_Y, width: rx(255) - rx(60), height: RAIL_H, opacity: janela, borderRadius: 8,
          background: "rgba(255,216,74,.55)", boxShadow: `0 0 ${30 * janela}px rgba(255,216,74,.7)` }} />
        {marca(0, "21:30")}{marca(60, "22:30", cinza > 0 ? "#ff6a6a" : "#e8f0f6")}{marca(120, "23:30")}{marca(150, "00:00")}{marca(210, "01:00")}{marca(255, "01:45", NOW >= 418.1 ? "#ffd84a" : "#e8f0f6")}
        {[30, 90, 180, 240].map((m) => <div key={m} style={{ position: "absolute", left: rx(m) - 2, top: RAIL_Y, width: 4, height: 12, background: "rgba(92,207,255,.6)" }} />)}
        <div style={{ position: "absolute", left: 0, width: 1920, top: 770, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 30,
          color: "#9fd8ff", letterSpacing: 4, opacity: 1 - lin(NOW, 420.2, 420.35) + lin(NOW, 420.85, 421.05) }}>NOCHE DEL 11 AL 12 DE JUNIO DE 1962</div>
        {NOW >= 412.2 && NOW < 413.5 ? <div style={{ position: "absolute", left: 880, top: 250, width: 160, textAlign: "center", fontFamily: "Baloo", fontSize: 220, lineHeight: 1,
          color: "#ffd84a", WebkitTextStroke: "12px #000", paintOrder: "stroke fill", transform: `scale(${pop(NOW, 412.2, 0.3)})`, opacity: 1 - lin(NOW, 413.2, 413.5) }}>?</div> : null}
        {NOW >= 412.6 ? <div style={{ position: "absolute", left: rx(0) - 20, top: RAIL_Y - 52, whiteSpace: "nowrap", fontFamily: "Baloo", fontSize: 28, color: "#cfe6f2",
          WebkitTextStroke: "5px #061018", paintOrder: "stroke fill", transform: `scale(${pop(NOW, 412.6)})`, transformOrigin: "0 50%" }}>ÚLTIMO CONTEO</div> : null}
        {NOW >= 416.67 ? <div style={{ position: "absolute", left: rx(60) - 92, top: RAIL_Y - 4, width: 184, height: 64, display: "flex", alignItems: "center", justifyContent: "center",
          transform: `rotate(-8deg) scale(${1 + 1.3 * (1 - outC((NOW - 416.67) / 0.12))})`, mixBlendMode: "multiply" }}>
          <div style={{ fontFamily: "Baloo", fontSize: 44, lineHeight: 1, color: "#d42020", border: "6px solid #d42020", borderRadius: 10, padding: "4px 14px 0", background: "rgba(255,255,255,.85)" }}>22:30</div>
        </div> : null}
        {NOW >= 419.95 && NOW < 420.9 ? <div style={{ position: "absolute", left: 1700 - 140, top: 300, width: 280, textAlign: "center", fontFamily: "Baloo", fontSize: 50, color: "#ff5a5a",
          WebkitTextStroke: "8px #061018", paintOrder: "stroke fill", transform: `scale(${pop(NOW, 419.95)})`, opacity: 1 - lin(NOW, 420.6, 420.9) }}>NADIE</div> : null}
        {NOW >= 421.75 ? <div style={{ position: "absolute", left: rx(120), top: RAIL_Y - 100 - (1 - cai) * 420, width: rx(150) - rx(120), height: 96, borderRadius: 10,
          background: COR.v, border: "4px solid #052a14", boxShadow: `0 0 ${18 + 40 * clic}px rgba(61,255,138,${0.5 + 0.5 * clic})`, display: "flex", alignItems: "center", justifyContent: "center",
          transform: `scale(${1 + 0.12 * clic})` }}>
          <div style={{ fontFamily: "Baloo", fontSize: 30, lineHeight: 1, color: "#052a14", textAlign: "center" }}>MEDIA<br />HORA</div>
        </div> : null}
        {clic > 0 ? <div style={{ position: "absolute", left: (rx(120) + rx(150)) / 2 - 90 - 60 * (1 - clic), top: RAIL_Y - 52 - 90 - 60 * (1 - clic), width: 180 + 120 * (1 - clic),
          height: 180 + 120 * (1 - clic), borderRadius: "50%", border: "5px solid rgba(61,255,138,.9)", opacity: clic }} /> : null}
      </div>
    </div>
  );
};
const regua: Layer = H((w, h) => <Regua w={w} h={h} />, 0, 0, RG_D, 1920 * RG_K, 1080 * RG_K, { from: 411.7, to: 422.95 });
// quem está atrás do balcão (d 9,05): o agente do FBI carimba 22:30; West procura à 1:45
const fr9 = (fx: number, fy: number, d: number): V2 => [(fx - 960) * (d / F), (fy - 540) * (d / F)];
const AT_D = 9.05;
const FBI_P = fr9(653, 795, AT_D), FBI_HW = 470 * (AT_D / F);
const fbi: Layer = { ...Pg("fbi-carimba", FBI_P[0], FBI_P[1], AT_D, FBI_HW, { life: 0.4, shadow: false, from: 413.2, to: 422.95 }),
  mv: (t) => { const sobe = 1 - outC(lin(t, 413.3, 413.75)), bate = lin(t, 416.58, 416.67); return { ...desl(AT_D, 0, sobe * 420 - 24 * (1 - bate)), o: 1 - lin(t, 422.6, 422.9) }; } };
const AB = "c7-allen-busca", AB_P = fr9(1700, 800, AT_D), AB_HW = 450 * (AT_D / F);
const westBusca: Layer = { ...Pg(AB, AB_P[0], AB_P[1], AT_D, AB_HW, { life: 0.9, shadow: false, from: 416.9, to: 422.95 }),
  mv: (t) => ({ ...desl(AT_D, 0, (1 - outC(lin(t, 417.0, 417.4))) * 420), rot: t > 417.6 ? 3 * Math.sin((t - 417.6) * 2.2) : 0, o: 1 - lin(t, 422.6, 422.9) }) };

// a carta (cap. 0) volta: página 1000 × 1300, só os trechos publicados (CBS 2018), sem assinatura; «Yes we all made it / that night but barely!» marcadas
const PG_W = 1000, PG_H = 1300, U_TXT = 275, FS_TXT = 54;
const LINHAS = [
  { txt: "My name is John Anglin.", v: 205 }, { txt: "I escape from Alcatraz", v: 335 }, { txt: "in June 1962...", v: 425 },
  { txt: "I'm 83 years old", v: 565 }, { txt: "and in bad shape.", v: 655 }, { txt: "I have cancer.", v: 745 },
  { txt: "Yes we all made it", v: 885 }, { txt: "that night but barely!", v: 975 },
];
type FotoFig = { src: string; x: number; y: number; h: number; k: number };
const Foto: React.FC<{ w: number; h: number; figs: FotoFig[]; rot: number }> = ({ w, h, figs, rot }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", inset: -w * 0.05, bottom: -w * 0.13, background: "#f6f1e4", boxShadow: "0 6px 14px rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0b1426" }}>
        <Img src={staticFile(`${DIR}cen-orilla-noche.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.3, top: -h * 0.41, width: w * 1.6, height: (w * 1.6) / 1.5 }} />
        {figs.map((f, i) => {
          const s = f.k ? 1 + 0.04 * Math.max(0, Math.sin(NOW * 8 + i)) : 1, bob = Math.sin(NOW * 2.6 + i * 1.7) * h * 0.01;
          return <Img key={i} src={staticFile(`${DIR}${f.src}.png`)} maxRetries={10} style={{ position: "absolute", left: f.x * w, top: f.y * h - f.h * h + bob, height: f.h * h,
            transform: `scale(${s}) rotate(${Math.sin(NOW * 2.6 + i) * 1.5}deg)`, transformOrigin: "50% 100%" }} />;
        })}
      </div>
      <svg viewBox="0 0 30 80" style={{ position: "absolute", left: w * 0.12, top: -h * 0.16, width: w * 0.1, height: h * 0.4, overflow: "visible" }}>
        <path d="M8 70 L8 14 A7 7 0 0 1 22 14 L22 62 A4 4 0 0 1 14 62 L14 20" fill="none" stroke="#9aa4ad" strokeWidth={3.2} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const Carta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), m1 = clamp((NOW - 424.16) / 0.7), m2 = clamp((NOW - 425.7) / 0.6);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H, transform: `scale(${w / PG_W})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(175deg, #fbf9f1, #f1ecdd)", boxShadow: "0 10px 40px rgba(0,0,0,.6)" }} />
        <div style={{ position: "absolute", left: 255, top: 0, width: 3, height: PG_H, background: "rgba(220,90,90,.5)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 26,
          letterSpacing: 2, color: "#5d5448" }}>FRAGMENTOS PUBLICADOS DE LA CARTA · recibida en 2013</div>
        <div style={{ position: "absolute", left: U_TXT - 10, top: 885 - 40, width: 400 * m1, height: 54, background: "rgba(255,214,60,.6)", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: U_TXT - 10, top: 975 - 40, width: 500 * m2, height: 54, background: "rgba(255,214,60,.6)", borderRadius: 8 }} />
        {LINHAS.map((L, i) => (
          <div key={i} style={{ position: "absolute", left: U_TXT, top: L.v - 46, fontFamily: "Caveat", fontWeight: 700, fontSize: FS_TXT, lineHeight: 1, color: "#1d2a5c",
            whiteSpace: "nowrap", transform: `rotate(${-0.6 + (i % 3) * 0.4}deg)` }}>{L.txt}</div>
        ))}
        <div style={{ position: "absolute", left: 22, top: 430, width: 230, height: 165 }}>
          <Foto w={230} h={165} rot={-4} figs={[{ src: "john-balsa", x: 0.32, y: 0.95, h: 0.78, k: 1 }]} />
        </div>
        <div style={{ position: "absolute", left: 22, top: 815, width: 230, height: 165 }}>
          <Foto w={230} h={165} rot={3} figs={[{ src: "clarence-olha", x: 0.02, y: 0.95, h: 0.6, k: 0 }, { src: "john-balsa", x: 0.33, y: 0.97, h: 0.62, k: 1 },
            { src: "frank-remo", x: 0.66, y: 0.97, h: 0.82, k: 0 }]} />
        </div>
      </div>
    </div>
  );
};
const CT_D = 8.5, CT_HPX = 860; // altura da folha em px com a câmera em z = 0, centro em (900, 500) do quadro
const CT_C = fr9(900, 500, CT_D), CT_HW = CT_HPX * (CT_D / F), CT_WW = (CT_HW * PG_W) / PG_H;
const carta: Layer = H((w, h) => <Carta w={w} h={h} />, CT_C[0], CT_C[1], CT_D, CT_WW, CT_HW, { from: 422.55, to: 426.95,
  mv: (t) => { const e = 1 - outC(lin(t, 422.6, 423.05)), s = io(lin(t, 426.55, 426.92));
    return { ...desl(CT_D, e * 1500 - s * 1900, e * 120 - s * 260), rot: -2.5 + 16 * e - 20 * s }; } });
const ct = (u: number, v: number): V2 => [CT_C[0] + (u / PG_W - 0.5) * CT_WW, CT_C[1] + (v / PG_H - 0.5) * CT_HW];
const CT_ROI = ct(470, 905);

// o cientista de Delft (d 7, sem chão: os pés sempre abaixo do quadro), posto em px de tela com a câmera de um instante
const J_D = 7;
const Km = (t: number, f: V2, zoom: number, e?: Key[5]): Key => K(t, [f[0] - 960, f[1] - 540], 10 - 10 / zoom, 0, e);
const G_VIEW = fr9(600, 515, AT_D), WB_VIEW = fr9(1660, 515, AT_D);
const CAM5: Key[] = [
  Km(T4, [960, 540], 1.0), Km(386.2, [720, 560], 1.35, "o"), Km(387.75, [735, 565], 1.42, "l"),
  Km(388.55, [1008, 585], 2.2, "io"), Km(390.85, [1004, 588], 2.3, "l"),
  Km(391.55, [860, 610], 1.9, "io"), Km(392.95, [850, 612], 1.95, "l"),
  Km(393.75, [560, 640], 1.75, "io"), Km(394.15, [420, 660], 1.8, "o"), Km(394.75, [400, 665], 1.82, "l"),
  Km(395.55, [1130, 600], 1.6, "io"), Km(396.3, [1140, 598], 1.62, "l"),
  Km(397.7, [1420, 500], 1.7, "io"), Km(399.35, [1450, 480], 1.74, "l"),
  Km(400.15, [990, 585], 2.2, "io"), Km(402.6, [980, 580], 2.28, "l"),
  Km(403.6, [830, 555], 2.0, "io"), Km(404.75, [690, 515], 2.25, "io"), Km(405.3, [695, 515], 2.28, "l"),
  Km(406.1, [830, 440], 1.6, "io"), Km(407.45, [800, 460], 1.66, "l"),
  Km(408.4, [690, 505], 2.1, "io"), Km(408.85, [760, 470], 1.55, "o"), Km(409.55, [765, 468], 1.58, "l"),
  Km(410.1, [600, 520], 1.45, "io"), Km(411.45, [606, 522], 1.5, "l"),
  K(412.15, [0, -15], 0, 0, "io"), K(413.3, [0, -12], 0.25, 0, "l"),
  K(413.95, G_VIEW, 4.7, 0, "io"), K(416.55, [G_VIEW[0] + 6, G_VIEW[1] - 3], 4.85, 0, "l"), // «21:30» inteiro na borda
  K(417.55, WB_VIEW, 5.0, 0, "io"), K(420.25, [WB_VIEW[0] - 6, WB_VIEW[1] - 3], 5.15, 0, "l"),
  K(420.95, [0, 45], 0.5, 0, "io"), K(422.4, [0, 47], 0.7, 0, "l"),
  K(423.05, CT_C, CT_D - CT_D / 1.12, 0, "io"), K(424.0, CT_C, CT_D - CT_D / 1.18, 0, "l"), // a folha inteira, cabeçalho em y ≥ 60
  K(424.5, CT_ROI, 3.8, 0, "io"), K(426.45, [CT_ROI[0] + 4, CT_ROI[1] + 3], 3.9, 0, "l"),     // «I'm 83…» não encosta no alto
  Km(427.2, [930, 565], 1.9, "io"), Km(428.3, [860, 550], 2.0, "l"),
  Km(429.5, [885, 450], 2.1, "io"), Km(430.9, [935, 385], 2.4, "io"), Km(432.1, [928, 375], 2.6, "o"), Km(T5, [925, 376], 2.62, "l"),
];
// o cientista de Delft fica preso à tela (pés abaixo do quadro, à esquerda), como um apresentador: a câmera do mapa anda e
// aproxima à vontade sem arrastá-lo; entra e sai deslizando pela esquerda. pe = pés em px da tela, alt = altura em px.
const apresentador = (src: string, pe: V2, alt: number, from: number, to: number, entra: [number, number], sai?: [number, number]): Layer => ({
  ...Pg(src, 0, 0, J_D, (alt * J_D) / F, { life: 0.9, shadow: false, from, to }),
  mv: (t) => {
    const c = camAt(CAM5, t), k = (J_D - c[3]) / F;
    const X = pe[0] - 960 - (1 - outC(lin(t, entra[0], entra[1]))) * 1400 - (sai ? io(lin(t, sai[0], sai[1])) * 1400 : 0);
    return { dx: ((c[1] + X * k) * F) / J_D, dy: ((c[2] + (pe[1] - 540) * k) * F) / J_D, s: (J_D - c[3]) / J_D };
  },
});
const cient1 = apresentador("c7-cientifico-senala", [430, 1480], 1250, 385.62, 388.9, [385.66, HIT.holandeses], [388.5, 388.88]);
const cient3 = apresentador("c7-cientifico-senala", [400, 1480], 1250, 399.55, 402.95, [399.58, 399.9], [402.55, 402.92]);
const cient2 = apresentador("c7-cientifico-poquito", [430, 1470], 1250, 409.4, 411.9, [409.45, 409.75], [411.45, 411.85]);
const cient4 = apresentador("c7-cientifico-senala", [380, 1480], 1250, 428.95, 431.9, [428.98, 429.3], [431.5, 431.88]);
const foco5 = (t: number) => (t > 411.9 && t < 422.55 ? AT_D : J_D); // o mapa, a régua e a carta são nítidos; o foco só pesa nos recortes
// o veredito do capítulo, preso à tela (acima da legenda, longe do cartão): passa do plano do mapa ao da mesa sem pular
const Veredito: React.FC = () => {
  const NOW = useNow(), o = 1 - lin(NOW, 435.7, 436.05);
  const linha = (txt: string, cor: string, t0: number, y: number) => NOW < t0 ? null : (
    <div style={{ position: "absolute", left: 140, width: 1920, top: 110 + y, display: "flex", justifyContent: "center", transform: `scale(${pop(NOW, t0)})` }}>
      <div style={{ fontFamily: "Baloo", fontSize: 58, lineHeight: 1.1, color: cor, WebkitTextStroke: "10px #061018", paintOrder: "stroke fill", whiteSpace: "nowrap",
        background: "rgba(4,14,24,.78)", borderRadius: 18, padding: "4px 26px 0" }}>{txt}</div></div>);
  return o <= 0 ? null : <div style={{ width: 2200, height: 1300, position: "relative", opacity: o }}>
    {linha("¿AHOGADOS? NO LO PRUEBA", COR.r, 432.9, 690)}{linha("✓ TAMBIÉN CUADRA SI LLEGARON", COR.v, 434.43, 772)}</div>;
};
const sModelo: Shot = { a: T4, b: T5, fade: 0, hits: [HIT.holandeses, HIT.oceano, HIT.media, HIT.remo], focus: foco5,
  layers: [FONTES, mapa(CAM5), regua, fbi, westBusca, carta, cient1, cient2, cient3, cient4, hud(CAM5, 6.6, (w, h) => <Painel w={w} h={h} />)], cam: CAM5 };
// depois do último impacto (3% de zoom que o motor deixa): mesmo mapa, a câmera recua até [0, 0] e o mapa desce na mesa
const C5 = camAt(CAM5, T5), Z5 = 10 - (10 - C5[3]) / 1.032;
const CAM5B: Key[] = [K(T5, [C5[1], C5[2]], Z5, 0), Km(433.65, [880, 470], 1.7, "io"), Km(434.35, [890, 478], 1.62, "l"), Km(T6, [960, 540], 1.0, "i")];
const sModelo2: Shot = { a: T5, b: T6, fade: 0, focus: 10, layers: [FONTES, mapa(CAM5B), hud(CAM5B, 7, () => <Veredito />)], cam: CAM5B };

// ---------------------------------------------------------------------------------------------------------------------
// F · a mesa (T6 → FIM): o mapa enche a tela, desce e deita na carta náutica, e some nela; a câmera fica em [0, 0] (o
// cap. 8 abre aqui, na mesma mesa, sem ninguém).
// ---------------------------------------------------------------------------------------------------------------------
const CAM6: Key[] = [K(T6, [0, 0], 0, 0), K(FIM, [0, 0], 0, 0)];
const sFim: Shot = { a: T6, b: FIM, fade: 0, focus: 10,
  layers: [FONTES, ...mesa(), hud(CAM6, 4.5, () => <MapaMesa cam={CAM6} u={(t) => 1 - outC(lin(t, T6, 435.85))} o={(t) => 1 - lin(t, 435.75, 436.1)} />), hud(CAM6, 3, () => <Veredito />)], cam: CAM6 };

export const SHOTS: Shot[] = [sMesa, sOrilla, sFort1, sFort2, sCaixa, sModelo, sModelo2, sFim];

// prova real: o remo que ficou na prisão (FBI, domínio público); um igual apareceu junto à isla Ángel
export const CARDS: Card[] = [
  { src: "c7-remo-fbi", a: 432.05, b: 435.6, w: 540, titulo: "FOTO REAL · 1962", sub: "Remo hecho por los presos, hallado en la prisión. Uno igual apareció junto a la isla Ángel.", rot: 2.5 },
];
