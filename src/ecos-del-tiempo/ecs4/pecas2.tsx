// Peças em HTML só do ECS4 «Alves dos Reis»: a nota com número, a lupa que amplia, a fila das notas gêmeas, os maços
// numerados, o numerador, a barra de controle do banco, a rota no mapa, a firma decalcada, a folhinha da cela.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import { clamp, outC } from "../vertical/kit";
import { useNow, lin } from "../vertical/camadas";

const B = "Baloo", MONO = "'Courier New', Courier, monospace";
const img = (s: string) => staticFile(FRAME.dir + s);

// a nota desenhada com o número nos dois vãos (alto à direita do centro, embaixo à esquerda); acesa = número vermelho
export const NotaNum: React.FC<{ w: number; num?: string; acesa?: number; cor?: string; rotulo?: number }> = ({ w, num, acesa = 0, cor = "#3a1a10", rotulo = 0 }) => {
  const h = (w * 925) / 1508, fs = h * 0.12;
  const n = (l: string, t: string) => num ? (
    <div style={{ position: "absolute", left: l, top: t, transform: "translate(-50%,-50%)", fontFamily: MONO, fontWeight: 700, fontSize: fs, whiteSpace: "nowrap",
      color: acesa > 0.01 ? `rgb(${58 + 170 * acesa},${26 - 6 * acesa},${16})` : cor, textShadow: acesa > 0.01 ? `0 0 ${fs * 0.6 * acesa}px rgba(255,40,30,${acesa})` : undefined }}>{num}</div>
  ) : null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={img("obj-nota-500.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      {n("71%", "27%")}{n("31%", "81%")}
      {num && rotulo > 0.01 ? ( // conserto 2: o número de baixo em letra grande (≈ 1,9× o impresso), vermelho, sobre um rótulo colado a ele
        <div style={{ position: "absolute", left: "41%", top: "81%", transform: `translate(-50%,-50%) scale(${1.18 - 0.18 * outC(rotulo)})`, opacity: Math.min(1, rotulo * 2),
          fontFamily: MONO, fontWeight: 700, fontSize: h * 0.27, lineHeight: 1.08, whiteSpace: "nowrap", color: "#c81e1e", padding: `0 ${h * 0.03}px`,
          background: "rgba(247,240,222,.96)", border: `${h * 0.012}px solid #c81e1e`, borderRadius: h * 0.02, boxShadow: `0 ${h * 0.01}px ${h * 0.03}px rgba(0,0,0,.45)`,
          textShadow: acesa > 0.01 ? `0 0 ${h * 0.05 * acesa}px rgba(255,40,30,${0.8 * acesa})` : undefined }}>{num}</div>
      ) : null}
    </div>
  );
};

// a nota sob a lupa: a nota inteira (w) e, no retrato do navegador (0,25; 0,42), o vidro que amplia 1,8× com o aro e o cabo
// da lupa por cima (cabo para baixo e à direita)
export const NotaLupa: React.FC<{ w: number }> = ({ w }) => {
  const h = (w * 925) / 1508, D = h * 0.64, cx = w * 0.25, cy = h * 0.42, Z = 1.8;
  const Wl = D / 0.78, Hl = (Wl * 905) / 445;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <NotaNum w={w} />
      <div style={{ position: "absolute", left: cx - D / 2, top: cy - D / 2, width: D, height: D, borderRadius: "50%", overflow: "hidden",
        boxShadow: "inset 0 0 18px rgba(0,0,0,.35)" }}>
        <div style={{ position: "absolute", left: D / 2 - cx * Z, top: D / 2 - cy * Z }}><NotaNum w={w * Z} /></div>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,.35), rgba(255,255,255,0) 45%)" }} />
      </div>
      <Img src={img("obj-lupa.png")} maxRetries={10} style={{ position: "absolute", left: cx - Wl / 2, top: cy - 0.245 * Hl, width: Wl, height: Hl,
        transform: "rotate(-40deg)", transformOrigin: `50% ${24.5}%` }} />
    </div>
  );
};

// a fila de cinco notas que o perito moço arruma pela numeração; as duas do meio são gêmeas. Conserto 2: em tPar as gêmeas
// saem da fila e ficam uma sobre a outra (a 2ª sobe, a 3ª vai para baixo dela, com um vão de GAP para o carimbo), as
// outras somem; em tRot o número de baixo de cada uma ganha o rótulo grande; em tAcende ele brilha.
const NUMS = ["1K 02199", "1K 02200", "1K 02201", "1K 02201", "1K 02202"];
export const FILA_GAP = 22; // vão entre as gêmeas empilhadas, em unidades da fila (largura 440)
export const Fila: React.FC<{ w: number; h: number; t0: number; tGem: number; tPar: number; tRot: number; tAcende: number }> = ({ w, h, t0, tGem, tPar, tRot, tAcende }) => {
  const NOW = useNow(), u = w / 440, nw = 80 * u, nh = (nw * 925) / 1508, S = (nh + FILA_GAP * u) / 2;
  const par = lin(NOW, tPar, tPar + 0.45), pp = par * par * (3 - 2 * par);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "visible" }}>
      {NUMS.map((num, i) => {
        const ti = t0 + i * 0.32, p = outC(lin(NOW, ti, ti + 0.3));
        const gem = i === 2 || i === 3, dim = gem ? 1 : (1 - 0.65 * lin(NOW, tGem, tGem + 0.3)) * (1 - lin(NOW, tPar, tPar + 0.3));
        const dx = i === 3 ? -88 * u * pp : 0, dy = i === 2 ? -S * pp : i === 3 ? S * pp : 0;
        const acesa = gem ? lin(NOW, tAcende, tAcende + 0.15) : 0, rot = gem ? lin(NOW, tRot, tRot + 0.15) : 0;
        const anel = gem ? lin(NOW, tGem, tGem + 0.2) * (1 - lin(NOW, tPar + 0.2, tPar + 0.5)) : 0;
        if (p * dim < 0.005) return null;
        return (
          <div key={i} style={{ position: "absolute", left: i * 88 * u + dx, top: (h - nh) / 2 - (1 - p) * 60 * u + dy, opacity: p * dim,
            boxShadow: anel > 0 ? `0 0 0 ${3 * u}px rgba(255,216,74,${anel}), 0 0 ${14 * u}px rgba(255,216,74,${anel})` : "0 3px 6px rgba(0,0,0,.4)", zIndex: i === 3 ? 2 : 1 }}>
            <NotaNum w={nw} num={num} acesa={acesa} rotulo={rot} />
          </div>
        );
      })}
    </div>
  );
};

// coluna de números de um maço: em ordem (verde, em escadinha) ou revueltos (vermelho); escreve um por um a partir de t0
export const Numeros: React.FC<{ w: number; h: number; nums: string[]; cor: string; t0: number; passo?: number }> = ({ w, h, nums, cor, t0, passo = 0.24 }) => {
  const NOW = useNow(), fs = h / (nums.length * 1.25);
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", justifyContent: "center", background: "rgba(243,238,226,.93)", borderRadius: fs * 0.2,
      boxShadow: "0 6px 16px rgba(0,0,0,.5)", padding: `0 ${fs * 0.3}px` }}>
      {nums.map((n, i) => {
        const p = lin(NOW, t0 + i * passo, t0 + i * passo + 0.12);
        return <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: fs, lineHeight: 1.2, color: cor, opacity: p, transform: `translateX(${(1 - p) * 20}px)`,
          marginLeft: cor === "#1d7a2e" ? i * fs * 0.35 : 0, whiteSpace: "nowrap" }}>{n}</div>;
      })}
    </div>
  );
};

// barra «CONTROL DEL BANCO»: enche até `ate` entre t0 e t1; em tTrinca para e trinca (risco em zigue-zague, cor apaga)
export const Barra: React.FC<{ w: number; h: number; t0: number; t1: number; ate: number; de?: number; tTrinca?: number }> = ({ w, h, t0, t1, ate, de = 0, tTrinca }) => {
  const NOW = useNow(), v = de + (ate - de) * outC(lin(NOW, t0, t1)), tr = tTrinca !== undefined ? lin(NOW, tTrinca, tTrinca + 0.2) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", fontFamily: B }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.38, fontSize: h * 0.32, color: "#fff", WebkitTextStroke: `${h * 0.05}px #000`,
        paintOrder: "stroke fill", textAlign: "center", lineHeight: 1 }}>CONTROL DEL BANCO</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.52, background: "#1a120c", border: `${h * 0.05}px solid #e8c66a`, borderRadius: h * 0.1, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${v * 100}%`, background: tr > 0 ? `rgb(${200 - 90 * tr},${50 + 20 * tr},${40})` : "linear-gradient(#ffd84a,#e0a01e)" }} />
        <div style={{ position: "absolute", left: "48%", top: 0, bottom: 0, width: 2, background: "rgba(255,255,255,.6)" }} />
        {tr > 0 ? <svg viewBox="0 0 100 20" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path d="M 30 0 L 34 7 L 29 11 L 36 15 L 33 20" stroke="#fff" strokeWidth={1.4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tr} />
          <path d="M 44 0 L 41 6 L 47 12 L 43 20" stroke="#fff" strokeWidth={1.2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tr} /></svg> : null}
      </div>
    </div>
  );
};

// rodas do numerador: cada roda gira números ao acaso e trava no algarismo final, uma depois da outra (t0 … t1)
export const Rodas: React.FC<{ w: number; h: number; t0: number; t1: number; txt: string }> = ({ w, h, t0, t1, txt }) => {
  const NOW = useNow(), n = txt.length;
  return (
    <div style={{ width: w, height: h, display: "flex", gap: w * 0.01 }}>
      {txt.split("").map((ch, i) => {
        const tl = t0 + ((t1 - t0) * (i + 1)) / n, girando = NOW < tl, k = Math.floor(NOW * 24 + i * 3) % 10;
        return <div key={i} style={{ flex: 1, background: "linear-gradient(#d8d8d8,#fafafa 45%,#9a9a9a)", border: "2px solid #555", borderRadius: 4, display: "flex",
          alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, fontSize: h * 0.62, color: girando ? "#666" : "#111",
          transform: girando ? `translateY(${((NOW * 24) % 1) * 8 - 4}px)` : undefined }}>{girando && ch !== " " ? String(k) : ch}</div>;
      })}
    </div>
  );
};

// rota no mapa: linha tracejada de A a B (px da caixa) desenhada entre t0 e t1, com ponta de seta
export const Rota: React.FC<{ w: number; h: number; a: [number, number]; b: [number, number]; t0: number; t1: number; cor?: string }> = ({ w, h, a, b, t0, t1, cor = "#c81e1e" }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t1)), x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (NOW < t0) return null;
  const s = Math.min(w, h) * 0.06 + 8;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={cor} strokeWidth={s * 0.35} strokeDasharray={`${s * 0.9} ${s * 0.6}`} strokeLinecap="round" />
      <circle cx={a[0]} cy={a[1]} r={s * 0.45} fill={cor} />
      <polygon points={`${x},${y} ${x - s * Math.cos(ang - 0.45)},${y - s * Math.sin(ang - 0.45)} ${x - s * Math.cos(ang + 0.45)},${y - s * Math.sin(ang + 0.45)}`} fill={cor} />
    </svg>
  );
};

// a firma do banco decalcada a lápis, escrita entre t0 e t1
export const Firma: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1);
  return (
    <svg width={w} height={h} viewBox="0 0 120 40" style={{ overflow: "visible" }}>
      <path d="M 4 30 C 10 4, 18 4, 16 26 C 15 36, 26 10, 32 22 C 36 30, 40 12, 46 20 C 50 26, 54 14, 60 22 L 66 16 C 72 8, 78 30, 86 18 C 92 10, 100 26, 116 12"
        fill="none" stroke="#2a3a7a" strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};

// folhinha da cela: o ano vira de 1925 a 1945 entre t0 e t1 (as folhas caem)
export const Folhinha: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), ano = 1925 + Math.floor(p * 20 + 1e-6), f = (p * 20) % 1;
  return (
    <div style={{ width: w, height: h, position: "relative", fontFamily: B }}>
      <div style={{ position: "absolute", inset: 0, background: "#efe6cf", border: `${w * 0.04}px solid #5a4126`, boxShadow: "0 4px 10px rgba(0,0,0,.5)", display: "flex",
        alignItems: "center", justifyContent: "center", fontSize: h * 0.3, color: ano >= 1945 ? "#a3201b" : "#3a2a1a", lineHeight: 1 }}>{ano}</div>
      {p > 0 && p < 1 ? <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, background: "#efe6cf", border: `${w * 0.04}px solid #5a4126`,
        transformOrigin: "50% 0%", transform: `translateY(${f * h * 0.9}px) rotate(${f * 35}deg)`, opacity: 1 - f, display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: h * 0.3, color: "#3a2a1a" }}>{ano - 1}</div> : null}
    </div>
  );
};

// «?» vermelho que bate em t0 e pulsa
export const Interroga: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), k = 1 + 1.1 * (1 - outC((NOW - t0) / 0.14)), pul = 1 + 0.06 * Math.sin((NOW - t0) * 9);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: B, fontSize: h * 0.95, lineHeight: 1,
    color: "#e0221b", WebkitTextStroke: `${h * 0.06}px #000`, paintOrder: "stroke fill", opacity: clamp((NOW - t0) / 0.05), transform: `scale(${k * pul}) rotate(8deg)` }}>?</div>;
};

// brilho branco que cresce (luz da janela da cela antes do museu)
export const Luz: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: p, transform: `scale(${0.4 + 1.6 * p})`,
    background: "radial-gradient(circle, rgba(255,252,240,1) 0, rgba(255,250,235,.95) 35%, rgba(255,250,235,0) 70%)" }} />;
};

// seta grossa que desce (aponta a nota de cima no museu)
export const SetaBaixo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.2)), b = 6 * Math.sin((NOW - t0) * 8);
  return (
    <svg width={w} height={h} viewBox="0 0 100 100" style={{ opacity: p, transform: `translateY(${(1 - p) * -30 + b}px)` }}>
      <path d="M 35 0 L 65 0 L 65 55 L 88 55 L 50 98 L 12 55 L 35 55 Z" fill="#ffd84a" stroke="#000" strokeWidth={5} />
    </svg>
  );
};
