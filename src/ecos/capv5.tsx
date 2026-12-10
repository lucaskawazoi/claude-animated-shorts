// Capítulo 5 do roteiro v2 (191,18 → 249,44 s, «la caja»; ver PLANO-v2.md): a caixa que «copiava» notas de 100 no salão do
// navio, o raio-X da caixa (a nota já estava lá dentro), o relógio de seis horas e o Conde já longe no mapa, os preços,
// o xerife do Texas e o cobrador pagando com os sacos «TAX», o xerife que «era la policía», o beco de Chicago, as notas
// falsas, a cadeia, o jornal de 1937 e a virada: o xerife vendendo as notas do Conde. Termina mergulhando numa nota falsa
// cuja vinheta é a rua de Chicago à noite (abertura do capítulo 6).
// Uma câmera contínua: salão → folha em branco cruza a lente → mapa → foto no mapa (portal) → escritório do xerife →
// cartão-postal de Chicago (portal) → beco → jornal do jornaleiro (portal) → escritório → vinheta da nota (portal).
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, F, K, O, T, YELLOW, clamp, mergulho, outC } from "./kit";
import { DIM, FACE, PX, Wp, pt, Pg, H, useNow, lin, FONT, Retrato, portalL, STAMPL } from "./camadas";
import type { Fig, V2 } from "./camadas";

const A0 = 191.18, B0 = 249.44;

// ---------- geometria ----------
const hwOf = (hp: number, d: number) => (hp * PX * d) / F; // altura em mundo de algo com hp px de pintura, na profundidade d
const fig = (src: string, px: number, py: number, hp: number, d: number, flip = false): Fig => {
  const [x, yF] = Wp(px, py, d);
  return { src, x, yF, d, hw: hwOf(hp, d), flip };
};
const comp = (src: string) => { const m = DIM[src]; if (!m) throw new Error("sem medida: " + src); return m.w / m.h; };
const sw = (l: [number, string][]): [number, string][] => l.map(([t, s]) => [t, s + ".png"]);
const em = (f: Fig, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, ...extra });
// centro do rosto (fração da imagem) dos recortes novos deste capítulo
const ROSTO: Record<string, V2> = {
  "v5-xerife-caixa": [0.42, 0.19], "v5-xerife-bravo": [0.6, 0.2], "v5-xerife-corre": [0.45, 0.21], "v5-xerife-notas": [0.48, 0.19],
  "v5-xerife-preso": [0.5, 0.18], "v5-xerife-vende": [0.47, 0.19], "v5-cliente-feliz": [0.45, 0.13], "v5-cliente-choque": [0.4, 0.14],
  "v5-cobrador-sacos": [0.47, 0.19], "v5-jornaleiro": [0.5, 0.36],
};
const ponto = (f: Fig, src: string, fx: number, fy: number): V2 => pt(src, f.x, fx, fy, f.hw, f.yF, f.flip);
const cara = (f: Fig, src = f.src): V2 => { const [fx, fy] = ROSTO[src] ?? FACE[src] ?? DIM[src].head!; return ponto(f, src, fx, fy); };
const mais = (p: V2, dx: number, dy: number): V2 => [p[0] + dx, p[1] + dy];
// deslocamento em mundo (na profundidade d) → mv da camada
type M = { x?: number; y?: number; s?: number; rot?: number; o?: number };
const mvW = (d: number, f: (t: number) => M) => (t: number) => { const m = f(t); return { dx: ((m.x ?? 0) * F) / d, dy: ((m.y ?? 0) * F) / d, s: m.s, rot: m.rot, o: m.o }; };
const entre = (t: number, a: number, b: number) => t >= a && t < b;
const passo = (t: number, a: number, b: number, k = 10) => (entre(t, a, b) ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0); // balanço de quem anda
const pop = (t: number, a: number, dur = 0.22) => { // aparece com um leve exagero e assenta
  if (t < a) return 0.001;
  const u = lin(t, a, a + dur);
  return u < 0.5 ? 0.001 + 1.149 * outC(u / 0.5) : 1.15 - 0.15 * outC((u - 0.5) / 0.5);
};
const arco = (t: number, a: number, b: number, p0: V2, p1: V2, alto: number): V2 => { // voo em arco de p0 a p1
  const u = outC(lin(t, a, b));
  return [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u - alto * Math.sin(Math.PI * u)];
};

// ---------- peças em HTML ----------
const SERIF = "Georgia, 'Times New Roman', serif";
// folha em branco
const Folha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(160deg, #fffdf6, #efeadc)", borderRadius: Math.min(w, h) * 0.02,
    boxShadow: `0 ${h * 0.03}px ${h * 0.08}px rgba(0,0,0,.35)` }} />
);
// ponteiros do relógio de seis horas: o minuto dá 6 voltas e a hora anda meia volta entre t0 e t1
const Ponteiros: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), e = p < 1 ? p : 1;
  const hr = 300 + 180 * e, mi = 360 * 6 * e;
  return (
    <svg viewBox="-50 -50 100 100" style={{ width: w, height: h }}>
      <line x1={0} y1={0} x2={0} y2={-26} stroke="#2b1a0c" strokeWidth={7} strokeLinecap="round" transform={`rotate(${hr})`} />
      <line x1={0} y1={6} x2={0} y2={-40} stroke="#2b1a0c" strokeWidth={4} strokeLinecap="round" transform={`rotate(${mi})`} />
      <circle r={6} fill="#b8862a" stroke="#2b1a0c" strokeWidth={2} />
    </svg>
  );
};
// relógio inteiro (imagem + ponteiros) para usar dentro de outras peças
const Relogio: React.FC<{ h: number; t0: number; t1: number; style?: React.CSSProperties }> = ({ h, t0, t1, style }) => {
  const w = h * comp("c2-relogio"), dm = h * 0.6;
  return (
    <div style={{ position: "absolute", width: w, height: h, ...style }}>
      <Img src={staticFile("ecos/c2-relogio.png")} style={{ width: w, height: h }} maxRetries={10} />
      <div style={{ position: "absolute", left: w / 2 - dm / 2, top: h * 0.37 - dm / 2 }}><Ponteiros w={dm} h={dm} t0={t0} t1={t1} /></div>
    </div>
  );
};
// o raio-X da caixa: a faixa de varredura troca a caixa normal pela caixa transparente, com a nota escondida lá dentro;
// depois o relógio («las seis horas») e o X vermelho («no eran para la máquina»). O retângulo da caixa ocupa o meio.
const KX = 2.6, KY = 2.0; // tamanho da peça / tamanho da caixa
const RaioX: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const bw = w / KX, bh = h / KY, bx = (w - bw) / 2, by = (h - bh) / 2;
  const p = outC(lin(NOW, 202.3, 203.2)); // varredura
  const brilho = 0.5 + 0.5 * Math.max(0, Math.sin((NOW - 205.39) * 9)) * (NOW > 205.39 && NOW < 206.3 ? 1 : 0);
  const seta = outC(lin(NOW, 204.86, 205.15));
  const relo = outC(lin(NOW, 206.12, 206.34)), xis = outC(lin(NOW, 207.72, 207.9));
  const box: React.CSSProperties = { position: "absolute", left: bx, top: by, width: bw, height: bh };
  // compartimento escondido atrás da fenda de baixo (fração da caixa)
  const cx0 = 0.1, cx1 = 0.64, cy0 = 0.47, cy1 = 0.78;
  const nW = (cx1 - cx0) * bw * 0.86, nH = nW / comp("nota100");
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {/* brilho azul atrás da caixa */}
      <div style={{ position: "absolute", left: bx - bw * 0.25, top: by - bh * 0.25, width: bw * 1.5, height: bh * 1.5, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(80,200,255,.35), rgba(80,200,255,0) 65%)", opacity: p }} />
      {/* caixa normal (à direita da varredura) */}
      <Img src={staticFile("ecos/caixa.png")} maxRetries={10} style={{ ...box, clipPath: `inset(0 0 0 ${p * 100}%)` }} />
      {/* caixa em raio-X (à esquerda da varredura) */}
      <div style={{ ...box, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
        <Img src={staticFile("ecos/caixa.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: bw, height: bh, opacity: 0.85,
          filter: "grayscale(1) invert(1) brightness(1.15) sepia(1) hue-rotate(150deg) saturate(3.5)" }} />
        <div style={{ position: "absolute", left: cx0 * bw, top: cy0 * bh, width: (cx1 - cx0) * bw, height: (cy1 - cy0) * bh,
          border: `${bw * 0.012}px dashed rgba(170,240,255,.95)`, background: "rgba(10,40,70,.55)", borderRadius: bw * 0.01 }} />
        <Img src={staticFile("ecos/nota100.png")} maxRetries={10} style={{ position: "absolute", left: (cx0 + cx1) / 2 * bw - nW / 2, top: (cy0 + cy1) / 2 * bh - nH / 2,
          width: nW, height: nH, filter: `brightness(${1.1 + 0.5 * brilho}) drop-shadow(0 0 ${bw * (0.02 + 0.05 * brilho)}px rgba(140,255,170,.95))` }} />
      </div>
      {/* a faixa de varredura */}
      {p > 0.001 && p < 0.999 ? <div style={{ position: "absolute", left: bx + p * bw - bw * 0.02, top: by - bh * 0.08, width: bw * 0.04, height: bh * 1.16,
        background: "linear-gradient(90deg, rgba(120,230,255,0), rgba(200,250,255,1), rgba(120,230,255,0))", filter: `blur(${bw * 0.006}px)` }} /> : null}
      {/* seta e «ESCONDIDO» */}
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, opacity: seta }}>
        <path d={`M ${bx + bw * 1.12} ${by + bh * 0.02} Q ${bx + bw * 1.02} ${by + bh * 0.45} ${bx + bw * 0.68} ${by + bh * 0.6}`} fill="none" stroke="#ffd84a"
          strokeWidth={bw * 0.025} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seta} />
        <path d={`M ${bx + bw * 0.68} ${by + bh * 0.6} l ${bw * 0.09} ${-bh * 0.02} M ${bx + bw * 0.68} ${by + bh * 0.6} l ${bw * 0.05} ${-bh * 0.09}`}
          stroke="#ffd84a" strokeWidth={bw * 0.025} strokeLinecap="round" opacity={seta > 0.9 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: bx + bw * 0.86, top: by - bh * 0.3, fontFamily: "Baloo", fontSize: bh * 0.2, color: "#ffd84a",
        WebkitTextStroke: `${bh * 0.025}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", opacity: seta,
        transform: `scale(${0.6 + 0.4 * seta}) rotate(-4deg)`, transformOrigin: "0 100%" }}>ESCONDIDO</div>
      {/* o relógio das seis horas, por cima da caixa */}
      {relo > 0 ? <Relogio h={bh * 0.62} t0={206.2} t1={207.4} style={{ left: bx + bw * 0.5 - bh * 0.31 * comp("c2-relogio"), top: by - bh * 0.68,
        transform: `scale(${0.4 + 0.6 * relo})`, transformOrigin: "50% 100%", filter: "drop-shadow(0 0 12px rgba(255,220,140,.8))" }} /> : null}
      {/* X vermelho: «no eran para la máquina» */}
      {xis > 0 ? <svg viewBox="0 0 100 100" style={{ position: "absolute", left: bx - bw * 0.05, top: by - bh * 0.05, width: bw * 1.1, height: bh * 1.1,
        transform: `scale(${1.4 - 0.4 * xis})`, opacity: xis }}>
        <path d="M 12 12 L 88 88 M 88 12 L 12 88" stroke="#e02424" strokeWidth={11} strokeLinecap="round" />
      </svg> : null}
    </div>
  );
};
// tom escuro por trás do raio-X
const Escuro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 50%, rgba(6,22,40,.82) 0, rgba(3,10,22,.93) 40%, rgba(2,5,12,.97) 75%)" }} />
);
// etiqueta de preço pendurada
const Etiqueta: React.FC<{ w: number; h: number; txt: string; from: number }> = ({ w, h, txt, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k}) rotate(${-6 + 3 * Math.sin(NOW * 2.3 + from)}deg)`, transformOrigin: "10% 50%" }}>
      <div style={{ position: "absolute", left: 0, top: h * 0.12, width: w, height: h * 0.76, background: "linear-gradient(#f7ecd0, #e5d3a8)",
        clipPath: "polygon(0 50%, 16% 0, 100% 0, 100% 100%, 16% 100%)", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", left: w * 0.09, top: h * 0.43, width: h * 0.14, height: h * 0.14, borderRadius: "50%", background: "#6b4a22" }} />
      <div style={{ position: "absolute", left: w * 0.2, top: h * 0.12, width: w * 0.78, height: h * 0.76, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.5, color: "#1d5a2a", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// o caminho do Conde no mapa: linha tracejada vermelha que se desenha atrás dele, e os pontos das cidades
const ROTA: V2[] = [[1405, 365], [1268, 410], [1040, 374], [790, 472], [700, 602], [688, 690]];
const ROTA_L = ROTA.slice(1).map((p, i) => Math.hypot(p[0] - ROTA[i][0], p[1] - ROTA[i][1]));
const ROTA_T = ROTA_L.reduce((a, b) => a + b, 0);
const naRota = (u: number): V2 => {
  let s = clamp(u) * ROTA_T;
  for (let i = 0; i < ROTA_L.length; i++) {
    if (s <= ROTA_L[i] || i === ROTA_L.length - 1) { const k = Math.min(1, s / ROTA_L[i]); return [ROTA[i][0] + (ROTA[i + 1][0] - ROTA[i][0]) * k, ROTA[i][1] + (ROTA[i + 1][1] - ROTA[i][1]) * k]; }
    s -= ROTA_L[i];
  }
  return ROTA[ROTA.length - 1];
};
// progresso do Conde na rota (0 = Nova York, 1 = Texas)
const ROTA_U: [number, number][] = [[211.9, 0.3], [213.4, 0.42], [215.5, 0.72], [217.4, 0.9], [218.45, 1]];
const uRota = (t: number) => {
  if (t <= ROTA_U[0][0]) return ROTA_U[0][1];
  for (let i = 1; i < ROTA_U.length; i++) if (t < ROTA_U[i][0]) return ROTA_U[i - 1][1] + (ROTA_U[i][1] - ROTA_U[i - 1][1]) * lin(t, ROTA_U[i - 1][0], ROTA_U[i][0]);
  return 1;
};
const Rota: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = uRota(NOW);
  const d = "M " + ROTA.map((p) => p.join(" ")).join(" L ");
  return (
    <svg viewBox="0 0 1536 1024" preserveAspectRatio="none" style={{ width: w, height: h }}>
      <defs><mask id="v5rota"><path d={d} fill="none" stroke="#fff" strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} /></mask></defs>
      <path d={d} fill="none" stroke="#8a1414" strokeWidth={5} strokeDasharray="12 9" strokeLinecap="round" mask="url(#v5rota)" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={ROTA[i][0]} cy={ROTA[i][1]} r={7} fill="#8a1414" stroke="#f6e7c4" strokeWidth={2.5} />)}
    </svg>
  );
};
// estrela de xerife que cresce e brilha («El sheriff era la policía»)
const Estrela: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), q = clamp((NOW - from) / 0.12), g = NOW >= from ? 1 : 0;
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 19 : 44; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(" ");
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -w * 0.9, opacity: g * (0.55 + 0.25 * Math.sin(NOW * 6)),
        background: "repeating-conic-gradient(from 0deg, rgba(255,226,140,.0) 0deg 9deg, rgba(255,226,140,.55) 9deg 15deg)",
        WebkitMaskImage: "radial-gradient(circle, #000 18%, transparent 62%)", transform: `rotate(${NOW * 25}deg)` }} />
      <svg viewBox="-50 -50 100 100" style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible",
        filter: g ? `drop-shadow(0 0 ${w * 0.08}px rgba(255,214,90,${0.6 + 0.4 * q}))` : undefined }}>
        <defs><linearGradient id="v5ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b0" /><stop offset=".45" stopColor="#e8b33c" /><stop offset="1" stopColor="#8a5a12" /></linearGradient></defs>
        <polygon points={pts} fill="url(#v5ouro)" stroke="#5a3608" strokeWidth={2.5} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return <circle key={i} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={4.5} fill="#f3cf6a" stroke="#5a3608" strokeWidth={1.5} />; })}
        <circle r={15} fill="#d9a536" stroke="#5a3608" strokeWidth={1.5} />
        <text y={3.6} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={7.2} fill="#4a2c06" letterSpacing={0.4}>SHERIFF</text>
      </svg>
    </div>
  );
};
// cartão-postal «¡SALUDOS DESDE CHICAGO!» preso no quadro do xerife (a foto é um portal à parte, por cima, no retângulo
// FOTO_C); o capítulo 4 já usa um «SE BUSCA», aqui é a pista que leva a Chicago
const FOTO_C = { x0: 0.06, x1: 0.94, y0: 0.239, k: 0.837 }; // retângulo da foto (fração do postal, altura = largura / 1,5); postal h = k·w
const Postal: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const fy1 = FOTO_C.y0 + ((FOTO_C.x1 - FOTO_C.x0) * w) / 1.5 / h;
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(170deg, #fbf3df, #e8d9b4)", boxShadow: "0 6px 14px rgba(0,0,0,.5)",
      borderRadius: w * 0.012, textAlign: "center" }}>
      <div style={{ position: "absolute", top: h * 0.045, left: 0, right: 0, fontFamily: "Baloo", fontSize: w * 0.066, lineHeight: 1.1, color: "#b0241c",
        WebkitTextStroke: `${w * 0.003}px #4a0c08`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>¡SALUDOS DESDE CHICAGO!</div>
      <div style={{ position: "absolute", left: FOTO_C.x0 * w - 2, top: FOTO_C.y0 * h - 2, width: (FOTO_C.x1 - FOTO_C.x0) * w + 4, height: (fy1 - FOTO_C.y0) * h + 4, background: "#3a2a18" }} />
      <div style={{ position: "absolute", left: w * 0.015, top: -w * 0.015, width: w * 0.05, height: w * 0.05, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff8a7a, #a01010)",
        boxShadow: "0 2px 4px rgba(0,0,0,.5)" }} />
    </div>
  );
};
// a página de jornal de 1937 (a foto é um portal à parte, no retângulo FOTO_J)
const FOTO_J = { cx: 0.73, cy: 0.62, h: 0.6 }; // centro e altura da foto (fração da página)
const Jornal: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const fw = FOTO_J.h * h * 1.5, fh = FOTO_J.h * h;
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(175deg, #f3ecda, #e2d6b8)", fontFamily: SERIF, color: "#1d1a16", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: h * 0.02, left: w * 0.035, fontSize: h * 0.12, fontWeight: 900, letterSpacing: h * 0.008 }}>EL DIARIO</div>
      <div style={{ position: "absolute", top: h * -0.01, right: w * 0.035, fontSize: h * 0.17, fontWeight: 900, fontFamily: "Baloo", color: "#8a1414", lineHeight: 1.1 }}>1937</div>
      <div style={{ position: "absolute", top: h * 0.19, left: w * 0.03, right: w * 0.03, height: h * 0.05, borderTop: `${h * 0.008}px solid #1d1a16`,
        borderBottom: `${h * 0.004}px solid #1d1a16`, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: h * 0.04 }}>
        <span>Chicago</span><span>edición de la tarde</span><span>5 centavos</span>
      </div>
      <div style={{ position: "absolute", left: w * 0.035, top: h * 0.31, width: w * 0.36, fontSize: h * 0.092, lineHeight: 1.02, fontWeight: 900, textTransform: "uppercase" }}>
        El ex sheriff vendía billetes falsos
      </div>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: w * 0.035, top: h * (0.73 + i * 0.042), width: w * (0.36 - (i % 3) * 0.04), height: h * 0.014, background: "rgba(30,26,22,.35)" }} />)}
      <div style={{ position: "absolute", left: FOTO_J.cx * w - fw / 2 - 3, top: FOTO_J.cy * h - fh / 2 - 3, width: fw + 6, height: fh + 6, background: "#1d1a16" }} />
    </div>
  );
};
// grades de cela que caem
const Grades: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const n = 6, bar = w * 0.045;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: (i / (n - 1)) * (w - bar), top: 0, width: bar, height: h, borderRadius: bar / 2,
        background: "linear-gradient(90deg, #1b1b1e, #6d6e74 40%, #2a2a2e)", boxShadow: "2px 0 6px rgba(0,0,0,.5)" }} />)}
      {[0.06, 0.5].map((y, i) => <div key={i} style={{ position: "absolute", left: -bar * 0.4, top: y * h, width: w + bar * 0.8, height: bar * 1.3,
        background: "linear-gradient(#55565c, #1d1d20)", borderRadius: bar * 0.2, boxShadow: "0 4px 8px rgba(0,0,0,.5)" }} />)}
    </div>
  );
};
// a nota falsa vista de costas: moldura verde gravada; a vinheta (portal) fica por cima, no meio
const NV = 0.62; // altura da vinheta / altura da nota
const Nota: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const vh = h * NV, vw = vh * 1.5;
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(160deg, #eef0dc, #d5dcc0)", borderRadius: h * 0.03,
      boxShadow: `0 ${h * 0.04}px ${h * 0.1}px rgba(0,0,0,.5)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: h * 0.035, border: `${h * 0.03}px solid #2f6b44`, borderRadius: h * 0.02 }} />
      <div style={{ position: "absolute", inset: h * 0.085, border: `${h * 0.008}px solid #2f6b44`, borderRadius: h * 0.015 }} />
      {[[0.07, 0.1], [0.93, 0.1], [0.07, 0.9], [0.93, 0.9]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x * w, top: y * h, transform: "translate(-50%, -50%)", fontFamily: SERIF, fontWeight: 900,
          fontSize: h * 0.17, color: "#2f6b44" }}>100</div>
      ))}
      {[0.14, 0.86].map((x, i) => <div key={i} style={{ position: "absolute", left: x * w - h * 0.16, top: h * 0.34, width: h * 0.32, height: h * 0.32, borderRadius: "50%",
        background: "repeating-radial-gradient(circle, #2f6b44 0 2px, transparent 2px 6px)", opacity: 0.8 }} />)}
      <div style={{ position: "absolute", left: (w - vw) / 2 - h * 0.025, top: (h - vh) / 2 - h * 0.025, width: vw + h * 0.05, height: vh + h * 0.05,
        border: `${h * 0.018}px double #2f6b44`, borderRadius: h * 0.02 }} />
    </div>
  );
};
// a vinheta da nota: a rua de Chicago gravada em verde que ganha cor enquanto a câmera mergulha; no fim, a pintura pura
const Vinheta: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), k = 1 - lin(NOW, t0, t1);
  return <Img src={staticFile("ecos/cen-chicago-rua.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block",
    filter: k > 0.002 ? `sepia(${k}) hue-rotate(${55 * k}deg) saturate(${1 - 0.35 * k}) contrast(${1 + 0.15 * k})` : undefined }} />;
};

// =====================================================================================================================
// A · salão do navio (191,18 → 211,95): o Conde entra, tira a caixa, a nota entra pela fenda de cima, o relógio corre seis
// horas e sai «otra idéntica» pela de baixo; o cliente maravilhado. Soco no «secreto»: raio-X da caixa, a nota já estava
// escondida; o relógio, o X na máquina; «Eran para él»: o Conde, «shh». Ele vai embora; a caixa cospe papel em branco no
// cliente horrorizado, e uma folha voa e cobre a lente.
// =====================================================================================================================
const T_AB = 6359 / 30; // 211,967 (quadro exato do corte)
const dS = 9.5; // chão do salão onde pisam as pessoas (o cenário fica em 10)
const sW = (px: number, py: number): V2 => Wp(px, py, dS);
const CAIXA = fig("caixa", 790, 742, 150, dS);
const cx = (fx: number, fy: number) => ponto(CAIXA, "caixa", fx, fy);
const CX_C = cx(0.5, 0.5), CX_W = CAIXA.hw * comp("caixa");
const CONDE_S = fig("conde-apresenta", 1080, 745, 400, dS);
const CLIENTE = fig("v5-cliente-feliz", 520, 748, 380, dS);
const RELO = fig("c2-relogio", 842, 592, 70, dS - 0.02);
const NOTA_H = hwOf(46, dS - 0.03); // nota de 100 em mundo
const CAM_A_FIM: V2 = sW(620, 585);
const FENDA_A = cx(0.36, 0.33), FENDA_B = cx(0.36, 0.58);
const N_IN = cx(0.42, -0.42), N_L = cx(0.02, -0.4), N_R = cx(0.86, -0.4);
const notaVoa = (from: number, to: number, f: (t: number) => M, d = dS - 0.03): Layer =>
  O("nota100", 0, 0, d, NOTA_H, { from, to, mv: mvW(d, f) });
const sA: Shot = {
  a: A0, b: T_AB, fade: 0, hits: [202.27], atmos: { poeira: 16, seed: 51 },
  focus: (t) => (t < 192.0 ? 10 : dS),
  layers: [FONT, BG("cen-navio-salao"),
    // o Conde entra pela direita com a mala
    em({ ...CONDE_S, src: "conde-mala", flip: true }, { from: 191.5, to: 192.27, life: 0,
      mv: mvW(dS, (t) => ({ x: 900 * (1 - outC(lin(t, 191.5, 192.2))), y: -passo(t, 191.5, 192.2) })) }),
    em(CONDE_S, { from: 192.27, swap: sw([[208.45, "conde-segredo"], [209.62, "conde-chapeu"], [210.15, "conde-mala"]]),
      mv: mvW(dS, (t) => ({ x: t > 210.15 ? 760 * (t - 210.15) : 0, y: -passo(t, 210.15, 211.6) })) }),
    // a caixa aparece no «sacó»
    em(CAIXA, { from: 192.28, life: 0, mv: (t) => ({ s: pop(t, 192.28, 0.26) }) }),
    // a nota de 100: aparece, entra na fenda de cima; volta pela de cima e sai «otro idéntico» pela de baixo
    notaVoa(195.07, 197.32, (t) => {
      const u = outC(lin(t, 196.45, 197.3)), p = t < 196.45 ? N_IN : [N_IN[0] + (FENDA_A[0] - N_IN[0]) * u, N_IN[1] + (FENDA_A[1] - N_IN[1]) * u];
      return { x: p[0], y: p[1] + (t < 196.45 ? 6 * Math.sin(t * 4) : 0), s: (t < 195.3 ? pop(t, 195.07, 0.23) : 1) * (1 - 0.7 * u), rot: -8 + 8 * u, o: 1 - lin(t, 197.2, 197.32) };
    }),
    notaVoa(199.13, 200.25, (t) => { // a original, pela fenda de cima
      const p = t < 199.75 ? arco(t, 199.13, 199.45, FENDA_A, N_L, 40) : arco(t, 199.75, 200.25, N_L, mais(N_L, -700, -40), 60);
      return { x: p[0], y: p[1], s: 0.35 + 0.65 * outC(lin(t, 199.13, 199.4)), rot: -10 * outC(lin(t, 199.13, 199.45)) };
    }),
    notaVoa(199.13, 200.25, (t) => { // a «cópia», pela fenda de baixo
      const p = t < 199.75 ? arco(t, 199.13, 199.5, FENDA_B, N_R, 70) : arco(t, 199.75, 200.25, N_R, mais(N_R, -900, -40), 80);
      return { x: p[0], y: p[1], s: 0.35 + 0.65 * outC(lin(t, 199.13, 199.45)), rot: 8 * outC(lin(t, 199.13, 199.5)) };
    }),
    T("=", cx(0.44, -0.4)[0], cx(0.44, -0.4)[1], dS - 0.04, 34, 199.41, YELLOW, 0, 199.75),
    // o relógio das seis horas, em cima da caixa
    em(RELO, { from: 197.79, to: 199.1, life: 0, shadow: false, mv: (t) => ({ s: pop(t, 197.79, 0.22) }) }),
    H((w, h) => <Ponteiros w={w} h={h} t0={197.9} t1={198.85} />, ponto(RELO, "c2-relogio", 0.5, 0.37)[0], ponto(RELO, "c2-relogio", 0.5, 0.37)[1],
      RELO.d - 0.005, RELO.hw * 0.6, RELO.hw * 0.6, { from: 197.79, to: 199.1, mv: (t) => ({ s: pop(t, 197.79, 0.22) }) }),
    T("6 HORAS", ponto(RELO, "c2-relogio", 0.5, -0.45)[0], ponto(RELO, "c2-relogio", 0.5, -0.45)[1], dS - 0.04, 22, 198.17, YELLOW, 0, 199.05),
    // o cliente entra com as duas notas na mão; no «papel», a folha em branco
    em(CLIENTE, { from: 199.7, life: 0.7, swap: sw([[210.98, "v5-cliente-choque"]]),
      mv: mvW(dS, (t) => ({ x: -700 * (1 - outC(lin(t, 199.7, 200.45))), y: -passo(t, 199.7, 200.45) })) }),
    // raio-X (por cima de tudo do salão; some em «Eran para él»)
    H((w, h) => <Escuro w={w} h={h} />, CX_C[0], CX_C[1], dS - 0.02, (2400 * dS) / F, (1500 * dS) / F,
      { from: 202.27, to: 208.65, mv: (t) => ({ o: 1 - lin(t, 208.38, 208.62) }) }),
    H((w, h) => <RaioX w={w} h={h} />, CX_C[0], CX_C[1], dS - 0.03, CX_W * KX, CAIXA.hw * KY,
      { from: 202.27, to: 208.65, mv: (t) => ({ o: 1 - lin(t, 208.38, 208.62) }) }),
    // a caixa cospe papel em branco no cliente
    ...[0, 1, 2].map((i) => H((w, h) => <Folha w={w} h={h} />, FENDA_B[0], FENDA_B[1], dS - 0.04, NOTA_H * 1.2, NOTA_H * 1.6, {
      from: 210.65 + i * 0.2, to: 211.2 + i * 0.2,
      mv: mvW(dS - 0.04, (t) => { const p = arco(t, 210.65 + i * 0.2, 211.15 + i * 0.2, [0, 0], [-330 - 60 * i, -170 + 40 * i], 90); return { x: p[0], y: p[1], s: 0.3 + 0.7 * lin(t, 210.65 + i * 0.2, 210.9 + i * 0.2), rot: -40 * i + 200 * lin(t, 210.65, 211.6) }; }),
    })),
    // a folha que voa para a lente e cobre a troca para o mapa
    H((w, h) => <Folha w={w} h={h} />, 0, 0, 6.6, 400, 520, { from: 211.5,
      mv: (t) => { const u = Math.pow(lin(t, 211.5, 211.88), 2.2); const c = CAM_A_FIM; return { dx: ((c[0] + (FENDA_B[0] - c[0]) * 0.25 * (1 - u)) * F) / 6.6, dy: ((c[1] + 60 * (1 - u)) * F) / 6.6, s: 0.06 + 1.1 * u, rot: 30 * (1 - u) }; } }),
  ],
  cam: [
    K(A0, [0, 0], 0, 0),
    K(191.95, sW(950, 560), 1.4, 0, "io"),
    K(192.45, sW(920, 575), 2.6, 0, "o"),        // «sacó» → a caixa, o Conde inteiro
    K(193.6, sW(905, 570), 2.85, 1, "l"),
    K(194.35, sW(880, 585), 3.6, 0, "o"),        // «caja de madera»
    K(195.6, sW(870, 580), 3.8, -1, "l"),        // a nota de 100
    K(196.55, sW(745, 640), 5.5, 0, "io"),       // «Metes un billete»: só a caixa
    K(197.95, sW(770, 605), 5.0, 1, "o"),        // o relógio corre seis horas
    K(199.25, sW(765, 600), 4.7, 0, "o"),        // sai a «cópia»
    K(200.0, sW(730, 560), 4.2, 0, "l"),
    K(200.85, sW(600, 555), 3.9, 0, "o"),        // «Delante del cliente» (cabeça inteira)
    K(201.95, sW(615, 552), 4.05, -1, "l"),
    K(202.27, sW(790, 585), 4.2, 0, "o"),        // soco: o cliente ainda inteiro no quadro
    K(202.7, sW(790, 668), 5.9, 0, "o"),         // raio-X
    K(203.4, sW(792, 668), 6.0, 0, "l"),
    K(204.3, sW(785, 690), 6.8, 0, "io"),        // «escondido adentro»
    K(205.9, sW(790, 688), 6.95, 1, "l"),
    K(206.7, sW(800, 640), 5.2, 0, "o"),         // o relógio
    K(208.25, sW(798, 645), 5.3, -1, "l"),
    K(208.72, cara(CONDE_S, "conde-segredo"), 7.0, 0, "o"),  // «Eran para él»
    K(209.5, mais(cara(CONDE_S, "conde-segredo"), 4, 2), 7.1, 0, "l"),
    K(210.45, sW(790, 565), 3.0, 0, "io"),       // ele vai embora; a caixa cospe papel
    K(211.4, CAM_A_FIM, 5.0, 0, "o"),            // o cliente com a folha em branco
    K(T_AB, mais(CAM_A_FIM, 4, 0), 5.1, 0, "l"),
  ],
};

// =====================================================================================================================
// B · o mapa (211,97 → 219,10): a folha sai da lente; em Nova York a caixa ainda conta as seis horas e o Conde já está
// longe na linha; preços «$10.000» nas cidades, «$46.000» carimbado; ele desce ao Texas, onde uma foto presa no mapa é o
// escritório do xerife: mergulho na foto.
// =====================================================================================================================
const T_BC = 6573 / 30; // 219,10
const mW = (px: number, py: number, d = 10): V2 => Wp(px, py, d);
const TX_SHERIFF = fig("v5-xerife-caixa", 430, 800, 405, 9.5, true);
const TX_CONDE = fig("conde-apresenta", 1150, 805, 400, 9.5);
const FOTO_M = mW(548, 742, 9.93), FOTO_M_HP = 110 * PX; // foto do Texas presa no mapa
const TOKEN_H = hwOf(64, 9.97);
const cidade = (i: number, d: number, dy = 0): V2 => mW(ROTA[i][0], ROTA[i][1] + dy, d);
const sB: Shot = {
  a: T_AB, b: T_BC, fade: 0,
  focus: 10,
  layers: [FONT, BG("v5-mapa"),
    H((w, h) => <Folha w={w} h={h} />, 0, 0, 6.4, 300, 400, { to: T_AB + 0.45,
      mv: (t) => { const u = outC(lin(t, T_AB, T_AB + 0.42)), c = mW(1392, 330); return { dx: ((c[0] - 900 * u) * F) / 6.4, dy: ((c[1] - 500 * u) * F) / 6.4, s: 1.2 - 0.9 * u, rot: -50 * u }; } }),
    H((w, h) => <Rota w={w} h={h} />, 0, 0, 9.99, (2100 * 9.99) / F, (1400 * 9.99) / F),
    // Nova York: a caixa com o relógio e o papel em branco saindo
    O("caixa", ...cidade(0, 9.97, -26), 9.97, hwOf(40, 9.97), { life: 0 }),
    H((w, h) => <div style={{ width: w, height: h, position: "relative" }}><Relogio h={h} t0={211.97} t1={213.6} /></div>,
      ...cidade(0, 9.96, -78), 9.96, hwOf(40 * comp("c2-relogio"), 9.96), hwOf(40, 9.96)),
    ...[0, 1, 2].map((i) => H((w, h) => <Folha w={w} h={h} />, ...cidade(0, 9.95, -18), 9.95, hwOf(14, 9.95), hwOf(18, 9.95), {
      mv: mvW(9.95, (t) => { const c = (((t - 211.97) / 0.9 + i / 3) % 1 + 1) % 1; return { x: -70 * c, y: 30 * c - 40 * Math.sin(Math.PI * c), rot: 300 * c, o: 1 - c }; }),
    })),
    T("6 HORAS", ...cidade(0, 9.95, -128), 9.95, 22, 211.97, YELLOW, 0, 213.4),
    // o Conde (pequeno, com a mala) andando pela linha
    { src: "conde-mala.png", x: 0, y: 0, h: (TOKEN_H * F) / 9.97, d: 9.97, base: true, flip: true, life: 0, shadow: true,
      mv: mvW(9.97, (t) => { const [px, py] = naRota(uRota(t)); const [x, y] = mW(px, py + 4, 9.97); return { x, y: y - 3 * Math.abs(Math.sin(t * 9)), rot: 4 * Math.sin(t * 9) }; }) },
    // preços nas cidades por onde ele passou
    ...([[2, 213.86], [1, 214.25], [0, 214.62]] as [number, number][]).flatMap(([i, t0]) => [
      O("caixa", ...cidade(i, 9.96, -22), 9.96, hwOf(30, 9.96), { from: t0 - 0.05, mv: (t) => ({ s: pop(t, t0 - 0.05, 0.22) }) }),
      H((w, h) => <Etiqueta w={w} h={h} txt="$10.000" from={t0} />, ...cidade(i, 9.95, -64), 9.95, hwOf(96, 9.95), hwOf(36, 9.95), { from: t0 }),
    ]),
    O("caixa", ...cidade(3, 9.96, -22), 9.96, hwOf(30, 9.96), { from: 216.25, mv: (t) => ({ s: pop(t, 216.25, 0.22) }) }),
    STAMPL("$46.000", ...cidade(3, 9.94, -80), 9.94, hwOf(190, 9.94), 216.43, -8), // no começo de «cuarenta»
    // a foto do escritório do xerife, presa no mapa por uma estrela
    portalL((w, h) => <Retrato bg="cen-texas-xerife" figs={[TX_SHERIFF, TX_CONDE]} w={w} h={h} moldura="foto" sepia={[218.5, 219.0]} />,
      FOTO_M[0], FOTO_M[1], 9.93, FOTO_M_HP, { from: 217.94, mv: (t) => ({ s: t < 218.3 ? pop(t, 217.94, 0.3) : 1 }) }),
    H((w, h) => <Estrela w={w} h={h} from={1e9} />, ...mW(548, 742 - 62, 9.92), 9.92, hwOf(26, 9.92), hwOf(26, 9.92), { from: 218.05, mv: (t) => ({ s: pop(t, 218.05, 0.2) }) }),
  ],
  cam: [
    K(T_AB, mW(1392, 330), 5.6, 0),
    K(212.3, mW(1388, 334), 5.45, 0, "l"),
    K(213.35, mW(1180, 392), 2.0, 0, "io"),     // «él ya estaba muy lejos»
    K(213.95, mW(1160, 380), 2.5, 0, "o"),      // «Cobraba diez mil»
    K(214.9, mW(1170, 384), 2.7, 1, "l"),
    K(215.95, mW(880, 452), 3.4, 0, "io"),      // atrás dele, até Kansas
    K(216.6, mW(800, 462), 4.2, 0, "o"),        // «cuarenta y seis mil»: o carimbo
    K(217.95, mW(796, 474), 4.45, -1, "l"),
    K(218.38, mW(590, 718), 4.4, 0, "io"),      // desce ao Texas
    ...mergulho(218.4, T_BC, mW(590, 718), 4.4, FOTO_M, 9.93, FOTO_M_HP).slice(1),
  ],
};

// =====================================================================================================================
// C · o escritório do xerife (219,10 → 230,48): o xerife abraçado à caixa; o cobrador entra com os sacos; chovem sacos
// «TAX» aos pés do Conde, que vai embora; a caixa cospe papel em branco, o xerife furioso; a estrela no «policía»; o
// cartão-postal de Chicago no quadro e o mergulho na foto (o beco onde o Conde está).
// =====================================================================================================================
const T_CD = 6914 / 30; // 230,467
const dT = 9.5;
const tW = (px: number, py: number): V2 => Wp(px, py, dT);
const TX_COBR = fig("v5-cobrador-sacos", 800, 776, 370, dT + 0.1);
const cobrMv = (t: number): M => ({ x: 950 * (1 - outC(lin(t, 220.1, 220.95))), y: -passo(t, 220.1, 220.95, 8) });
const SACOS: [number, number][] = [[985, 822], [1075, 830], [1032, 806]];
const BADGE = ponto(TX_SHERIFF, "v5-xerife-bravo", 0.68, 0.405);
const CX_X = ponto(TX_SHERIFF, "v5-xerife-caixa", 0.62, 0.32); // a caixa nos braços dele
const CARTAZ: V2 = Wp(735, 290, 9.99), CARTAZ_W = hwOf(200, 9.99), CARTAZ_H = CARTAZ_W * FOTO_C.k;
const FOTO_PW = (FOTO_C.x1 - FOTO_C.x0) * CARTAZ_W, FOTO_PH = FOTO_PW / 1.5;
const FOTO_P: V2 = [CARTAZ[0], CARTAZ[1] - CARTAZ_H / 2 + FOTO_C.y0 * CARTAZ_H + FOTO_PH / 2];
const FOTO_P_HP = (FOTO_PH * F) / 9.985;
const BC_CONDE = fig("conde-surpreso", 870, 765, 360, 9.5);
const aparece = (a: number) => (t: number) => ({ o: clamp((t - a) / 0.08), s: t < a + 0.2 ? 1.12 - 0.12 * outC(lin(t, a, a + 0.2)) : 1 });
const camC: Key[] = [
  K(T_BC, [0, 0], 0, 0),
  K(219.8, mais(cara(TX_SHERIFF), 0, 70), 4.2, 0, "o"),   // «un sheriff de Texas»
  K(220.2, mais(cara(TX_SHERIFF), 4, 72), 4.35, 1, "l"),
  K(220.95, tW(810, 560), 3.6, 0, "o"),                    // «y al cobrador»
  K(221.75, tW(840, 572), 3.85, -1, "l"),
  K(222.4, tW(1030, 640), 3.6, 0, "o"),                    // os sacos caem (cabeças e «TAX» no quadro, fora da legenda)
  K(223.55, tW(1045, 642), 3.6, 1, "l"),
  K(224.05, tW(1000, 640), 3.6, -1, "o"),                  // «impuestos»
  K(224.8, mais(cara(TX_SHERIFF, "v5-xerife-bravo"), 0, 60), 4.6, 0, "o"),  // a caixa cospe papel; ele furioso
  K(225.9, mais(cara(TX_SHERIFF, "v5-xerife-bravo"), 4, 62), 4.8, 1, "l"),
  K(226.75, tW(620, 470), 3.1, 0, "io"),                   // «no fue a la policía»
  K(227.95, BADGE, 6.2, 0, "io"),                          // «era la policía»
  K(228.22, BADGE, 6.8, 0, "o"),
  K(229.0, mais(BADGE, 3, 0), 6.95, -1, "l"),
  K(229.6, FOTO_P, 6.1, 0, "o"),                           // «Lo persiguió hasta Chicago»: o postal
  ...mergulho(229.62, T_CD, FOTO_P, 6.12, FOTO_P, 9.985, FOTO_P_HP).slice(1),
];
const layersC: Layer[] = [FONT, BG("cen-texas-xerife"),
  em(TX_SHERIFF, { swap: sw([[224.86, "v5-xerife-bravo"]]) }),
  em(TX_CONDE, { to: 225.3, swap: sw([[223.95, "conde-chapeu"], [224.3, "conde-mala"]]),
    mv: mvW(dT, (t) => ({ x: t > 224.3 ? 1300 * (t - 224.3) : 0, y: -passo(t, 224.3, 225.3) })) }),
  em(TX_COBR, { from: 220.1, life: 0.5, mv: mvW(TX_COBR.d, cobrMv) }),
  ...[0.16, 0.78].map((fx) => {
    const p = ponto(TX_COBR, TX_COBR.src, fx, 0.77);
    return T("TAX", p[0], p[1], TX_COBR.d - 0.01, 20, 220.1, { color: "#2a1d10", letterSpacing: 2 }, 0, 1e9);
  }).map((L) => ({ ...L, mv: mvW(TX_COBR.d - 0.01, cobrMv) })),
  // sacos de dinheiro dos impostos caem aos pés do Conde
  ...SACOS.map(([px, py], i) => em(fig("v5-saco-tax", px, py, 108, dT - 0.02 - i * 0.01), { from: 221.8, to: 225.3, life: 0,
    mv: mvW(dT, (t) => { const t1 = 222.12 - (2 - i) * 0.06, u = lin(t, 221.8, t1); return { y: -900 * (1 - u * u), s: t > t1 && t < t1 + 0.12 ? 1 - 0.08 * Math.sin(Math.PI * lin(t, t1, t1 + 0.12)) : 1 }; }) })),
  // a caixa do xerife cospe papel em branco
  ...[0, 1, 2].map((i) => H((w, h) => <Folha w={w} h={h} />, CX_X[0], CX_X[1], dT - 0.05, hwOf(40, dT), hwOf(52, dT), {
    from: 224.3 + i * 0.13, to: 225.4,
    mv: mvW(dT - 0.05, (t) => { const p = arco(t, 224.3 + i * 0.13, 224.95 + i * 0.13, [0, 0], [180 + 70 * i, 120 - 60 * i], 260); return { x: p[0], y: p[1], s: 0.3 + 0.7 * lin(t, 224.3 + i * 0.13, 224.5 + i * 0.13), rot: 260 * lin(t, 224.3, 225.2) * (i % 2 ? -1 : 1) }; }),
  })),
  // a estrela no peito
  H((w, h) => <Estrela w={w} h={h} from={228.15} />, BADGE[0], BADGE[1], dT - 0.04, TX_SHERIFF.hw * 0.07, TX_SHERIFF.hw * 0.07,
    { from: 228.15, to: 229.45, mv: (t) => ({ s: 1 + 1.9 * outC(lin(t, 228.15, 228.3)) - 0.25 * lin(t, 228.3, 229.0) }) }),
  // o cartão-postal de Chicago com a foto do beco
  H((w, h) => <Postal w={w} h={h} />, CARTAZ[0], CARTAZ[1], 9.99, CARTAZ_W, CARTAZ_H, { from: 229.1, mv: aparece(229.1) }),
  portalL((w, h) => <Retrato bg="cen-beco-chicago" figs={[BC_CONDE]} w={w} h={h} moldura="foto" sepia={[229.8, 230.3]} />,
    FOTO_P[0], FOTO_P[1], 9.985, FOTO_P_HP, { from: 229.1, mv: (t) => ({ o: clamp((t - 229.1) / 0.08) }) }),
];
const atmosC = { poeira: 22, seed: 57, raios: { x: 0.9, ang: 26, forca: 0.35 } };
const sC1: Shot = { a: T_BC, b: 229.0, fade: 0, hits: [228.15], atmos: atmosC, focus: (t) => (t < 219.5 ? 10 : dT), layers: layersC, cam: camC };
const sC2: Shot = { a: 229.0, b: T_CD, fade: 0, atmos: atmosC, focus: (t) => dT + 0.49 * lin(t, 229.1, 229.6), layers: layersC, cam: camC };

// =====================================================================================================================
// D · o beco de Chicago (230,47 → 243,82): o xerife chega correndo e encurrala o Conde; o Conde, tranquilo, explica e
// devolve tudo (notas voando); soco no «falsos» (carimbo); grades caem sobre o xerife; o jornaleiro entra com o jornal
// de 1937; a câmera lê a manchete e mergulha na foto (o xerife vendendo notas, no escritório dele).
// =====================================================================================================================
const T_DE = 7315 / 30; // 243,833
const dB = 9.5;
const bW = (px: number, py: number): V2 => Wp(px, py, dB);
const BC_SH = fig("v5-xerife-bravo", 520, 806, 395, dB, true);
const BUNDLE = ponto(BC_SH, "v5-xerife-notas", 0.45, 0.38);
const MAOS_C = ponto(BC_CONDE, "conde-saco", 0.5, 0.36);
const NB = fig("v5-jornaleiro", 1195, 806, 430, dB - 0.1);
const nbMv = (t: number): M => ({ x: 800 * (1 - outC(lin(t, 239.5, 240.15))), y: -passo(t, 239.5, 240.15, 9) });
const PAG: V2 = ponto(NB, NB.src, 0.5, 0.1075), PAG_W = 0.8 * NB.hw * comp(NB.src), PAG_H = 0.175 * NB.hw;
const dF = NB.d - 0.02;
const FOTO_JW: V2 = [PAG[0] + (FOTO_J.cx - 0.5) * PAG_W, PAG[1] + (FOTO_J.cy - 0.5) * PAG_H];
const FOTO_J_HP = (FOTO_J.h * PAG_H * F) / dF;
const VD_SHERIFF = fig("v5-xerife-vende", 700, 800, 410, dT);
const VD_CLIENTE = fig("v5-cliente-feliz", 330, 805, 380, dT);
const camD: Key[] = [
  K(T_CD, [0, 0], 0, 0),
  K(231.05, bW(690, 585), 2.4, 0, "o"),                    // ele chega correndo
  K(231.6, bW(700, 588), 2.7, 1, "l"),                     // «lo acorraló»
  K(232.3, cara(BC_CONDE, "conde-calmo"), 5.6, 0, "o"),    // «el Conde, tranquilo»
  K(233.05, mais(cara(BC_CONDE, "conde-calmo"), 5, 0), 5.75, 0, "l"),
  K(233.85, bW(700, 592), 3.0, -1, "io"),                  // «le dijo que la había usado mal»
  K(234.75, bW(690, 594), 3.3, 0, "l"),
  K(235.45, bW(610, 600), 4.0, 0, "o"),                    // as notas chegam ao xerife
  K(236.45, BUNDLE, 5.0, 0, "io"),
  K(236.7, BUNDLE, 5.7, 0, "o"),                           // soco: «falsos»
  K(237.55, mais(BUNDLE, 4, 0), 5.8, 1, "l"),
  K(238.7, bW(655, 565), 2.6, 0, "io"),                    // «terminó en la cárcel»
  K(239.42, bW(645, 575), 2.95, 0, "o"),                   // as grades batem
  K(239.6, bW(660, 570), 3.0, 0, "l"),
  K(240.25, PAG, 4.0, 0, "o"),                             // o jornaleiro: «según un periódico»
  K(240.95, PAG, 7.3, 0, "io"),                            // «de 1937»
  K(242.3, mais(PAG, 8, 0), 7.45, 0, "l"),
  ...mergulho(242.33, T_DE, mais(PAG, 8, 0), 7.45, FOTO_JW, dF, FOTO_J_HP).slice(1),
];
const layersD: Layer[] = [FONT, BG("cen-beco-chicago"),
  em(BC_CONDE, { swap: sw([[232.32, "conde-calmo"], [233.13, "conde-apresenta"], [234.82, "conde-saco"], [237.7, "conde-chapeu"]]) }),
  // o xerife chega correndo pela esquerda
  em({ ...BC_SH, src: "v5-xerife-corre" }, { from: 230.5, to: 231.1, life: 0,
    mv: mvW(dB, (t) => ({ x: -1150 * (1 - outC(lin(t, 230.5, 231.05))), y: -passo(t, 230.5, 231.05, 14) })) }),
  em(BC_SH, { from: 231.1, swap: sw([[235.31, "v5-xerife-notas"], [239.35, "v5-xerife-preso"]]) }),
  // o Conde devolve tudo: notas voando dele para o xerife
  ...Array.from({ length: 8 }, (_, i) => {
    const a = 234.86 + i * 0.07;
    return O("nota100", 0, 0, dB - 0.05, hwOf(40, dB), { from: a, to: a + 0.5,
      mv: mvW(dB - 0.05, (t) => { const p = arco(t, a, a + 0.48, mais(MAOS_C, (i % 3 - 1) * 30, 0), mais(BUNDLE, (i % 2 ? 20 : -20), 10), 140 + 25 * (i % 3)); return { x: p[0], y: p[1], rot: (i % 2 ? 1 : -1) * 500 * lin(t, a, a + 0.48), s: 0.6 + 0.4 * lin(t, a, a + 0.3) }; }) });
  }),
  STAMPL("FALSOS", BUNDLE[0], BUNDLE[1], dB - 0.06, BC_SH.hw * 0.62, 236.62, -10, { to: 239.0 }),
  // as grades caem
  H((w, h) => <Grades w={w} h={h} />, BC_SH.x, BC_SH.yF - BC_SH.hw * 0.52, dB - 0.08, BC_SH.hw * 0.78, BC_SH.hw * 1.12, {
    from: 238.95, mv: mvW(dB - 0.08, (t) => { const u = lin(t, 238.95, 239.35); return { y: -BC_SH.hw * 1.5 * (1 - u * u) - (t > 239.35 ? 14 * Math.exp(-(t - 239.35) * 9) * Math.abs(Math.sin((t - 239.35) * 26)) : 0) }; }) }),
  // o jornaleiro com o jornal de 1937
  em(NB, { from: 239.5, life: 0, mv: mvW(NB.d, nbMv) }),
  H((w, h) => <Jornal w={w} h={h} />, PAG[0], PAG[1], NB.d - 0.01, PAG_W, PAG_H, { from: 239.5, mv: mvW(NB.d - 0.01, nbMv) }),
  portalL((w, h) => <Retrato bg="cen-texas-xerife" figs={[VD_SHERIFF, VD_CLIENTE]} w={w} h={h} moldura="foto" sepia={[242.7, 243.55]} />,
    FOTO_JW[0], FOTO_JW[1], dF, FOTO_J_HP, { from: 239.5, mv: mvW(dF, nbMv) }),
];
const sD1: Shot = { a: T_CD, b: 239.55, fade: 0, hits: [236.62], focus: dB, layers: layersD, cam: camD };
const sD2: Shot = { a: 239.55, b: T_DE, fade: 0, focus: (t) => dB + (dF - dB) * lin(t, 239.8, 240.4), layers: layersD, cam: camD };

// =====================================================================================================================
// E · o escritório do xerife de novo (243,83 → 249,44): ele virou vendedor das notas falsas (casaco forrado de notas), um
// comprador feliz; o Conde aparece, polegar para cima; soco no «vendedor» (carimbo); uma nota voa do casaco para a lente
// e a câmera mergulha na vinheta dela: a rua de Chicago à noite enche o quadro em 249,44.
// =====================================================================================================================
const T_E2 = 248.95;
const VD_CONDE = fig("conde-sorriso", 1135, 806, 400, dT);
const PEITO = ponto(VD_SHERIFF, VD_SHERIFF.src, 0.47, 0.4);
const dN = 7.3, N_HP = 74; // nota: profundidade e altura da vinheta (px como visto da câmera em z = 0)
const N_PH = N_HP / NV, N_PW = N_PH * 2.35; // tamanho da nota (px de página)
const camE: Key[] = [
  K(T_DE, [0, 0], 0, 0),
  K(244.5, tW(540, 595), 2.8, 0, "o"),                       // «se puso a vender»
  K(245.25, mais(PEITO, 0, 30), 5.0, 1, "o"),                // o casaco forrado de notas
  K(245.95, cara(VD_CONDE), 5.0, 0, "o"),                    // «del Conde»
  K(246.25, mais(cara(VD_CONDE), 4, 0), 5.1, 0, "l"),
  K(246.7, tW(680, 560), 3.2, 0, "o"),                       // «La víctima»: de volta ao xerife
  K(247.6, tW(688, 566), 3.5, 1, "l"),                       // «se había convertido»
  K(248.15, mais(PEITO, 0, -40), 5.2, 0, "o"),               // «vendedor»: o carimbo
  K(248.68, mais(PEITO, 2, -40), 5.35, 0, "l"),
  K(T_E2, mais(PEITO, 3, 0), 5.75, 0, "io"),
  ...mergulho(T_E2, B0 - 0.04, mais(PEITO, 3, 0), 5.75, mais(PEITO, 3, 0), dN, N_HP).slice(1), // cheio já no último quadro (7482)
];
const NOTA_C = mais(PEITO, 3, 0);
const notaMv = (d: number) => (t: number) => { // a nota sai do casaco e para na frente da câmera
  const u = outC(lin(t, 248.68, T_E2 - 0.02)), from = ponto(VD_SHERIFF, VD_SHERIFF.src, 0.25, 0.55);
  const off: V2 = [(from[0] - NOTA_C[0]) * (1 - u) * (d / dT), (from[1] - NOTA_C[1]) * (1 - u) * (d / dT)];
  return { dx: (off[0] * F) / d, dy: (off[1] * F) / d, s: 0.12 + 0.88 * u, rot: 220 * (1 - u) };
};
const layersE: Layer[] = [FONT, BG("cen-texas-xerife"),
  em(VD_SHERIFF), em(VD_CLIENTE, { life: 0.7 }),
  em({ ...VD_CONDE, src: "conde-mala", flip: true }, { from: 245.2, to: 245.76, life: 0,
    mv: mvW(dT, (t) => ({ x: 800 * (1 - outC(lin(t, 245.2, 245.72))), y: -passo(t, 245.2, 245.72) })) }),
  em(VD_CONDE, { from: 245.76 }),
  STAMPL("VENDEDOR", PEITO[0], PEITO[1], dT - 0.05, VD_SHERIFF.hw * 0.78, 248.18, -8),
  // a nota falsa: moldura, vinheta (o portal) e mais nada
  H((w, h) => <Nota w={w} h={h} />, NOTA_C[0], NOTA_C[1], dN + 0.004, (N_PW * dN) / F, (N_PH * dN) / F, { from: 248.68, mv: notaMv(dN + 0.004) }),
  H((w, h) => <Vinheta w={w} h={h} t0={249.02} t1={249.32} />, NOTA_C[0], NOTA_C[1], dN, (N_HP * 1.5 * dN) / F, (N_HP * dN) / F, { from: 248.68, mv: notaMv(dN) }),
];
const atmosE = { poeira: 18, seed: 61, raios: { x: 0.9, ang: 26, forca: 0.35 } };
const sE1: Shot = { a: T_DE, b: T_E2, fade: 0, hits: [248.18], atmos: atmosE, focus: (t) => (t < 244.2 ? 10 : dT), layers: layersE, cam: camE };
const sE2: Shot = { a: T_E2, b: B0, fade: 0, atmos: atmosE, focus: (t) => dT + (dN - dT) * lin(t, T_E2, T_E2 + 0.3), layers: layersE, cam: camE };

export const SHOTS: Shot[] = [sA, sB, sC1, sC2, sD1, sD2, sE1, sE2];
// Cenários: o salão do navio e o escritório do Texas ainda não tinham fatias em public/ecos/prof quando este capítulo foi
// montado (10/12 ≈ 01h45); usam o jpg inteiro (BG) com as pessoas em d = 9,5. Ao trocar por nitido(BGP("prof/…", ds)), conferir
// em que fatia ficam os pés de cada um (a fatia da frente, d ≈ 6, esconderia os pés de quem está em 9,5) e mudar dS/dT.
