// Peças em HTML do ECS6 «El Turco»: brilho de vela (screen), raio-X do caixote com varredura, Turco com as portinhas
// abrindo UMA de cada vez, o caixote em corte (mecanismo das falas 7–8), marcador 1 · 2 · 3, contador de anos, o jornal
// real com o traço vermelho, adversário com matiz próprio e textos grandes. Tudo desenhado no tamanho da camada (w × h).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import { clamp, outC } from "../vertical/kit";
import { useNow, lin } from "../vertical/camadas";

const src = (s: string) => staticFile(FRAME.dir + s);
const BALOO = "Baloo";
export const AMBAR = "#ffc451"; // a luz da vela: o que o público via (VACÍA)
export const CIANO = "#72e2ff";  // o raio-X: o que estava escondido (HOMBRE)
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

// brilho de vela que soma luz (screen); tremula só entre fl[0] e fl[1] (fora disso fica parado em 0,8: o quadro 0 e o
// último quadro do laço têm de ser idênticos)
export const Glow: React.FC<{ w: number; h: number; cor?: string; a?: number; fl?: [number, number]; liga?: [number, number] }> = ({ w, h, cor = "255,196,110", a = 0.8, fl, liga }) => {
  const NOW = useNow();
  const tr = fl && NOW > fl[0] && NOW < fl[1] ? 0.8 + 0.2 * Math.sin(NOW * 9) * Math.sin(NOW * 3.7) : 0.8;
  const on = liga ? clamp((NOW - liga[0]) / 0.25) * (1 - clamp((NOW - liga[1]) / 0.3)) : 1;
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: tr * on,
    background: `radial-gradient(circle, rgba(${cor},${a}) 0, rgba(${cor},${a * 0.45}) 35%, rgba(${cor},0) 70%)` }} />;
};

const XR = "grayscale(1) sepia(1) hue-rotate(155deg) saturate(2.6) brightness(.92) contrast(1.25)";
// raio-X: o corte (corte-hombre / corte-vacio) em ciano, revelado por uma barra de luz que desce em 0,35 s a partir de t0
export const RaioX: React.FC<{ w: number; h: number; s: string; t0: number }> = ({ w, h, s, t0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.35);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -h * 0.06, background: "rgba(4,22,34,.82)", borderRadius: h * 0.05, clipPath: `inset(0 0 ${(1 - p) * 100}% 0)` }} />
      <Img src={src(s + ".png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: XR, clipPath: `inset(0 0 ${(1 - p) * 100}% 0)` }} />
      {p < 1 ? <div style={{ position: "absolute", left: -h * 0.06, width: w + h * 0.12, top: p * h - h * 0.02, height: h * 0.04,
        background: "rgba(190,245,255,.95)", boxShadow: `0 0 ${h * 0.06}px rgba(140,230,255,.9)` }} /> : null}
    </div>
  );
};

// o Turco com as portinhas abrindo uma de cada vez: fechado (turco-cerrado) e, por cima, o aberto recortado só na porta
// que já abriu (1 = engrenagens, à esquerda; 2 = vão escuro, à direita). Mesmo tamanho e enquadramento (PECAS.md).
export const TurcoP: React.FC<{ w: number; h: number; t1: number; t2: number }> = ({ w, h, t1, t2 }) => {
  const NOW = useNow();
  const pop = (t: number) => (NOW >= t && NOW < t + 0.18 ? 1 + 0.03 * (1 - (NOW - t) / 0.18) : 1);
  const parte = (l: number, r: number, t: number) => NOW >= t ? (
    <Img src={src("turco-abierto.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h,
      clipPath: `inset(46% ${(1 - r) * 100}% 14% ${l * 100}%)`, transform: `scale(${pop(t)})`, transformOrigin: "50% 100%" }} />) : null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={src("turco-cerrado.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      {parte(0, 0.55, t1)}
      {parte(0.55, 1, t2)}
    </div>
  );
};

// o caixote em corte (corte-sin-banco, 1438 × 982) em raio-X, com as três portas numeradas que acendem uma de cada vez e o
// homem dobrado (hombre-doblado na escala 0,46, banco no trilho, y 650) que desliza para o lado escuro antes de cada porta
export type Faixas = [number, number][];
export const Corte: React.FC<{ w: number; h: number; t0: number; x: (t: number) => number; luz: [Faixas, Faixas, Faixas]; so3?: [number, number] }> = ({ w, h, t0, x, luz, so3 }) => {
  const NOW = useNow(), k = w / 1438, rev = clamp((NOW - t0) / 0.35);
  const on = (iv: Faixas) => iv.reduce((m, [a, b]) => Math.max(m, clamp((NOW - a) / 0.1) * (1 - clamp((NOW - b) / 0.12))), 0);
  const L = luz.map(on), X = x(NOW), vx = x(NOW + 0.05) - x(NOW - 0.05);
  const RECT: [number, number, number, number][] = [[90, 140, 310, 540], [420, 140, 920, 540], [90, 700, 1250, 120]];
  const NUM: [number, number, number][] = [[245, -125, 205], [880, -125, 205], [715, 760, 160]]; // conserto 1: ~40% maiores
  const MW = 207, MH = 521;
  return (
    <div style={{ width: w, height: h, position: "relative", clipPath: rev < 1 ? `inset(-30% 0 ${(1 - rev) * 100}% 0)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1438, height: 982, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        <Img src={src("corte-sin-banco.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1438, height: 982, filter: XR }} />
        {RECT.map(([l, t, ww, hh], i) => (
          <div key={i} style={{ position: "absolute", left: l, top: t, width: ww, height: hh, mixBlendMode: "screen", opacity: 0.92 * L[i],
            background: "radial-gradient(ellipse at 50% 55%, rgba(255,214,130,.95), rgba(255,176,70,.6) 60%, rgba(255,150,50,.3))" }} />
        ))}
        <Img src={src("hombre-doblado.png")} maxRetries={10} style={{ position: "absolute", left: X - MW / 2, top: 650 - MH, width: MW, height: MH }} />
        {X < 560 ? (
          <div style={{ position: "absolute", left: 90, top: 140, width: 310, height: 540, overflow: "hidden", opacity: 0.62 * clamp((560 - X) / 120) }}>
            <Img src={src("corte-sin-banco.png")} maxRetries={10} style={{ position: "absolute", left: -90, top: -140, width: 1438, height: 982, filter: XR }} />
          </div>
        ) : null}
        {Math.abs(vx) > 2 ? (
          <svg width={240} height={90} viewBox="0 0 240 90" style={{ position: "absolute", left: vx < 0 ? X + 110 : X - 350, top: 560, overflow: "visible",
            transform: vx < 0 ? undefined : "scaleX(-1)" }}>
            {[0, 1, 2].map((i) => <polyline key={i} points={`${30 + i * 70},10 ${-5 + i * 70},45 ${30 + i * 70},80`} fill="none" stroke="#fff"
              strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * ((Math.floor(NOW * 12) + i) % 3 === 0 ? 1 : 0.4)} />)}
          </svg>
        ) : null}
        {NUM.map(([cx, cy, d], i) => {
          const lit = L[i], s = 1 + 0.25 * lit * (1 - clamp((NOW - (luz[i].find(([a]) => NOW >= a && NOW < a + 0.3)?.[0] ?? -9)) / 0.25));
          return (
            <div key={i} style={{ position: "absolute", left: cx - d / 2, top: cy - d / 2, width: d, height: d, borderRadius: "50%", display: "flex",
              alignItems: "center", justifyContent: "center", transform: `scale(${s})`, opacity: i === 2 && so3 ? clamp((NOW - so3[0]) / 0.15) * (1 - clamp((NOW - so3[1]) / 0.2)) : 1,
              background: lit > 0.5 ? "rgba(70,36,4,.85)" : "rgba(3,22,32,.85)", border: `${d * 0.06}px solid ${lit > 0.5 ? AMBAR : CIANO}` }}>
              <div style={{ fontFamily: BALOO, fontSize: d * 0.78, lineHeight: 1, marginTop: d * 0.08, color: lit > 0.5 ? AMBAR : CIANO,
                WebkitTextStroke: `${d * 0.05}px #000`, paintOrder: "stroke fill" }}>{i + 1}</div>
            </div>
          );
        })}
      </div>
      {rev < 1 ? <div style={{ position: "absolute", left: 0, width: w, top: rev * h - 6, height: 12, background: "rgba(190,245,255,.95)",
        boxShadow: "0 0 30px rgba(140,230,255,.9)" }} /> : null}
    </div>
  );
};

// texto grande (Baloo branco com contorno) que entra com soco em from; faixa = tarja escura atrás (conserto 1: rótulos que
// caíam sobre cenário claro ou sobre o fantasma do boneco)
export const Grande: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; faixa?: boolean }> = ({ w, h, t, from, cor = "#fff", faixa }) => {
  const NOW = useNow(), k = 1 + 0.35 * (1 - outC((NOW - from) / 0.18));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${k})`, opacity: NOW >= from ? 1 : 0, background: faixa ? "rgba(8,6,4,.72)" : undefined,
        borderRadius: h * 0.22, padding: faixa ? `0 ${h * 0.22}px` : 0 }}>
        <div style={{ fontFamily: BALOO, fontSize: h * 0.82, lineHeight: 1, marginTop: h * 0.1, color: cor, WebkitTextStroke: `${h * 0.1}px #000`, paintOrder: "stroke fill",
          whiteSpace: "nowrap", textShadow: `0 ${h * 0.06}px 0 rgba(0,0,0,.5)` }}>{t}</div>
      </div>
    </div>
  );
};

// placa de lugar e ano em duas linhas, sobre tarja escura (Havana: «LA HABANA» / «1838»), soco na entrada
export const Placa: React.FC<{ w: number; h: number; l1: string; l2: string; from: number }> = ({ w, h, l1, l2, from }) => {
  const NOW = useNow(), k = 1 + 0.25 * (1 - outC((NOW - from) / 0.18)), fs = h * 0.4;
  const st = (cor: string): React.CSSProperties => ({ fontFamily: BALOO, fontSize: fs, lineHeight: 1.05, color: cor, WebkitTextStroke: `${fs * 0.12}px #000`,
    paintOrder: "stroke fill", whiteSpace: "nowrap", textAlign: "center" });
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${k})`, opacity: NOW >= from ? 1 : 0, background: "rgba(10,12,6,.74)", borderRadius: h * 0.1,
        padding: `${h * 0.05}px ${h * 0.12}px ${h * 0.02}px`, boxShadow: "0 8px 24px rgba(0,0,0,.5)" }}>
        <div style={st("#ffffff")}>{l1}</div><div style={st("#ffd84a")}>{l2}</div>
      </div>
    </div>
  );
};

// raios de luz que saem da chama e passam por trás das engrenagens (leque cônico que gira devagar, esmaecendo com a distância)
export const Leque: React.FC<{ w: number; h: number; cor?: string }> = ({ w, h, cor = "255,206,120" }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, borderRadius: "50%",
    background: `repeating-conic-gradient(from ${NOW * 14}deg, rgba(${cor},.95) 0deg 2.6deg, rgba(${cor},0) 6deg 13deg)`,
    WebkitMaskImage: "radial-gradient(circle, #000 6%, rgba(0,0,0,.55) 30%, rgba(0,0,0,0) 68%)" }} />;
};

// brilho que corre pelos dentes: a mesma imagem (s) mais clara e quente, recortada numa faixa diagonal que atravessa da esquerda
// para a direita em cada t de ts (0,4 s por passada); base = quanto da cópia clara fica acesa fora das passadas (0–1)
export const Reflexo: React.FC<{ w: number; h: number; s: string; ts: number[]; base?: number }> = ({ w, h, s, ts, base = 0 }) => {
  const NOW = useNow();
  const banda = ts.map((t0) => (NOW - t0) / 0.4).find((p) => p >= 0 && p <= 1);
  const x = banda === undefined ? -1 : -0.3 + 1.6 * banda, b = 0.16;
  const clip = `polygon(${(x - b) * 100}% 0, ${(x + b) * 100}% 0, ${(x + b - 0.3) * 100}% 100%, ${(x - b - 0.3) * 100}% 100%)`;
  const im = (st: React.CSSProperties) => <Img src={src(s + ".png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h,
    filter: "brightness(1.9) saturate(1.3) sepia(.25)", ...st }} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {base > 0 ? im({ opacity: base }) : null}
      {banda !== undefined ? im({ clipPath: clip, opacity: 0.95 }) : null}
    </div>
  );
};

// marcador da trapaça: 1 · 2 · 3, cada número na sua palavra; o 3 ganha um círculo vermelho em t3
export const Marcador: React.FC<{ w: number; h: number; ts: number[]; t3: number }> = ({ w, h, ts, t3 }) => {
  const NOW = useNow(), fs = h * 0.86;
  const num = (n: number, at: number) => {
    const k = NOW < at ? 0 : 1 + 0.5 * (1 - outC((NOW - at) / 0.16)) + (n === 3 && NOW >= t3 ? 0.35 * (1 - outC((NOW - t3) / 0.2)) : 0);
    return <span style={{ display: "inline-block", width: fs * 0.62, textAlign: "center", transform: `scale(${k})`, color: n === 3 && NOW >= t3 ? "#ff5a4a" : "#ffd84a" }}>{n}</span>;
  };
  const dot = (at: number) => <span style={{ display: "inline-block", width: fs * 0.42, textAlign: "center", opacity: NOW >= at ? 1 : 0 }}>·</span>;
  const pc = clamp((NOW - t3) / 0.3), r = h * 0.62;
  return (
    <div style={{ width: w, height: h, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BALOO, fontSize: fs, lineHeight: 1, marginTop: h * 0.1, WebkitTextStroke: `${fs * 0.12}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
        {num(1, ts[0])}{dot(ts[1])}{num(2, ts[1])}{dot(ts[2])}{num(3, ts[2])}
      </div>
      {NOW >= t3 ? (
        <svg width={r * 2.2} height={r * 2.2} viewBox={`0 0 ${r * 2.2} ${r * 2.2}`} style={{ position: "absolute", left: w / 2 + fs * 0.83 - r * 1.1, top: h / 2 - r * 1.1 + h * 0.05, overflow: "visible" }}>
          <ellipse cx={r * 1.1} cy={r * 1.1} rx={r * 0.95} ry={r} fill="none" stroke="#e0221b" strokeWidth={h * 0.1} strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - pc} transform={`rotate(-8 ${r * 1.1} ${r * 1.1})`} />
        </svg>
      ) : null}
    </div>
  );
};

// contador de anos (1827 → 1837) em [t0, t1], soco no fim
export const Anos: React.FC<{ w: number; h: number; de: number; ate: number; t0: number; t1: number }> = ({ w, h, de, ate, t0, t1 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / (t1 - t0)), v = Math.round(de + (ate - de) * outC(p));
  const pop = NOW >= t1 ? 1 + 0.22 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < t0 - 0.05 ? 0 : 1 }}>
      <div style={{ fontFamily: BALOO, fontSize: h * 0.86, lineHeight: 1, marginTop: h * 0.1, color: "#ffd84a", WebkitTextStroke: `${h * 0.08}px #000`, paintOrder: "stroke fill",
        transform: `scale(${pop})`, letterSpacing: h * 0.03, textShadow: "0 0 24px rgba(255,200,60,.55)" }}>{v}</div>
    </div>
  );
};

// o jornal real de 1827 colado como papel, com o traço vermelho sob «a human agent has always been concealed,» (x 0,015–0,89;
// traço em y 0,567), desenhado entre t0 e t0 + 0,5
export const Jornal: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.5));
  return (
    <div style={{ width: w, height: h, position: "relative", boxShadow: "0 12px 28px rgba(0,0,0,.6)", background: "#efe6cf" }}>
      <Img src={src("arquivo/jornal-1827.jpg")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "contrast(1.12) sepia(.1)" }} />
      <div style={{ position: "absolute", left: 0.015 * w, top: 0.562 * h, width: 0.875 * w * p, height: Math.max(3, 0.011 * h), background: "#e0221b",
        borderRadius: h * 0.006, opacity: NOW >= t0 ? 0.95 : 0 }} />
    </div>
  );
};

// lupa sobre a frase do jornal (conserto 1): as duas metades da linha «a human agent has always been concealed,» recortadas do
// próprio documento (x 0,012–0,389 e 0,389–0,884; linha y 0,52–0,567), uma sobre a outra num papel, cada uma sublinhada
export const Lupa: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), pop = 0.75 + 0.25 * outC(clamp((NOW - t0) / 0.2));
  const IW = 1684, IH = 1320, y0 = 0.52, y1 = 0.567, pad = h * 0.08, rowH = (h - pad * 3) / 2, sc = rowH / ((y1 - y0) * IH);
  const rows: [number, number, number][] = [[0.012, 0.389, t0 + 0.15], [0.389, 0.884, t0 + 0.5]];
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#efe6cf", padding: pad, paddingBottom: pad * 0.5, boxShadow: `0 ${h * 0.1}px ${h * 0.3}px rgba(0,0,0,.7)`, border: `${h * 0.015}px solid #b9a888`,
        transform: `scale(${pop}) rotate(-1deg)` }}>
        {rows.map(([x0, x1, tl], i) => (
          <div key={i} style={{ position: "relative", width: (x1 - x0) * IW * sc, height: rowH, marginBottom: pad * 0.5, overflow: "hidden" }}>
            <Img src={src("arquivo/jornal-1827.jpg")} maxRetries={10} style={{ position: "absolute", left: -x0 * IW * sc, top: -y0 * IH * sc, width: IW * sc, height: IH * sc,
              maxWidth: "none", filter: "contrast(1.25) sepia(.1)" }} />
            <div style={{ position: "absolute", left: 0, bottom: rowH * 0.02, height: rowH * 0.09, width: `${100 * outC(clamp((NOW - tl) / 0.35))}%`, background: "#e0221b",
              borderRadius: rowH * 0.05 }} />
          </div>
        ))}
      </div>
    </div>
  );
};

// recorte com matiz e espelho (adversários «um por vez», cada um com outra cor de casaco)
export const Tinte: React.FC<{ w: number; h: number; s: string; filtro?: string; flip?: boolean }> = ({ w, h, s, filtro, flip }) => (
  <Img src={src(s + ".png")} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
);

// traço de medida (régua): linha que cresce de baixo para cima (vertical) ou da esquerda (horizontal, tracejada) a partir de t0
export const Traco: React.FC<{ w: number; h: number; t0: number; vertical?: boolean; cor?: string }> = ({ w, h, t0, vertical, cor = "#ffd84a" }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.45));
  return vertical
    ? <div style={{ width: w, height: h, display: "flex", alignItems: "flex-end" }}><div style={{ width: w, height: h * p, background: cor, borderRadius: w / 2, boxShadow: "0 0 0 3px #000" }} /></div>
    : <div style={{ width: w * p, height: h, backgroundImage: `repeating-linear-gradient(90deg, ${cor} 0 ${h * 4}px, transparent ${h * 4}px ${h * 6.5}px)` }} />;
};

export { io };
