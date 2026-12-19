// ECA1 · capítulo G do filme inteiro · T_G (755,7) → T_H (926,4) · falas 91–114 · «La calzada», o clímax. Montador G, 19/12/2026.
// Pedido: videos/ecos-camadas/longo-asteca/MONTADOR-2.md; entrega: MONTAGEM-g.md. Nenhuma letra na tela: só os contadores
// «1» (dourado, o que faltava), «4» (cinza, os mortos de Olea) e «60» (dourado, os levados vivos), quando a voz os diz.
// A calçada volta com a geometria e os ângulos de filme-a.tsx (Cortés, o jovem e os capitães na cortadura, garoa): o mesmo
// quadro 0 (as mãos no braço) em «Yo le agarré un brazo», os rostos, o plano aberto; agora entendidos.
// Impactos: «tuyo» (¡Es tuyo!), «palmo», «Olea», «Yáotl». Silêncio em «Un palmo.»: câmera parada, só a chuva se mexe.
// Costura F → G: abre em cen-orilla-noche, câmera em [0,0,0], ninguém visível por 0,3 s. G → H: mergulho na água onde Cortés
// estava, num portal com cen-mercado-vacio que enche o quadro em T_H − U.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BGP, DIM, F, K, clamp, mergulho, outC } from "../kit";
import { H, PX, Pg, Wp, asp, lin, nitido, pt, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { CINZA, OURO, T_G, T_H, U } from "./tempos";

type V2 = [number, number];
// profundidades das fatias (prof/<cen>-prof.json); templo-noche usa as do dia (a edição deslocou pouco: as fatias se fundem)
const DS: Record<string, number[]> = {
  "calzada-ancha": [40, 40, 16.28, 8.34, 6.0],
  "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
  "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0],
  "orilla-noche": [40, 40, 26.67, 16.0, 6.0],
  "templo-dia": [40, 40, 23.19, 11.59, 6.0],
  "templo-noche": [40, 40, 23.19, 11.59, 6.0],
};
const cen = (n: string) => BGP(`prof/cen-${n}`, DS[n]);
// bordas das fatias [cima, direita, baixo, esquerda] (bordas.json + as dos cenários novos do bloco 4, mesma conta do fatias.py)
const BD: Record<string, number[]> = { ...(BORDAS as Record<string, number[]>),
  "cen-orilla-noche-p0": [1.0, 1.0, 1.0, 1.0],
  "cen-orilla-noche-p1": [1.0, 0.575, 0.0, 0.521],
  "cen-orilla-noche-p2": [0.0, 0.219, 0.0, 0.198],
  "cen-orilla-noche-p3": [0.0, 0.382, 0.0, 0.353],
  "cen-orilla-noche-p4": [0.0, 0.191, 1.0, 0.21],
  "cen-templo-dia-p0": [1.0, 1.0, 1.0, 1.0],
  "cen-templo-dia-p1": [1.0, 0.546, 0.0, 0.711],
  "cen-templo-dia-p2": [0.0, 0.212, 0.0, 0.256],
  "cen-templo-dia-p3": [0.0, 0.291, 0.0, 0.181],
  "cen-templo-dia-p4": [0.0, 0.155, 1.0, 0.453],
  "cen-templo-noche-p0": [1.0, 1.0, 1.0, 1.0],
  "cen-templo-noche-p1": [1.0, 0.546, 0.0, 0.762],
  "cen-templo-noche-p2": [0.0, 0.213, 0.0, 0.247],
  "cen-templo-noche-p3": [0.0, 0.289, 0.0, 0.177],
  "cen-templo-noche-p4": [0.0, 0.156, 1.0, 0.451] };
// câmera dentro do que as fatias cobrem (de filme-b.tsx); só nas chaves antes de `ate` (o mergulho final não é preso)
const lim = (n: string, x: number, y: number, z: number): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  DS[n].forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`cen-${n}-p${i}`] ?? [1, 1, 1, 1];
    const sx = 0.075 * 1400 * d, sy = 0.05 * 1400 * d, mx = 96 * (d - z), my = 54 * (d - z);
    if (b[3] > 0.02) xl = Math.max(xl, mx - sx + 4);
    if (b[1] > 0.02) xh = Math.min(xh, sx - mx - 4);
    if (b[0] > 0.02) yl = Math.max(yl, my - sy + 4);
    if (b[2] > 0.02) yh = Math.min(yh, sy - my - 4);
  });
  return [Math.max(xl, Math.min(xh, x)), Math.max(yl, Math.min(yh, y))];
};
const preso = (n: string, cam: Key[], ate = 1e9): Key[] => cam.map((c) => { if (c[0] >= ate) return c; const [x, y] = lim(n, c[1], c[2], c[3]); return [c[0], x, y, c[3], c[4], c[5]] as Key; });
const k = (t: number, [x, y]: V2, z: number, e?: Key[5], dx = 0, dy = 0): Key => K(t, [x + dx, y + dy], z, 0, e);
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png")); // só dentro de componente
const mid = (a: V2, b: V2, f = 0.5): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const SW = (l: [number, string][]): [number, string][] => l.map(([t, s]) => [t, /\.png$/.test(s) ? s : s + ".png"]);

// ---------- gente ----------
type Fp = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
const fig = (f: Fp, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(f.px, f.py, f.d);
  return Pg(f.src, x, y, f.d, (f.hp * PX * f.d) / F, { flip: f.flip, ...extra });
};
const ptF = (f: Fp, fx: number, fy: number): V2 => { const [x, y] = Wp(f.px, f.py, f.d); return pt(f.src, x, fx, fy, (f.hp * PX * f.d) / F, y, f.flip); };
const at = (f: Fp, px: number, src = f.src): Fp => ({ ...f, px, src });
const htmlP = (r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return H(r, x, y, d, (wp * PX * d) / F, (hp * PX * d) / F, extra);
};
// figura em HTML com troca própria: a caixa é a da base; cada variante com o seu tamanho em px (mesma escala), pé alinhado e o
// canto da base em `off[v]` dentro da variante (as três que saíram na caixa-união); filtro (noite, lembrança) e troca cruzada
const FigB: React.FC<{ w: number; h: number; base: string; troca: [number, string][]; off?: Record<string, number>; filt?: string; xf?: number; flip?: boolean }> =
  ({ w, h, base, troca, off = {}, filt, xf = 0, flip }) => {
    const NOW = useNow(), kk = h / DIM[base].h;
    let cur = base, prev = "", t0 = -99;
    for (const [t, s] of troca) if (NOW >= t) { prev = cur; cur = s; t0 = t; }
    const one = (s: string, o: number) => {
      const m = DIM[s.replace(/\.png$/, "")];
      return <Img key={s} src={img(s)} maxRetries={10} style={{ position: "absolute", left: -(off[s] ?? 0) * kk, top: h - m.h * kk, width: m.w * kk, height: m.h * kk,
        filter: filt, opacity: o }} />;
    };
    const p = xf > 0 ? clamp((NOW - t0) / xf) : 1;
    return (
      <div style={{ width: w, height: h, position: "relative", transform: flip ? "scaleX(-1)" : undefined }}>
        {p < 1 && prev ? one(prev, 1 - p) : null}
        {one(cur, p)}
      </div>
    );
  };
const figB = (f: Fp, troca: [number, string][], o: { off?: Record<string, number>; filt?: string; xf?: number } = {}, extra: Partial<Layer> = {}): Layer => {
  const hw = (f.hp * PX * f.d) / F, ww = hw * asp(f.src), [x, y] = Wp(f.px, f.py, f.d);
  return H((w, h) => <FigB w={w} h={h} base={f.src} troca={troca} off={o.off} filt={o.filt} xf={o.xf} flip={f.flip} />, x, y - hw / 2, f.d, ww, hw, { sharp: false, ...extra });
};
// ciclo de desenhos: troca a cada `per` s a partir de t0 (fase própria de cada um: nunca todos juntos)
const cad = (t0: number, t1: number, per: number, nomes: string[]): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), nomes[i % nomes.length]]);
  return out;
};
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => [...cad(t0, t1, per, [b, a]), [t1, a]];

// ---------- movimento ----------
const pul = (t: number, ts: number[], w = 0.1) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const bal = (kk: number, a = 0.9) => (t: number): Mv => ({ rot: a * Math.sin(t * (2.2 + kk * 0.37) + kk), s: 1 + 0.008 * Math.sin(t * (4.8 + kk * 0.5) + kk) });
const mvs = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce<Mv>((m, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: n.o ?? m.o };
}, {});
const vida = (kk: number, a = 0.8) => (t: number): Mv => ({ rot: a * Math.sin(t * 2.6 + kk), s: 1 + 0.008 * Math.sin(t * 5.2 + kk) });
// anda de x0 a x1 (px da pintura) entre t0 e t1, com o pulo e o balanço do passo
const passo = (t: number, t0: number, t1: number, x0: number, x1: number, d: number, amp = 6): Mv => {
  const mov = t > t0 && t < t1;
  return { dx: (x0 + (x1 - x0) * lin(t, t0, t1)) * PX, dy: mov ? -Math.abs(Math.sin(t * 7.5)) * amp : 0, rot: mov ? 1.6 * Math.sin(t * 7.5) : 0 };
};
// some na água: afunda e apaga entre t0 e t0 + 0,45
const afunda = (t0: number) => (t: number): Mv => { const p = lin(t, t0, t0 + 0.45); return { dy: 90 * p * p, o: 1 - p }; };
const ruido = (t: number, s: number) => Math.sin(t * 31.4 + s) * 0.6 + Math.sin(t * 13.1 + s * 2.1) * 0.4;
const treme = (env: (t: number) => number, A: number) => (L: Layer): Layer => {
  const m0 = L.mv, a0 = A * Math.min(2, 10 / L.d);
  return { ...L, mv: (t) => { const m = m0?.(t) ?? {}; const a = env(t) * a0; return { ...m, dx: (m.dx ?? 0) + a * ruido(t, 1), dy: (m.dy ?? 0) + a * 0.7 * ruido(t, 4) }; } };
};
// camada presa à tela (segue a câmera): chuva, clarão, luz de sonho
const tela = (cam: Key[], d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: render(2400, 1350), w: 2400, h: 1350, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});

// ---------- peças em HTML ----------
const Chuva: React.FC<{ w: number; h: number; n?: number; cor?: string }> = ({ w, h, n = 120, cor = "214,226,236" }) => {
  const NOW = useNow();
  const r = (i: number, j: number) => ((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {Array.from({ length: n }, (_, i) => {
        const len = 30 + r(i, 1) * 55, v = 1500 + r(i, 2) * 900, y = ((r(i, 4) * (h + 240) + NOW * v) % (h + 240)) - 120;
        const x = r(i, 3) * (w + 240) - 120 - y * 0.12;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.12} y2={y + len} stroke={`rgba(${cor},${0.22 + 0.25 * r(i, 6)})`} strokeWidth={1.5 + r(i, 5) * 1.5} strokeLinecap="round" />;
      })}
    </svg>
  );
};
const Clarao: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: "#fff", opacity: 0.5 * (1 - clamp((NOW - t0) / 0.18)) }} />;
};
// luz de sonho: bordas douradas e desfocadas, um respiro de luz
const Sonho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: `radial-gradient(ellipse at 50% 48%, rgba(255,220,140,0) 42%, rgba(255,205,110,${0.42 + 0.06 * Math.sin(NOW * 2.1)}) 78%, rgba(255,240,200,.75) 100%)` }} />;
};
// brilho da lua na água: pequenos traços de luz que nascem e somem no caminho da lua
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {Array.from({ length: 26 }, (_, i) => {
        const p = (NOW * (0.35 + (i % 5) * 0.06) + i * 0.173) % 1, y = ((i * 0.381) % 1) * h, x = w / 2 + Math.sin(i * 2.7) * w * 0.32 * (0.3 + y / h);
        return <ellipse key={i} cx={x} cy={y} rx={w * (0.03 + 0.03 * Math.sin(Math.PI * p))} ry={1.6} fill={`rgba(230,238,255,${0.55 * Math.sin(Math.PI * p)})`} />;
      })}
    </svg>
  );
};
// recorte cortado pela linha d'água (de filme-a.tsx): fração de cima visível, anel de onda em volta
const Agua: React.FC<{ w: number; h: number; src: string; frac: number; flip?: boolean; k: number; troca?: [number, string][] }> = ({ w, h, src: src0, frac, flip, k: kk, troca }) => {
  const NOW = useNow(), src = (troca ?? []).reduce((s, [t, nm]) => (NOW >= t ? nm : s), src0), ih = h / frac, m = `linear-gradient(to bottom, #000 0, #000 ${(frac - 0.035) * 100}%, transparent ${frac * 100}%)`;
  const onda = (NOW * 0.55 + kk * 0.37) % 1;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>
        <Img src={img(src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: ih, transform: flip ? "scaleX(-1)" : undefined, WebkitMaskImage: m, maskImage: m }} />
      </div>
      <div style={{ position: "absolute", left: w * (0.5 - 0.22 - 0.12 * onda), width: w * (0.44 + 0.24 * onda), top: h - w * (0.025 + 0.012 * onda), height: w * (0.05 + 0.024 * onda),
        borderRadius: "50%", border: `${Math.max(1.5, w * 0.006)}px solid rgba(205,220,230,${0.5 * (1 - onda)})` }} />
    </div>
  );
};
type Ag = { src: string; x: number; d: number; hw: number; f: number; flip?: boolean; troca?: [number, string][] };
const yAg = (d: number) => Wp(768, 640, d)[1]; // linha d'água da calçada (y 0,625 da pintura)
const ag = (src: string, d: number, hw: number, fx: number, fy: number, P: V2, flip = false): Ag => {
  const w = hw * asp(src);
  return { src, d, hw, flip, x: P[0] - ((flip ? 1 - fx : fx) - 0.5) * w, f: (yAg(d) - (P[1] - fy * hw)) / hw };
};
const ptA = (a: Ag, fx: number, fy: number): V2 => {
  const w = a.hw * asp(a.src), top = yAg(a.d) - a.hw * a.f;
  return [a.x - w / 2 + (a.flip ? 1 - fx : fx) * w, top + fy * a.hw];
};
const aguaL = (a: Ag, kk: number, extra: Partial<Layer> = {}): Layer => {
  const w = a.hw * asp(a.src), hv = a.hw * a.f;
  return H((W, Hh) => <Agua w={W} h={Hh} src={a.src} frac={a.f} flip={a.flip} k={kk} troca={a.troca} />, a.x, yAg(a.d) - hv / 2, a.d, w, hv, { sharp: false, ...extra });
};
// a água da cortadura por trás de todos; anéis da chuva; `vazio` = o anel grande onde Cortés estava
const Lago: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)",
      background: "linear-gradient(rgba(70,88,98,0) 0, #46545d 1.2%, #34424b 10%, #222c33 60%)" }}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const p = (NOW * 0.4 + i * 0.137) % 1, x = ((i * 0.618) % 1) * 0.8 + 0.1, y = 0.01 + ((i * 0.37) % 1) * 0.06;
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, width: w * 0.04 * (0.4 + p), height: h * 0.006 * (0.4 + p),
          transform: "translate(-50%,-50%)", borderRadius: "50%", border: "2px solid rgba(200,215,225,.35)", opacity: 1 - p }} />;
      })}
    </div>
  );
};
const Anel: React.FC<{ w: number; h: number; t0: number; per?: number }> = ({ w, h, t0, per = 1.1 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  return (
    <svg width={w} height={h} viewBox="-50 -10 100 20">
      {[0, 1, 2].map((i) => {
        const p = ((NOW - t0) / per + i / 3) % 1;
        return <ellipse key={i} cx={0} cy={0} rx={6 + 40 * p} ry={1.2 + 7 * p} fill="none" stroke={`rgba(210,222,232,${0.7 * (1 - p)})`} strokeWidth={1.2} />;
      })}
    </svg>
  );
};
// respingo de quem cai na água
const Respingo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = (NOW - t0) / 0.6;
  if (p < 0 || p > 1) return null;
  return (
    <svg width={w} height={h} viewBox="-50 -60 100 70">
      {Array.from({ length: 9 }, (_, i) => {
        const a = -Math.PI / 2 + (i - 4) * 0.28, r = 50 * p;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r + 60 * p * p} r={2.4 * (1 - p)} fill="rgba(220,232,240,.85)" />;
      })}
      <ellipse cx={0} cy={4} rx={10 + 30 * p} ry={2 + 5 * p} fill="none" stroke={`rgba(220,232,240,${0.8 * (1 - p)})`} strokeWidth={1.5} />
    </svg>
  );
};
// contador (cor é texto): disco escuro com aro e algarismo; `fraco` = o que falta, aceso pela metade e pulsando
const Num: React.FC<{ w: number; h: number; a: number; txt: string; cor?: string; sai?: number; fraco?: number }> = ({ w, h, a, txt, cor = OURO, sai, fraco }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const o0 = sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.25);
  const o = fraco !== undefined && NOW >= fraco ? o0 * (0.42 + 0.18 * Math.sin((NOW - fraco) * 7)) : o0;
  const kk = 1 + 0.5 * (1 - outC((NOW - a) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.25}px ${cor === OURO ? "rgba(255,190,60,.85)" : "rgba(0,0,0,.6)"}`, display: "flex", alignItems: "center",
      justifyContent: "center", transform: `scale(${kk})`, opacity: o }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * (txt.length > 1 ? 0.56 : 0.74), lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
// número preso à tela (sx, sy em px do quadro), por cima de tudo
const numTela = (cam: Key[], txt: string, cor: string, a: number, sx: number, sy: number, S: number, o: { sai?: number; fraco?: number } = {}): Layer =>
  tela(cam, 3.0, (w, h) => (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: (w - 1920) / 2 + sx - S / 2, top: (h - 1080) / 2 + sy - S / 2 }}>
        <Num w={S} h={S} a={a} txt={txt} cor={cor} sai={o.sai} fraco={o.fraco} />
      </div>
    </div>
  ), { from: a, to: o.sai === undefined ? undefined : o.sai + 0.3 });
// portal: a pintura do cenário seguinte numa elipse que se abre até virar o quadro inteiro (como a poça de filme-b.tsx)
const Portal: React.FC<{ w: number; h: number; src: string; t0: number; t1: number; rx: number; ry: number }> = ({ w, h, src, t0, t1, rx, ry }) => {
  const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6), RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 4}% ${RY + 6}% at 50% 50%)`, background: "rgba(200,214,224,.55)", opacity: 1 - g }} />
      <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)` }}>
        <Img src={img(src)} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
      </div>
    </div>
  );
};
const portalP = (src: string, px: number, py: number, d: number, hp: number, t0: number, t1: number, rx = 40, ry = 22): Layer => {
  const [x, y] = Wp(px, py, d);
  return { html: <Portal w={hp * 1.5} h={hp} src={src} t0={t0} t1={t1} rx={rx} ry={ry} />, w: hp * 1.5, h: hp, x: (x * F) / d, y: (y * F) / d, d, sharp: true, from: t0 };
};
// folha debaixo da pena do frei (de filme-a.tsx): só ondas de tinta, nenhuma letra, deitada na mesa
const Folha: React.FC<{ w: number; h: number; ritmo: (t: number) => number }> = ({ w, h, ritmo }) => {
  const NOW = useNow(), p = ritmo(NOW);
  return (
    <svg width={w} height={h} viewBox="0 0 100 60" style={{ overflow: "visible" }}>
      <defs><filter id="sombraFolhaG" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <polygon points="15,31 87,29 99,59 1,60" fill="rgba(30,18,8,.55)" filter="url(#sombraFolhaG)" />
      <polygon points="14,28 86,26 98,56 2,57" fill="#efe6d2" stroke="rgba(90,70,50,.35)" strokeWidth={0.8} />
      <g transform="translate(0,26) scale(1,0.55)">
        {[0, 1, 2, 3, 4].map((i) => {
          const f = clamp(p * 5 - i), y = 10 + i * 10;
          return <path key={i} d={`M ${14 - i * 1.5} ${y} q 4 -3 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0`} fill="none" stroke="#2b1d12" strokeWidth={1.3}
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - f} strokeLinecap="round" />;
        })}
      </g>
    </svg>
  );
};
const Recorte: React.FC<{ w: number; h: number; src: string; y0: number }> = ({ w, h, src, y0 }) => (
  <Img src={img(src)} maxRetries={10} style={{ width: w, height: h, display: "block", clipPath: `inset(${y0 * 100}% 0 0 0)` }} />
);
const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
// filtros: noite de lua (gente pintada de dia dentro da pintura noturna) e lembrança
const NOITE = "url(#noiteG)";
const NOITE_DEF: Layer = { html: <svg width={1} height={1} style={{ position: "absolute" }}><filter id="noiteG" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix"
  values="0.33 0.13 0.06 0 0  0.11 0.40 0.11 0 0  0.11 0.20 0.60 0 0.02  0 0 0 1 0" /></filter></svg>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const LEMBRA = "grayscale(1) contrast(1.12) brightness(1.04) sepia(0.12)";

const S: Shot[] = [];

// =====================================================================================================================
// A MARGEM À NOITE (o cerco): famintos na terra da margem (falas 91), a dupla de costas olhando o lago (92–96).
// Pintura 1536×1024: pedras em y 0,70–0,78, terra y 0,78–1,0 (fatia d 6,0); lago d 16; cidade com fogo (0,61; 0,30) d 26,7.
// =====================================================================================================================
const PAR: Fp = { src: "orilla-par", px: 800, py: 1004, d: 5.9, hp: 330 };
const HOM: Fp = { src: "cerco-hombre", px: 300, py: 1006, d: 5.9, hp: 300 };
const MUJ: Fp = { src: "cerco-mujer", px: 1236, py: 1010, d: 5.9, hp: 290 };
const YAO_F = ptF(PAR, 0.616, 0.214), TOC_F = ptF(PAR, 0.37, 0.213), GOLPE = ptF(PAR, 0.539, 0.363), PAR_C = ptF(PAR, 0.5, 0.45);
const HOM_F = ptF(HOM, 0.527, 0.25), MUJ_F = ptF(MUJ, 0.4, 0.35);
const CIDADE = Wp(938, 330, 26.67), LUA_AGUA = Wp(968, 600, 16.0);
// a dupla: quem fala troca, quem escuta troca defasado (nenhum desenho > 4 s em quadro)
const PAR_T = SW([[763.6, "orilla-golpe-2"], [767.0, "orilla-par-2"], [769.9, "orilla-par-4"], [771.0, "orilla-par"], [774.85, "orilla-par-3"],
  [776.1, "orilla-par-2"], [779.9, "orilla-par-4"], [782.9, "orilla-par-3"], [784.85, "orilla-golpe"], [785.5, "orilla-golpe-2"], [787.25, "orilla-par"],
  [788.6, "orilla-golpe-2"], [791.3, "orilla-par-2"], [793.9, "orilla-golpe-2"]]);
const orilla = (cam: Key[], o: { nit?: boolean; cerco?: boolean; par?: boolean; tone?: string } = {}): Layer[] => [
  NOITE_DEF,
  ...(o.nit ? nitido(cen("orilla-noche")) : cen("orilla-noche")),
  htmlP((w, h) => <Brilho w={w} h={h} />, 968, 590, 15.95, 300, 260, { sharp: false }),
  ...(o.cerco ? [
    // os dois entram com o foco já neles, em 757,4 (o crítico viu «fantasmas» borrados enquanto o foco estava no lago)
    figB(HOM, SW([[0, "cerco-hombre"], [757.3, "cerco-hombre-2"], [758.5, "cerco-hombre"], [759.85, "cerco-hombre-2"], [761.55, "cerco-hombre"], [763.0, "cerco-hombre-2"]]), { filt: o.tone ?? NOITE },
      { from: 757.4, mv: mvs(vida(1), (t) => ({ o: lin(t, 757.4, 757.8), dy: -6 * pul(t, [757.3, 759.85], 0.15), rot: -2 * pul(t, [757.3, 759.85], 0.15) })) }),
    figB(MUJ, SW([[0, "cerco-mujer"], [758.4, "cerco-mujer-2"], [760.3, "cerco-mujer"], [762.25, "cerco-mujer-2"]]), { filt: o.tone ?? NOITE },
      { from: 757.4, mv: mvs(vida(2), (t) => ({ o: lin(t, 757.5, 757.9), dy: 5 * Math.max(0, Math.sin(t * 3.1)) })) }),
  ] : []),
  ...(o.par ? [figB(PAR, PAR_T, { filt: NOITE }, { mv: mvs(vida(3, 0.35), (t) => ({ dx: 10 * pul(t, [784.85], 0.12) })) })] : []),
];

// G1 · T_G → 763,6 · fala 91 «Nos cerraron el agua y la comida. Comimos lagartijas. Comimos tierra de adobe.»: o lago fechado à
// noite (câmera parada 0,3 s, ninguém), desce à terra da margem: o homem de cócoras morde a lagartixa («lagartijas»), a
// mulher raspa o adobe e leva a terra à boca («tierra de adobe»); a câmera sobe para a cidade com fogo («La noche…»).
{
  const cam: Key[] = [
    [T_G - U, 0, 0, 0, 0], [T_G + 0.3, 0, 0, 0, 0, "l"],
    k(757.9, mid(LUA_AGUA, HOM_F, 0.55), 1.3, "io"),
    k(758.9, HOM_F, 3.1, "io", 20, 10),
    k(760.6, HOM_F, 3.25, "l", 26, 12),
    k(761.5, MUJ_F, 3.0, "io", -20, 0),
    k(762.9, MUJ_F, 3.15, "l", -24, 2),
    k(763.6, mid(MUJ_F, CIDADE, 0.45), 2.0, "i"),
  ];
  const camP = preso("orilla-noche", cam);
  S.push({ a: T_G, b: 763.6, fade: 0, focus: (t) => (t < 757.6 ? 16 : 5.9), cam: camP, layers: orilla(camP, { nit: true, cerco: true }) });
}
// G2 · 763,6 → 777,5 · falas 92–93: «La noche antes de la pelea grande» a cidade com fogo do outro lado; desce à dupla sentada
// de costas («Yáotl se sentó junto a mí»); «Estuvo callado mucho rato» a câmera também espera; «me dijo:» o perfil de Yáotl;
// «El de Huexotzinco. El primero.» segura nele; «Era tuyo.» Tochtli vira o rosto (empurrão no rosto dele, sem impacto de anime);
// «Yo llegué después.» Yáotl baixa a cabeça.
{
  const cam: Key[] = [
    k(763.6, mid(MUJ_F, CIDADE, 0.45), 2.0),
    k(764.9, CIDADE, 3.4, "o"),
    k(765.6, CIDADE, 3.55, "l"),
    k(767.1, PAR_C, 1.9, "io", 0, -20),
    k(769.9, PAR_C, 2.2, "l", 6, -22),
    k(771.2, YAO_F, 3.7, "io", 30, 30),
    k(774.4, YAO_F, 3.9, "l", 34, 32),
    k(775.15, TOC_F, 4.45, "o", -10, 30),
    k(775.75, TOC_F, 4.5, "l", -10, 30),
    k(776.6, mid(TOC_F, YAO_F), 3.5, "io", 0, 40),
    k(777.5, mid(TOC_F, YAO_F), 3.6, "l", 0, 42),
  ];
  const camP = preso("orilla-noche", cam);
  S.push({ a: 763.6, b: 777.5, fade: 0, focus: (t) => (t < 766.4 ? 26 : 5.9), cam: camP, layers: orilla(camP, { par: true }) });
}

// =====================================================================================================================
// O COLÉGIO DE SANTA CRUZ (1561): mesma sala, posições e trocas de filme-a.tsx. O tinteiro agora é a peça obj-tinteiro, na
// profundidade da mesa, com o pé na linha dela (marca 9).
// =====================================================================================================================
const VIE: Fp = { src: "viejo-habla", px: 461, py: 819, d: 9.0, hp: 375 };
const FRA: Fp = { src: "sahagun-escribe", px: 822, py: 819, d: 9.0, hp: 360 };
const ESC: Fp = { src: "escriba", px: 1106, py: 812, d: 9.05, hp: 345 };
const VF = ptF(VIE, 0.573, 0.16), FF = ptF(FRA, 0.399, 0.135), EF = ptF(ESC, 0.454, 0.192);
const MAO_P = ptF({ ...VIE, src: "viejo-palmo" }, 0.6, 0.42); // a mão estendida medindo o palmo
const PENA = ptF(FRA, 0.14, 0.2), DOIS = mid(VF, FF);
const pisoColegio = (): Layer => ({ html: <Recorte w={2100} h={1400} src="prof/cen-colegio-1561-p4.png" y0={0.8} />, w: 2100, h: 1400, x: 0, y: 0, d: DS["colegio-1561"][4] });
// a pena: escreve, para em «Escriba despacio» e no palmo
const ritmo = (t: number) => (t < 842.3 ? 0.8 : t < 877.2 ? 0 : 0.2);
const escreve = (amp: number) => (t: number): Mv => ({ rot: amp * ritmo(t) * Math.sin(t * (9 + 6 * ritmo(t))), dy: -amp * ritmo(t) * Math.abs(Math.sin(t * 11)) });
const tinta = () => 0.35;
const FRA_G = SW([[777.5, "sahagun-escribe-4"], [778.7, "sahagun-escribe-3"], [796.6, "sahagun-escribe"], [797.7, "sahagun-escribe-2"], [828.0, "sahagun-escribe-3"],
  [829.1, "sahagun-escribe-4"], [838.1, "sahagun-escribe-2"], [840.3, "sahagun-escribe"], [842.3, "sahagun-escribe-4"], [877.3, "sahagun-escribe-4"], [879.4, "sahagun-escribe-2"]]);
const ESC_G = SW([[777.5, "escriba-2"], [779.0, "escriba"], [796.6, "escriba-3"], [798.0, "escriba"], [828.0, "escriba-4"], [838.1, "escriba"], [839.6, "escriba-3"],
  [841.2, "escriba"], [842.6, "escriba-4"], [877.3, "escriba-2"], [879.9, "escriba-4"]]);
// o mesmo tinteiro do capítulo A (sombra de contato firme), para a sala não mudar de tinteiro entre as voltas a 1561
// tinteiro de barro em cima do pintado; em `gota` a tinta recebe uma gota (anel e respingo)
const Tinteiro: React.FC<{ w: number; h: number; gota: number }> = ({ w, h, gota }) => {
  const NOW = useNow(), p = clamp((NOW - gota) / 0.8), s = clamp((NOW - gota) / 0.35);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -w * 0.18, right: -w * 0.26, bottom: -h * 0.09, height: h * 0.24, borderRadius: "50%",
        background: "radial-gradient(ellipse at 45% 45%, rgba(14,7,3,0.82), rgba(14,7,3,0.35) 45%, rgba(14,7,3,0) 72%)" }} />
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, top: h * 0.26, bottom: 0, borderRadius: `${w * 0.16}px ${w * 0.16}px ${w * 0.32}px ${w * 0.32}px`,
        background: "linear-gradient(90deg, #160e09, #5a3d28 30%, #3a2717 62%, #110a06)", boxShadow: `0 ${h * 0.04}px ${h * 0.06}px rgba(0,0,0,.5)` }} />
      <div style={{ position: "absolute", left: w * 0.12, right: w * 0.12, top: h * 0.14, height: h * 0.26, borderRadius: "50%", background: "#4b3422", border: `${w * 0.035}px solid #6b4c33` }} />
      <div style={{ position: "absolute", left: w * 0.2, right: w * 0.2, top: h * 0.18, height: h * 0.17, borderRadius: "50%", background: "radial-gradient(ellipse at 38% 40%, #39414c, #06080b 68%)" }} />
      {NOW >= gota && p < 1 ? <div style={{ position: "absolute", left: "50%", top: h * 0.265, width: w * 0.62 * p, height: h * 0.17 * p, transform: "translate(-50%,-50%)",
        borderRadius: "50%", border: `${Math.max(1, w * 0.02)}px solid rgba(210,218,226,${0.85 * (1 - p)})` }} /> : null}
      {NOW >= gota && s < 1 ? <div style={{ position: "absolute", left: "50%", top: h * (0.26 - 0.3 * Math.sin(Math.PI * s)), width: w * 0.07, height: w * 0.07, transform: "translate(-50%,-50%)",
        borderRadius: "50%", background: "#0b0e12" }} /> : null}
    </div>
  );
};
const sala = (vie: Layer): Layer[] => [
  FONT,
  ...cen("colegio-1561").slice(0, 4),
  pisoColegio(),
  htmlP((w, h) => <Tinteiro w={w} h={h} gota={-9} />, 606, 538, 9.17, 40, 36), // o mesmo tinteiro das salas do A e do H
  htmlP((w, h) => <Folha w={w} h={h} ritmo={tinta} />, 722, 560, 9.168, 58, 28),
  fig(ESC, { life: 0.5, swap: ESC_G, mv: escreve(1.1) }),
  fig(FRA, { life: 0.4, swap: FRA_G, mv: escreve(1.3) }),
  vie,
];

// G3 · 777,5 → 779,6 · fala 94 «Tantos años.»: corte seco curto ao velho, que encolhe os ombros; o frei escuta.
S.push({ a: 777.5, b: 779.6, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 51 },
  cam: [k(777.5, mid(VF, FF, 0.25), 4.6, undefined, -20, 40), k(779.6, mid(VF, FF, 0.25), 4.85, "l", -26, 40)],
  layers: sala(fig(VIE, { life: 0.5, swap: SW([[0, "viejo-encoge"], [778.85, "viejo-habla"]]) })) });

// G4 · 779,6 → 796,6 · falas 94–96: de volta à margem, por cima dos ombros da dupla até o caminho da lua na água («mirando el
// agua»); «No le contesté.» Tochtli olha para ele; «Le di un golpe en el hombro» o soco (dois desenhos) e o tranco; «como él me
// había dado en el mercado» Yáotl vira o rosto; «Y nos quedamos callados» a câmera recua e espera; «El último día de junio,
// ellos quisieron llegar hasta el mercado de Tlatelolco» ela sobe por cima deles até a cidade com fogo.
{
  const cam: Key[] = [
    k(779.6, PAR_C, 2.6, undefined, 0, -70),
    k(780.5, PAR_C, 2.75, "l", 4, -80),
    k(781.6, LUA_AGUA, 3.2, "io", -40, 10),
    k(782.5, LUA_AGUA, 3.3, "l", -44, 10),
    k(783.3, TOC_F, 3.6, "io", 0, 40),
    k(784.25, mid(TOC_F, YAO_F), 3.75, "io", 0, 60),   // pousada 784,25–787,45: o soco inteiro (plano para a animação pontual)
    k(787.45, mid(TOC_F, YAO_F), 3.8, "l", 0, 60),
    k(788.0, YAO_F, 4.1, "io", 30, 30),
    k(789.4, PAR_C, 0.9, "io", 0, -60),
    k(791.6, PAR_C, 1.05, "l", 0, -64),
    k(793.6, mid(PAR_C, CIDADE, 0.6), 2.6, "io"),
    k(795.6, CIDADE, 4.6, "io"),
    k(796.6, CIDADE, 4.8, "l", 4, 0),
  ];
  const env = (t: number) => Math.exp(-Math.max(0, t - 784.9) / 0.15) * (t >= 784.9 ? 1 : 0);
  const camP = preso("orilla-noche", cam);
  S.push({ a: 779.6, b: 796.6, fade: 0, focus: (t) => (t < 780.9 ? 5.9 : t < 782.9 ? 16 : t < 792.5 ? 5.9 : 26),
    cam: camP, layers: orilla(camP, { par: true }).map(treme(env, 5)) });
}

// G5 · 796,6 → 798,4 · fala 96 «Mi mercado, padre.»: corte seco ao velho, que aponta para fora (o mercado lá fora).
S.push({ a: 796.6, b: 798.4, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 53 },
  cam: [k(796.6, VF, 5.6, undefined, 60, 50), k(798.4, VF, 5.8, "l", 66, 52)],
  layers: sala(fig(VIE, { life: 0.5, swap: SW([[0, "viejo-senala"], [797.85, "viejo-habla"]]) })) });

// =====================================================================================================================
// O MERCADO DE TLATELOLCO (de dia): Xóchitl oferecendo flores. Pintura: rua de terra no meio, bancas à esquerda, canal à direita.
// =====================================================================================================================
const XOC: Fp = { src: "xochitl-flores", px: 560, py: 862, d: 7.2, hp: 430 };
const TOR: Fp = { src: "mujer-tortillas", px: 1010, py: 735, d: 11.0, hp: 250 };
const XOC_F = ptF(XOC, 0.5, 0.2), CANAL: V2 = Wp(1372, 742, 8.5);
// G6 · 798,4 → 801,4 · «Donde ella vendía flores.»: Xóchitl oferece o maço e ri («flores»); a câmera vai ao canal da direita e
// mergulha na água → a calçada.
{
  const cam0: Key[] = preso("mercado-tlatelolco", [
    k(798.4, mid(XOC_F, CANAL, 0.3), 1.6, undefined, 0, 40),
    k(799.4, XOC_F, 2.6, "o", 30, 40),
    k(800.3, XOC_F, 2.7, "l", 32, 40),
  ]);
  const last = cam0[cam0.length - 1];
  const cam: Key[] = [...cam0, ...mergulho(800.45, 801.4 - U, [last[1], last[2]], last[3], CANAL, 8.5, 70, 14)];
  S.push({ a: 798.4, b: 801.4, fade: 0, focus: 7.2, atmos: { poeira: 10, seed: 55, raios: { x: 0.2, ang: 18, forca: 0.3 } }, cam,
    layers: [
      ...cen("mercado-tlatelolco"),
      fig(TOR, { life: 0, swap: SW([[799.0, "mujer-tortillas-2"], [800.2, "mujer-tortillas"]]), mv: vida(5) }),
      fig(XOC, { life: 0, swap: SW([[799.95, "xochitl-flores-2"]]), mv: vida(6) }),
      portalP("cen-calzada-ancha.jpg", 1372, 742, 8.5, 70, 800.5, 801.4 - U, 30, 18),
    ] });
}

// =====================================================================================================================
// A CALÇADA (1521), geometria de filme-a.tsx: Cortés na cortadura (cortes-agua), o jovem atrás do braço (tochtli-sujeta),
// capitães com água pelo peito. Gente de pé na pedra da frente: d 5,95 (a fatia da frente é 6,0), pé em y ≥ 0,74.
// =====================================================================================================================
const CORT: Ag = { src: "cortes-agua", x: 0, d: 10.7, hw: 300, f: 0.78 };
const AGARRE = ptA(CORT, 0.165, 0.6);
const TOCH: Ag = ag("tochtli-sujeta", 10.62, 330, 0.895, 0.51, AGARRE);
const C1: Ag = ag("capitan-1", 10.85, 520, 0.03, 0.33, ptA(CORT, 0.86, 0.57));
const C3: Ag = ag("capitan-3", 11.5, 500, 0.03, 0.36, ptA(CORT, 0.7, 0.47));
const C2: Ag = ag("capitan-2", 11.7, 520, 0.97, 0.33, ptA(CORT, 0.3, 0.47));
const CS: Ag = ag("capitan-sujeta", 12.4, 540, 0.5, 0.55, [470, 150], true);
const CH = ptA(CORT, 0.514, 0.374), TH = ptA(TOCH, 0.476, 0.325), ROSTOS = mid(CH, TH), BRACO1 = ptA(CORT, 0.86, 0.57);
const VAO = Wp(768, 612, 10.7);                                           // a água da cortadura, onde Cortés estava
// trocas de cada um na água (fase própria): Cortés com 3 caras; o jovem e os capitães em puxões alternados
CORT.troca = cad(811.9, 911.0, 0.85, ["cortes-agua", "cortes-agua-2", "cortes-agua-3"]).map(([t, s]) => [t, s + ".png"] as [number, string]);
TOCH.troca = [...alterna(817.0, 840.0, 0.62, "tochtli-sujeta.png", "tochtli-sujeta-2.png"), ...alterna(881.0, 916.0, 0.7, "tochtli-sujeta.png", "tochtli-sujeta-2.png")];
C1.troca = alterna(815.3, 900.0, 0.74, "capitan-1.png", "capitan-1-2.png");
C3.troca = alterna(815.7, 893.0, 0.88, "capitan-3.png", "capitan-3-2.png");
C2.troca = alterna(816.1, 893.0, 0.96, "capitan-2.png", "capitan-2-2.png");
CS.troca = alterna(816.5, 893.0, 1.2, "capitan-sujeta.png", "capitan-sujeta-2.png");
// entrada dos capitães («nos le echamos encima»): vêm de fora, com respingo
const entra = (t0: number, dx0: number) => (t: number): Mv => { const p = outC(lin(t, t0, t0 + 0.45)); return { dx: dx0 * (1 - p), dy: 30 * (1 - p), o: lin(t, t0, t0 + 0.15) }; };
type Calz = { cort?: boolean | { to?: number; mv?: (t: number) => Mv }; toch?: boolean | { from?: number; to?: number }; c1?: { from?: number; to?: number };
  c2?: { from?: number; to?: number }; c3?: { from?: number; to?: number }; cs?: { from?: number; to?: number }; extra?: Layer[]; tug?: number[]; chuvaAte?: number };
const calzada = (cam: Key[], o: Calz): Layer[] => {
  const tug = (t: number): Mv => ({ dx: -10 * pul(t, o.tug ?? []) });
  const cortO = typeof o.cort === "object" ? o.cort : {};
  const tochO = typeof o.toch === "object" ? o.toch : {};
  return [
    FONT,
    ...nitido(cen("calzada-ancha")),
    H((w, h) => <Lago w={w} h={h} />, 0, yAg(12.6) - 6 + 450, 12.6, 1560, 900),
    ...(o.cs ? [aguaL(CS, 1, { from: o.cs.from, to: o.cs.to, mv: mvs(bal(1, 0.7), o.cs.from ? entra(o.cs.from, 300) : () => ({}), o.cs.to ? afunda(o.cs.to - 0.45) : () => ({})) })] : []),
    ...(o.c2 ? [aguaL(C2, 2, { from: o.c2.from, to: o.c2.to, mv: mvs(bal(2, 0.8), o.c2.from ? entra(o.c2.from, -260) : () => ({}), o.c2.to ? afunda(o.c2.to - 0.45) : () => ({})) })] : []),
    ...(o.c3 ? [aguaL(C3, 3, { from: o.c3.from, to: o.c3.to, mv: mvs(bal(3, 0.8), o.c3.from ? entra(o.c3.from, 280) : () => ({}), o.c3.to ? afunda(o.c3.to - 0.45) : () => ({})) })] : []),
    ...(o.toch ? [aguaL(TOCH, 4, { sharp: true, from: tochO.from, to: tochO.to, mv: mvs(bal(4, 0.5), tug, tochO.from ? entra(tochO.from, -240) : () => ({})) })] : []),
    ...(o.c1 ? [aguaL(C1, 5, { from: o.c1.from, to: o.c1.to, mv: mvs(bal(5, 0.8), o.c1.from ? entra(o.c1.from, 320) : () => ({})) })] : []),
    ...(o.cort ? [aguaL(CORT, 6, { to: cortO.to, mv: mvs(bal(6, 0.6), tug, (t) => ({ rot: 1.8 * pul(t, o.tug ?? []) }), cortO.mv ?? (() => ({}))) })] : []),
    ...(o.extra ?? []),
    tela(cam, Math.max(...cam.map((c) => c[3])) > 5.2 ? 10.6 : 5.0, (w, h) => <Chuva w={w} h={h} />, { to: o.chuvaAte }),
  ];
};
const anel = (P: V2, d: number, t0: number, wp = 120): Layer => H((w, h) => <Anel w={w} h={h} t0={t0} />, P[0], P[1], d, wp, wp * 0.2, { from: t0 });
const resp = (P: V2, d: number, t0: number, wp = 110): Layer => H((w, h) => <Respingo w={w} h={h} t0={t0} />, P[0], P[1] - wp * 0.25, d, wp, wp * 0.7, { from: t0, to: t0 + 0.65 });
// gente na pedra da frente
const PE = 5.95;

// G7 · 801,4 → 811,9 · fala 97: abre na calçada vazia (câmera em [0,0,0], vinda do portal); desce à cortadura («un hueco de agua»);
// «y los dejamos pasar» o cão de guerra e um tlaxcalteca atravessam a pedra; «caímos por los dos lados» dois guerreiros saltam
// das canoas, um de cada lado.
{
  const PER: Fp = { src: "perro-alano", px: 0, py: 790, d: PE, hp: 230 };
  const TLX: Fp = { src: "tlax-1", px: 0, py: 800, d: PE, hp: 430 };
  const GL: Fp = { src: "guerrero-golpe", px: 230, py: 470, d: 13.0, hp: 230 };
  const GR: Fp = { src: "capitan-espada", px: 1330, py: 500, d: 13.0, hp: 240, flip: true };
  const salto = (t0: number, dir: number) => (t: number): Mv => { const p = lin(t, t0, t0 + 0.7); return { dx: dir * 260 * p, dy: -170 * Math.sin(Math.PI * p) + 60 * p * p, rot: dir * 14 * p }; };
  const cam: Key[] = [
    [801.4 - U, 0, 0, 0, 0], k(802.0, [0, 0], 0.4, "i"),
    k(803.3, VAO, 3.6, "io", 0, -30),
    k(804.2, VAO, 3.75, "l", 0, -32),
    k(805.2, Wp(420, 700, PE), 1.6, "io", 0, -60),
    k(807.4, Wp(900, 700, PE), 1.7, "l", 0, -60),
    k(808.6, Wp(1150, 700, PE), 1.65, "l", 0, -60),
    k(809.3, [0, -20], 0.6, "io"),
    k(811.9, [0, -24], 0.75, "l"),
  ];
  const camP = preso("calzada-ancha", cam);
  S.push({ a: 801.4, b: 811.9, fade: 0, focus: (t) => (t < 806 ? 10.7 : t < 809 ? PE : 12), cam: camP,
    layers: calzada(camP, { extra: [
      fig(PER, { life: 0, from: 804.3, to: 808.9, semPop: true, swap: alterna(804.3, 808.9, 0.3, "perro-alano.png", "perro-alano-2.png"), mv: (t) => passo(t, 804.3, 808.9, -120, 1560, PE, 4) }),
      fig(TLX, { life: 0, from: 804.5, to: 808.3, mv: (t) => passo(t, 804.5, 808.3, -260, 1500, PE, 8) }),
      fig(GL, { life: 0, from: 809.3, mv: mvs(vida(7), salto(809.45, 1)) }),
      fig(GR, { life: 0, from: 809.3, mv: mvs(vida(8), salto(809.65, -1)) }),
      resp(Wp(470, 560, 13.0), 13.0, 810.15, 150), resp(Wp(1080, 560, 13.0), 13.0, 810.35, 150),
    ] }) });
}

// G8 · 811,9 → 817,35 · falas 98–99: «Y él quedó en el agua.» o rosto de Cortés na água, sozinho (o ângulo de filme-a 9,95 s);
// «Cortés.» a câmera abre até ele sozinho na cortadura; «Seis o siete capitanes nos le echamos encima» os capitães entram um a
// um, com respingo, até a composição de abertura (o plano aberto de filme-a 8,15 s).
{
  const cam: Key[] = [
    k(811.9, CH, 7.4, undefined, 0, 40),
    k(812.9, CH, 7.55, "l", 4, 42),
    k(813.9, [70, 40], 5.6, "io"),
    k(814.9, [60, 40], 5.5, "l"),
    k(816.1, [-60, 40], 3.9, "io"),
    k(817.35, [-50, 44], 4.05, "l"),
  ];
  S.push({ a: 811.9, b: 817.35, fade: 0, focus: 10.7, cam,
    layers: calzada(cam, { cort: true, cs: { from: 816.5 }, c2: { from: 816.1 }, c3: { from: 815.7 }, toch: { from: 816.85 }, c1: { from: 815.3 },
      extra: [resp(ptA(CS, 0.5, 0.9), 12.4, 816.6), resp(ptA(C2, 0.4, 0.9), 11.7, 816.2), resp(ptA(C3, 0.4, 0.9), 11.5, 815.8), resp(ptA(C1, 0.4, 0.9), 10.85, 815.4),
        resp(ptA(TOCH, 0.6, 0.9), 10.62, 816.95)] }) });
}

// G9 · 817,35 → 818,75 · «Yo le agarré un brazo.»: o quadro 0 do filme (manos-brazo, mesmo ângulo de filme-a S0), agora entendido.
{
  const cam: Key[] = [[817.35, 0, 0, 0, 0], [818.75, 0, 14, 0.55, 0.4]];
  const TUGS = [817.95, 818.4];
  S.push({ a: 817.35, b: 818.75, fade: 0, focus: 10, cam, layers: [
    FONT,
    ...nitido(cen("calzada-ancha").slice(0, 3)),
    { src: "manos-brazo.png", x: 0, y: 150, h: 1120, d: 10, sharp: true, swap: SW([[817.95, "manos-brazo-2"], [818.45, "manos-brazo"]]),
      mv: (t: number) => ({ s: 1 + 0.03 * pul(t, TUGS), dx: -16 * pul(t, TUGS), rot: -0.8 * pul(t, TUGS), dy: 1.5 * Math.sin(t * 4.3) }) } as Layer,
    tela(cam, 9.4, (w, h) => <Chuva w={w} h={h} />),
  ] });
}

// G10 · 818,75 → 820,9 · «Otro, el otro brazo.»: o capitão que segura o outro braço; puxões.
{
  const cam: Key[] = [k(818.75, BRACO1, 7.3, undefined, -30, 10), k(819.6, BRACO1, 7.5, "o", -20, 12), k(820.9, BRACO1, 7.6, "l", -18, 12)];
  S.push({ a: 818.75, b: 820.9, fade: 0, focus: 10.8, cam,
    layers: calzada(cam, { cort: true, toch: true, c1: {}, c2: {}, c3: {}, cs: {}, tug: [819.45, 820.2] }) });
}

// G11 · 820,9 → 828,0 · «Yáotl le tenía agarrado el cuello de la armadura, y me gritó: ¡Conejo! ¡Es tuyo!»: plano médio dos dois na
// água (es-tuyo, cortado na cintura pela água); o puxão no colarinho em dois desenhos; o grito; impacto em «tuyo».
{
  const ET: Ag = { src: "es-tuyo", x: 10, d: 10.7, hw: 330, f: 0.93,
    troca: SW([[822.45, "es-tuyo-2"], [822.9, "es-tuyo"], [823.4, "es-tuyo-2"], [823.85, "es-tuyo"], [825.75, "es-tuyo-2"], [826.3, "es-tuyo"], [826.8, "es-tuyo-2"]]) };
  const YF = ptA(ET, 0.304, 0.221), MEIO = ptA(ET, 0.5, 0.4);
  const PUX = [822.45, 823.4, 825.75, 826.8];
  const cam: Key[] = [
    k(820.9, MEIO, 5.6, undefined, 0, 10),
    k(821.9, MEIO, 5.8, "l", -6, 10),
    k(822.6, YF, 6.7, "io", 20, 20),
    k(824.3, YF, 6.85, "l", 22, 20),
    k(825.2, MEIO, 6.2, "io"),
    k(826.8, YF, 7.2, "o", 10, 16),
    k(828.0, YF, 7.3, "l", 12, 16),
  ];
  S.push({ a: 820.9, b: 828.0, fade: 0, focus: 10.7, hits: [826.85], cam,
    layers: calzada(cam, { extra: [aguaL(ET, 7, { sharp: true, mv: (t) => ({ dx: -12 * pul(t, PUX), rot: -1.2 * pul(t, PUX) }) })] }) });
}

// G12 · 828,0 → 829,9 · fala 100 «¿Sabe lo que se siente?»: corte seco ao velho, inclinado para o frei.
S.push({ a: 828.0, b: 829.9, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 57 },
  cam: [k(828.0, DOIS, 4.2, undefined, 0, 40), k(829.9, DOIS, 4.45, "l", -8, 40)],
  layers: sala(fig(VIE, { life: 0.5, swap: SW([[0, "viejo-inclina"]]) })) });

// G13 · 829,9 → 838,1 · «Tener en las manos al hombre que todos quieren.» o rosto do jovem segurando (ângulo de filme-a 11,6 s);
// «al hombre que todos quieren» o plano aberto, todos puxando; «Con ese, no había jaguar en Tlatelolco que me alcanzara.» os dois
// rostos (ângulo de filme-a 12,85 s), a câmera chega devagar e segura.
{
  const cam: Key[] = [
    k(829.9, TH, 7.45, undefined, 0, 16),
    k(831.3, TH, 7.6, "l", 3, 18),
    k(832.3, [-60, 40], 3.9, "io"),
    k(833.6, [-50, 44], 4.05, "l"),
    k(835.0, ROSTOS, 7.6, "io", 0, 10),
    k(838.1, ROSTOS, 7.85, "l", 0, 10),
  ];
  S.push({ a: 829.9, b: 838.1, fade: 0, focus: 10.7, cam,
    layers: calzada(cam, { cort: true, toch: true, c1: {}, c2: {}, c3: {}, cs: {}, tug: [830.6, 832.6, 834.2] }) });
}

// G14 · 838,1 → 844,0 · fala 101 «Y aquí viene lo que nunca le he dicho a nadie. Escriba despacio.»: o velho se inclina, conta;
// em «Escriba despacio» a câmera vai à pena do frei, que para, e ao rosto dele.
S.push({ a: 838.1, b: 844.0, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 59 },
  cam: [
    k(838.1, mid(VF, FF, 0.35), 3.6, undefined, 0, 50),
    k(839.5, mid(VF, FF, 0.35), 3.75, "l", 6, 50),
    k(840.5, VF, 6.0, "io", 30, 20),
    k(841.7, VF, 6.15, "l", 32, 20),
    k(842.4, PENA, 6.9, "io", 6, 8),
    k(843.1, PENA, 7.0, "l", 6, 8),
    k(844.0, FF, 6.4, "io", -10, 14),
  ],
  layers: sala(fig(VIE, { life: 0.5, swap: SW([[0, "viejo-inclina"], [840.2, "viejo-habla"], [841.85, "viejo-senala"]]) })) });

// =====================================================================================================================
// A NAVALHA (navaja-palmo, cortado na cintura pela água): o jovem com a insígnia segura o braço de Cortés e ergue a navalha
// de obsidiana; navaja-detalle = o palmo legível, em tela cheia (opaco).
// =====================================================================================================================
const NAV: Ag = { src: "navaja-palmo", x: -20, d: 10.7, hw: 340, f: 0.94 };
const NAV_T = SW([[844.0, "navaja-palmo"], [846.55, "navaja-palmo-2"], [848.15, "navaja-palmo"], [863.9, "navaja-palmo-2"],
  ...cad(873.6, 877.3, 0.42, ["navaja-palmo", "navaja-palmo-2"])]);
NAV.troca = NAV_T;
const NAV_TF = ptA(NAV, 0.339, 0.323), NAV_MAO = ptA(NAV, 0.62, 0.42), NAV_LAM = ptA(NAV, 0.6, 0.33), NAV_C = ptA(NAV, 0.5, 0.45), NAV_OLHO = ptA(NAV, 0.35, 0.31);
const navaja = (cam: Key[], extra: Layer[] = [], puxa: number[] = []) => calzada(cam, { cs: {},
  extra: [aguaL(NAV, 8, { sharp: true, mv: (t) => ({ dx: -10 * pul(t, puxa), rot: -1 * pul(t, puxa) }) }), ...extra] });
const DETALHE = (src0: string, troca: [number, string][] = []): Layer => ({ src: src0, x: 0, y: 0, h: 1400, d: 10, cover: 1.5, sharp: true, swap: troca });
// o vão do palmo no detalhe (0,70; 0,43): mundo em d = 10
const VAO_P: V2 = [(0.7 * 1536 - 768) * PX, (0.43 * 1024 - 512) * PX];

// G15 · 844,0 → 850,6 · fala 102 «Yo tenía una mano libre. Y en esa mano, mi navaja de obsidiana.»: corte seco de volta à água;
// a mão livre; «navaja» a lâmina erguida; «A un palmo» a câmera chega ao vão.
{
  const cam: Key[] = [
    k(844.0, NAV_C, 5.0, undefined, 0, 0),
    k(845.0, NAV_C, 5.15, "l", -4, 0),
    k(845.9, NAV_MAO, 6.6, "io", 0, 10),
    k(847.6, NAV_MAO, 6.75, "l", 0, 10),
    k(848.35, NAV_LAM, 7.1, "o"),
    k(849.5, NAV_LAM, 7.2, "l", 2, 0),
    k(850.6, NAV_LAM, 7.6, "i", 6, 0),
  ];
  S.push({ a: 844.0, b: 850.6, fade: 0, focus: 10.7, cam, layers: navaja(cam, [], [846.55, 848.15]) });
}
// G16 · 850,6 → 854,5 · «A un palmo de su cuello.» (impacto em «palmo») corte para o detalhe: o punho, a navalha, um palmo de ar
// até a barba. «Un palmo.» silêncio: câmera parada, nada se mexe a não ser a chuva.
{
  const cam: Key[] = [[850.6, VAO_P[0] * 0.3, VAO_P[1] * 0.3, 0.9, 0], [854.5, VAO_P[0] * 0.3, VAO_P[1] * 0.3, 0.9, 0]];
  S.push({ a: 850.6, b: 854.5, fade: 0, focus: 10, hits: [850.88], cam, layers: [DETALHE("navaja-detalle.png"), tela(cam, 9.0, (w, h) => <Chuva w={w} h={h} n={150} />)] });
}
// G17 · 854,5 → 856,6 · «Pensé en la ciudad, en el hambre.»: duas lembranças sem cor, 1 s cada: a cidade com fogo do outro lado
// do lago; a mulher levando a terra à boca.
{
  const cam: Key[] = preso("orilla-noche", [k(854.5, CIDADE, 4.2, undefined, -20, 0), k(855.55, CIDADE, 4.6, "l", -10, 0)]);
  S.push({ a: 854.5, b: 855.55, fade: 0, focus: 26, tone: "grayscale(1) brightness(1.7) contrast(1.15) sepia(0.12)", cam, layers: orilla(cam, {}) });
  const cam2: Key[] = preso("orilla-noche", [k(855.55, MUJ_F, 3.6, undefined, -10, 10), k(856.6, MUJ_F, 3.85, "l", -14, 10)]);
  S.push({ a: 855.55, b: 856.6, fade: 0, focus: 5.9, tone: LEMBRA, cam: cam2, layers: [
    NOITE_DEF,
    ...cen("orilla-noche"),
    figB(MUJ, SW([[0, "cerco-mujer"], [855.9, "cerco-mujer-2"]]), { filt: NOITE }, { mv: vida(2) }),
  ] });
}
// G18 · 856,6 → 859,1 · «Y luego oí a Xóchitl, como aquel día en el mercado:»: o rosto do jovem, parado, escutando.
{
  const cam: Key[] = [k(856.6, NAV_TF, 7.0, undefined, 0, 20), k(859.1, NAV_TF, 7.25, "l", 0, 22)];
  S.push({ a: 856.6, b: 859.1, fade: 0, focus: 10.7, cam, layers: navaja(cam) });
}
// G19 · 859,1 → 861,5 · «Ya te falta menos»: a voz dela; Xóchitl no mercado, de cântaro no quadril, o dedo erguido; acena.
{
  const XC: Fp = { src: "xochitl-cantaro", px: 640, py: 866, d: 7.2, hp: 440 };
  const XF = ptF(XC, 0.6, 0.2);
  const cam: Key[] = preso("mercado-tlatelolco", [k(859.1, XF, 3.5, undefined, 20, 60), k(861.5, XF, 3.85, "l", 10, 56)]);
  S.push({ a: 859.1, b: 861.5, fade: 0.3, focus: 7.2, tone: "sepia(0.45) saturate(0.85) brightness(1.06) contrast(0.95)", atmos: { poeira: 12, seed: 61 }, cam,
    layers: [...cen("mercado-tlatelolco"), fig(XC, { life: 0, swap: SW([[860.55, "xochitl-cantaro-2"]]), mv: vida(9) }),
      tela(cam, 1.0, (w, h) => <Sonho w={w} h={h} />)] });
}
// G20 · 861,5 → 863,9 · fala 105 «Uno. Me faltaba uno.»: de volta ao detalhe (a gota cai da ponta da navalha); o «1» dourado acende
// EXATO em «Uno», no céu cinza acima do punho, longe da mão; em «faltaba uno» ele fica aceso pela metade, pulsando: o que falta.
{
  const cam: Key[] = [[861.5, VAO_P[0] * 0.3 - 40, VAO_P[1] * 0.3, 1.1, 0], [863.9, VAO_P[0] * 0.3 - 40, VAO_P[1] * 0.3, 1.1, 0]];
  S.push({ a: 861.5, b: 863.9, fade: 0, focus: 10, cam, layers: [
    FONT,
    DETALHE("navaja-detalle-2.png"),
    tela(cam, 9.0, (w, h) => <Chuva w={w} h={h} n={150} />),
    numTela(cam, "1", OURO, 862.38, 780, 170, 170, { fraco: 863.0 }),
  ] });
}
// G21 · 863,9 → 865,6 · o jovem aperta o cabo e o braço; a câmera mergulha no olho dele → o sonho.
{
  const cam: Key[] = [k(863.9, NAV_TF, 6.8, undefined, 0, 20), k(864.6, NAV_TF, 7.0, "l", 0, 20), ...mergulho(864.7, 865.6 - U, [NAV_TF[0], NAV_TF[1] + 20], 7.0, NAV_OLHO, 10.7, 110, 7)];
  S.push({ a: 863.9, b: 865.6, fade: 0, focus: 10.7, cam, layers: navaja(cam, [], [864.0]) });
}

// =====================================================================================================================
// O SONHO (o mercado de Tlatelolco em luz de sonho): ele de jaguar entrando devagar; a gente olhando para ele (plano subjetivo).
// =====================================================================================================================
const SONHO_T = "sepia(0.3) saturate(1.35) brightness(1.1) contrast(0.92)";
// G22 · 865,6 → 870,9 · fala 106 «Pensé en entrar al mercado con el traje de jaguar puesto. Despacito.»: dissolve do olho para o
// mercado; ele anda à direita, de jaguar, orgulhoso (dois passos alternados), e diminui o passo em «Despacito».
{
  const JAG: Fp = { src: "jaguar-anda", px: 0, py: 905, d: 7.0, hp: 480 };
  const jx = (t: number) => 260 + 330 * lin(t, 865.8, 869.6) + 90 * lin(t, 869.6, 870.9);
  const JF = (t: number): V2 => { const [x, y] = ptF(at(JAG, 0), 0.451, 0.3); return [x + (jx(t) * PX * JAG.d) / F, y]; };
  const cam: Key[] = [
    k(865.6, JF(865.6), 2.2, undefined, 120, 40),
    k(867.4, JF(867.4), 2.6, "l", 60, 40),
    k(869.4, JF(869.4), 3.0, "l", 30, 40),
    k(870.9, JF(870.9), 3.4, "o", 20, 30),
  ];
  S.push({ a: 865.6, b: 870.9, fade: 0.5, focus: 7.0, tone: SONHO_T, atmos: { poeira: 16, seed: 63, raios: { x: 0.25, ang: 15, forca: 0.45 } }, cam: preso("mercado-tlatelolco", cam),
    layers: [...cen("mercado-tlatelolco"),
      fig(at(JAG, 0), { life: 0, semPop: true, swap: [...alterna(865.8, 869.6, 0.5, "jaguar-anda.png", "jaguar-anda-2.png"), ...alterna(869.6, 870.9, 0.75, "jaguar-anda.png", "jaguar-anda-2.png")],
        mv: (t) => ({ dx: jx(t) * PX, dy: -Math.abs(Math.sin((t - 865.8) * (t < 869.6 ? 6.28 : 4.2))) * 6, rot: 1.2 * Math.sin((t - 865.8) * (t < 869.6 ? 6.28 : 4.2)) }) }),
      tela(cam, 1.0, (w, h) => <Sonho w={w} h={h} />)] });
}
// G23 · 870,9 → 873,6 · «Para que me vieran.»: a gente do mercado olhando para ele (para a câmera); Xóchitl sorri, a mão no peito.
{
  const MIR: Fp = { src: "sueno-miran", px: 800, py: 880, d: 7.0, hp: 440 };
  const MF = ptF(MIR, 0.465, 0.3);
  const cam: Key[] = preso("mercado-tlatelolco", [k(870.9, MF, 2.6, undefined, 0, 30), k(872.0, MF, 2.85, "o", 0, 30), k(873.6, MF, 2.95, "l", 0, 32)]);
  S.push({ a: 870.9, b: 873.6, fade: 0, focus: 7.0, tone: SONHO_T, atmos: { poeira: 16, seed: 65 }, cam,
    layers: [...cen("mercado-tlatelolco"), fig(MIR, { life: 0, swap: SW([[872.1, "sueno-miran-2"]]), mv: vida(10) }), tela(cam, 1.0, (w, h) => <Sonho w={w} h={h} />)] });
}
// G24 · 873,6 → 877,3 · fala 107 «Y lo agarré más fuerte. Para llevármelo vivo.»: corte seco do sonho para a água: o puxão
// (navaja-palmo ↔ navaja-palmo-2 no ritmo do gesto), Cortés trazido para perto.
{
  const PX7 = cad(873.6, 877.3, 0.42, ["a"]).map(([t]) => t);
  const cam: Key[] = [k(873.6, NAV_C, 5.6, undefined, 0, 0), k(874.3, NAV_C, 5.9, "o", -10, 0), k(875.5, NAV_TF, 6.4, "io", 20, 30), k(877.3, NAV_TF, 6.6, "l", 22, 30)];
  S.push({ a: 873.6, b: 877.3, fade: 0, focus: 10.7, cam, layers: navaja(cam, [], PX7) });
}
// G25 · 877,3 → 881,2 · fala 108 «Ese palmo. Todavía lo mido, con esta mano.»: o plano mais importante do capítulo. Corte seco a
// 1561: a câmera começa na mão do velho, estendida medindo um palmo no ar, e recua devagar até ele olhando para ela e o frei
// parado, olhando também. Segura.
S.push({ a: 877.3, b: 881.2, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 67, raios: { x: 0.1, ang: 16, forca: 0.25 } },
  cam: [k(877.3, mid(MAO_P, VF, 0.3), 6.0, undefined, 0, 0), k(878.4, mid(MAO_P, VF, 0.3), 5.95, "l", 0, 0), k(880.3, mid(MAO_P, VF, 0.5), 5.4, "io", 0, 20), k(881.2, mid(MAO_P, VF, 0.5), 5.35, "l", 0, 20)],
  layers: sala(fig({ ...VIE, src: "viejo-palmo" }, { life: 0.2, swap: [[878.9, "viejo-palmo-2.png"]], mv: (t) => ({ rot: 0.3 * Math.sin(t * 1.3) }) })) });

// =====================================================================================================================
// OLEA (falas 109–112): na pedra da frente, à esquerda; atrás, na água, os que seguram Cortés.
// =====================================================================================================================
const OLE: Fp = { src: "olea-golpe", px: 430, py: 836, d: PE, hp: 330 };
const OLE_F = ptF(OLE, 0.423, 0.27);
const OFF = { "olea-golpe-2.png": 0, "espanoles-tiran-2.png": 81 } as Record<string, number>;
// G26 · 881,2 → 890,5 · fala 109: «Entonces llegó uno de los suyos.» ele entra pela esquerda na pedra; «Olea» (impacto) a câmera
// chega a ele; «no venía a traer a nadie» ela passa para os que seguram Cortés vivo; «Venía a matar.» volta a ele, a espada sobe.
{
  const ox = (t: number) => -360 + 360 * lin(t, 881.3, 883.1);
  const cam: Key[] = [
    k(881.2, [-120, 30], 1.4, undefined),
    k(882.9, [-160, 30], 1.6, "l"),
    k(883.55, OLE_F, 3.7, "o", 30, 10),
    k(885.6, OLE_F, 3.85, "l", 34, 10),
    k(886.9, [-40, 20], 2.4, "io"),
    k(888.5, [-20, 22], 2.55, "l"),
    k(889.3, OLE_F, 3.4, "io", 20, -20),
    k(890.5, OLE_F, 3.55, "l", 22, -22),
  ];
  S.push({ a: 881.2, b: 890.5, fade: 0, focus: (t) => (t < 886.5 || t > 889 ? PE : 10.7), hits: [883.55], cam,
    layers: calzada(cam, { cort: true, toch: true, c1: {}, c2: {}, c3: {}, cs: {}, tug: [884.5, 886.0, 887.5], extra: [
      figB(OLE, [...alterna(881.3, 883.1, 0.45, "olea-golpe.png", "olea-golpe-2.png"), ...SW([[884.9, "olea-golpe-2"], [886.6, "olea-golpe"], [889.4, "olea-golpe-2"]])], { off: OFF },
        { mv: (t) => ({ ...passo(t, 881.3, 883.1, ox(881.3), ox(883.1), PE, 7), ...(t >= 883.1 ? { dx: 0, rot: 0.8 * Math.sin(t * 2.6) } : {}) }) }),
    ] }) });
}
// G27 · 890,5 → 894,95 · fala 110 «Mató a cuatro de los que lo teníamos agarrado.»: os golpes (dois desenhos), os capitães somem
// na água um a um com respingo; um cai na pedra; o «4» cinza em «cuatro», no céu, longe de todos; «Uno de ellos fue…»
{
  const CAE: Fp = { src: "capitan-cae", px: 1040, py: 846, d: PE, hp: 330 };
  const CAI: Fp = { src: "capitan-caido", px: 1010, py: 862, d: PE, hp: 150 };
  const cam: Key[] = [k(890.5, [-100, 60], 1.2, undefined), k(891.1, [-90, 60], 1.3, "l"), k(892.6, [-90, 60], 1.32, "l"), k(893.6, [20, 50], 2.0, "io"), k(894.95, [30, 50], 2.1, "l")];
  S.push({ a: 890.5, b: 894.95, fade: 0, focus: 8, cam,
    layers: [...calzada(cam, { cort: true, toch: true, c1: {}, c2: { to: 893.0 }, c3: { to: 890.95 }, cs: { to: 893.7 }, tug: [890.7], extra: [
      figB(OLE, SW([[0, "olea-golpe-2"], [890.7, "olea-golpe"], [892.7, "olea-golpe-2"], [893.4, "olea-golpe"]]), { off: OFF }, { mv: vida(11) }),
      fig(CAE, { life: 0, from: 890.5, to: 890.95, mv: (t) => ({ rot: -25 * lin(t, 890.5, 890.95), dy: 20 * lin(t, 890.5, 890.95) }) }),
      fig(CAI, { life: 0, from: 890.95, shadow: true }),
      resp(ptA(C3, 0.4, 0.92), 11.5, 890.5), resp(ptA(C2, 0.5, 0.92), 11.7, 892.55), resp(ptA(CS, 0.5, 0.92), 12.4, 893.25),
    ] }), numTela(cam, "4", CINZA, 891.15, 1500, 230, 170, { sai: 892.55 })] });
}
// G28 · 894,95 → 900,5 · «…Yáotl.» (impacto) corte para ele caído na pedra, o rosto para o chão, a manta de flores; «Cayó a mi
// lado» o jovem ajoelhado ao lado, a mão no ombro dele (troca cruzada); «con su manta de flores todavía puesta» a câmera desce
// às flores; ele fecha os olhos e baixa a cabeça. Sem sangue.
{
  const YC: Fp = { src: "yaotl-caido-mano", px: 760, py: 930, d: PE, hp: 350 };
  const YF = ptF(YC, 0.337, 0.25), FLOR = ptF(YC, 0.66, 0.78);
  const ME = mid(FLOR, YF, 0.4);
  const cam: Key[] = [k(894.95, FLOR, 3.0, undefined, -40, -30), k(895.85, FLOR, 3.1, "l", -40, -30), k(897.0, YF, 3.5, "io", 40, 60), k(898.0, ME, 3.3, "io", 0, 0),
    k(900.5, ME, 3.45, "l", 4, 0)];
  S.push({ a: 894.95, b: 900.5, fade: 0, focus: PE, hits: [894.95], cam,
    layers: calzada(cam, { extra: [
      figB(YC, SW([[0, "yaotl-caido"], [895.9, "yaotl-caido-mano"], [897.6, "yaotl-caido-mano-2"], [899.6, "yaotl-caido-mano"]]), { xf: 0.25 }, { mv: vida(12, 0.3) }),
    ] }) });
}
// G29 · 900,5 → 904,7 · fala 111 «Unos soldados sacaron a Cortés del agua jalándolo de los brazos»: dois espanhóis na pedra puxam
// (dois desenhos alternados), Cortés vem para perto deles; o jovem e o capitão ainda seguram.
{
  const ESP: Fp = { src: "espanoles-tiran", px: 560, py: 800, d: PE, hp: 330 };
  const EF2 = ptF(ESP, 0.6, 0.4);
  const cam: Key[] = [k(900.5, mid(EF2, CH, 0.4), 2.2, undefined, 0, 20), k(901.8, mid(EF2, CH, 0.4), 2.4, "l", 0, 20), k(903.1, CH, 6.3, "io", -40, 20), k(904.7, CH, 6.5, "l", -50, 20)];
  const PUXA = cad(900.9, 904.7, 0.46, ["a"]).map(([t]) => t);
  S.push({ a: 900.5, b: 904.7, fade: 0, focus: (t) => (t < 902.4 ? PE : 10.7), cam,
    layers: calzada(cam, { cort: { mv: (t) => ({ dx: -50 * lin(t, 901.0, 904.7) }) }, toch: true, c1: {}, tug: PUXA, extra: [
      figB(ESP, alterna(900.9, 904.7, 0.46, "espanoles-tiran.png", "espanoles-tiran-2.png"), { off: OFF }, { mv: vida(13, 0.3) }),
    ] }) });
}
// G30 · 904,7 → 906,7 · «y lo subieron a un caballo.»: o cavalo na pedra, Cortés montado; ele cai sobre o pescoço e o cavalo
// levanta a pata, saindo à direita.
{
  const CAB: Fp = { src: "cortes-caballo", px: 900, py: 860, d: PE, hp: 400 };
  const cam: Key[] = [k(904.7, ptF(CAB, 0.55, 0.4), 2.6, undefined, -40, 0), k(906.7, ptF(CAB, 0.55, 0.4), 2.8, "l", 60, 0)];
  S.push({ a: 904.7, b: 906.7, fade: 0, focus: PE, cam,
    layers: calzada(cam, { extra: [fig(CAB, { life: 0, swap: SW([[905.85, "cortes-caballo-huye"]]), mv: (t) => passo(t, 905.3, 906.7, 0, 200, PE, 5) })] }) });
}
// G31 · 906,7 → 911,5 · fala 112 «Olea también murió ahí. Él fue a matar, y lo mataron.»: Olea ferido, amparado por outro (um
// desenho só: 3,8 s); «y lo mataron» caído, a espada ao lado (troca cruzada).
{
  const OH: Fp = { src: "olea-herido", px: 620, py: 880, d: PE, hp: 430 };
  const OC: Fp = { src: "olea-caido", px: 650, py: 900, d: PE, hp: 170 };
  const cam: Key[] = [k(906.7, ptF(OH, 0.6, 0.3), 3.2, undefined, 0, 40), k(909.0, ptF(OH, 0.6, 0.3), 3.4, "l", 6, 44), k(910.7, ptF(OC, 0.4, 0.4), 3.3, "io"),
    k(911.5, ptF(OC, 0.4, 0.4), 3.4, "l", 4, 0)];
  S.push({ a: 906.7, b: 911.5, fade: 0, focus: PE, cam,
    layers: calzada(cam, { extra: [
      fig(OH, { life: 0, to: 910.8, mv: (t) => ({ ...vida(14, 0.6)(t), dy: 6 * Math.sin(t * 3.4), o: 1 - lin(t, 910.45, 910.8) }) }),
      fig(OC, { life: 0, from: 910.45, shadow: true, mv: (t) => ({ o: lin(t, 910.45, 910.8) }) }),
    ] }) });
}
// G32 · 911,5 → 915,4 · «Yo fui a llevármelo vivo, y se me fue.»: o jovem na água, as mãos fechadas no nada, onde estava o braço;
// ao longe, o cavalo indo embora pela calçada.
{
  const CABL: Fp = { src: "cortes-caballo-huye", px: 980, py: 462, d: 16.0, hp: 70 };
  const cam: Key[] = [k(911.5, TH, 7.2, undefined, 0, 16), k(912.9, TH, 7.35, "l", 2, 16), k(913.9, mid(TH, VAO, 0.5), 4.6, "io", 0, -20), k(915.4, mid(TH, VAO, 0.5), 4.4, "l", 0, -24)];
  S.push({ a: 911.5, b: 915.4, fade: 0, focus: 10.7, cam,
    layers: calzada(cam, { toch: true, extra: [anel(VAO, 10.7, 911.5, 160),
      fig(CABL, { life: 0, semPop: true, swap: alterna(911.5, 915.4, 0.3, "cortes-caballo-huye.png", "cortes-caballo.png"), mv: (t) => ({ dx: 160 * lin(t, 911.5, 915.4) }) })] }) });
}
// G33 · 915,4 → 918,95 · fala 113 «Ese día nos llevamos vivos a más de sesenta de ellos.»: guerreiros passam na pedra levando
// cativos (dois desenhos no passo) e param; o «60» dourado acende EXATO em «sesenta», no céu, acima de todos.
{
  const LL1: Fp = { src: "guerrero-lleva", px: 0, py: 850, d: PE, hp: 420 };
  const LL2: Fp = { src: "guerrero-lleva", px: 0, py: 800, d: 7.6, hp: 360 };
  const cam: Key[] = [k(915.4, [-80, 30], 1.4, undefined), k(917.6, [60, 30], 1.6, "l"), k(918.95, [70, 30], 1.65, "l")];
  S.push({ a: 915.4, b: 918.95, fade: 0, focus: PE, cam,
    layers: [...calzada(cam, { extra: [
      fig(LL1, { life: 0, semPop: true, swap: alterna(915.4, 917.8, 0.32, "guerrero-lleva.png", "guerrero-lleva-2.png"), mv: (t) => ({ ...passo(t, 915.4, 917.8, 120, 760, PE, 7), ...(t >= 917.8 ? { dx: 760 * PX, rot: 0.6 * Math.sin(t * 2.6) } : {}) }) }),
      fig(LL2, { life: 0, semPop: true, swap: alterna(915.55, 917.8, 0.36, "guerrero-lleva.png", "guerrero-lleva-2.png"), mv: (t) => ({ ...passo(t, 915.55, 917.8, -80, 420, 7.6, 6), ...(t >= 917.8 ? { dx: 420 * PX, rot: 0.6 * Math.sin(t * 2.6 + 1) } : {}) }) }),
    ] }), numTela(cam, "60", OURO, 917.95, 1500, 220, 190)] });
}
// G34 · 918,95 → 920,75 · «Diez días seguidos»: o templo do outro lado do lago; o céu passa de dia para noite e volta (as duas
// pinturas fundidas fatia a fatia), três vezes, a câmera chegando devagar.
{
  const noite = (t: number) => { const c = ((t - 918.95) / 0.6) % 1; return t < 919.1 ? 0 : 0.5 - 0.5 * Math.cos(2 * Math.PI * c); };
  const plano = (n: string, mv?: (t: number) => Mv): Layer => ({ src: `cen-${n}.jpg`, x: 0, y: 0, h: 1400, d: 10, cover: 1.5, sharp: true, mv });
  const PIR: V2 = [0, -40];
  const cam: Key[] = [k(918.95, PIR, 0.0, undefined, 0, 20), k(920.75, PIR, 1.4, "l", 0, 10)];
  S.push({ a: 918.95, b: 920.75, fade: 0, focus: 10, cam, layers: [plano("templo-dia"), { ...plano("templo-noche", (t) => ({ o: noite(t) })), d: 9.999 }] });
}
// G35 · 920,75 → 922,65 · «sonó el tambor del templo.»: à noite, o tocador ao lado do huehuetl, as mãos batendo no couro (dois
// desenhos no ritmo das batidas); o templo aceso ao fundo. Plano da cintura para cima.
{
  const TAM: Fp = { src: "tambor-templo", px: 1060, py: 1150, d: 5.9, hp: 600 };
  const TF = ptF(TAM, 0.55, 0.35);
  const BAT = cad(920.85, 922.65, 0.42, ["a"]).map(([t]) => t);
  const cam: Key[] = preso("templo-noche", [k(920.75, TF, 2.6, undefined, 0, 0), k(922.65, TF, 2.85, "l", -10, 0)]);
  S.push({ a: 920.75, b: 922.65, fade: 0, focus: 5.9, cam,
    layers: [...cen("templo-noche"), fig(TAM, { life: 0, semPop: true, swap: alterna(920.85, 922.65, 0.21, "tambor-templo.png", "tambor-templo-2.png"),
      mv: (t) => ({ dy: 4 * pul(t, BAT, 0.06) }) })] });
}
// G36 · 922,65 → T_H · fala 114 «Ninguno era el que yo quería.»: na pedra, o jovem com a insígnia, de pé, baixa a cabeça; a
// câmera vai à água vazia onde Cortés estava e mergulha nela → o mercado de Tlatelolco caído (capítulo H).
{
  const INS: Fp = { src: "rapaz-insignia", px: 380, py: 900, d: PE, hp: 470 };
  const IF = ptF(INS, 0.52, 0.25);
  const cam: Key[] = [
    k(922.65, IF, 3.4, undefined, 40, 30),
    k(924.2, IF, 3.55, "l", 44, 32),
    k(925.0, VAO, 5.2, "io", 0, -10),
    ...mergulho(925.2, T_H - U, [VAO[0], VAO[1] - 10], 5.4, VAO, 10.7, 60, 14),
  ];
  S.push({ a: 922.65, b: T_H, fade: 0, focus: (t) => (t < 924.4 ? PE : 10.7), cam,
    layers: calzada(cam, { chuvaAte: 925.95, extra: [
      fig(INS, { life: 0, swap: SW([[924.25, "rapaz-insignia-2"]]), mv: vida(15, 0.4) }),
      anel(VAO, 10.7, 922.65, 150),
      portalP("cen-mercado-vacio.jpg", 768, 612, 10.7, 60, 925.25, T_H - U, 34, 20),
    ] }) });
}

export const SHOTS_G: Shot[] = S;
