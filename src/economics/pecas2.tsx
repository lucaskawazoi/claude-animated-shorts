// Peças do capítulo 2 do episódio da lavanderia (pista 1: o que 287 mil compram; Regra de Guardanapo 1; custos fixos).
// Tudo desenhado por código por cima das imagens: a etiqueta de prova presa na lavadora, o adesivo «27%», o celular do Brody,
// o razão do Max (papel datilografado com os selos), o guardanapo escrito à mão, o seletor-medidor contado em giros por dia, o
// painel do pagamento do dono, as etiquetas de custo fixo com cadeado, o tambor que gira. Cada peça é desenhada no tamanho da
// camada (w × h) e anima pelo relógio do filme (useNow). Imagens novas deste capítulo: public/economics/c2-*.png, medidas em
// ./medidas-cap2.json (somadas às do episódio aqui, sem escrever no medidas.json comum).
import React from "react";
import { Img } from "remotion";
import { clamp, outC } from "./kit";
import { DIM, useNow, lin } from "./camadas";
import { src, r01, PETROLEO, PETROLEO_E, CREME, OURO, VERMELHO } from "./pecas";
import MED2 from "./medidas-cap2.json";

Object.assign(DIM, MED2 as unknown as typeof DIM);

const BAL = "Baloo", MONO = "'Courier New', Courier, monospace", MAO = "Caveat, Baloo";
const TINTA = "#1f2a33", AZUL = "#1d2f8a";
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));
// texto que se «escreve» da esquerda para a direita entre t0 e t0 + dur
const escreve = (NOW: number, t0: number, dur: number) => `inset(-20% ${((1 - clamp((NOW - t0) / dur)) * 100).toFixed(1)}% -20% -4%)`;

// ---------- adesivo dourado com texto (o «27%» do Brody) ----------
export const AdesivoTxt: React.FC<{ w: number; h: number; t0: number; big: string; small: string; rot?: number }> = ({ w, h, t0, big, small, rot = -10 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - t0) / 0.04), transform: `rotate(${rot}deg) scale(${bate(NOW, t0, 1.2, 0.13)})` }}>
      <Img src={src("adesivo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BAL,
        color: "#5a3a06", lineHeight: 0.9 }}>
        <div style={{ fontSize: h * 0.36, letterSpacing: -1 }}>{big}</div>
        <div style={{ fontSize: h * 0.12, letterSpacing: 2 }}>{small}</div>
      </div>
    </div>
  );
};

// ---------- etiqueta de prova presa na frente da lavadora (a conta do Brody, com o selo da fonte) ----------
export type Linha = { de: number; rot: string; val?: string; cor?: string; grande?: boolean };
export const EtiquetaProva: React.FC<{ w: number; h: number; from: number; linhas: Linha[]; selo: string; titulo: string }> = ({ w, h, from, linhas, selo, titulo }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = outC((NOW - from) / 0.2), fs = h * 0.085;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${2 - 2 * p}deg) scale(${0.7 + 0.3 * p})`, opacity: clamp((NOW - from) / 0.06) }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #efe5cc)", borderRadius: h * 0.04, boxShadow: "0 10px 18px rgba(0,0,0,.4)" }} />
      {/* fita adesiva nos dois cantos de cima */}
      {[0.06, 0.8].map((x, i) => <div key={i} style={{ position: "absolute", left: w * x, top: -h * 0.04, width: w * 0.16, height: h * 0.09, background: "rgba(240,228,190,.85)",
        transform: `rotate(${i ? 8 : -8}deg)`, boxShadow: "0 1px 2px rgba(0,0,0,.2)" }} />)}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.07, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.95, color: PETROLEO,
        borderBottom: `${h * 0.01}px solid ${PETROLEO}`, paddingBottom: h * 0.015, whiteSpace: "nowrap" }}>{titulo}</div>
      {linhas.map((l, i) => NOW < l.de ? null : (
        <div key={i} style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * (0.2 + i * 0.125), display: "flex", justifyContent: "space-between",
          alignItems: "baseline", fontFamily: MONO, fontWeight: 700, color: TINTA, whiteSpace: "nowrap", clipPath: escreve(NOW, l.de, 0.25) }}>
          <span style={{ fontSize: fs * (l.grande ? 1.2 : 0.88), color: l.cor ?? TINTA }}>{l.rot}</span>
          {l.val ? <span style={{ fontSize: fs * 1.15, color: l.cor ?? PETROLEO }}>{l.val}</span> : null}
        </div>
      ))}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, bottom: h * 0.04, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.72, color: "#3f4a55",
        lineHeight: 1.18 }}>{selo}</div>
    </div>
  );
};

// ---------- o celular do Brody: o fundo de índice chorando ----------
export const FundoChora: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = outC((NOW - from) / 0.18), u = NOW - from;
  const gota = (k: number) => { const q = ((u * 0.9 + k * 0.5) % 1); return { top: h * (0.62 + 0.3 * q * q), o: q < 0.85 ? 1 : (1 - q) / 0.15 }; };
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${0.4 + 0.6 * p}) rotate(${-4 * (1 - p) + 3}deg)`, opacity: clamp((NOW - from) / 0.06) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.12, background: "#15191c", boxShadow: "0 10px 20px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.06, bottom: h * 0.06, borderRadius: w * 0.08, background: "linear-gradient(#f4f7f8, #dfe8ea)",
        overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.05, textAlign: "center", fontFamily: BAL, fontSize: h * 0.085, color: "#3c4a55", letterSpacing: 1 }}>MY INDEX FUND</div>
        {/* gráfico murcho */}
        <svg viewBox="0 0 100 60" style={{ position: "absolute", left: w * 0.08, top: h * 0.17, width: w * 0.72, height: h * 0.26 }}>
          <path d="M4 40 C20 34 30 38 44 33 C58 29 70 34 96 30" fill="none" stroke="#7f8c95" strokeWidth={4} strokeLinecap="round" />
        </svg>
        {/* carinha triste */}
        <div style={{ position: "absolute", left: w * 0.24, top: h * 0.46, width: w * 0.38, height: w * 0.38, borderRadius: "50%", background: "#ffd24a", border: `${w * 0.02}px solid #b8860b` }}>
          <div style={{ position: "absolute", left: "26%", top: "34%", width: "13%", height: "16%", borderRadius: "50%", background: "#3a2a10" }} />
          <div style={{ position: "absolute", left: "61%", top: "34%", width: "13%", height: "16%", borderRadius: "50%", background: "#3a2a10" }} />
          <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}><path d="M28 78 C40 62 60 62 72 78" fill="none" stroke="#3a2a10" strokeWidth={8} strokeLinecap="round" /></svg>
        </div>
        {[0, 1].map((k) => { const g = gota(k); return <div key={k} style={{ position: "absolute", left: w * (0.3 + k * 0.24), top: g.top, width: w * 0.07, height: w * 0.1, opacity: g.o,
          background: "#3aa0ff", borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", boxShadow: "0 0 4px rgba(58,160,255,.6)" }} />; })}
      </div>
    </div>
  );
};

// ---------- o razão do Max: papel datilografado na frente da lavadora, com os dois selos ----------
// ts: sub = sublinhar «before the loan»; pag = sublinhar «your own pay»; emp = linha do empréstimo; prest = prestação; sobra = o que sobra
export const Razao: React.FC<{ w: number; h: number; from: number; ts: { sub: number; pag: number; emp: number; prest: number; sobra: number } }> = ({ w, h, from, ts }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const fs = h * 0.062, s = bate(NOW, from, 0.25, 0.12);
  const linha = (top: number, rot: string, val: string, de: number, cor = PETROLEO, big = 1.35) => NOW < de ? null : (
    <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * top, display: "flex", justifyContent: "space-between", alignItems: "baseline",
      fontFamily: MONO, fontWeight: 700, color: TINTA, whiteSpace: "nowrap", clipPath: escreve(NOW, de, 0.3) }}>
      <span style={{ fontSize: fs }}>{rot}</span><span style={{ fontSize: fs * big, color: cor }}>{val}</span>
    </div>
  );
  const traco = (left: number, top: number, wd: number, de: number) => NOW < de ? null : (
    <div style={{ position: "absolute", left: w * left, top: h * top, width: w * wd * outC((NOW - de) / 0.25), height: h * 0.012, background: VERMELHO, borderRadius: h * 0.01 }} />
  );
  const circ = clamp((NOW - ts.sobra - 0.35) / 0.35);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(-1deg) scale(${s})` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1e9d4)", boxShadow: "0 12px 22px rgba(0,0,0,.45)" }} />
      {[0.1, 0.84].map((x, i) => <div key={i} style={{ position: "absolute", left: w * x, top: -h * 0.03, width: w * 0.1, height: h * 0.065, background: "rgba(240,228,190,.88)",
        transform: `rotate(${i ? 7 : -7}deg)` }} />)}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.05, fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.15, color: PETROLEO,
        borderBottom: `${h * 0.008}px solid ${PETROLEO}`, paddingBottom: h * 0.012, whiteSpace: "nowrap" }}>THE OWNER'S YEAR</div>
      {linha(0.17, "Owner earnings", "$77,104", from + 0.15)}
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.27, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.8, color: "#55606a", whiteSpace: "nowrap" }}>
        before the loan · before your own pay</div>
      {traco(0.235, 0.335, 0.25, ts.sub)}
      {traco(0.575, 0.335, 0.37, ts.pag)}
      {linha(0.4, "Loan: 90% of $287,000", "", ts.emp)}
      {linha(0.5, "Loan payments", "− $44,000", ts.prest, VERMELHO)}
      {NOW >= ts.sobra ? <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.615, height: h * 0.008, background: TINTA }} /> : null}
      {linha(0.635, "Left over", "≈ $33,000", ts.sobra, PETROLEO, 1.5)}
      {circ > 0 ? <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.55, top: h * 0.6, width: w * 0.43, height: h * 0.15, overflow: "visible" }}>
        <path d="M8 26 C8 6 92 4 94 24 C96 44 14 48 6 30 C2 20 20 10 40 8" fill="none" stroke={VERMELHO} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} />
      </svg> : null}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.77, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.52, color: "#4a5560", lineHeight: 1.22 }}>
        Our math: SBA 7(a), 90% of price, 10 years, 11.75% (prime + 4.5%, SBA cap, Dec 2026)</div>
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.875, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.52, color: "#4a5560", lineHeight: 1.22 }}>
        BizBuySell, median of sales reported in 2025 · owner earnings = SDE, before loan payments, taxes and the owner's own pay</div>
    </div>
  );
};

// ---------- o guardanapo da Regra 1, escrito à mão, com o selo do modelo numa tira datilografada ----------
// ts: titulo, cima («LOAN + COSTS»), barra, baixo («WHAT 1 WASH BRINGS IN»), loja («30-washer store»), dois (o «= 2»), dia, empate
export const GuardanapoRegra: React.FC<{ w: number; h: number; from: number; ts: Record<"titulo" | "cima" | "barra" | "baixo" | "loja" | "dois" | "dia" | "empate", number> }> = ({ w, h, from, ts }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const fs = h * 0.1;
  const txt = (de: number, dur: number, top: number, left: number, size: number, t: string, cor = AZUL, extra: React.CSSProperties = {}) => NOW < de ? null : (
    <div style={{ position: "absolute", left: w * left, top: h * top, fontFamily: MAO, fontWeight: 700, fontSize: fs * size, color: cor, whiteSpace: "nowrap", lineHeight: 1,
      clipPath: escreve(NOW, de, dur), ...extra }}>{t}</div>
  );
  const circ = clamp((NOW - ts.dois - 0.25) / 0.3), sub = clamp((NOW - ts.empate) / 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: "rotate(-3deg)" }}>
      <Img src={src("guardanapo.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.86 }} />
      {txt(ts.titulo, 0.45, 0.06, 0.13, 0.8, "NAPKIN RULE #1", VERMELHO, { letterSpacing: 1 })}
      {txt(ts.cima, 0.9, 0.18, 0.18, 1.05, "LOAN + COSTS")}
      {NOW >= ts.barra ? <div style={{ position: "absolute", left: w * 0.12, top: h * 0.315, height: h * 0.012, width: w * 0.62 * outC((NOW - ts.barra) / 0.3), background: AZUL, borderRadius: 4 }} /> : null}
      {txt(ts.baixo, 1.0, 0.34, 0.1, 0.74, "WHAT 1 WASH BRINGS IN")}
      {txt(ts.loja, 0.8, 0.48, 0.1, 0.62, "30-washer store:")}
      {txt(ts.dois, 0.25, 0.555, 0.1, 1.45, "= 2", VERMELHO)}
      {txt(ts.dia, 1.0, 0.61, 0.36, 0.54, "spins / machine / day")}
      {circ > 0 ? <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.06, top: h * 0.53, width: w * 0.29, height: h * 0.2, overflow: "visible" }}>
        <path d="M10 30 C10 6 90 4 92 28 C94 52 14 56 6 34 C2 22 22 10 44 8" fill="none" stroke={VERMELHO} strokeWidth={3.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} />
      </svg> : null}
      {txt(ts.empate, 0.4, 0.69, 0.36, 0.8, "BREAK-EVEN", VERMELHO)}
      {sub > 0 ? <div style={{ position: "absolute", left: w * 0.36, top: h * 0.775, width: w * 0.44 * sub, height: h * 0.012, background: VERMELHO, borderRadius: 4 }} /> : null}
      {/* tira datilografada grampeada embaixo: o selo do modelo */}
      <div style={{ position: "absolute", left: w * 0.0, right: w * 0.0, top: h * 0.8, height: h * 0.2, background: "#fbf8ef", boxShadow: "0 4px 8px rgba(0,0,0,.35)",
        transform: "rotate(1.5deg)", padding: `${h * 0.012}px ${w * 0.025}px`, boxSizing: "border-box", fontFamily: MONO, fontWeight: 700, fontSize: h * 0.041, lineHeight: 1.16,
        color: "#2e3944" }}>
        Our model: 30 washers, $5 a wash, dryers = 40% of washer revenue; costs from ACO 2025 survey and BizBuySell
        <div style={{ position: "absolute", left: w * 0.45, top: -h * 0.02, width: w * 0.08, height: h * 0.02, background: "#9aa3a8", borderRadius: 2 }} />
      </div>
    </div>
  );
};

// ---------- o seletor-medidor em giros por dia: 2 no alto (empate), MONEY PIT à esquerda, MONEY PRINTER à direita ----------
// giros: giros por dia (número ou função do tempo); meio = [t0, t1] em que acende o arco de «meio giro» (2 → 2,5)
const ABRE = 125, K_GIRO = 62.5; // graus por giro: 0 giro = −125°, 4 giros = +125°
const pol = (a: number, r: number): [number, number] => [r * Math.sin((a * Math.PI) / 180), -r * Math.cos((a * Math.PI) / 180)];
const arco = (a0: number, a1: number, r: number) => { const [x0, y0] = pol(a0, r), [x1, y1] = pol(a1, r); return `M ${x0} ${y0} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1} ${y1}`; };
const PIT = "#9e2b2f", PRINTER = "#1d7f6a", TINTA_M = "#173b3a";
export const MedidorGiros: React.FC<{ w: number; h: number; giros: number | ((t: number) => number); meio?: [number, number]; from?: number }> = ({ w, h, giros, meio, from = -1 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const g = typeof giros === "number" ? giros : giros(NOW);
  const ang = Math.max(-ABRE, Math.min(ABRE, (g - 2) * K_GIRO)) + 1.2 * Math.sin(NOW * 9.3) + 0.6 * Math.sin(NOW * 23.1);
  const [px, py] = pol(ang, 300), [ex, ey] = pol(ang + 90, 24), [bx, by] = pol(ang + 180, 70);
  const mk = meio ? clamp((NOW - meio[0]) / 0.25) * (1 - lin(NOW, meio[1], meio[1] + 0.3)) : 0;
  return (
    <svg viewBox="-500 -500 1000 1000" style={{ width: w, height: h, overflow: "visible", opacity: clamp((NOW - from) / 0.1) }}>
      <defs>
        <path id="gPit" d={arco(-ABRE + 3, -4, 392)} />
        <path id="gPrinter" d={arco(4, ABRE - 3, 392)} />
      </defs>
      <path d={arco(-ABRE, -1, 392)} fill="none" stroke={PIT} strokeWidth={136} />
      <path d={arco(1, ABRE, 392)} fill="none" stroke={PRINTER} strokeWidth={136} />
      <text fontFamily="Baloo" fontWeight={800} fontSize={104} fill={CREME} letterSpacing={3}>
        <textPath href="#gPit" startOffset="50%" textAnchor="middle" dominantBaseline="central">MONEY PIT</textPath>
      </text>
      <text fontFamily="Baloo" fontWeight={800} fontSize={88} fill={CREME} letterSpacing={1}>
        <textPath href="#gPrinter" startOffset="50%" textAnchor="middle" dominantBaseline="central">MONEY PRINTER</textPath>
      </text>
      {/* marcas a cada meio giro; números de 0 a 4 */}
      {Array.from({ length: 9 }, (_, i) => {
        const a = -ABRE + i * (K_GIRO / 2), big = i % 2 === 0, [x0, y0] = pol(a, 316), [x1, y1] = pol(a, big ? 262 : 290);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={TINTA_M} strokeWidth={big ? 14 : 8} strokeLinecap="round" />;
      })}
      {[0, 1, 2, 3, 4].map((n) => { const [x, y] = pol(-ABRE + n * K_GIRO, 210); return (
        <text key={n} x={x} y={y + 26} textAnchor="middle" fontFamily="Baloo" fontWeight={800} fontSize={n === 2 ? 92 : 74} fill={n === 2 ? "#b8860b" : TINTA_M}>{n}</text>); })}
      {/* o empate no alto */}
      <polygon points="0,-330 -22,-372 22,-372" fill="#b8860b" />
      {mk > 0 ? <g opacity={mk}>
        <path d={arco(0, 0.5 * K_GIRO, 300)} fill="none" stroke="#ffd84a" strokeWidth={46} strokeLinecap="round" />
        <text x={pol(16, 140)[0]} y={pol(16, 140)[1] + 22} textAnchor="middle" fontFamily="Baloo" fontWeight={800} fontSize={64} fill={VERMELHO}>½ SPIN</text>
      </g> : null}
      {/* janela de giros por dia (setor de baixo, onde o ponteiro não passa) */}
      <rect x={-150} y={128} width={300} height={150} rx={22} fill="#101a1a" stroke="#b8860b" strokeWidth={8} />
      <text x={0} y={222} textAnchor="middle" fontFamily="Baloo" fontWeight={800} fontSize={96} fill="#7fe3a6">{g.toFixed(1)}</text>
      <text x={0} y={262} textAnchor="middle" fontFamily="Baloo" fontWeight={800} fontSize={36} fill="#cfe9dc" letterSpacing={2}>SPINS / DAY</text>
      <polygon points={`${px + 8},${py + 12} ${ex + 8},${ey + 12} ${bx + 8},${by + 12} ${-ex + 8},${-ey + 12}`} fill="rgba(20,30,30,.28)" />
      <polygon points={`${px},${py} ${ex},${ey} ${bx},${by} ${-ex},${-ey}`} fill="#1b2626" />
      <circle r={52} fill={OURO} stroke="#7a5316" strokeWidth={8} />
      <circle r={18} fill="#1b2626" />
    </svg>
  );
};

// ---------- painel do pagamento do dono (LED na frente da lavadora) + a placa com o selo do modelo ----------
export const PainelPaga: React.FC<{ w: number; h: number; from: number; valor: (t: number) => string; cor: (t: number) => string; bates: number[] }> = ({ w, h, from, valor, cor, bates }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  let s = 1; for (const b of bates) if (NOW >= b) s = Math.max(s, bate(NOW, b, 0.25, 0.14));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - from) / 0.15) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.58, background: "#0d1414", border: `${h * 0.025}px solid ${OURO}`, borderRadius: h * 0.06,
        boxShadow: "inset 0 0 18px rgba(0,0,0,.8), 0 6px 12px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: `0 ${w * 0.05}px`, boxSizing: "border-box", fontFamily: BAL, whiteSpace: "nowrap" }}>
        <span style={{ fontSize: h * 0.13, color: "#cfe9dc", letterSpacing: 2, lineHeight: 1.05 }}>OWNER'S<br />PAY</span>
        <span style={{ fontSize: h * 0.3, color: cor(NOW), textShadow: `0 0 14px ${cor(NOW)}`, transform: `scale(${s})`, display: "inline-block" }}>{valor(NOW)}</span>
      </div>
      <div style={{ position: "absolute", left: w * 0.02, right: w * 0.02, top: h * 0.64, bottom: 0, background: "linear-gradient(#e9cf8a, #c9a24a)", borderRadius: h * 0.04,
        border: "2px solid #7a5316", padding: `${h * 0.025}px ${w * 0.03}px`, boxSizing: "border-box", fontFamily: MONO, fontWeight: 700, fontSize: h * 0.085, lineHeight: 1.2,
        color: "#2e2208" }}>
        Our model: 30 washers, $5 a wash, dryers = 40% of washer revenue; costs from ACO 2025 survey and BizBuySell
      </div>
    </div>
  );
};

// ---------- etiqueta de custo fixo com cadeado (o cadeado bate e trava em «fixed») ----------
export const CustoFixo: React.FC<{ w: number; h: number; from: number; trava: number; txt: string; rot?: number }> = ({ w, h, from, trava, txt, rot = 0 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = outC((NOW - from) / 0.18), sw = Math.sin((NOW - from) * 7) * 6 * Math.exp(-(NOW - from) * 2.5);
  const tk = NOW >= trava ? bate(NOW, trava, 0.5, 0.12) : 1;
  const ch = h * 0.5, cw = ch * 664 / 930;
  return (
    <div style={{ width: w, height: h, position: "relative", transformOrigin: "50% 0%", transform: `rotate(${rot + sw}deg) scale(${0.5 + 0.5 * p})`, opacity: clamp((NOW - from) / 0.05) }}>
      <div style={{ position: "absolute", left: w * 0.5 - 2, top: 0, width: 4, height: h * 0.1, background: "#6b5a3a" }} />
      <Img src={src("c2-cadeado.png")} maxRetries={10} style={{ position: "absolute", left: w * 0.5 - cw / 2, top: h * 0.04, width: cw, height: ch, transform: `scale(${tk})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.5, bottom: 0, background: "linear-gradient(#fbf6e6, #ecdfbd)", borderRadius: h * 0.06,
        border: `${h * 0.018}px solid #b08a3c`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BAL, fontSize: h * 0.2, color: PETROLEO_E,
        letterSpacing: 2, whiteSpace: "nowrap", lineHeight: 1, boxShadow: "0 6px 10px rgba(0,0,0,.4)" }}>{txt}</div>
      {/* o carimbo cruza a borda de cima da etiqueta, sem cobrir o nome do custo */}
      {NOW >= trava ? <div style={{ position: "absolute", left: w * 0.5, top: h * 0.5, transform: `translate(-50%, -50%) rotate(-12deg) scale(${bate(NOW, trava + 0.05, 1.2, 0.12)})`,
        fontFamily: BAL, fontSize: h * 0.12, color: "#c81e1e", border: `${h * 0.018}px solid #c81e1e`, borderRadius: h * 0.04, padding: `0 ${h * 0.04}px`,
        background: "rgba(255,255,255,.75)", whiteSpace: "nowrap", lineHeight: 1.1, mixBlendMode: "multiply" }}>FIXED</div> : null}
    </div>
  );
};

// ---------- o tambor que gira atrás do vidro (a pintura do tambor girando + roupa colorida) ----------
// vel(t): voltas por segundo; o ângulo é a soma em passos de 1/30 s desde from
export const TamborGira: React.FC<{ w: number; h: number; from: number; vel: (t: number) => number; ate?: number }> = ({ w, h, from, vel, ate = 1e9 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  let a = 0; for (let t = from; t < NOW; t += 1 / 30) a += vel(t) * 360 / 30;
  const o = clamp((NOW - from) / 0.3) * (1 - lin(NOW, ate, ate + 0.25));
  if (o <= 0) return null;
  const roupas = ["#2f7fb8", "#e8b53e", "#c8443a", "#f2efe6", "#3b8f6a", "#8a5cc2"];
  return (
    <div style={{ width: w, height: h, position: "relative", borderRadius: "50%", overflow: "hidden", opacity: o }}>
      <Img src={src("cen-lav-tambor.jpg")} maxRetries={10} style={{ position: "absolute", left: -w * 0.25, top: -h * 0.25, width: w * 1.5, height: h * 1.5, objectFit: "cover",
        transform: `rotate(${a}deg)` }} />
      {roupas.map((c, i) => {
        const b = a + i * 60 + 20 * Math.sin(NOW * 2 + i), r = w * (0.18 + 0.1 * r01(i, 4));
        const [x, y] = [w / 2 + Math.sin((b * Math.PI) / 180) * r, h / 2 - Math.cos((b * Math.PI) / 180) * r];
        const sz = w * (0.2 + 0.08 * r01(i, 5));
        return <div key={i} style={{ position: "absolute", left: x - sz / 2, top: y - sz * 0.35, width: sz, height: sz * 0.7, background: c, borderRadius: "40% 55% 45% 60%",
          transform: `rotate(${b + i * 40}deg)`, boxShadow: "inset -6px -6px 10px rgba(0,0,0,.3)" }} />;
      })}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.45) 0, rgba(255,255,255,0) 30%)",
        boxShadow: `inset 0 0 ${w * 0.12}px rgba(0,0,0,.6)` }} />
    </div>
  );
};

// ---------- «+$» que sobe e o «X» vermelho ----------
export const MaisDinheiro: React.FC<{ w: number; h: number; t0: number; txt?: string; cor?: string }> = ({ w, h, t0, txt = "+$", cor = "#7fe3a6" }) => {
  const NOW = useNow(), u = NOW - t0;
  if (u < 0 || u > 1.2) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BAL, fontSize: h * 0.8, color: cor, WebkitTextStroke: `${h * 0.07}px #0b2a28`,
      paintOrder: "stroke fill", transform: `translateY(${-u * h * 0.8}px) scale(${bate(NOW, t0, 0.8, 0.12)})`, opacity: 1 - lin(NOW, t0 + 0.8, t0 + 1.2), lineHeight: 1, whiteSpace: "nowrap" }}>{txt}</div>
  );
};
export const Xis: React.FC<{ w: number; h: number; t0: number; ate?: number }> = ({ w, h, t0, ate = 1e9 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.14), q = clamp((NOW - t0 - 0.12) / 0.14);
  if (NOW < t0 || NOW > ate) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ width: w, height: h, overflow: "visible" }}>
      <path d="M14 14 L86 86" stroke={VERMELHO} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <path d="M86 14 L14 86" stroke={VERMELHO} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
    </svg>
  );
};
