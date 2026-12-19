import "./medidas";
// Capítulo 7 do ECR3 «Garbo» (409,22 → 495,35 s, «el mensaje»): o clímax. Uma câmera só, quatro lugares.
// A · o mapa: «1944»; seta fina e meio escondida para NORMANDÍA, seta grossa para CALAIS; GARBO em Londres (com a foto
//     da casa presa ao lado); o papel «HITLER»; a régua no ponto mais estreito do canal;
// B · o exército fantasma: soldados de papel em sanfona se abrem no sudeste da Inglaterra (IMPACTO «fantasma»),
//     «150.000», cartões das fotos reais um por vez, a ficha do GENERAL PATTON (IMPACTO «Patton»); mergulho na foto
//     da casa de Londres →
// C · a casa de Londres: Garbo dita ao rádio, pontos de morse correm por um fio até o mapa da parede, «+500»;
//     mergulho no mapa da parede →
// D · o mapa: o fio Londres → Madri com pontos indo e vindo; três fichas de agentes duplos (sombras, não papel) mandam a
//     mesma seta para Calais; «6 DE JUNIO», navios atravessando para a Normandia, «03:00»; mergulho na foto da casa →
// E · a casa de Londres: Garbo de fones, aflito; volta a carta do clipe «RETENIDA», «VERDAD», «TARDE»; a carta cruza a
//     lente →
// F · Madri de madrugada: a cadeira vazia, o fone sobre a mesa, «OPERADOR ALEMÁN» (IMPACTO «no contesta»); amanhece:
//     o balão do rádio com Garbo dando a bronca em Londres e o papel «MENSAJE DE GARBO (traducido)» palavra a palavra; o
//     alemão envergonhado (IMPACTO «regañando»); a folha de calendário «9» cruza a lente →
// I · o mapa: o exército de papel onde estava; o RESUMEN do mensaje do 9 de junio sai de Londres e escreve as três linhas;
//     o papel cruza a lente →
// J · a sala do alto-comando alemão (sem símbolo nenhum): o papel pousa na mesa, «SEGÚN LOS DOCUMENTOS ALEMANES
//     CAPTURADOS»; o coronel (IMPACTO «rojo»); o risco vermelho sob «maniobra de distracción»; uma mão em sombra leva o
//     papel, ao lado do cartão «HITLER»; mergulho no mapa da parede →
// K · o mapa: a divisão blindada a caminho da Normandia para (IMPACTO «detenerse»), «ALTO»; folhas de calendário voam;
//     a câmera volta a [0, 0] e só a folha do mapa fica em quadro (o capítulo 8 abre assim, sem corte).
// Hitler nunca é boneco: só a palavra num papel e uma mão em sombra. Uniforme alemão liso.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BGP, F, K, O, YELLOW, clamp, mergulho, outC } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, Retrato, portalL, Stamp, figura, nitido } from "../camadas";
import type { Fig, V2 } from "../camadas";
import { DIR, r01, asp, io, proj, unproj, esc, desl, pop, hud, Ttela, Htela, longe, FONTES, MAQ, Regua, etiqueta, Letreiro, mix, Pos, vira, DS_LON, DS_MAD, MESA_Y } from "./cap0";
import type { Ret } from "./cap0";
import { mapa, pino, mapaW } from "./mapa";
import { CartaRetenida, CR_W, CR_H } from "./cap5"; // a carta do clipe «RETENIDA» do capítulo 5 volta aqui

// ---------------------------------------------------------------------------------------------------------------------
// tempos (absolutos, palavras.json)
// ---------------------------------------------------------------------------------------------------------------------
export const C7_A = 409.22, C7_B = 495.35;
const AB = 421.1, B_END = 428.95, C_END = 432.6, D_END = 440.95, E_END = 449.05, H_END = 466.2, I_END = 477.25, J_END = 488.0, K1_END = 493.3;
export const HITS7 = { fantasma: 422.72, patton: 427.9, noContesta: 452.24, reganando: 463.24, rojo: 483.36, detenerse: 492.66 };
// escala que o impacto ainda deixa num instante (o mergulho seguinte e o plano seguinte compensam)
const resto = (t: number, h: number) => 1.03 + 0.12 * Math.exp(-(t - h) / 0.17);

// ---------------------------------------------------------------------------------------------------------------------
// utilidades
// ---------------------------------------------------------------------------------------------------------------------
const MP = "mapa-europa" as const;
const MW = (px: number, py: number): V2 => mapaW(MP, px, py);
const LON = pino(MP, "londres"), CAL = pino(MP, "calais"), NOR = pino(MP, "normandia"), MAD = pino(MP, "madrid");
const DM = 19.98, DST = 19.95;            // em cima da folha · bonecos de pé na folha
const lerp2 = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const ctrl = (A: V2, B: V2, c: number): V2 => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1; return [(A[0] + B[0]) / 2 - (dy / L) * c, (A[1] + B[1]) / 2 + (dx / L) * c]; };
const qpt = (A: V2, C: V2, B: V2, u: number): V2 => lerp2(lerp2(A, C, u), lerp2(C, B, u), u);
const some = (a: number, b: number) => (t: number) => ({ o: 1 - lin(t, a, b) });
const TXT_MAPA: React.CSSProperties = { fontFamily: "Baloo", color: "#3b2414", WebkitTextStroke: "7px rgba(246,238,215,.95)", paintOrder: "stroke fill", letterSpacing: 4 };
const ROT_BRANCO: React.CSSProperties = { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "8px #000", paintOrder: "stroke fill", letterSpacing: 2 };
const rotulo = (txt: string, cam: Key[], tc: number, s: V2, px: number, from: number, f0: number, f1: number, d = DM): Layer =>
  ({ ...Ttela(txt, cam, tc, s, d, px, from, TXT_MAPA, 0.3, f1), mv: some(f0, f1) });
// etiqueta com o fio calculado: o fim do fio cai exatamente no alvo (ponto de tela no instante tc)
const etiq = (txt: string, cam: Key[], tc: number, alvo: V2, off: V2, d: number, hpx: number, from: number, extra: Partial<Layer> = {}): Layer => {
  const c: V2 = [alvo[0] + off[0], alvo[1] + off[1]], w = hpx * (txt.length * 0.33 + 1), furo: V2 = [c[0] - w / 2 + 0.3 * hpx, c[1]];
  return etiqueta(txt, cam, tc, c, d, hpx, from, [alvo[0] - furo[0], alvo[1] - furo[1]], extra);
};
// camada SVG em coordenadas de mundo (viewBox = caixa do mundo) numa profundidade d
const SvgW: React.FC<{ w: number; h: number; vb: [number, number, number, number]; draw: (t: number) => React.ReactNode }> = ({ w, h, vb, draw }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative" }}><svg viewBox={vb.join(" ")} preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>{draw(NOW)}</svg></div>;
};
const svgL = (vb: [number, number, number, number], d: number, draw: (t: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <SvgW w={w} h={h} vb={vb} draw={draw} />, vb[0] + vb[2] / 2, vb[1] + vb[3] / 2, d, vb[2], vb[3], extra);
const caixa = (pts: V2[], pad: number): [number, number, number, number] => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return [x0, y0, Math.max(...xs) + pad - x0, Math.max(...ys) + pad - y0];
};
// seta desenhada até a fração p (curva quadrática; ponta acompanha)
const seta = (A: V2, B: V2, c: number, p: number, cor: string, esp: number, o: { dash?: number; op?: number; borda?: string } = {}) => {
  if (p <= 0.001) return null;
  const C = ctrl(A, B, c), Q0 = lerp2(A, C, p), R = qpt(A, C, B, p);
  const ang = Math.atan2(R[1] - Q0[1], R[0] - Q0[0]), s = 2.6 * esp, ca = Math.cos(ang), sa = Math.sin(ang);
  const tip: V2 = [R[0] + ca * s * 0.45, R[1] + sa * s * 0.45];
  const h1: V2 = [R[0] - ca * s * 0.55 + sa * s * 0.6, R[1] - sa * s * 0.55 - ca * s * 0.6];
  const h2: V2 = [R[0] - ca * s * 0.55 - sa * s * 0.6, R[1] - sa * s * 0.55 + ca * s * 0.6];
  const d = `M ${A[0]} ${A[1]} Q ${Q0[0]} ${Q0[1]} ${R[0]} ${R[1]}`, ponta = `M ${tip[0]} ${tip[1]} L ${h1[0]} ${h1[1]} L ${h2[0]} ${h2[1]} Z`;
  return (
    <g opacity={o.op ?? 1}>
      {o.borda ? <path d={d} fill="none" stroke={o.borda} strokeWidth={esp * 1.35} strokeLinecap="round" /> : null}
      <path d={d} fill="none" stroke={cor} strokeWidth={esp} strokeLinecap="round" strokeDasharray={o.dash ? `${o.dash} ${o.dash * 0.9}` : undefined} />
      {o.borda ? <path d={ponta} fill={o.borda} stroke={o.borda} strokeWidth={esp * 0.35} strokeLinejoin="round" /> : null}
      <path d={ponta} fill={cor} />
    </g>
  );
};
const setaL = (A: V2, B: V2, c: number, a: number, b: number, cor: string, esp: number, f0: number, f1: number, o: { dash?: number; op?: number; borda?: string } = {}): Layer =>
  svgL(caixa([A, B, ctrl(A, B, c)], esp * 4), DM, (t) => seta(A, B, c, io(lin(t, a, b)), cor, esp, { ...o, op: (o.op ?? 1) * (1 - lin(t, f0, f1)) }), { from: a - 0.01, to: f1 });
// trajeto de um papel preso à câmera: chaves [t, retângulo de tela (ou função do tempo), curva]
type RetF = Ret | ((t: number) => Ret);
const rf = (r: RetF, t: number) => (typeof r === "function" ? r(t) : r);
const Trajeto: React.FC<{ w: number; h: number; pw: number; ph: number; k: [number, RetF, ((p: number) => number)?][]; fx?: (t: number) => number; node: (t: number) => React.ReactNode }> =
  ({ w, h, pw, ph, k, fx, node }) => {
    const NOW = useNow();
    if (NOW < k[0][0] - 0.001 || NOW > k[k.length - 1][0] + 0.001) return null;
    let r = rf(k[k.length - 1][1], NOW);
    for (let i = 1; i < k.length; i++) if (NOW <= k[i][0]) { const e = k[i][2] ?? io; r = mix(rf(k[i - 1][1], NOW), rf(k[i][1], NOW), e(clamp((NOW - k[i - 1][0]) / (k[i][0] - k[i - 1][0])))); break; }
    return <div style={{ width: w, height: h, position: "relative" }}><Pos r={r} pw={pw} ph={ph} fx={fx ? fx(NOW) : 1}>{node(NOW)}</Pos></div>;
  };
// retângulo de tela de um papel de mundo (centro c, largura ww em mundo, pw unidades de desenho) visto pela câmera em t
const retDe = (cam: Key[], c: V2, d: number, ww: number, pw: number, rot = 0) => (t: number): Ret => { const p = proj(cam, t, c, d); return { x: p[0], y: p[1], u: (esc(cam, t, d) * ww) / pw, rot, sk: 0 }; };

// ---------------------------------------------------------------------------------------------------------------------
// peças desenhadas
// ---------------------------------------------------------------------------------------------------------------------
// ficha redonda de madeira (com sombra por box-shadow: drop-shadow em recorte redondo vira quadro preto no render)
const Disco: React.FC<{ w: number; h: number; children?: React.ReactNode; fundo?: string }> = ({ w, h, children, fundo }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", position: "relative", overflow: "hidden", boxShadow: `${w * 0.06}px ${w * 0.12}px ${w * 0.1}px rgba(0,0,0,.5)`,
    background: fundo ?? "radial-gradient(circle at 38% 32%, #f0dcb0, #c39660 58%, #7d5631)", border: `${w * 0.05}px solid #5a3a1c`, boxSizing: "border-box" }}>{children}</div>
);
// agente duplo de verdade: ficha com uma sombra de gente (não é papel)
const FichaSombra: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.28);
  return <div style={{ width: w, height: h, transform: `scale(${k})` }}><Disco w={w} h={h}>
    <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <circle cx={50} cy={38} r={16} fill="#17110c" /><path d="M 18 96 Q 20 60 50 58 Q 80 60 82 96 Z" fill="#17110c" />
      <path d="M 30 26 L 70 26 L 64 18 L 36 18 Z" fill="#17110c" /><rect x={24} y={25} width={52} height={5} rx={2} fill="#17110c" />
    </svg></Disco></div>;
};
const FichaGeneral: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.28);
  return <div style={{ width: w, height: h, transform: `scale(${k})` }}><Disco w={w} h={h} fundo="radial-gradient(circle at 38% 32%, #8fa070, #5b6b40 60%, #36401f)">
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#f2d77a", fontSize: h * 0.3, letterSpacing: -h * 0.02, fontFamily: "Baloo" }}>★★★</div></Disco></div>;
};
const Barco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 120 50" style={{ width: w, height: h, overflow: "visible" }}>
    <path d="M 4 26 L 116 26 L 100 46 L 16 46 Z" fill="#4c5d6e" stroke="#1f2a33" strokeWidth={3} strokeLinejoin="round" />
    <rect x={40} y={12} width={34} height={15} fill="#6b7d8e" stroke="#1f2a33" strokeWidth={3} /><rect x={50} y={2} width={9} height={11} fill="#3a4651" stroke="#1f2a33" strokeWidth={2} />
  </svg>
);
const Tanque: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 120 70" style={{ width: w, height: h, overflow: "visible" }}>
    <rect x={6} y={40} width={108} height={24} rx={12} fill="#3d3f39" stroke="#1b1c18" strokeWidth={3} />
    {[22, 42, 62, 82, 100].map((x) => <circle key={x} cx={x} cy={52} r={7} fill="#5b5d55" stroke="#1b1c18" strokeWidth={2} />)}
    <path d="M 16 40 L 104 40 L 96 28 L 24 28 Z" fill="#6d6f64" stroke="#1b1c18" strokeWidth={3} strokeLinejoin="round" />
    <path d="M 42 28 Q 44 12 62 12 Q 80 12 80 28 Z" fill="#7a7c70" stroke="#1b1c18" strokeWidth={3} /><rect x={78} y={16} width={40} height={6} rx={2} fill="#5b5d55" stroke="#1b1c18" strokeWidth={2} />
  </svg>
);
// papel com uma palavra só, preso com alfinete (o «HITLER» do mapa)
const Bilhete: React.FC<{ w: number; h: number; txt: string; from: number }> = ({ w, h, txt, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.25);
  return <div style={{ width: w, height: h, position: "relative", transform: `rotate(-4deg) scale(${k})` }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #fbf7ea, #ece2c8)", boxShadow: "0 4px 8px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.42, letterSpacing: h * 0.04, color: "#1d1813" }}>{txt}</div>
    <div style={{ position: "absolute", left: w * 0.5 - h * 0.09, top: -h * 0.06, width: h * 0.18, height: h * 0.18, borderRadius: "50%", background: "radial-gradient(circle at 35% 32%, #ffb0a0, #e0281c 40%, #8c0d08)" }} />
  </div>;
};
// régua de madeira com marcas (sem número: a distância não está na ficha)
const Regla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(#f3dfa8, #d8b46a)", border: `${h * 0.06}px solid #8a6326`, boxSizing: "border-box", boxShadow: "0 3px 6px rgba(0,0,0,.4)", opacity: 0.92 }}>
    {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ position: "absolute", left: `${4 + i * 4.6}%`, top: 0, width: Math.max(1, h * 0.05), height: h * (i % 5 === 0 ? 0.55 : 0.3), background: "#5a3d14" }} />)}
  </div>
);
// contador que sobe até o valor (fica parado depois)
const fmt = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const Contador: React.FC<{ w: number; h: number; ate: number; a: number; b: number; pre?: string; sub?: string; subDe?: number }> = ({ w, h, ate, a, b, pre = "", sub, subDe }) => {
  const NOW = useNow(); if (NOW < a) return null;
  const v = ate * outC(lin(NOW, a, b)), k = pop(NOW, a, 0.22);
  return <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
    <div style={{ ...YELLOW, fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, WebkitTextStroke: `${h * 0.05}px #000` }}>{pre}{fmt(v)}</div>
    {sub && NOW >= (subDe ?? a) ? <div style={{ ...ROT_BRANCO, fontSize: h * 0.2, lineHeight: 1.1, WebkitTextStroke: `${h * 0.035}px #000` }}>{sub}</div> : null}
  </div>;
};
// folha de calendário (bloco de 1944)
const HJ_W = 240, HJ_H = 300;
const Hoja: React.FC<{ dia: string; mes?: string; verso?: boolean }> = ({ dia, mes = "JUNIO", verso }) => (
  <div style={{ width: HJ_W, height: HJ_H, position: "relative", background: verso ? "linear-gradient(175deg,#f1ead6,#dccfae)" : "linear-gradient(175deg,#fbf7ec,#ece2c8)", overflow: "hidden", boxShadow: "0 6px 14px rgba(0,0,0,.4)" }}>
    {verso ? null : <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 62, background: "#b3261e", color: "#fbf3e2", fontFamily: "Baloo", fontSize: 44, textAlign: "center", lineHeight: "66px", letterSpacing: 4 }}>{mes}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 66, fontFamily: "Baloo", fontSize: 168, lineHeight: "176px", textAlign: "center", color: "#231a12" }}>{dia}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, fontFamily: MAQ, fontSize: 28, textAlign: "center", color: "#4a3d30", letterSpacing: 6 }}>1944</div>
    </>}
    {[0.3, 0.5, 0.7].map((x) => <div key={x} style={{ position: "absolute", left: HJ_W * x - 6, top: 6, width: 12, height: 12, borderRadius: "50%", background: verso ? "#a99c7e" : "#7a1a14" }} />)}
  </div>
);
const Reloj: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.25), r = h * 0.3;
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
    <svg viewBox="-50 -50 100 100" style={{ position: "absolute", left: w / 2 - r, top: 0, width: 2 * r, height: 2 * r, overflow: "visible" }}>
      <circle r={47} fill="#f6efdc" stroke="#2a1e14" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-1.6} y={-43} width={3.2} height={i % 3 === 0 ? 10 : 6} fill="#2a1e14" transform={`rotate(${i * 30})`} />)}
      <rect x={-2.5} y={-36} width={5} height={36} rx={2} fill="#1d1813" /><rect x={0} y={-3} width={26} height={6} rx={3} fill="#1d1813" /><circle r={4} fill="#b3261e" />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 2 * r + h * 0.04, textAlign: "center", ...YELLOW, fontFamily: "Baloo", fontSize: h * 0.3, lineHeight: 1, WebkitTextStroke: `${h * 0.03}px #000` }}>03:00</div>
  </div>;
};
// o balão do rádio: em Londres, Garbo dá a bronca apontando para o rádio da casa
const BURB_X0 = 905, BURB_Y0 = 170, BURB_RW = 560, BURB_RH = 620; // região da pintura da casa mostrada dentro do balão
// Garbo balança no balão, mas fica parado enquanto as palavras do papel se escrevem (455,6 → 461,2)
const Burbuja: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3), bh = h * 0.86, pad = w * 0.035, iw = w - 2 * pad, ih = bh - 2 * pad - h * 0.07, s = ih / BURB_RH;
  const jh = 480 * s, jw = jh * asp("c7-juan-regana"), jx = (1085 - BURB_X0) * s - jw / 2, jy = (775 - BURB_Y0) * s - jh;
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: "85% 100%" }}>
    <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
      <path d={`M ${w * 0.66} ${bh - 2} L ${w * 0.98} ${h} L ${w * 0.82} ${bh - 2} Z`} fill="#fbf6e6" stroke="#1d1813" strokeWidth={w * 0.012} strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bh, background: "#fbf6e6", border: `${w * 0.012}px solid #1d1813`, borderRadius: w * 0.07, boxSizing: "border-box", boxShadow: "0 8px 20px rgba(0,0,0,.45)" }} />
    <div style={{ position: "absolute", left: pad, top: pad, width: iw, height: ih, overflow: "hidden", borderRadius: w * 0.04, background: "#1a120c" }}>
      <Img src={staticFile(DIR + "cen-casa-londres.jpg")} maxRetries={10} style={{ position: "absolute", left: -BURB_X0 * s, top: -BURB_Y0 * s, width: 1536 * s, height: 1024 * s }} />
      <Img src={staticFile(DIR + "c7-juan-regana.png")} maxRetries={10} style={{ position: "absolute", left: jx, top: jy, width: jw, height: jh, transformOrigin: "50% 100%", transform: `rotate(${1.2 * Math.sin(NOW * 7) * (1 - lin(NOW, 455.3, 455.6) + lin(NOW, 461.2, 461.5))}deg)` }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: pad + ih + h * 0.006, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.055, color: "#1d1813", letterSpacing: 2 }}>GARBO · LONDRES</div>
  </div>;
};
// o papel da bronca, palavra a palavra (tempos da voz)
const CT_W = 680, CT_H = 560;
const CITA: [string, number][] = [["«No", 455.72], ["puedo", 455.97], ["aceptar", 456.21], ["excusas", 456.62], ["ni", 457.31], ["negligencia.", 457.43], ["Si", 458.57], ["no", 458.74], ["fuera", 458.87],
  ["por", 459.13], ["mis", 459.33], ["ideales,", 459.5], ["abandonaría", 460.28], ["este", 460.86], ["trabajo».", 461.11]];
const Cita: React.FC<{ firma: number }> = ({ firma }) => {
  const NOW = useNow();
  return <div style={{ width: CT_W, height: CT_H, position: "relative", background: "linear-gradient(172deg,#fbf7ec,#ebe1c6)", boxShadow: "0 10px 24px rgba(0,0,0,.5)" }}>
    <div style={{ position: "absolute", left: 40, top: 30, fontFamily: MAQ, fontWeight: 700, fontSize: 31, color: "#8a1f14", letterSpacing: 1 }}>MENSAJE DE GARBO</div>
    <div style={{ position: "absolute", left: 40, top: 70, fontFamily: MAQ, fontSize: 25, color: "#6a5a48" }}>(traducido)</div>
    <Regua x={40} y={108} w={600} e={2} />
    <div style={{ position: "absolute", left: 40, top: 132, width: 600, display: "flex", flexWrap: "wrap", columnGap: 18, rowGap: 6, fontFamily: MAQ, fontWeight: 700, fontSize: 41, lineHeight: "56px", color: "#1d1813" }}>
      {CITA.map(([w, t]) => <span key={w + t} style={{ opacity: NOW >= t - 0.02 ? 1 : 0 }}>{w}</span>)}
    </div>
    <div style={{ position: "absolute", right: 46, bottom: 34, fontFamily: MAQ, fontSize: 32, color: "#3a2c20", opacity: NOW >= firma ? 1 : 0 }}>— Garbo</div>
  </div>;
};
// o resumen do 9 de junio (mapa): três linhas que entram com a fala
const RS_W = 1000, RS_H = 620;
const escreve = (NOW: number, a: number, d: number) => `inset(-10% ${(1 - clamp((NOW - a) / d)) * 100}% -10% -2%)`;
const Resumen: React.FC<{ l: [number, number, number]; verso?: boolean }> = ({ l, verso }) => {
  const NOW = useNow(), linha: React.CSSProperties = { position: "absolute", left: 60, fontFamily: MAQ, fontWeight: 700, fontSize: 42, lineHeight: "52px", color: "#1d1813", whiteSpace: "nowrap" };
  return <div style={{ width: RS_W, height: RS_H, position: "relative", background: verso ? "linear-gradient(172deg,#efe6cf,#dccfae)" : "linear-gradient(172deg,#fbf7ec,#ebe1c6)", boxShadow: "0 10px 24px rgba(0,0,0,.5)" }}>
    {verso ? null : <>
      <div style={{ position: "absolute", left: 60, top: 34, fontFamily: MAQ, fontSize: 30, color: "#4a3d30" }}><b style={{ color: "#8a1f14", letterSpacing: 2 }}>RESUMEN</b> del mensaje del 9 de junio</div>
      <Regua x={60} y={84} w={880} e={2} />
      <div style={{ ...linha, top: 118, clipPath: escreve(NOW, l[0], 0.7) }}>NORMANDÍA = DISTRACCIÓN</div>
      <div style={{ ...linha, top: 226, clipPath: escreve(NOW, l[1], 0.55) }}>EL EJÉRCITO DE PATTON</div>
      <div style={{ ...linha, top: 278, clipPath: escreve(NOW, l[1] + 0.55, 0.5) }}>SIGUE EN INGLATERRA</div>
      <div style={{ ...linha, top: 386, clipPath: escreve(NOW, l[2], 0.9) }}>EL ATAQUE DECISIVO VIENE DESPUÉS</div>
      {[118, 226, 386].map((y, i) => <div key={y} style={{ position: "absolute", left: 24, top: y + 14, width: 18, height: 18, borderRadius: "50%", background: "#8a1f14", opacity: NOW >= l[i] ? 1 : 0 }} />)}
    </>}
  </div>;
};
// o papel do alto-comando: a frase recebida, com o risco vermelho sob «maniobra de distracción»
const DC_W = 1000, DC_H = 620;
const DocAlto: React.FC<{ sub?: [number, number]; verso?: boolean }> = ({ sub, verso }) => {
  const NOW = useNow(), p = sub ? lin(NOW, sub[0], sub[1]) : 0;
  return <div style={{ width: DC_W, height: DC_H, position: "relative", background: verso ? "linear-gradient(172deg,#efe6cf,#dccfae)" : "linear-gradient(172deg,#f4efe0,#e6dcc2)", boxShadow: "0 8px 20px rgba(0,0,0,.45)" }}>
    {verso ? null : <>
      <div style={{ position: "absolute", left: 60, top: 36, fontFamily: MAQ, fontWeight: 700, fontSize: 34, color: "#2a2018", letterSpacing: 2 }}>MENSAJE DEL 9 DE JUNIO</div>
      <div style={{ position: "absolute", left: 60, top: 82, fontFamily: MAQ, fontSize: 28, color: "#6a5a48" }}>(traducido)</div>
      <Regua x={60} y={126} w={880} e={2} />
      <div style={{ position: "absolute", left: 60, top: 158, fontFamily: MAQ, fontSize: 44, lineHeight: "80px", color: "#1d1813", whiteSpace: "nowrap" }}>
        <div>… una <span style={{ position: "relative" }}>maniobra de distracción{p > 0 ? <span style={{ position: "absolute", left: -4, bottom: -4, height: 10, width: `calc(${p * 100}% + 8px)`, background: "#c81e1e", borderRadius: 5 }} /> : null}</span></div>
        <div>destinada a atraer las reservas</div>
        <div>enemigas, para lanzar después un</div>
        <div>ataque decisivo en otro lugar …</div>
      </div>
    </>}
  </div>;
};
// a mão em sombra que leva o papel (silhueta escura, sem rosto, sem uniforme)
const Mano: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 400 300" style={{ width: w, height: h, overflow: "visible", filter: `blur(${w * 0.004}px)` }}>
    <path d="M -40 330 L 40 330 L 300 120 L 330 112 Q 352 104 366 92 L 392 82 Q 404 80 400 92 L 372 110 L 398 112 Q 406 118 396 124 L 360 128 Q 350 140 330 146 L 280 170 L 60 330 Z" fill="rgba(10,8,8,.88)" />
  </svg>
);
// o cartão de mesa com a palavra «HITLER»
const CartaoMesa: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.25);
  return <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: "50% 100%", position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "linear-gradient(#fbf7ec, #e2d8bd)", boxShadow: "0 4px 10px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.46, letterSpacing: h * 0.06, color: "#141110", clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>HITLER</div>
  </div>;
};

// ---------------------------------------------------------------------------------------------------------------------
// o exército fantasma: soldados de papel em sanfona, em cinco fileiras no sudeste da Inglaterra
// ---------------------------------------------------------------------------------------------------------------------
const SOL_H = 58, SOL_W = SOL_H * asp("pd-soldado"), SOL_SP = 24, SOL_N = 10;
const FILAS7 = [0, 1, 2, 3, 4].map((r) => ({ y: -262 + r * 22, x0: 190 + (r % 2) * 12, tom: 0.78 + 0.055 * r }));
const EJ_SURGE = 422.25, EJ_ABRE: [number, number] = [HITS7.fantasma, 423.3];
const Fila: React.FC<{ w: number; h: number; ww: number; tom: number; abre: [number, number]; surge: number; parada?: boolean }> = ({ w, h, ww, tom, abre, surge, parada }) => {
  const NOW = useNow(), k = w / ww, p = parada ? 1 : io(lin(NOW, abre[0], abre[1])), o = parada ? 1 : lin(NOW, surge, surge + 0.2), sw = SOL_W * k, sp = SOL_SP * k;
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}>
    {Array.from({ length: SOL_N }, (_, j) => SOL_N - 1 - j).map((i) => (
      <Img key={i} src={staticFile(DIR + "pd-soldado.png")} maxRetries={10} style={{ position: "absolute", left: i * sp * p, top: 0, width: sw, height: h, opacity: i === 0 || p > 0.02 ? 1 : 0,
        transform: `scaleX(${i === 0 ? 1 : (0.14 + 0.86 * p) * (i % 2 ? -1 : 1)})`, filter: `brightness(${tom})` }} />
    ))}
  </div>;
};
const ejercito = (o: { parada?: boolean; extra?: Partial<Layer> } = {}): Layer[] => FILAS7.map((f) => {
  const ww = (SOL_N - 1) * SOL_SP + SOL_W;
  return H((w, h) => <Fila w={w} h={h} ww={ww} tom={f.tom} abre={EJ_ABRE} surge={EJ_SURGE} parada={o.parada} />, f.x0 - SOL_W / 2 + ww / 2, f.y - SOL_H / 2, DST, ww, SOL_H, { from: o.parada ? undefined : EJ_SURGE, ...o.extra });
});

// ---------------------------------------------------------------------------------------------------------------------
// Garbo em Londres no mapa (boneco: gente de verdade) e a foto da casa presa ao lado (a porta para a casa de Londres)
// ---------------------------------------------------------------------------------------------------------------------
const GAR_P: V2 = [LON[0] - 20, LON[1] + 22], GAR_HW = 120, GAR_SRC = "c2-juan-idea";
const FOTO_LON: V2 = [LON[0] - 115, LON[1] - 45], FOTO_HP = 40; // 80 × 120 de mundo
const T_GARBO = 413.72;
const garboMapa = (o: { surge?: boolean; extra?: Partial<Layer> } = {}): Layer =>
  ({ ...Pg(GAR_SRC, GAR_P[0], GAR_P[1], DST, GAR_HW, { life: 0.5 }), ...(o.surge ? { from: T_GARBO, mv: (t: number) => ({ s: pop(t, T_GARBO, 0.3) }) } : {}), ...o.extra });
// casa de Londres: Garbo de pé junto ao rádio da estante, logo atrás da fatia do chão (p3, d 12,73, borda de cima em
// y 745 nesta coluna): pés em y 738 para os sapatos ficarem à vista (em d 19,8 a p3 cortava as canelas)
const JL_D = 13.0, JL_HW = (480 * PX * JL_D) / F, JL_P: V2 = Wp(1060, 738, JL_D);
const JC: Fig = { src: "c4-juan-dicta", x: JL_P[0], yF: JL_P[1], d: JL_D, hw: JL_HW };
const JE: Fig = { ...JC, src: "c7-juan-radio" };
const fotoLon = (f: Fig, o: { surge?: boolean; extra?: Partial<Layer> } = {}): Layer =>
  portalL((w, h) => <Retrato bg="cen-casa-londres" figs={[f]} w={w} h={h} moldura="foto" />, FOTO_LON[0], FOTO_LON[1], DM, FOTO_HP,
    { ...(o.surge ? { from: T_GARBO + 0.1, mv: (t: number) => ({ s: pop(t, T_GARBO + 0.1, 0.3), rot: -3 }) } : { mv: () => ({ rot: -3 }) }), ...o.extra });
// o mapa visto na parede da casa de Londres (portal de C para D): a folha com o exército e Garbo como estão em D
const uMapa = (w: number) => 768 + w * 0.365714, vMapa = (w: number) => 512 + w * 0.365714; // mundo (d 20) → px de cen-mapa-europa.jpg
const MapaFoto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 1024, sh = SOL_H * 0.365714, sw = sh * asp("pd-soldado"), gh = GAR_HW * 0.365714, gw = gh * asp(GAR_SRC), fh = 80 * 0.365714;
  return <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.05, background: "#f7f2e6", boxShadow: "0 6px 18px rgba(0,0,0,.45)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        <Img src={staticFile(DIR + "cen-mapa-europa.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
        {FILAS7.flatMap((f) => Array.from({ length: SOL_N }, (_, i) => (
          <Img key={`${f.y}-${i}`} src={staticFile(DIR + "pd-soldado.png")} maxRetries={10} style={{ position: "absolute", left: uMapa(f.x0 + i * SOL_SP) - sw / 2, top: vMapa(f.y) - sh, width: sw, height: sh,
            transform: i % 2 ? "scaleX(-1)" : undefined, filter: `brightness(${f.tom})` }} />)))}
        <Img src={staticFile(DIR + GAR_SRC + ".png")} maxRetries={10} style={{ position: "absolute", left: uMapa(GAR_P[0]) - gw / 2, top: vMapa(GAR_P[1]) - gh, width: gw, height: gh }} />
        <div style={{ position: "absolute", left: uMapa(FOTO_LON[0]) - fh * 0.75, top: vMapa(FOTO_LON[1]) - fh / 2, width: fh * 1.5, height: fh, transform: "rotate(-3deg)", outline: `${fh * 0.07}px solid #f7f2e6`,
          background: `url(${staticFile(DIR + "cen-casa-londres.jpg")}) center / cover` }} />
      </div>
    </div>
  </div>;
};

// ---------------------------------------------------------------------------------------------------------------------
// A · o mapa (409,22 → 421,10): «1944», as duas setas, Garbo em Londres, «HITLER», a régua no ponto mais estreito
// ---------------------------------------------------------------------------------------------------------------------
const PORTS = MW(1735, 1010), KENT = MW(1868, 958);
const NORF: V2 = [10, 110], LONF: V2 = [108, -205], CALF: V2 = [360, -80], STRF: V2 = [340, -96];
const STR_END: V2 = [STRF[0] + 2, STRF[1] - 1];
const CAM_A: Key[] = [
  K(C7_A, [0, 0], 0, 0), K(409.75, [0, 0], 0, 0, "l"),
  K(411.15, [-150, 60], 1.5, 0, "io"),
  K(412.3, NORF, 7, 0, "io"), K(413.65, [NORF[0] + 4, NORF[1] + 2], 7.2, 0, "l"),        // «Normandía»
  K(414.3, LONF, 14.5, 0, "io"), K(415.3, [LONF[0] + 2, LONF[1] - 1], 14.7, 0, "l"),      // «Garbo tiene una misión»
  K(415.95, CALF, 8, 0, "io"), K(418.4, [CALF[0] + 2, CALF[1] - 2], 8.3, 0, "l"),          // «Hitler … Calais»
  K(419.05, STRF, 15, 0, "io"), K(AB, STR_END, 15.4, 0, "l"),                              // «el punto más cercano»
];
const T_SETA_N: [number, number] = [412.1, 412.9], T_SETA_C: [number, number] = [416.43, 417.6], T_HITLER = 415.44;
const RG_A = MW(1912, 962), RG_B = MW(2002, 1024), RG_C: V2 = [(RG_A[0] + RG_B[0]) / 2, (RG_A[1] + RG_B[1]) / 2], RG_L = Math.hypot(RG_B[0] - RG_A[0], RG_B[1] - RG_A[1]) + 30, RG_ANG = (Math.atan2(RG_B[1] - RG_A[1], RG_B[0] - RG_A[0]) * 180) / Math.PI;
const HIT_P = MW(2058, 1078);
// as peças de A que ainda estão na mesa quando B começa somem nos primeiros 0,35 s de B
const pecasA = (cam: Key[], fim: number): Layer[] => [
  setaL(PORTS, NOR, 50, T_SETA_N[0], T_SETA_N[1], "#2b4a6b", 6, fim, fim + 0.35, { dash: 13, op: 0.5 }),
  rotulo("NORMANDÍA", CAM_A, 413.0, [proj(CAM_A, 413.0, NOR, DM)[0] + 30, proj(CAM_A, 413.0, NOR, DM)[1] + 62], 36, 412.81, Math.min(fim, 413.75), Math.min(fim + 0.35, 414.05)), // sai antes de a câmera descer: em Calais cairia na faixa da legenda
  setaL(KENT, CAL, -70, T_SETA_C[0], T_SETA_C[1], "#c0281e", 24, fim, fim + 0.35, { borda: "#4a0e08" }),
  rotulo("CALAIS", CAM_A, 418.0, [proj(CAM_A, 418.0, CAL, DM)[0] + 130, proj(CAM_A, 418.0, CAL, DM)[1] + 50], 50, 417.89, fim, fim + 0.35),
  H((w, h) => <Regla w={w} h={h} />, RG_C[0], RG_C[1], DM - 0.01, RG_L, 20, { from: 418.5, to: fim + 0.35,
    mv: (t) => ({ ...desl(DM, -260 * (1 - outC(lin(t, 418.5, 419.0))), -180 * (1 - outC(lin(t, 418.5, 419.0)))), rot: RG_ANG, o: lin(t, 418.5, 418.7) * (1 - lin(t, fim, fim + 0.35)) }) }),
  { ...Ttela("EL PUNTO MÁS CERCANO", CAM_A, 420.0, [960, 270], DM - 0.02, 46, 419.45, ROT_BRANCO, 0.4, fim + 0.35), mv: some(fim, fim + 0.35) },
];
const sMapaA: Shot = { a: C7_A, b: AB, fade: 0, focus: 20,
  layers: [FONTES, ...mapa(MP),
    { ...Ttela("1944", CAM_A, 409.6, [440, 600], DM, 250, 409.55, { ...YELLOW, WebkitTextStroke: "12px #000" }, 0.45, 411.6), mv: some(411.15, 411.55) },
    ...pecasA(CAM_A, 1e9),
    garboMapa({ surge: true }), fotoLon(JC, { surge: true }),
    etiq("GARBO", CAM_A, 414.6, proj(CAM_A, 414.6, [GAR_P[0], GAR_P[1] - GAR_HW * 0.55], DST), [190, -190], DST - 0.01, 52, 413.85, { to: 415.7, mv: some(415.45, 415.7) }),
    H((w, h) => <Bilhete w={w} h={h} txt="HITLER" from={T_HITLER} />, HIT_P[0], HIT_P[1], DM - 0.01, 170, 70, { from: T_HITLER, to: 418.8, mv: some(418.45, 418.8) })],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · o exército fantasma (421,10 → 428,95): sanfona no «fantasma», «150.000», a ficha do general no «Patton»; mergulho
// na foto da casa de Londres. Cartões das fotos reais no canto de cima à direita (nada importante ali de 421,4 a 429,3).
// ---------------------------------------------------------------------------------------------------------------------
const ARMYF: V2 = [252, -190], CNTF: V2 = [160, -250], PATF: V2 = [362, -200];
const PAT_P = MW(1975, 950);
const CAM_B: Key[] = [
  K(AB, STR_END, 15.4, 0),
  K(421.95, ARMYF, 11.5, 0, "io"), K(422.62, [ARMYF[0] + 2, ARMYF[1] - 1], 11.7, 0, "l"),
  K(HITS7.fantasma, [ARMYF[0] + 4, ARMYF[1] - 4], 12.6, 0, "o"), K(423.28, [ARMYF[0] + 5, ARMYF[1] - 5], 12.7, 0, "l"),
  K(423.6, CNTF, 9.5, 0, "io"), K(425.45, [CNTF[0] - 2, CNTF[1] - 1], 9.6, 0, "l"),               // o número se escreve: nada se mexe
  K(426.3, PATF, 13.5, 0, "io"), K(427.82, [PATF[0] + 2, PATF[1] - 1], 13.7, 0, "l"),
  K(HITS7.patton, [PATF[0] + 18, PATF[1] + 2], 14.6, 0, "o"), K(428.3, [PATF[0] + 19, PATF[1] + 2], 14.7, 0, "l"),
  ...mergulho(428.3, B_END, [PATF[0] + 19, PATF[1] + 2], 14.7, FOTO_LON, DM, FOTO_HP * resto(B_END, HITS7.patton)).slice(1),
];
const contador150: Layer = Htela((w, h) => <Contador w={w} h={h} ate={150000} a={423.62} b={424.45} sub="HOMBRES" subDe={424.64} />, CAM_B, 424.2, [690, 430], DM - 0.02, 560, 210, { from: 423.62, to: 425.85, mv: some(425.5, 425.85) }); // some antes da câmera ir ao Patton
const sMapaB: Shot = { a: AB, b: B_END, fade: 0, focus: 20, hits: [HITS7.fantasma, HITS7.patton],
  layers: [FONTES, ...mapa(MP), ...pecasA(CAM_A, AB),
    ...ejercito(), contador150,
    H((w, h) => <FichaGeneral w={w} h={h} from={426.6} />, PAT_P[0], PAT_P[1], DM - 0.01, 46, 46, { from: 426.6 }),
    etiq("GENERAL PATTON", CAM_B, 427.5, proj(CAM_B, 427.5, PAT_P, DM), [-360, 120], DM - 0.02, 50, 426.7, { to: 428.3 }),
    garboMapa(), fotoLon(JC)],
  cam: CAM_B };
export const CARDS: Card[] = [
  { src: "lanchas-falsas", a: 421.4, b: 423.45, w: 470, titulo: "FOTO REAL · PLAN DEL DÍA D, 1944", sub: "lanchas de desembarco falsas", rot: 2.5 },
  { src: "tanque-inflable", a: 423.45, b: 425.2, w: 440, titulo: "FOTO REAL", sub: "SEÑUELOS INFLABLES BRITÁNICOS", rot: -2 },
  { src: "camion-inflable", a: 425.2, b: 426.9, w: 440, titulo: "FOTO REAL", sub: "SEÑUELOS INFLABLES BRITÁNICOS", rot: 2 },
  { src: "patton-1943", a: 426.9, b: 429.3, w: 300, titulo: "FOTO REAL · 1943", sub: "George S. Patton", rot: -2.5 }, // a foto é da Tunísia
];

// ---------------------------------------------------------------------------------------------------------------------
// C · a casa de Londres (428,95 → 432,60): Garbo dita ao rádio; os pontos de morse correm pelo fio até o mapa da parede;
// «+500»; mergulho no mapa da parede. Borda direita das fatias: x ≤ 54 + 96z (a da frente tem o baú na borda).
// ---------------------------------------------------------------------------------------------------------------------
// Garbo (d 13, 853 de altura em mundo) inteiro: cabeça a ≈ 70 px, pés a ≈ 845 px (acima da faixa da legenda)
const LF: V2 = [246, 66], LZ = 2.0;
const WM_D = 33.28, WM_PC: V2 = [537, 172], WM_C: V2 = Wp(WM_PC[0], WM_PC[1], WM_D), WM_HP = 140 * PX;
// o fio do rádio da estante até a borda do mapa da parede (px da pintura, na parede: fatia p1)
const FIO_R: V2 = [1292, 296], FIO_K: V2 = [1010, 205], FIO_M: V2 = [652, 244], FIO_VB: [number, number, number, number] = [630, 180, 690, 140];
const Morse: React.FC<{ w: number; h: number; a: number; b: number; volta?: boolean }> = ({ w, h, a, b, volta }) => {
  const NOW = useNow(), [x0, y0, vw, vh] = FIO_VB;
  const pts: V2[] = []; for (let i = 0; i <= 24; i++) pts.push(qpt(FIO_R, FIO_K, FIO_M, i / 24));
  return <svg viewBox={`${x0} ${y0} ${vw} ${vh}`} style={{ width: w, height: h, overflow: "visible" }}>
    <path d={"M " + pts.map((p) => `${p[0]} ${p[1]}`).join(" L ")} fill="none" stroke="rgba(150,28,22,.92)" strokeWidth={2.4} />
    {NOW >= a && NOW <= b ? Array.from({ length: 9 }, (_, i) => {
      const u0 = (NOW - a) / 0.85 - i * 0.13; if (u0 < 0 || u0 > 1) return null;
      const u = volta && i % 3 === 2 ? 1 - u0 : u0, p = qpt(FIO_R, FIO_K, FIO_M, u), q = qpt(FIO_R, FIO_K, FIO_M, Math.min(1, u + 0.01)), ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
      return i % 2 ? <circle key={i} cx={p[0]} cy={p[1]} r={5.5} fill="#ffd84a" stroke="#5a3a00" strokeWidth={1.2} />
        : <rect key={i} x={p[0] - 9} y={p[1] - 4} width={18} height={8} rx={4} fill="#ffd84a" stroke="#5a3a00" strokeWidth={1.2} transform={`rotate(${ang} ${p[0]} ${p[1]})`} />;
    }) : null}
  </svg>;
};
const morseL = (a: number, b: number): Layer => { const c = Wp(FIO_VB[0] + FIO_VB[2] / 2, FIO_VB[1] + FIO_VB[3] / 2, WM_D - 0.01), s = (PX * (WM_D - 0.01)) / F;
  return H((w, h) => <Morse w={w} h={h} a={a} b={b} />, c[0], c[1], WM_D - 0.01, FIO_VB[2] * s, FIO_VB[3] * s); };
const mapaParede: Layer = portalL((w, h) => <MapaFoto w={w} h={h} />, WM_C[0], WM_C[1], WM_D, WM_HP, { mv: () => ({ rot: 1.5 }) });
const londres7 = (cam: Key[], a: number, b: number, extra: Layer[]) => [...nitido(BGP("prof/cen-casa-londres", DS_LON)), ...extra].flatMap((L) => longe(L, cam, a, b));
const LF2: V2 = [LF[0] - 6, LF[1] - 2];
const CAM_C: Key[] = [
  K(B_END, [0, 0], 0, 0), K(429.75, LF, LZ, 0, "io"), K(432.1, LF2, LZ + 0.15, 0, "l"),
  ...mergulho(432.1, C_END, LF2, LZ + 0.15, WM_C, WM_D, WM_HP).slice(1),
];
const JL_FACE: V2 = face(JC.src, JC.x, JC.hw, JC.yF);
const sLondresC: Shot = { a: B_END, b: C_END, fade: 0, focus: JL_D, atmos: { poeira: 14, seed: 71 },
  layers: [FONTES, ...londres7(CAM_C, B_END, C_END, [figura(JC, B_END, 0.7), mapaParede, morseL(429.55, 431.35)]),
    etiq("GARBO", CAM_C, 430.0, proj(CAM_C, 430.0, [JL_FACE[0], JL_FACE[1] + 0.3 * JL_HW], JL_D), [-330, 150], JL_D - 0.1, 58, 429.2, { to: 431.9 }),
    // «+500» em d 12,5: na frente de Garbo e do chão (em d 30 ficava escondido atrás das fatias da sala)
    { ...Ttela("+500", CAM_C, 431.6, [610, 330], 12.5, 130, 431.37, { ...YELLOW, WebkitTextStroke: "12px #000" }, 0.3, 432.25), mv: some(432.08, 432.25) },
    { ...Ttela("MENSAJES DE RADIO", CAM_C, 431.6, [610, 430], 12.5, 40, 431.5, ROT_BRANCO, 0.3, 432.25), mv: some(432.08, 432.25) }], // inteiro de 431,8 a 432,08
  cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// D · o mapa (432,60 → 440,95): Londres ↔ Madri com pontos indo e vindo; três agentes duplos de verdade (fichas com
// sombra) mandam a mesma seta para Calais; «6 DE JUNIO», navios atravessando para a Normandia, «03:00»; mergulho na foto
// da casa. No plano aberto a folha cobre o quadro inteiro (câmera em x −459, z −11,25: a folha passa da borda por 19 px).
// ---------------------------------------------------------------------------------------------------------------------
const OVF: V2 = [-459, 1300], OVZ = -11.25, AGF: V2 = [90, -380], DDF: V2 = [0, 90], DD2: V2 = [4, 94];
const CAM_D: Key[] = [
  K(C_END, [0, 0], 0, 0), K(433.6, OVF, OVZ, 0, "io"), K(434.3, [OVF[0], OVF[1] - 10], OVZ + 0.3, 0, "l"),
  K(435.05, AGF, 8, 0, "io"), K(437.15, [AGF[0] + 2, AGF[1] - 2], 8.25, 0, "l"),
  K(437.9, DDF, 6.5, 0, "io"), K(440.3, DD2, 6.9, 0, "l"),
  ...mergulho(440.3, D_END, DD2, 6.9, FOTO_LON, DM, FOTO_HP).slice(1),
];
const FIO_MC = ctrl(LON, MAD, 160);
const fioMadrid: Layer = svgL(caixa([LON, MAD, FIO_MC], 80), DM, (t) => {
  const p = io(lin(t, 433.0, 433.5)), o = 1 - lin(t, 434.3, 434.7), pts: V2[] = [];
  for (let i = 0; i <= Math.ceil(30 * p); i++) pts.push(qpt(LON, FIO_MC, MAD, Math.min(p, i / 30)));
  return <g opacity={o}>
    {pts.length > 1 ? <path d={"M " + pts.map((q) => `${q[0]} ${q[1]}`).join(" L ")} fill="none" stroke="rgba(150,28,22,.92)" strokeWidth={9} /> : null}
    {t >= 433.15 ? Array.from({ length: 12 }, (_, i) => { const u0 = (t - 433.15) / 0.9 - i * 0.09; if (u0 < 0 || u0 > 1) return null; const u = i % 2 ? 1 - u0 : u0, q = qpt(LON, FIO_MC, MAD, u);
      return <circle key={i} cx={q[0]} cy={q[1]} r={22} fill="#ffd84a" stroke="#5a3a00" strokeWidth={5} />; }) : null}
  </g>;
}, { from: 433.0, to: 434.7 });
const PinoPop: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", transform: `scale(${pop(useNow(), from, 0.2)})`, background: "radial-gradient(circle at 35% 32%, #ffb0a0, #e0281c 40%, #8c0d08)", boxShadow: `${w * 0.12}px ${w * 0.18}px ${w * 0.1}px rgba(0,0,0,.45)` }} />);
const pinoL = (p: V2, from: number, f0: number, f1: number): Layer => H((w, h) => <PinoPop w={w} h={h} from={from} />, p[0], p[1], DM - 0.01, 56, 56, { from, to: f1, mv: some(f0, f1) });
const HojaPop: React.FC<{ w: number; h: number; from: number; dia: string }> = ({ w, h, from, dia }) => (
  <div style={{ width: w, height: h, transform: `scale(${pop(useNow(), from, 0.3)}) rotate(-3deg)` }}><div style={{ transform: `scale(${w / HJ_W})`, transformOrigin: "0 0" }}><Hoja dia={dia} /></div></div>);
const AG7 = [MW(1700, 820), MW(1615, 965), MW(1765, 690)], AG_T = [434.46, 434.62, 434.78];
const BARCOS = Array.from({ length: 6 }, (_, i) => ({ de: MW(1688 + i * 27, 1028 + (i % 2) * 18), para: MW(1742 + i * 30, 1148 + (i % 2) * 12) }));
const barcosL = (a: number, b: number, extra: Partial<Layer> = {}): Layer[] => BARCOS.map((s, i) => H((w, h) => <Barco w={w} h={h} />, s.de[0], s.de[1], DM - 0.01, 70, 30,
  { from: a - 0.3, ...extra, mv: (t) => { const p = io(lin(t, a + i * 0.06, b)); return { ...desl(DM - 0.01, (s.para[0] - s.de[0]) * p, (s.para[1] - s.de[1]) * p), rot: 4 * Math.sin(t * 3 + i), o: lin(t, a - 0.3, a) }; } }));
const sMapaD: Shot = { a: C_END, b: D_END, fade: 0, focus: 20,
  layers: [FONTES, ...mapa(MP), ...ejercito({ parada: true }), garboMapa(), fotoLon(JE),
    fioMadrid, pinoL(LON, 433.0, 434.3, 434.7), pinoL(MAD, 433.25, 434.3, 434.7),
    rotulo("LONDRES", CAM_D, 433.8, [proj(CAM_D, 433.8, LON, DM)[0] + 150, proj(CAM_D, 433.8, LON, DM)[1] + 30], 38, 433.1, 434.3, 434.7),
    rotulo("MADRID", CAM_D, 433.8, [proj(CAM_D, 433.8, MAD, DM)[0] + 140, proj(CAM_D, 433.8, MAD, DM)[1] - 40], 38, 433.3, 434.3, 434.7),
    ...AG7.map((p, i) => H((w, h) => <FichaSombra w={w} h={h} from={AG_T[i]} />, p[0], p[1], DM - 0.01, 84, 84, { from: AG_T[i], to: 437.6, mv: some(437.3, 437.6) })),
    ...AG7.map((p, i) => setaL(p, CAL, i === 1 ? -120 : 110, 435.55 + i * 0.12, 436.45 + i * 0.12, "#a3241b", 12, 437.3, 437.6, { op: 0.9 })),
    etiq("OTROS AGENTES DOBLES", CAM_D, 435.6, proj(CAM_D, 435.6, AG7[0], DM), [-470, -110], DM - 0.02, 48, 434.77, { to: 437.6, mv: some(437.3, 437.6) }),
    Htela((w, h) => <HojaPop w={w} h={h} from={437.38} dia="6" />, CAM_D, 438.5, [370, 320], DM - 0.02, 190, 237.5, { from: 437.38 }),
    Htela((w, h) => <Reloj w={w} h={h} from={440.02} />, CAM_D, 438.5, [370, 590], DM - 0.02, 220, 230, { from: 440.02 }),
    ...barcosL(438.94, 440.9)],
  cam: CAM_D };

// ---------------------------------------------------------------------------------------------------------------------
// E · a casa de Londres (440,95 → 449,05): Garbo de fones, aflito, os pontos saem do rádio; volta a carta do clipe
// «RETENIDA», «VERDAD», «TARDE»; a carta cruza a lente e esconde a passagem para Madri
// ---------------------------------------------------------------------------------------------------------------------
const LE2: V2 = [LF[0] - 8, LF[1]], LE3: V2 = [LF[0] - 36, LF[1] + 2], LE4: V2 = [LF[0] - 46, LF[1] + 2];
const CAM_E: Key[] = [K(D_END, [0, 0], 0, 0), K(441.65, LF, LZ, 0, "io"), K(444.9, LE2, LZ + 0.2, 0, "l"), K(445.6, LE3, LZ + 0.4, 0, "io"), K(E_END, LE4, LZ + 0.5, 0, "l")];
const COBRE_C: Ret = { x: 960, y: 540, u: 8.8, rot: -5, sk: 0 };   // 2640 × 1936: cobre o quadro girado
const CARTA_POUSO: Ret = { x: 600, y: 470, u: 1.62, rot: -4, sk: 0 };
const vooCartaE: Layer = hud(CAM_E, 5.5, (w, h) => <Trajeto w={w} h={h} pw={CR_W} ph={CR_H}
  k={[[444.99, { x: -320, y: 560, u: 1.3, rot: -24, sk: 0 }], [445.42, CARTA_POUSO, (p) => 1 - Math.pow(1 - p, 2.4)], [448.6, { ...CARTA_POUSO, u: 1.7, rot: -3 }, (p) => p], [E_END, COBRE_C, (p) => Math.pow(p, 2)]]}
  node={() => <CartaRetenida w={CR_W} h={CR_H} clipe={444.0} verdad={446.84} tarde={448.16} />} />, { from: 444.98 });
const sLondresE: Shot = { a: D_END, b: E_END, fade: 0, focus: JL_D, atmos: { poeira: 14, seed: 73 },
  layers: [FONTES, ...londres7(CAM_E, D_END, E_END, [figura(JE, D_END, 1.3), morseL(441.3, 444.75)]), vooCartaE], cam: CAM_E };

// ---------------------------------------------------------------------------------------------------------------------
// F · Madri (449,05 → 466,20). De madrugada: a carta sai da lente, a cadeira vazia atrás da mesa, o fone sobre a mesa,
// «OPERADOR ALEMÁN» e o IMPACTO no «no contesta». Amanhece (a sombra azul da noite se desfaz no «Después»): o balão do
// rádio com Garbo dando a bronca, o papel da bronca palavra a palavra; o alemão envergonhado entra (IMPACTO
// «regañando»); a folha «9» cruza a lente. Borda esquerda das fatias: x ≥ −97 − 96z.
// ---------------------------------------------------------------------------------------------------------------------
const RAD_D = 10.74, RAD_HW = (100 * PX * RAD_D) / F, RAD_C: V2 = [Wp(680, 0, RAD_D)[0], MESA_Y - RAD_HW / 2];
const SILLA: V2 = Wp(402, 472, 23.87);
const AL7 = "c7-aleman-avergonzado", AL7_D = 10.6, AL7_HW = (470 * PX * AL7_D) / F, AL7_P: V2 = Wp(862, 800, AL7_D);
const AL7_FACE: V2 = face(AL7, AL7_P[0], AL7_HW, AL7_P[1]);
const GF: V2 = [-449, -60], HF: V2 = [-150, 150], HF2: V2 = [AL7_FACE[0] + 10, AL7_FACE[1] + 150];
const CAM_F: Key[] = [
  K(E_END, [-480, -30], 4.2, 0), K(450.3, [-470, -38], 4.5, 0, "l"),
  // a cadeira vazia (d 23,87) só sai de trás do abajur (d ≈ 10,8) com a câmera em x ≥ −380: abajur ≈ 205 px, cadeira ≈ 505 px
  K(451.2, [-400, -50], 4.8, 0, "io"), K(452.1, [-405, -52], 4.9, 0, "l"),
  K(HITS7.noContesta, [-385, -70], 6.0, 0, "o"), K(453.4, [-386, -71], 6.05, 0, "l"),
  K(454.2, GF, 4.3, 0, "io"), K(461.95, [GF[0] + 4, GF[1] + 2], 4.4, 0, "l"),
  K(462.75, HF, 1.2, 0, "io"), K(463.1, [HF[0] + 2, HF[1]], 1.25, 0, "l"),
  K(HITS7.reganando, HF2, 2.6, 0, "o"), K(H_END, [HF2[0] + 4, HF2[1] + 2], 2.8, 0, "l"),
];
const noite: Layer = hud(CAM_F, 7.0, (w, h) => <div style={{ width: w, height: h, background: "rgba(10,16,40,.5)", mixBlendMode: "multiply" }} />, { to: 454.45 });
const noiteL: Layer = { ...noite, mv: (t) => { const m = noite.mv!(t); return { ...m, o: 1 - lin(t, 453.55, 454.4) }; } };
const silla = (): Layer => { const s = proj(CAM_F, 452.0, SILLA, 23.87); return etiq("OPERADOR ALEMÁN", CAM_F, 452.0, s, [-200, -200], 23.7, 54, 451.32, { to: 453.45, mv: some(453.2, 453.45) }); };
const COBRE_H: Ret = { x: 960, y: 540, u: 10.5, rot: 6, sk: 0 };   // folha de 240 × 300 → 2520 × 3150
const CITA_POUSO: Ret = { x: 455, y: 432, u: 1.05, rot: -1.5, sk: 0 };
const sMadridF: Shot = { a: E_END, b: H_END, fade: 0, hits: [HITS7.noContesta, HITS7.reganando], atmos: { poeira: 16, seed: 77 },
  focus: (t) => (t < 452.0 ? RAD_D : t < 453.5 ? 23 : t < 462.3 ? RAD_D : AL7_D),
  layers: [FONTES, ...BGP("prof/cen-oficina-madrid", DS_MAD).flatMap((L) => longe(L, CAM_F, E_END, H_END)),
    O("radio", RAD_C[0], RAD_C[1], RAD_D, RAD_HW),
    silla(),
    Htela((w, h) => <Burbuja w={w} h={h} from={453.62} />, CAM_F, 455.0, [1150, 320], 9.6, 340, 470, { from: 453.62, to: 462.5, mv: some(462.15, 462.5) }),
    { ...Pg(AL7, AL7_P[0], AL7_P[1], AL7_D, AL7_HW, { life: 0.6 }), from: 462.15, mv: (t) => ({ ...desl(AL7_D, 520 * (1 - outC(lin(t, 462.15, 462.7))), -Math.abs(Math.sin((t - 462.15) * 11)) * 14 * (1 - lin(t, 462.6, 462.75))) }) },
    etiq("OFICIAL ALEMÁN", CAM_F, 463.0, proj(CAM_F, 463.0, [AL7_FACE[0] - 30, AL7_FACE[1] + 120], AL7_D), [-420, 40], AL7_D - 0.1, 54, 462.7, { to: 465.4, mv: some(465.1, 465.4) }),
    noiteL,
    hud(CAM_F, 6.6, (w, h) => <Trajeto w={w} h={h} pw={CT_W} ph={CT_H}
      k={[[455.56, { ...CITA_POUSO, x: -420, rot: -14 }], [455.95, CITA_POUSO, (p) => 1 - Math.pow(1 - p, 2.4)], [462.0, CITA_POUSO, (p) => p], [462.4, { ...CITA_POUSO, x: -480, rot: -18 }, (p) => p * p]]}
      node={() => <Cita firma={461.84} />} />, { from: 455.55, to: 462.42 }),
    hud(CAM_F, 6.0, (w, h) => <Trajeto w={w} h={h} pw={HJ_W} ph={HJ_H}
      k={[[465.6, { x: 1780, y: 120, u: 0.55, rot: 24, sk: 0 }], [H_END, COBRE_H, (p) => p * p]]} node={() => <Hoja dia="9" />} />, { from: 465.6 })],
  cam: CAM_F };

// ---------------------------------------------------------------------------------------------------------------------
// I · o mapa (466,20 → 477,25): a folha «9» sai da lente e fica no canto; o exército de papel onde estava; Garbo em
// Londres manda o RESUMEN, que sai de Londres e escreve as três linhas com a fala; o papel cruza a lente.
// ---------------------------------------------------------------------------------------------------------------------
const IF: V2 = [-150, -220];
const CAM_I: Key[] = [
  K(H_END, [60, -230], 7.6, 0), K(467.3, [50, -225], 7.2, 0, "l"),
  K(468.7, IF, 5, 0, "io"), K(470.85, [IF[0] - 4, IF[1]], 5.05, 0, "l"),
  K(471.9, [IF[0] - 20, IF[1] + 6], 5.3, 0, "io"), K(474.55, [IF[0] - 24, IF[1] + 7], 5.35, 0, "l"),
  K(474.88, [IF[0] - 34, IF[1] + 10], 5.5, 0, "io"), K(476.55, [IF[0] - 38, IF[1] + 11], 5.55, 0, "l"),
  K(I_END, [IF[0] - 40, IF[1] + 11], 5.56, 0, "l"),
];
const RES_C: V2 = unproj(CAM_I, 470.0, [480, 520], DM - 0.02), RES_WW = 900 / esc(CAM_I, 470.0, DM - 0.02), RES_L: [number, number, number] = [470.03, 472.18, 474.92];
const T_RES: [number, number] = [467.62, 468.5], T_RES_VOO = 476.6;
const resMv = (t: number) => { const p = io(lin(t, T_RES[0], T_RES[1])), dx = (LON[0] - RES_C[0]) * (1 - p), dy = (LON[1] - 60 - RES_C[1]) * (1 - p); return { ...desl(DM - 0.02, dx, dy), s: 0.06 + 0.94 * p, rot: -8 * (1 - p) }; };
const COBRE_R: Ret = { x: 960, y: 540, u: 2.5, rot: 3, sk: 0 };     // 2500 × 1550
const HOJA9_POUSO: Ret = { x: 1600, y: 230, u: 0.82, rot: 5, sk: 0 };
const sMapaI: Shot = { a: H_END, b: I_END, fade: 0, focus: 20,
  layers: [FONTES, ...mapa(MP), ...ejercito({ parada: true }), garboMapa(), fotoLon(JE),
    etiq("GARBO", CAM_I, 467.5, proj(CAM_I, 467.5, [GAR_P[0], GAR_P[1] - GAR_HW * 0.55], DST), [170, -150], DST - 0.01, 50, 467.36, { to: 468.9, mv: some(468.6, 468.9) }),
    H((w, h) => <div style={{ transform: `scale(${w / RS_W})`, transformOrigin: "0 0" }}><Resumen l={RES_L} /></div>, RES_C[0], RES_C[1], DM - 0.02, RES_WW, (RES_WW * RS_H) / RS_W,
      { from: T_RES[0], to: T_RES_VOO, mv: resMv }),
    hud(CAM_I, 9.0, (w, h) => <Trajeto w={w} h={h} pw={HJ_W} ph={HJ_H} k={[[H_END, COBRE_H], [466.85, HOJA9_POUSO, (p) => 1 - Math.pow(1 - p, 2.2)], [469.6, HOJA9_POUSO, (p) => p], [470.0, { ...HOJA9_POUSO, x: 2300, rot: 30 }, (p) => p * p]]}
      node={() => <Hoja dia="9" />} />, { to: 470.0 }),
    hud(CAM_I, 9.0, (w, h) => <Trajeto w={w} h={h} pw={RS_W} ph={RS_H} k={[[T_RES_VOO, retDe(CAM_I, RES_C, DM - 0.02, RES_WW, RS_W)], [I_END, COBRE_R, (p) => Math.pow(p, 1.8)]]}
      fx={(t) => vira(lin(t, T_RES_VOO, I_END), 0.35, 0.75).fx} node={(t) => <Resumen l={RES_L} verso={vira(lin(t, T_RES_VOO, I_END), 0.35, 0.75).depois} />} />, { from: T_RES_VOO - 0.01 })],
  cam: CAM_I };

// ---------------------------------------------------------------------------------------------------------------------
// J · o alto-comando alemão (477,25 → 488,00), de noite: o papel sai da lente e pousa de pé na mesa, «SEGÚN LOS DOCUMENTOS
// ALEMANES CAPTURADOS»; a sala, «ALTO MANDO ALEMÁN»; o coronel (túnica e quepe lisos) e o IMPACTO no «rojo»; o risco
// vermelho sob «maniobra de distracción»; uma mão em sombra leva o papel ao lado do cartão «HITLER»; mergulho no mapa
// da parede. Fatias: p0 40 · p1 34,93 (parede, metade do mapa) · p2 24,77 (mesa lateral, abajur) · p3 13,42 (mesa e
// cadeiras, chão) · p4 6 (tapete: não deixar subir sobre os pés do coronel).
// ---------------------------------------------------------------------------------------------------------------------
const DS_ALT = [40, 34.93, 24.77, 13.42, 6];
const DOC_D = 13.3, DOC_PW = 200, DOC_C: V2 = Wp(655, 434, DOC_D), DOC_WW = (DOC_PW * PX * DOC_D) / F, DOC_HH = (DOC_WW * DC_H) / DC_W;
const COR = "c7-coronel-subraya", COR_D = 13.15, COR_HW = (440 * PX * COR_D) / F, COR_P: V2 = Wp(1150, 765, COR_D);
const COR_FACE: V2 = face(COR, COR_P[0], COR_HW, COR_P[1]), COR_LAPIZ: V2 = pt(COR, COR_P[0], 0.66, 0.36, COR_HW, COR_P[1]);
// o cartão «HITLER» à direita do papel: o braço em sombra vem da esquerda e não passa por cima dele
const HIT_C: V2 = Wp(830, 474, DOC_D - 0.05), HIT_WW = (118 * PX * (DOC_D - 0.05)) / F;
const WMA_D = 34.85, WMA_C: V2 = Wp(705, 250, WMA_D), WMA_HP = 300 * PX;
const JW: V2 = [0, -40], COLF: V2 = [COR_FACE[0] - 10, COR_FACE[1] + 130], HANDF: V2 = [(DOC_C[0] + HIT_C[0]) / 2, DOC_C[1] + 20];
const CAM_J: Key[] = [
  K(I_END, DOC_C, 8.9, 0), K(479.35, [DOC_C[0] + 3, DOC_C[1] + 1], 9.15, 0, "l"),            // «según los documentos alemanes capturados»
  K(480.4, JW, 0.3, 0, "io"), K(482.0, [JW[0] + 8, JW[1] - 4], 0.6, 0, "l"),               // «esa noche … al alto mando»
  K(482.75, COLF, 7.4, 0, "io"), K(483.28, [COLF[0] + 2, COLF[1]], 7.5, 0, "l"),            // «un coronel»
  K(HITS7.rojo, [COR_LAPIZ[0] - 20, COR_LAPIZ[1]], 8.6, 0, "o"), K(483.72, [COR_LAPIZ[0] - 18, COR_LAPIZ[1]], 8.65, 0, "l"),
  K(484.2, DOC_C, 9.2, 0, "io"), K(485.85, [DOC_C[0] + 3, DOC_C[1]], 9.3, 0, "l"),          // o risco se desenha: nada se mexe
  K(486.35, HANDF, 7.6, 0, "io"), K(487.42, [HANDF[0] - 4, HANDF[1]], 7.7, 0, "l"),          // «llega a manos de Hitler»
];
CAM_J.push(...mergulho(487.42, J_END, [HANDF[0] - 4, HANDF[1]], 7.7, WMA_C, WMA_D - 0.05, WMA_HP * resto(J_END, HITS7.rojo)).slice(1));
// a mão entra (486,30 → 486,75), segura o papel ao lado do cartão «HITLER» e o leva para baixo, sem passar por cima do cartão
const T_POUSA_DOC = 477.95, T_LEVA: [number, number] = [487.15, 487.6];
const docLeva = (t: number) => { const p = io(lin(t, T_LEVA[0], T_LEVA[1])); return { ...desl(DOC_D, -150 * p, 620 * p), rot: -8 * p }; };
const manoMv = (t: number) => { const e = outC(lin(t, 486.3, 486.75)), p = io(lin(t, T_LEVA[0], T_LEVA[1])); return { ...desl(MANO_D, -700 * (1 - e) - 150 * p, 520 * (1 - e) + 620 * p), o: lin(t, 486.3, 486.4) }; };
// a mão na profundidade do papel (em d 12 a paralaxe a jogava para fora dele, no escuro); os dedos pousam sobre o papel
const MANO_D = DOC_D - 0.04, MANO_PINCA: V2 = [DOC_C[0] - DOC_WW * 0.4, DOC_C[1] + 4], MANO_WW = 520, MANO_HH = 390;
const MANO_C: V2 = [MANO_PINCA[0] - MANO_WW * (0.98 - 0.5), MANO_PINCA[1] + MANO_HH * (0.5 - 0.3)];
const sAltoJ: Shot = { a: I_END, b: J_END, fade: 0, hits: [HITS7.rojo], atmos: { poeira: 12, seed: 79 },
  focus: (t) => (t < 479.4 ? DOC_D : t < 482.2 ? 24 : t < 483.8 ? COR_D : DOC_D),
  layers: [FONTES, ...BGP("prof/cen-alto-mando", DS_ALT).flatMap((L) => longe(L, CAM_J, I_END, J_END)),
    portalL((w, h) => <Retrato bg="cen-mapa-europa" figs={[]} w={w} h={h} moldura="foto" />, WMA_C[0], WMA_C[1], WMA_D - 0.05, WMA_HP),
    { ...Pg(COR, COR_P[0], COR_P[1], COR_D, COR_HW, { life: 0.5 }) },
    H((w, h) => <div style={{ transform: `scale(${w / DC_W})`, transformOrigin: "0 0" }}><DocAlto sub={[484.25, 485.79]} /></div>, DOC_C[0], DOC_C[1], DOC_D, DOC_WW, DOC_HH,
      { from: T_POUSA_DOC, to: T_LEVA[1] + 0.05, mv: docLeva }),
    H((w, h) => <CartaoMesa w={w} h={h} from={486.1} />, HIT_C[0], HIT_C[1], DOC_D - 0.05, HIT_WW, HIT_WW * 0.42, { from: 486.1 }),
    H((w, h) => <Mano w={w} h={h} />, MANO_C[0], MANO_C[1], MANO_D, MANO_WW, MANO_HH, { from: 486.3, to: T_LEVA[1] + 0.05, mv: manoMv }),
    { ...Ttela("SEGÚN LOS DOCUMENTOS ALEMANES CAPTURADOS", CAM_J, 478.6, [960, 205], DOC_D - 0.1, 46, 477.6, ROT_BRANCO, 0.45, 480.0), mv: some(479.6, 480.0) },
    { ...Htela((w, h) => <Letreiro w={w} h={h} l1="ALTO MANDO" l2="ALEMÁN" from={480.75} />, CAM_J, 481.2, [430, 150], 34.8, 560, 170, { from: 480.75, to: 482.5 }), mv: some(482.2, 482.5) },
    etiq("CORONEL", CAM_J, 483.0, proj(CAM_J, 483.0, [COR_FACE[0] - 40, COR_FACE[1] + 60], COR_D), [-330, 40], COR_D - 0.1, 54, 482.43, { to: 484.1, mv: some(483.85, 484.1) }),
    hud(CAM_J, 10.5, (w, h) => <Trajeto w={w} h={h} pw={DC_W} ph={DC_H} k={[[I_END, COBRE_R], [T_POUSA_DOC, retDe(CAM_J, DOC_C, DOC_D, DOC_WW, DC_W), (p) => 1 - Math.pow(1 - p, 2.2)]]}
      fx={(t) => vira(lin(t, I_END, T_POUSA_DOC), 0.25, 0.65).fx} node={(t) => <DocAlto verso={!vira(lin(t, I_END, T_POUSA_DOC), 0.25, 0.65).depois} />} />, { to: T_POUSA_DOC + 0.01 })],
  cam: CAM_J };

// ---------------------------------------------------------------------------------------------------------------------
// K · o mapa (488,00 → 495,35): a coluna de fichas de tanque a caminho da Normandia para (IMPACTO «detenerse»), «ALTO»;
// folhas de calendário voam; a câmera volta a [0, 0] e só a folha fica em quadro. Dividido depois do impacto: o último
// plano compensa os 3% do empurrão e acaba exatamente em K(495,35, [0, 0], 0, 0).
// ---------------------------------------------------------------------------------------------------------------------
const KF: V2 = [560, 150], KF2: V2 = [700, 152];
const TQ_DE: V2 = MW(2390, 1062), TQ_PARA: V2 = MW(2090, 1118), TQ_N = 6, TQ_SP = 74, TQ_W = 84, TQ_H = 49;
const ROTA_A: V2 = MW(2420, 1056), ROTA_B: V2 = MW(1800, 1170);
const tqPos = (t: number, i: number): V2 => { const p = io(lin(t, 489.15, HITS7.detenerse)), dir = [TQ_PARA[0] - TQ_DE[0], TQ_PARA[1] - TQ_DE[1]], L = Math.hypot(dir[0], dir[1]), ux = dir[0] / L, uy = dir[1] / L;
  const hx = TQ_DE[0] + dir[0] * p, hy = TQ_DE[1] + dir[1] * p; return [hx - ux * TQ_SP * i, hy - uy * TQ_SP * i]; };
const tanques = (f0: number, f1: number): Layer[] => Array.from({ length: TQ_N }, (_, i) => {
  const p0 = tqPos(0, i);
  return H((w, h) => <Tanque w={w} h={h} />, p0[0], p0[1], DM - 0.01, TQ_W, TQ_H, { from: 489.0, to: f1,
    mv: (t) => { const q = tqPos(t, i), tr = t > HITS7.detenerse ? Math.exp(-(t - HITS7.detenerse) * 7) * Math.sin((t - HITS7.detenerse) * 30) * 6 : 0;
      return { ...desl(DM - 0.01, q[0] - p0[0], q[1] - p0[1]), rot: -8 + tr, o: lin(t, 489.0, 489.25) * (1 - lin(t, f0, f1)) }; } });
});
const rotaL = (f0: number, f1: number): Layer => setaL(ROTA_A, ROTA_B, 60, 489.55, 490.6, "#3a2a1a", 8, f0, f1, { dash: 22, op: 0.8 });
const CAM_K1: Key[] = [
  K(J_END, [0, 0], 0, 0), K(489.0, KF, 8, 0, "io"), K(492.55, [KF[0] + 30, KF[1] + 1], 8.6, 0, "l"),
  K(HITS7.detenerse, KF2, 9.6, 0, "o"), K(K1_END, [KF2[0] + 2, KF2[1] + 1], 9.7, 0, "l"),
];
const ZK2 = 20 - (20 - 9.7) / resto(K1_END, HITS7.detenerse);
const CAM_K2: Key[] = [K(K1_END, [KF2[0] + 2, KF2[1] + 1], ZK2, 0), K(493.95, [KF2[0] + 2, KF2[1] + 1], ZK2 + 0.06, 0, "l"), K(C7_B, [0, 0], 0, 0, "io")];
const pecasK = (f0: number, f1: number): Layer[] => [
  rotaL(f0, f1), ...tanques(f0, f1),
  rotulo("NORMANDÍA", CAM_K1, 490.8, [proj(CAM_K1, 490.8, NOR, DM)[0] - 10, proj(CAM_K1, 490.8, NOR, DM)[1] + 58], 40, 490.9, f0, f1),
  { ...etiq("DIVISIÓN BLINDADA", CAM_K1, 490.4, proj(CAM_K1, 490.4, tqPos(490.4, 0), DM), [-80, -190], DM - 0.02, 50, 489.62), to: f1,
    mv: (t) => { const q = tqPos(t, 0), q0 = tqPos(490.4, 0); return { ...desl(DM - 0.02, q[0] - q0[0], q[1] - q0[1]), o: 1 - lin(t, Math.min(f0, 492.4), Math.min(f1, 492.65)) }; } },
];
const sMapaK1: Shot = { a: J_END, b: K1_END, fade: 0, focus: 20, hits: [HITS7.detenerse], layers: [FONTES, ...mapa(MP), ...pecasK(1e9, 1e9 + 1)], cam: CAM_K1 };
// folhas de calendário que cruzam a lente (semanas passando) e saem do quadro antes de 495,2
const FOLHAS = [["12", 493.9], ["16", 494.1], ["20", 494.3], ["24", 494.5]] as const;
const sMapaK2: Shot = { a: K1_END, b: C7_B, fade: 0, focus: 20,
  layers: [FONTES, ...mapa(MP), ...pecasK(494.6, 495.05),
    H((w, h) => <Stamp txt="ALTO" from={493.52} rot={-10} w={w} h={h} />, TQ_PARA[0] + 10, TQ_PARA[1] - 70, DM - 0.03, 230, 92, { from: 493.52, to: 495.05, mv: some(494.6, 495.05) }),
    ...FOLHAS.map(([dia, t0], i) => hud(CAM_K2, 12.5, (w, h) => <Trajeto w={w} h={h} pw={HJ_W} ph={HJ_H}
      k={[[t0, { x: -260 + 140 * i, y: 1300, u: 1.3 + 0.25 * r01(i, 3), rot: -30, sk: 0 }], [t0 + 0.65, { x: 900 + 360 * i, y: -420, u: 1.6 + 0.3 * r01(i, 5), rot: 40 + 20 * i, sk: 0 }, (p) => p]]}
      node={() => <Hoja dia={dia} />} />, { from: t0, to: t0 + 0.66 }))],
  cam: CAM_K2 };

export const SHOTS: Shot[] = [sMapaA, sMapaB, sLondresC, sMapaD, sLondresE, sMadridF, sMapaI, sAltoJ, sMapaK1, sMapaK2];
