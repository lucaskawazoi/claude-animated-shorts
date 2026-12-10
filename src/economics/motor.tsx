// Motor 2.5D do Short dos selos: cada plano é uma pilha de imagens (cenário, personagens, objetos) em profundidades
// diferentes, vistas por uma câmera de furo (escala = F / (d - z)). Câmera que anda dá paralaxe e desfoque de
// profundidade de graça. Renderiza no Chrome sem WebGL: ≈ 20x mais rápido que o motor 3D do piloto.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";

export const FPS = 30;
const F = 10;              // profundidade 10 = 1 px por unidade com a câmera em z = 0
// quadro e pasta das imagens: o Short dos selos usa o padrão (1080x1920, public/ponzi/); o longo do Ecos chama setFrame
export const FRAME = { W2: 540, H2: 960, dir: "ponzi/" };
export const setFrame = (w: number, h: number, dir: string) => Object.assign(FRAME, { W2: w / 2, H2: h / 2, dir });
const BLUR_K = 60, BLUR_MAX = 18;

// [tempo s, x, y, z, rotação graus, curva até esta chave: o=sai rápido e assenta, io=suave, l=linear, i=acelera]
export type Key = [number, number, number, number, number?, ("o" | "io" | "l" | "i")?];
export type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };
export type Layer = {
  src?: string; html?: React.ReactNode; w?: number;   // imagem em public/ponzi/, ou HTML (então w = largura)
  x: number; y: number; h: number; d: number;          // posição e altura em px como vistos com a câmera em z = 0
  base?: boolean;                                      // âncora no pé (personagens); senão no centro
  flip?: boolean; swap?: [number, string][];           // troca de imagem na palavra
  life?: number;                                       // respiração/balanço (0 = parado)
  shadow?: boolean; mv?: (t: number) => Mv; from?: number; to?: number; sharp?: boolean;
  cover?: number;                                      // cenário: largura/altura da imagem; nunca deixa borda à mostra
  caixa?: [number, number, number, number, number];    // fatia de cenário: [x0, y0, x1, y1] da parte opaca (fração) e largura/altura
};
// hits: batidas de impacto (s) → tremor, soco de zoom, 2 quadros invertidos e linhas de velocidade (quadro de impacto de anime).
// atmos: poeira em profundidade (paralaxe pela câmera) e raios de luz por cima (blend screen). Vídeo longo do Ecos, 09/12.
export type Atmos = { poeira?: number; raios?: { x: number; ang: number; cor?: string; forca?: number }; seed?: number };
export type Shot = { a: number; b: number; cam: Key[]; focus: number | ((t: number) => number); layers: Layer[]; tone?: string; fade?: number;
  hits?: number[]; atmos?: Atmos;
  clock?: (t: number) => number }; // clock: relógio das camadas (o plano do laço congela no quadro 0)

const ease = (p: number, k?: string) =>
  k === "l" ? p : k === "o" ? 1 - Math.pow(1 - p, 3) : k === "i" ? p * p * p : p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

export const camAt = (keys: Key[], t: number) => {
  if (t <= keys[0][0]) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const [t1] = keys[i];
    if (t < t1) {
      const k0 = keys[i - 1], k1 = keys[i], e = ease((t - k0[0]) / (t1 - k0[0]), k1[5]);
      return [t, ...[1, 2, 3, 4].map((j) => ((k0[j] as number) ?? 0) + (((k1[j] as number) ?? 0) - ((k0[j] as number) ?? 0)) * e)] as unknown as Key;
    }
  }
  return keys[keys.length - 1];
};

const pic = (L: Layer, t: number) => {
  let s = L.src;
  for (const [at, src] of L.swap ?? []) if (t >= at) s = src;
  return s;
};

const LayerView: React.FC<{ L: Layer; t: number; cam: Key; focus: number; seed: number }> = ({ L, t, cam, focus, seed }) => {
  if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t >= L.to)) return null; // «to» exclusivo: na troca de pose só uma aparece
  const [, cx, cy, cz, cr = 0] = cam;
  const m = L.mv?.(t) ?? {};
  const d = L.d, dist = d - cz;
  if (dist < 0.25) return null;
  const s = F / dist;
  const wx = ((L.x + (m.dx ?? 0)) * d) / F, wy = ((L.y + (m.dy ?? 0)) * d) / F;
  const { W2, H2 } = FRAME;
  let sx = W2 + (wx - cx) * s, sy = H2 + (wy - cy) * s;
  let h = ((L.h * d) / F) * s * (m.s ?? 1);
  if (L.cover) { // amplia a partir do centro do quadro o mínimo para cobrir tudo (cenário estreito numa panorâmica)
    const w = h * L.cover, Lx = sx - w / 2, Rx = sx + w / 2, Ty = sy - h / 2, By = sy + h / 2;
    const k = Math.max(1, Lx > 0 ? W2 / (W2 - Lx) : 1, Rx < 2 * W2 ? W2 / (Rx - W2) : 1, Ty > 0 ? H2 / (H2 - Ty) : 1, By < 2 * H2 ? H2 / (By - H2) : 1);
    sx = W2 + (sx - W2) * k; sy = H2 + (sy - H2) * k; h *= k;
  }
  // fora do quadro não desenha: no mergulho de um portal, camadas que já saíram ficavam ampliadas ≈ 12× e um quadro levava
  // 297 s (capv4, 09/12). Círculo que contém a camada girada (imagem sem cover: até 4:1) com folga de 60% do meio-quadro
  // para o tremor, o empurrão e o giro da câmera.
  const bw = L.html ? (L.w ?? L.h) * (h / L.h) : h * (L.cover ?? 4), bcy = L.base ? sy - h / 2 : sy, R = Math.hypot(bw, h) / 2 + 0.6 * W2;
  if (sx + R < 0 || sx - R > 2 * W2 || bcy + R < 0 || bcy - R > 2 * H2) return null;
  // fatia de cenário: corta pela parte opaca (no mergulho, o chão da frente passava a 20.000 px de altura fora do quadro e
  // ainda era desenhado). Folga de 25 % do meio-quadro para o tremor e o giro.
  if (L.caixa && !L.cover) {
    const [x0, y0, x1, y1, a] = L.caixa, w = h * a, lx = sx - w / 2, ty = L.base ? sy - h : sy - h / 2, m = 0.25 * W2;
    if (lx + x1 * w < -m || lx + x0 * w > 2 * W2 + m || ty + y1 * h < -m || ty + y0 * h > 2 * H2 + m) return null;
  }
  const blur = L.sharp ? 0 : Math.min(BLUR_MAX, Math.abs(1 / dist - 1 / Math.max(0.3, focus - cz)) * BLUR_K);
  // vida: respiração e balanço leve, e um "pulo" curto quando a imagem troca na palavra
  const life = L.life ?? 0;
  const ph = seed * 1.7;
  let pop = 1;
  for (const [at] of L.swap ?? []) if (t >= at && t < at + 0.15) pop = 1 + 0.05 * (1 - (t - at) / 0.15);
  const sy2 = 1 + life * 0.012 * Math.sin(t * 5.2 + ph);
  const rot = (m.rot ?? 0) + life * 1.1 * Math.sin(t * 2.6 + ph);
  const tf = `translate(-50%, ${L.base ? "-100%" : "-50%"}) rotate(${rot}deg) scale(${(L.flip ? -1 : 1) * pop}, ${sy2 * pop})`;
  const st: React.CSSProperties = {
    position: "absolute", left: sx, top: sy, height: h, transform: tf, transformOrigin: L.base ? "50% 100%" : "50% 50%",
    filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined, opacity: m.o ?? 1,
  };
  const src = pic(L, t);
  const shadow = L.shadow ? (
    <div style={{ position: "absolute", left: sx, top: sy, width: h * 0.42, height: h * 0.05, transform: "translate(-50%, -60%)",
      background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)", filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined }} />
  ) : null;
  if (L.html) {
    const k = h / L.h; // o HTML é desenhado no tamanho autorado e escalado junto
    return <div style={{ ...st, height: L.h, width: L.w, transform: `${tf} scale(${k})`, transformOrigin: "50% 50%" }}>{L.html}</div>;
  }
  return <>{shadow}<Img src={staticFile(FRAME.dir + src)} style={st} maxRetries={10} /></>;
};

// ampliação mínima para o quadro girado θ ainda cobrir o quadro inteiro: cos θ + (lado maior / lado menor) · sen θ
const cover = (deg: number) => { const r = Math.abs(deg) * Math.PI / 180, k = Math.max(FRAME.W2 / FRAME.H2, FRAME.H2 / FRAME.W2); return Math.cos(r) + k * Math.sin(r); };

const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const ruido = (t: number, k: number) => Math.sin(t * 61.7 + k) * 0.6 + Math.sin(t * 23.3 + k * 2.1) * 0.4;

// impacto: k = 1 na batida, cai pela metade a cada ≈ 0,12 s; f = tempo desde a batida mais recente
export const impacto = (hits: number[] | undefined, t: number) => {
  let k = 0, f = 1e9;
  for (const h of hits ?? []) if (t >= h) { k = Math.max(k, Math.exp(-(t - h) / 0.17)); f = Math.min(f, t - h); }
  return { k, f };
};

// poeira: pontinhos de luz em três profundidades; viram camadas, então a câmera dá paralaxe de verdade
const poeira = (n: number, seed: number): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = [5, 8, 13][i % 3], r = 3 + r01(i, seed + 1) * 7;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,210,.9), rgba(255,220,170,0) 70%)" }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * 2400 * F) / d, y: ((r01(i, seed + 3) - 0.5) * 1500 * F) / d, sharp: false,
    mv: (t) => ({ dx: Math.sin(t * 0.4 + i) * 40, dy: -((t * 18 + i * 37) % 300) + 150, o: 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i)) }) } as Layer;
});

const Raios: React.FC<{ R: NonNullable<Atmos["raios"]>; t: number }> = ({ R, t }) => (
  <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none", opacity: (R.forca ?? 0.5) * (0.85 + 0.15 * Math.sin(t * 1.3)) }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <div key={i} style={{ position: "absolute", left: `${R.x * 100 + (i - 2) * 7 + Math.sin(t * 0.5 + i) * 1.5}%`, top: "-20%", width: `${5 + r01(i, 7) * 9}%`, height: "150%",
        transform: `rotate(${R.ang}deg)`, transformOrigin: "50% 0%", filter: "blur(18px)",
        background: `linear-gradient(${R.cor ?? "rgba(255,226,170,.55)"}, rgba(255,226,170,0) 85%)` }} />
    ))}
  </AbsoluteFill>
);

// linhas de velocidade radiais (sorteio fixo por batida) que somem em ≈ 0,3 s
const Linhas: React.FC<{ k: number; seed: number }> = ({ k, seed }) => (
  <svg viewBox="-960 -540 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: Math.min(1, k * 1.4) }}>
    {Array.from({ length: 46 }, (_, i) => {
      const a = (i / 46) * Math.PI * 2 + r01(i, seed) * 0.12, r0 = 380 + r01(i, seed + 1) * 260, w = 3 + r01(i, seed + 2) * 9;
      return <path key={i} d={`M ${Math.cos(a - 0.012 * w / 4) * r0} ${Math.sin(a - 0.012 * w / 4) * r0} L ${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L ${Math.cos(a + 0.012 * w / 4) * r0} ${Math.sin(a + 0.012 * w / 4) * r0} Z`}
        fill="rgba(255,255,255,.9)" />;
    })}
  </svg>
);

export const ShotView: React.FC<{ S: Shot; t: number }> = ({ S, t }) => {
  const cam = camAt(S.cam, t);
  const extra = S.atmos?.poeira ? poeira(S.atmos.poeira, S.atmos.seed ?? Math.round(S.a * 10)) : [];
  const ordered = [...S.layers, ...extra].sort((p, q) => q.d - p.d);
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const lt = S.clock ? S.clock(t) : t;
  const { k, f } = impacto(S.hits, t);
  const flash = f < 2 / FPS ? " grayscale(1) contrast(1000%) invert(1)" : "";
  const sx = ruido(t, 1) * 22 * k, sy = ruido(t, 7) * 22 * k;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* o +3 % do soco agora some com ele (antes ficava até o fim do plano e desencaixava o mergulho seguinte; amostra, 10/12) */}
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) rotate(${cam[4] ?? 0}deg) scale(${cover(cam[4] ?? 0) * (1 + 0.12 * k) + 0.03 * Math.min(1, k * 3)})`,
        filter: ((S.tone ?? "") + flash) || undefined }}>
        {ordered.map((L, i) => <LayerView key={i} L={L} t={lt} cam={cam} focus={focus} seed={i} />)}
      </AbsoluteFill>
      {S.atmos?.raios ? <Raios R={S.atmos.raios} t={t} /> : null}
      {k > 0.05 && f < 0.4 ? <Linhas k={k} seed={Math.round((t - f) * 30)} /> : null}
    </AbsoluteFill>
  );
};

// Junta os planos: cada um entra com dissolução em movimento (fade s) por cima do anterior, que segue andando.
// fundo/vinheta: cor de baixo e das bordas; o padrão é o marrom do Lustig, o «The Economics Of» passa verde-petróleo escuro.
export const Film: React.FC<{ shots: Shot[]; fundo?: string; vinheta?: string }> = ({ shots, fundo = "#1b120d", vinheta = "rgba(25,12,5,.42)" }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: fundo }}>
      {shots.map((S, i) => {
        const fade = S.fade ?? 0.27;
        const next = shots[i + 1];
        const until = next ? next.a + (next.fade ?? 0.27) / 2 : Infinity;
        if (t < S.a - fade / 2 || t > until) return null;
        const o = i === 0 ? 1 : fade <= 0.001 ? (t >= S.a ? 1 : 0) : Math.min(1, Math.max(0, (t - (S.a - fade / 2)) / fade));
        return <AbsoluteFill key={i} style={{ opacity: o }}><ShotView S={S} t={t} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, ${vinheta} 100%)` }} />
    </AbsoluteFill>
  );
};

type Word = { text: string; start: number; end: number; quem?: string };
// cor: cor da palavra acesa por quem fala (o «The Economics Of» pinta Brody, Frank e Max); sem ela, branco
export const Caption: React.FC<{ W: Word[]; top?: (t: number) => number; cor?: (w: Word) => string }> = ({ W, top: topAt = () => 1235, cor }) => {
  const t = useCurrentFrame() / FPS;
  const top = topAt(t);
  let i = -1;
  for (let k = 0; k < W.length; k++) if (t >= W[k].start - 0.03) i = k;
  if (i < 0 || t > W[i].end + 0.5) return null;
  const k = Math.min(1, (t - W[i].start + 0.03) / 0.08);
  return (
    <AbsoluteFill style={{ alignItems: "center", top, height: 170 }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ fontFamily: "Baloo", fontSize: 82, color: cor ? cor(W[i]) : "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill",
        transform: `scale(${0.85 + 0.15 * k})` }}>
        {W[i].text.replace(/^"|[.,?!"…]+$/g, "").replace(/\.\.\.$/, "")}
      </div>
    </AbsoluteFill>
  );
};
