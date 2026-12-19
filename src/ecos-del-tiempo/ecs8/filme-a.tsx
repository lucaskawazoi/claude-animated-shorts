// ECS8 · capítulo A (0 → T_B = 39,967 s · gancho, origen, caida), preso às palavras da voz final (palavras.json).
//   MAR0  quadro 0 = mar0() (0–2,73): a câmera entra devagar até a balsa («balsa» 2,14)
//   SAL   corte seco em «Lo» (2,73–4,5): o general prende a medalha; «héroe» 3,83 o flash dos fotógrafos (impacto) →
//         mergulho no clarão do flash
//   RED1  a redação (4,5–6,57): Velasco conta («contó», «verdad»), um jornal dobrado na mesa → mergulho no jornal
//   PUE   a porta do jornal à noite (6,57–8,4): as folhas da porta (recortadas da própria pintura) fecham, corrente e
//         cadeado; «cerrado» 7,74 carimbo (impacto) → mergulho no cadeado
//   RED2  o repórter datilografa (8,4–10,03), pílula «SEGÚN EL REPORTERO» → mergulho na folha da máquina
//   MESA  a mesa vista de cima (10,03–14,3): três fotos caem (prueba · dio · dieron), «?» dourado nas caixas borradas atrás
//         dos marinheiros em «fotos» 12,24 → mergulho na 3ª foto (sépia vira cor) → o cais
//   MUE   o cais de Mobile (14,3–24,87): o destróier, cartão real do Caldas 16,6–19,4; a caixa que o guindaste sobe leva o
//         estêncil «MOBILE» / «1955»; faíscas de solda no casco («8 MESES»); mergulho numa caixa do cais
//   CUB   o convés (24,87–39,97): céu limpo, o horizonte inclina 6° e fica; Velasco agarrado (faixa do nome); «lado» 36,15
//         giro forte + o mar sobe pela amurada; as caixas deslizam; «8» cinza e oito marinheiros caem; Velasco cai no
//         mar, respingo → mergulho no respingo (portal com o cen-mar vazio, a câmera se endireita) → B
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, BG, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Hc, KV, ver, dP, mvs, aparece, PecaImg, largura, portal } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { mar0, CEN_MAR } from "./quadro0";
import { OURO, CINZA, VERMELHO, T_B, U, q } from "./tempos";

// ---------- costuras internas ----------
const T_SAL = q(82), T_RED = q(135), T_PUE = q(197), T_RED2 = q(252), T_MESA = q(301), T_MUE = q(429), T_CUB = q(746);

// ---------- cenas ----------
const SAL = cena("cen-salon", [40, 37.97, 28.5, 12.62, 6], 1024, 1536);
const RED = cena("cen-redaccion", [40, 31.25, 16.61, 7.72, 6], 1024, 1536);
const PUE = cena("cen-puerta", [40, 17.76, 17.76, 12.48, 6], 1024, 1536); // «seguro»: a câmera anda de lado
const MESA = cena("cen-mesa", [], 1024, 1536); // vista de cima: plana (o .jpg inteiro)
const MUE = cena("cen-muelle", [40, 17.77, 17.77, 12.12, 6], 1024, 1536); // «seguro»
const CUB = cena("cen-cubierta", [40, 21.34, 11.09, 8.54, 6], 1024, 1536);

// ---------- ajudantes (copiados do ECS7 longo, capítulo A) ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const r01 = (i: number, s: number) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
const Num: React.FC<{ w: number; h: number; ts: number[]; txt: string[]; cor?: string }> = ({ w, h, ts, txt, cor = OURO }) => {
  const NOW = useNow();
  let i = -1;
  ts.forEach((a, k) => { if (NOW >= a) i = k; });
  if (i < 0) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - ts[i]) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #3b4046, #101215)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px ${cor === OURO ? "rgba(255,190,60,.85)" : "rgba(0,0,0,.6)"}, 0 ${h * 0.05}px 0 rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt[i]}</span>
    </div>
  );
};
const num = (c: Cena, p: V2, d: number, s: number, ts: number[], txt: string[], cor?: string, extra: Partial<Layer> = {}) =>
  Hc(c, (w, h) => <Num w={w} h={h} ts={ts} txt={txt} cor={cor} />, p, d, s, s, { from: ts[0], ...extra });
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06 * fs / 0.6}px solid ${OURO}`, borderRadius: h * 0.16 * Math.min(1, fs / 0.6), padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: fs < 0.6 ? 1.12 : 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 * fs / 0.6 }}>{t}</div>
    </div>
  );
};
// portal redondo (íris): nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
type Port = { alvo: V2; hp: number; d: number };
const mergulho = (t0: number, t1: number, de: Cam, P: Port) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// o mesmo partindo de uma câmera girada r0 graus: ela se endireita durante o mergulho (o portal enche reto)
const mergulhoR = (t0: number, t1: number, de: Cam, r0: number, P: Port): Key[] => {
  const ks = mergulho(t0, t1, de, P);
  return ks.map((k, i) => [k[0], k[1], k[2], k[3], r0 * (1 - i / (ks.length - 1)), k[5]] as Key);
};
const Respingo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t0 + 0.6), e = outC(p);
  if (NOW < t0 || p >= 1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * (0.5 - 0.5 * e), top: h * (0.5 - 0.18 * e), width: w * e, height: h * 0.36 * e, borderRadius: "50%",
        border: `${h * 0.05}px solid rgba(235,245,255,${0.9 * (1 - p)})` }} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 6) * Math.PI, r = w * 0.45 * p;
        return <div key={i} style={{ position: "absolute", left: w / 2 - Math.cos(a) * r - h * 0.05, top: h * 0.5 - Math.sin(a) * h * 1.3 * p + h * 1.6 * p * p - h * 0.05,
          width: h * 0.1, height: h * 0.1, borderRadius: "50%", background: `rgba(235,245,255,${1 - p})` }} />; })}
    </div>
  );
};

// ---------- peças em HTML deste capítulo ----------
// clarão do flash: estoura em t0 e apaga em ≈ 0,5 s (o portal da redação abre dentro dele)
const Clarao: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), u = NOW - t0;
  if (u < 0) return null;
  const s = 0.35 + 0.65 * outC(u / 0.09), o = u < 0.12 ? 1 : Math.max(0.55, 1 - (u - 0.12) / 0.5);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: o, transform: `scale(${s})`,
    background: "radial-gradient(circle, rgba(255,255,255,1) 0, rgba(255,252,235,.95) 22%, rgba(255,245,210,.55) 45%, rgba(255,240,200,0) 70%)" }} />;
};
// carimbo legível sobre fundo escuro (o Stamp do kit usa multiply e some na madeira)
const Carimbo: React.FC<{ w: number; h: number; txt: string; t0: number; rot?: number }> = ({ w, h, txt, t0, rot = -8 }) => {
  const NOW = useNow(), k = 1 + 1.1 * (1 - outC((NOW - t0) / 0.12)), fs = h * 0.56;
  if (NOW < t0) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: VERMELHO, background: "rgba(246,240,228,.93)", border: `${fs * 0.1}px solid ${VERMELHO}`,
        borderRadius: fs * 0.14, padding: `${fs * 0.14}px ${fs * 0.28}px ${fs * 0.02}px`, transform: `rotate(${rot}deg) scale(${k})`, boxShadow: "0 10px 26px rgba(0,0,0,.55)",
        whiteSpace: "nowrap", letterSpacing: fs * 0.04, opacity: clamp((NOW - t0) / 0.04) }}>{txt}</div>
    </div>
  );
};
// jornal dobrado (blocos cinza, nenhuma letra)
const Periodico: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#efe8d6", boxShadow: "0 6px 14px rgba(0,0,0,.5)", transform: "rotate(-7deg)", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.08, height: h * 0.16, background: "#3a352e" }} />
    <div style={{ position: "absolute", left: w * 0.08, width: w * 0.38, top: h * 0.32, height: h * 0.32, background: "#8d8678" }} />
    {[0.32, 0.42, 0.52, 0.62, 0.72, 0.82].map((y, i) => <div key={i} style={{ position: "absolute", left: w * 0.52, right: w * 0.08, top: h * y, height: h * 0.04, background: "#a59e90" }} />)}
    {[0.72, 0.82].map((y, i) => <div key={i} style={{ position: "absolute", left: w * 0.08, width: w * 0.38, top: h * y, height: h * 0.04, background: "#a59e90" }} />)}
    <div style={{ position: "absolute", left: w * 0.5, top: 0, bottom: 0, width: 2, background: "rgba(0,0,0,.18)" }} />
  </div>
);
// as folhas da porta do jornal, recortadas da própria pintura (fechadas = a pintura exata); abertas mostram a luz de dentro
const PORTA = { x: 600, y: 345, w: 190, h: 605 };
const T_FECHA = [6.62, 7.28] as const;
const Portas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = outC(lin(NOW, T_FECHA[0], T_FECHA[1])), ang = 74 * (1 - p), k = w / PORTA.w;
  const folha = (lado: number): React.CSSProperties => ({ position: "absolute", top: 0, width: w / 2, height: h, left: lado < 0 ? 0 : w / 2,
    backgroundImage: `url(${img("cen-puerta.jpg")})`, backgroundSize: `${1024 * k}px ${1536 * k}px`,
    backgroundPosition: `${-(PORTA.x + (lado < 0 ? 0 : PORTA.w / 2)) * k}px ${-PORTA.y * k}px`,
    transformOrigin: lado < 0 ? "0% 50%" : "100% 50%", transform: `perspective(${w * 2.5}px) rotateY(${lado < 0 ? ang : -ang}deg)`,
    filter: `brightness(${1 - 0.3 * (1 - p)})` });
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {p < 1 ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#ffd98a, #f2a74a)", opacity: 1 - p }} /> : null}
      <div style={folha(-1)} /><div style={folha(1)} />
    </div>
  );
};
const PortasNaFoto: React.FC = () => <div style={{ position: "absolute", left: PORTA.x, top: PORTA.y }}><Portas w={PORTA.w} h={PORTA.h} /></div>;
// corrente em X sobre a porta e o cadeado que cai
const T_CORR = 7.3, T_CAD = 7.48;
const Corrente: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = lin(NOW, T_CORR, T_CORR + 0.18), c = lin(NOW, T_CAD, T_CAD + 0.12);
  if (NOW < T_CORR) return null;
  const elo = { fill: "none", stroke: "#9aa0a6", strokeWidth: 9, strokeDasharray: "26 10", strokeLinecap: "round" as const, pathLength: 1 };
  return (
    <svg width={w} height={h} viewBox="0 0 210 260" style={{ overflow: "visible" }}>
      <path d="M8 40 L202 220" {...elo} strokeDasharray={`${p} 1`} pathLength={1} style={{ filter: "drop-shadow(0 3px 2px rgba(0,0,0,.7))" }} />
      <path d="M202 40 L8 220" {...elo} strokeDasharray={`${p} 1`} pathLength={1} style={{ filter: "drop-shadow(0 3px 2px rgba(0,0,0,.7))" }} />
      {NOW >= T_CAD ? (
        <g transform={`translate(105 ${150 - 60 * (1 - outC(c))})`}>
          <path d="M-20 -22 L-20 -42 A20 20 0 0 1 20 -42 L20 -22" fill="none" stroke="#b8bec4" strokeWidth={9} />
          <rect x={-32} y={-26} width={64} height={52} rx={9} fill="#3d4247" stroke="#16181a" strokeWidth={5} />
          <circle cx={0} cy={-4} r={6} fill="#16181a" /><rect x={-2.5} y={-2} width={5} height={14} fill="#16181a" />
        </g>
      ) : null}
    </svg>
  );
};
// «?» dourado (desenhado dentro das fotos, em px da pintura da cena da foto)
const Interroga: React.FC<{ x: number; y: number; t0: number; fs?: number }> = ({ x, y, t0, fs = 230 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 0.7 * (1 - outC((NOW - t0) / 0.22)), dy = 8 * Math.sin((NOW - t0) * 4);
  return <div style={{ position: "absolute", left: x - fs * 0.4, top: y - fs * 0.55 + dy, width: fs * 0.8, height: fs, display: "flex", alignItems: "center", justifyContent: "center",
    transform: `scale(${k})`, fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: OURO, WebkitTextStroke: `${fs * 0.06}px #000`, paintOrder: "stroke fill",
    textShadow: "0 0 30px rgba(255,190,60,.95)" }}>?</div>;
};
// pedaço borrado da pintura (as caixas atrás dos marinheiros, fora de foco na foto)
const Borrao: React.FC<{ c: string; x: number; y: number; w: number; h: number; b?: number }> = ({ c, x, y, w, h, b = 10 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, backgroundImage: `url(${img(c + ".jpg")})`, backgroundSize: "1024px 1536px",
    backgroundPosition: `${-x}px ${-y}px`, filter: `blur(${b}px)` }} />
);
// faíscas de solda («en reparación»): rajadas de pontos que saem de um ponto e caem
const Faiscas: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow();
  if (NOW < t0 || NOW > t1) return null;
  const pts: React.ReactNode[] = [];
  for (let b = 0; b < 3; b++) {
    const ciclo = (NOW - t0) * 2.6 + b / 3, u = ciclo - Math.floor(ciclo), n = Math.floor(ciclo);
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * (0.05 + 0.9 * r01(i, n * 3 + b)), v = 0.3 + 0.5 * r01(i + 20, n + b);
      const x = w / 2 + Math.cos(a) * v * w * u, y = h * 0.3 + Math.sin(a) * v * h * 0.5 * u + h * 0.9 * u * u, s = w * 0.08 * (1 - u);
      pts.push(<div key={`${b}-${i}`} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%",
        background: i % 3 ? "#ffd36b" : "#fff6dc", boxShadow: `0 0 ${s * 2}px rgba(255,170,60,.9)` }} />);
    }
  }
  const fl = 0.7 + 0.3 * Math.sin(NOW * 37);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w / 2 - w * 0.12, top: h * 0.3 - w * 0.12, width: w * 0.24, height: w * 0.24, borderRadius: "50%", opacity: fl,
        background: "radial-gradient(circle, #ffffff 0, rgba(190,230,255,.9) 25%, rgba(120,190,255,0) 70%)" }} />
      {pts}
    </div>
  );
};
// a caixa que o guindaste sobe, com o estêncil do porto pintado na madeira: «MOBILE» em «Mobile», «1955» em «1955»
// conserto 1: o estêncil apaga antes do mergulho (23,85–24,1), para não virar letra gigante cortada nem ficar sob o portal
const T_MOBILE = 17.44, T_1955 = 19.02, T_APAGA = 23.85;
const CajaGrua: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), bh = (w * 827) / 813, o = 1 - lin(NOW, T_APAGA, T_APAGA + 0.25);
  const pop = (a: number) => (NOW < a ? 0 : 1 + 0.35 * (1 - outC((NOW - a) / 0.18)));
  const linha = (txt: string, a: number, top: number): React.ReactNode => NOW < a || o <= 0 ? null : (
    <div style={{ position: "absolute", left: 0, top, width: w, textAlign: "center", fontFamily: "Baloo", fontSize: w * 0.2, lineHeight: 1, color: "#f6efdc",
      WebkitTextStroke: `${w * 0.016}px #1e1818`, paintOrder: "stroke fill", transform: `scale(${pop(a)})`, letterSpacing: w * 0.01, opacity: o }}>{txt}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w / 2 - w * 0.012, top: 0, width: w * 0.024, height: h - bh + w * 0.04, background: "#2b2520" }} />
      <Img src={img("obj-caja")} maxRetries={10} style={{ position: "absolute", left: 0, top: h - bh, width: w, height: bh }} />
      {linha("MOBILE", T_MOBILE, h - bh + bh * 0.24)}
      {linha("1955", T_1955, h - bh + bh * 0.52)}
    </div>
  );
};
// o mar que sobe pela amurada em «lado» (onda em código, com espuma; balança devagar)
const Onda: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = 10 * Math.sin(NOW * 4.2), s2 = 8 * Math.sin(NOW * 3.1 + 1);
  const crista = `M-20 ${200 + s} C 110 ${95 + s2} 250 ${55 - s} 380 ${135 + s2} C 470 ${190 - s} 560 ${150 + s} 660 ${250 + s2}`;
  return (
    <svg width={w} height={h} viewBox="0 0 640 600" preserveAspectRatio="none" style={{ overflow: "visible" }}>
      <defs><linearGradient id="ondaA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f86b8" /><stop offset="0.5" stopColor="#1b5d8c" /><stop offset="1" stopColor="#0f3a5c" /></linearGradient></defs>
      <path d={`${crista} L 660 640 L -20 640 Z`} fill="url(#ondaA)" stroke="#0b2236" strokeWidth={9} />
      <path d={crista} fill="none" stroke="#f3f8fb" strokeWidth={24} strokeLinecap="round" />
      {[[70, 150], [160, 105], [250, 80], [330, 110], [430, 165], [530, 175], [600, 215]].map(([x, y], i) =>
        <circle key={i} cx={x} cy={y + (i % 2 ? s : s2) - 12} r={10 + 5 * r01(i, 3)} fill="#ffffff" stroke="#0b2236" strokeWidth={5} />)}
      {[[120, 300], [300, 260], [480, 330], [200, 460], [420, 520]].map(([x, y], i) =>
        <path key={i} d={`M${x - 50} ${y + s2} q 25 -18 50 0 t 50 0`} fill="none" stroke="rgba(220,240,255,.55)" strokeWidth={8} strokeLinecap="round" />)}
    </svg>
  );
};

// =====================================================================================================================
// MAR0 · 0 → 2,73 · «Un marinero de veinte años sobrevivió diez días solo en una balsa.» Quadro 0 = mar0() (o laço do D
// termina nele); a câmera entra devagar até a balsa e segura nela até o corte seco.
// =====================================================================================================================
const sMAR0 = { a: 0, b: T_SAL, fade: 0, focus: 10, layers: mar0(),
  cam: [KV(0, [0, 0, 0]), KV(2.2, ver(CEN_MAR, [512, 905], 7.4, 1.36), 0, "io"), KV(T_SAL, ver(CEN_MAR, [512, 902], 7.4, 1.4), 0, "l")] };

// =====================================================================================================================
// SAL · 2,73 → 4,5 · «Lo recibieron como a un héroe.» Corte seco em «Lo»: o general prende a medalha no peito de Velasco;
// «héroe» (3,83) a câmera abre e o flash dos fotógrafos estoura (impacto) → mergulho no clarão do flash.
// =====================================================================================================================
const FOT: Pc = { src: "fotografos", px: 308, py: 960, ph: 320, d: 12.55, flip: true, base: true };
const VME: Pc = { src: "velasco-medalla", px: 545, py: 1150, ph: 560, d: 12.2, base: true };
const GEN: Pc = { src: "general-medalla", px: 740, py: 1152, ph: 575, d: 12.25, base: true };
const HEROE = 3.83;
const FLASH: V2 = [408, 659];
// a redação no 1º quadro de RED1 (o que o portal do flash mostra)
const VCU: Pc = { src: "velasco-cuenta", px: 760, py: 1385, ph: 560, d: 5.9, base: true };
const JORNAL: V2 = [560, 905];
const RedFoto1: React.FC = () => <>
  <div style={{ position: "absolute", left: JORNAL[0] - 65, top: JORNAL[1] - 43 }}><Periodico w={130} h={86} /></div>
  <PecaImg p={VCU} />
</>;
const WF = iris(SAL, FLASH, 12.2, 70, 3.98, T_RED - U, RED, <RedFoto1 />);
const KF: Cam = ver(SAL, [505, 845], 12.3, 1.06);
const sSAL = { a: T_SAL, b: T_RED, fade: 0, hits: [HEROE], flash: [HEROE], linhas: false, focus: 12.25, desf: () => 1,
  layers: [FONT, ...fatias(SAL),
    L(SAL, FOT, { mv: (t: number): Mv => ({ rot: 1.5 * Math.sin(t * 3.1), dy: -dP(SAL, 6) * bump(t, HEROE, 0.12) }) }),
    L(SAL, VME, { mv: (t: number): Mv => ({ rot: 0.8 * Math.sin(t * 2.3), s: 1 + 0.04 * bump(t, HEROE + 0.05, 0.12) }) }),
    L(SAL, GEN, { mv: (t: number): Mv => ({ dx: -dP(SAL, 48) * outC(lin(t, 2.85, 3.3)) + dP(SAL, 28) * outC(lin(t, 3.75, 4.2)), rot: -2 * bump(t, 3.3, 0.15) }) }),
    Hc(SAL, (w, h) => <Clarao w={w} h={h} t0={HEROE} />, FLASH, 12.22, 420, 420, { from: HEROE }),
    WF.layer],
  cam: [KV(T_SAL, ver(SAL, [645, 850], 12.25, 1.25)), KV(3.6, ver(SAL, [635, 855], 12.25, 1.27), 0, "l"),
    KV(3.97, ver(SAL, [520, 850], 12.3, 1.04), 0, "o"), KV(4.08, KF, 0, "l"), ...mergulho(4.08, T_RED - U, KF, WF).slice(1)] };

// =====================================================================================================================
// RED1 · 4,5 → 6,57 · «Pero cuando contó qué pasó de verdad en su barco,» Velasco conta na redação (gesto em «contó» e
// «verdad»); um jornal dobrado na mesa → mergulho no jornal → a porta do jornal.
// =====================================================================================================================
const PueFoto: React.FC = () => <PortasNaFoto />;
const WJ = iris(RED, JORNAL, 7.58, 60, 6.05, T_PUE - U, PUE, <PueFoto />);
const KJ: Cam = ver(RED, [600, 950], 7.6, 1.22);
const sRED1 = { a: T_RED, b: T_PUE, fade: 0, focus: 5.9, desf: desf(T_RED),
  layers: [FONT, ...fatias(RED),
    Hc(RED, (w, h) => <Periodico w={w} h={h} />, JORNAL, 7.6, 130, 86),
    L(RED, VCU, { mv: (t: number): Mv => ({ rot: -2.6 * bump(t, 4.97, 0.15) - 2.6 * bump(t, 5.7, 0.15) + 0.5 * Math.sin((t - T_RED) * 2.2) * lin(t, T_RED, T_RED + 0.3),
      dy: -dP(RED, 5) * (bump(t, 4.97, 0.15) + bump(t, 5.7, 0.15)) }) }),
    WJ.layer],
  cam: [KV(T_RED, [0, 0, 0]), KV(5.15, ver(RED, [705, 1010], 5.9, 1.3), 0, "o"), KV(5.85, ver(RED, [712, 1005], 5.9, 1.33), 0, "l"),
    KV(6.05, KJ, 0, "io"), ...mergulho(6.05, T_PUE - U, KJ, WJ).slice(1)] };

// =====================================================================================================================
// PUE · 6,57 → 8,4 · «el periódico que lo publicó acabó cerrado,» A porta do jornal à noite: as folhas fecham (6,62–7,28),
// corrente em X (7,3) e cadeado (7,48); «cerrado» (7,74) carimbo vermelho (impacto) → mergulho no cadeado → o repórter.
// =====================================================================================================================
const CERRADO = 7.74;
const REP: Pc = { src: "reportero-escribe", px: 270, py: 1385, ph: 600, d: 5.85, flip: true, base: true };
const Red2Foto: React.FC = () => <PecaImg p={REP} />;
const CAD: V2 = [695, 700];
const WC = iris(PUE, CAD, 17.5, 60, 8.0, T_RED2 - U, RED, <Red2Foto />);
const KC: Cam = ver(PUE, [588, 700], 17.76, 1.1);
const sPUE = { a: T_PUE, b: T_RED2, fade: 0, hits: [CERRADO], flash: [], linhas: false, focus: 17.7, desf: desf(T_PUE),
  layers: [FONT, ...fatias(PUE),
    Hc(PUE, (w, h) => <Portas w={w} h={h} />, [PORTA.x + PORTA.w / 2, PORTA.y + PORTA.h / 2], 17.7, PORTA.w, PORTA.h),
    Hc(PUE, (w, h) => <Corrente w={w} h={h} />, [695, 700], 17.62, 210, 260, { from: T_CORR }),
    Hc(PUE, (w, h) => <Carimbo w={w} h={h} txt="CERRADO" t0={CERRADO} />, [560, 760], 17.4, 440, 150, { from: CERRADO, to: 8.06, mv: aparece(CERRADO, 0.01, 7.96, 0.08) }),
    WC.layer],
  cam: [KV(T_PUE, [0, 0, 0]), KV(7.3, ver(PUE, [585, 705], 17.76, 1.08), 0, "io"), KV(7.97, KC, 0, "l"), ...mergulho(8.0, T_RED2 - U, KC, WC).slice(1)] };

// =====================================================================================================================
// RED2 · 8,4 → 10,03 · «según el reportero que lo escribió.» O repórter datilografa (pílula «SEGÚN EL REPORTERO») →
// mergulho na folha da máquina → a mesa vista de cima.
// =====================================================================================================================
const PAPEL_MAQ: V2 = [395, 971];
const WT = iris(RED, PAPEL_MAQ, 5.83, 60, 9.58, T_MESA - U, MESA);
const KT: Cam = ver(RED, [300, 990], 5.85, 1.4);
const sRED2 = { a: T_RED2, b: T_MESA, fade: 0, focus: 5.85, desf: desf(T_RED2),
  layers: [FONT, ...fatias(RED),
    L(RED, REP, { mv: (t: number): Mv => { const a = lin(t, T_RED2, T_RED2 + 0.25) * (1 - lin(t, 9.5, 9.6));
      return { dy: -dP(RED, 3) * a * Math.abs(Math.sin((t - T_RED2) * 13)), rot: 0.7 * a * Math.sin((t - T_RED2) * 6.5) }; } }),
    WT.layer],
  cam: [KV(T_RED2, [0, 0, 0]), KV(9.0, ver(RED, [292, 1000], 5.85, 1.35), 0, "o"), KV(9.55, KT, 0, "l"), ...mergulho(9.58, T_MESA - U, KT, WT).slice(1)] };

// =====================================================================================================================
// MESA · 10,03 → 14,3 · «Y la prueba no la dio él. La dieron las fotos de otros marineros del barco.» Três fotos em sépia
// caem na mesa (prueba · dio · dieron); nas duas do convés, atrás dos marinheiros, as caixas fora de foco e um «?» dourado
// em «fotos»; a 3ª é os mesmos três no cais de Mobile: a câmera mergulha nela e a sépia vira cor.
// =====================================================================================================================
const G1: Pc = { src: "marineros-grupo", px: 560, py: 1180, ph: 460, d: 10, base: true };
const G2: Pc = { src: "marineros-grupo", px: 470, py: 1150, ph: 420, d: 10, flip: true, base: true };
// no cais (foto 3 e plano MUE). Conserto 1: menor e mais à direita (x 262–528), para caber INTEIRO em todo o plano MUE
// (a câmera agora fica centrada, x ≈ 520–548; antes ia a x 650 e cortava o marinheiro da esquerda na borda)
const GRP: Pc = { src: "marineros-grupo", px: 395, py: 1150, ph: 340, d: 11.9, base: true };
const FOTOS = 12.24;
const cai = (t1: number, rot0: number, dx: number) => (t: number): Mv => {
  const p = lin(t, t1 - 0.28, t1), q1 = 1 - outC(p);
  return { s: 1 + 0.7 * q1, rot: rot0 * q1, dx: dP(MESA, dx) * q1, dy: -dP(MESA, 60) * q1, o: t < t1 - 0.28 ? 0 : 1 };
};
const P1 = portal(MESA, [300, 560], 9.99, 330, 9 / 16, CUB, <><Borrao c="cen-cubierta" x={640} y={380} w={384} h={600} /><PecaImg p={G1} /><Interroga x={790} y={600} t0={FOTOS} /></>,
  { moldura: "foto", sepia: [999, 1000], from: 10.08, mv: mvs((t) => ({ rot: -9 }), cai(10.36, -25, -140)) });
const P2 = portal(MESA, [690, 690], 9.985, 330, 9 / 16, CUB, <><Borrao c="cen-cubierta" x={0} y={330} w={360} h={700} /><PecaImg p={G2} /><Interroga x={250} y={600} t0={FOTOS + 0.1} /></>,
  { moldura: "foto", sepia: [999, 1000], from: 10.83, mv: mvs((t) => ({ rot: 8 }), cai(11.11, 30, 160)) });
const P3 = portal(MESA, [470, 930], 9.98, 340, 9 / 16, MUE, <><div style={{ position: "absolute", left: 620 - 85, top: 400 - 600 }}><CajaGrua w={170} h={1200} /></div><PecaImg p={GRP} /></>,
  { moldura: "foto", sepia: [13.5, 14.2], from: 11.65, mv: mvs((t) => ({ rot: -4 * (1 - outC(lin(t, 12.95, 13.45))) }), cai(11.93, -20, -60)) });
const K3: Cam = ver(MESA, [470, 930], 10, 1.32);
const sMESA = { a: T_MESA, b: T_MUE, fade: 0, focus: 10,
  layers: [FONT, BG("cen-mesa", 10, 2400, 0, 1024 / 1536), P1.layer, P2.layer, P3.layer],
  cam: [KV(T_MESA, [0, 0, 0]), KV(11.25, ver(MESA, [485, 700], 10, 1.06), 0, "io"), KV(12.6, ver(MESA, [500, 735], 10, 1.1), 0, "l"),
    KV(13.38, K3, 0, "io"), ...mergulho(13.42, T_MUE - U, K3, P3).slice(1)] };

// =====================================================================================================================
// MUE · 14,3 → 24,87 · «Para entenderlo, hay que subir a un barco de guerra colombiano, el Caldas, en Mobile, Alabama, en
// febrero de 1955. Llevaba ocho meses ahí, en reparación. Y volvía a casa con la cubierta llena de cajas.»
// =====================================================================================================================
const CAJA_CUB: V2 = [612, 655]; // a caixa do guindaste, já no alto (conserto 1: madeira lisa abaixo do estêncil, que já apagou)
// conserto 1: o halo do mastro. A p1 do cen-muelle guarda uma cópia pálida do mastro e da superestrutura, maior que a da p2,
// e buracos em volta: com p1 = p2 = 17,77 («seguro») a sobra aparece como contorno claro. Por cima de p1/p2, na MESMA
// profundidade e com o mesmo desfoque, vai a pintura inteira recortada acima de tudo o que é p3/p4 (prédio da esquerda a
// partir de y 650, proa a partir de y 740): ali o resultado é a pintura exata, como dentro da foto 3.
const CeuMuelle: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, backgroundImage: `url(${img("cen-muelle.jpg")})`, backgroundSize: "100% 100%",
    clipPath: `polygon(0 0, 100% 0, 100% ${(725 / 15.36).toFixed(2)}%, ${(175 / 10.24).toFixed(2)}% ${(725 / 15.36).toFixed(2)}%, ${(175 / 10.24).toFixed(2)}% ${(640 / 15.36).toFixed(2)}%, 0 ${(640 / 15.36).toFixed(2)}%)` }} />
);
const VAG: Pc = { src: "velasco-agarrado", px: 640, py: 1240, ph: 470, d: 8.4, base: true };
const NEV: Pc = { src: "obj-caja-nevera", px: 420, py: 1235, ph: 380, d: 8.45, base: true };
const LAV: Pc = { src: "obj-caja-lavadora", px: 300, py: 1290, ph: 220, d: 8.3, base: true };
const CAJ: Pc = { src: "obj-caja", px: 830, py: 1248, ph: 260, d: 8.36, base: true };
const CubFoto: React.FC = () => <><PecaImg p={NEV} /><PecaImg p={VAG} /><PecaImg p={LAV} /><PecaImg p={CAJ} /></>;
const WB = iris(MUE, CAJA_CUB, 11.98, 70, 24.1, T_CUB - U, CUB, <CubFoto />);
const KB: Cam = ver(MUE, [548, 690], 12.0, 1.2);
const sMUE = { a: T_MUE, b: T_CUB, fade: 0, focus: 16, desf: desf(T_MUE),
  layers: [FONT, ...fatias(MUE),
    Hc(MUE, (w, h) => <CeuMuelle w={w} h={h} />, [512, 768], 17.77, 1024, 1536, { sharp: false }),
    L(MUE, GRP, { mv: (t: number): Mv => { const a = lin(t, T_MUE, T_MUE + 0.4); return { rot: 0.7 * a * Math.sin((t - T_MUE) * 2.4), s: 1 + 0.006 * a * Math.sin((t - T_MUE) * 4.1) }; } }),
    Hc(MUE, (w, h) => <CajaGrua w={w} h={h} />, [620, 400], 12.0, 170, 1200, { mv: (t: number): Mv => ({ dy: -dP(MUE, 300) * outC(lin(t, 17.5, 19.8)), rot: 1.2 * Math.sin((t - T_MUE) * 1.7) }) }),
    Hc(MUE, (w, h) => <Faiscas w={w} h={h} t0={20.6} t1={22.4} />, [720, 860], 17.6, 330, 330, { from: 20.6, to: 22.4 }),
    WB.layer],
  // conserto 1: câmera centrada (x 518–548): a borda esquerda, na profundidade do grupo, fica em x ≤ 248 até o mergulho
  // (o grupo começa em 262); antes ia a x 650 e deixava o marinheiro da esquerda cortado de 16 a 24 s
  cam: [KV(T_MUE, [0, 0, 0]), KV(15.9, ver(MUE, [520, 700], 17.77, 1.15), 0, "io"), KV(16.55, ver(MUE, [525, 840], 17.77, 1.12), 0, "io"),
    KV(19.3, ver(MUE, [508, 870], 17.77, 1.16), 0, "l"), KV(20.55, ver(MUE, [525, 830], 17.77, 1.12), 0, "io"), KV(22.3, ver(MUE, [526, 835], 17.77, 1.13), 0, "l"),
    KV(23.5, ver(MUE, [545, 700], 12.0, 1.16), 0, "io"), KV(24.08, KB, 0, "l"), ...mergulho(24.1, T_CUB - U, KB, WB).slice(1)] };

// =====================================================================================================================
// CUB · 24,87 → 39,97 · «El 28 de febrero, a dos horas de Cartagena, el cielo estaba limpio. Pero el barco llevaba una hora
// ladeándose. Luis Alejandro Velasco iba en la popa, agarrado entre refrigeradores y estufas. Cerca del mediodía, el barco
// se fue de lado, la carga se soltó, y ocho marineros cayeron al mar, él entre ellos.»
// Enquadramento do bloco «caida» para o capítulo C («verdad» no MESMO enquadramento): ver(CUB, [620, 960], 8.4, 1.5), giro 6,5°.
// =====================================================================================================================
const LADO = 36.15, SOLTO = 36.45, OCHO = 37.33, EL = 38.7, AGUA = 39.08;
const TS8 = [OCHO, 37.45, 37.58, 37.7, 37.85, 37.98, 38.12, 38.28];
const XS8 = [700, 640, 590, 740, 520, 680, 610, 560], YS8 = [790, 760, 800, 770, 780, 745, 770, 752];
const SPL: V2 = [300, 1060];
const WS = iris(CUB, SPL, 7.95, 110, 39.13, T_B - U, CEN_MAR);
const KS: Cam = ver(CUB, [410, 1000], 8.0, 1.42);
const tremor = (t: number) => lin(t, 28.6, 30.4);
// conserto 1 (achado na costura MUE → CUB, q745/746): a parede de baixo da torre (boia, cano, escada) não está em fatia
// nenhuma (buraco na p1 e na p2), e a p0 remendada mostra ali uma faixa lisa de mar: o convés «estalava» ao trocar da foto
// para as fatias. Remendo na profundidade da torre (p1 = 21,34) com a pintura inteira; o que está mais perto fica na frente.
// Na mesma camada, o chão logo abaixo do fim do chão da p1 (y 956): na vista do céu (27,7–28,6) a câmera sobe, a p2 e a p3
// descem para fora do quadro e sobrava ali a p0 lisa (bloco azul-escuro de borda reta). As fatias mais perto ficam na frente.
const PAREDE = [[415, 395], [555, 395], [590, 330], [600, 215], [660, 215], [680, 330], [700, 340], [700, 545], [415, 545]];
// (e a coluna à esquerda das caixas da p1, x 100–180: ali a p2 também desce e sobrava um retângulo de céu claro na borda)
const CHAO = [[100, 300], [180, 300], [180, 900], [790, 900], [790, 1160], [100, 1160]];
const poli = (P: number[][]) => `polygon(${P.map(([x, y]) => `${(x / 10.24).toFixed(2)}% ${(y / 15.36).toFixed(2)}%`).join(", ")})`;
const ParedeTorre: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    {[PAREDE, CHAO].map((P, i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, backgroundImage: `url(${img("cen-cubierta.jpg")})`,
      backgroundSize: "100% 100%", clipPath: poli(P) }} />)}
  </div>
);
const cai8 = (k: number): Layer => {
  const t0 = TS8[k], p: Pc = { src: "velasco-cae", px: XS8[k], py: YS8[k], ph: 128 + 6 * (k % 4), d: 10.4 + 0.06 * k, flip: k % 2 === 1 };
  return L(CUB, p, { from: t0, to: t0 + 0.62, mv: (t: number): Mv => { const u = lin(t, t0, t0 + 0.6);
    return { dx: -dP(CUB, (XS8[k] - 240) * u), dy: dP(CUB, -220 * Math.sin(Math.PI * u) + 330 * u * u), rot: (k % 2 ? 40 : -40) * u, o: clamp(u / 0.08) * (1 - lin(u, 0.75, 1)) }; } });
};
const sCUB = { a: T_CUB, b: T_B, fade: 0, hits: [LADO], flash: [], linhas: false, desf: desf(T_CUB),
  focus: (t: number) => 8.4 + 12.6 * (lin(t, 26.8, 27.6) - lin(t, 29.6, 30.5)), // o céu e a torre nítidos em «cielo limpio»
  layers: [FONT, ...fatias(CUB),
    Hc(CUB, (w, h) => <ParedeTorre w={w} h={h} />, [512, 768], 21.34, 1024, 1536, { sharp: false }),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(cai8),
    L(CUB, NEV, { mv: (t: number): Mv => { const u = outC(lin(t, SOLTO, SOLTO + 0.5)); return { dx: -dP(CUB, 300) * u, rot: -9 * u + 1.2 * tremor(t) * Math.sin(t * 6), o: 1 - lin(t, SOLTO + 0.35, SOLTO + 0.55) }; } }),
    L(CUB, VAG, { to: EL, mv: (t: number): Mv => ({ rot: 1.4 * tremor(t) * Math.sin(t * 5.3) - 4 * bump(t, LADO + 0.1, 0.15), dx: -dP(CUB, 14) * bump(t, LADO + 0.1, 0.2) }) }),
    L(CUB, LAV, { mv: (t: number): Mv => { const u = outC(lin(t, SOLTO + 0.06, SOLTO + 0.5)); return { dx: -dP(CUB, 260) * u, rot: -14 * u, o: 1 - lin(t, SOLTO + 0.3, SOLTO + 0.5) }; } }),
    L(CUB, CAJ, { mv: (t: number): Mv => ({ rot: 1.2 * tremor(t) * Math.sin(t * 4.7) - 3 * bump(t, LADO + 0.12, 0.15) }) }),
    // conserto 2: a faixa colada no peito do Velasco (era ≈ 150 px acima da cabeça, solta, e nascia translúcida no q922):
    // centro no lenço (y 958, entre o queixo ≈ 882 e as mãos ≈ 1048), opaca já no 1º quadro, e balança junto com ele
    // (mesmo giro do VAG em volta do pé, 640/1240). Fica acima da legenda (71%) em todo o trecho.
    Hc(CUB, (w, h) => <Faixa w={w} h={h} t={"LUIS ALEJANDRO VELASCO\n20 AÑOS"} from={30.72} cor="#fff" fs={0.22} lado={0.1} />, [615, 958], 8.35, 330, 90,
      { from: 30.72, mv: mvs(aparece(30.72, 0.001, 34.3, 0.2), (t: number): Mv => { const r = 1.4 * tremor(t) * Math.sin(t * 5.3);
        return { rot: r, dx: dP(CUB, 282 * Math.sin((r * Math.PI) / 180)) }; }) }),
    Hc(CUB, (w, h) => <Onda w={w} h={h} />, [330, 1150], 8.0, 320, 300, { from: LADO - 0.05, mv: (t: number): Mv => ({ dy: dP(CUB, 300) * (1 - outC(lin(t, LADO - 0.05, LADO + 0.4))) }) }),
    num(CUB, [450, 760], 8.3, 130, [OCHO], ["8"], CINZA, { mv: aparece(OCHO, 0.01, 39.0, 0.12) }),
    L(CUB, { src: "velasco-cae", px: 640, py: 1010, ph: 300, d: 8.38 }, { from: EL, to: AGUA + 0.03, mv: (t: number): Mv => { const u = lin(t, EL, AGUA);
      return { dx: -dP(CUB, 340 * u), dy: dP(CUB, -110 * Math.sin(Math.PI * u) + 50 * u), rot: -35 * u }; } }),
    Hc(CUB, (w, h) => <Respingo w={w} h={h} t0={AGUA} />, [SPL[0], SPL[1] + 20], 7.97, 300, 130, { from: AGUA, to: AGUA + 0.65 }),
    WS.layer],
  cam: [KV(T_CUB, [0, 0, 0]), KV(26.3, ver(CUB, [512, 900], 8.54, 1.2), 0, "io"),
    // «el cielo estaba limpio» (conserto 1: x 440/445 → 455/460, para a beirada esquerda da p4 ficar fora do quadro)
    KV(28.15, ver(CUB, [455, 520], 21.34, 1.06), 0, "io"), KV(28.7, ver(CUB, [460, 525], 21.34, 1.065), 0, "l"),
    KV(30.35, ver(CUB, [560, 880], 8.54, 1.3), 6, "io"),                                                         // «ladeándose»: 6° e fica
    KV(31.35, ver(CUB, [640, 950], 8.4, 1.45), 6, "io"), KV(33.1, ver(CUB, [620, 960], 8.4, 1.5), 6.5, "l"),        // Velasco + faixa
    KV(34.4, ver(CUB, [560, 930], 8.4, 1.38), 7, "io"), KV(36.0, ver(CUB, [540, 920], 8.4, 1.35), 7.5, "l"),
    KV(LADO + 0.3, ver(CUB, [520, 920], 8.4, 1.42), 15, "o"),                                                     // «lado»: giro forte
    KV(37.2, ver(CUB, [510, 925], 8.4, 1.4), 13, "io"), KV(38.45, ver(CUB, [500, 940], 8.4, 1.42), 13.5, "l"),
    KV(39.08, KS, 12, "io"), ...mergulhoR(39.13, T_B - U, KS, 12, WS).slice(1)] };

export const SHOTS_A = [sMAR0, sSAL, sRED1, sPUE, sRED2, sMESA, sMUE, sCUB] as unknown as import("./motor").Shot[];
export const CARTOES_A: Cartao[] = [
  // conserto 1: só o título de 48 px (o subtítulo de 30 px era ilegível no celular; a voz já diz «el Caldas»)
  { src: "caldas-1948", ext: "jpg", a: 16.6, b: 19.4, w: 640, titulo: "FOTO REAL · 1948", rot: -2.5, lado: "e", foco: [0.5, 0.62] },
];
export const ROTULOS_A: Rotulo[] = [
  { a: 5.2, b: 6.5, txt: "QUÉ PASÓ DE VERDAD" },
  { a: 8.3, b: 9.95, txt: "SEGÚN EL REPORTERO" },
  { a: 10.36, b: 11.75, txt: "LA PRUEBA" },
  // conserto 2: sai no fim de «marineros» (13,15), antes de a foto de cima subir até ela (cobria as cabeças em 13,2–13,9)
  { a: 12.24, b: 13.12, txt: "FOTOS DE MARINEROS", cor: "ouro" },
  { a: 20.83, b: 22.4, txt: "8 MESES" },
  // conserto 1: «LLENA DE CAJAS» só depois que o convés encheu o quadro (T_CUB = 24,867); as duas seguintes andam junto
  { a: 24.9, b: 25.8, txt: "LLENA DE CAJAS" },
  { a: 25.84, b: 26.8, txt: "28 DE FEBRERO" },
  { a: 26.84, b: 28.5, txt: "A 2 HORAS DE CARTAGENA" },
  { a: 29.37, b: 30.65, txt: "UNA HORA LADEÁNDOSE" },
  { a: 34.58, b: 36.1, txt: "CERCA DEL MEDIODÍA" },
];
export const SHOTS = SHOTS_A; // para o confere.ts
