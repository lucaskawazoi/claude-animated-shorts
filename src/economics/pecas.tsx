// Peças da amostra do «The Economics Of» (episódio da lavanderia, 10/12): tudo o que a amostra desenha por código por cima
// das imagens — a moeda que entra na fenda, a escotilha que imprime dinheiro, o adesivo «96%», o portal que abre (janela,
// porta, escotilha, foto), a etiqueta de quem é quem, o papel de prova, o «?» riscado a marcador, os cartões do caso, a placa
// de preço que vira. Cada peça é desenhada no tamanho da camada (w × h) e anima pelo relógio do filme (useNow).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "./motor";
import { clamp, outC } from "./kit";
import { useNow, lin, PX, plate, asp } from "./camadas";
import type { Fig } from "./camadas";
import { F } from "./kit";

export const src = (s: string) => staticFile(FRAME.dir + s);
export const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// paleta do canal: verde-petróleo, creme, dourado (e o vermelho do marcador do Max)
export const PETROLEO = "#0d4a47", PETROLEO_E = "#082e2d", CREME = "#f6ecd2", OURO = "#e8b53e", VERMELHO = "#d42020";
export const COR = { BRODY: "#ffcf3f", FRANK: "#8cc8ff", MAX: "#7fe3a6" } as Record<string, string>;
const BAL = "Baloo";
// pancada: 1 no instante t0, cai rápido (escala de carimbo, pulo de peça)
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));

// ---------- a moeda que entra na fenda (macro da abertura) ----------
// Caixa de moedas desenhada por código por cima da do recorte (nítida no macro): placa de aço, fenda, «25¢», devolução.
// A moeda chega pela direita girando, fica de lado e some na fenda em t1; brilho no instante da entrada.
export const CaixaMoeda: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow();
  const p = outC(lin(NOW, t0, t1)), dentro = lin(NOW, t1, t1 + 0.1);
  const cw = h * 0.42, rotY = 12 + 76 * lin(NOW, t0 + (t1 - t0) * 0.35, t1);
  const mx = w * 0.5 + (1 - p) * w * 1.15, my = h * 0.33 + (1 - p) * h * 0.22 - Math.sin(p * Math.PI) * h * 0.12;
  const brilho = NOW >= t1 - 0.04 ? Math.max(0, 1 - (NOW - t1 + 0.04) / 0.35) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: 900 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.07, border: `${w * 0.025}px solid #6d767b`,
        background: "linear-gradient(135deg, #8e979c, #e6ecef 32%, #a7b0b5 55%, #dde3e6 78%, #9aa3a8)", boxShadow: "inset 0 0 18px rgba(0,0,0,.35)" }} />
      {[[0.12, 0.08], [0.88, 0.08], [0.12, 0.92], [0.88, 0.92]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: w * x - w * 0.03, top: h * y - w * 0.03, width: w * 0.06, height: w * 0.06, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #fff, #7b8489 70%)" }} />
      ))}
      {/* fenda */}
      <div style={{ position: "absolute", left: w * 0.5 - w * 0.045, top: h * 0.12, width: w * 0.09, height: h * 0.42, borderRadius: w * 0.05,
        background: "linear-gradient(90deg, #050607, #1c2124 50%, #050607)", boxShadow: "inset 0 0 6px #000, 0 0 0 4px rgba(255,255,255,.35)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.58, textAlign: "center", fontFamily: BAL, fontSize: h * 0.13, color: "#3c4549",
        textShadow: "0 1px 0 rgba(255,255,255,.7)" }}>25¢</div>
      {/* devolução */}
      <div style={{ position: "absolute", left: w * 0.3, top: h * 0.76, width: w * 0.4, height: h * 0.1, borderRadius: 6, background: "#2b3134",
        boxShadow: "inset 0 3px 6px #000" }} />
      {/* a moeda */}
      {dentro < 1 ? (
        <Img src={src("moeda.png")} maxRetries={10} style={{ position: "absolute", left: mx - cw / 2, top: my - cw / 2, width: cw, height: cw * 823 / 794,
          transform: `rotateY(${rotY}deg) scale(${1 - 0.4 * dentro})`, opacity: 1 - dentro, filter: "drop-shadow(0 8px 10px rgba(0,0,0,.45))" }} />
      ) : null}
      {brilho > 0 ? <Estrela4 x={w * 0.5} y={h * 0.33} r={h * 0.32 * (0.4 + brilho)} o={brilho} /> : null}
    </div>
  );
};
const Estrela4: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <svg viewBox="-50 -50 100 100" style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o,
    filter: "drop-shadow(0 0 8px rgba(255,240,180,.95))" }}>
    <path d="M0 -48 C4 -6 6 -4 48 0 C6 4 4 6 0 48 C-4 6 -6 4 -48 0 C-6 -4 -4 -6 0 -48 Z" fill="#fffbe8" />
  </svg>
);
// os três botões do painel acendem um a um depois da moeda (posições em fração da camada)
export const Leds: React.FC<{ w: number; h: number; ts: number[]; pos: [number, number][]; cores: string[] }> = ({ w, h, ts, pos, cores }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {pos.map(([x, y], i) => {
        const k = NOW >= ts[i] ? Math.min(1, (NOW - ts[i]) / 0.08) * (0.85 + 0.15 * Math.sin(NOW * 9 + i)) : 0;
        const r = h * 0.9;
        return k > 0 ? <div key={i} style={{ position: "absolute", left: w * x - r, top: h * y - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
          opacity: k, mixBlendMode: "screen", background: `radial-gradient(circle, #fff 0, ${cores[i]} 22%, rgba(0,0,0,0) 65%)` }} /> : null;
      })}
    </div>
  );
};

// ---------- a escotilha que imprime dinheiro ----------
// Clareia em t0 (luz verde-dourada atrás do vidro) e notas giram no tambor; fica por cima do vidro do recorte.
export const EscotilhaNotas: React.FC<{ w: number; h: number; t0: number; ate?: number }> = ({ w, h, t0, ate = 1e9 }) => {
  const NOW = useNow();
  const k = clamp((NOW - t0) / 0.12) * (1 - lin(NOW, ate, ate + 0.3));
  if (k <= 0) return null;
  const flash = NOW >= t0 ? Math.exp(-(NOW - t0) / 0.15) : 0, ang = (NOW - t0) * 260;
  return (
    <div style={{ width: w, height: h, position: "relative", borderRadius: "50%", overflow: "hidden", opacity: k }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, #fff6c8 0, #a8e6a0 30%, #2c7a54 70%, #123c2e 100%)" }} />
      {Array.from({ length: 9 }, (_, i) => {
        const a = ang * (i % 2 ? 1 : 0.8) + i * 40, rr = w * (0.12 + 0.07 * (i % 3)), nw = w * 0.42;
        const x = w / 2 + Math.cos((a * Math.PI) / 180) * rr, y = h / 2 + Math.sin((a * Math.PI) / 180) * rr;
        return <Img key={i} src={src("nota-dolar.png")} maxRetries={10} style={{ position: "absolute", left: x - nw / 2, top: y - nw * 0.27, width: nw,
          transform: `rotate(${a + 90 + i * 17}deg) scaleY(${0.75 + 0.25 * Math.sin(NOW * 7 + i)})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.4))" }} />;
      })}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.55) 0, rgba(255,255,255,0) 30%)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: `inset 0 0 ${w * 0.12}px rgba(0,0,0,.55)` }} />
      {flash > 0.02 ? <div style={{ position: "absolute", inset: 0, background: "#fffbe0", opacity: flash }} /> : null}
    </div>
  );
};

// ---------- adesivo dourado «96%» ----------
export const Adesivo96: React.FC<{ w: number; h: number; t0: number; rot?: number }> = ({ w, h, t0, rot = -10 }) => {
  const NOW = useNow();
  const s = bate(NOW, t0, 1.2, 0.13);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - t0) / 0.04), transform: `rotate(${rot}deg) scale(${s})` }}>
      <Img src={src("adesivo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.45))" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BAL,
        color: "#5a3a06", lineHeight: 0.9 }}>
        <div style={{ fontSize: h * 0.36, letterSpacing: -1 }}>96%</div>
        <div style={{ fontSize: h * 0.11, letterSpacing: 2 }}>SUCCEED</div>
      </div>
    </div>
  );
};

// ---------- portal que abre: a pintura seguinte (1536×1024) dentro de um recorte que se abre até o retângulo inteiro ----------
// ini = recorte inicial em fração [cima, direita, baixo, esquerda] (inset) ou círculo {x, y, r} (fração da largura/altura;
// r em fração da altura); abre = [t0, t1] em que o recorte vai ao retângulo cheio; aparece = [t0, t1] da opacidade 0 → 1.
// figs/dentro: gente e peças desenhadas na pintura (px da pintura), como no Retrato do Lustig.
type Recorte = [number, number, number, number] | { x: number; y: number; r: number };
export const PortalJ: React.FC<{ w: number; h: number; bg: string; ini: Recorte; abre: [number, number]; aparece?: [number, number];
  figs?: Fig[]; dentro?: React.ReactNode; aro?: string }> = ({ w, h, bg, ini, abre, aparece, figs = [], dentro, aro }) => {
  const NOW = useNow();
  const e = outC(lin(NOW, abre[0], abre[1])), o = aparece ? lin(NOW, aparece[0], aparece[1]) : 1;
  if (o <= 0) return null;
  let clip: string;
  if (Array.isArray(ini)) clip = `inset(${ini.map((v) => (v * (1 - e) * 100).toFixed(2) + "%").join(" ")})`;
  else {
    const R = ini.r * h * (1 - e) + Math.hypot(w, h) * 0.75 * e;
    clip = `circle(${R.toFixed(1)}px at ${(ini.x * w).toFixed(1)}px ${(ini.y * h).toFixed(1)}px)`;
  }
  const k = h / 1024;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, clipPath: clip, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <Img src={src(bg + ".jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
          {figs.map((f, i) => {
            const [px, py] = plate(f.x, f.yF, f.d), ph = (f.hw * F) / f.d / PX, pw = ph * asp(f.src);
            return (
              <React.Fragment key={i}>
                <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                  background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                <Img src={src(f.src + ".png")} maxRetries={10}
                  style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
              </React.Fragment>
            );
          })}
          {dentro}
        </div>
      </div>
      {aro && !Array.isArray(ini) ? (() => {
        const R = ini.r * h * (1 - e) + Math.hypot(w, h) * 0.75 * e;
        return <div style={{ position: "absolute", left: ini.x * w - R, top: ini.y * h - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
          boxShadow: `0 0 0 ${h * 0.012}px ${aro}, inset 0 0 ${h * 0.05}px rgba(0,0,0,.5)` }} />;
      })() : null}
    </div>
  );
};
// caixilhos da janela (some no mergulho): barras em fração da camada
export const Caixilho: React.FC<{ w: number; h: number; vs: number[]; hs: number[]; some: [number, number] }> = ({ w, h, vs, hs, some }) => {
  const NOW = useNow(), o = 1 - lin(NOW, some[0], some[1]);
  if (o <= 0) return null;
  const b = h * 0.022;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {vs.map((x, i) => <div key={"v" + i} style={{ position: "absolute", left: x * w - b / 2, top: 0, width: b, height: h, background: "#173f3c" }} />)}
      {hs.map((y, i) => <div key={"h" + i} style={{ position: "absolute", top: y * h - b / 2, left: 0, height: b, width: w, background: "#173f3c" }} />)}
      <div style={{ position: "absolute", inset: 0, border: `${b * 1.4}px solid #173f3c` }} />
    </div>
  );
};

// ---------- luz que estoura (a noite vira dia) ----------
export const Estouro: React.FC<{ w: number; h: number; t: number; cx?: number; cy?: number }> = ({ w, h, t, cx = 0.5, cy = 0.5 }) => {
  const NOW = useNow();
  const k = NOW < t ? Math.max(0, 1 - (t - NOW) / 0.12) ** 2 : Math.exp(-(NOW - t) / 0.22);
  if (k < 0.02) return null;
  return <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: k,
    background: `radial-gradient(circle at ${cx * 100}% ${cy * 100}%, #ffffff 0, #fff8dc 30%, rgba(255,240,200,.85) 65%, rgba(255,235,190,.6) 100%)` }} />;
};

// ---------- quem é quem ----------
export const Etiqueta: React.FC<{ w: number; h: number; nome: string; papel: string; cor: string; from: number }> = ({ w, h, nome, papel, cor, from }) => {
  const NOW = useNow();
  const p = outC((NOW - from) / 0.18);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp((NOW - from) / 0.06),
      transform: `scale(${0.5 + 0.5 * p + 0.06 * Math.sin(clamp((NOW - from) / 0.35) * Math.PI)}) rotate(${-3 + 3 * p}deg)` }}>
      <div style={{ background: `linear-gradient(${PETROLEO}, ${PETROLEO_E})`, border: `${h * 0.06}px solid ${OURO}`, borderRadius: h * 0.16,
        padding: `${h * 0.04}px ${h * 0.28}px ${h * 0.07}px`, boxShadow: "0 8px 18px rgba(0,0,0,.5)", display: "flex", flexDirection: "column", alignItems: "center",
        fontFamily: BAL, lineHeight: 1, whiteSpace: "nowrap" }}>
        <div style={{ fontSize: h * 0.42, color: cor, letterSpacing: 3, textShadow: "0 3px 0 rgba(0,0,0,.35)" }}>{nome}</div>
        <div style={{ fontSize: h * 0.24, color: CREME, letterSpacing: 1 }}>{papel}</div>
      </div>
    </div>
  );
};
// aviso fixo do canal (regra de monetização): pequeno, no canto de cima
export const AvisoFiccao: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.3), 1 - lin(NOW, ate - 0.3, ate));
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", right: 46, top: 38, opacity: o, fontFamily: BAL, fontSize: 30, color: CREME, letterSpacing: 1,
      background: "rgba(8,46,45,.72)", border: `3px solid ${OURO}`, borderRadius: 30, padding: "4px 22px 1px", whiteSpace: "nowrap" }}>
      Fictional characters · real numbers
    </div>
  );
};

// ---------- texto na placa que o Brody segura, e a placa que cai ----------
export const TextoPlaca: React.FC<{ w: number; h: number; rot: number; txt?: string }> = ({ w, h, rot, txt = "FOR SALE" }) => (
  <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${rot}deg)`,
    fontFamily: BAL, fontSize: h * 0.78, color: "#c81e1e", letterSpacing: 2, whiteSpace: "nowrap", lineHeight: 1 }}>{txt}</div>
);
export const PlacaCai: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), u = Math.max(0, NOW - t0);
  return (
    <div style={{ width: w, height: h, transform: `translate(${u * w * 0.25}px, ${u * u * h * 4.2}px) rotate(${-6 + u * 70}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ width: w, height: h, background: "#fbf8f2", border: `${h * 0.07}px solid #d32424`, borderRadius: h * 0.06, boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BAL, fontSize: h * 0.3, color: "#c81e1e", boxShadow: "0 8px 14px rgba(0,0,0,.45)" }}>FOR SALE</div>
    </div>
  );
};
// luz de gravação no celular do tripé: «● REC» que pisca
export const Rec: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), on = Math.floor((NOW - from) * 2.2) % 2 === 0;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.2, opacity: clamp((NOW - from) / 0.1),
      fontFamily: BAL, fontSize: h * 0.8, color: "#fff", background: "rgba(0,0,0,.55)", borderRadius: h * 0.3, lineHeight: 1 }}>
      <div style={{ width: h * 0.55, height: h * 0.55, borderRadius: "50%", background: on ? "#ff2a2a" : "#6a1010", boxShadow: on ? "0 0 12px #ff2a2a" : undefined }} />REC
    </div>
  );
};

// ---------- «?» riscado a marcador vermelho (o traço se desenha) ----------
export const Risco: React.FC<{ w: number; h: number; t0: number; dur?: number; cor?: string }> = ({ w, h, t0, dur = 0.3, cor = VERMELHO }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), q = clamp((NOW - t0 - dur) / 0.06);
  if (NOW < t0) return null;
  return (
    <svg viewBox="0 0 100 140" style={{ width: w, height: h, overflow: "visible", filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }}>
      <path d="M22 38 C22 14 46 6 60 10 C80 16 84 38 70 50 C58 60 50 64 50 84" fill="none" stroke={cor} strokeWidth={13} strokeLinecap="round"
        strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <circle cx={50} cy={116} r={8.5 * q} fill={cor} />
    </svg>
  );
};

// ---------- conteúdo das três escotilhas ----------
export const Escotilha: React.FC<{ w: number; h: number; from: number; children: React.ReactNode; fundo?: string }> = ({ w, h, from, children, fundo }) => {
  const NOW = useNow(), o = clamp((NOW - from) / 0.25);
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, background: fundo ?? "radial-gradient(circle, #dfe9ea 0, #9fb4b6 55%, #3b4d50 100%)" }} />
      {children}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 30% 26%, rgba(255,255,255,.5) 0, rgba(255,255,255,0) 32%)",
        boxShadow: `inset 0 0 ${w * 0.12}px rgba(0,0,0,.6)` }} />
    </div>
  );
};
// porta 1: a conta de água e a lupa passando por ela
export const ContaLupa: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), u = NOW - from;
  const cw = w * 0.5, lw = w * 0.42;
  return (
    <Escotilha w={w} h={h} from={from}>
      <Img src={src("conta-agua.png")} maxRetries={10} style={{ position: "absolute", left: w / 2 - cw / 2, top: h * 0.12, width: cw,
        transform: `rotate(${-8 + 4 * Math.sin(u * 1.4)}deg)`, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.4))" }} />
      <Img src={src("lupa.png")} maxRetries={10} style={{ position: "absolute", left: w * (0.32 + 0.16 * Math.sin(u * 1.8)), top: h * (0.3 + 0.1 * Math.cos(u * 1.5)),
        width: lw, transform: "rotate(-20deg)", filter: "drop-shadow(0 8px 10px rgba(0,0,0,.45))" }} />
    </Escotilha>
  );
};
// porta 2: a silhueta de terno atrás do adesivo (quem lucra com os 96%)
export const Terno: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  // só HTML: a versão em SVG (com <text>) deixava o quadro inteiro preto no Chrome do motor, sempre que o terno
  // estava na tela (diagnóstico de 10/12, index-diag.tsx)
  const NOW = useNow(), u = NOW - from, dy = h * 0.06 + Math.sin(u * 2) * h * 0.01;
  const ab = (l: number, t: number, ww: number, hh: number, st: React.CSSProperties): React.CSSProperties =>
    ({ position: "absolute", left: w * l, top: dy + h * t, width: w * ww, height: h * hh, ...st });
  return (
    <Escotilha w={w} h={h} from={from} fundo="radial-gradient(circle, #f3e2b0 0, #c9a35a 50%, #4a3210 100%)">
      <div style={ab(0.18, 0.56, 0.64, 0.6, { background: "#141b22", borderRadius: "50% 50% 0 0 / 40% 40% 0 0" })} />
      <div style={ab(0.36, 0.18, 0.28, 0.32, { background: "#141b22", borderRadius: "50%" })} />
      <div style={ab(0.44, 0.555, 0.12, 0.14, { background: "#e9e4da", borderRadius: "0 0 50% 50%" })} />
      <div style={ab(0.465, 0.59, 0.07, 0.3, { background: "#7a1010", borderRadius: "30% 30% 45% 45%" })} />
      <div style={{ position: "absolute", left: w * 0.68, top: dy + h * 0.24, fontFamily: BAL, fontSize: h * 0.16, color: "#e8b53e", lineHeight: 1,
        opacity: 0.6 + 0.4 * Math.sin(u * 5) }}>$</div>
    </Escotilha>
  );
};
// porta 3: o guardanapo com «?»
export const Guardanapo: React.FC<{ w: number; h: number; from: number; txt?: string }> = ({ w, h, from, txt = "?" }) => {
  const NOW = useNow(), u = NOW - from;
  const gw = w * 0.62;
  return (
    <Escotilha w={w} h={h} from={from}>
      <div style={{ position: "absolute", left: w / 2 - gw / 2, top: h / 2 - gw / 2, width: gw, height: gw, transform: `rotate(${8 + 6 * Math.sin(u * 1.3)}deg)` }}>
        <Img src={src("guardanapo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: gw, height: gw, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.4))" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Caveat, Baloo",
          fontSize: gw * 0.62, color: "#1d2f8a", lineHeight: 1 }}>{txt}</div>
      </div>
    </Escotilha>
  );
};

// ---------- mural de cortiça (close) com o papel de prova ----------
export const Mural: React.FC<{ w: number; h: number; circula: number; sublinha: number; papel: [number, number, number, number] }> = ({ w, h, circula, sublinha, papel }) => {
  const NOW = useNow();
  const [px, py, pw, ph] = papel;
  const notas = [[0.1, 0.12, 0.16, 0.2, -6], [0.08, 0.58, 0.18, 0.22, 5], [0.76, 0.1, 0.17, 0.2, 7], [0.8, 0.6, 0.14, 0.24, -4], [0.62, 0.78, 0.12, 0.14, 9]];
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 30%, rgba(80,45,15,.32) 1.2px, rgba(0,0,0,0) 2.2px) 0 0/9px 9px, radial-gradient(circle at 70% 60%, rgba(255,226,180,.22) 1.4px, rgba(0,0,0,0) 2.4px) 0 0/13px 13px, radial-gradient(circle at 50% 50%, rgba(60,30,10,.18) 2px, rgba(0,0,0,0) 3.5px) 3px 5px/21px 21px, linear-gradient(160deg, #c29262, #a8784a 55%, #8f6339)" }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 ${h * 0.12}px rgba(40,20,5,.65)` }} />
      {notas.map(([x, y, nw, nh, r], i) => (
        <div key={i} style={{ position: "absolute", left: w * x, top: h * y, width: w * nw, height: h * nh, background: i % 2 ? "#f3ecd8" : "#fbf3c4",
          transform: `rotate(${r}deg)`, boxShadow: "0 6px 10px rgba(0,0,0,.35)", padding: w * 0.012, boxSizing: "border-box" }}>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ height: h * 0.012, width: `${88 - k * 14 - (i * 7) % 20}%`, background: "rgba(60,70,90,.32)", marginTop: h * 0.025, borderRadius: 3 }} />)}
          <div style={{ position: "absolute", left: "46%", top: -h * 0.012, width: h * 0.03, height: h * 0.03, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #b01010)" }} />
        </div>
      ))}
      <PapelProva x={w * px} y={h * py} w={w * pw} h={h * ph} circula={circula} sublinha={sublinha} />
    </div>
  );
};
// o papel de prova: tipografado, sem logotipo, com a fonte escrita nele
const PapelProva: React.FC<{ x: number; y: number; w: number; h: number; circula: number; sublinha: number }> = ({ x, y, w, h, circula, sublinha }) => {
  const NOW = useNow();
  const fs = h * 0.062, mono = "'Courier New', Courier, monospace";
  const linha = (rot: string, val: string, top: number, k: number) => (
    <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * top, display: "flex", justifyContent: "space-between", alignItems: "baseline",
      fontFamily: mono, fontWeight: 700, color: "#1f2a33" }}>
      <span style={{ fontSize: fs * 0.82 }}>{rot}</span>
      <span style={{ fontSize: fs * 1.45, color: "#0d3f3c", position: "relative" }}>{val}{k >= 0 ? <Circulo k={k} /> : null}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: "rotate(-1.5deg)" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1e9d4)", boxShadow: "0 14px 26px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.08, fontFamily: mono, fontWeight: 700, fontSize: fs * 1.2, color: "#0d3f3c",
        letterSpacing: 1, borderBottom: `${h * 0.008}px solid #0d3f3c`, paddingBottom: h * 0.02 }}>LAUNDROMATS SOLD IN 2025</div>
      {linha("Median sale price", "$287,000", 0.27, lin(NOW, circula, circula + 0.35))}
      {linha("Median owner earnings", "$77,104", 0.44, lin(NOW, sublinha, sublinha + 0.35))}
      <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.63, fontFamily: mono, fontSize: fs * 0.82, color: "#1f2a33", fontWeight: 700 }}>
        Source: BizBuySell, sales reported in 2025</div>
      <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.8, fontFamily: mono, fontSize: fs * 0.6, color: "#55606a", lineHeight: 1.25 }}>
        owner earnings = before loan payments, taxes and the owner's own pay</div>
      <div style={{ position: "absolute", left: w * 0.47, top: -h * 0.03, width: h * 0.07, height: h * 0.07, borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #ffe08a, #b8860b)", boxShadow: "0 3px 5px rgba(0,0,0,.5)" }} />
    </div>
  );
};
const Circulo: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : (
  <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", left: "-14%", top: "-30%", width: "128%", height: "160%", overflow: "visible" }}>
    <path d="M8 26 C8 6 92 4 94 24 C96 44 14 48 6 30 C2 20 20 10 40 8" fill="none" stroke={VERMELHO} strokeWidth={4} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 7 }} />
  </svg>
);

// ---------- poeirinha (o maço vira papel) ----------
export const Puf: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0;
  if (p < 0 || p > 0.6) return null;
  const o = Math.min(1, p / 0.06) * (1 - lin(NOW, t0 + 0.2, t0 + 0.6));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2, d = w * 0.25 * outC(p / 0.4), r = w * (0.16 + 0.04 * (i % 3)) * (0.6 + p);
        return <div key={i} style={{ position: "absolute", left: w / 2 + Math.cos(a) * d - r, top: h / 2 + Math.sin(a) * d - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,.95), rgba(230,236,226,.6) 45%, rgba(230,236,226,0) 70%)" }} />;
      })}
    </div>
  );
};
// texto escrito a lápis no papel do Frank
export const NoPapel: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: clamp((NOW - from) / 0.1),
      fontFamily: "Caveat, Baloo", color: "#24325e", lineHeight: 1, transform: `rotate(${2 * Math.sin(NOW * 31)}deg)` }}>
      <div style={{ fontSize: h * 0.2 }}>$77,104</div>
      <div style={{ fontSize: h * 0.1, marginTop: h * 0.04 }}>/ year</div>
    </div>
  );
};

// ---------- bolhas subindo (tambor) ----------
export const Bolhas: React.FC<{ w: number; h: number; n?: number; seed?: number }> = ({ w, h, n = 22, seed = 3 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const r = w * (0.012 + 0.03 * r01(i, seed)), v = 0.25 + 0.4 * r01(i, seed + 1);
        const y = h * (1 - ((r01(i, seed + 2) + NOW * v) % 1.2)), x = w * r01(i, seed + 3) + Math.sin(NOW * 3 + i) * w * 0.01;
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
          border: `${Math.max(1.5, r * 0.08)}px solid rgba(255,255,255,.75)`,
          background: "radial-gradient(circle at 32% 30%, rgba(255,255,255,.9) 0, rgba(255,255,255,.15) 22%, rgba(180,220,255,.08) 60%, rgba(255,200,240,.25) 100%)" }} />;
      })}
    </div>
  );
};

// ---------- cartões do caso na parede do Max ----------
export const Cartao: React.FC<{ w: number; h: number; num: string; nome: string; from?: number; carimbo?: string; foto?: React.ReactNode; rot?: number; pista?: number }> =
  ({ w, h, num, nome, from = -1, carimbo, foto, rot = 3, pista }) => {
    const NOW = useNow();
    const s = from >= 0 ? bate(NOW, from, 1.6, 0.14) : 1;
    if (NOW < from) return null;
    const r = from >= 0 ? rot - 8 * (1 - outC((NOW - from) / 0.14)) : rot;
    return (
      <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(${r}deg)` }}>
        {pista !== undefined && NOW >= pista ? <div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.06, fontFamily: BAL, fontSize: h * 0.11, color: "#fff",
          background: VERMELHO, borderRadius: h * 0.03, padding: `${h * 0.01}px ${h * 0.04}px 0`, transform: `rotate(-4deg) scale(${bate(NOW, pista, 0.7, 0.12)})`, zIndex: 2 }}>CLUE 1</div> : null}
        <Img src={src("cartao-caso.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 10px 14px rgba(0,0,0,.5))" }} />
        <div style={{ position: "absolute", left: w * 0.06, top: h * 0.3, fontFamily: BAL, fontSize: h * 0.15, color: "#b3201c", letterSpacing: 2, lineHeight: 1 }}>{num}</div>
        <div style={{ position: "absolute", left: w * 0.06, top: h * 0.5, fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: h * 0.105, color: "#1f2a33",
          lineHeight: 1.1, width: foto ? w * 0.5 : w * 0.88 }}>{nome}</div>
        {carimbo ? <div style={{ position: "absolute", right: w * 0.06, bottom: h * 0.1, fontFamily: BAL, fontSize: h * 0.12, color: "#b3201c",
          border: `${h * 0.015}px solid #b3201c`, borderRadius: h * 0.03, padding: `0 ${h * 0.04}px`, transform: "rotate(-10deg)", opacity: 0.85 }}>{carimbo}</div> : null}
        {foto}
      </div>
    );
  };

// ---------- a placa «FOR SALE» com o preço que vira ----------
export const PlacaPreco: React.FC<{ w: number; h: number; vira: number; pergunta: number }> = ({ w, h, vira, pergunta }) => {
  const NOW = useNow();
  const p = lin(NOW, vira, vira + 0.22), novo = p >= 0.5, sq = Math.abs(Math.cos(p * Math.PI));
  return (
    <div style={{ width: w, height: h, position: "relative", fontFamily: BAL, lineHeight: 1, display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", transform: "rotate(-2.5deg)" }}>
      <div style={{ fontSize: h * 0.2, color: "#c81e1e", letterSpacing: 3 }}>FOR SALE</div>
      <div style={{ transform: `scaleY(${novo ? sq : sq})`, display: "flex", flexDirection: "column", alignItems: "center", marginTop: h * 0.05 }}>
        <div style={{ fontSize: h * 0.3, color: "#173b3a" }}>{novo ? "$287,000" : "$220,000"}</div>
        <div style={{ fontSize: h * 0.14, color: "#55606a", marginTop: h * 0.02 }}>{novo ? "2025" : "2021"}</div>
      </div>
      {NOW >= pergunta ? <div style={{ position: "absolute", right: -h * 0.18, top: -h * 0.2, width: h * 0.5, height: h * 0.5,
        transform: `scale(${bate(NOW, pergunta, 0.8, 0.15)})` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #f05a4a, #c21d1d 60%, #8e1010)",
          border: `${h * 0.025}px solid #fff3e6`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: h * 0.36,
          boxShadow: "0 6px 12px rgba(0,0,0,.5)", paddingTop: h * 0.04, boxSizing: "border-box" }}>?</div>
      </div> : null}
    </div>
  );
};
// seta «+30%» que bate ao lado da placa
export const Seta30: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const s = bate(NOW, t0, 1.1, 0.14);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(-8deg)`, opacity: clamp((NOW - t0) / 0.04) }}>
      <svg viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, width: h, height: h, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.45))" }}>
        <path d="M50 4 L92 50 L66 50 L66 96 L34 96 L34 50 L8 50 Z" fill="#2fae5f" stroke="#0b3b22" strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: h * 1.02, top: h * 0.12, fontFamily: BAL, fontSize: h * 0.62, color: "#ffd84a", WebkitTextStroke: `${h * 0.06}px #0b2a28`,
        paintOrder: "stroke fill", whiteSpace: "nowrap", lineHeight: 1 }}>+30%</div>
    </div>
  );
};
