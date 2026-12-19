// ECA1 · capítulo H do filme inteiro (T_H 926,4 → FIM_FILME 1031,2) · falas 115–126 + o fecho do narrador e a tela final.
// Montador H, 19/12/2026. Pedido: E/MONTADOR-2.md; entrega: E/MONTAGEM-h.md. Nenhuma letra na tela: o único número é o «3»
// dourado em «tres» (975,26), sem soco; prova real (Códice Mendoza 64r) como papel na mesa e, no fecho, a página inteira.
// Impactos (máx. 2, nenhum depois de «palmo»): «Tlatelolco» 928,95 e «Peleamos» 931,32. Tempos das falas pelo mapa de
// silêncios da voz-v2 (o reconhecedor adianta 0,3–0,7 s neste trecho): 115 927,81–934,94 · 116 935,63–940,93 ·
// 117 942,20–951,10 · 118 951,90–954,17 · 119 955,16–964,39 · 120 965,01–972,77 · 121 973,5–976,33 · 122 977,71–988,97 ·
// 123 989,91–995,73 · 124 996,51–1000,63 · 125 1001,75–1006,27 · 126 1007,08–1010,55.
// Costura G → H: o G mergulha na água onde Cortés estava num portal com cen-mercado-vacio (vazio) que enche o quadro em
// T_H − U; H1 abre nesse cenário com a câmera em [0,0,0] e ninguém em quadro por 0,3 s (o cachorro entra pela esquerda).
// Posições em px da pintura (1536×1024) de cada cenário; a câmera passa por `lim` (mesma conta do confere.ts).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BG, BGP, F, clamp, outC } from "../kit";
import { H, Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { FIM_FILME, OURO, T_H, U } from "./tempos";

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number; flat?: boolean };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };

// ---------- cenários ----------
const DS: Record<string, number[]> = {
  "mercado-vacio": [40, 28.15, 13.87, 9.06, 6.0], "obra-iglesia": [40, 40, 17.06, 10.89, 6.0], "canal-1561": [40, 31.44, 18.65, 9.97, 6.0],
  "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0], escuela: [40, 31.57, 20.95, 11.77, 6.0],
};
// bordas das fatias do bloco 4 (fatias.py bordas, 19/12 18h10); valem as do bordas.json quando a junção as puser lá
const BD_B4: Record<string, number[]> = {
  "cen-canal-1561-p0": [1, 1, 1, 1], "cen-canal-1561-p1": [0.312, 0.306, 0, 0.15], "cen-canal-1561-p2": [0, 0.37, 0, 0.122],
  "cen-canal-1561-p3": [0, 0.319, 0, 0.173], "cen-canal-1561-p4": [0, 0.147, 1, 0.398],
  "cen-mercado-vacio-p0": [1, 1, 1, 1], "cen-mercado-vacio-p1": [0.086, 0.483, 0, 0.202], "cen-mercado-vacio-p2": [0.057, 0.197, 0, 0.495],
  "cen-mercado-vacio-p3": [0.096, 0.227, 0.106, 0.355], "cen-mercado-vacio-p4": [0, 0, 0.998, 0.4],
  "cen-obra-iglesia-p0": [1, 1, 1, 1], "cen-obra-iglesia-p1": [0.997, 0.664, 0, 0.275], "cen-obra-iglesia-p2": [0, 0.062, 0, 0.315],
  "cen-obra-iglesia-p3": [0, 0.367, 0, 0.255], "cen-obra-iglesia-p4": [0, 0.12, 1, 0.401],
};
const BD: Record<string, number[]> = { ...BD_B4, ...(BORDAS as Record<string, number[]>) };
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
// câmera dentro do que as fatias cobrem (bordas: [cima, direita, baixo, esquerda]); cenário inteiro (flat) = uma camada em d 10
const lim = (c: Cena, x: number, y: number, z: number): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  (c.flat ? [10] : DS[c.n]).forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = c.flat || i === 0 ? [1, 1, 1, 1] : BD[`cen-${c.n}-p${i}`] ?? [1, 1, 1, 1];
    const sx = 0.075 * c.Hs * d, sy = 0.05 * c.Hs * d, mx = 96 * (d - z), my = 54 * (d - z);
    if (b[3] > 0.02) xl = Math.max(xl, mx - sx + 4);
    if (b[1] > 0.02) xh = Math.min(xh, sx - mx - 4);
    if (b[0] > 0.02) yl = Math.max(yl, my - sy + 4);
    if (b[2] > 0.02) yh = Math.min(yh, sy - my - 4);
  });
  return [Math.max(xl, Math.min(xh, x)), Math.max(yl, Math.min(yh, y))];
};
const kc = (c: Cena, t: number, p: V2, z: number, e?: Key[5]): Key => { const [x, y] = lim(c, p[0], p[1], z); return [t, x, y, z, 0, e]; };
const cam3 = (k: Key): Cam => [k[1], k[2], k[3]];
const mid = (a: V2, b: V2, f = 0.5): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
// mergulho até o portal (altura hp em z = 0, profundidade d) encher o quadro na altura Hs do cenário seguinte
const merg = (t0: number, t1: number, de: Cam, alvo: V2, d: number, hp: number, Hs: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / Hs), d0 = d - de[2], d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};

// ---------- gente ----------
const fig = (c: Cena, f: Fg, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, f.px, f.py, f.d);
  return Pg(f.src, x, y, f.d, (f.hp * kp(c) * f.d) / F, { flip: f.flip, ...extra });
};
// ponto (fx, fy da imagem) de quem está em f, em mundo
const em = (c: Cena, f: Fg, fx: number, fy: number): V2 => {
  const h = f.hp, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number, src = f.src): Fg => ({ ...f, px, src });
// passo: anda de x0 a x1 (px da pintura, deslocamento a partir de f.px = 0) entre t0 e t1, com o pulo e o balanço da caminhada
const passo = (c: Cena, t: number, t0: number, t1: number, x0: number, x1: number, amp = 7, freq = 7.5) => {
  const mov = t > t0 && t < t1;
  return { dx: (x0 + (x1 - x0) * lin(t, t0, t1)) * kp(c), dy: mov ? -Math.abs(Math.sin(t * freq)) * amp * kp(c) : 0, rot: mov ? 1.6 * Math.sin(t * freq) : 0 };
};
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (k: number, a = 1) => (t: number): Mv => ({ rot: a * 1.0 * Math.sin(t * 2.6 + k), s: 1 + a * 0.008 * Math.sin(t * 5.2 + k) });
// duas poses alternadas (gesto em dois tempos): começa em b, termina em a
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1 - 1e-6; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
// HTML com centro no ponto (px, py) da pintura e tamanho (wp, hp) em px da pintura
const htmlP = (c: Cena, r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(c, px, py, d);
  return H(r, x, y, d, (wp * kp(c) * d) / F, (hp * kp(c) * d) / F, extra);
};
// camada presa à tela (segue a câmera, 2400×1350 px): escurecer, vinheta, faixa dos cartões
const tela = (cam: Key[], d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: render(2400, 1350), w: 2400, h: 1350, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png")); // só dentro de componente

// ---------- peças em HTML ----------
const FONTE: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const Escuro: React.FC<{ w: number; h: number; o: (t: number) => number }> = ({ w, h, o }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: "#050302", opacity: clamp(o(NOW)) }} />;
};
// fumaça subindo devagar dos incêndios atrás da pirâmide (atmosfera do cerco; o desenho já tem as colunas paradas)
const Fumo: React.FC<{ w: number; h: number; k: number }> = ({ w, h, k }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const p = (NOW * 0.07 + i / 7 + k * 0.13) % 1, r = w * (0.16 + 0.3 * p);
        return <div key={i} style={{ position: "absolute", left: w * (0.5 + 0.18 * Math.sin(p * 4 + i + k)) - r, top: h * (0.92 - 0.85 * p) - r, width: 2 * r, height: 2 * r,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(58,52,48,.5), rgba(58,52,48,0) 68%)", opacity: Math.sin(Math.PI * p), filter: `blur(${w * 0.04}px)` }} />;
      })}
    </div>
  );
};
// anéis na água parada (vida no canal)
const Aneis: React.FC<{ w: number; h: number; n?: number; k?: number }> = ({ w, h, n = 6, k = 0 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const p = (NOW * 0.3 + i * 0.618 + k) % 1, x = ((i * 0.381 + k * 0.7) % 1) * 0.86 + 0.07, y = ((i * 0.53 + k) % 1) * 0.76 + 0.12, r = w * 0.07 * (0.25 + p);
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, width: 2 * r, height: 0.55 * r, transform: "translate(-50%,-50%)",
          borderRadius: "50%", border: `${Math.max(1.2, w * 0.003)}px solid rgba(230,224,205,${0.42 * (1 - p)})` }} />;
      })}
    </div>
  );
};
// recorte cortado reto no peito (tochtli-juncos): a borda de baixo some na água e um anel o cerca
const NaAgua: React.FC<{ w: number; h: number; src: string; troca?: [number, string][] }> = ({ w, h, src: src0, troca }) => {
  const NOW = useNow(), src = (troca ?? []).reduce((s, [t, nm]) => (NOW >= t ? nm : s), src0), onda = (NOW * 0.5) % 1;
  const m = "linear-gradient(to bottom, #000 0, #000 80%, rgba(0,0,0,.45) 92%, transparent 100%)";
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={img(src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, WebkitMaskImage: m, maskImage: m }} />
      <div style={{ position: "absolute", left: w * (0.66 - 0.17 - 0.08 * onda), width: w * (0.34 + 0.16 * onda), top: h * (0.955 - 0.02 * onda), height: h * (0.06 + 0.04 * onda),
        borderRadius: "50%", border: `${Math.max(1.5, w * 0.004)}px solid rgba(205,212,200,${0.5 * (1 - onda)})` }} />
    </div>
  );
};
// o reflexo do rapaz da mecha na água do canal (fraco, azulado, tremendo; aparece em `a`)
const Reflexo: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), o = 0.5 * outC(lin(NOW, a, a + 0.8));
  if (o <= 0.01) return null;
  const m = "radial-gradient(ellipse 50% 48% at 50% 44%, #000 50%, transparent 100%)";
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, WebkitMaskImage: m, maskImage: m }}>
      <Img src={img("reflejo-mechon.png")} maxRetries={10} style={{ width: w, height: h, display: "block",
        transform: `scaleX(${1 + 0.014 * Math.sin(NOW * 2.1)}) skewX(${1.6 * Math.sin(NOW * 1.3)}deg)`, filter: "saturate(0.5) brightness(1.12) hue-rotate(-8deg) blur(0.6px)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(0deg, rgba(30,50,58,0) 0, rgba(30,50,58,0) ${h * 0.03}px, rgba(30,50,58,.38) ${h * 0.036}px, rgba(30,50,58,0) ${h * 0.046}px)`,
        backgroundPosition: `0 ${(NOW * 14) % (h * 0.046)}px` }} />
    </div>
  );
};
// tinteiro de barro em cima do pintado (o mesmo do capítulo A)
const Tinteiro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: -w * 0.18, right: -w * 0.26, bottom: -h * 0.09, height: h * 0.24, borderRadius: "50%",
      background: "radial-gradient(ellipse at 45% 45%, rgba(14,7,3,0.82), rgba(14,7,3,0.35) 45%, rgba(14,7,3,0) 72%)" }} />
    <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, top: h * 0.26, bottom: 0, borderRadius: `${w * 0.16}px ${w * 0.16}px ${w * 0.32}px ${w * 0.32}px`,
      background: "linear-gradient(90deg, #160e09, #5a3d28 30%, #3a2717 62%, #110a06)", boxShadow: `0 ${h * 0.04}px ${h * 0.06}px rgba(0,0,0,.5)` }} />
    <div style={{ position: "absolute", left: w * 0.12, right: w * 0.12, top: h * 0.14, height: h * 0.26, borderRadius: "50%", background: "#4b3422", border: `${w * 0.035}px solid #6b4c33` }} />
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.2, top: h * 0.18, height: h * 0.17, borderRadius: "50%", background: "radial-gradient(ellipse at 38% 40%, #39414c, #06080b 68%)" }} />
  </div>
);
// folha deitada na mesa debaixo da pena do frei: traços que crescem enquanto ele escreve (só ondas, nenhuma letra)
const Folha: React.FC<{ w: number; h: number; ritmo: (t: number) => number }> = ({ w, h, ritmo }) => {
  const NOW = useNow(), p = ritmo(NOW);
  return (
    <svg width={w} height={h} viewBox="0 0 100 60" style={{ overflow: "visible" }}>
      <defs><filter id="sombraFolhaH" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <polygon points="15,31 87,29 99,59 1,60" fill="rgba(30,18,8,.55)" filter="url(#sombraFolhaH)" />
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
// prova real como papel (creme, borda, sombra), entra deslizando e sai em `sai`
const Papel: React.FC<{ w: number; h: number; s: string; a: number; sai?: number }> = ({ w, h, s, a, sai }) => {
  const NOW = useNow(), e = outC(lin(NOW, a, a + 0.35)) * (sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.3)), pad = w * 0.05;
  return (
    <div style={{ width: w, height: h, background: "#f4ecd9", boxShadow: `0 ${h * 0.05}px ${h * 0.1}px rgba(0,0,0,.45)`, position: "relative", opacity: e,
      transform: `translateX(${(1 - e) * w * 0.6}px) rotate(${-2.5 + (1 - e) * 8}deg)` }}>
      <Img src={img(`arquivo/${s}.jpg`)} maxRetries={10} style={{ position: "absolute", left: pad, top: pad, width: w - 2 * pad, height: h - 2 * pad, objectFit: "contain" }} />
    </div>
  );
};
// contador sem soco (a insígnia que ele guarda): acende devagar, dourado = levado vivo
const NumSuave: React.FC<{ w: number; h: number; a: number; sai: number; txt: string }> = ({ w, h, a, sai, txt }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const o = lin(NOW, a, a + 0.3) * (1 - lin(NOW, sai, sai + 0.3)), k = 1.12 - 0.12 * outC(lin(NOW, a, a + 0.45));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${OURO}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.7)`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`, opacity: o }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};

// ---------- portal: a pintura do plano seguinte (desenhada em px da pintura, 1536×1024) dentro de uma elipse que abre ----------
const Portal: React.FC<{ w: number; h: number; t0: number; t1: number; rx: number; ry: number; borda: string; children: React.ReactNode }> =
  ({ w, h, t0, t1, rx, ry, borda, children }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
          <div style={{ position: "absolute", inset: 0, opacity: 0.5 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.4), rgba(255,255,255,0) 45%, rgba(90,70,50,.3))" }} />
        </div>
      </div>
    );
  };
// a pintura inteira (1536×1024) dentro do portal; o caminho sai na hora do render (FRAME.dir só vale depois do setFrame)
const Quadro: React.FC<{ src: string }> = ({ src }) => <Img src={img(src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />;
// gente dentro do portal (px da pintura nativa): sombra de contato como a do motor; `agua` = corte reto que some na água
type PFig = Fg & { sombra?: boolean; agua?: boolean };
const PFigs: React.FC<{ figs: PFig[] }> = ({ figs }) => (
  <>
    {figs.map((f, i) => {
      const ph = f.hp, pw = ph * asp(f.src), m = "linear-gradient(to bottom, #000 0, #000 93%, transparent 99%)";
      return (
        <React.Fragment key={i}>
          {f.sombra !== false && !f.agua ? <div style={{ position: "absolute", left: f.px - ph * 0.21, top: f.py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
            background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} /> : null}
          <Img src={img(f.src)} maxRetries={10} style={{ position: "absolute", left: f.px - pw / 2, top: f.py - ph, height: ph, width: pw,
            transform: f.flip ? "scaleX(-1)" : undefined, ...(f.agua ? { WebkitMaskImage: m, maskImage: m } : {}) }} />
        </React.Fragment>
      );
    })}
  </>
);
const portalP = (c: Cena, px: number, py: number, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, px, py, d);
  return { html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};
const S: Shot[] = [];

// =====================================================================================================================
// H1 · T_H → 938,3 · fala 115–116a: «En agosto cayó Tlatelolco. Fue lo último que cayó. Peleamos en el mismo mercado, entre
// los puestos vacíos.» «A mí no me mataron. Me escondí en el agua…» O mercado caído (bancas quebradas, fumaça). Um cachorro
// de guerra dos estrangeiros atravessa (o que se mexe nos primeiros segundos); a câmera sobe à pirâmide («Tlatelolco», soco);
// desce aos dois guerreiros que guardam o mercado; «Peleamos» (soco) erguem escudo e espada, um tlaxcalteca vem correndo;
// «puestos vacíos» as bancas; «A mí no me mataron» Tochtli (26, a insígnia) na beira do canal; mergulho na água do canal.
// =====================================================================================================================
const C1: Cena = { n: "mercado-vacio", Hs: 1400 };
const PER1: Fg = { src: "perro-alano", px: 0, py: 712, d: 9.03, hp: 175 };
const GUE1: Fg = { src: "guerreros-mercado", px: 520, py: 835, d: 8.95, hp: 400 };
const TLX1: Fg = { src: "tlax-1", px: 960, py: 790, d: 9.0, hp: 370, flip: true };   // tlaxcalteca de frente para os nossos
const TOC1: Fg = { src: "rapaz-insignia", px: 1195, py: 845, d: 8.95, hp: 420 };
const AGUA1 = { px: 1490, py: 880, d: 9.0, hp: 80 };
const T2 = 938.3;       // os juncos
const C2: Cena = { n: "juncos", Hs: 1400, flat: true };
const TJ: Fg = { src: "tochtli-juncos", px: 700, py: 750, d: 9.7, hp: 230 };
const TJ_TROCA: [number, string][] = [[939.25, "tochtli-juncos-2.png"], [940.95, "tochtli-juncos.png"], [941.55, "tochtli-juncos-2.png"]];
{
  const perX = (t: number) => 0 + 255 * (t - 926.7);                 // entra pela borda esquerda e anda para a direita
  // antes do mergulho a câmera deixa Tochtli à esquerda e centra na água, para não atravessar o corpo dele
  const KF = kc(C1, 937.15, Wp(C1, AGUA1.px - 60, AGUA1.py - 90, AGUA1.d), 2.6, "io");
  S.push({ a: T_H, b: T2, fade: 0, focus: 9.0, hits: [928.95, 931.32], atmos: { poeira: 10, seed: 51 },
    cam: [kc(C1, T_H - U, [0, 0], 0), kc(C1, 927.9, Wp(C1, 560, 560, 13.87), 0.6, "io"), kc(C1, 928.95, Wp(C1, 1010, 300, 28.15), 1.7, "o"),
      kc(C1, 929.7, Wp(C1, 1000, 300, 28.15), 1.8, "l"), kc(C1, 930.7, em(C1, GUE1, 0.5, 0.4), 2.2, "io"), kc(C1, 931.25, em(C1, GUE1, 0.5, 0.4), 2.3, "l"),
      kc(C1, 931.55, em(C1, GUE1, 0.55, 0.38), 2.85, "o"), kc(C1, 932.1, em(C1, GUE1, 0.58, 0.38), 2.9, "l"),
      kc(C1, 932.9, em(C1, TLX1, 0.45, 0.35), 2.4, "io"), kc(C1, 933.4, em(C1, TLX1, 0.47, 0.35), 2.45, "l"),
      kc(C1, 934.3, Wp(C1, 300, 640, 9.06), 1.6, "io"), kc(C1, 935.1, Wp(C1, 320, 645, 9.06), 1.65, "l"),
      kc(C1, 936.2, em(C1, TOC1, 0.5, 0.3), 2.9, "io"), kc(C1, 936.65, em(C1, TOC1, 0.52, 0.3), 2.95, "l"), KF,
      ...merg(937.25, T2 - U, cam3(KF), Wp(C1, AGUA1.px, AGUA1.py, AGUA1.d), AGUA1.d, AGUA1.hp, C2.Hs)],
    layers: [
      ...cen(C1, true),
      htmlP(C1, (w, h) => <Fumo w={w} h={h} k={0} />, 600, 160, 28.0, 150, 280, { sharp: false }),
      htmlP(C1, (w, h) => <Fumo w={w} h={h} k={2} />, 1260, 190, 28.0, 140, 260, { sharp: false }),
      htmlP(C1, (w, h) => <Aneis w={w} h={h} n={5} k={0.3} />, 1400, 720, 9.04, 240, 130),
      // o cachorro de guerra entra pela esquerda (fora do quadro até 926,7) e atravessa a rua; sai enquanto a câmera olha a pirâmide
      fig(C1, PER1, { life: 0, to: 929.5, semPop: true, swap: alterna(926.7, 929.5, 0.27, "perro-alano.png", "perro-alano-2.png"),
        mv: (t) => ({ ...passo(C1, t, 926.6, 929.5, perX(926.6), perX(929.5), 4, 11), rot: 0 }) }),
      // os dois guerreiros sujos e cansados guardando o mercado; «Peleamos» erguem escudo e espada e o da direita avança gritando
      fig(C1, GUE1, { life: 0, from: 929.4, semPop: true,
        swap: [...alterna(931.32, 933.7, 0.42, "guerreros-mercado.png", "guerreros-mercado-2.png"), [935.1, "guerreros-mercado-2.png"], [936.5, "guerreros-mercado.png"]],
        mv: soma(vida(1), (t) => ({ dx: 46 * kp(C1) * outC(lin(t, 931.32, 932.0)), dy: t > 931.3 && t < 933.7 ? -Math.abs(Math.sin(t * 9)) * 5 * kp(C1) : 0 })) }),
      // um tlaxcalteca (aliado dos estrangeiros) em guarda do outro lado da rua; «Peleamos» brande a clava, avança um passo
      fig(C1, TLX1, { life: 0, from: 929.4, semPop: true,
        swap: [[930.9, "tlax-2.png"], ...alterna(931.32, 933.9, 0.5, "tlax-2.png", "tlax-1.png"), [935.4, "tlax-2.png"], [936.9, "tlax-1.png"]],
        mv: soma(vida(2), (t) => ({ dx: -40 * kp(C1) * outC(lin(t, 931.32, 932.1)), dy: t > 931.3 && t < 933.9 ? -Math.abs(Math.sin(t * 8)) * 4 * kp(C1) : 0 })) }),
      // Tochtli, 26 anos, a insígnia de três nas costas, na beira do canal: «A mí no me mataron» (já está lá quando a câmera desce da pirâmide)
      fig(C1, TOC1, { life: 0, from: 929.4, swap: [[932.6, "rapaz-insignia-3.png"], [934.4, "rapaz-insignia.png"], [935.7, "rapaz-insignia-2.png"], [936.55, "rapaz-insignia-3.png"], [937.45, "rapaz-insignia.png"]], mv: vida(3) }),
      portalP(C1, AGUA1.px, AGUA1.py, AGUA1.d, AGUA1.hp, (w, h) => (
        <Portal w={w} h={h} t0={937.0} t1={T2 - U} rx={40} ry={24} borda="radial-gradient(ellipse, rgba(40,60,66,0) 55%, rgba(40,60,66,.75) 72%, rgba(40,60,66,0) 100%)">
          <Quadro src="cen-juncos.jpg" />
          <PFigs figs={[{ ...TJ, agua: true }]} />
        </Portal>), { from: 937.0 }),
    ] });
}

// =====================================================================================================================
// H2 · 938,3 → 942,15 · «…entre los carrizos, como aquella vez.» Os juncos (cenário inteiro, ainda sem fatias): Tochtli
// escondido na água até o peito, olha para um lado e para o outro. «como aquella vez»: 1,1 s sem cor da espera nos juncos
// de Tlaxcala (junco-espera, a volta proposital ao capítulo 3). Mergulho na água diante dele → a obra da igreja.
// =====================================================================================================================
const T3 = 942.15;
const C3: Cena = { n: "obra-iglesia", Hs: 1400 };
const TP3: Fg = { src: "tochtli-piedra", px: 0, py: 800, d: 10.8, hp: 390 };
const tpX = (t: number) => 610 + 58 * (t - T3);                      // anda para a direita com a pedra do templo nas costas
const SOL3: Fg = { src: "soldado-muerde", px: 1215, py: 705, d: 10.85, hp: 300 };
const POCA2 = { px: 430, py: 835, d: 9.6, hp: 70 };
{
  const tj = (): Layer => {
    const hw = (TJ.hp * kp(C2) * TJ.d) / F, w = hw * asp(TJ.src), [x, yb] = Wp(C2, TJ.px, TJ.py, TJ.d);
    return H((W, Hh) => <NaAgua w={W} h={Hh} src="tochtli-juncos.png" troca={TJ_TROCA} />, x, yb - hw / 2, TJ.d, w, hw, { sharp: false, mv: vida(4, 0.5) });
  };
  const KJ = kc(C2, 941.1, em(C2, TJ, 0.64, 0.42), 2.7, "l");
  const cam: Key[] = [kc(C2, T2 - U, [0, 0], 0), kc(C2, 939.1, em(C2, TJ, 0.62, 0.4), 1.9, "io"), kc(C2, 939.85, em(C2, TJ, 0.64, 0.4), 2.0, "l"),
    kc(C2, 940.95, em(C2, TJ, 0.66, 0.38), 2.55, "l"), KJ,
    ...merg(941.15, T3 - U, cam3(KJ), Wp(C2, POCA2.px, POCA2.py, POCA2.d), POCA2.d, POCA2.hp, C3.Hs)];
  const L2 = (): Layer[] => [
    BG("cen-juncos", 10, C2.Hs),
    htmlP(C2, (w, h) => <Aneis w={w} h={h} n={5} k={0.8} />, 560, 790, 9.9, 520, 130),
    tj(),
    portalP(C2, POCA2.px, POCA2.py, POCA2.d, POCA2.hp, (w, h) => (
      <Portal w={w} h={h} t0={940.95} t1={T3 - U} rx={42} ry={22} borda="radial-gradient(ellipse, rgba(60,55,40,0) 55%, rgba(60,55,40,.7) 72%, rgba(60,55,40,0) 100%)">
        <Quadro src="cen-obra-iglesia.jpg" />
        <PFigs figs={[at(TP3, tpX(T3)), SOL3]} />
      </Portal>), { from: 940.95 }),
  ];
  S.push({ a: T2, b: 939.85, fade: 0, focus: 9.7, cam, layers: L2() });
  // M0 · 939,85 → 940,95 · «como aquella vez»: a espera de anos antes, nos mesmos juncos, sem cor
  const JE: Fg = { src: "junco-espera", px: 250, py: 1000, d: 9.2, hp: 450 };
  S.push({ a: 939.85, b: 940.95, fade: 0, focus: 9.2, tone: "grayscale(1) contrast(1.1) brightness(1.03) sepia(0.12)",
    cam: [kc(C2, 939.85, em(C2, JE, 0.62, 0.4), 1.4), kc(C2, 940.95, em(C2, JE, 0.66, 0.38), 1.65, "l")],
    layers: [BG("cen-juncos", 10, C2.Hs), fig(C2, JE, { life: 0, shadow: false, swap: [[940.4, "junco-espera-2.png"]] })] });
  S.push({ a: 940.95, b: T3, fade: 0, focus: 9.7, cam, layers: L2() });
}

// a sala vista com a câmera em z = 0, para o portal da igreja: fatias p0–p3 com o desfoque que o motor dá a elas com foco 9,
// o piso da p4, tinteiro, folha e as três pessoas nas poses de 949,0
const SalaPintura: React.FC = () => {
  const bl = (d: number) => Math.abs(1 / d - 1 / 9) * 60 / kp(CS); // px da pintura
  const fatia = (i: number, extra: React.CSSProperties = {}) => (
    <Img key={i} src={img(`prof/cen-colegio-1561-p${i}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024,
      filter: bl(DS["colegio-1561"][i]) > 0.3 ? `blur(${bl(DS["colegio-1561"][i]).toFixed(1)}px)` : undefined, ...extra }} />
  );
  return (
    <>
      {[0, 1, 2, 3].map((i) => fatia(i))}
      {fatia(4, { clipPath: "inset(80% 0 0 0)" })}
      <div style={{ position: "absolute", left: INK[0] - 20, top: INK[1] - 18, width: 40, height: 36 }}><Tinteiro w={40} h={36} /></div>
      <div style={{ position: "absolute", left: 722 - 29, top: 560 - 14, width: 58, height: 28 }}><Folha w={58} h={28} ritmo={() => 0.35} /></div>
      <PFigs figs={[at(ESC, ESC.px, "escriba-3"), at(FRA, FRA.px, "sahagun-escribe-2"), VIE]} />
    </>
  );
};

// =====================================================================================================================
// H3 · 942,15 → 949,0 · fala 117: «Después cargué piedras. Las piedras de nuestro templo. Con ellas empezaron la iglesia…»
// A igreja em obra sobre a pirâmide desmontada: Tochtli carrega na testa uma pedra do templo (relevo de escamas), passo a
// passo; um soldado estrangeiro morde uma moeda junto às pedras. A câmera pousa nele e o acompanha (janela da animação
// pontual 943,0–946,0); «la iglesia» sobe ao portal da igreja e mergulha nele → a sala de 1561 (a mesma igreja, da janela).
// =====================================================================================================================
const T4 = 949.0;
const CS: Cena = { n: "colegio-1561", Hs: 1400 };
const VIE: Fg = { src: "viejo-habla", px: 461, py: 819, d: 9.0, hp: 375 };
const FRA: Fg = { src: "sahagun-escribe", px: 822, py: 819, d: 9.0, hp: 360 };
const ESC: Fg = { src: "escriba", px: 1106, py: 812, d: 9.05, hp: 345 };
const ESP: Fg = { src: "viejo-espalda", px: 461, py: 819, d: 9.0, hp: 480 };
const INK: V2 = [606, 538], PAP: V2 = [668, 478];
const IGR3 = { px: 1040, py: 462, d: 39.8, hp: 330 };               // o vão do portal da igreja (fatia p1, d 40)
{
  const K3 = kc(C3, 947.85, Wp(C3, IGR3.px, IGR3.py + 10, 10.89), 2.3, "io");
  S.push({ a: T3, b: T4, fade: 0, focus: 10.8, atmos: { poeira: 8, seed: 61, raios: { x: 0.8, ang: -18, forca: 0.25 } },
    cam: [kc(C3, T3 - U, [0, 0], 0), kc(C3, 943.0, em(C3, at(TP3, tpX(943.0)), 0.55, 0.42), 2.6, "io"),
      kc(C3, 946.0, em(C3, at(TP3, tpX(946.0)), 0.55, 0.42), 2.75, "l"),
      kc(C3, 946.9, Wp(C3, 880, 560, 10.89), 1.1, "io"), K3,
      ...merg(948.0, T4 - U, cam3(K3), Wp(C3, IGR3.px, IGR3.py, IGR3.d), IGR3.d, IGR3.hp, CS.Hs)],
    layers: [
      ...cen(C3, true),
      fig(C3, at(TP3, 0), { life: 0, semPop: true, swap: alterna(T3, T4, 0.42, "tochtli-piedra.png", "tochtli-piedra-2.png"),
        mv: (t) => ({ ...passo(C3, t, T3 - 0.01, T4, tpX(T3), tpX(T4), 4, 7.5), rot: 0.8 * Math.sin(t * 7.5) }) }),
      fig(C3, SOL3, { life: 0, swap: [[944.4, "soldado-muerde-2.png"], [946.6, "soldado-muerde-3.png"], [948.3, "soldado-muerde.png"]], mv: vida(5) }),
      portalP(C3, IGR3.px, IGR3.py, IGR3.d, IGR3.hp, (w, h) => (
        <Portal w={w} h={h} t0={947.6} t1={T4 - U} rx={17} ry={46} borda="radial-gradient(ellipse, rgba(70,60,48,0) 55%, rgba(70,60,48,.6) 72%, rgba(70,60,48,0) 100%)">
          <SalaPintura />
        </Portal>), { from: 947.6 }),
    ] });
}

// =====================================================================================================================
// A SALA DE 1561 (a do capítulo A): o velho (esq.) a um palmo do frei (dir.), o escriba ao lado; pés no piso, na frente da
// mesa (fatia 9,17). Pena, tinta e folha como no A. Frei e escriba trocam de cara pelo capítulo inteiro (tempos absolutos).
// =====================================================================================================================
const VF = em(CS, VIE, 0.573, 0.16), FF = em(CS, FRA, 0.399, 0.135), EF = em(CS, ESC, 0.454, 0.192);
const PENA = em(CS, FRA, 0.14, 0.2), PENA_E = em(CS, ESC, 0.1, 0.32);
const INKW = Wp(CS, INK[0], INK[1] - 8, 9.17), PAPW = Wp(CS, PAP[0], PAP[1], 9.08), IGREJA = Wp(CS, 890, 400, 40), DOIS = mid(VF, FF);
const PALMO = em(CS, at(VIE, VIE.px, "viejo-palmo"), 0.72, 0.33), MANTA = em(CS, at(VIE, VIE.px, "viejo-manta"), 0.76, 0.4);
// viejo-pregunta é 106 px mais largo só à direita: o motor centra a imagem, então desloca o centro para manter o banco no lugar
const DXP = ((786 - 680) / 2 / 1193) * VIE.hp * kp(CS);
const PERG = at(VIE, VIE.px + ((786 - 680) / 2 / 1193) * VIE.hp, "viejo-pregunta");
const MAO_P = em(CS, PERG, 0.88, 0.33);
// ritmo da pena: 0 parado, 1 normal, 2 rápido («que escriben rápido»)
const ritmo = (t: number) => (t < 951.8 ? 0.6 : t < 954.7 ? 0 : t < 960.9 ? 0.8 : t < 962.9 ? 0.4 : t < 964.6 ? 2 : t < 966.4 ? 0.6 : t < 977.0 ? 0
  : t < 981.8 ? 0.7 : t < 989.0 ? 0.3 : t < 1007.0 ? 0 : t < 1008.4 ? 0.4 : 0);
const escreve = (amp: number) => (t: number): Mv => ({ rot: amp * ritmo(t) * Math.sin(t * (9 + 6 * ritmo(t))), dy: -amp * ritmo(t) * Math.abs(Math.sin(t * 11)) });
const tinta = (t: number) => { let s = 0; for (let x = T4; x < t; x += 0.1) s += ritmo(x) * 0.1; return (0.35 + s * 0.11) % 1.0001; };
const FRA_T: [number, string][] = [[T4, "sahagun-escribe-2.png"], [950.6, "sahagun-escribe-3.png"], [952.3, "sahagun-escribe-2.png"], [955.6, "sahagun-escribe.png"],
  [958.4, "sahagun-escribe-3.png"], [961.0, "sahagun-escribe-2.png"], [962.9, "sahagun-escribe.png"], [964.5, "sahagun-escribe-3.png"], [966.5, "sahagun-escribe-4.png"],
  [970.6, "sahagun-escribe-2.png"], [973.0, "sahagun-escribe-4.png"], [974.6, "sahagun-escribe-2.png"], [977.2, "sahagun-escribe-3.png"], [979.6, "sahagun-escribe.png"], [981.9, "sahagun-escribe-2.png"],
  [984.4, "sahagun-escribe-4.png"], [987.6, "sahagun-rie.png"], [989.9, "sahagun-escribe-2.png"], [992.6, "sahagun-escribe-4.png"], [994.6, "sahagun-escribe-2.png"],
  [999.6, "sahagun-escribe-4.png"], [1007.0, "sahagun-escribe-3.png"], [1008.5, "sahagun-escribe-2.png"], [1010.05, "sahagun-escribe-4.png"]];
const ESC_T: [number, string][] = [[T4, "escriba-3.png"], [950.2, "escriba.png"], [952.6, "escriba-2.png"], [954.9, "escriba.png"], [956.9, "escriba-3.png"],
  [958.6, "escriba.png"], [960.2, "escriba-4.png"], [962.9, "escriba.png"], [963.9, "escriba-2.png"], [965.4, "escriba.png"], [966.6, "escriba-3.png"],
  [970.6, "escriba.png"], [972.4, "escriba-4.png"], [974.9, "escriba-2.png"], [977.0, "escriba.png"], [979.0, "escriba-3.png"], [981.0, "escriba.png"],
  [983.2, "escriba-2.png"], [985.4, "escriba.png"], [987.6, "escriba-4.png"], [989.6, "escriba.png"], [991.6, "escriba-3.png"], [993.8, "escriba.png"],
  [999.6, "escriba-2.png"], [1000.8, "escriba.png"], [1007.0, "escriba-3.png"], [1008.7, "escriba-2.png"], [1010.4, "escriba-4.png"], [1012.4, "escriba.png"]];
const Recorte: React.FC<{ w: number; h: number; src: string; y0: number }> = ({ w, h, src, y0 }) => (
  <Img src={img(src)} maxRetries={10} style={{ width: w, height: h, display: "block", clipPath: `inset(${y0 * 100}% 0 0 0)` }} />
);
// fatia da frente do colégio só com o piso e os pés dos bancos (y ≥ 0,80), como no capítulo A
const pisoColegio = (): Layer => ({ html: <Recorte w={2100} h={1400} src="prof/cen-colegio-1561-p4.png" y0={0.8} />, w: 2100, h: 1400, x: 0, y: 0, d: DS["colegio-1561"][4] });
type Sala = { vie: Layer; papel?: Layer[]; extra?: Layer[] };
const sala = (o: Sala): Layer[] => [
  FONTE,
  ...cen(CS).slice(0, 4),
  pisoColegio(),
  htmlP(CS, (w, h) => <Tinteiro w={w} h={h} />, INK[0], INK[1], 9.17, 40, 36),
  htmlP(CS, (w, h) => <Folha w={w} h={h} ritmo={tinta} />, 722, 560, 9.168, 58, 28),
  ...(o.papel ?? []),
  fig(CS, ESC, { life: 0.5, swap: ESC_T, mv: escreve(1.1) }),
  fig(CS, FRA, { life: 0.4, swap: FRA_T, mv: escreve(1.3) }),
  o.vie,
  ...(o.extra ?? []),
];
// =====================================================================================================================
// H4 · 949,0 → 968,0 · falas 117b–120a: «…donde usted me está escuchando ahora.» a sala inteira, o frei escutando; «Y ahora me
// pregunta por qué no lo maté» o velho inclinado, meio sorriso triste; «Dicen algunos… por la regla» o escriba levanta os
// olhos; «Puede ser» o velho dá de ombros; «Eso lo escribirán ustedes» aponta a pena do frei; «que escriben rápido» as duas
// penas correndo (o «escribe rápido» do começo do filme); «Yo solo sé lo que pasó en ese palmo» a mão medindo o palmo.
// =====================================================================================================================
const T5 = 968.0;
{
  S.push({ a: T4, b: T5, fade: 0, focus: 9.0, atmos: { poeira: 12, seed: 71 },
    cam: [kc(CS, T4 - U, [0, 0], 0), kc(CS, 950.0, FF, 3.4, "io"), kc(CS, 950.9, mid(FF, VF, 0.1), 3.55, "l"),
      kc(CS, 952.0, VF, 5.4, "io"), kc(CS, 954.2, VF, 5.6, "l"),
      kc(CS, 955.7, mid(VF, FF, 0.42), 4.0, "io"), kc(CS, 956.6, mid(VF, FF, 0.45), 4.1, "l"),
      kc(CS, 957.5, EF, 5.0, "io"), kc(CS, 958.2, EF, 5.1, "l"),
      kc(CS, 959.0, VF, 5.1, "io"), kc(CS, 959.95, VF, 5.2, "l"), kc(CS, 960.5, VF, 5.6, "o"), kc(CS, 961.0, VF, 5.65, "l"),
      kc(CS, 961.9, PENA, 6.3, "io"), kc(CS, 962.7, PENA, 6.4, "l"), kc(CS, 963.3, PENA_E, 6.2, "io"), kc(CS, 963.9, PENA_E, 6.3, "l"),
      kc(CS, 964.7, DOIS, 3.0, "io"), kc(CS, 965.3, DOIS, 3.1, "l"), kc(CS, 966.1, VF, 5.0, "io"),
      kc(CS, 967.0, mid(PALMO, VF, 0.35), 5.8, "io"), kc(CS, 967.5, mid(PALMO, VF, 0.3), 6.05, "o"), kc(CS, T5, mid(PALMO, VF, 0.3), 6.1, "l")],
    layers: sala({ vie: fig(CS, VIE, { life: 0.5, swap: [[949.9, "viejo-senala.png"], [951.7, "viejo-pregunta-2.png"], [955.2, "viejo-habla.png"],
      [957.5, "viejo-inclina.png"], [959.95, "viejo-encoge.png"], [960.95, "viejo-senala.png"], [962.95, "viejo-rie.png"], [965.0, "viejo-habla.png"],
      [966.55, "viejo-palmo.png"]] }) }),
  });
}

// =====================================================================================================================
// H5 · 968,0 → 970,7 · «El muchacho del mechón largo me ganó.» Lembrança em sépia: o rapaz de 18 anos na escola, a mecha até
// o meio das costas (a volta proposital ao capítulo 1); toca a mecha em «mechón», olha para trás em «me ganó».
// =====================================================================================================================
const T6 = 970.7;
{
  const C5: Cena = { n: "escuela", Hs: 1400 };
  const TOC5: Fg = { src: "tochtli-18", px: 840, py: 808, d: 11.5, hp: 430 };
  const cam5: Key[] = [kc(C5, T5, em(C5, TOC5, 0.52, 0.18), 6.0), kc(C5, 969.3, em(C5, TOC5, 0.46, 0.4), 6.5, "io"), kc(C5, T6, em(C5, TOC5, 0.52, 0.22), 6.3, "io")];
  S.push({ a: T5, b: T6, fade: 0, focus: 11.5, tone: "sepia(0.6) saturate(0.85) contrast(1.05) brightness(1.04)", atmos: { poeira: 10, seed: 81 },
    cam: cam5,
    layers: [...cen(C5), fig(C5, TOC5, { life: 0, swap: [[968.95, "tochtli-18-3.png"], [969.95, "tochtli-18-2.png"]], mv: vida(6) }),
      tela(cam5, 8, (w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(30,16,6,.6) 100%)" }} />)] });
}

// =====================================================================================================================
// H6 · 970,7 → 976,9 · «Y yo ya tenía veintiséis.» de volta à sala (o velho pesa as palavras); «Mire. La insignia de tres.
// La guardo.» de pé, de costas, a insígnia; o «3» dourado acende EXATO em «tres» (975,26), sem soco, longe dele.
// =====================================================================================================================
const T6b = 973.3, T7 = 976.9, T_TRES = 975.26;
S.push({ a: T6, b: T6b, fade: 0, focus: 9.0, atmos: { poeira: 12, seed: 72 },
  cam: [kc(CS, T6, DOIS, 3.2), kc(CS, 971.7, VF, 5.3, "io"), kc(CS, 972.7, VF, 5.45, "l"), kc(CS, T6b, VF, 5.5, "l")],
  layers: sala({ vie: fig(CS, VIE, { life: 0.5, swap: [[T6, "viejo-inclina.png"], [972.1, "viejo-habla.png"]] }) }) });
{
  const INS = em(CS, ESP, 0.53, 0.32), TRES: V2 = [650, 395], TRESW = Wp(CS, TRES[0], TRES[1], 8.95);
  S.push({ a: T6b, b: T7, fade: 0, focus: 9.0, atmos: { poeira: 12, seed: 73 },
    cam: [kc(CS, T6b - 0.15, em(CS, ESP, 0.52, 0.42), 4.1), kc(CS, 974.4, INS, 5.0, "io"), kc(CS, 975.0, INS, 5.05, "l"),
      kc(CS, 975.7, mid(INS, TRESW, 0.5), 4.4, "io"), kc(CS, T7, mid(INS, TRESW, 0.5), 4.5, "l")],
    layers: sala({ vie: fig(CS, ESP, { life: 0.3 }),
      extra: [htmlP(CS, (w, h) => <NumSuave w={w} h={h} a={T_TRES} sai={976.6} txt="3" />, TRES[0], TRES[1], 8.95, 84, 84, { from: T_TRES, to: 976.95 })] }) });
}

// =====================================================================================================================
// H7 · 976,9 → 998,0 · falas 122–124a: «Y aquel libro de nuestros pintores, el de las mantas y los trajes» o velho aponta e o
// Códice Mendoza (64r) entra na mesa como papel, legível 978,9–981,0; «dicen que lo mandaron a su rey» o frei levanta os olhos;
// «del otro lado del mar» a câmera vai à janela, longe; «Allá sabrán qué es un mechón» os dois sorriem; «La manta de flores no
// la uso para que me vean. La uso por lo de adentro.» ele abre a borda da manta: as florzinhas por dentro.
// (foto antiga foto-viejo-manta em 995,9–997,95, «¿Ve las florecitas?», encaixada pela sessão)
// =====================================================================================================================
const T9 = 998.0;
S.push({ a: T7, b: T9, fade: 0, focus: (t) => 9 + 29 * (lin(t, 984.7, 985.4) - lin(t, 986.7, 987.4)), atmos: { poeira: 12, seed: 74 },
  cam: [kc(CS, T7 - 0.15, mid(VF, PAPW, 0.45), 3.6), kc(CS, 978.0, VF, 4.6, "io"), kc(CS, 978.9, PAPW, 5.5, "io"), kc(CS, 981.0, PAPW, 5.65, "l"),
    kc(CS, 982.6, FF, 5.6, "io"), kc(CS, 984.0, FF, 5.7, "l"), kc(CS, 985.3, IGREJA, 8.0, "io"), kc(CS, 986.6, IGREJA, 8.2, "l"),
    kc(CS, 987.6, DOIS, 3.4, "io"), kc(CS, 989.0, DOIS, 3.5, "l"), kc(CS, 990.3, VF, 4.8, "io"), kc(CS, 991.1, VF, 4.9, "l"),
    kc(CS, 992.0, mid(MANTA, VF, 0.3), 5.7, "io"), kc(CS, 993.4, mid(MANTA, VF, 0.3), 5.8, "l"), kc(CS, 994.4, mid(MANTA, VF, 0.25), 6.0, "io"), kc(CS, T9, mid(MANTA, VF, 0.25), 6.1, "l")],
  layers: sala({
    vie: fig(CS, VIE, { life: 0.5, swap: [[T7, "viejo-habla.png"], [978.0, "viejo-senala.png"], [980.4, "viejo-habla.png"], [982.6, "viejo-inclina.png"],
      [984.5, "viejo-senala.png"], [987.3, "viejo-rie.png"], [989.7, "viejo-habla.png"], [990.7, "viejo-manta.png"], [994.1, "viejo-manta-2.png"]] }),
    papel: [htmlP(CS, (w, h) => <Papel w={w} h={h} s="codex-mendoza-64r" a={978.3} sai={986.6} />, PAP[0], PAP[1], 9.08, 100, 140, { from: 978.3, to: 987.0 })],
  }) });

// =====================================================================================================================
// H9 · 998,0 → 999,6 · «Las cosió ella.» Lembrança quente: Xóchitl à luz do fogo costurando (dois desenhos alternados), na
// casa à noite (cenário inteiro, sem fatias). A volta proposital ao capítulo 3 (as florzinhas costuradas por dentro).
// =====================================================================================================================
const T10 = 999.6;
{
  const C9: Cena = { n: "casa-noite", Hs: 1400, flat: true };
  const XO: Fg = { src: "xochitl-cose", px: 470, py: 860, d: 9.6, hp: 360 };
  const cam9: Key[] = [kc(C9, T9, em(C9, XO, 0.52, 0.36), 5.0), kc(C9, T10, em(C9, XO, 0.56, 0.42), 5.4, "l")];
  S.push({ a: T9, b: T10, fade: 0, focus: 9.6, tone: "sepia(0.35) saturate(0.9) brightness(1.03)",
    cam: cam9,
    layers: [BG("cen-casa-noite", 10, C9.Hs), fig(C9, XO, { life: 0, semPop: true, swap: alterna(T9, T10, 0.4, "xochitl-cose.png", "xochitl-cose-2.png"), mv: vida(7, 0.5) }),
      tela(cam9, 8, (w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 45% 50%, rgba(0,0,0,0) 40%, rgba(25,12,4,.65) 100%)" }} />)] });
}

// =====================================================================================================================
// H10 · 999,6 → 1001,75 · «Donde nadie las ve.» o velho ergue os olhos para o frei, o dedo na flor; a câmera desce ao tinteiro
// e mergulha na tinta preta (a tinta vira a água do canal: o espelho da gota → tinteiro do começo do filme).
// =====================================================================================================================
const T11 = 1001.75;
const C11: Cena = { n: "canal-1561", Hs: 1400 };
const VC: Fg = { src: "viejo-canal", px: 175, py: 905, d: 5.95, hp: 430 };
const REF = { px: 470, py: 905, d: 5.9, hp: 250 };                  // o reflexo, na água ao pé da pedra
const PINK = { px: INK[0], py: INK[1] - 8.5, d: 9.16, hp: 48 };     // a boca do tinteiro (portal na tinta)
{
  const KI = kc(CS, 1000.55, INKW, 6.0, "io");
  S.push({ a: T10, b: T11, fade: 0, focus: 9.0, atmos: { poeira: 12, seed: 75 },
    cam: [kc(CS, T10, VF, 5.0), kc(CS, 1000.0, VF, 5.1, "l"), KI, ...merg(1000.65, T11 - U, cam3(KI), Wp(CS, PINK.px, PINK.py, PINK.d), PINK.d, PINK.hp, C11.Hs)],
    layers: sala({ vie: fig(CS, at(VIE, VIE.px, "viejo-manta-2"), { life: 0.5, swap: [[1000.5, "viejo-manta.png"]] }),
      extra: [portalP(CS, PINK.px, PINK.py, PINK.d, PINK.hp, (w, h) => (
        <Portal w={w} h={h} t0={1000.6} t1={T11 - U} rx={27} ry={12} borda="radial-gradient(ellipse, rgba(8,10,14,0) 50%, rgba(8,10,14,.9) 70%, rgba(8,10,14,0) 100%)">
          <Quadro src="cen-canal-1561.jpg" />
          <PFigs figs={[VC]} />
        </Portal>), { from: 1000.6 })] }) });
}

// =====================================================================================================================
// H11 · 1001,75 → 1007,0 · fala 125: «A veces, cuando me asomo al agua del canal, todavía me busco el mechón.» O canal de 1561
// ao entardecer: o velho ajoelhado na pedra da beira olhando a água; «me busco el mechón» a mão vai à nuca e na água aparece
// o reflexo do rapaz de 18 com a mecha. (foto antiga foto-reflejo em 1002,4–1004,5, «cuando me asomo al agua del canal»)
// =====================================================================================================================
const T12 = 1007.0;
const canalL = (refA: number, vcTroca: [number, string][], extra: Layer[] = []): Layer[] => [
  ...cen(C11, true),
  htmlP(C11, (w, h) => <Aneis w={w} h={h} n={7} k={0.1} />, 860, 800, 9.95, 900, 280),
  htmlP(C11, (w, h) => <Reflexo w={w} h={h} a={refA} />, REF.px, REF.py - REF.hp / 2, REF.d, REF.hp * (730 / 913), REF.hp, { from: refA }),
  fig(C11, VC, { life: 0.4, sharp: true, swap: vcTroca }),
  ...extra,
];
S.push({ a: T11, b: T12, fade: 0, focus: 7, atmos: { poeira: 8, seed: 91, raios: { x: 0.25, ang: 20, forca: 0.3 } },
  cam: [kc(C11, T11 - U, [0, 0], 0), kc(C11, 1002.35, em(C11, VC, 0.62, 0.42), 1.5, "io"), kc(C11, 1004.5, em(C11, VC, 0.64, 0.45), 1.6, "l"),
    kc(C11, 1005.3, mid(em(C11, VC, 0.75, 0.3), Wp(C11, REF.px, REF.py - REF.hp * 0.5, REF.d), 0.55), 2.1, "io"),
    kc(C11, T12, mid(em(C11, VC, 0.75, 0.3), Wp(C11, REF.px, REF.py - REF.hp * 0.5, REF.d), 0.6), 2.3, "l")],
  layers: canalL(1004.6, [[1004.75, "viejo-canal-2.png"]]) });

// =====================================================================================================================
// H12 · 1007,0 → 1013,0 · fala 126: corte seco para a sala (ele se dirige ao «padre»): «Usted que sabe tanto, padre.» os
// dois; «¿Qué habría hecho, con un palmo?» a mão aberta estendida ao frei; o rosto do frei sem resposta, segurando 2 s
// (1010,1–1012,1), nada se mexe a não ser a respiração; depois de FIM_FALA + 1,5 s escurece devagar até 1013,0.
// =====================================================================================================================
const T13 = 1013.0;
{
  const cam: Key[] = [kc(CS, T12, DOIS, 2.8), kc(CS, 1007.9, DOIS, 2.95, "l"), kc(CS, 1008.5, VF, 4.6, "io"), kc(CS, 1009.4, mid(MAO_P, FF, 0.35), 4.6, "io"),
    kc(CS, 1010.35, FF, 6.2, "io"), kc(CS, T13, FF, 6.4, "l")];
  S.push({ a: T12, b: T13, fade: 0, focus: 9.0, atmos: { poeira: 12, seed: 76 }, cam,
    layers: sala({ vie: fig(CS, VIE, { life: 0.5, swap: [[T12, "viejo-habla.png"], [1008.75, "viejo-pregunta.png"], [1010.5, "viejo-pregunta-2.png"]],
      mv: (t) => ({ dx: t >= 1008.75 && t < 1010.5 ? DXP : 0 }) }),
      extra: [tela(cam, 7.0, (w, h) => <Escuro w={w} h={h} o={(t) => lin(t, 1012.1, 1012.95)} />, { from: 1012.05 })] }) });
}

// =====================================================================================================================
// H13 · 1013,0 → 1019,3 · o fecho do narrador (fecho-0.mp3 em 1013,0, 5,7 s: «Tochtli no existió. La regla, la calzada, la
// enfermedad y el salto imposible, sí.»): a página real do Códice Mendoza (64r) como papel no escuro, a câmera descendo
// devagar pela página (os guerreiros e os trajes da regra); entra e sai do preto.
// =====================================================================================================================
const T14 = 1019.3;
{
  const pagH = 1000, pagW = pagH * (800 / 1147);
  const cam: Key[] = [[T13, 0, -120, 0.6, 0], [1016.4, 0, 60, 1.6, 0, "io"], [T14, 10, 170, 1.75, 0, "l"]];
  S.push({ a: T13, b: T14, fade: 0, focus: 10, cam,
    layers: [
      tela(cam, 30, (w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 45%, #2a1b10 0%, #140c07 55%, #070403 100%)" }} />),
      H((w, h) => <Papel w={w} h={h} s="codex-mendoza-64r" a={T13 - 1} />, 0, 0, 10, pagW, pagH),
      tela(cam, 6.0, (w, h) => <Escuro w={w} h={h} o={(t) => 1 - lin(t, T13, T13 + 0.6) + lin(t, 1018.85, T14 - 0.02)} />),
    ] });
}

// =====================================================================================================================
// H14 · 1019,3 → FIM_FILME · a tela final (fecho-1.mp3 em 1019,6, 6,9 s, «…ese video también está aquí, en el canal.»): o canal
// ao entardecer, calmo, o velho pequeno ajoelhado na beira (troca a cada ≈ 3 s), anéis na água; a câmera anda devagar. O terço
// direito fica livre para os cartões do YouTube (só um leve escurecido, sem letra). Sai do preto em 0,6 s.
// =====================================================================================================================
{
  const cam: Key[] = [kc(C11, T14, Wp(C11, 600, 560, 9.97), 0.35), kc(C11, FIM_FILME, Wp(C11, 680, 540, 9.97), 0.75, "l")];
  S.push({ a: T14, b: FIM_FILME + 0.5, fade: 0, focus: 7, atmos: { poeira: 6, seed: 92, raios: { x: 0.25, ang: 20, forca: 0.28 } }, cam,
    layers: canalL(1e9, [[T14, "viejo-canal.png"], [1022.7, "viejo-canal-2.png"], [1025.6, "viejo-canal.png"], [1028.6, "viejo-canal-2.png"]], [
      tela(cam, 6.0, (w, h) => <div style={{ width: w, height: h, background: "linear-gradient(90deg, rgba(8,5,3,0) 58%, rgba(8,5,3,.32) 80%, rgba(8,5,3,.38) 100%)" }} />),
      tela(cam, 5.9, (w, h) => <Escuro w={w} h={h} o={(t) => 1 - lin(t, T14, T14 + 0.6)} />, { to: T14 + 0.7 }),
    ]) });
}

export const SHOTS_H: Shot[] = S;
