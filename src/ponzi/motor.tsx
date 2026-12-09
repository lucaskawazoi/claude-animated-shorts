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
};
export type Shot = { a: number; b: number; cam: Key[]; focus: number | ((t: number) => number); layers: Layer[]; tone?: string; fade?: number;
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
  if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t > L.to)) return null;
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

export const ShotView: React.FC<{ S: Shot; t: number }> = ({ S, t }) => {
  const cam = camAt(S.cam, t);
  const ordered = [...S.layers].sort((p, q) => q.d - p.d);
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const lt = S.clock ? S.clock(t) : t;
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `rotate(${cam[4] ?? 0}deg) scale(${cover(cam[4] ?? 0)})`, filter: S.tone }}>
      {ordered.map((L, i) => <LayerView key={i} L={L} t={lt} cam={cam} focus={focus} seed={i} />)}
    </AbsoluteFill>
  );
};

// Junta os planos: cada um entra com dissolução em movimento (fade s) por cima do anterior, que segue andando.
export const Film: React.FC<{ shots: Shot[] }> = ({ shots }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#1b120d" }}>
      {shots.map((S, i) => {
        const fade = S.fade ?? 0.27;
        const next = shots[i + 1];
        const until = next ? next.a + (next.fade ?? 0.27) / 2 : Infinity;
        if (t < S.a - fade / 2 || t > until) return null;
        const o = i === 0 ? 1 : Math.min(1, Math.max(0, (t - (S.a - fade / 2)) / fade));
        return <AbsoluteFill key={i} style={{ opacity: o }}><ShotView S={S} t={t} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
    </AbsoluteFill>
  );
};

type Word = { text: string; start: number; end: number };
export const Caption: React.FC<{ W: Word[]; top?: (t: number) => number }> = ({ W, top: topAt = () => 1235 }) => {
  const t = useCurrentFrame() / FPS;
  const top = topAt(t);
  let i = -1;
  for (let k = 0; k < W.length; k++) if (t >= W[k].start - 0.03) i = k;
  if (i < 0 || t > W[i].end + 0.5) return null;
  const k = Math.min(1, (t - W[i].start + 0.03) / 0.08);
  return (
    <AbsoluteFill style={{ alignItems: "center", top, height: 170 }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ fontFamily: "Baloo", fontSize: 82, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill",
        transform: `scale(${0.85 + 0.15 * k})` }}>
        {W[i].text.replace(/^"|[.,?!"…]+$/g, "").replace(/\.\.\.$/, "")}
      </div>
    </AbsoluteFill>
  );
};
