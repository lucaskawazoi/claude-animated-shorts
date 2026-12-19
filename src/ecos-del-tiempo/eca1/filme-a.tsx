// Capítulo A do ECA1 · 0 → T_B (55,9 s) · linhas 0–7 do roteiro: a calçada de 1521 (o jovem Tochtli segura Cortés na água)
// e o velho Martín/Tochtli contando ao frei Sahagún, em 1561. Entrega: videos/ecos-camadas/longo-asteca/MONTAGEM-a.md.
// Regras deste capítulo: nenhuma letra na tela (o filme vai ser dublado); o único número é o «3» dourado em «Tres.» (42,78);
// prova real (glifo do coelho, códice 64r) entra como papel na mesa, legível ≥ 1,5 s; impactos só em «jaguar», «Tres», «manos».
// Costura A → B: S8 mergulha num portal na nuca do velho com cen-mercado-tlatelolco (jpg, vazio) que enche o quadro em T_B − U.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BGP, F, K, clamp, mergulho, outC } from "../kit";
import { H, PX, Pg, Wp, asp, lin, nitido, pt, useNow } from "../camadas";
import { OURO, T_B, U, q } from "./tempos";

type V2 = [number, number];
const DS: Record<string, number[]> = {
  "calzada-ancha": [40, 40, 16.28, 8.34, 6.0],
  "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
  "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0],
};
const cen = (n: string) => BGP(`prof/cen-${n}`, DS[n]);
const k = (t: number, [x, y]: V2, z: number, e?: Key[5], dx = 0, dy = 0): Key => K(t, [x + dx, y + dy], z, 0, e);
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png")); // só dentro de componente
const mid = (a: V2, b: V2, f = 0.5): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

// figura de pé no ponto (px, py) da pintura, na fatia d; hp = altura em px da pintura
const figP = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d);
  return Pg(src, x, y, d, (hp * PX * d) / F, extra);
};
type Fp = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
const fig = (f: Fp, extra: Partial<Layer> = {}) => figP(f.src, f.px, f.py, f.d, f.hp, { flip: f.flip, ...extra });
// ponto (fx, fy) da imagem de quem está em fig(f)
const ptF = (f: Fp, fx: number, fy: number, src = f.src): V2 => { const [x, y] = Wp(f.px, f.py, f.d); return pt(src, x, fx, fy, (f.hp * PX * f.d) / F, y, f.flip); };
// HTML com centro no ponto (px, py) da pintura e tamanho (wp, hp) em px da pintura
const htmlP = (r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return H(r, x, y, d, (wp * PX * d) / F, (hp * PX * d) / F, extra);
};

// ---------- movimento ----------
const pul = (t: number, ts: number[], w = 0.1) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const bal = (kk: number, a = 0.9) => (t: number): Mv => ({ rot: a * Math.sin(t * (2.2 + kk * 0.37) + kk), s: 1 + 0.008 * Math.sin(t * (4.8 + kk * 0.5) + kk) });
const mvs = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce<Mv>((m, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: n.o ?? m.o };
}, {});
// tremor de câmera em todas as camadas (amplitude ∝ 1/d, com paralaxe)
const ruido = (t: number, s: number) => Math.sin(t * 31.4 + s) * 0.6 + Math.sin(t * 13.1 + s * 2.1) * 0.4;
const treme = (env: (t: number) => number, A: number) => (L: Layer): Layer => {
  const m0 = L.mv, a0 = A * Math.min(2, 10 / L.d);
  return { ...L, mv: (t) => { const m = m0?.(t) ?? {}; const a = env(t) * a0; return { ...m, dx: (m.dx ?? 0) + a * ruido(t, 1), dy: (m.dy ?? 0) + a * 0.7 * ruido(t, 4) }; } };
};
// camada presa à tela (segue a câmera, tamanho fixo de 2400×1350 px): chuva, clarão
const tela = (cam: Key[], d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: render(2400, 1350), w: 2400, h: 1350, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});

// ---------- peças em HTML ----------
const Chuva: React.FC<{ w: number; h: number; n?: number }> = ({ w, h, n = 120 }) => {
  const NOW = useNow();
  const r = (i: number, j: number) => ((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {Array.from({ length: n }, (_, i) => {
        const len = 30 + r(i, 1) * 55, v = 1500 + r(i, 2) * 900, y = ((r(i, 4) * (h + 240) + NOW * v) % (h + 240)) - 120;
        const x = r(i, 3) * (w + 240) - 120 - y * 0.12;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.12} y2={y + len} stroke={`rgba(214,226,236,${0.22 + 0.25 * r(i, 6)})`} strokeWidth={1.5 + r(i, 5) * 1.5} strokeLinecap="round" />;
      })}
    </svg>
  );
};
const Clarao: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: "#fff", opacity: 0.55 * (1 - clamp((NOW - t0) / 0.18)) }} />;
};
// recorte cortado pela linha d'água: mostra a fração de cima; o corpo some na água (máscara) e um anel de onda o cerca
const Agua: React.FC<{ w: number; h: number; src: string; frac: number; flip?: boolean; k: number; troca?: [number, string][] }> = ({ w, h, src: src0, frac, flip, k: kk, troca }) => {
  const NOW = useNow(), src = (troca ?? []).reduce((s, [at, nm]) => (NOW >= at ? nm : s), src0), ih = h / frac, m = `linear-gradient(to bottom, #000 0, #000 ${(frac - 0.035) * 100}%, transparent ${frac * 100}%)`;
  const onda = (NOW * 0.55 + kk * 0.37) % 1;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>
        <Img src={img(src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: ih, transform: flip ? "scaleX(-1)" : undefined,
          WebkitMaskImage: m, maskImage: m }} />
      </div>
      <div style={{ position: "absolute", left: w * (0.5 - 0.22 - 0.12 * onda), width: w * (0.44 + 0.24 * onda), top: h - w * (0.025 + 0.012 * onda), height: w * (0.05 + 0.024 * onda),
        borderRadius: "50%", border: `${Math.max(1.5, w * 0.006)}px solid rgba(205,220,230,${0.5 * (1 - onda)})` }} />
    </div>
  );
};
type Ag = { src: string; x: number; d: number; hw: number; f: number; flip?: boolean; troca?: [number, string][] };
const yAg = (d: number) => Wp(768, 640, d)[1]; // linha d'água (y 0,625 da pintura) na profundidade d
// põe o ponto (fx, fy) da imagem em P, com a linha d'água no lugar: calcula x e a fração visível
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
// os braços do jovem saindo do peito dele e as duas mãos fechadas no antebraço de Cortés (pele nua, punhos escuros como os do
// elenco); desenhado em coordenadas de mundo: segs = [ombro, cotovelo, punho]
const Bracos: React.FC<{ w: number; h: number; vb: [number, number, number, number]; segs: [V2, V2, V2][] }> = ({ w, h, vb, segs }) => (
  <svg width={w} height={h} viewBox={vb.join(" ")}>
    {segs.map(([a, b, c], i) => <polyline key={"o" + i} points={[a, b, c].map((p) => p.join(",")).join(" ")} fill="none" stroke="#2a1a10" strokeWidth={23} strokeLinecap="round" strokeLinejoin="round" />)}
    {segs.map(([a, b, c], i) => <polyline key={"p" + i} points={[a, b, c].map((p) => p.join(",")).join(" ")} fill="none" stroke="#b97a4e" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />)}
    {segs.map(([, , c], i) => (
      <g key={"f" + i}>
        <ellipse cx={c[0]} cy={c[1]} rx={15} ry={13.5} fill="#3a2316" stroke="#1a0f08" strokeWidth={2.6} />
        <path d={`M ${c[0] - 9} ${c[1] - 3} Q ${c[0] - 4.5} ${c[1] - 8} ${c[0]} ${c[1] - 3} Q ${c[0] + 4.5} ${c[1] - 8} ${c[0] + 9} ${c[1] - 3}`} fill="none" stroke="#1a0f08" strokeWidth={1.8} />
        <ellipse cx={c[0] - 4} cy={c[1] - 6} rx={5} ry={2.6} fill="rgba(255,235,210,.28)" />
      </g>
    ))}
  </svg>
);
const bracosL = (segs: [V2, V2, V2][], d: number, extra: Partial<Layer> = {}): Layer => {
  const xs = segs.flat().map((p) => p[0]), ys = segs.flat().map((p) => p[1]);
  const x0 = Math.min(...xs) - 24, x1 = Math.max(...xs) + 24, y0 = Math.min(...ys) - 24, y1 = Math.max(...ys) + 24;
  return H((w, h) => <Bracos w={w} h={h} vb={[x0, y0, x1 - x0, y1 - y0]} segs={segs} />, (x0 + x1) / 2, (y0 + y1) / 2, d, x1 - x0, y1 - y0, extra);
};
// a água da cortadura por trás de todos (cobre o vão entre a fatia da água e a pedra da frente quando a câmera chega perto)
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
// gota de chuva parada no ar entre os dois rostos (reflete o céu de chumbo); o mergulho entra nela
const Gota: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", position: "relative", overflow: "hidden",
    background: "radial-gradient(circle at 46% 62%, rgba(12,16,22,.78) 0%, rgba(26,36,46,.72) 50%, rgba(120,145,160,.8) 80%, rgba(225,238,246,.95) 95%)",
    boxShadow: `0 0 ${w * 0.15}px rgba(220,235,245,.5)` }}>
    <div style={{ position: "absolute", left: "30%", top: "58%", width: "40%", height: "14%", borderRadius: "50%", background: "rgba(190,210,225,.35)" }} />
    <div style={{ position: "absolute", left: "20%", top: "14%", width: "30%", height: "20%", borderRadius: "50%", background: "rgba(255,255,255,.8)", filter: `blur(${w * 0.025}px)` }} />
  </div>
);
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
// folha debaixo da pena do frei: traços de pena que crescem enquanto ele escreve (só ondas, nenhuma letra)
const Folha: React.FC<{ w: number; h: number; ritmo: (t: number) => number }> = ({ w, h, ritmo }) => {
  const NOW = useNow(), p = ritmo(NOW);
  return (
    // deitada na mesa (crítico de movimento, 19/12: em pé, o papel «flutuava» como o tinteiro): trapézio em perspectiva,
    // borda de longe mais curta, sombra de contato embaixo, linhas achatadas no mesmo plano
    <svg width={w} height={h} viewBox="0 0 100 60" style={{ overflow: "visible" }}>
      <defs><filter id="sombraFolha" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <polygon points="15,31 87,29 99,59 1,60" fill="rgba(30,18,8,.55)" filter="url(#sombraFolha)" />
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
// prova real como papel: creme, borda e sombra; troca de imagem na palavra (o coelho dá lugar ao jaguar)
const Papel: React.FC<{ w: number; h: number; troca: [number, string][]; a: number; sai?: number }> = ({ w, h, troca, a, sai }) => {
  const NOW = useNow(), e = outC(lin(NOW, a, a + 0.35)) * (sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.3));
  let s = troca[0][1];
  for (const [t, x] of troca) if (NOW >= t) s = x;
  const pad = w * 0.06;
  return (
    <div style={{ width: w, height: h, background: "#f4ecd9", boxShadow: `0 ${h * 0.05}px ${h * 0.1}px rgba(0,0,0,.45)`, position: "relative", opacity: e,
      transform: `translateX(${(1 - e) * w * 0.6}px) rotate(${-3 + (1 - e) * 8}deg)` }}>
      <Img src={img(`arquivo/${s}.jpg`)} maxRetries={10} style={{ position: "absolute", left: pad, top: pad, width: w - 2 * pad, height: h - 2 * pad, objectFit: "contain" }} />
    </div>
  );
};
// contador: disco escuro com aro e algarismo na mesma cor (dourado = levado vivo)
const Num: React.FC<{ w: number; h: number; a: number; txt: string; cor?: string; sai?: number }> = ({ w, h, a, txt, cor = OURO, sai }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const o = sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.25);
  const kk = 1 + 0.5 * (1 - outC((NOW - a) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.25}px rgba(255,190,60,.85)`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${kk})`, opacity: o }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
// portal na nuca: a pintura do mercado (vazia), redonda ao nascer e retangular quando enche o quadro
const PortalMercado: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), p = outC(lin(NOW, a, b)), lado = (1 - p) * ((w - h) / 2 / w) * 100, r = (1 - p) * h / 2;
  return (
    <div style={{ width: w, height: h, clipPath: `inset(0 ${lado}% 0 ${lado}% round ${r}px)` }}>
      <Img src={img("cen-mercado-tlatelolco.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
    </div>
  );
};
const Recorte: React.FC<{ w: number; h: number; src: string; y0: number }> = ({ w, h, src, y0 }) => (
  <Img src={img(src)} maxRetries={10} style={{ width: w, height: h, display: "block", clipPath: `inset(${y0 * 100}% 0 0 0)` }} />
);
// fatia da frente do colégio só com o piso e os pés dos bancos (y ≥ 0,80); mesma geometria do BGP (h 1400, centro em 0,0)
const pisoColegio = (): Layer => ({ html: <Recorte w={2100} h={1400} src="prof/cen-colegio-1561-p4.png" y0={0.8} />, w: 2100, h: 1400, x: 0, y: 0, d: DS["colegio-1561"][4] });
const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

const S: Shot[] = [];

// =====================================================================================================================
// A CALÇADA (1521): Cortés com água pelo peito na cortadura; o jovem Tochtli (rapaz-insignia) atrás do braço dele, as duas
// mãos fechadas na manga; capitães com água pelo peito segurando o outro braço e os ombros. Garoa.
// =====================================================================================================================
const CORT: Ag = { src: "cortes-agua", x: 0, d: 10.7, hw: 300, f: 0.78 };
const AGARRE = ptA(CORT, 0.165, 0.6);                                   // onde as mãos do jovem fecham no antebraço
// coordenador (Lucas, Ilha ECA1 10h37: «melhorar os movimentos… quando está segurando algo ou se mexendo»): duas poses alternadas
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
const PUXOES: [number, string][] = [[3.42, "tochtli-sujeta-2"], [3.95, "tochtli-sujeta"], [5.1, "tochtli-sujeta-2"], [5.6, "tochtli-sujeta"],
  [7.6, "tochtli-sujeta-2"], [8.1, "tochtli-sujeta"], [9.6, "tochtli-sujeta-2"], [10.15, "tochtli-sujeta"], [11.6, "tochtli-sujeta-2"], [12.2, "tochtli-sujeta"]];
const TOCH: Ag = { ...ag("tochtli-sujeta", 10.62, 330, 0.895, 0.51, AGARRE), troca: PUXOES }; // coordenador: pose do gerador no lugar dos braços por código
const MAOS_J: V2[] = [ptA(CORT, 0.075, 0.6), ptA(CORT, 0.165, 0.585)];
const cotovelo = (a: V2, b: V2): V2 => { const m = mid(a, b); return [m[0] - 4, m[1] + 16]; };
const OMBROS: V2[] = [ptA(TOCH, 0.31, 0.3), ptA(TOCH, 0.66, 0.31)];
const BRACOS: [V2, V2, V2][] = [0, 1].map((i) => [OMBROS[i], cotovelo(OMBROS[i], MAOS_J[i]), MAOS_J[i]]);
// coordenador (Lucas, Ilha ECA1 12h00, no 0:10: «gostaria que todo mundo tivesse se mexendo… mudando a expressão»):
// cada um na água troca de expressão no seu próprio tempo, defasado dos outros
CORT.troca = [[3.42, "cortes-agua-2"], [4.15, "cortes-agua"], [5.05, "cortes-agua-3"], [5.85, "cortes-agua-2"], [6.75, "cortes-agua"], [7.6, "cortes-agua-2"],
  [8.5, "cortes-agua-3"], [9.35, "cortes-agua"], [10.25, "cortes-agua-2"], [11.2, "cortes-agua-3"], [12.05, "cortes-agua"], [12.9, "cortes-agua-2"]];
const C1: Ag = { ...ag("capitan-1", 10.85, 520, 0.03, 0.33, ptA(CORT, 0.86, 0.57)), troca: alterna(3.55, 13.2, 0.74, "capitan-1", "capitan-1-2") };   // braço esquerdo de Cortés
const C3: Ag = { ...ag("capitan-3", 11.5, 500, 0.03, 0.36, ptA(CORT, 0.7, 0.47)), troca: alterna(3.9, 13.2, 0.88, "capitan-3", "capitan-3-2") };     // ombro
const C2: Ag = { ...ag("capitan-2", 11.7, 520, 0.97, 0.33, ptA(CORT, 0.3, 0.47)), troca: alterna(4.25, 13.2, 0.96, "capitan-2", "capitan-2-2") };     // o outro ombro, por trás do jovem
const CS: Ag = { ...ag("capitan-sujeta", 12.4, 540, 0.5, 0.55, [470, 150], true),
  troca: [[4.6, "capitan-sujeta-2"], [5.8, "capitan-sujeta"], [8.0, "capitan-sujeta-2"], [9.2, "capitan-sujeta"], [11.0, "capitan-sujeta-2"], [12.3, "capitan-sujeta"]] };
const CH = ptA(CORT, 0.514, 0.374), TH = ptA(TOCH, 0.476, 0.325);       // rostos
const ROSTOS = mid(CH, TH);
const GOTA: V2 = [ROSTOS[0] + 6, ROSTOS[1] + 34], GD = 10.5, GPX = 12;
const TUG = [2.64, 3.42];                                                 // puxões em «agarrado», «brazo»
const calzada = (cam: Key[], o: { tug?: boolean; gota?: boolean; chuvaAte?: number } = {}): Layer[] => {
  const tug = o.tug ? (t: number): Mv => ({ dx: -10 * pul(t, TUG) }) : () => ({});
  return [
    FONT,
    ...nitido(cen("calzada-ancha")),
    H((w, h) => <Lago w={w} h={h} />, 0, yAg(12.6) - 6 + 450, 12.6, 1560, 900),
    aguaL(CS, 1, { mv: bal(1, 0.7) }),
    aguaL(C2, 2, { mv: mvs(bal(2, 0.8), (t) => ({ dx: 6 * pul(t, TUG) })) }),
    aguaL(C3, 3, { mv: mvs(bal(3, 0.8), (t) => ({ dx: 7 * pul(t, TUG) })) }),
    aguaL(TOCH, 4, { sharp: true, mv: mvs(bal(4, 0.5), tug) }),
    aguaL(C1, 5, { mv: mvs(bal(5, 0.8), (t) => ({ dx: 9 * pul(t, TUG) })) }),
    aguaL(CORT, 6, { mv: mvs(bal(6, 0.6), tug, (t) => ({ rot: 1.8 * pul(t, TUG) })) }),
    tela(cam, 10.6, (w, h) => <Chuva w={w} h={h} />, { to: o.chuvaAte }),
    ...(o.gota ? [{ html: <Gota w={GPX} h={GPX} />, w: GPX, h: GPX, x: (GOTA[0] * F) / GD, y: (GOTA[1] * F) / GD, d: GD, sharp: true, from: 12.45,
      mv: (t: number) => ({ dy: -180 * Math.pow(1 - outC(lin(t, 12.45, 12.95)), 2) * (F / GD), s: 0.6 + 0.4 * outC(lin(t, 12.45, 12.95)) }) } as Layer] : []),
  ];
};

// S1 · 0 → 13,6 · linha 0: quadro 0 nas mãos do jovem fechadas no braço de Cortés; puxões em «agarrado»/«brazo»; pelo braço
// até o rosto de Cortés («capitán de los extranjeros»); abre até a cena inteira em «Cortés.»; volta ao rosto dele na água
// («agua»), sobe ao rosto do jovem («yo encima de él»), os dois rostos («Así de cerca») e mergulha na gota parada no ar.
const T1 = q(408); // 13,6 · «padre.»
const T0 = 3.1;     // corte seco no 2º puxão («brazo»): do detalhe das mãos para a calçada inteira
{ // S0 · 0 → 3,1 · quadro 0: as mãos do jovem fechadas no braçal de Cortés, na garoa (peça manos-brazo)
  const cam: Key[] = [[0, 0, 0, 0, 0], [T0, 0, 14, 0.55, 0.4]];
  S.push({ a: 0, b: T0, fade: 0, focus: 10, cam, layers: [
    FONT,
    ...nitido(cen("calzada-ancha").slice(0, 3)), // só as fatias do fundo: a pedra da frente cobria os pulsos
    // vida no quadro de abertura (conferência «vida em cena», 19/12): as mãos apertam de verdade em dois trancos, com troca
    // de desenho (dedos cravados, gotas saltando); é pose em camadas, não animação: o segundo zero continua desenho parado
    { src: "manos-brazo.png", x: 0, y: 150, h: 1120, d: 10, sharp: true,
      swap: [[0.95, "manos-brazo-2.png"], [1.6, "manos-brazo.png"], [2.64, "manos-brazo-2.png"]],
      mv: (t: number) => ({ s: 1 + 0.03 * pul(t, [0.95, ...TUG]), dx: -16 * pul(t, [0.95, ...TUG]), rot: -0.8 * pul(t, [0.95, ...TUG]),
        dy: 1.5 * Math.sin(t * 4.3) }) } as Layer,
    tela(cam, 9.4, (w, h) => <Chuva w={w} h={h} />),
  ] });
}
{
  const cam: Key[] = [
    k(0, AGARRE, 8.5, undefined, -30, -30),
    k(2.5, AGARRE, 8.62, "l", -24, -30),
    k(3.1, AGARRE, 8.85, "o", -22, -28),
    k(3.95, AGARRE, 8.9, "l", -16, -30),
    k(4.65, CH, 8.3, "io", 0, 8),
    k(5.85, CH, 8.45, "l", 4, 10),
    k(7.0, [70, 40], 5.6, "io"),
    k(8.15, [-60, 40], 3.9, "o"),   // plano aberto mais perto (crítico de movimento, 19/12: a 2,4 os cinco ficavam minúsculos ≈ 4 s)
    k(9.0, [-50, 44], 4.1, "l"),
    k(9.95, CH, 7.5, "io", 0, 40),
    k(10.95, CH, 7.7, "l", 4, 42),
    k(11.6, TH, 7.5, "io", 0, 16),
    k(12.2, TH, 7.65, "l", 3, 18),
    k(12.85, ROSTOS, 7.85, "io", 0, 10),
    ...mergulho(13.3, T1 - U, [ROSTOS[0], ROSTOS[1] + 10], 7.95, GOTA, GD, (GPX * 1400) / 2400, 8),
  ];
  S.push({ a: T0, b: T1, fade: 0, focus: (t) => (t < 13.3 ? 10.7 : GD), cam, layers: calzada(cam, { tug: true, gota: true }) });
}

// =====================================================================================================================
// O COLÉGIO DE SANTA CRUZ (1561): o velho (esq., ¾ à direita) a um palmo do frei (dir., ¾ à esquerda); o escriba ao lado.
// Todos na frente da mesa (d 9,0; a fatia da mesa é 9,17), pés no piso acima da fatia da frente (y ≤ 0,80).
// =====================================================================================================================
const VIE: Fp = { src: "viejo-habla", px: 461, py: 819, d: 9.0, hp: 375 };
const FRA: Fp = { src: "sahagun-escribe", px: 822, py: 819, d: 9.0, hp: 360 };
const ESC: Fp = { src: "escriba", px: 1106, py: 812, d: 9.05, hp: 345 };
const ESP: Fp = { src: "viejo-espalda", px: 461, py: 819, d: 9.0, hp: 480 };
const MAN: Fp = { src: "viejo-manos", px: 461, py: 819, d: 9.0, hp: 375 };
const NUC: Fp = { src: "viejo-nuca", px: 450, py: 819, d: 9.0, hp: 470 };
const VF = ptF(VIE, 0.573, 0.16), FF = ptF(FRA, 0.399, 0.135), EF = ptF(ESC, 0.454, 0.192);
const PENA = ptF(FRA, 0.14, 0.2), PENA_E = ptF(ESC, 0.1, 0.32);
// coordenador (Lucas, Ilha ECA1, 0:44: «a xícara em cima da mesa parece que tá voando no meio do nada»): na profundidade da mesa
const INK: [number, number] = [606, 538], PAP: [number, number] = [668, 540];
const INKW = Wp(INK[0], INK[1], 9.17), PAPW = Wp(PAP[0], PAP[1], 9.165);
const IGREJA = Wp(890, 400, 40);                                     // a igreja em obra, vista pelo arco
const DOIS = mid(VF, FF);
// ritmo da pena: 0 parado, 1 normal, 2 rápido («que usted escribe rápido»)
const ritmo = (t: number) => (t < 16.3 ? 1 : t < 18.4 ? 0 : t < 26.7 ? 0.8 : t < 30.2 ? 2 : t < 34.2 ? 0.7 : t < 37.2 ? 0 : t < 41.2 ? 0 : t < 46.9 ? 0.5 : 0.3);
const escreve = (amp: number) => (t: number): Mv => ({ rot: amp * ritmo(t) * Math.sin(t * (9 + 6 * ritmo(t))), dy: -amp * ritmo(t) * Math.abs(Math.sin(t * 11)) });
const tinta = (t: number) => { // quanto da folha já foi escrito (integral do ritmo, em folhas)
  let s = 0;
  for (let x = 13.6; x < t; x += 0.1) s += ritmo(x) * 0.1;
  return (s * 0.11) % 1.0001;
};
const FRA_TROCA: [number, string][] = [[14.4, "sahagun-escribe-3.png"], [16.9, "sahagun-escribe-2.png"], [18.6, "sahagun-escribe.png"],
  [22.6, "sahagun-escribe-3.png"], [24.0, "sahagun-escribe-2.png"], [49.3, "sahagun-escribe-4.png"], [52.2, "sahagun-escribe-2.png"]];
const ESC_TROCA: [number, string][] = [[15.2, "escriba-3.png"], [17.0, "escriba-2.png"], [19.0, "escriba.png"], [23.4, "escriba-3.png"], [26.6, "escriba.png"],
  [28.5, "escriba-4.png"], [30.0, "escriba.png"], [33.6, "escriba-2.png"], [35.2, "escriba.png"], [37.7, "escriba-3.png"], [41.0, "escriba.png"],
  [43.5, "escriba-2.png"], [45.5, "escriba.png"], [50.0, "escriba-4.png"], [51.5, "escriba.png"]];
type Sala = { vie?: Layer | null; fraTroca?: [number, string][]; papel?: { a: number; troca: [number, string][]; sai?: number }; extra?: Layer[]; gota?: number };
const sala = (o: Sala): Layer[] => [
  FONT,
  ...cen("colegio-1561").slice(0, 4),
  pisoColegio(),
  htmlP((w, h) => <Tinteiro w={w} h={h} gota={o.gota ?? -9} />, INK[0], INK[1], 9.17, 40, 36),
  htmlP((w, h) => <Folha w={w} h={h} ritmo={tinta} />, 722, 560, 9.168, 58, 28),
  ...(o.papel ? [htmlP((w, h) => <Papel w={w} h={h} troca={o.papel!.troca} a={o.papel!.a} sai={o.papel!.sai} />, PAP[0], PAP[1] - 44, 9.08, 104, 104, { from: o.papel.a, to: o.papel.sai === undefined ? undefined : o.papel.sai + 0.35 })] : []),
  fig(ESC, { life: 0.5, swap: ESC_TROCA, mv: escreve(1.1) }),
  fig(FRA, { life: 0.4, swap: o.fraTroca ?? FRA_TROCA, mv: escreve(1.3) }),
  ...(o.vie ? [o.vie] : []),
  ...(o.extra ?? []),
];

// S2 · 13,6 → 24,2 · linhas 0–2: a gota cai no tinteiro; a câmera sobe e revela o velho de frente para o frei, perto
// («Como estoy yo de usted»); «Y no lo maté»: o rosto do velho, a pena do frei para; «¿Que por qué?» o velho fala;
// «frailes» a câmera passa pelo frei.
const T_BOR = q(726); // 24,2 · «borrachos»
{
  S.push({ a: T1, b: T_BOR, fade: 0.33, focus: (t) => 6.0 + 3.0 * lin(t, 13.9, 14.7), atmos: { poeira: 12, seed: 4 },
    cam: [
      k(T1 - U, INKW, 7.45, undefined, 0, -4),
      k(14.25, INKW, 6.3, "o", 8, -18),
      k(15.4, DOIS, 2.2, "io", 0, 70),
      k(16.1, DOIS, 2.35, "l", -6, 72),
      k(16.8, VF, 6.4, "io", 22, 14),
      k(18.3, VF, 6.55, "l", 26, 16),
      k(19.35, mid(VF, FF, 0.42), 4.5, "io", 0, 40),
      k(21.4, mid(VF, FF, 0.42), 4.65, "l", 8, 42),
      k(22.35, VF, 5.2, "io", -150, 40),
      k(23.15, VF, 5.3, "l", -146, 40),
      k(23.85, FF, 6.0, "io", -16, 14),
      k(T_BOR, FF, 6.1, "l", -20, 14),
    ],
    layers: sala({ vie: fig(VIE, { life: 0.5, swap: [[18.4, "viejo-encoge.png"], [20.6, "viejo-habla.png"], [22.5, "viejo-inclina.png"]] }), gota: T1 + 0.02 }),
  });
}

// S3 · 24,2 → 25,6 · «los borrachos del mercado»: corte seco de 1,4 s para o bêbado cambaleando entre as bancas (graça discreta)
const T_VOLTA = q(768); // 25,6
{
  const BOR: Fp = { src: "borracho", px: 560, py: 1000, d: 5.7, hp: 540 };
  const BP = ptF(BOR, 0.45, 0.52);
  S.push({ a: T_BOR, b: T_VOLTA, fade: 0, focus: 5.7,
    cam: [k(T_BOR, BP, 1.6, undefined, 30, -30), k(T_VOLTA, BP, 1.9, "l", 10, -36)],
    layers: [
      ...cen("mercado-tlatelolco"),
      fig(BOR, { life: 0, shadow: true, mv: (t) => ({ rot: 4.5 * Math.sin((t - T_BOR) * 3.3), dx: 14 * Math.sin((t - T_BOR) * 1.65) }) }),
    ] });
}

// S4 · 25,6 → 39,94 · linhas 3–4: corte seco de volta a 1561 (outro ângulo); «Escriba mi nombre» o dedo do velho; «rápido» a pena
// do frei e a do escriba; «Martín» o velho; «el agua de ustedes» a câmera sobe à janela, à igreja em obra; «Tochtli» o glifo
// real do coelho entra na mesa (legível 34,7–36,6); «ríase» o frei ri; «Un conejo…» o velho ri de si; volta ao papel.
const T_JAG = 39.94;
{
  S.push({ a: T_VOLTA, b: T_JAG, fade: 0, focus: (t) => 9 + 29 * (lin(t, 31.0, 31.8) - lin(t, 33.6, 34.3)), atmos: { poeira: 12, seed: 6 },
    cam: [
      k(T_VOLTA, mid(FF, EF, 0.3), 3.2, undefined, -40, 70),
      k(26.5, mid(FF, EF, 0.3), 3.35, "l", -52, 70),
      k(27.2, VF, 5.8, "io", 40, 34),
      k(27.75, VF, 5.9, "l", 42, 34),
      k(28.35, PENA, 6.7, "io", 6, 8),
      k(28.95, PENA_E, 6.6, "io", 0, 6),
      k(29.45, PENA_E, 6.7, "l", -4, 6),
      k(30.1, mid(VF, FF, 0.3), 5.0, "io", 0, 50),
      k(30.95, mid(VF, FF, 0.3), 5.1, "l", 6, 50),
      k(32.1, IGREJA, 8.2, "io"),
      k(33.7, IGREJA, 8.4, "l", 10, 6),
      k(34.65, PAPW, 5.3, "io", -30, -30),
      k(36.6, PAPW, 5.45, "l", -30, -32),
      k(37.35, FF, 5.8, "io", -10, 14),
      k(37.95, FF, 5.9, "l", -12, 14),
      k(38.65, DOIS, 4.3, "io", 0, 40),
      k(39.25, DOIS, 4.4, "l", 0, 42),
      k(T_JAG, PAPW, 5.6, "io", -20, -34),
    ],
    layers: sala({
      vie: fig(VIE, { life: 0.5, swap: [[27.1, "viejo-senala.png"], [29.3, "viejo-habla.png"], [32.9, "viejo-inclina.png"], [35.8, "viejo-habla.png"], [38.4, "viejo-rie.png"]] }),
      fraTroca: [[26.2, "sahagun-escribe-3.png"], [28.6, "sahagun-escribe.png"], [32.5, "sahagun-escribe-2.png"], [35.0, "sahagun-escribe-3.png"], [37.25, "sahagun-rie.png"]],
      papel: { a: 34.3, troca: [[0, "glifo-tochtli"]] },
    }),
  });
}

// S5 · 39,94 → 46,9 · linhas 4–5: «jaguar» (impacto) o coelho dá lugar ao jaguar do códice no mesmo papel; a câmera recua e acha
// o velho de pé, DE COSTAS, com a insígnia («a la espalda»); «Tres.» (impacto) o «3» dourado acende à direita dele e o recorte
// real do códice (o de três cativos) entra à esquerda, longe do número; «esto» a câmera volta à insígnia.
const T_TRES = 42.78, T_MAN = q(1407); // 46,9
{
  const INS = ptF(ESP, 0.53, 0.32), TRES_C = Wp(440, 395, 9.0);
  S.push({ a: T_JAG, b: T_MAN, fade: 0, focus: 9.0, hits: [T_JAG, T_TRES], atmos: { poeira: 12, seed: 8 },
    cam: [
      k(T_JAG, PAPW, 5.6, undefined, -20, -34),
      k(41.35, PAPW, 5.75, "l", -20, -36),
      k(42.3, INS, 5.0, "io"),
      k(T_TRES, INS, 4.75, "o", 20, -10),
      k(43.35, TRES_C, 4.35, "o"),
      k(45.0, TRES_C, 4.5, "l", 6, 0),
      k(45.8, INS, 5.3, "io", 0, -30),
      k(T_MAN, INS, 5.45, "l", 4, -32),
    ],
    layers: sala({
      vie: fig(ESP, { life: 0 }),
      fraTroca: [[0, "sahagun-rie.png"], [41.2, "sahagun-escribe-2.png"], [43.4, "sahagun-escribe-4.png"]],
      papel: { a: -9, troca: [[0, "codice-64r-jaguar"]], sai: 41.7 },
      extra: [
        htmlP((w, h) => <Num w={w} h={h} a={T_TRES} txt="3" sai={45.25} />, 690, 318, 8.95, 96, 96, { from: T_TRES, to: 45.55 }),
        htmlP((w, h) => <Papel w={w} h={h} troca={[[0, "codice-64r-tres"]]} a={42.95} sai={45.25} />, 228, 405, 8.95, 112, 126, { from: 42.95, to: 45.6 }),
      ],
    }),
  });
}

// S6 · 46,9 → 48,36 · linha 6: «El cuarto lo tuve en las manos»: o velho sentado olha as mãos abertas; a câmera entra nas mãos.
const T_LEM = 48.36;
{
  const MAOS = ptF(MAN, 0.5, 0.42);
  S.push({ a: T_MAN, b: T_LEM, fade: 0.25, focus: 9.0,
    cam: [k(T_MAN - 0.15, ptF(MAN, 0.5, 0.3), 4.4), k(47.55, MAOS, 5.6, "io", 0, -10), k(T_LEM - U, MAOS, 7.8, "i")],
    layers: sala({ vie: fig(MAN, { life: 0.3 }) }),
  });
}

// S7 · 48,36 → 49,3 · «manos» (impacto leve: clarão e tremor curto): 1 s da calçada sem cor, como lembrança, as mãos jovens
// fechadas no braço de Cortés (a volta proposital ao quadro 0, mais perto).
const T_NUCA = q(1479); // 49,3
{
  const cam: Key[] = [k(T_LEM, AGARRE, 8.85, undefined, -6, -2), k(T_NUCA, AGARRE, 9.15, "l", 8, -4)];
  const env = (t: number) => 1 - lin(t, T_LEM, T_LEM + 0.35);
  S.push({ a: T_LEM, b: T_NUCA, fade: 0, focus: 10.7, tone: "grayscale(1) contrast(1.12) brightness(1.04) sepia(0.12)", cam,
    layers: [...calzada(cam).map(treme(env, 10)), tela(cam, 10.55, (w, h) => <Clarao w={w} h={h} t0={T_LEM} />, { to: T_LEM + 0.2 })] });
}

// S8 · 49,3 → T_B · linha 7: corte seco de volta a 1561: o velho de pé, de ¾ por trás, a mão na nuca curta; a câmera vai até a
// nuca, onde nasce o portal com o mercado de Tlatelolco vazio, e mergulha nele até encher o quadro em T_B − U.
{
  const NU = ptF(NUC, 0.68, 0.2), PD = 8.9, PH = 66;
  S.push({ a: T_NUCA, b: T_B, fade: 0, focus: 9.0,
    cam: [
      k(T_NUCA, ptF(NUC, 0.5, 0.36), 3.7, undefined, 10, 0),
      k(50.6, ptF(NUC, 0.5, 0.36), 3.9, "l", 0, 0),
      k(51.75, NU, 5.2, "io", 0, 20),
      k(53.1, NU, 5.45, "l", 2, 18),
      ...mergulho(53.9, T_B - U, [NU[0] + 2, NU[1] + 12], 5.6, NU, PD, PH, 9),
    ],
    // coordenador: o portal aberto na cabeça parecia um buraco (0,5 s); a câmera mergulha na nuca e corta seco para o mercado
    layers: sala({ vie: fig(NUC, { life: 0.4 }) }),
  });
}

export const SHOTS_A: Shot[] = S;
