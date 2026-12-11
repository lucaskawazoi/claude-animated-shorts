// Peças do capítulo 3 do episódio da lavanderia («The Economics Of», pista 2: o hidrômetro não mente), 10/12/2026.
// Tudo desenhado por código por cima das imagens: a conta de água que vira quadro da conta do Max, o mostrador do
// hidrômetro (odômetro, ponteiro, a loja à noite dentro do vidro), a água correndo no cano, a página do guia da CLA na mão do
// Frank, a página do guia de auditoria do IRS na mão do Max, a folha do vendedor na mão do Brody, a etiqueta do múltiplo,
// a bandeirinha vermelha, o adesivo «Subscribe» e o portal no vidro do mergulho final. Cada peça é desenhada no tamanho da
// camada (w × h) e anima pelo relógio do filme (useNow).
import React from "react";
import { Img } from "remotion";
import { clamp, outC } from "./kit";
import { useNow, lin } from "./camadas";
import { src, VERMELHO, PETROLEO, PETROLEO_E, CREME, OURO } from "./pecas";

const BAL = "Baloo", MAO = "Caveat, Baloo", MONO = "'Courier New', Courier, monospace", SERIFA = "Georgia, 'Times New Roman', serif";
const TINTA = "#c81e1e";                  // marcador vermelho do Max
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => (NOW < t0 ? 1 : 1 + k * (1 - outC((NOW - t0) / dur)));

// texto que se escreve da esquerda para a direita a partir de t0, em dur s (marcador)
const Escrito: React.FC<{ txt: string; t0: number; dur: number; size: number; cor?: string; style?: React.CSSProperties }> =
  ({ txt, t0, dur, size, cor = TINTA, style }) => {
    const NOW = useNow(), p = clamp((NOW - t0) / dur);
    if (p <= 0) return null;
    return <span style={{ fontFamily: MAO, fontSize: size, color: cor, lineHeight: 1, whiteSpace: "nowrap", display: "inline-block",
      clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)`, ...style }}>{txt}</span>;
  };
// círculo de marcador em volta de um bloco (k de 0 a 1)
const Volta: React.FC<{ k: number; cor?: string }> = ({ k, cor = TINTA }) => k <= 0 ? null : (
  <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", left: "-12%", top: "-28%", width: "124%", height: "156%", overflow: "visible" }}>
    <path d="M8 26 C8 6 92 4 94 24 C96 44 14 48 6 30 C2 20 20 10 40 8" fill="none" stroke={cor} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
  </svg>
);
// círculo de marcador que se desenha em t0, numa camada só dele (por cima da conta)
export const Volta3: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), k = lin(NOW, t0, t0 + 0.35);
  return <div style={{ width: w, height: h, position: "relative" }}><Volta k={k} /></div>;
};
// risco (X) de marcador por cima de um bloco
const Xis: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : (
  <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: "absolute", left: "-6%", top: "-20%", width: "112%", height: "140%", overflow: "visible" }}>
    <path d="M4 6 L96 34" fill="none" stroke={TINTA} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(k * 2)} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 9 }} />
    <path d="M96 6 L4 34" fill="none" stroke={TINTA} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(k * 2 - 1)} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 9 }} />
  </svg>
);
// seta de marcador (para cima ou para baixo) que se desenha
const Seta: React.FC<{ t0: number; cima: boolean; w: number; h: number }> = ({ t0, cima, w, h }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.3);
  if (p <= 0) return null;
  const d = cima ? "M50 96 L50 8 M18 38 L50 6 L82 38" : "M50 4 L50 92 M18 62 L50 94 L82 62";
  return <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: w, height: h, overflow: "visible" }}>
    <path d={d} fill="none" stroke={TINTA} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}
      vectorEffect="non-scaling-stroke" style={{ strokeWidth: Math.max(3, w * 0.13) }} />
  </svg>;
};

// ---------- a conta de água (conta-agua.png) que o Max bate na parede e vira o quadro da conta ----------
// Áreas na imagem (fração): faixa do alto 0–0,105; caixa da direita x 0,57–0,935 y 0,145–0,327 (consumo);
// tabela x 0,065–0,935 y 0,37–0,65 (vira a área onde o Max escreve); linhas y 0,69–0,82 (vira o selo).
export type Linha = { esq: [string, number, number]; dir?: [string, number, number][] };   // [texto, início, duração]
export const Conta: React.FC<{ w: number; h: number; t0: number; uso: number; linhas: Linha[]; circula: number; selo: number; pista?: string }> =
  ({ w, h, t0, uso, linhas, circula, selo, pista = "CLUE 2" }) => {
    const NOW = useNow();
    if (NOW < t0) return null;
    const s = bate(NOW, t0, 0.9, 0.14), r = -2 + 6 * (1 - outC((NOW - t0) / 0.14));
    const cx = (x: number) => x * w, cy = (y: number) => y * h;
    const area = { left: cx(0.07), top: cy(0.335), width: cx(0.86), height: cy(0.345) };
    const lh = area.height / linhas.length, fs = lh * 0.86;
    const ku = lin(NOW, uso, uso + 0.12);
    return (
      <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(${r}deg)` }}>
        <Img src={src("conta-agua.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: cy(0.018), textAlign: "center", fontFamily: BAL, fontSize: cy(0.06), color: CREME, letterSpacing: cy(0.006) }}>WATER BILL</div>
        {/* consumo do mês: o número sai «impresso» na hora em que a voz o diz */}
        <div style={{ position: "absolute", left: cx(0.575), top: cy(0.15), width: cx(0.355), height: cy(0.172), background: "#f3f1ea", borderRadius: cy(0.006),
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, color: "#33424d", lineHeight: 1 }}>
          <div style={{ fontSize: cy(0.024), letterSpacing: 0.5 }}>USAGE THIS MONTH</div>
          <div style={{ position: "relative", fontSize: cy(0.05), color: "#0d3f3c", marginTop: cy(0.012), padding: `0 ${cx(0.035)}px`, transform: `scale(${ku > 0 ? bate(NOW, uso, 0.5, 0.12) : 1})` }}>
            {ku > 0 ? "100,000" : "———"}<Volta k={lin(NOW, circula, circula + 0.35)} />
          </div>
          <div style={{ fontSize: cy(0.03), marginTop: cy(0.008) }}>GALLONS</div>
        </div>
        {/* área de escrever (tapa a tabela impressa) */}
        <div style={{ position: "absolute", ...area, background: "linear-gradient(#f6f3ea, #efebdf)", borderRadius: cy(0.006), boxShadow: "inset 0 0 0 1px rgba(80,100,110,.25)" }}>
          {linhas.map((L, i) => (
            <div key={i} style={{ position: "absolute", left: area.width * 0.03, right: area.width * 0.02, top: i * lh + lh * 0.07, height: lh, display: "flex", alignItems: "center" }}>
              <div style={{ width: "55%" }}><Escrito txt={L.esq[0]} t0={L.esq[1]} dur={L.esq[2]} size={fs} cor="#1d3f6e" /></div>
              <div style={{ width: "45%", display: "flex", gap: fs * 0.25 }}>
                {(L.dir ?? []).map(([t, a, d], j) => <Escrito key={j} txt={t} t0={a} dur={d} size={fs * 1.05} />)}
              </div>
            </div>
          ))}
        </div>
        {/* o selo da conta (Parte 5 da conferência) */}
        <div style={{ position: "absolute", left: cx(0.06), right: cx(0.06), top: cy(0.7), height: cy(0.14), background: "#f6f3ea", display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "flex-start", fontFamily: MONO, fontWeight: 700, color: "#2b3a44", lineHeight: 1.15, opacity: lin(NOW, selo, selo + 0.3) }}>
          <div style={{ fontSize: cy(0.034), color: "#fff", background: "#0d4a47", padding: `${cy(0.004)}px ${cx(0.02)}px`, borderRadius: cy(0.006) }}>EXAMPLE</div>
          <div style={{ fontSize: cy(0.033), marginTop: cy(0.006) }}>CLA method: ~5% of water</div>
          <div style={{ fontSize: cy(0.033) }}>is not washing</div>
        </div>
        {/* «CLUE 2» na quina */}
        <div style={{ position: "absolute", left: -cx(0.08), top: cy(0.085), fontFamily: BAL, fontSize: cy(0.06), color: "#fff", background: VERMELHO, borderRadius: cy(0.012),
          padding: `${cy(0.004)}px ${cx(0.04)}px 0`, transform: `rotate(-8deg) scale(${bate(NOW, t0 + 0.05, 0.7, 0.12)})`, boxShadow: "0 3px 6px rgba(0,0,0,.4)", whiteSpace: "nowrap" }}>{pista}</div>
      </div>
    );
  };

// ---------- o mostrador do hidrômetro (por cima do vidro do hidrometro.png) ----------
// Elipse do vidro (a imagem é vista de cima a 3/4): w × h = 2rx × 2ry. giro(t) = ângulo do ponteiro (graus);
// gal(t) = galões do odômetro; noite(t) = 0…1, a loja à noite aparece dentro do vidro; brilho(t) = 0…1.
export const Mostrador3: React.FC<{ w: number; h: number; giro: (t: number) => number; gal: (t: number) => number; noite?: (t: number) => number; brilho?: (t: number) => number }> =
  ({ w, h, giro, gal, noite = () => 0, brilho = () => 0 }) => {
    const NOW = useNow(), ang = giro(NOW), g = Math.max(0, gal(NOW)), kn = clamp(noite(NOW)), kb = clamp(brilho(NOW));
    // odômetro: 6 dígitos; o último rola continuamente (fração vira deslocamento)
    const inteiro = Math.floor(g), frac = g - inteiro;
    const digs = String(inteiro % 1000000).padStart(6, "0").split("");
    const dh = h * 0.2, dw = w * 0.085;
    return (
      <div style={{ width: w, height: h, position: "relative", borderRadius: "50%", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, #fbf6e8 0, #efe6cf 70%, #d9cda9 100%)" }} />
        {/* a loja à noite enquadrada como no portal do fim (a elipse mostra o miolo de 81 % × 85 % da pintura) */}
        {kn > 0 ? <Img src={src("cen-lav-noite.jpg")} maxRetries={10} style={{ position: "absolute", left: -w * 0.116, top: -h * 0.09, width: w * 1.232, height: h * 1.182,
          opacity: kn }} /> : null}
        {/* marcas (achatadas pela perspectiva: a elipse é a circunferência vista de cima) */}
        <svg viewBox="-100 -100 200 200" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: w, height: h, opacity: 1 - 0.55 * kn }}>
          {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 74} y1={-Math.cos(a) * 74} x2={Math.sin(a) * 88} y2={-Math.cos(a) * 88}
            stroke="#5b6670" strokeWidth={5} strokeLinecap="round" />; })}
        </svg>
        {/* odômetro */}
        <div style={{ position: "absolute", left: w / 2 - (dw * 6.84) / 2, top: h * 0.56, display: "flex", gap: dw * 0.12, padding: dw * 0.1, background: "#1c2328", borderRadius: dw * 0.2 }}>
          {digs.map((d, i) => {
            const rola = i === 5 ? frac : 0;
            return (
              <div key={i} style={{ width: dw, height: dh, overflow: "hidden", position: "relative", background: i === 5 ? "#7a1414" : "#2c353b", borderRadius: dw * 0.1 }}>
                {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 0, right: 0, top: (k - rola) * dh, height: dh, display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: MONO, fontWeight: 700, fontSize: dh * 0.82, color: "#f4f1e6", lineHeight: 1 }}>{k === 0 ? d : String((Number(d) + 1) % 10)}</div>)}
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.8, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: h * 0.1, color: kn > 0.5 ? "#f4f1e6" : "#3b4650", letterSpacing: 1 }}>GALLONS</div>
        {/* ponteiro (desenhado num círculo e achatado na vertical pela perspectiva) */}
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: w, transform: `translateY(${(h - w) / 2}px) scaleY(${h / w})` }}>
          <div style={{ position: "absolute", left: w * 0.5 - w * 0.022, top: w * 0.12, width: w * 0.044, height: w * 0.42, background: "#d0261f", borderRadius: w * 0.02,
            transformOrigin: "50% 90.5%", transform: `rotate(${ang}deg)` }} />
          <div style={{ position: "absolute", left: w * 0.44, top: w * 0.44, width: w * 0.12, height: w * 0.12, borderRadius: "50%", background: "#2b3236" }} />
        </div>
        {/* reflexo do vidro e brilho no impacto */}
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(ellipse at 32% 24%, rgba(255,255,255,.55) 0, rgba(255,255,255,0) 34%)",
          boxShadow: `inset 0 0 ${w * 0.08}px rgba(0,0,0,.45)` }} />
        {kb > 0.01 ? <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,250,215,.95), rgba(140,230,255,.35) 60%, rgba(0,0,0,0) 75%)", opacity: kb }} /> : null}
      </div>
    );
  };

// ---------- água correndo no cano (traço que anda) e as fichas «+1 LOAD» que saltam ----------
// pontos e fichas em fração da camada
export const Fluxo: React.FC<{ w: number; h: number; de: number; ate: number; pontos: [number, number][]; fichas?: { t: number; x: number; y: number }[]; esp: number }> =
  ({ w, h, de, ate, pontos, fichas = [], esp }) => {
    const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.25), 1 - lin(NOW, ate, ate + 0.4));
    if (o <= 0) return null;
    const d = pontos.map(([x, y], i) => `${i ? "L" : "M"} ${(x * w).toFixed(1)} ${(y * h).toFixed(1)}`).join(" ");
    const cresce = clamp((NOW - de) / 0.7);
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
          <path d={d} fill="none" stroke="rgba(120,210,255,.5)" strokeWidth={esp * 2.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cresce} />
          <path d={d} fill="none" stroke="#e6fbff" strokeWidth={esp * 0.8} strokeLinecap="round" strokeDasharray={`${esp * 2.4} ${esp * 3}`} strokeDashoffset={-NOW * esp * 30}
            opacity={cresce} />
        </svg>
        {fichas.map((f, i) => {
          const p = NOW - f.t; if (p < 0 || p > 0.8) return null;
          const k = outC(p / 0.2), sobe = p * esp * 10, oo = 1 - lin(p, 0.5, 0.8);
          return <div key={i} style={{ position: "absolute", left: f.x * w, top: f.y * h - sobe, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * k})`, opacity: oo,
            fontFamily: BAL, fontSize: esp * 7, color: "#fff", background: "#1d7f6a", border: `${esp * 0.6}px solid ${CREME}`, borderRadius: esp * 3,
            padding: `${esp * 0.4}px ${esp * 2.6}px 0`, whiteSpace: "nowrap", lineHeight: 1.1, boxShadow: "0 4px 8px rgba(0,0,0,.4)" }}>+1 LOAD</div>;
        })}
      </div>
    );
  };

// ---------- a página do guia da associação do setor, na mão do Frank ----------
export const PaginaCLA: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.2);
  if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${0.5 + 0.5 * p}) rotate(${-4 + 2 * Math.sin(NOW * 1.3)}deg)`, transformOrigin: "85% 85%", opacity: clamp((NOW - from) / 0.06) }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fbf7ec, #efe7d2)", boxShadow: "0 10px 18px rgba(0,0,0,.45)", borderRadius: h * 0.012 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.08, background: PETROLEO, borderRadius: `${h * 0.012}px ${h * 0.012}px 0 0` }} />
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.115, fontFamily: MONO, fontWeight: 700, fontSize: h * 0.046, color: "#0d3f3c", lineHeight: 1.2 }}>
        COIN LAUNDRY ASSOCIATION<br /><span style={{ fontWeight: 400, fontStyle: "italic", color: "#45525b" }}>due-diligence guide for buyers</span></div>
      <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, top: h * 0.33, fontFamily: SERIFA, fontWeight: 700, fontSize: h * 0.112, color: "#1b2a33", lineHeight: 1.02, textAlign: "center" }}>
        “Everybody lies.”</div>
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.72, fontFamily: SERIFA, fontStyle: "italic", fontSize: h * 0.055, color: "#45525b", lineHeight: 1.25, textAlign: "center" }}>
        — one laundry expert,<br />quoted in the guide</div>
    </div>
  );
};

// ---------- a página do guia de auditoria do IRS, na mão do Max (tipografada, sem logotipo) ----------
export const PaginaIRS: React.FC<{ w: number; h: number; from: number; vira: number; sublinha: number; seta: number }> = ({ w, h, from, vira, sublinha, seta }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const virou = NOW >= vira, sq = virou ? 0.15 + 0.85 * outC((NOW - vira) / 0.14) : 1;
  const fs = h * 0.05;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${virou ? bate(NOW, vira, 0.35, 0.14) : 0.92}) rotate(${-2 + 1.5 * Math.sin(NOW * 1.1)}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfbf4, #f0eadb)", boxShadow: "0 12px 22px rgba(0,0,0,.45)" }} />
      {!virou ? <div style={{ position: "absolute", inset: w * 0.1, display: "flex", flexDirection: "column", gap: h * 0.05, justifyContent: "center" }}>
        {[0.9, 0.75, 0.85, 0.6].map((k, i) => <div key={i} style={{ height: h * 0.02, width: `${k * 100}%`, background: "rgba(60,70,90,.18)" }} />)}
      </div> : (
        <div style={{ position: "absolute", inset: 0, transform: `scaleX(${sq})` }}>
          <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.05, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.6, color: "#45525b", letterSpacing: 0.3, whiteSpace: "nowrap" }}>
            MARKET SEGMENT SPECIALIZATION PROGRAM</div>
          <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.1, fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.4, color: "#14202a", lineHeight: 1.05,
            borderBottom: `${h * 0.008}px solid #14202a`, paddingBottom: h * 0.02 }}>THE LAUNDROMAT<br />INDUSTRY</div>
          <div style={{ position: "absolute", left: w * 0.07, right: w * 0.13, top: h * 0.355, fontFamily: MONO, fontSize: fs * 0.98, color: "#1f2a33", lineHeight: 1.3 }}>
            “The water consumption analysis based on water usage is a common sense approach to{" "}
            <span style={{ position: "relative", fontWeight: 700 }}>estimate revenue
              <span style={{ position: "absolute", left: 0, bottom: -h * 0.006, height: h * 0.012, width: `${lin(NOW, sublinha, sublinha + 0.4) * 100}%`, background: TINTA, borderRadius: 2 }} /></span>
            {" "}of a laundromat.”</div>
          <div style={{ position: "absolute", right: w * 0.01, top: h * 0.42, width: w * 0.11, height: h * 0.22 }}><Seta t0={seta} cima={false} w={w * 0.11} h={h * 0.22} /></div>
          <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, bottom: h * 0.045, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.72, color: "#fff", background: "#14202a", lineHeight: 1.15,
            padding: `${h * 0.012}px ${w * 0.02}px`, textAlign: "center" }}>IRS audit guide for laundromats,<br />June 2000</div>
        </div>
      )}
    </div>
  );
};

// ---------- a folha do vendedor, na mão do Brody ----------
// antes do número: o que o vendedor «pode dizer» (propaganda); o 18 mil entra na voz; o Max risca, os 4 mil inventados
// aparecem e o carimbo «MADE UP» bate.
export const FolhaVendedor: React.FC<{ w: number; h: number; numero: number; sobe: number; risca: number; quatro: number; carimbo: number }> =
  ({ w, h, numero, sobe, risca, quatro, carimbo }) => {
    const NOW = useNow(), temNum = NOW >= numero;
    return (
      <div style={{ width: w, height: h, position: "relative", transform: `rotate(${1.5 * Math.sin(NOW * 1.7)}deg)` }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fffdf6, #f4ecd6)", borderRadius: h * 0.03, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.15)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.22, background: "#b3201c", borderRadius: `${h * 0.03}px ${h * 0.03}px 0 0`, display: "flex",
          alignItems: "center", justifyContent: "center", fontFamily: BAL, fontSize: h * 0.1, color: "#fff", letterSpacing: 0.5, lineHeight: 1, whiteSpace: "nowrap" }}>THE SELLER’S NUMBERS</div>
        {!temNum ? (
          <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.29, fontFamily: BAL, fontSize: h * 0.14, color: "#173b3a", lineHeight: 1.12, textAlign: "center" }}>
            ★ Cash business!<br />★ Runs itself!<br />★ Money printer!</div>
        ) : (
          <div style={{ position: "absolute", left: w * 0.03, right: w * 0.03, top: h * 0.27, textAlign: "center", lineHeight: 1 }}>
            <div style={{ fontFamily: BAL, fontSize: h * 0.12, color: "#45525b" }}>Washers bring in</div>
            <div style={{ position: "relative", display: "inline-block", fontFamily: BAL, fontSize: h * 0.28, color: "#0d4a47", marginTop: h * 0.01, whiteSpace: "nowrap",
              transform: `scale(${bate(NOW, numero, 0.6, 0.14)})` }}>$18,000<span style={{ fontSize: h * 0.13 }}> /mo</span><Xis k={lin(NOW, risca, risca + 0.28)} /></div>
          </div>
        )}
        {NOW >= quatro ? <div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.03, transform: "rotate(-4deg)" }}>
          <Escrito txt="$4,000/mo" t0={quatro} dur={0.45} size={h * 0.17} /></div> : null}
        {NOW >= carimbo ? <div style={{ position: "absolute", right: w * 0.03, bottom: h * 0.06, transform: `rotate(-12deg) scale(${bate(NOW, carimbo, 1.3, 0.12)})`, opacity: clamp((NOW - carimbo) / 0.04),
          fontFamily: BAL, fontSize: h * 0.12, color: TINTA, border: `${h * 0.025}px solid ${TINTA}`, borderRadius: h * 0.04, padding: `0 ${h * 0.05}px`, lineHeight: 1.1, whiteSpace: "nowrap",
          background: "rgba(255,250,240,.6)" }}>MADE UP</div> : null}
        {temNum ? <div style={{ position: "absolute", right: -w * 0.04, top: h * 0.2, fontFamily: MONO, fontWeight: 700, fontSize: h * 0.08, color: "#fff", background: PETROLEO, padding: `${h * 0.01}px ${h * 0.04}px`,
          transform: "rotate(6deg)", opacity: lin(NOW, numero, numero + 0.2) }}>EXAMPLE</div> : null}
        {NOW >= sobe && NOW < numero ? <div style={{ position: "absolute", left: -w * 0.13, top: h * 0.28, width: w * 0.12, height: h * 0.6 }}><Seta t0={sobe} cima w={w * 0.12} h={h * 0.6} /></div> : null}
      </div>
    );
  };

// ---------- etiqueta dourada com selo miúdo (múltiplo do preço) ----------
export const TagSelo: React.FC<{ w: number; h: number; from: number; txt: string; selo: string }> = ({ w, h, from, txt, selo }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = outC((NOW - from) / 0.18);
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: h * 0.06,
      transform: `scale(${0.5 + 0.5 * p})`, opacity: clamp((NOW - from) / 0.06) }}>
      <div style={{ fontFamily: BAL, fontSize: h * 0.4, color: "#ffd84a", WebkitTextStroke: `${h * 0.05}px #0b2a28`, paintOrder: "stroke fill", lineHeight: 1, whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: h * 0.13, color: CREME, background: `linear-gradient(${PETROLEO}, ${PETROLEO_E})`, border: `${h * 0.02}px solid ${OURO}`,
        borderRadius: h * 0.06, padding: `${h * 0.02}px ${h * 0.06}px`, whiteSpace: "pre", textAlign: "center", lineHeight: 1.15 }}>{selo}</div>
    </div>
  );
};
// carimbo grande com o número (o selo dele está na etiqueta ao lado)
export const Carimbo3: React.FC<{ w: number; h: number; from: number; txt: string; cor?: string }> = ({ w, h, from, txt, cor = TINTA }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BAL, fontSize: h * 0.62, color: cor, border: `${h * 0.08}px solid ${cor}`, borderRadius: h * 0.14, padding: `0 ${h * 0.18}px`, lineHeight: 1.05,
        background: "rgba(255,250,235,.9)", transform: `rotate(-8deg) scale(${bate(NOW, from, 1.3, 0.13)})`, whiteSpace: "nowrap", opacity: clamp((NOW - from) / 0.04) }}>{txt}</div>
    </div>
  );
};

// ---------- a moeda que o Brody joga (gira no ar) ----------
export const MoedaGira: React.FC<{ w: number; h: number; t0: number; dur: number }> = ({ w, h, t0, dur }) => {
  const NOW = useNow(), u = (NOW - t0) / dur;
  if (u < 0 || u > 1) return null;
  const y = h * (0.88 - 3.2 * u * (1 - u)), giro = Math.abs(Math.cos(u * Math.PI * 9));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={src("moeda.png")} maxRetries={10} style={{ position: "absolute", left: w * 0.15, top: y - w * 0.35, width: w * 0.7, height: w * 0.72, transform: `scaleX(${0.12 + 0.88 * giro})` }} />
    </div>
  );
};

// ---------- a bandeirinha vermelha espetada no hidrômetro ----------
export const Bandeira: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = outC((NOW - from) / 0.18), u = NOW - from;
  const onda = (k: number) => Math.sin(u * 9 - k * 2.2) * 3 * k;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translateY(${(1 - p) * -h * 0.6}px)`, opacity: clamp(u / 0.05) }}>
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.05, width: w * 0.045, height: h * 0.95, background: "linear-gradient(90deg, #6b6f72, #d8dcdf, #6b6f72)", borderRadius: w * 0.03 }} />
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.1, top: h * 0.04, width: w * 0.88, height: h * 0.45, overflow: "visible" }}>
        <path d={`M0 ${2 + onda(0)} Q50 ${-4 + onda(0.5)} 100 ${5 + onda(1)} L100 ${43 + onda(1)} Q50 ${37 + onda(0.5)} 0 ${48 + onda(0)} Z`} fill="#d42020" stroke="#7a0e0e" strokeWidth={2.5} />
      </svg>
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.04, width: w * 0.88, height: h * 0.45, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: BAL, fontSize: h * 0.2, color: "#fff", letterSpacing: 1, lineHeight: 1, whiteSpace: "nowrap" }}>RED FLAG</div>
    </div>
  );
};

// ---------- o adesivo «Subscribe» que o Brody bate no quadro de luz ----------
export const AdesivoInscreva: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(-6deg) scale(${bate(NOW, t0, 1.2, 0.13)})`, opacity: clamp((NOW - t0) / 0.04) }}>
      <div style={{ background: "linear-gradient(#e8322b, #b5130f)", border: `${h * 0.07}px solid #fff`, borderRadius: h * 0.22, boxShadow: "0 5px 10px rgba(0,0,0,.45)",
        fontFamily: BAL, fontSize: h * 0.5, color: "#fff", padding: `${h * 0.08}px ${h * 0.3}px 0`, lineHeight: 1.05, whiteSpace: "nowrap", letterSpacing: 0.5 }}>Subscribe</div>
    </div>
  );
};

// ---------- portal do vidro: a pintura seguinte recortada na elipse do vidro do hidrômetro (do tamanho dele) ----------
// A camada é a caixa do vidro e o recorte é a elipse inscrita nela: a pintura nunca passa para fora do mostrador. A pintura
// (pw × ph da caixa) é menor que o vidro; em volta dela, o escuro da noite, e as bordas da pintura somem num degradê que
// fica fora do quadro no último quadro (lá a pintura tem 1400 px de altura e o vidro já cobre o quadro inteiro).
export const PortalElipse: React.FC<{ w: number; h: number; bg: string; pw: number; ph: number; aparece: [number, number] }> =
  ({ w, h, bg, pw, ph, aparece }) => {
    const NOW = useNow(), o = lin(NOW, aparece[0], aparece[1]);
    if (o <= 0) return null;
    const mx = "linear-gradient(to right, transparent 0, #000 4%, #000 96%, transparent 100%)", my = "linear-gradient(to bottom, transparent 0, #000 10%, #000 90%, transparent 100%)";
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "ellipse(50% 50% at 50% 50%)", background: "#0b141b" }}>
          <div style={{ position: "absolute", left: ((1 - pw) / 2) * w, top: ((1 - ph) / 2) * h, width: pw * w, height: ph * h, WebkitMaskImage: mx, maskImage: mx }}>
            <Img src={src(bg + ".jpg")} maxRetries={10} style={{ display: "block", width: "100%", height: "100%", WebkitMaskImage: my, maskImage: my }} />
          </div>
        </div>
      </div>
    );
  };
