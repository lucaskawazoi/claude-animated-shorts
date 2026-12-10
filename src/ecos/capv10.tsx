// Capítulo 10 do roteiro v2 (456,65 → 510 s, «el nombre»): a prova real num quadro de cortiça no arquivo da cidade.
// ¿Y Capone? → a manchete real de 1929 («2 CAPONE MEN ARRESTED IN PARIS») → mergulho na foto do hotel: Paris, os agentes,
// os passaportes falsos, «Robert Miller» → jornal que gira de volta ao quadro → Jake Guzik («Never heard of 'em», do mesmo
// jornal) → a certidão de óbito real (Robert V. MILLER · Apprentice Salesman), o fio vermelho que liga os dois nomes →
// as tarjas pretas do jornal arrancadas: «Victor Lustig» e a ficha real de 1931 (o rosto verdadeiro) → o historiador e a
// gaveta vazia → o Conde tira o chapéu e some; o chapéu fica → mergulho no cartão-postal da torre: tela final (496,6–510).
// Coordenadas «de projeto»: px de tela com a câmera em z = 0 (x, y a partir do centro do quadro), em qualquer profundidade.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, T, YELLOW, clamp, mergulho, outC } from "./kit";
import { DIM, asp, PX, Wp, pt, Pg, useNow, lin, vida, nitido, FONT, Retrato, portalL, Stamp, Fumaca, Raios, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";

// ---------- ajudas em coordenadas de projeto ----------
const mw = (X: number, Y: number, d: number): V2 => [(X * d) / F, (Y * d) / F]; // ponto de projeto → mundo na profundidade d
const dz = (px: number, py: number): V2 => [(px - 768) * PX, (py - 512) * PX]; // ponto da pintura → projeto
const zk = (d: number, k: number) => d * (1 - 1 / k);                         // z que amplia k vezes a profundidade d
const KD = (t: number, X: number, Y: number, d: number, k: number, e?: Key[5], r = 0): Key => K(t, mw(X, Y, d), zk(d, k), r, e);
const HD = (render: (w: number, h: number) => React.ReactNode, X: number, Y: number, d: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: render(w, h), w, h, x: X, y: Y, d, sharp: true, ...extra });
// camada que, na câmera do instante t, aparece centrada em (sx, sy) com altura Hs na tela
const naTela = (keys: Key[], t: number, d: number, sx: number, sy: number, Hs: number) => {
  const [, cx, cy, cz] = camAt(keys, t), dist = d - (cz as number);
  return { x: (((cx as number) + ((sx - 960) * dist) / F) * F) / d, y: (((cy as number) + ((sy - 540) * dist) / F) * F) / d, h: (Hs * dist) / d, dist };
};
const FONT2: Layer = { html: <style>{`@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const TINTA = "#b3121a", MAQ = "'Courier New', 'Liberation Mono', 'DejaVu Sans Mono', monospace";

// ---------- documentos reais (public/ecos/arquivo, domínio público) e as marcas sobre eles ----------
type Doc = { src: string; iw: number; ih: number; X: number; Y: number; w: number; d: number; from: number; rot?: number };
const hD = (D: Doc) => (D.w * D.ih) / D.iw;
const ponto = (D: Doc, ix: number, iy: number): V2 => [D.X + (ix / D.iw - 0.5) * D.w, D.Y + (iy / D.ih - 0.5) * hD(D)];
type Marca = { tipo: "barra" | "marca" | "circulo" | "sublinha"; x0: number; y0: number; x1: number; y1: number; de: number; ate?: number; esp?: number };
const Marcas: React.FC<{ iw: number; ih: number; ms: Marca[] }> = ({ iw, ih, ms }) => {
  const NOW = useNow();
  return (
    <svg viewBox={`0 0 ${iw} ${ih}`} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
      {ms.map((m, i) => {
        const w = m.x1 - m.x0, h = m.y1 - m.y0, cx = m.x0 + w / 2, cy = m.y0 + h / 2;
        if (m.tipo === "barra") { // tarja de fita preta; em «ate» é arrancada
          const p = m.ate === undefined ? 0 : clamp((NOW - m.ate) / 0.22);
          if (p >= 1) return null;
          return <rect key={i} x={m.x0 - 5} y={m.y0 - 4} width={w + 10} height={h + 8} rx={3} fill="#16110d" opacity={1 - 0.7 * p}
            transform={`translate(${-p * w * 0.5} ${-p * h * 4}) rotate(${-p * 28} ${m.x0} ${m.y0})`} />;
        }
        if (NOW < m.de) return null;
        if (m.tipo === "marca") { const p = clamp((NOW - m.de) / 0.3); return <rect key={i} x={m.x0 - 5} y={m.y0 - 3} width={(w + 10) * p} height={h + 6} fill="rgba(255,214,30,.58)" style={{ mixBlendMode: "multiply" }} />; }
        if (m.tipo === "circulo") {
          const p = clamp((NOW - m.de) / 0.28);
          return <ellipse key={i} cx={cx} cy={cy} rx={w / 2 + 16} ry={h / 2 + 14} fill="none" stroke={TINTA} strokeWidth={m.esp ?? 8} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform={`rotate(-3 ${cx} ${cy})`} />;
        }
        const p = clamp((NOW - m.de) / 0.25);
        return <path key={i} d={`M ${m.x0} ${m.y1 + 5} Q ${cx} ${m.y1 + 12} ${m.x1} ${m.y1 + 3}`} fill="none" stroke={TINTA} strokeWidth={m.esp ?? 6}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
      })}
    </svg>
  );
};
const Pino: React.FC<{ w: number; fx?: number }> = ({ w, fx = 0.5 }) => {
  const r = Math.max(4, w * 0.04);
  return <div style={{ position: "absolute", left: w * fx - r, top: -r * 0.7, width: r * 2, height: r * 2, borderRadius: "50%",
    background: "radial-gradient(circle at 35% 35%, #ff9a90, #c62828 55%, #7a0e0e)", boxShadow: "1px 3px 3px rgba(0,0,0,.5)" }} />;
};
const Papel: React.FC<{ D: Doc; w: number; h: number; ms?: Marca[]; tom?: string; pino?: number; children?: React.ReactNode }> = ({ D, w, h, ms = [], tom, pino = 0.5, children }) => (
  <div style={{ width: w, height: h, position: "relative", boxShadow: "0 3px 9px rgba(0,0,0,.55)" }}>
    <Img src={staticFile("ecos/" + D.src)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: tom }} maxRetries={10} />
    <Marcas iw={D.iw} ih={D.ih} ms={ms} />
    {children}
    <Pino w={w} fx={pino} />
  </div>
);
// o papel bate no quadro: chega maior e assenta (≈ 0,14 s)
const bate = (from: number, rot = 0) => (t: number) => { const p = outC((t - from) / 0.14); return { s: 1.7 - 0.7 * p, o: clamp((t - from) / 0.05), rot: rot + 9 * (1 - p) }; };

// ---------- o arquivo da cidade (Hostinné): cenário, profundidades ----------
const ARQ = "cen-arquivo-cidade";
const DS_ARQ: number[] | null = [40, 35.04, 16.57, 10.85, 6.0]; // 4º número de cada faixa em prof/cen-arquivo-cidade-prof.json
// profundidade do chão em pontos da pintura (a fatia em que o ponto cai); sem fatias, tudo no plano do cenário
// medido com a fatia que cobre cada ponto: chão do meio (p3) 10,85; janela e parede do fundo (p0) 40; mesa e gaveta (p4) 6
const D_B = 10.85, D_CONDE = 10.85, D_GUZ = 10.85, D_HIST = 10.85, D_PAR = 40, D_GAV = 6.0, D_LUZ = 16;
const arquivo = (): Layer[] => (DS_ARQ ? nitido(BGP("prof/" + ARQ, DS_ARQ)) : [BG(ARQ)]);

// ---------- o quadro de cortiça: painel 648 × 448 com centro em (−280, −70), pernas até o chão (y = 394) ----------
const BX = -280, BY = -70, BW = 648, BH = 448, B0: V2 = [BX - BW / 2, BY - BH / 2], CHAO_B = dz(0, 800)[1];
const CORK = "radial-gradient(circle at 30% 30%, rgba(95,52,18,.35) 0 1.6px, transparent 2.6px) 0 0/19px 17px, radial-gradient(circle at 70% 60%, rgba(255,232,190,.28) 0 1.2px, transparent 2.2px) 0 0/13px 23px, linear-gradient(160deg, #c99d63, #b0814a)";
const Tablero: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const top = 6, ph = BH;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.08, width: w * 0.84, top: h - 18, height: 30, background: "radial-gradient(ellipse, rgba(25,12,5,.55), rgba(25,12,5,0) 70%)" }} />
      {[[0.2, -5], [0.8, 5], [0.5, 0]].map(([fx, r], i) => (
        <div key={i} style={{ position: "absolute", left: w * fx - 10, top: top + ph - 60, width: 20, height: h - (top + ph - 60), borderRadius: 4,
          background: i === 2 ? "linear-gradient(90deg,#2e190b,#4a2a14)" : "linear-gradient(90deg,#4a2c16,#86522b 50%,#3a200f)",
          transform: `rotate(${r}deg)`, transformOrigin: "50% 0", boxShadow: "0 0 6px rgba(0,0,0,.5)", opacity: i === 2 ? 0.8 : 1 }} />
      ))}
      <div style={{ position: "absolute", left: (w - BW) / 2, top, width: BW, height: ph, borderRadius: 6, boxShadow: "0 12px 26px rgba(0,0,0,.55)",
        background: "linear-gradient(135deg,#6b3f1d,#a8713c 35%,#5c3416 70%,#8a5a2c)" }}>
        <div style={{ position: "absolute", inset: 14, borderRadius: 3, background: CORK, boxShadow: "inset 0 0 20px rgba(60,30,10,.65)" }} />
      </div>
    </div>
  );
};
// o quadro (e o que já está nele) desce do teto em 456,70–456,92 e quica
const T_CAI = 456.7;
const cai = (t: number) => {
  if (t < T_CAI) return { dy: -1250 };
  const p = clamp((t - T_CAI) / 0.22);
  if (p < 1) return { dy: -1250 * (1 - p * p) };
  const q = t - T_CAI - 0.22;
  return { dy: q < 0.16 ? -16 * Math.sin((Math.PI * q) / 0.16) : 0 };
};
const dI = (k: number) => D_B - 0.02 * (k + 1); // ordem das peças no quadro (a mais nova na frente)

// peças do quadro
const N1: Doc = { src: "arquivo/v10-jornal-paris.jpg", iw: 776, ih: 1360, X: -328, Y: -92, w: 194, d: dI(2), from: 459.93 };
const N2: Doc = { src: "arquivo/v10-jornal-guzik.jpg", iw: 815, ih: 344, X: -330, Y: 115, w: 176, d: dI(4), from: 471.38, rot: 1 };
const CERT: Doc = { src: "arquivo/v10-certidao.jpg", iw: 1532, ih: 1358, X: -108, Y: -50, w: 230, d: dI(6), from: 475.3 };
const FICHA: Doc = { src: "arquivo/v10-ficha.jpg", iw: 920, ih: 884, X: -172, Y: 90, w: 117, d: dI(8), from: 484.55, rot: -2 };
const CAP = { X: -512, Y: -168, w: 150, h: 212, d: dI(1), from: 456.99 };
const FOTO = { X: -150, Y: -196, hp: 84, d: dI(3), from: 460.96 };      // a foto do hotel (portal → Paris)
const POSTAL = { X: -58, Y: 100, hp: 76, d: dI(0) };                     // a torre à noite (portal → tela final), já no quadro
const NOTA = { X: -168, Y: -118, w: 94, h: 72, d: dI(5) - 0.005, from: 469.97 };
const ROT = { X: -172, Y: 26, w: 124, h: 22, d: dI(9), from: 484.55 };

// marcas dos documentos (px da imagem)
const MS_N1: Marca[] = [
  { tipo: "barra", x0: 612, y0: 1162, x1: 728, y1: 1195, de: 0, ate: 483.55 },   // «Victor»
  { tipo: "barra", x0: 32, y0: 1203, x1: 160, y1: 1238, de: 0, ate: 483.85 },    // «Lustig,»
  { tipo: "circulo", x0: 150, y0: 15, x1: 735, y1: 185, de: 469.97 },             // «CAPONE MEN»
  { tipo: "marca", x0: 500, y0: 1203, x1: 730, y1: 1238, de: 474.85 },            // «Robert Mil-»
  { tipo: "marca", x0: 32, y0: 1243, x1: 95, y1: 1275, de: 475.1 },               // «ler.»
];
const MS_N2: Marca[] = [
  { tipo: "sublinha", x0: 60, y0: 120, x1: 300, y1: 150, de: 472.2 },             // «Jack Guzik,»
  { tipo: "sublinha", x0: 60, y0: 5, x1: 530, y1: 40, de: 473.49, esp: 7 },       // «"Never heard of 'em,"»
];
const MS_CERT: Marca[] = [
  { tipo: "marca", x0: 280, y0: 393, x1: 532, y1: 423, de: 477.4 },               // «Robert V. MILLER»
  { tipo: "marca", x0: 318, y0: 825, x1: 642, y1: 852, de: 480.95 },              // «Apprentice Salesman»
  { tipo: "circulo", x0: 300, y0: 815, x1: 790, y1: 882, de: 481.75, esp: 9 },
];

// o que está na cortiça, por ordem
const Lenda: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "#efe0bf", borderRadius: 3, boxShadow: "0 4px 10px rgba(0,0,0,.5)" }}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: "15%", bottom: "6%", overflow: "hidden", background: "radial-gradient(ellipse at 50% 38%, #e2c495, #8c6a42)" }}>
      <Img src={staticFile("ecos/c1-capone-serio.png")} maxRetries={10}
        style={{ position: "absolute", left: "50%", top: "4%", height: "150%", transform: "translateX(-50%)", filter: "sepia(1) contrast(1.06) brightness(.96)" }} />
    </div>
    <div style={{ position: "absolute", top: "3.5%", left: 0, right: 0, textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: w * 0.082, color: "#5a3a1a", letterSpacing: 0.5 }}>CUENTA LA LEYENDA</div>
    <Pino w={w} />
  </div>
);
const Nota: React.FC<{ w: number; h: number; txt: string[]; de: number }> = ({ w, h, txt, de }) => {
  const NOW = useNow(), p = clamp((NOW - de - 0.1) / 0.6);
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(#fff3a6, #f4dc6c)", boxShadow: "1px 4px 8px rgba(0,0,0,.45)", transform: "rotate(5deg)" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Caveat",
        fontSize: h * 0.26, lineHeight: 1.0, color: TINTA, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
        {txt.map((s, i) => <div key={i}>{s}</div>)}
      </div>
      <Pino w={w} />
    </div>
  );
};
const Rotulo: React.FC<{ w: number; h: number; txt: string }> = ({ w, h, txt }) => (
  <div style={{ width: w, height: h, background: "#f3ecd9", boxShadow: "0 2px 5px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.62, color: "#1d1a16", letterSpacing: 1, transform: "rotate(-1.5deg)" }}>{txt}</div>
);
const Escrito: React.FC<{ w: number; h: number; txt: string; de: number; dur?: number; cor?: string }> = ({ w, h, txt, de, dur = 0.5, cor = TINTA }) => {
  const NOW = useNow(), p = clamp((NOW - de) / dur);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Caveat", fontSize: h * 0.8,
    color: cor, whiteSpace: "nowrap", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{txt}</div>;
};
// fios vermelhos entre dois pontos do quadro (coordenadas de projeto)
type Fio = { a: V2; b: V2; de: number };
const Fios: React.FC<{ w: number; h: number; fs: Fio[] }> = ({ w, h, fs }) => {
  const NOW = useNow();
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      {fs.map((f, i) => {
        if (NOW < f.de) return null;
        const p = clamp((NOW - f.de) / 0.12), q = NOW - f.de, wob = Math.sin(q * 38) * 7 * Math.exp(-q * 5);
        const [ax, ay] = [f.a[0] - B0[0], f.a[1] - B0[1]], [bx, by] = [f.b[0] - B0[0], f.b[1] - B0[1]];
        const mx = (ax + bx) / 2, my = (ay + by) / 2 + 10 + wob;
        return (
          <g key={i}>
            <path d={`M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`} fill="none" stroke="#b3121a" strokeWidth={2.6} strokeLinecap="round" pathLength={1}
              strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: "drop-shadow(1px 2px 1px rgba(0,0,0,.45))" }} />
            {[[ax, ay], [bx, by]].map(([x, y], j) => (j === 1 && p < 1 ? null :
              <circle key={j} cx={x} cy={y} r={4.5} fill="#d32f2f" stroke="#6d0c0c" strokeWidth={1.2} />))}
          </g>
        );
      })}
    </svg>
  );
};

// pessoas no arquivo (pontos da pintura → projeto)
const CONDE_ARQ = { x: dz(840, 835)[0], y: dz(840, 835)[1], d: D_CONDE, hw: 560 * (D_CONDE / F) };
const GUZ = { x: dz(275, 885)[0], y: dz(275, 885)[1], d: D_GUZ, hw: 440 * (D_GUZ / F) };
const HIST = { x: dz(1000, 855)[0], y: dz(1000, 855)[1], d: D_HIST, hw: 560 * (D_HIST / F) };
// pessoa de pé num ponto de projeto (pés em Y)
const PD = (src: string, X: number, Y: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => Pg(src, mw(X, Y, d)[0], mw(X, Y, d)[1], d, hw, extra);
// ponto (fração da imagem) de quem está de pé em (X, Y) de projeto, em projeto
const ptD = (src: string, X: number, Y: number, d: number, hw: number, fx: number, fy: number): V2 => {
  const [wx, wy] = pt(src, mw(X, Y, d)[0], fx, fy, hw, mw(X, Y, d)[1]);
  return [(wx * F) / d, (wy * F) / d];
};
const ROSTO: Record<string, [number, number]> = {
  "conde-calmo": [0.509, 0.189], "conde-apresenta": [0.582, 0.179], "conde-chapeu": [0.552, 0.217], "conde-sorriso": [0.549, 0.197],
};
const caraC = (src: string) => ptD(src, CONDE_ARQ.x, CONDE_ARQ.y, CONDE_ARQ.d, CONDE_ARQ.hw, ...(ROSTO[src] ?? DIM[src].head!));
// o chapéu que fica: em conde-chapeu o chapéu ocupa ≈ 67 % da largura, centro em (0,473; 0,099), inclinado −14°
const T_SOME = 495.73, T_POUSA = 496.02;
const CHAP_C = ptD("conde-chapeu", CONDE_ARQ.x, CONDE_ARQ.y, CONDE_ARQ.d, CONDE_ARQ.hw, 0.473, 0.099);
const CHAP_W = 0.67 * asp("conde-chapeu") * CONDE_ARQ.hw * (F / CONDE_ARQ.d), CHAP_H = CHAP_W * (DIM["v10-chapeu"].h / DIM["v10-chapeu"].w);
// cai no canto direito do quadro de cortiça, ao lado do cartão-postal (fora da faixa da legenda; revisão de 10/12)
const CHAP_X1 = BX + BW / 2 + 31, CHAP_Y1 = 70;

// as camadas do arquivo, em comum para os planos A (456,65–462,55) e C (468,45–496,6); cada peça entra na sua hora
const camadasArquivo = (): Layer[] => {
  const cv = CONDE_ARQ, chegaC = (t: number) => { const e = outC(lin(t, 457.9, 458.65)); return { dx: (1 - e) * 720, dy: -Math.abs(Math.sin(t * 8)) * 10 * (1 - e) }; };
  const N1a = ponto(N1, 752, 1220), CERTn = ponto(CERT, 262, 384), N1v = ponto(N1, 752, 1176), FIr = ponto(FICHA, 175, 165);
  return [FONT, FONT2, ...arquivo(),
    // raios de sol da janela (entram devagar: o primeiro quadro tem de ser a pintura do portal do capítulo 9)
    HD((w, h) => <Raios w={w} h={h} />, 563 - 700, -600 + 650, D_LUZ, 1400, 1300, { mv: (t) => ({ o: 0.75 * lin(t, 456.65, 457.4) }) }),
    T("HOSTINNÉ", ...mw(dz(965, 330)[0], dz(965, 330)[1], D_PAR - 0.1), D_PAR - 0.1, 46, 487.6, SIGN, 0.4),   // a cidade na janela
    HD((w, h) => <div style={{ width: w, height: h, background: "linear-gradient(#c9a24a,#8a6a28)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.5, color: "#2a1a08", boxShadow: "0 2px 4px rgba(0,0,0,.5)" }}>NACIMIENTOS · 1890</div>,
      dz(1212, 712)[0], dz(1212, 712)[1], D_GAV - 0.05, 104, 22, { from: 486.72, mv: bate(486.72) }),
    // o quadro e o que já vem nele
    HD((w, h) => <Tablero w={w} h={h} />, BX, (BY - BH / 2 - 6 + CHAO_B) / 2, D_B, BW + 40, CHAO_B - (BY - BH / 2 - 6), { mv: cai }),
    portalL((w, h) => <Retrato bg="v10-cen-torre-noite" figs={[]} w={w} h={h} moldura="foto" />, ...mw(POSTAL.X, POSTAL.Y, POSTAL.d), POSTAL.d, POSTAL.hp, { mv: cai }),
    HD((w, h) => <div style={{ width: w, height: h, position: "relative" }}><Pino w={w} /></div>, POSTAL.X, POSTAL.Y - POSTAL.hp / 2 - 4, POSTAL.d - 0.004, 60, 8, { mv: cai }),
    // 456,99 a lenda; 457,62 «?»
    HD((w, h) => <Lenda w={w} h={h} />, CAP.X, CAP.Y, CAP.d, CAP.w, CAP.h, { from: CAP.from, mv: bate(CAP.from, -4) }),
    T("?", ...mw(CAP.X + 112, CAP.Y - 70, D_B - 0.4), D_B - 0.4, 120, 457.62, YELLOW, 0, 459.0),
    // 459,93 a manchete real (tarjas sobre o nome)
    HD((w, h) => <Papel D={N1} w={w} h={h} ms={MS_N1} tom="sepia(.35) contrast(1.06)" />, N1.X, N1.Y, N1.d, N1.w, hD(N1), { from: N1.from, mv: bate(N1.from) }),
    // 460,96 a foto do hotel, com a data a caneta
    portalL((w, h) => <Retrato bg="v10-cen-champs-1929" figs={[CONDE_P]} w={w} h={h} moldura="foto" sepia={[461.95, 462.45]} />, ...mw(FOTO.X, FOTO.Y, FOTO.d), FOTO.d, FOTO.hp,
      { from: FOTO.from, mv: bate(FOTO.from) }),
    HD((w, h) => <div style={{ width: w, height: h, position: "relative" }}><Pino w={w} /></div>, FOTO.X, FOTO.Y - FOTO.hp / 2 - 4, FOTO.d - 0.004, 60, 8, { from: FOTO.from + 0.1 }),
    HD((w, h) => <Escrito w={w} h={h} txt="París, 5 de julio de 1929" de={461.05} dur={0.55} />, FOTO.X, FOTO.Y - FOTO.hp / 2 - 22, FOTO.d, 150, 17, { from: 461.0 }),
    // 469,97 «el hombre de Capone»
    HD((w, h) => <Nota w={w} h={h} txt={["«el hombre", "de Capone»"]} de={NOTA.from} />, NOTA.X, NOTA.Y, NOTA.d, NOTA.w, NOTA.h, { from: NOTA.from, mv: bate(NOTA.from, 5) }),
    // 471,38 Jake Guzik: «Never heard of 'em»
    HD((w, h) => <Papel D={N2} w={w} h={h} ms={MS_N2} tom="sepia(.35) contrast(1.06)" pino={0.94} />, N2.X, N2.Y, N2.d, N2.w, hD(N2), { from: N2.from, mv: bate(N2.from, 2) }),
    HD((w, h) => <Escrito w={w} h={h} txt="«Nunca oímos hablar de ellos»" de={473.6} dur={0.7} />, -515, -22, N2.d, 170, 17, { from: 473.6 }),
    // 475,30 a certidão de óbito; 482,45 carimbo
    HD((w, h) => <Papel D={CERT} w={w} h={h} ms={MS_CERT} tom="sepia(.22) contrast(1.04)">
      <div style={{ position: "absolute", left: w * 0.56, top: h * 0.6, width: w * 0.34, height: w * 0.12 }}><Stamp txt="VENDEDOR" from={482.45} rot={-10} w={w * 0.34} h={w * 0.12} /></div>
    </Papel>, CERT.X, CERT.Y, CERT.d, CERT.w, hD(CERT), { from: CERT.from, mv: bate(CERT.from) }),
    // 484,55 a ficha de 1931 e o nome
    HD((w, h) => <Papel D={FICHA} w={w} h={h} tom="sepia(.3) contrast(1.05)" />, FICHA.X, FICHA.Y, FICHA.d, FICHA.w, hD(FICHA), { from: FICHA.from, mv: bate(FICHA.from, -2) }),
    HD((w, h) => <div style={{ width: w, height: h, position: "relative" }}><Rotulo w={w} h={h} txt="VICTOR LUSTIG" />
      <div style={{ position: "absolute", left: w * 0.12, top: -h * 0.55, width: w * 0.76, height: h * 2.1 }}><Stamp txt="VENDIDO" from={493.95} rot={-8} w={w * 0.76} h={h * 2.1} /></div></div>,
      ROT.X, ROT.Y, ROT.d, ROT.w, ROT.h, { from: ROT.from, mv: bate(ROT.from + 0.06) }),
    // fios: o nome falso do jornal → o da certidão (475,68); o nome verdadeiro → o rosto (484,55)
    HD((w, h) => <Fios w={w} h={h} fs={[{ a: N1a, b: CERTn, de: 475.68 }, { a: N1v, b: FIr, de: 484.6 }]} />, BX, BY, D_B - 0.3, BW, BH, { from: 475.6 }),
    // a gaveta vazia: poeira e uma traça (489,30)
    HD((w, h) => <Polvo w={w} h={h} t0={489.3} />, dz(1300, 690)[0], dz(1300, 690)[1], D_GAV - 0.1, 240, 170, { from: 489.3, to: 490.6 }),
    HD((w, h) => <Traca w={w} h={h} />, dz(1290, 700)[0], dz(1290, 700)[1], D_GAV - 0.2, 44, 30, { from: 489.4, to: 491.2,
      mv: (t) => { const q = t - 489.4; return { dx: -q * 160 + Math.sin(q * 9) * 25, dy: -q * 210 + Math.sin(q * 13) * 14, rot: Math.sin(q * 30) * 20 }; } }),
    // gente: Guzik (471,64), o historiador (485,5), o Conde (457,9 →)
    PD("v10-guzik", GUZ.x, GUZ.y, GUZ.d, GUZ.hw, { from: 471.5, mv: (t) => { const e = outC(lin(t, 471.55, 472.25)); return { dx: -(1 - e) * 560, dy: -Math.abs(Math.sin(t * 8)) * 9 * (1 - e) }; } }),
    PD("v10-historiador-lupa", HIST.x, HIST.y, HIST.d, HIST.hw, { from: 485.3, to: 491.6, swap: [[489.55, "v10-historiador-nada.png"]],
      mv: (t) => { const e = outC(lin(t, 485.35, 486.1)), s = lin(t, 490.75, 491.55); return { dx: (1 - e) * 760 + s * s * 900, dy: -Math.abs(Math.sin(t * 8)) * 9 * (1 - e + s) }; } }),
    PD("conde-calmo", cv.x, cv.y, cv.d, cv.hw, { from: 457.85, to: T_SOME + 0.07, mv: chegaC,
      swap: [[459.9, "conde-apresenta.png"], [468.45, "conde-calmo.png"], [471.64, "conde-escuta.png"], [475.68, "conde-surpreso.png"], [477.2, "conde-calmo.png"],
        [482.45, "conde-sorriso.png"], [484.0, "conde-segredo.png"], [486.6, "conde-calmo.png"], [490.8, "conde-apresenta.png"], [494.19, "conde-chapeu.png"]] }),
    // some numa nuvem; o chapéu fica no ar, cai e fica pendurado no canto do quadro
    HD((w, h) => <Fumaca w={w} h={h} t0={T_SOME} />, cv.x, cv.y - 290, cv.d - 0.15, 400, 500, { from: T_SOME, to: T_SOME + 0.8 }),
    { src: "v10-chapeu.png", x: CHAP_C[0], y: CHAP_C[1], h: CHAP_H, d: cv.d - 0.25, from: T_SOME + 0.07,
      mv: (t) => { const p = clamp((t - T_SOME - 0.12) / (T_POUSA - T_SOME - 0.12)), q = t - T_POUSA;
        const quica = q > 0 && q < 0.18 ? -10 * Math.sin((Math.PI * q) / 0.18) : 0;
        return { dx: (CHAP_X1 - CHAP_C[0]) * p, dy: (CHAP_Y1 - CHAP_C[1]) * p * p + quica, rot: -14 + 6 * p + (q > 0 ? 0 : Math.sin(p * 9) * 8) }; } } as Layer,
  ];
};
const Polvo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = clamp(p / 0.15) * (1 - lin(NOW, t0 + 0.5, t0 + 1.2));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const r = w * (0.12 + 0.04 * (i % 3)) * (0.6 + 0.8 * clamp(p / 0.6)), cx = w * (0.25 + 0.1 * i) + Math.sin(p * 2 + i) * w * 0.04, cy = h * (0.75 - 0.5 * clamp(p / 0.9)) - (i % 2) * h * 0.1;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", filter: `blur(${w * 0.02}px)`,
          background: "radial-gradient(circle, rgba(196,170,128,.75) 0, rgba(170,140,100,.45) 45%, rgba(160,130,90,0) 70%)" }} />;
      })}
    </div>
  );
};
const Traca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = Math.abs(Math.sin(NOW * 42));
  return <svg viewBox="0 0 26 18" style={{ width: w, height: h }}>
    <ellipse cx={13} cy={10} rx={2.2} ry={5} fill="#5b4a3a" />
    <path d={`M 12 8 Q ${4} ${2 + 6 * a} 2 ${10 + 2 * a} Z`} fill="#b9a68c" /><path d={`M 14 8 Q ${22} ${2 + 6 * a} 24 ${10 + 2 * a} Z`} fill="#b9a68c" />
  </svg>;
};

// =====================================================================================================================
// A · arquivo (456,65 → 462,55): o quadro desce; a lenda (Capone) e «?»; o Conde entra; «esto:» a manchete real de 1929;
// a foto do hotel com a data; mergulho na foto.
// =====================================================================================================================
// a prisão de 5/7/1929 foi num hotel elegante da Champs-Élysées (a matéria real), não no Crillon do golpe de 1925
// p4 (o chão da frente, d = 6) fica no plano do chão do meio: com a câmera avançando, a laje a 6 subia e cobria as pernas
const CF = "v10-cen-champs-1929", DS_CF = [40, 24.34, 19.78, 15.93, 15.93], D_P = 15.93, HW_P = 828;
const CONDE_P: Fig = { src: "conde-calmo", x: Wp(1040, 805, D_P)[0], yF: Wp(1040, 805, D_P)[1], d: D_P, hw: HW_P };
const FOTO_W = mw(FOTO.X, FOTO.Y, FOTO.d);
const camA: Key[] = [
  KD(456.65, 0, 0, D_B, 1), KD(457.25, -430, -150, D_B, 1.55, "io"), KD(457.62, -470, -175, D_B, 1.8, "o"), KD(457.85, -468, -172, D_B, 1.82, "l"),
  KD(458.75, -120, -20, D_B, 1.15, "io"), KD(459.85, -140, -35, D_B, 1.22, "l"),
  KD(460.3, -262, -205, D_B, 3.0, "o"), KD(461.5, -238, -214, D_B, 3.25, "l"),
];
camA.push(...mergulho(461.55, 462.55 - 1 / 30, [camA[camA.length - 1][1], camA[camA.length - 1][2]], camA[camA.length - 1][3], FOTO_W, FOTO.d, FOTO.hp).slice(1));
const ATM_ARQ = { poeira: 22 };
const sA: Shot = { a: 456.65, b: 462.55, fade: 0, focus: D_B, atmos: { ...ATM_ARQ, seed: 101 }, layers: camadasArquivo(), cam: camA };

// =====================================================================================================================
// B · Paris, 1929, diante do hotel (462,55 → 468,45): os agentes chegam, algemas; «PARÍS · 1929»; os passaportes
// falsos saem do paletó em leque; um se abre: «ROBERT MILLER»; o jornal entra girando e cobre a tela.
// =====================================================================================================================
const AG_A = { x: Wp(848, 810, D_P)[0], yF: Wp(848, 810, D_P)[1] }, AG_B = { x: Wp(1236, 810, D_P)[0], yF: Wp(1236, 810, D_P)[1] };
const pP = (fx: number, fy: number, src = "conde-algemado"): V2 => pt(src, CONDE_P.x, fx, fy, HW_P, CONDE_P.yF);
const caraP = pP(0.511, 0.189), peitoP = pP(0.5, 0.42);
const D_PAS = 13.0, peitoPas: V2 = [(peitoP[0] / D_P) * D_PAS, (peitoP[1] / D_P) * D_PAS]; // o mesmo ponto da tela, mais perto
const LEQUE: [number, number, number][] = [[-250, -170, -28], [-130, -250, -14], [0, -285, 0], [130, -250, 14], [250, -170, 28]];
const T_PAS = 465.25, T_ABRE = 466.81;
const Pasaporte: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.07, background: "linear-gradient(135deg,#1f4a3a,#2f6c54 50%,#163628)", border: `${w * 0.035}px solid #c9a24a`,
    boxShadow: "0 6px 14px rgba(0,0,0,.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: h * 0.08, boxSizing: "border-box" }}>
    <div style={{ width: w * 0.36, height: w * 0.36, borderRadius: "50%", border: `${w * 0.03}px solid #e2c06a`, boxSizing: "border-box" }} />
    <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: w * 0.135, color: "#e8c86e", letterSpacing: w * 0.008 }}>PASAPORTE</div>
  </div>
);
const Abierto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), ab = outC((NOW - T_ABRE) / 0.22), nome = clamp((NOW - 467.29) / 0.55);
  const bw = w * 0.2, bh = h * 0.52, bgW = bw * 1.75, bgH = (bgW * DIM["conde-calmo"].h) / DIM["conde-calmo"].w;
  const pag: React.CSSProperties = { position: "absolute", top: 0, height: h, width: w / 2, background: "linear-gradient(#f3ead2,#e6d7b2)", boxSizing: "border-box", border: "2px solid #b89a5c" };
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scaleX(${0.45 + 0.55 * ab})`, boxShadow: "0 10px 24px rgba(0,0,0,.55)", borderRadius: 6 }}>
      <div style={{ ...pag, left: 0, borderRadius: "6px 0 0 6px" }}>
        <div style={{ position: "absolute", top: h * 0.07, left: 0, right: 0, textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: h * 0.085, color: "#5a4020" }}>PASAPORTE</div>
        <div style={{ position: "absolute", left: (w / 2 - bw) / 2, top: h * 0.26, width: bw, height: bh, border: "2px solid #8a7048", background: `#d8c9a6 url(${staticFile("ecos/conde-calmo.png")}) no-repeat`,
          backgroundSize: `${bgW}px ${bgH}px`, backgroundPosition: `${bw / 2 - 0.509 * bgW}px ${bh * 0.42 - 0.17 * bgH}px`, filter: "sepia(.5)" }} />
      </div>
      <div style={{ ...pag, left: w / 2, borderRadius: "0 6px 6px 0" }}>
        <div style={{ position: "absolute", left: w * 0.04, top: h * 0.2, fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: h * 0.08, color: "#6a5232" }}>Nombre:</div>
        <div style={{ position: "absolute", left: w * 0.04, top: h * 0.32, fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.115, color: "#1c1a18", whiteSpace: "nowrap",
          clipPath: `inset(0 ${(1 - nome) * 100}% 0 0)` }}>ROBERT MILLER</div>
        {[0.56, 0.68, 0.8].map((y, i) => <div key={i} style={{ position: "absolute", left: w * 0.04, top: h * y, width: w * (0.36 - i * 0.05), height: h * 0.018, background: "rgba(90,70,40,.35)" }} />)}
      </div>
    </div>
  );
};
const PAS_W = 92, PAS_H = 126, AB_W = 250, AB_H = 160;
const ABERTO: V2 = [peitoPas[0] * (F / D_PAS) + LEQUE[2][0], peitoPas[1] * (F / D_PAS) + LEQUE[2][1] + 30]; // projeto
const camB: Key[] = [
  K(462.55, [0, 0], 0, 0), K(463.3, Wp(1040, 660, D_P), zk(D_P, 1.35), 0, "io"), K(464.05, Wp(1045, 650, D_P), zk(D_P, 1.42), 0, "l"),
  K(464.35, caraP, zk(D_P, 2.1), 0, "o"), K(464.7, [caraP[0] + 6, caraP[1] + 4], zk(D_P, 2.15), 0, "l"),
  K(465.15, Wp(1030, 480, D_P), zk(D_P, 1.6), 0, "io"), K(465.85, Wp(1040, 560, D_P), zk(D_P, 1.28), 0, "o"), K(466.75, Wp(1042, 555, D_P), zk(D_P, 1.34), 0, "l"),
  KD(467.35, ABERTO[0], ABERTO[1], D_PAS - 0.2, 4.0, "o"), KD(468.2, ABERTO[0] + 8, ABERTO[1] + 3, D_PAS - 0.2, 4.25, "l"), KD(468.6, ABERTO[0] + 8, ABERTO[1] + 3, D_PAS - 0.2, 4.25, "l"),
];
// o jornal que gira e cobre a tela (o mesmo enquadramento abre o plano C)
const PAG = "arquivo/v10-jornal-pagina.jpg", PAG_HS = 2750, T_GIRA = 468.02, T_BC = 468.45;
const pagB = naTela(camB, T_BC, (camB[camB.length - 1][3] as number) + 2, 960, 540, PAG_HS);
const sB: Shot = { a: 462.55, b: T_BC, fade: 0, focus: (t) => (t < 466.8 ? D_P : D_PAS - 0.2),
  layers: [FONT, ...nitido(BGP("prof/" + CF, DS_CF)),
    T("PARÍS · 1929", ...Wp(930, 285, 19.5), 19.5, 46, 464.73, SIGN, 0.4),   // na frente das árvores e da marquise (fatia 2)
    Pg("v10-agente-a", AG_A.x, AG_A.yF, D_P, 771, { mv: (t) => { const e = outC(lin(t, 462.62, 463.35)); return { dx: -(1 - e) * 1350, dy: -Math.abs(Math.sin(t * 8)) * 12 * (1 - e) }; } }),
    Pg("v10-agente-b", AG_B.x, AG_B.yF, D_P, 766, { flip: true, mv: (t) => { const e = outC(lin(t, 462.8, 463.55)); return { dx: (1 - e) * 1000, dy: -Math.abs(Math.sin(t * 8)) * 12 * (1 - e) }; } }),
    { ...Pg(CONDE_P.src, CONDE_P.x, CONDE_P.yF, D_P, HW_P, { life: 0, mv: vida(462.55, 0.7), swap: [[464.11, "conde-algemado.png"]] }) },
    ...LEQUE.map(([ox, oy, r], i): Layer => {
      const t0 = T_PAS + i * 0.06;
      return HD((w, h) => <Pasaporte w={w} h={h} />, peitoPas[0] * (F / D_PAS), peitoPas[1] * (F / D_PAS), D_PAS - i * 0.01, PAS_W, PAS_H, { from: t0, to: i === 2 ? T_ABRE : undefined,
        mv: (t) => { const e = outC(lin(t, t0, t0 + 0.4)); return { dx: ox * e, dy: oy * e + Math.sin(t * 3 + i) * 6 * e, rot: r * e + (1 - e) * 220, s: 0.3 + 0.7 * e }; } });
    }),
    HD((w, h) => <Abierto w={w} h={h} />, ABERTO[0], ABERTO[1], D_PAS - 0.2, AB_W, AB_H, { from: T_ABRE, mv: (t) => ({ s: 0.6 + 0.4 * outC((t - T_ABRE) / 0.25), dy: -30 * (1 - outC((t - T_ABRE) / 0.25)) }) }),
    { src: PAG, x: pagB.x, y: pagB.y, h: pagB.h, d: (camB[camB.length - 1][3] as number) + 2, sharp: true, from: T_GIRA,
      mv: (t) => { const e = outC(lin(t, T_GIRA, T_BC)); return { rot: 900 * (1 - e), s: 0.05 + 0.95 * e, o: clamp((t - T_GIRA) / 0.05) }; } } as Layer],
  cam: camB };

// =====================================================================================================================
// C · arquivo (468,45 → 496,6): o jornal voa e mostra a manchete; «el hombre de Capone»; Guzik; a certidão e o fio
// (Miller); «aprendiz de vendedor»; as tarjas arrancadas e a ficha (Lustig); o historiador e a gaveta vazia; «nos vendió
// hasta su nombre» (VENDIDO); o Conde tira o chapéu e some (historia); o chapéu cai; mergulho no cartão-postal.
// =====================================================================================================================
const HL = ponto(N1, 388, 300);                       // a manchete
const CN = ponto(CERT, 430, 408), CH = ponto(CERT, 785, 55), CO = ponto(CERT, 500, 838), N1V = ponto(N1, 380, 1205), FF = ponto(FICHA, 300, 285);
const cC = caraC("conde-apresenta"), cCh = caraC("conde-chapeu");
const histCara = ptD("v10-historiador-lupa", HIST.x, HIST.y, HIST.d, HIST.hw, 0.494, 0.2);
const camC: Key[] = [
  KD(T_BC, HL[0], HL[1], N1.d, 3.2), KD(469.2, HL[0] + 8, HL[1] + 6, N1.d, 3.0, "io"), KD(469.95, HL[0] + 14, HL[1] + 10, N1.d, 2.9, "l"),
  KD(470.4, -282, -170, D_B, 2.55, "o"), KD(471.3, -278, -164, D_B, 2.5, "l"),
  KD(471.95, -540, 20, D_B, 1.6, "io"), KD(472.8, -532, 26, D_B, 1.66, "l"),
  KD(473.45, -500, 60, D_B, 2.2, "o"), KD(474.55, -494, 64, D_B, 2.3, "l"),
  KD(475.2, -212, -20, D_B, 2.3, "io"), KD(475.68, -214, -24, D_B, 2.6, "o"), KD(476.85, -205, -32, D_B, 2.7, "l"),
  KD(477.45, CN[0], CN[1], CERT.d, 8.0, "io"), KD(478.35, CN[0] + 6, CN[1] + 2, CERT.d, 8.4, "l"),
  KD(479.05, -10, -70, D_B, 3.3, "io"), KD(479.95, -14, -64, D_B, 3.4, "l"),
  KD(480.7, CO[0], CO[1], CERT.d, 7.6, "io"), KD(481.6, CO[0] + 8, CO[1], CERT.d, 7.8, "l"), KD(481.9, CO[0] + 10, CO[1], CERT.d, 8.6, "o"), KD(482.15, CO[0] + 11, CO[1], CERT.d, 8.5, "l"),
  KD(482.6, -30, 0, D_B, 3.25, "io"), KD(482.95, -34, -2, D_B, 3.3, "l"),
  KD(483.4, N1V[0], N1V[1], N1.d, 6.0, "io"), KD(484.25, N1V[0] + 4, N1V[1], N1.d, 6.2, "l"),
  KD(484.55, FF[0], FF[1], FICHA.d, 5.2, "o"), KD(485.15, FF[0] + 2, FF[1] + 4, FICHA.d, 6.6, "l"),
  KD(485.95, histCara[0] - 60, histCara[1] + 120, HIST.d, 1.45, "io"), KD(487.3, histCara[0] - 20, histCara[1] + 40, HIST.d, 2.0, "l"),
  K(488.35, [600, -150], 3.0, 0, "io"), K(489.2, [620, -140], 3.2, 0, "l"),     // o historiador na frente, a cidade na janela
  K(489.55, [180, 90], 1.3, 0, "io"), K(490.5, [160, 80], 1.25, 0, "l"),        // a gaveta vazia e ele
  KD(491.3, cC[0] - 40, cC[1] + 60, CONDE_ARQ.d, 1.9, "io"), KD(492.6, cC[0] - 70, cC[1] + 80, CONDE_ARQ.d, 1.85, "l"),
  KD(493.45, -60, 20, D_B, 2.3, "io"), KD(493.95, -110, 30, D_B, 2.75, "o"), KD(494.2, -108, 30, D_B, 2.7, "l"),
  KD(494.7, cCh[0], cCh[1] + 20, CONDE_ARQ.d, 2.5, "io"), KD(495.6, cCh[0] - 10, cCh[1] + 70, CONDE_ARQ.d, 2.2, "l"),
  KD(495.9, cCh[0] - 20, cCh[1] + 120, CONDE_ARQ.d, 2.05, "o"), KD(496.1, 0, 85, D_B, 1.8, "io"),
];
camC.push(...mergulho(496.15, 496.6 - 1 / 30, [camC[camC.length - 1][1], camC[camC.length - 1][2]], camC[camC.length - 1][3], mw(POSTAL.X, POSTAL.Y, POSTAL.d), POSTAL.d, POSTAL.hp).slice(1));
// a página do jornal cobre a tela na costura e voa para a esquerda
const D_PAGC = (camC[0][3] as number) + 2, pagC = naTela(camC, T_BC, D_PAGC, 960, 540, PAG_HS);
const sC: Shot = { a: T_BC, b: 496.6, fade: 0, focus: (t) => (t > 485.5 && t < 491 ? D_HIST : D_B), hits: [475.68, 481.75, 484.55, T_SOME],
  atmos: { ...ATM_ARQ, seed: 117 },
  layers: [...camadasArquivo(),
    { src: PAG, x: pagC.x, y: pagC.y, h: pagC.h, d: D_PAGC, sharp: true, to: 468.8,
      mv: (t) => { const p = clamp((t - T_BC) / 0.32), e = p * p; return { dx: (-2800 * e * pagC.dist) / D_PAGC, dy: (-300 * e * pagC.dist) / D_PAGC, rot: -38 * e, s: 1 + 0.25 * e }; } } as Layer],
  cam: camC };

// =====================================================================================================================
// D · tela final (496,6 → 510): a torre à noite, câmera lenta; estrelas que piscam e o rio que brilha. Livres: os terços
// da esquerda e da direita (cartões de vídeo, ≈ 560 × 315 cada) e o centro de baixo (inscrever-se). Sem texto.
// =====================================================================================================================
const TN = "v10-cen-torre-noite";
// fatias (prof/v10-cen-torre-noite-prof.json): p1 saiu vazia; p0 fundo e p2 céu com a cidade (40), p3 torre e rio (19,66), p4 cais (6)
const TN_FATIAS: [number, number][] = [[0, 40], [2, 40], [3, 19.66], [4, 6.0]];
const torreNoite = (): Layer[] => TN_FATIAS.map(([i, d]) => ({ src: `prof/${TN}-p${i}.png`, x: 0, y: 0, h: 1400, d, sharp: true, ...(i === 0 ? { cover: 1536 / 1024 } : {}) }));
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const Estrelas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 46 }, (_, i) => {
        let x = r01(i, 1) * w; const y = r01(i, 2) * h * 0.62;
        if (Math.abs(x - w / 2) < w * 0.1) x += (x < w / 2 ? -1 : 1) * w * 0.12;
        const r = 1.6 + r01(i, 3) * 2.6, o = 0.25 + 0.75 * Math.pow(Math.abs(Math.sin(NOW * (0.6 + r01(i, 4) * 1.6) + i * 1.7)), 3);
        return <div key={i} style={{ position: "absolute", left: x - r * 3, top: y - r * 3, width: r * 6, height: r * 6, borderRadius: "50%", opacity: o,
          background: "radial-gradient(circle, rgba(255,250,225,1) 0, rgba(255,240,200,.65) 22%, rgba(255,240,200,0) 60%)" }} />;
      })}
    </div>
  );
};
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen" }}>
      {Array.from({ length: 34 }, (_, i) => {
        const perto = i < 20, x0 = perto ? w * (0.45 + (r01(i, 5) - 0.5) * 0.14) : r01(i, 6) * w, y = r01(i, 7) * h;
        const x = x0 + Math.sin(NOW * (0.7 + r01(i, 8)) + i) * 14, o = 0.15 + 0.85 * Math.abs(Math.sin(NOW * (1 + r01(i, 9) * 1.4) + i * 2.1));
        const L = (perto ? 26 : 14) + r01(i, 10) * 30;
        return <div key={i} style={{ position: "absolute", left: x - L / 2, top: y, width: L, height: 2.4, borderRadius: 2, opacity: o * (perto ? 0.9 : 0.5),
          background: "linear-gradient(90deg, rgba(255,214,120,0), rgba(255,226,150,1), rgba(255,214,120,0))" }} />;
      })}
    </div>
  );
};
const sD: Shot = { a: 496.6, b: 510, fade: 0, focus: 19.66,
  layers: [...torreNoite(),
    HD((w, h) => <Estrelas w={w} h={h} />, 0, dz(0, 230)[1], 39.5, 2000, 700),
    HD((w, h) => <Brilho w={w} h={h} />, dz(768, 0)[0], dz(0, 790)[1], 19.4, 2000, 230)],
  // deriva contínua: com duas chaves "io" a câmera parava ≈ 1 s no meio (quadro parado em 502,8–503,9, revisão de 10/12)
  cam: [K(496.6, [0, 0], 0, 0), K(510, [16, -44], 1.6, 0, "l")] };

export const SHOTS: Shot[] = [sA, sB, sC, sD];
