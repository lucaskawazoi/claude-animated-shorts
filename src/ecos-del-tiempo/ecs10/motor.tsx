// ECS8: cópia sem mudança do motor do ECS7.
// ecs7: cópia sem mudança do motor do ECS6. ecs6: cópia do motor do ECS5 (que é o do ECS4: quadros invertidos contados em quadros inteiros; batidas sem linhas). Texto original abaixo.
// Mudanças desta cópia: impacto com fim em 0,7 s; Shot.desf (desfoque por tempo); pasta padrão edt/ecs3/.
// Texto original: Motor 2.5D do «Quem Paga?» em pé (1080×1920). Cópia de ../ponzi/motor.tsx (o motor do Short dos selos, que o longo do
// Ecos usa deitado), com o que muda no quadro em pé: poeira, raios e linhas de impacto medidos pelo quadro (lá eram 16:9),
// atmosfera que pode entrar devagar (plano que começa num portal: a foto não tinha poeira), e a legenda na faixa segura
// do Shorts com corpo que encolhe em palavra longa. Não edite ../ponzi/motor.tsx: outras sessões renderizam de lá.
// Cada plano é uma pilha de imagens em profundidades diferentes, vistas por uma câmera de furo (escala = F / (d - z)).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";

// ecs4: cópia do motor do kit (vertical/motor.tsx) só para o quadro de impacto: FRAME, setFrame, FPS e SEGURA continuam os do
// kit (o mesmo objeto que medidas.ts registra), para as peças e o kit lerem o mesmo quadro.
import { FPS, FRAME, setFrame, SEGURA } from "../vertical/motor";
export { FPS, FRAME, setFrame, SEGURA };
const F = 10;              // profundidade 10 = 1 px por unidade com a câmera em z = 0
const BLUR_K = 60, BLUR_MAX = 18;

// [tempo s, x, y, z, rotação graus, curva até esta chave: o=sai rápido e assenta, io=suave, l=linear, i=acelera]
export type Key = [number, number, number, number, number?, ("o" | "io" | "l" | "i")?];
export type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };
export type Layer = {
  src?: string; html?: React.ReactNode; w?: number;   // imagem em public/<FRAME.dir>, ou HTML (então w = largura)
  x: number; y: number; h: number; d: number;          // posição e altura em px como vistos com a câmera em z = 0
  base?: boolean;                                      // âncora no pé (personagens); senão no centro
  flip?: boolean; swap?: [number, string][];           // troca de imagem na palavra
  seq?: (t: number) => string;                         // ecs10: desenho do momento, sem o pulo do swap (a tinta que ferve, nasce e escorre)
  life?: number;                                       // respiração/balanço (0 = parado)
  shadow?: boolean; mv?: (t: number) => Mv; from?: number; to?: number; sharp?: boolean;
  cover?: number;                                      // cenário: largura/altura da imagem; nunca deixa borda à mostra
  // fatia de cenário (BGP do kit): índice, largura/altura e quanto de pintura encosta em cada lado (cima, direita, baixo,
  // esquerda). O motor ignora; serve ao conferidor de bordas (confere.ts).
  fatia?: { i: number; a: number; borda: number[]; nome: string };
};
// hits: batidas de impacto (s) → tremor, soco de zoom, 2 quadros invertidos e linhas de velocidade (quadro de impacto de anime).
// atmos: poeira em profundidade (paralaxe pela câmera) e raios de luz por cima (blend screen); de = começa a entrar em (s),
// em 0,6 s (plano que começa num portal: a foto não tem poeira, e a poeira inteira no corte denuncia a troca).
export type Atmos = { poeira?: number; raios?: { x: number; ang: number; cor?: string; forca?: number }; seed?: number; de?: number };
export type Shot = { a: number; b: number; cam: Key[]; focus: number | ((t: number) => number); layers: Layer[]; tone?: string; fade?: number;
  hits?: number[]; atmos?: Atmos;
  flash?: number[]; // ecs4: batidas que ganham os 2 quadros invertidos (padrão: todas as hits); as outras só tremem/socam/linhas
  linhas?: boolean; // ecs4, conserto 2: false = batidas sem as linhas de velocidade (na virada elas cruzavam os números)
  limpa?: number;  // ecs10: em vez de dissolver, este plano entra varrendo da esquerda para a direita nestes segundos (1910 → hoje, no mesmo quadro)
  clock?: (t: number) => number;  // clock: relógio das camadas (o plano do laço congela no quadro 0)
  desf?: (t: number) => number }; // desf: multiplica o desfoque de profundidade (0 = tudo nítido, como a foto do portal; 1 = normal)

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
  if (L.seq) return L.seq(t);
  let s = L.src;
  for (const [at, src] of L.swap ?? []) if (t >= at) s = src;
  return s;
};

// Onde a camada cai na tela (centro, altura) com a câmera em cam; null = atrás da câmera. Usado também por confere.ts.
export const naTela = (L: Layer, t: number, cam: Key) => {
  const [, cx, cy, cz] = cam;
  const m = L.mv?.(t) ?? {};
  const d = L.d, dist = d - cz;
  if (dist < 0.25) return null;
  const s = F / dist;
  const wx = ((L.x + (m.dx ?? 0)) * d) / F, wy = ((L.y + (m.dy ?? 0)) * d) / F;
  const { W2, H2 } = FRAME;
  let sx = W2 + (wx - cx) * s, sy = H2 + (wy - cy) * s;
  let h = ((L.h * d) / F) * s * (m.s ?? 1), k = 1;
  if (L.cover) { // amplia a partir do centro do quadro o mínimo para cobrir tudo (cenário estreito numa panorâmica)
    const w = h * L.cover, Lx = sx - w / 2, Rx = sx + w / 2, Ty = sy - h / 2, By = sy + h / 2;
    k = Math.max(1, Lx > 0 ? W2 / (W2 - Lx) : 1, Rx < 2 * W2 ? W2 / (Rx - W2) : 1, Ty > 0 ? H2 / (H2 - Ty) : 1, By < 2 * H2 ? H2 / (By - H2) : 1);
    sx = W2 + (sx - W2) * k; sy = H2 + (sy - H2) * k; h *= k;
  }
  return { sx, sy, h, dist, m, k };
};

const LayerView: React.FC<{ L: Layer; t: number; cam: Key; focus: number; seed: number; dk?: number }> = ({ L, t, cam, focus, seed, dk = 1 }) => {
  if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t > L.to)) return null;
  const p = naTela(L, t, cam);
  if (!p) return null;
  const { sx, sy, h, dist, m } = p;
  const { W2, H2 } = FRAME;
  const cz = cam[3];
  // fora do quadro não desenha: no mergulho de um portal, camadas que já saíram ficavam ampliadas ≈ 12× e um quadro levava
  // 297 s (capv4 do Ecos, 09/12). Círculo que contém a camada girada com folga de 60% do meio-quadro menor.
  const bw = L.html ? (L.w ?? L.h) * (h / L.h) : h * (L.cover ?? L.fatia?.a ?? 4), bcy = L.base ? sy - h / 2 : sy, R = Math.hypot(bw, h) / 2 + 0.6 * Math.min(W2, H2);
  if (sx + R < 0 || sx - R > 2 * W2 || bcy + R < 0 || bcy - R > 2 * H2) return null;
  const blur = L.sharp ? 0 : dk * Math.min(BLUR_MAX, Math.abs(1 / dist - 1 / Math.max(0.3, focus - cz)) * BLUR_K);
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
  if (L.seq && !src) return null;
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
const entra = (A: Atmos | undefined, t: number) => (A?.de === undefined ? 1 : Math.max(0, Math.min(1, (t - A.de) / 0.6)));

// impacto: k = 1 na batida, cai pela metade a cada ≈ 0,12 s; f = tempo desde a batida mais recente
export const impacto = (hits: number[] | undefined, t: number) => {
  let k = 0, f = 1e9;
  // ecs3: o impacto some de vez em 0,7 s (janela suave de 0,45 a 0,7 s): no motor do Ponzi a cauda exponencial deixava o
  // quadro ≈ 0,5% maior no corte de um mergulho logo depois de um impacto
  for (const h of hits ?? []) if (t >= h) { k = Math.max(k, Math.exp(-(t - h) / 0.17) * Math.max(0, Math.min(1, (0.7 - (t - h)) / 0.25))); f = Math.min(f, t - h); }
  return { k, f };
};

// poeira: pontinhos de luz em três profundidades; viram camadas, então a câmera dá paralaxe de verdade. Espalhada pelo
// quadro (no 16:9 era 2400 × 1500 de mundo; em pé, 1350 × 2670)
const poeira = (n: number, seed: number, o: number): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = [5, 8, 13][i % 3], r = 3 + r01(i, seed + 1) * 7, X = 2.5 * FRAME.W2, Y = 2.78 * FRAME.H2;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,210,.9), rgba(255,220,170,0) 70%)" }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, sharp: false,
    mv: (t) => ({ dx: Math.sin(t * 0.4 + i) * 40, dy: -((t * 18 + i * 37) % 300) + 150, o: o * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i))) }) } as Layer;
});

// raios de luz: no quadro em pé as faixas ficam mais largas (fração da largura × √(altura/largura)) para não virarem fios
const Raios: React.FC<{ R: NonNullable<Atmos["raios"]>; t: number; o: number }> = ({ R, t, o }) => {
  const g = Math.sqrt(Math.max(1, FRAME.H2 / FRAME.W2));
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none", opacity: o * (R.forca ?? 0.5) * (0.85 + 0.15 * Math.sin(t * 1.3)) }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: `${R.x * 100 + (i - 2) * 7 * g + Math.sin(t * 0.5 + i) * 1.5}%`, top: "-20%", width: `${(5 + r01(i, 7) * 9) * g}%`, height: "150%",
          transform: `rotate(${R.ang}deg)`, transformOrigin: "50% 0%", filter: "blur(18px)",
          background: `linear-gradient(${R.cor ?? "rgba(255,226,170,.55)"}, rgba(255,226,170,0) 85%)` }} />
      ))}
    </AbsoluteFill>
  );
};

// linhas de velocidade radiais (sorteio fixo por batida) que somem em ≈ 0,3 s; desenhadas no tamanho do quadro (o viewBox
// fixo em 16:9 deixava, em pé, as pontas de cima e de baixo sem linha)
const Linhas: React.FC<{ k: number; seed: number }> = ({ k, seed }) => {
  const { W2, H2 } = FRAME, R = Math.hypot(W2, H2) * 1.3;
  return (
    <svg viewBox={`${-W2} ${-H2} ${2 * W2} ${2 * H2}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: Math.min(1, k * 1.4) }}>
      {Array.from({ length: 46 }, (_, i) => {
        const a = (i / 46) * Math.PI * 2 + r01(i, seed) * 0.12, r0 = 380 + r01(i, seed + 1) * 260, w = 3 + r01(i, seed + 2) * 9;
        return <path key={i} d={`M ${Math.cos(a - 0.012 * w / 4) * r0} ${Math.sin(a - 0.012 * w / 4) * r0} L ${Math.cos(a) * R} ${Math.sin(a) * R} L ${Math.cos(a + 0.012 * w / 4) * r0} ${Math.sin(a + 0.012 * w / 4) * r0} Z`}
          fill="rgba(255,255,255,.9)" />;
      })}
    </svg>
  );
};

export const ShotView: React.FC<{ S: Shot; t: number }> = ({ S, t }) => {
  const cam = camAt(S.cam, t);
  const ao = entra(S.atmos, t);
  const extra = S.atmos?.poeira && ao > 0 ? poeira(S.atmos.poeira, S.atmos.seed ?? Math.round(S.a * 10), ao) : [];
  const ordered = [...S.layers, ...extra].sort((p, q) => q.d - p.d);
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const lt = S.clock ? S.clock(t) : t;
  const { k, f } = impacto(S.hits, t);
  // ecs4: exatamente 2 quadros invertidos por batida, contados em quadros inteiros (com segundos, batida em quadro exato
  // — 6,4 · 14,3 · 18,6 · 27,0 — dava 3 quadros por arredondamento); só nas batidas de S.flash (mínimo 2 s entre flashes)
  const q = Math.round(t * FPS);
  const flash = (S.flash ?? S.hits ?? []).some((h) => { const q0 = Math.ceil(h * FPS - 1e-6); return q >= q0 && q < q0 + 2; }) ? " grayscale(1) contrast(1000%) invert(1)" : "";
  const sx = ruido(t, 1) * 22 * k, sy = ruido(t, 7) * 22 * k;
  // soco de zoom: 1,15× na batida e volta a 1. No motor do Ponzi o «+0,03» valia enquanto k > 0, ou seja, até o fim do
  // plano: depois de um impacto o plano inteiro ficava 3% maior, e o corte para o portal pulava 3% (o mergulho acerta a
  // altura do portal sem esse zoom). Aqui os 3% somem com o impacto.
  const soco = 1 + 0.12 * k + 0.03 * Math.min(1, k / 0.1);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) rotate(${cam[4] ?? 0}deg) scale(${cover(cam[4] ?? 0) * soco})`,
        filter: ((S.tone ?? "") + flash) || undefined }}>
        {ordered.map((L, i) => <LayerView key={i} L={L} t={lt} cam={cam} focus={focus} seed={i} dk={S.desf ? S.desf(t) : 1} />)}
      </AbsoluteFill>
      {S.atmos?.raios && ao > 0 ? <Raios R={S.atmos.raios} t={t} o={ao} /> : null}
      {S.linhas !== false && k > 0.05 && f < 0.4 ? <Linhas k={k} seed={Math.round((t - f) * 30)} /> : null}
    </AbsoluteFill>
  );
};

// a varredura: uma linha de luz inclinada passa pelo quadro e deixa a outra época atrás dela
const Varre: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => {
  if (p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), W = 2 * FRAME.W2, H = 2 * FRAME.H2, k = 150, x = -k - 30 + e * (W + 2 * k + 60);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `polygon(0px 0px, ${x + k}px 0px, ${x - k}px ${H}px, 0px ${H}px)` }}>{children}</AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={x + k} y1={0} x2={x - k} y2={H} stroke="rgba(255,236,190,.35)" strokeWidth={46} />
        <line x1={x + k} y1={0} x2={x - k} y2={H} stroke="#fff6df" strokeWidth={9} />
      </svg>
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
        const until = next ? next.a + (next.limpa ?? (next.fade ?? 0.27) / 2) : Infinity;
        if (t < S.a - (S.limpa ? 0 : fade / 2) || t > until) return null;
        if (S.limpa) return <Varre key={i} p={(t - S.a) / S.limpa}><ShotView S={S} t={t} /></Varre>;
        const o = i === 0 ? 1 : fade <= 0.001 ? (t >= S.a ? 1 : 0) : Math.min(1, Math.max(0, (t - (S.a - fade / 2)) / fade));
        return <AbsoluteFill key={i} style={{ opacity: o }}><ShotView S={S} t={t} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
    </AbsoluteFill>
  );
};

// Legenda palavra a palavra, centrada em `centro` (fração da altura; padrão 0,71 = meio da faixa 66–76%). Corpo `tam` px,
// encolhido para a palavra caber em 88% da largura (o português tem «contribuintes», «inconstitucional»). Desenhada por
// cima do filme: nenhum objeto a cobre.
type Word = { text: string; start: number; end: number };
export const Caption: React.FC<{ W: Word[]; centro?: (t: number) => number; tam?: number }> = ({ W, centro = () => 0.71, tam = 96 }) => {
  const t = useCurrentFrame() / FPS;
  let i = -1;
  for (let k = 0; k < W.length; k++) if (t >= W[k].start - 0.03) i = k;
  if (i < 0 || t > W[i].end + 0.5) return null;
  const k = Math.min(1, (t - W[i].start + 0.03) / 0.08);
  const txt = W[i].text.replace(/^"|[.,;:?!"…]+$/g, "").replace(/\.\.\.$/, ""); // ponytail: «trabalho:» na legenda parecia erro (crítico do filme v2)
  const fs = Math.min(tam, (2 * FRAME.W2 * 0.88) / (Math.max(1, txt.length) * 0.6));
  const cy = centro(t) * 2 * FRAME.H2;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: cy - 100, height: 200 }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: "#fff", WebkitTextStroke: `${Math.round(fs * 0.12)}px #000`, paintOrder: "stroke fill",
        whiteSpace: "nowrap", transform: `scale(${0.85 + 0.15 * k})` }}>
        {txt}
      </div>
    </AbsoluteFill>
  );
};
