// Peças do capítulo 4 do episódio da lavanderia (pista 3, 172,88–235,28 s): a loja à noite que vira a Wash Quarters de São
// Francisco em 2018. O cavalete de papel do Max (páginas que viram), as fitas de fonte, o letreiro que acende e apaga, o
// rótulo tipografado, a casa acorrentada à porta, o aviso de aumento na porta, a placa «FOR LEASE», o buraco no chão que mostra
// os canos dos fundos (e é o portal para o capítulo 5), os papéis tipografados da associação do setor e a lupa.
// Paul Fiol é pessoa real: só silhueta e papel tipografado, nunca boneco com o nome dele. Nada aqui usa `drop-shadow` dentro
// de recorte (lição da amostra: quadro preto com câmera colada).
import React from "react";
import { Img } from "remotion";
import { F, clamp, outC } from "./kit";
import { useNow, lin, DIM } from "./camadas";
import { src, r01, VERMELHO } from "./pecas";
import MED4 from "./medidas4.json";

// as medidas das imagens novas deste capítulo ficam num arquivo próprio (o medidas.json é de todos e é escrito por vários
// montadores ao mesmo tempo); juntadas aqui ao dicionário do kit
Object.assign(DIM, MED4 as unknown as typeof DIM);
export { F };

export const BAL = "Baloo", MAO = "Caveat, Baloo", MONO = "'Courier New', Courier, monospace";
export const TINTA = "#16302f";
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));

// texto que se escreve da esquerda para a direita entre a e b (marcador do Max)
export const Escreve: React.FC<{ a: number; b: number; style: React.CSSProperties; children: React.ReactNode }> = ({ a, b, style, children }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const p = clamp((NOW - a) / Math.max(0.01, b - a));
  return <div style={{ position: "absolute", whiteSpace: "nowrap", lineHeight: 1, clipPath: `inset(-30% ${((1 - p) * 105).toFixed(1)}% -30% -5%)`, ...style }}>{children}</div>;
};
// fita tipografada com a fonte (o selo da Conferência, Parte 5), batida em t0
export const Fita: React.FC<{ t0: number; txt: React.ReactNode; style: React.CSSProperties; fs: number; rot?: number }> = ({ t0, txt, style, fs, rot = -1 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ position: "absolute", background: "#f6efd9", padding: `${fs * 0.3}px ${fs * 0.5}px ${fs * 0.2}px`, fontFamily: MONO, fontWeight: 700, fontSize: fs,
      color: "#2a3138", lineHeight: 1.18, boxShadow: "0 2px 4px rgba(0,0,0,.35)", borderLeft: `${fs * 0.5}px solid rgba(214,198,150,.9)`, boxSizing: "border-box",
      borderRight: `${fs * 0.5}px solid rgba(214,198,150,.9)`, transform: `rotate(${rot}deg) scale(${bate(NOW, t0, 0.35, 0.12)})`, opacity: clamp((NOW - t0) / 0.05), ...style }}>{txt}</div>
  );
};

// ---------- o cavalete: pernas de madeira (camada de trás) e o bloco de papel (camada da frente) ----------
export const Pernas: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: w, height: h, overflow: "visible" }}>
    <path d="M30 1 L7 99" stroke="#4a2e14" strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: w * 0.045 }} />
    <path d="M70 1 L93 99" stroke="#4a2e14" strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: w * 0.045 }} />
    <path d="M50 1 L51 95" stroke="#3a220e" strokeWidth={4} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: w * 0.035 }} />
    <path d="M30 1 L7 99" stroke="#9a6a36" strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: w * 0.018 }} />
    <path d="M70 1 L93 99" stroke="#9a6a36" strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: w * 0.018 }} />
  </svg>
);
// páginas: [início, componente]; a página que sai vira para cima (rola sobre a barra) em 0,25 s
export type Pagina = [number, React.FC<{ w: number; h: number }>];
export const Bloco: React.FC<{ w: number; h: number; paginas: Pagina[] }> = ({ w, h, paginas }) => {
  const NOW = useNow();
  let i = -1;
  for (let k = 0; k < paginas.length; k++) if (NOW >= paginas[k][0]) i = k;
  const folha = (P: React.FC<{ w: number; h: number }>, st: React.CSSProperties = {}) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "linear-gradient(#fbf8ef, #ede5d1)", ...st }}>
      {[0.25, 0.5, 0.75].map((x) => <div key={x} style={{ position: "absolute", left: 0, right: 0, top: h * x, height: 1, background: "rgba(120,140,150,.12)" }} />)}
      <P w={w} h={h} />
    </div>
  );
  const vira = i >= 1 ? lin(NOW, paginas[i][0], paginas[i][0] + 0.25) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -w * 0.015, top: h * 0.012, width: w * 1.03, height: h, background: "rgba(10,20,20,.5)" }} />
      {i >= 0 ? folha(paginas[i][1]) : null}
      {i >= 1 && vira < 1 ? folha(paginas[i - 1][1], { transformOrigin: "50% 0", transform: `scaleY(${(1 - vira).toFixed(3)})`, filter: `brightness(${1 - 0.3 * vira})` }) : null}
      <div style={{ position: "absolute", left: -w * 0.05, top: -h * 0.035, width: w * 1.1, height: h * 0.05, background: "linear-gradient(#a7743c, #5c3a18)", borderRadius: h * 0.01 }} />
    </div>
  );
};
// etiqueta vermelha «CLUE 3» batida no alto da página
export const TagPista: React.FC<{ t0: number; fs: number; style: React.CSSProperties; txt?: string }> = ({ t0, fs, style, txt = "CLUE 3" }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ position: "absolute", fontFamily: BAL, fontSize: fs, color: "#fff", background: VERMELHO, borderRadius: fs * 0.2, padding: `${fs * 0.1}px ${fs * 0.35}px 0`,
      lineHeight: 1.05, letterSpacing: fs * 0.04, whiteSpace: "nowrap", transform: `rotate(-4deg) scale(${bate(NOW, t0, 1.1, 0.13)})`, boxShadow: "0 3px 0 #7a0e0e", ...style }}>{txt}</div>
  );
};
// lavadorinha desenhada a marcador (ícone do censo) que aparece em t0; X a partir de x0
export const Lavadorinha: React.FC<{ t0: number; x0?: number; s: number; style: React.CSSProperties }> = ({ t0, x0, s, style }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const p = outC((NOW - t0) / 0.15), q = x0 !== undefined ? clamp((NOW - x0) / 0.16) : 0, q2 = x0 !== undefined ? clamp((NOW - x0 - 0.1) / 0.16) : 0;
  return (
    <svg viewBox="0 0 40 46" style={{ position: "absolute", width: s, height: (s * 46) / 40, overflow: "visible", transform: `scale(${0.6 + 0.4 * p})`, opacity: p, ...style }}>
      <rect x={3} y={3} width={34} height={40} rx={4} fill="rgba(255,255,255,.4)" stroke={TINTA} strokeWidth={3} />
      <line x1={3} y1={12} x2={37} y2={12} stroke={TINTA} strokeWidth={2.5} />
      <circle cx={20} cy={27} r={10} fill="rgba(110,170,190,.45)" stroke={TINTA} strokeWidth={3} />
      <circle cx={30} cy={7.5} r={1.8} fill={TINTA} />
      {q > 0 ? <path d="M-3 -3 L43 49" stroke={VERMELHO} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} /> : null}
      {q2 > 0 ? <path d="M43 -3 L-3 49" stroke={VERMELHO} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q2} /> : null}
    </svg>
  );
};
// barra do gráfico do aluguel: cresce de baixo para cima em 0,3 s (pode passar do alto da página: o aluguel estoura o bloco)
export const Barra: React.FC<{ t0: number; x: number; base: number; larg: number; alt: number; cor: string; valor: string; rot: string; fs: number; vermelho?: boolean }> =
  ({ t0, x, base, larg, alt, cor, valor, rot, fs, vermelho }) => {
    const NOW = useNow();
    if (NOW < t0) return null;
    const p = outC((NOW - t0) / 0.3), hh = alt * p;
    return (
      <>
        <div style={{ position: "absolute", left: x, top: base - hh, width: larg, height: hh, background: cor, border: `${fs * 0.08}px solid ${TINTA}`, boxSizing: "border-box",
          backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,.2) 0 3px, rgba(0,0,0,0) 3px 8px)" }} />
        <div style={{ position: "absolute", left: x + larg / 2, top: base - hh - fs * 1.05, transform: `translateX(-50%) scale(${bate(NOW, t0 + 0.25, vermelho ? 0.6 : 0.25, 0.12)})`,
          fontFamily: MAO, fontWeight: 700, fontSize: fs * (vermelho ? 1.2 : 1), color: vermelho ? VERMELHO : TINTA, whiteSpace: "nowrap", lineHeight: 1, opacity: clamp((NOW - t0 - 0.2) / 0.06) }}>{valor}</div>
        <div style={{ position: "absolute", left: x + larg / 2, top: base + fs * 0.12, transform: "translateX(-50%)", fontFamily: MAO, fontWeight: 700, fontSize: fs * 0.62, lineHeight: 1,
          color: "#3a4a4a", whiteSpace: "nowrap", opacity: clamp((NOW - t0) / 0.1) }}>{rot}</div>
      </>
    );
  };
// papel tipografado batido na página (citação com a fonte): entra grande e assenta em t0
export const Papel: React.FC<{ t0: number; style: React.CSSProperties; children: React.ReactNode; rot?: number }> = ({ t0, style, children, rot = -1.2 }) => {
  const NOW = useNow();
  if (NOW < t0 - 0.12) return null;
  const v = clamp((NOW - t0 + 0.12) / 0.12), s = NOW < t0 ? 1.5 - 0.5 * v : bate(NOW, t0, 0.06, 0.1);
  return (
    <div style={{ position: "absolute", background: "linear-gradient(#fdfaf1, #f0e8d3)", boxShadow: "0 5px 10px rgba(0,0,0,.4)", transform: `rotate(${rot + (1 - v) * 6}deg) scale(${s})`,
      opacity: v, fontFamily: MONO, color: "#1f2a33", boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );
};
// sublinhado e círculo a marcador vermelho que se desenham a partir de a
export const Sublinha: React.FC<{ a: number; dur?: number; style: React.CSSProperties }> = ({ a, dur = 0.35, style }) => {
  const NOW = useNow(), k = clamp((NOW - a) / dur);
  if (k <= 0) return null;
  return (
    <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{ position: "absolute", overflow: "visible", ...style }}>
      <path d="M1 6 C30 3 60 8 99 4" fill="none" stroke={VERMELHO} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k}
        vectorEffect="non-scaling-stroke" style={{ strokeWidth: 4 }} />
    </svg>
  );
};
export const Circula: React.FC<{ a: number; dur?: number; style: React.CSSProperties }> = ({ a, dur = 0.5, style }) => {
  const NOW = useNow(), k = clamp((NOW - a) / dur);
  if (k <= 0) return null;
  return (
    <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", overflow: "visible", ...style }}>
      <path d="M8 26 C8 6 92 4 94 24 C96 44 14 48 6 30 C2 20 20 10 40 8" fill="none" stroke={VERMELHO} strokeLinecap="round" pathLength={1} strokeDasharray={1}
        strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
    </svg>
  );
};
// a lupa que desliza até (ate) e fica balançando
export const Lupa: React.FC<{ t0: number; de: [number, number]; ate: [number, number]; L: number }> = ({ t0, de, ate, L }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const u = outC((NOW - t0) / 0.45), x = de[0] + (ate[0] - de[0]) * u + Math.sin(NOW * 2.2) * L * 0.02, y = de[1] + (ate[1] - de[1]) * u + Math.sin(NOW * 3) * L * 0.015;
  // o vidro da lupa.png fica em ≈ (0,36; 0,36) da imagem
  return <Img src={src("lupa.png")} maxRetries={10} style={{ position: "absolute", left: x - L * 0.36, top: y - L * 0.36 * (831 / 859), width: L, height: (L * 831) / 859, opacity: u }} />;
};

// ---------- o letreiro da loja: as letras acendem uma a uma e apagam piscando ----------
export const Letreiro: React.FC<{ w: number; h: number; txt: string; acende: number; apaga: number }> = ({ w, h, txt, acende, apaga }) => {
  const NOW = useNow();
  if (NOW < acende) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BAL, fontSize: h * 0.8, letterSpacing: h * 0.07, lineHeight: 1 }}>
      {txt.split("").map((c, i) => {
        const on = NOW >= acende + i * 0.04;
        const pisca = NOW >= apaga ? (NOW < apaga + 0.18 ? (Math.floor((NOW - apaga) * 40) % 2 === 0 ? 0.3 : 0.9) : 0) : 1;
        const k = on ? pisca * (0.55 + 0.45 * clamp((NOW - acende - i * 0.04) / 0.08)) : 0;
        return <span key={i} style={{ color: k > 0.5 ? "#fff1c4" : "#2c3a37", textShadow: k > 0 ? `0 0 ${h * 0.1}px rgba(255,214,120,${0.95 * k}), 0 0 ${h * 0.3}px rgba(255,190,90,${0.6 * k})` : "none",
          WebkitTextStroke: `${h * 0.025}px rgba(60,40,10,.55)`, paintOrder: "stroke fill", whiteSpace: "pre" }}>{c}</span>;
      })}
    </div>
  );
};
// rótulo tipografado colado num vidro (local e ano; nome): cola em t0; cada linha [texto, tamanho (fração de h), quando]
export const Rotulo: React.FC<{ w: number; h: number; t0: number; linhas: [string, number, number][]; rot?: number }> = ({ w, h, t0, linhas, rot = -2 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${rot}deg) scale(${bate(NOW, t0, 0.5, 0.12)})`,
      opacity: clamp((NOW - t0) / 0.05) }}>
      <div style={{ background: "#f7f0da", padding: `${h * 0.06}px ${h * 0.14}px ${h * 0.03}px`, boxShadow: "0 3px 6px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center",
        borderLeft: `${h * 0.09}px solid rgba(214,198,150,.95)`, borderRight: `${h * 0.09}px solid rgba(214,198,150,.95)` }}>
        {linhas.map(([t, fs, de], i) => NOW >= de ? <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: h * fs, color: "#1f2a33", whiteSpace: "nowrap", lineHeight: 1.12,
          opacity: clamp((NOW - de) / 0.08) }}>{t}</div> : null)}
      </div>
    </div>
  );
};
// recorte de jornal tipografado e pregado com fita (a prova real): veículo e data no alto, a manchete exata, colunas de texto
// cinza embaixo. Sem logotipo nem foto. Bate em t0.
const SERIFA = "'Liberation Serif', 'DejaVu Serif', Georgia, serif";
export const Recorte: React.FC<{ w: number; h: number; t0: number; veiculo: string; data: string; manchete: string; rot?: number }> =
  ({ w, h, t0, veiculo, data, manchete, rot = -1.5 }) => {
    const NOW = useNow();
    if (NOW < t0) return null;
    return (
      <div style={{ position: "relative", width: w, height: h, transform: `rotate(${rot}deg) scale(${bate(NOW, t0, 0.35, 0.14)})`, opacity: clamp((NOW - t0) / 0.05) }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#f4efe2, #e9e1cd)", boxShadow: "0 4px 8px rgba(0,0,0,.45)",
          clipPath: "polygon(0 2%, 3% 0, 22% 1.5%, 47% 0, 71% 1.2%, 100% 0, 99.2% 30%, 100% 62%, 99% 100%, 64% 98.6%, 38% 100%, 12% 98.8%, 0 100%, .8% 55%)" }} />
        <div style={{ position: "absolute", left: w * 0.04, right: w * 0.04, top: h * 0.06, display: "flex", justifyContent: "space-between", alignItems: "baseline",
          borderBottom: `${Math.max(1, h * 0.012)}px solid #2a2622`, paddingBottom: h * 0.02, fontFamily: SERIFA, color: "#2a2622" }}>
          <span style={{ fontSize: h * 0.115, fontWeight: 700, fontStyle: "italic" }}>{veiculo}</span>
          <span style={{ fontSize: h * 0.095, fontWeight: 700 }}>{data}</span>
        </div>
        <div style={{ position: "absolute", left: w * 0.04, right: w * 0.04, top: h * 0.255, fontFamily: SERIFA, fontWeight: 700, fontSize: h * 0.155, lineHeight: 1.06,
          color: "#141210" }}>{manchete}</div>
        {[0.04, 0.36, 0.68].map((x) => [0.84, 0.9].map((y) => <div key={`${x}${y}`} style={{ position: "absolute", left: w * x, top: h * y, width: w * 0.28,
          height: Math.max(1, h * 0.022), background: "rgba(60,55,50,.28)" }} />))}
        {[[-0.03, -0.06, -9], [0.83, -0.06, 8]].map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: w * x, top: h * y, width: w * 0.2, height: h * 0.13,
          background: "rgba(225,212,170,.85)", transform: `rotate(${r}deg)` }} />)}
      </div>
    );
  };
// o aviso de aumento colado na porta: voa até a porta e assenta em t0; «Rent from August:» em t1; o valor bate em t2
export const Aviso: React.FC<{ w: number; h: number; t0: number; t1: number; t2: number }> = ({ w, h, t0, t1, t2 }) => {
  const NOW = useNow();
  if (NOW < t0 - 0.35) return null;
  const u = clamp((NOW - t0 + 0.35) / 0.35), voo = 1 - outC(u);
  const fs = h * 0.085;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translate(${-voo * w * 2.4}px, ${-voo * h * 0.8}px) rotate(${-3 - voo * 50}deg) scale(${NOW >= t0 ? bate(NOW, t0, 0.1, 0.1) : 1})` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fffdf6, #f1ead8)", boxShadow: "0 5px 10px rgba(0,0,0,.5)" }} />
      {[[0.04, -0.02, -8], [0.8, -0.02, 8]].map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: w * x, top: h * y, width: w * 0.16, height: h * 0.05,
        background: "rgba(225,212,170,.9)", transform: `rotate(${r}deg)` }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.06, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.6, color: "#9e1c1c", letterSpacing: fs * 0.12 }}>NOTICE</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.215, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.0, color: "#1f2a33" }}>June 1, 2018</div>
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, top: h * 0.32, height: Math.max(1, h * 0.008), background: "#1f2a33" }} />
      {NOW >= t1 ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.365, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.68, whiteSpace: "nowrap", color: "#1f2a33",
        opacity: clamp((NOW - t1) / 0.08) }}>Rent from August:</div> : null}
      {NOW >= t2 ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.46, textAlign: "center", fontFamily: BAL, fontSize: fs * 2.7, color: "#c21d1d", lineHeight: 1,
        transform: `scale(${bate(NOW, t2, 0.9, 0.13)})` }}>$11,500</div> : null}
      {NOW >= t2 ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.685, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.0, color: "#1f2a33" }}>a month</div> : null}
      {NOW >= t2 + 0.3 ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.77, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.85, color: "#55606a",
        opacity: clamp((NOW - t2 - 0.3) / 0.1) }}>(was $4,800)</div> : null}
      {/* a fonte escrita no próprio papel (os números são da reportagem, não do aviso original) */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.025, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.47, color: "#55606a",
        lineHeight: 1.1 }}>Source: Mission Local,<br />June 19, 2018</div>
    </div>
  );
};
// a corrente da casa até a maçaneta: desenha-se entre t0 e t0 + 0,3 s; cadeado «LOAN» no meio. Pontos em fração da camada.
export const Corrente: React.FC<{ w: number; h: number; t0: number; de: [number, number]; ate: [number, number] }> = ({ w, h, t0, de, ate }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const p = outC((NOW - t0) / 0.3), n = 16;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const u = (i / n) * p, x = de[0] + (ate[0] - de[0]) * u, y = de[1] + (ate[1] - de[1]) * u + Math.sin((i / n) * Math.PI) * 0.1 * p;
    return [x * w, y * h] as [number, number];
  });
  const meio = pts[Math.round(n / 2)], lw = Math.hypot((ate[0] - de[0]) * w, (ate[1] - de[1]) * h) / n * 0.32;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      {pts.slice(1).map(([x, y], i) => {
        const [x0, y0] = pts[i], a = (Math.atan2(y - y0, x - x0) * 180) / Math.PI, L = Math.hypot(x - x0, y - y0);
        if (L < 0.5) return null;
        return <ellipse key={i} cx={(x + x0) / 2} cy={(y + y0) / 2} rx={L * 0.66} ry={lw * (i % 2 ? 0.5 : 1.15)} transform={`rotate(${a} ${(x + x0) / 2} ${(y + y0) / 2})`}
          fill="none" stroke={i % 2 ? "#7c8488" : "#c4cbcf"} strokeWidth={lw * 0.6} />;
      })}
      {p >= 0.99 ? (
        <g transform={`translate(${meio[0]} ${meio[1] + lw * 1.6}) scale(${bate(NOW, t0 + 0.3, 0.6, 0.12)})`}>
          <path d={`M ${-lw * 1.4} 0 L ${-lw * 1.4} ${-lw * 1.4} A ${lw * 1.4} ${lw * 1.4} 0 0 1 ${lw * 1.4} ${-lw * 1.4} L ${lw * 1.4} 0`} fill="none" stroke="#9aa2a6" strokeWidth={lw * 0.75} />
          <rect x={-lw * 2.6} y={0} width={lw * 5.2} height={lw * 3.6} rx={lw * 0.5} fill="#d9a93f" stroke="#6a4a10" strokeWidth={lw * 0.35} />
          <text x={0} y={lw * 2.55} textAnchor="middle" fontFamily={BAL} fontSize={lw * 2.0} fill="#3a2608">LOAN</text>
        </g>
      ) : null}
    </svg>
  );
};
// a placa «FOR LEASE» batida na vitrine apagada
export const PlacaAluga: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <div style={{ width: w, height: h, transform: `rotate(2deg) scale(${bate(NOW, t0, 0.7, 0.13)})`, opacity: clamp((NOW - t0) / 0.04), background: "#fbf7ee", border: `${h * 0.07}px solid #c21d1d`,
      boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BAL, fontSize: h * 0.34, color: "#c21d1d", letterSpacing: h * 0.02, lineHeight: 1, whiteSpace: "nowrap" }}>FOR LEASE</div>
      <div style={{ fontFamily: BAL, fontSize: h * 0.16, color: "#1f2a33", lineHeight: 1.1, whiteSpace: "nowrap" }}>AVAILABLE NOW</div>
    </div>
  );
};
// retângulo escuro que entra em t0 (as luzes da loja apagam)
export const Escuro: React.FC<{ w: number; h: number; t0: number; cor: string; dur?: number }> = ({ w, h, t0, cor, dur = 0.12 }) => {
  const NOW = useNow(), k = clamp((NOW - t0) / dur);
  if (k <= 0) return null;
  return <div style={{ width: w, height: h, background: cor, opacity: k }} />;
};
// cópia escurecida de uma fatia do cenário (as luzes apagam só onde a fatia tem pintura); k = brilho final
export const FatiaEscura: React.FC<{ w: number; h: number; img: string; t0: number; k: number; dur?: number }> = ({ w, h, img, t0, k, dur = 0.14 }) => {
  const NOW = useNow(), o = clamp((NOW - t0) / dur);
  if (o <= 0) return null;
  return <Img src={src(img)} maxRetries={10} style={{ width: w, height: h, opacity: o, filter: `brightness(${k}) saturate(.75)` }} />;
};
// pessoa real (Paul Fiol) só como silhueta contra a luz da loja: a figura em preto, um halo quente por trás; baixa a cabeça em «baixa»
export const Silhueta: React.FC<{ w: number; h: number; img: string; de: number; ate: number; baixa?: number }> = ({ w, h, img, de, ate, baixa = 1e9 }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.3), 1 - lin(NOW, ate - 0.12, ate));
  if (o <= 0) return null;
  const b = outC(lin(NOW, baixa, baixa + 0.5));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: -w * 0.4, top: -h * 0.05, width: w * 1.8, height: h * 0.95, background: "radial-gradient(ellipse, rgba(255,232,170,.55), rgba(255,232,170,0) 65%)" }} />
      <Img src={src(img + ".png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: "brightness(0)", opacity: 0.94,
        transform: `translateY(${b * h * 0.015}px) rotate(${b * 2.5}deg)`, transformOrigin: "50% 100%" }} />
    </div>
  );
};
// o «LEASE» no papel que o Frank ergue
export const PapelLease: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: h * 0.1, boxSizing: "border-box", opacity: clamp((NOW - from) / 0.08),
      transform: "rotate(-3deg)" }}>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: h * 0.2, color: "#1f2a33", letterSpacing: 1, lineHeight: 1 }}>LEASE</div>
      {[0, 1, 2, 3].map((k) => <div key={k} style={{ width: `${70 - k * 8}%`, height: Math.max(1, h * 0.025), background: "rgba(60,70,90,.45)", marginTop: h * 0.08 }} />)}
    </div>
  );
};

// ---------- o buraco no chão: os canos dos fundos (cen-lav-fundos) vistos por um corte no asfalto ----------
// A camada é exatamente a pintura (1,5:1). O corte é um polígono serrilhado dentro dela que abre em [abre0, abre1] (de uma
// rachadura) e, no mergulho, vai ao retângulo cheio em [exp0, exp1]. A borda (asfalto quebrado e terra) vai do corte até um
// contorno `fora`× maior: perto da câmera ela cobre o chão em volta, e a fatia do estacionamento pode sair sem pular.
// Rótulos dos canos em px da pintura [texto, x, y, quando, cor], que somem em `somem` (antes do fim do mergulho).
const NB = 44;
const contorno = (k: number, seed: number, amp: number, fora: number): [number, number][] => Array.from({ length: NB }, (_, i) => {
  const u = i / NB, per = 4 * u, lado = Math.floor(per), f = per - lado;
  const [x, y] = lado === 0 ? [-0.5 + f, -0.5] : lado === 1 ? [0.5, -0.5 + f] : lado === 2 ? [0.5 - f, 0.5] : [-0.5, 0.5 - f];
  const j = (r01(i, seed) - 0.5) * 2;
  const s = fora > 0 ? fora + j * 0.1 : 1 - (0.05 + 0.07 * Math.abs(j)) * 2 * amp;
  return [x * s * k, y * s * k];
});
export const Buraco: React.FC<{ w: number; h: number; abre: [number, number]; exp: [number, number]; fora?: number; rotulos?: [string, number, number, number, string][]; somem?: number }> =
  ({ w, h, abre, exp, fora = 1.6, rotulos = [], somem = 1e9 }) => {
    const NOW = useNow();
    if (NOW < abre[0]) return null;
    const a = outC(lin(NOW, abre[0] + 0.1, abre[1])), e = outC(lin(NOW, exp[0], exp[1]));
    const racha = lin(NOW, abre[0], abre[0] + 0.12);
    const dentro = contorno(Math.max(a, 0.001), 3, 1 - e, 0), fo = contorno(0.25 + 0.75 * outC(lin(NOW, abre[0], abre[1])), 5, 1, fora);
    const pts = (P: [number, number][]) => P.map(([x, y]) => `${(w / 2 + x * w).toFixed(1)},${(h / 2 + y * h).toFixed(1)}`).join(" ");
    const anel = `M ${pts(fo).split(" ").join(" L ")} Z M ${pts([...dentro].reverse()).split(" ").join(" L ")} Z`;
    const k = h / 1024, ro = 1 - lin(NOW, somem, somem + 0.25);
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
          <path d={anel} fill="#3a2a1d" fillRule="evenodd" />
          <path d={`M ${pts(fo).split(" ").join(" L ")} Z`} fill="none" stroke="#17120d" strokeWidth={h * 0.03} />
          {Array.from({ length: 11 }, (_, i) => { const [x, y] = fo[i * 4], [x2, y2] = dentro[i * 4];
            return <line key={i} x1={w / 2 + x * w} y1={h / 2 + y * h} x2={w / 2 + (x * 0.45 + x2 * 0.55) * w} y2={h / 2 + (y * 0.45 + y2 * 0.55) * h} stroke="#5e4c3a" strokeWidth={h * 0.014} />; })}
          {Array.from({ length: 16 }, (_, i) => { const [x, y] = fo[(i * 3) % NB], [x2, y2] = dentro[(i * 3) % NB], u = 0.25 + 0.5 * r01(i, 9);
            return <circle key={"p" + i} cx={w / 2 + (x * (1 - u) + x2 * u) * w} cy={h / 2 + (y * (1 - u) + y2 * u) * h} r={h * (0.012 + 0.014 * r01(i, 4))} fill="#6b5a48" />; })}
          {racha < 1 ? <path d={`M ${w * 0.08} ${h * 0.55} L ${w * 0.28} ${h * 0.44} L ${w * 0.5} ${h * 0.6} L ${w * 0.72} ${h * 0.42} L ${w * 0.92} ${h * 0.5}`} fill="none" stroke="#0e0a07"
            strokeWidth={h * 0.05} opacity={racha < 0.5 ? 1 : 2 - 2 * racha} /> : null}
        </svg>
        {a > 0.02 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: `polygon(${dentro.map(([x, y]) => `${(50 + x * 100).toFixed(2)}% ${(50 + y * 100).toFixed(2)}%`).join(", ")})` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
              <Img src={src("cen-lav-fundos.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
              {ro > 0 ? rotulos.map(([t, x, y, de, cor], i) => NOW >= de ? (
                <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${bate(NOW, de, 0.8, 0.12)})`, opacity: ro * clamp((NOW - de) / 0.05),
                  fontFamily: BAL, fontSize: 104, color: "#fff", background: cor, border: "9px solid #fff", borderRadius: 24, padding: "10px 34px 0", whiteSpace: "nowrap", lineHeight: 1.05 }}>{t}</div>) : null) : null}
              {/* beirada do corte (some no mergulho, para o último quadro ser a pintura limpa) */}
              <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 ${90 * (1 - e)}px ${110 * (1 - e)}px rgba(0,0,0,${(0.6 * (1 - e)).toFixed(3)})` }} />
            </div>
          </div>
        ) : null}
      </div>
    );
  };
