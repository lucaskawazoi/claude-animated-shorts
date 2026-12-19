// ECA1 · capítulo F do filme inteiro (T_F 530,6 → T_G 755,7) · falas 64–90 · «los que matan»: a chegada dos estrangeiros,
// o ouro, Tóxcatl (só pelas portas e pelo tambor caído), a Noite Triste na canoa (o salto de Alvarado desmentido, o que
// afunda abraçado ao ouro a um palmo), a doença, Xóchitl e o cântaro («El agua lo cura todo, Conejo»), o temazcal, a
// madrugada, Cuauhtémoc e os bergantins. Montador F, 19/12/2026. Pedido: E/MONTADOR-2.md; entrega: E/MONTAGEM-f.md.
// Nenhuma letra na tela: só o «4» dourado em «cuarto» e as provas reais (Bernal 1632, Códice Florentino) como papel.
// Impactos (4): «oro» 551,74 · «quitar» 569,78 · «Tóxcatl» 573,36 · «Ardía» 707,10. Nenhum na morte dela (silêncio).
// Costura de entrada: abre em cen-palacio-axayacatl, câmera [0,0,0], ninguém até T_F + 0,3. Saída: mergulho na água do
// lago num portal com cen-orilla-noche vazio (Hs 1400), que enche o quadro em T_G − U.
// Posições em px da pintura (1536×1024) de cada cenário; a profundidade de cada pessoa é a da fatia em que ela pisa
// (fatias.py ponto), um pouco à frente dela. Os portais montam a pintura pelas fatias (prof/cen-*-pN.png).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BGP, F, clamp, outC } from "../kit";
import { H, Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { OURO, T_F, T_G, U } from "./tempos";

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };
type Tr = [number, string][];

// ---------- cenários (profundidades de prof/cen-*-prof.json; bordas das fatias novas por fatias.py bordas, 19/12) ----------
const DS: Record<string, number[]> = {
  "palacio-axayacatl": [40, 32.73, 21.4, 8.29, 6.0], "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0],
  "campo-orilla": [40, 40, 12.45, 9.99, 6.0], "patio-templo": [40, 29.95, 23.24, 11.8, 6.0], "patio-cerrado": [40, 31.68, 23.97, 11.9, 6.0],
  "calzada-noche": [40, 40, 17.46, 9.76, 6.0], "barrio-enfermos": [40, 21.21, 14.38, 9.12, 6.0], temazcal: [40, 18.16, 12.66, 9.82, 6.0],
  "lago-bergantins": [40, 40, 18.09, 8.58, 6.0], "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0], "orilla-noche": [40, 40, 26.67, 16.0, 6.0],
};
const BD3: Record<string, number[]> = {
  "cen-barrio-enfermos-p1": [0.066, 0.418, 0, 0], "cen-barrio-enfermos-p2": [0.081, 0.201, 0, 0.372], "cen-barrio-enfermos-p3": [0.062, 0.203, 0.212, 0.526],
  "cen-barrio-enfermos-p4": [0, 0, 0.829, 0.531], "cen-calzada-noche-p1": [1, 0.497, 0, 0.496], "cen-calzada-noche-p2": [0, 0.239, 0, 0.229],
  "cen-calzada-noche-p3": [0, 0.305, 0, 0.3], "cen-calzada-noche-p4": [0, 0.179, 1, 0.188], "cen-palacio-axayacatl-p1": [0.131, 0, 0, 0],
  "cen-palacio-axayacatl-p2": [0.13, 0, 0, 0], "cen-palacio-axayacatl-p3": [0.089, 0, 0.079, 0], "cen-palacio-axayacatl-p4": [0.123, 1, 1, 1],
  "cen-patio-cerrado-p1": [0.15, 0.382, 0, 0], "cen-patio-cerrado-p2": [0.226, 0.071, 0, 0.464], "cen-patio-cerrado-p3": [0.054, 0.346, 0, 0.671],
  "cen-patio-cerrado-p4": [0, 0.18, 1, 0.398], "cen-patio-templo-p1": [0.115, 0.46, 0, 0], "cen-patio-templo-p2": [0.264, 0.155, 0, 0.116],
  "cen-patio-templo-p3": [0.032, 0.355, 0, 0.626], "cen-patio-templo-p4": [0, 0.173, 1, 0.401], "cen-temazcal-p1": [0.122, 0.46, 0, 0.572],
  "cen-temazcal-p2": [0.048, 0.1, 0, 0.555], "cen-temazcal-p3": [0.11, 0.188, 0, 0.802], "cen-temazcal-p4": [0, 0.182, 1, 0.214],
  "cen-lago-bergantins-p1": [1, 0.508, 0, 0.564], "cen-lago-bergantins-p2": [0, 0.297, 0, 0.155], "cen-lago-bergantins-p3": [0, 0.336, 0, 0.17],
  "cen-lago-bergantins-p4": [0, 0.071, 1, 0.529],
};
const BD: Record<string, number[]> = { ...(BORDAS as Record<string, number[]>), ...BD3 };
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
// câmera dentro do que as fatias cobrem (bordas: [cima, direita, baixo, esquerda]); fatia sem medida conta como cheia
const lim = (c: Cena, x: number, y: number, z: number): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  DS[c.n].forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`cen-${c.n}-p${i}`] ?? [1, 1, 1, 1];
    const sx = 0.075 * c.Hs * d, sy = 0.05 * c.Hs * d, mx = 96 * (d - z), my = 54 * (d - z);
    if (b[3] > 0.02) xl = Math.max(xl, mx - sx + 4);
    if (b[1] > 0.02) xh = Math.min(xh, sx - mx - 4);
    if (b[0] > 0.02) yl = Math.max(yl, my - sy + 4);
    if (b[2] > 0.02) yh = Math.min(yh, sy - my - 4);
  });
  return [Math.max(xl, Math.min(xh, x)), Math.max(yl, Math.min(yh, y))];
};
const kc = (c: Cena, t: number, p: V2, z: number, e?: Key[5]): Key => { const [x, y] = lim(c, p[0], p[1], z); return [t, x, y, z, 0, e]; };
const kl = (t: number, p: V2, z: number, e?: Key[5]): Key => [t, p[0], p[1], z, 0, e]; // sem limite (sala de 1561, como no cap. A)
const cam3 = (k: Key): Cam => [k[1], k[2], k[3]];
const merg = (t0: number, t1: number, de: Cam, alvo: V2, d: number, hp: number, Hs: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / Hs), d0 = d - de[2], d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
const mid = (a: V2, b: V2, f = 0.5): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

// ---------- gente ----------
const fig = (c: Cena, f: Fg, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, f.px, f.py, f.d);
  return Pg(f.src, x, y, f.d, (f.hp * kp(c) * f.d) / F, { flip: f.flip, ...extra });
};
const em = (c: Cena, f: Fg, fx: number, fy: number): V2 => {
  const h = f.hp, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number): Fg => ({ ...f, px });
// caminho: x da pintura em função do tempo (pontos [t, x]); parado entre dois pontos iguais
type Cm = [number, number][];
const px_ = (t: number, P: Cm) => {
  if (t <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++) if (t < P[i][0]) return P[i - 1][1] + ((P[i][1] - P[i - 1][1]) * (t - P[i - 1][0])) / (P[i][0] - P[i - 1][0]);
  return P[P.length - 1][1];
};
const anda_ = (t: number, P: Cm) => { for (let i = 1; i < P.length; i++) if (t >= P[i - 1][0] && t < P[i][0]) return P[i][1] !== P[i - 1][1]; return false; };
const emT = (c: Cena, f: Fg, P: Cm, t: number, fx: number, fy: number) => em(c, at(f, px_(t, P)), fx, fy);
// andar pelo caminho (fig com px 0): desloca, pula e balança só enquanto anda
const anda = (c: Cena, P: Cm, amp = 6, fr = 7.5, rot = 1.5) => (t: number): Mv => {
  const m = anda_(t, P);
  return { dx: px_(t, P) * kp(c), dy: m ? -Math.abs(Math.sin(t * fr)) * amp * kp(c) : 0, rot: m ? rot * Math.sin(t * fr) : 0 };
};
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (k: number, a = 1.0) => (t: number): Mv => ({ rot: a * Math.sin(t * (2.3 + k * 0.31) + k), s: 1 + 0.009 * Math.sin(t * (5.0 + k * 0.4) + k) });
// duas poses alternadas no ritmo do gesto (começa em b, termina em a)
const alterna = (t0: number, t1: number, per: number, a: string, b: string): Tr => {
  const out: Tr = [];
  for (let t = t0, i = 0; t < t1 - 1e-6; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
// ciclo de passo em cada trecho andado do caminho; parado, fica em a
const ciclo = (P: Cm, per: number, a: string, b: string): Tr => {
  const out: Tr = [];
  for (let i = 1; i < P.length; i++) if (P[i][1] !== P[i - 1][1]) out.push(...alterna(P[i - 1][0], P[i][0], per, a, b));
  return out;
};
const png = (s: string) => s + ".png";

// ---------- peças em HTML ----------
const doQuadro = (sx: number, sy: number, d: number, c: Cam): V2 => [c[0] + ((sx - 960) * (d - c[2])) / F, c[1] + ((sy - 540) * (d - c[2])) / F];
const htmlS = (r: (w: number, h: number) => React.ReactNode, sx: number, sy: number, d: number, Ws: number, Hs: number, c: Cam, extra: Partial<Layer> = {}) => {
  const [x, y] = doQuadro(sx, sy, d, c);
  return H(r, x, y, d, (Ws * (d - c[2])) / F, (Hs * (d - c[2])) / F, extra);
};
// HTML com centro no ponto (px, py) da pintura, tamanho (wp, hp) em px da pintura
const htmlC = (c: Cena, r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(c, px, py, d);
  return H(r, x, y, d, (wp * kp(c) * d) / F, (hp * kp(c) * d) / F, extra);
};
// HTML com centro num ponto de mundo
const htmlW = (r: (w: number, h: number) => React.ReactNode, P: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}) => H(r, P[0], P[1], d, ww, hw, extra);
// camada presa à tela (segue a câmera): chuva, noite
const tela = (cam: Key[], d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: render(2400, 1350), w: 2400, h: 1350, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const Num: React.FC<{ w: number; h: number; a: number; txt: string; cor: string; sai?: number }> = ({ w, h, a, txt, cor, sai }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - a) / 0.2)), o = sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.3);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.85)`, opacity: o,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
const FONTE: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
// papel com a prova real (arquivo/<s>.jpg): papel creme, sem selo, entra deslizando e sai
const Papel: React.FC<{ w: number; h: number; s: string; a: number; sai?: number }> = ({ w, h, s, a, sai }) => {
  const NOW = useNow(), e = outC((NOW - a) / 0.35) * (sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.3));
  return (
    <div style={{ width: w, height: h, padding: h * 0.035, boxSizing: "border-box", background: "#efe2c2", borderRadius: h * 0.012,
      boxShadow: "0 14px 40px rgba(10,5,0,.6)", opacity: clamp(e * 1.4), transform: `translateY(${(1 - e) * h * 0.25}px) rotate(${-1.2 + (1 - e) * 4}deg)` }}>
      <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} />
    </div>
  );
};
// portal: a pintura do cenário seguinte (montada pelas fatias, com quem já estará nele) num objeto; abre até cobrir tudo em t1
const Portal: React.FC<{ w: number; h: number; c: Cena; figs: Fg[]; t0: number; t1: number; rx: number; ry: number; borda: string }> =
  ({ w, h, c, figs, t0, t1, rx, ry, borda }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            {DS[c.n].map((_, i) => <Img key={i} src={staticFile(`${FRAME.dir}prof/cen-${c.n}-p${i}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />)}
            {figs.map((f, i) => {
              const ph = f.hp, pw = ph * asp(f.src);
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: f.px - ph * 0.21, top: f.py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                    background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                  <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: f.px - pw / 2, top: f.py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: 0.5 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.45), rgba(255,255,255,0) 45%, rgba(120,90,60,.35))" }} />
        </div>
      </div>
    );
  };
// camada do portal com centro num ponto de mundo P, na profundidade d; hp = altura em px de tela com a câmera em z = 0
const portalW = (P: V2, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (P[0] * F) / d, y: (P[1] * F) / d, d, sharp: true, ...extra });
const BORDA_AGUA = "radial-gradient(ellipse, rgba(30,50,70,0) 55%, rgba(30,50,70,.75) 72%, rgba(30,50,70,0) 100%)";
const BORDA_OURO = "radial-gradient(ellipse, rgba(255,200,80,0) 52%, rgba(255,205,90,.95) 68%, rgba(255,200,80,0) 100%)";
const BORDA_FOGO = "radial-gradient(ellipse, rgba(255,140,40,0) 50%, rgba(255,150,50,.9) 68%, rgba(255,120,30,0) 100%)";
const BORDA_FUMO = "radial-gradient(ellipse, rgba(235,235,235,0) 50%, rgba(240,240,240,.9) 70%, rgba(235,235,235,0) 100%)";

// chuva (camada de tela)
const Chuva: React.FC<{ w: number; h: number; n?: number; forca?: number }> = ({ w, h, n = 140, forca = 1 }) => {
  const NOW = useNow();
  const r = (i: number, j: number) => ((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {Array.from({ length: n }, (_, i) => {
        const len = 34 + r(i, 1) * 60, v = 1700 + r(i, 2) * 900, y = ((r(i, 4) * (h + 240) + NOW * v) % (h + 240)) - 120;
        const x = r(i, 3) * (w + 240) - 120 - y * 0.14;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.14} y2={y + len} stroke={`rgba(200,214,228,${(0.16 + 0.22 * r(i, 6)) * forca})`} strokeWidth={1.4 + r(i, 5) * 1.4} strokeLinecap="round" />;
      })}
    </svg>
  );
};
// véu de cor preso à tela (noite que cai, madrugada)
const Veu: React.FC<{ w: number; h: number; cor: string; a: (t: number) => number }> = ({ w, h, cor, a }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: cor, opacity: a(NOW) }} />;
};
// anéis na água a partir de a (n anéis defasados)
const Aneis: React.FC<{ w: number; h: number; a: number; dur?: number; n?: number; laco?: boolean }> = ({ w, h, a, dur = 1.5, n = 3, laco }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        let p = (NOW - a - i * 0.4) / dur;
        if (laco) p = ((p % 1) + 1) % 1;
        if (p < 0 || p > 1) return null;
        return <div key={i} style={{ position: "absolute", left: w * (0.5 - 0.5 * p), top: h * (0.5 - 0.5 * p), width: w * p, height: h * p, borderRadius: "50%",
          border: `${Math.max(1.5, w * 0.012)}px solid rgba(215,228,238,${0.75 * (1 - p)})` }} />;
      })}
    </div>
  );
};
// respingo: coroa de gotas e espuma por 0,6 s a partir de a
const Respingo: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), p = (NOW - a) / 0.6;
  if (p < 0 || p > 1) return null;
  return (
    <svg width={w} height={h} viewBox="-50 -100 100 100" style={{ overflow: "visible" }}>
      <ellipse cx={0} cy={-4} rx={34 * (0.4 + p)} ry={7 * (0.4 + p)} fill={`rgba(230,238,245,${0.75 * (1 - p)})`} />
      {Array.from({ length: 11 }, (_, i) => {
        const ang = -Math.PI * (0.12 + 0.76 * (i / 10)), v = 70 + ((i * 37) % 30), x = Math.cos(ang) * v * p, y = Math.sin(ang) * v * p + 160 * p * p;
        return <circle key={i} cx={x} cy={y} r={3.2 * (1 - p * 0.6)} fill={`rgba(225,235,245,${0.9 * (1 - p)})`} />;
      })}
    </svg>
  );
};
// bolhas subindo e estourando na linha d'água entre a e b
const Bolhas: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow();
  if (NOW < a || NOW > b) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 7 }, (_, i) => {
        const p = ((NOW - a) * (0.9 + i * 0.13) + i * 0.37) % 1, x = 0.2 + ((i * 0.61) % 1) * 0.6;
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${50 - 6 * Math.sin(p * Math.PI)}%`, width: w * 0.05 * (0.5 + p), height: w * 0.05 * (0.5 + p),
          borderRadius: "50%", border: "1.5px solid rgba(225,235,245,.8)", opacity: 1 - p, transform: "translate(-50%,-50%)" }} />;
      })}
    </div>
  );
};
// recorte que afunda: a linha d'água fica fixa (wl = fração da caixa); a imagem desce sink(t) (fração) por baixo dela
const Afunda: React.FC<{ w: number; h: number; src: string; wl: number; sink: (t: number) => number; flip?: boolean; troca?: Tr }> = ({ w, h, src: s0, wl, sink, flip, troca }) => {
  const NOW = useNow(), s = sink(NOW), src = (troca ?? []).reduce((a, [t, n]) => (NOW >= t ? n : a), s0);
  const m = `linear-gradient(to bottom, #000 0, #000 ${(wl - 0.015) * 100}%, transparent ${(wl + 0.01) * 100}%)`;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: m, maskImage: m }}>
        <Img src={staticFile(FRAME.dir + src + ".png")} maxRetries={10} style={{ position: "absolute", left: 0, top: s * h, width: w, height: h, transform: flip ? "scaleX(-1)" : undefined }} />
      </div>
    </div>
  );
};
// brilho de fogo: disco radial que pulsa; em `soco` dá um clarão (Ardía)
const Brilho: React.FC<{ w: number; h: number; cor: string; a?: (t: number) => number; soco?: number }> = ({ w, h, cor, a, soco }) => {
  const NOW = useNow(), base = a ? a(NOW) : 1, fl = 0.82 + 0.1 * Math.sin(NOW * 13.1) + 0.08 * Math.sin(NOW * 7.3);
  const sc = soco === undefined ? 0 : Math.exp(-Math.max(0, NOW - soco) / 0.35) * (NOW >= soco ? 1 : 0);
  return <div style={{ width: w, height: h, borderRadius: "50%", background: `radial-gradient(circle, ${cor} 0%, rgba(255,120,30,0) 68%)`,
    opacity: clamp(base * fl + sc), transform: `scale(${1 + 0.6 * sc})`, mixBlendMode: "screen" }} />;
};
// vapor saindo da portinha: lufadas brancas que sobem e se desfazem
const Vapor: React.FC<{ w: number; h: number; forca?: number }> = ({ w, h, forca = 1 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 7 }, (_, i) => {
        const p = (NOW * 0.32 + i / 7) % 1, x = 0.5 + 0.18 * Math.sin(i * 2.1 + NOW * 0.6) * p;
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${(1 - p) * 82}%`, width: w * (0.25 + 0.5 * p), height: w * (0.25 + 0.5 * p),
          transform: "translate(-50%,-50%)", borderRadius: "50%", background: "radial-gradient(circle, rgba(240,240,240,.55), rgba(240,240,240,0) 70%)",
          opacity: forca * Math.sin(Math.PI * p) * 0.85, filter: `blur(${w * 0.03}px)` }} />;
      })}
    </div>
  );
};
// sombras compridas de homens de capacete e lança atravessando o chão do pátio (ninguém visível)
const Sombras: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), p = lin(NOW, a, b);
  return (
    <svg width={w} height={h} viewBox="0 0 1000 300" preserveAspectRatio="none" style={{ overflow: "visible", filter: "blur(3px)" }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = -420 + i * 170 + 760 * p + 18 * Math.sin(NOW * 3 + i), y = 70 + ((i * 53) % 160);
        return (
          <g key={i} transform={`translate(${x},${y}) skewX(-28)`} opacity={0.72 * lin(NOW, a, a + 0.6)}>
            <rect x={0} y={-9} width={230} height={18} rx={9} fill="#0c1018" />
            <circle cx={250} cy={0} r={17} fill="#0c1018" />
            <rect x={-40} y={-26} width={340} height={4} fill="#0c1018" transform="rotate(-6)" />
          </g>
        );
      })}
    </svg>
  );
};
// sol da lenda (Tonatiuh): disco dourado com raios girando devagar
const Sol: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), e = outC((NOW - a) / 0.8);
  if (NOW < a) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: e, transform: `scale(${0.7 + 0.3 * e}) rotate(${(NOW - a) * 6}deg)`, mixBlendMode: "screen" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,236,170,.95) 0%, rgba(255,200,90,.7) 22%, rgba(255,170,60,0) 62%)" }} />
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: w * 0.48, height: w * 0.02, transformOrigin: "0 50%",
          transform: `rotate(${i * 30}deg) translateX(${w * 0.12}px)`, background: "linear-gradient(90deg, rgba(255,220,130,.75), rgba(255,220,130,0))" }} />
      ))}
    </div>
  );
};
const S: Shot[] = [];

// =====================================================================================================================
// F1 · T_F → 552,3 · falas 64–65 · o pátio do palácio de Axayácatl. «Entraron a la ciudad…» os cavaleiros entram pela
// esquerda (Cortés, o cavalo pelo cabresto, o soldado de lança), «hierro» na armadura, «caballo» o tordilho, «perros» o
// alano gigante para e vira a cabeça; «Durante meses vivieron en el palacio…» a câmera recua e mostra o pátio onde eles
// moram; «nosotros les llevábamos guajolotes y tortillas» entram a mulher do cesto e o homem do peru; «Ellos pedían oro.
// Siempre oro.» o soldado estende a mão e morde o disco de ouro (impacto em «oro»).
// =====================================================================================================================
const CP: Cena = { n: "palacio-axayacatl", Hs: 1400 };
const CORT1: Fg = { src: "cortes-caballo", px: 0, py: 842, d: 8.05, hp: 500 };
const MAY1: Fg = { src: "mayordomo-caballo", px: 0, py: 806, d: 8.15, hp: 420 };
const BER1: Fg = { src: "bernal-joven", px: 0, py: 878, d: 7.95, hp: 470 };
const PER1: Fg = { src: "perro-alano", px: 0, py: 905, d: 7.9, hp: 250 };
const xC1: Cm = [[531.0, -320], [534.6, 470], [538.2, 640], [542.8, 1380], [544.6, 1950]];
const xM1: Cm = [[531.9, -440], [535.5, 170], [538.6, 400], [543.8, 1300], [545.6, 1950]];
const xB1: Cm = [[533.0, -260], [537.4, 300], [541.4, 880], [543.6, 1330]];
const xP1: Cm = [[538.25, -340], [540.25, 300], [541.8, 300], [544.2, 1300], [545.4, 1950]];
const TOR2: Fg = { src: "mujer-tortillas", px: 0, py: 826, d: 8.1, hp: 390 };
const GUA2: Fg = { src: "hombre-guajolote", px: 0, py: 862, d: 7.98, hp: 400 };
const xT2: Cm = [[545.6, -260], [549.4, 560]];
const xG2: Cm = [[546.2, -330], [549.8, 330]];
const SOL2: Fg = { src: "soldado-muerde-2", px: 1060, py: 836, d: 8.05, hp: 420 };
const T2 = 552.4, T3 = 553.3; // fim do impacto em «oro» → mergulho no disco de ouro erguido → o mercado
const CM: Cena = { n: "mercado-tlatelolco", Hs: 1400 };
const XOC3: Fg = { src: "xochitl-flores", px: 760, py: 806, d: 8.4, hp: 390 };
const SOL3: Fg = { src: "soldado-muerde-3", px: 1010, py: 812, d: 8.4, hp: 420 };
const L1 = (): Layer[] => [
  ...cen(CP, true),
  fig(CP, CORT1, { life: 0, from: 530.95, to: 544.7, semPop: true, swap: ciclo(xC1, 0.42, png("cortes-caballo"), png("cortes-caballo-2")), mv: anda(CP, xC1, 4, 7.2, 0.8) }),
  fig(CP, MAY1, { life: 0, from: 531.85, to: 545.7, semPop: true, swap: ciclo(xM1, 0.4, png("mayordomo-caballo"), png("mayordomo-caballo-2")), mv: anda(CP, xM1, 4, 7.6, 0.8) }),
  fig(CP, BER1, { life: 0, from: 532.95, semPop: true, mv: soma(anda(CP, xB1, 6, 7.8), vida(3, 0.6)),
    swap: [...ciclo(xB1, 0.38, png("bernal-joven"), png("bernal-joven-2")), [543.6, png("bernal-joven-2")], [546.9, png("bernal-joven")], [550.2, png("bernal-joven-2")]] }),
  fig(CP, PER1, { life: 0, from: 538.2, to: 545.5, semPop: true, mv: anda(CP, xP1, 4, 8.4, 1.0),
    swap: [...alterna(538.25, 540.25, 0.36, png("perro-alano"), png("perro-alano-2")), [540.4, png("perro-alano-2")], ...alterna(541.8, 545.4, 0.36, png("perro-alano"), png("perro-alano-2"))] }),
  fig(CP, TOR2, { life: 0, from: 545.4, semPop: true, mv: soma(anda(CP, xT2, 6, 7.6), vida(5, 0.5)),
    swap: [...ciclo(xT2, 0.4, png("mujer-tortillas"), png("mujer-tortillas-2")), [551.2, png("mujer-tortillas-2")]] }),
  fig(CP, GUA2, { life: 0, from: 546.0, semPop: true, mv: soma(anda(CP, xG2, 6, 7.3), vida(6, 0.5)),
    swap: [...ciclo(xG2, 0.42, png("hombre-guajolote"), png("hombre-guajolote-2")), [551.6, png("hombre-guajolote-2")]] }),
  // o soldado que mora no palácio: admira o ouro, guarda, pede com a mão aberta, morde (impacto), ergue o disco contra a luz
  fig(CP, SOL2, { life: 0, from: 541.0, mv: soma(vida(7, 0.8), (t) => ({ rot: -3 * Math.exp(-Math.pow((t - 551.84) / 0.12, 2)) })),
    swap: [[544.6, png("soldado-muerde")], [547.9, png("soldado-muerde-3")], [551.78, png("soldado-muerde")], [552.42, png("soldado-muerde-2")]] }),
];
{
  const K1z = kc(CP, T2, em(CP, SOL2, 0.5, 0.15), 4.4, "l");
  S.push({ a: T_F, b: T2, fade: 0, focus: 8.1, hits: [551.78], atmos: { poeira: 10, seed: 64, raios: { x: 0.7, ang: 14, forca: 0.25 } },
    cam: [kc(CP, T_F - U, [0, 0], 0), kc(CP, 532.1, Wp(CP, 420, 650, 8.29), 0.7, "io"),
      kc(CP, 533.6, emT(CP, CORT1, xC1, 533.6, 0.5, 0.3), 2.3, "io"), kc(CP, 534.7, emT(CP, CORT1, xC1, 534.7, 0.5, 0.3), 2.5, "l"),
      kc(CP, 535.75, emT(CP, CORT1, xC1, 535.75, 0.46, 0.24), 4.4, "io"), kc(CP, 536.4, emT(CP, CORT1, xC1, 536.4, 0.46, 0.25), 4.5, "l"),
      kc(CP, 537.15, emT(CP, MAY1, xM1, 537.15, 0.62, 0.16), 4.0, "io"), kc(CP, 538.25, emT(CP, MAY1, xM1, 538.25, 0.64, 0.18), 4.1, "l"),
      kc(CP, 539.3, emT(CP, PER1, xP1, 539.3, 0.7, 0.35), 3.4, "io"), kc(CP, 540.35, em(CP, at(PER1, 300), 0.76, 0.32), 4.3, "io"),
      kc(CP, 541.6, em(CP, at(PER1, 300), 0.76, 0.33), 4.4, "l"),
      kc(CP, 543.3, Wp(CP, 820, 620, 8.29), 0.6, "io"), kc(CP, 545.4, Wp(CP, 760, 580, 8.29), 0.9, "l"),
      kc(CP, 547.0, Wp(CP, 330, 700, 8.1), 2.0, "io"), kc(CP, 548.35, emT(CP, GUA2, xG2, 548.35, 0.6, 0.3), 3.5, "io"),
      kc(CP, 549.25, emT(CP, TOR2, xT2, 549.25, 0.35, 0.3), 3.4, "io"), kc(CP, 550.45, em(CP, SOL2, 0.55, 0.3), 3.2, "io"),
      kc(CP, 551.78, em(CP, SOL2, 0.56, 0.18), 4.3, "o"), K1z],
    layers: L1() });
  // F1b · 552,3 → 553,3 · o mesmo pátio sem o resto do impacto: mergulho no disco de ouro que ele ergue (o mercado dentro)
  const de: Cam = [K1z[1], K1z[2], K1z[3] + 0.3], OURO_P = em(CP, SOL2, 0.3, 0.066), dP = SOL2.d - 0.1;
  S.push({ a: T2, b: T3, fade: 0, focus: 8.1, layers: [...L1(),
    portalW(OURO_P, dP, 30, (w, h) => <Portal w={w} h={h} c={CM} figs={[XOC3, SOL3]} t0={552.45} t1={T3 - U} rx={22} ry={33} borda={BORDA_OURO} />, { from: 552.45 })],
    cam: [[T2, de[0], de[1], de[2], 0, "l"], ...merg(552.5, T3 - U, de, OURO_P, dP, 30, CM.Hs)] });
}

// =====================================================================================================================
// F3 · 553,3 → 561,1 · fala 66 · o mercado: Xóchitl oferece o maço de cempasúchil ao soldado; «como niños» ela ri com a
// mão na boca; «todo lo que brillaba lo querían morder» ele morde o ouro. Mergulho no capacete dele → o campo.
// =====================================================================================================================
const T4 = 561.1;
const CC: Cena = { n: "campo-orilla", Hs: 1600 };
const ESP4: Fg = { src: "olea-golpe-2", px: 980, py: 806, d: 9.8, hp: 350 };
const ENE4: Fg = { src: "guerrero-golpe", px: 1300, py: 806, d: 9.8, hp: 410, flip: true };
const CAI4: Fg = { src: "cativo-caido", px: 1300, py: 812, d: 9.8, hp: 140, flip: true };
const LLE4: Fg = { src: "guerrero-lleva", px: 0, py: 806, d: 9.8, hp: 430, flip: true };
const xL4: Cm = [[565.0, -170], [568.6, 420], [570.6, 470]];
{
  const TOR3: Fg = { src: "mujer-tortillas", px: 0, py: 738, d: 8.5, hp: 300 };
  const xT3: Cm = [[553.3, 1130], [561.1, 1330]];
  const K3z = kc(CM, 560.45, em(CM, SOL3, 0.55, 0.17), 4.5, "l");
  const L3 = (): Layer[] => [
    ...cen(CM, true),
    fig(CM, TOR3, { life: 0, semPop: true, sharp: true, swap: alterna(553.3, 561.1, 0.5, png("mujer-tortillas"), png("mujer-tortillas-2")), mv: anda(CM, xT3, 3, 6.3) }),
    fig(CM, XOC3, { life: 0, mv: soma(vida(2, 0.9), (t) => ({ rot: t > 557.2 && t < 559.2 ? 1.5 * Math.sin(t * 9) : 0 })),
      swap: [[557.2, png("xochitl-flores-2")], [559.3, png("xochitl-flores")]] }),
    fig(CM, SOL3, { life: 0, mv: soma(vida(4, 0.8), (t) => ({ rot: -3 * Math.exp(-Math.pow((t - 559.6) / 0.12, 2)) })),
      swap: [[555.7, png("soldado-muerde-2")], [559.45, png("soldado-muerde")], [560.55, png("soldado-muerde-2")]] }),
  ];
  S.push({ a: T3, b: 560.45, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 66 },
    cam: [kc(CM, T3 - U, [0, 0], 0), kc(CM, 554.5, em(CM, XOC3, 0.6, 0.3), 2.5, "io"), kc(CM, 555.5, em(CM, XOC3, 0.62, 0.3), 2.6, "l"),
      kc(CM, 556.4, em(CM, SOL3, 0.5, 0.28), 2.8, "io"), kc(CM, 557.35, Wp(CM, 885, 640, 8.4), 2.0, "io"), kc(CM, 558.4, Wp(CM, 885, 640, 8.4), 2.1, "l"),
      kc(CM, 559.4, em(CM, SOL3, 0.56, 0.17), 4.4, "io"), K3z],
    layers: L3() });
  // F3b · mergulho no capacete (o campo de batalha dentro)
  const de = cam3(K3z), CAP_P = em(CM, at(SOL3, SOL3.px), 0.5, 0.07), dP = SOL3.d - 0.08;
  S.push({ a: 560.45, b: T4, fade: 0, focus: 8.4,
    layers: [...L3(), portalW(CAP_P, dP, 56, (w, h) => <Portal w={w} h={h} c={CC} figs={[ESP4, ENE4]} t0={560.5} t1={T4 - U} rx={30} ry={26}
      borda="radial-gradient(ellipse, rgba(200,205,212,0) 52%, rgba(210,215,222,.9) 68%, rgba(200,205,212,0) 100%)" />, { from: 560.5 })],
    cam: [[560.45, de[0], de[1], de[2], 0, "l"], ...merg(560.5, T4 - U, de, CAP_P, dP, 56, CC.Hs)] });
}

// =====================================================================================================================
// F4 · 561,1 → 570,45 · falas 67–68 · o campo: «no peleaban como nosotros» o soldado de espada diante de um guerreiro;
// «Nosotros… íbamos a traer gente viva» o guerreiro puxa o cativo vivo (dois desenhos); «Ellos iban a quitar la vida»
// a espada desce (impacto em «quitar») e o guerreiro cai. Sem sangue. F4b: mergulho na poça da frente → o pátio do templo.
// =====================================================================================================================
const T5 = 571.6;
const CT: Cena = { n: "patio-templo", Hs: 1400 };
const DAN5a: Fg = { src: "danzantes", px: 700, py: 812, d: 11.6, hp: 300 };
const DAN5b: Fg = { src: "danzantes", px: 440, py: 770, d: 11.65, hp: 250, flip: true };
const TAM5: Fg = { src: "tamborero", px: 1120, py: 772, d: 11.6, hp: 330 };
{
  const K4z = kc(CC, 570.6, em(CC, ESP4, 0.62, 0.3), 2.5, "l");
  const L4 = (): Layer[] => [
    ...cen(CC, true),
    fig(CC, LLE4, { life: 0, from: 565.0, semPop: true, swap: ciclo(xL4, 0.3, png("guerrero-lleva"), png("guerrero-lleva-2")), mv: anda(CC, xL4, 7, 7.5) }),
    // o soldado: ergue a espada (no «peleaban» firma o pé), estoca no «quitar»
    fig(CC, ESP4, { life: 0, mv: soma(vida(2, 0.6), (t) => ({ dx: 40 * kp(CC) * outC(lin(t, 569.88, 570.05)) * (1 - lin(t, 570.3, 570.6)) })),
      swap: [[562.7, png("olea-golpe")], [563.5, png("olea-golpe-2")], [565.6, png("olea-golpe")], [567.4, png("olea-golpe-2")], [569.88, png("olea-golpe")]] }),
    fig(CC, ENE4, { life: 0, to: 570.15, mv: (t) => ({ rot: 1.2 * Math.sin(t * 3.1) - 2.5 * Math.sin(t * 1.3) * lin(t, 562, 563) + 72 * Math.pow(lin(t, 569.95, 570.15), 2),
      dx: 26 * kp(CC) * lin(t, 569.95, 570.15) - 10 * kp(CC) * Math.exp(-Math.pow((t - 562.75) / 0.15, 2)) }) }),
    fig(CC, CAI4, { life: 0, shadow: false, from: 570.15, mv: (t) => ({ dy: -14 * kp(CC) * Math.sin(Math.PI * lin(t, 570.15, 570.3)) }) }),
  ];
  S.push({ a: T4, b: 570.6, fade: 0, focus: 9.8, hits: [569.88], atmos: { poeira: 10, seed: 67 },
    cam: [kc(CC, T4 - U, [0, 0], 0), kc(CC, 562.0, mid(em(CC, ESP4, 0.5, 0.3), em(CC, ENE4, 0.5, 0.3)), 2.0, "io"),
      kc(CC, 563.3, mid(em(CC, ESP4, 0.5, 0.3), em(CC, ENE4, 0.5, 0.3)), 2.15, "l"), kc(CC, 564.6, Wp(CC, 420, 600, 9.8), 1.6, "io"),
      kc(CC, 565.4, Wp(CC, 400, 600, 9.8), 1.7, "l"), kc(CC, 566.6, emT(CC, LLE4, xL4, 566.6, 0.45, 0.35), 2.6, "io"),
      kc(CC, 568.1, emT(CC, LLE4, xL4, 568.1, 0.62, 0.42), 2.9, "io"), kc(CC, 568.6, emT(CC, LLE4, xL4, 568.6, 0.62, 0.42), 2.95, "l"),
      kc(CC, 569.6, mid(em(CC, ESP4, 0.6, 0.3), em(CC, ENE4, 0.5, 0.3), 0.35), 2.4, "io"), kc(CC, 569.88, mid(em(CC, ESP4, 0.6, 0.3), em(CC, ENE4, 0.5, 0.35), 0.4), 2.6, "o"), K4z],
    layers: L4() });
  // F4b · o mesmo campo sem o resto do impacto: a câmera desce à poça da frente e mergulha (o pátio do templo dentro)
  const de: Cam = [K4z[1], K4z[2], K4z[3] + 0.3], POCA = Wp(CC, 1330, 915, 5.8);
  S.push({ a: 570.6, b: T5, fade: 0, focus: 9.8,
    layers: [...L4(), portalW(POCA, 5.8, 130, (w, h) => <Portal w={w} h={h} c={CT} figs={[DAN5b, DAN5a, TAM5]} t0={570.65} t1={T5 - U} rx={40} ry={24} borda={BORDA_AGUA} />, { from: 570.65 })],
    cam: [[570.6, de[0], de[1], de[2], 0, "l"], kc(CC, 570.95, [POCA[0] - 40, POCA[1] - 120], 1.6, "io"), ...merg(571.0, T5 - U, [lim(CC, POCA[0] - 40, POCA[1] - 120, 1.6)[0], lim(CC, POCA[0] - 40, POCA[1] - 120, 1.6)[1], 1.6], POCA, 5.8, 130, CT.Hs)] });
}

// =====================================================================================================================
// F5 · 571,6 → 578,1 · fala 69 (1) · Tóxcatl: o pátio do templo em festa, os dançarinos sem armas e o tambor (dois
// desenhos cada, no ritmo); impacto em «Tóxcatl»; «sin armas» a câmera pousa nas mãos vazias, com os leques. No fim a
// luz do portão aberto escurece: a sombra dos que vão entrar.
// =====================================================================================================================
{
  const dança = (k: number) => (t: number): Mv => ({ dy: -Math.abs(Math.sin(t * 7.85 + k)) * 7 * kp(CT), dx: 5 * kp(CT) * Math.sin(t * 3.9 + k), rot: 1.6 * Math.sin(t * 7.85 + k) });
  S.push({ a: T5, b: 578.4, fade: 0, focus: 11.6, hits: [573.6], atmos: { poeira: 12, seed: 69, raios: { x: 0.18, ang: -18, forca: 0.35 } },
    cam: [kc(CT, T5 - U, [0, 0], 0), kc(CT, 572.6, Wp(CT, 620, 640, 11.6), 1.3, "io"), kc(CT, 573.6, em(CT, DAN5a, 0.5, 0.38), 3.0, "o"),
      kc(CT, 574.4, em(CT, DAN5a, 0.5, 0.38), 3.1, "l"), kc(CT, 575.2, Wp(CT, 1060, 560, 11.8), 1.5, "io"), kc(CT, 576.2, em(CT, TAM5, 0.5, 0.35), 3.6, "io"),
      kc(CT, 576.9, em(CT, TAM5, 0.5, 0.36), 3.7, "l"), kc(CT, 577.75, em(CT, DAN5a, 0.5, 0.48), 4.6, "io"), kc(CT, 578.4, em(CT, DAN5a, 0.48, 0.48), 4.75, "l")],
    layers: [
      ...cen(CT, true),
      fig(CT, DAN5b, { life: 0, semPop: true, mv: dança(1.3), swap: alterna(T5, 578.5, 0.44, png("danzantes"), png("danzantes-2")) }),
      fig(CT, DAN5a, { life: 0, semPop: true, mv: dança(0), swap: alterna(T5 + 0.1, 578.5, 0.4, png("danzantes"), png("danzantes-2")) }),
      fig(CT, TAM5, { life: 0, semPop: true, mv: (t) => ({ dy: -Math.abs(Math.sin(t * 8.7)) * 3 * kp(CT) }), swap: alterna(T5, 578.5, 0.36, png("tamborero"), png("tamborero-2")) }),
      // a sombra que entra pelo portão aberto (577,4 →): o chão diante do portão escurece
      htmlC(CT, (w, h) => <Veu w={w} h={h} cor="radial-gradient(ellipse at 30% 50%, rgba(10,12,20,.85), rgba(10,12,20,0) 70%)" a={(t) => 0.75 * lin(t, 577.7, 578.4)} />,
        360, 830, 11.7, 700, 260),
    ] });
}

// =====================================================================================================================
// F6 · 578,1 → 582,18 · fala 69 (2) · corte seco em «Cerraron» (pancada): o portão fechado, luz fria, as sombras das lanças
// atravessando o chão; ninguém visível. «A los que bailaban» corta para o velho.
// =====================================================================================================================
const CX: Cena = { n: "patio-cerrado", Hs: 1600 };
const TAMB8: Fg = { src: "obj-tambor-caido", px: 830, py: 888, d: 5.85, hp: 135 }; // py 880→888: o corpo encosta na sombra (o ponto mais baixo do recorte é a pétala)
S.push({ a: 578.4, b: 582.45, fade: 0, focus: 11.9, atmos: { poeira: 6, seed: 70 },
  cam: [kc(CX, 578.4, Wp(CX, 360, 470, 23.9), 2.2), kc(CX, 579.6, Wp(CX, 380, 480, 23.9), 2.35, "l"), kc(CX, 580.6, Wp(CX, 760, 760, 11.9), 1.6, "io"),
    kc(CX, 581.6, Wp(CX, 900, 780, 11.9), 1.7, "l"), kc(CX, 582.45, Wp(CX, 980, 790, 11.9), 1.75, "l")],
  layers: [...cen(CX), htmlC(CX, (w, h) => <Sombras w={w} h={h} a={578.45} b={582.6} />, 760, 800, 11.85, 1500, 300)] });

// =====================================================================================================================
// A SALA DE 1561 (cortes secos curtos: o velho falando com o frei). Mesma geometria do capítulo A (cen-colegio-1561 sem a
// fatia da frente, só o piso dela); tinteiro = peça obj-tinteiro na profundidade da mesa, folha deitada com sombra.
// =====================================================================================================================
const CS: Cena = { n: "colegio-1561", Hs: 1400 };
const VIE: Fg = { src: "viejo-habla", px: 461, py: 819, d: 9.0, hp: 375 };
const FRA: Fg = { src: "sahagun-escribe", px: 822, py: 819, d: 9.0, hp: 360 };
const ESC: Fg = { src: "escriba", px: 1106, py: 812, d: 9.05, hp: 345 };
const VF = em(CS, VIE, 0.573, 0.16), FF = em(CS, FRA, 0.399, 0.135), EF = em(CS, ESC, 0.454, 0.192);
const PENA = em(CS, FRA, 0.14, 0.2), PAPF = Wp(CS, 668, 432, 9.0);
const Recorte: React.FC<{ w: number; h: number; src: string; y0: number }> = ({ w, h, src, y0 }) => (
  <Img src={staticFile(FRAME.dir + src)} maxRetries={10} style={{ width: w, height: h, display: "block", clipPath: `inset(${y0 * 100}% 0 0 0)` }} />
);
const Folha: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = clamp(0.35 + (NOW - t0) * 0.08);
  return (
    <svg width={w} height={h} viewBox="0 0 100 60" style={{ overflow: "visible" }}>
      <defs><filter id="sombraFolhaF" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <polygon points="15,31 87,29 99,59 1,60" fill="rgba(30,18,8,.55)" filter="url(#sombraFolhaF)" />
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
const escreve = (amp: number, on: (t: number) => boolean) => (t: number): Mv => (on(t) ? { rot: amp * Math.sin(t * 13), dy: -amp * Math.abs(Math.sin(t * 11)) } : { rot: 0.5 * Math.sin(t * 2.4) });
type Sala = { a: number; vie: Tr; fra: Tr; esc: Tr; escreveFra?: (t: number) => boolean; extra?: Layer[] };
const sala = (o: Sala): Layer[] => [
  FONTE,
  ...cen(CS).slice(0, 4),
  { html: <Recorte w={2100} h={1400} src="prof/cen-colegio-1561-p4.png" y0={0.8} />, w: 2100, h: 1400, x: 0, y: 0, d: DS["colegio-1561"][4] },
  fig(CS, { src: "obj-tinteiro", px: 606, py: 556, d: 9.165, hp: 56 }, { life: 0, shadow: true }),
  htmlC(CS, (w, h) => <Folha w={w} h={h} t0={o.a} />, 722, 560, 9.168, 58, 28),
  fig(CS, { ...ESC, src: o.esc[0][1] }, { life: 0.5, swap: o.esc.slice(1).map(([t, s]) => [t, png(s)] as [number, string]), mv: escreve(1.1, (t) => t > o.a + 0.4) }),
  fig(CS, { ...FRA, src: o.fra[0][1] }, { life: 0.4, swap: o.fra.slice(1).map(([t, s]) => [t, png(s)] as [number, string]), mv: escreve(1.3, o.escreveFra ?? (() => false)) }),
  fig(CS, { ...VIE, src: o.vie[0][1] }, { life: 0.5, swap: o.vie.slice(1).map(([t, s]) => [t, png(s)] as [number, string]) }),
  ...(o.extra ?? []),
];

// F7 · 582,18 → 584,28 · «A los que bailaban, padre.» o velho se inclina para o frei; o frei para a pena e olha
S.push({ a: 582.45, b: 584.75, fade: 0, focus: 9.0,
  cam: [kl(582.45, [mid(VF, FF, 0.42)[0], mid(VF, FF, 0.42)[1] + 40], 3.7), kl(584.75, [mid(VF, FF, 0.45)[0], mid(VF, FF, 0.45)[1] + 42], 4.05, "l")],
  layers: sala({ a: 582.45, vie: [[0, "viejo-inclina"], [583.7, "viejo-habla"]], fra: [[0, "sahagun-escribe-2"], [583.3, "sahagun-escribe-4"]],
    esc: [[0, "escriba-3"], [584.0, "escriba"]] }) });

// F8 · 584,28 → 587,1 · «Al que tocaba el tambor.» corte seco de volta: o tambor tombado no chão do pátio fechado, pétalas;
// a câmera desce devagar até o couro e mergulha nele (o palácio dentro)
const T9 = 587.1;
const CP2: Cena = { n: "palacio-axayacatl", Hs: 1400 };
const GW9a: Fg = { src: "guerreros-mercado", px: 400, py: 884, d: 7.95, hp: 400 };
const GW9b: Fg = { src: "guerreros-mercado", px: 1170, py: 900, d: 7.9, hp: 410, flip: true };
{
  const K8 = kc(CX, 586.35, em(CX, TAMB8, 0.2, 0.5), 3.2, "io");
  const COURO = em(CX, TAMB8, 0.15, 0.5), dP = TAMB8.d - 0.04;
  S.push({ a: 584.75, b: T9, fade: 0, focus: 6.0,
    cam: [kc(CX, 584.75, Wp(CX, 790, 760, 11.9), 1.6), kc(CX, 585.7, em(CX, TAMB8, 0.4, 0.45), 2.6, "io"), K8,
      ...merg(586.42, T9 - U, cam3(K8), COURO, dP, 70, CP2.Hs)],
    layers: [...cen(CX),
      htmlC(CX, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(4,5,9,.97), rgba(4,5,9,.6) 40%, rgba(4,5,9,0) 70%)" }} />, TAMB8.px - 8, TAMB8.py - 6, TAMB8.d + 0.001, 340, 38), // sombra de contato firme (crítico: o tambor flutuava)
      fig(CX, TAMB8, { life: 0, shadow: false }),
      portalW(COURO, dP, 70, (w, h) => <Portal w={w} h={h} c={CP2} figs={[GW9a, GW9b]} t0={586.38} t1={T9 - U} rx={30} ry={40}
        borda="radial-gradient(ellipse, rgba(236,220,180,0) 55%, rgba(236,220,180,.9) 70%, rgba(236,220,180,0) 100%)" />, { from: 586.38 })] });
}

// =====================================================================================================================
// F9 · 587,1 → 595,9 · fala 70 · «Ahí se nos acabó la paciencia. Los encerramos en su palacio.» os guerreiros erguem as
// armas nos degraus; os estrangeiros acuados lá dentro; «un mes después, una noche de finales de junio» a noite cai e os
// braseiros acendem; «intentaron escaparse» mergulho no clarão de uma tocha → a calçada à noite.
// =====================================================================================================================
const T10 = 595.9;
const CN: Cena = { n: "calzada-noche", Hs: 1400 };
const CAN: Fg = { src: "tochtli-canoa", px: 640, py: 562, d: 17.3, hp: 100 };
{
  const BER9: Fg = { src: "bernal-joven-2", px: 640, py: 640, d: 21.2, hp: 175 };
  const SOL9: Fg = { src: "soldado-muerde-3", px: 905, py: 645, d: 21.2, hp: 170 };
  const noite = (t: number) => 0.62 * outC(lin(t, 590.9, 593.6));
  const K9 = kc(CP2, 594.9, em(CP2, GW9a, 0.36, 0.5), 3.4, "io");
  const cam: Key[] = [kc(CP2, T9 - U, [0, 0], 0), kc(CP2, 588.1, em(CP2, GW9a, 0.5, 0.35), 2.4, "io"), kc(CP2, 588.9, em(CP2, GW9a, 0.52, 0.35), 2.5, "l"),
    kc(CP2, 590.2, Wp(CP2, 780, 610, 21.4), 0.9, "io"), kc(CP2, 591.6, Wp(CP2, 775, 615, 21.4), 1.5, "io"),
    kc(CP2, 593.0, Wp(CP2, 770, 615, 21.4), 1.7, "l"), kc(CP2, 594.1, em(CP2, GW9a, 0.4, 0.45), 3.0, "io"), K9];
  const TOCHA = em(CP2, GW9a, 0.36, 0.5); // a tocha erguida pelo guerreiro da frente: o portal nasce no fogo dela
  const camF: Key[] = [...cam, ...merg(595.0, T10 - U, cam3(K9), TOCHA, GW9a.d - 0.1, 60, CN.Hs)];
  S.push({ a: T9, b: T10, fade: 0, focus: (t) => (t < 590.0 ? 8.0 : t < 593.8 ? 11.0 : 8.0), atmos: { poeira: 8, seed: 71 }, cam: camF,
    layers: [
      ...cen(CP2, true),
      fig(CP2, BER9, { life: 0, mv: vida(2, 0.8), swap: [[589.5, png("bernal-joven")], [592.2, png("bernal-joven-2")], [594.6, png("bernal-joven")]] }),
      fig(CP2, SOL9, { life: 0, mv: vida(5, 0.8), swap: [[590.4, png("soldado-muerde-2")], [593.1, png("soldado-muerde-3")]] }),
      ...[0, 1].map((i) => htmlC(CP2, (w, h) => <Brilho w={w} h={h} cor="rgba(255,170,70,.95)" a={(t) => lin(t, 591.6 + i * 0.4, 593.4)} />, [522, 1046][i], 470, 32.5, 150, 150)),
      tela(camF, 7.88, (w, h) => <Veu w={w} h={h} cor="#0b1430" a={noite} />),
      tela(camF, 5.9, (w, h) => <Veu w={w} h={h} cor="radial-gradient(ellipse at 50% 50%, rgba(11,20,48,0) 38%, rgba(11,20,48,1) 62%)" a={(t) => noite(t) * (1 - lin(t, 595.3, 595.85))} />),
      fig(CP2, GW9b, { life: 0, mv: vida(3, 1.0), swap: alterna(T9, T10, 0.9, png("guerreros-mercado"), png("guerreros-mercado-2")) }),
      fig(CP2, GW9a, { life: 0, mv: vida(1, 1.0), swap: alterna(T9 + 0.4, T10, 0.9, png("guerreros-mercado"), png("guerreros-mercado-2")) }),
      htmlW((w, h) => <Brilho w={w} h={h} cor="rgba(255,190,90,.95)" a={(t) => lin(t, 593.2, 594.2)} />, TOCHA, GW9a.d - 0.12, 40, 40),
      portalW(TOCHA, GW9a.d - 0.1, 60, (w, h) => <Portal w={w} h={h} c={CN} figs={[CAN]} t0={594.95} t1={T10 - U} rx={28} ry={36} borda={BORDA_FOGO} />, { from: 594.95 }),
    ] });
}

// =====================================================================================================================
// F10 · 595,9 → 600,56 · falas 70–71 · a calçada à noite, chuva: os estrangeiros fogem pela pedra da frente (Cortés a
// cavalo, aliados correndo); «Yo estaba en ese puente, en una canoa» a câmera voa sobre a pedra até o vão: Tochtli de
// pé na canoa, remo na mão.
// =====================================================================================================================
const remo = (k: number) => (t: number): Mv => ({ rot: 2.2 * Math.sin(t * 2.1 + k), dy: 1.5 * Math.sin(t * 1.7 + k) * kp(CN) });
const chuvaN = (cam: Key[], extra: Partial<Layer> = {}) => tela(cam, 5.2, (w, h) => <Chuva w={w} h={h} />, extra);
{
  const HUY: Fg = { src: "cortes-caballo-huye", px: 0, py: 905, d: 5.85, hp: 330 };
  const TL1: Fg = { src: "tlax-huye", px: 0, py: 915, d: 5.85, hp: 300, flip: true };
  const TL2: Fg = { src: "tlax-huye", px: 0, py: 893, d: 5.9, hp: 290, flip: true };
  const xH: Cm = [[595.9, 150], [599.0, 1250]], xA: Cm = [[595.9, -120], [599.0, 900]], xB: Cm = [[596.3, -300], [599.6, 780]];
  const cam: Key[] = [kc(CN, T10 - U, [0, 0], 0), kc(CN, 596.9, emT(CN, HUY, xH, 596.9, 0.5, 0.35), 1.3, "io"), kc(CN, 597.6, emT(CN, HUY, xH, 597.6, 0.5, 0.35), 1.45, "l"),
    kc(CN, 599.1, em(CN, CAN, 0.43, 0.3), 12.8, "io"), kc(CN, 601.3, em(CN, CAN, 0.43, 0.28), 13.4, "l")];
  S.push({ a: T10, b: 601.3, fade: 0, focus: (t) => (t < 598 ? 6.0 : 17.3), cam,
    layers: [
      ...cen(CN, true),
      fig(CN, CAN, { life: 0, mv: remo(0), swap: [[599.6, png("tochtli-canoa-2")]] }),
      fig(CN, HUY, { life: 0, from: T10 + 0.3, mv: anda(CN, xH, 5, 8.5, 1.2) }),
      fig(CN, TL2, { life: 0, from: T10 + 0.3, semPop: true, swap: ciclo(xB, 0.3, png("tlax-huye"), png("tlax-huye-2")), mv: anda(CN, xB, 8, 10) }),
      fig(CN, TL1, { life: 0, from: T10 + 0.3, semPop: true, swap: ciclo(xA, 0.28, png("tlax-huye"), png("tlax-huye-2")), mv: anda(CN, xA, 8, 10.5) }),
      chuvaN(cam),
    ] });
}

// F11 · 600,56 → 605,3 · «Usted habrá oído lo que cuentan: que el rubio, Alvarado,» o velho aponta para o frei; o frei
// ergue os olhos, depois anota a lenda; o escriba também
S.push({ a: 601.3, b: 605.3, fade: 0, focus: 9.0,
  cam: [kl(601.3, [mid(VF, FF)[0], mid(VF, FF)[1] + 60], 2.6), kl(602.0, [mid(VF, FF)[0] - 10, mid(VF, FF)[1] + 62], 2.75, "l"),
    kl(602.7, [VF[0] + 30, VF[1] + 20], 5.6, "io"), kl(603.9, [VF[0] + 34, VF[1] + 22], 5.75, "l"), kl(604.6, [PENA[0], PENA[1] + 10], 6.2, "io"), kl(605.3, [PENA[0] + 4, PENA[1] + 12], 6.3, "l")],
  layers: sala({ a: 601.3, vie: [[0, "viejo-senala"], [602.6, "viejo-habla"], [604.35, "viejo-inclina"]], fra: [[0, "sahagun-escribe-3"], [602.2, "sahagun-escribe-2"], [603.6, "sahagun-escribe"]],
    esc: [[0, "escriba-2"], [602.9, "escriba-4"], [604.6, "escriba"]], escreveFra: (t) => t > 603.6 }) });

// =====================================================================================================================
// F12 · 605,3 → 611,66 · fala 72 · a lenda, em luz dourada de história contada: o vão d'água à noite, Tochtli na canoa
// olhando para cima; «Tonatiuh, el Sol» um sol nasce do outro lado; «saltó el canal apoyado en su lanza» Alvarado passa
// voando por cima da água, girando sobre a lança fincada (o pé da lança fixo, com anéis).
// =====================================================================================================================
const ALV_PE = Wp(CN, 780, 548, 17.2); // pé da lança na água do vão
const ALV: Fg = { src: "alvarado-salta", px: 0, py: 0, d: 17.2, hp: 108 };
// põe o recorte de Alvarado com o pé da lança (fração 0,93; 1,0 da imagem) no ponto P e gira em volta dele
const alvL = (src: string, P: V2, hp: number, rotF: (t: number) => number, dyF: (t: number) => number, extra: Partial<Layer> = {}, oF: (t: number) => number = () => 1): Layer => {
  const d = ALV.d, hw = (hp * kp(CN) * d) / F, w = hw * asp(src), r = 0.43 * w; // pé da lança a 0,43 w à direita do centro da base
  const L = Pg(src, P[0] - r, P[1], d, hw, { life: 0, shadow: false, ...extra });
  const rl = (r * F) / d; // em unidades da camada
  return { ...L, mv: (t) => { const th = (rotF(t) * Math.PI) / 180; return { rot: rotF(t), dx: rl * (1 - Math.cos(th)), dy: -rl * Math.sin(th) + dyF(t), o: oF(t) }; } };
};
{
  const SOLP = Wp(CN, 900, 330, 39.0);
  const cam: Key[] = [kc(CN, 605.3, em(CN, CAN, 0.4, 0.2), 11.2), kc(CN, 606.4, em(CN, CAN, 0.4, 0.2), 11.4, "l"),
    kc(CN, 607.5, mid(em(CN, CAN, 0.4, 0.1), [ALV_PE[0] + 40, ALV_PE[1] - 160]), 9.6, "io"), kc(CN, 608.7, [ALV_PE[0] - 30, ALV_PE[1] - 80], 11.4, "io"),
    kc(CN, 610.2, [ALV_PE[0] - 5, ALV_PE[1] - 90], 11.8, "l"), kc(CN, 612.4, [ALV_PE[0] + 30, ALV_PE[1] - 85], 12.2, "l")];
  const rotA = (t: number) => -42 + 78 * (0.5 - 0.5 * Math.cos(Math.PI * lin(t, 608.6, 611.4)));
  S.push({ a: 605.3, b: 612.4, fade: 0, focus: 17.3, tone: "sepia(0.9) saturate(1.6) brightness(1.45) contrast(0.9) hue-rotate(-8deg)", cam,
    layers: [
      ...cen(CN, true),
      htmlW((w, h) => <Sol w={w} h={h} a={607.2} />, SOLP, 39.0, 2200, 2200),
      fig(CN, { ...CAN, src: "tochtli-canoa-2" }, { life: 0, mv: remo(1), swap: [[607.9, png("tochtli-canoa")], [610.3, png("tochtli-canoa-2")]] }),
      alvL("alvarado-salta", ALV_PE, ALV.hp, rotA, () => 0, { from: 608.5 }),
      htmlW((w, h) => <Aneis w={w} h={h} a={608.6} dur={1.2} n={3} laco />, [ALV_PE[0], ALV_PE[1] + 2], 17.1, 70, 16, { from: 608.6 }),
      chuvaN(cam, {}),
    ] });
}

// F13 · 611,66 → 613,3 · «Mire.» corte seco: o velho firme, apontando; o frei para a pena
S.push({ a: 612.4, b: 613.05, fade: 0, focus: 9.0,
  cam: [kl(612.4, [VF[0] - 10, VF[1] + 40], 4.9), kl(613.05, [VF[0] - 4, VF[1] + 34], 5.3, "l")],
  layers: sala({ a: 612.4, vie: [[0, "viejo-senala"]], fra: [[0, "sahagun-escribe-2"], [612.75, "sahagun-escribe-4"]], esc: [[0, "escriba-4"], [612.85, "escriba-3"]] }) });

// =====================================================================================================================
// F14 · 613,3 → 637,94 · falas 73–75 (1) · de volta ao vão, em luz de noite (a lenda acabou): Alvarado pendurado na lança
// que não acha o fundo; ela afunda um pouco e ele some (a lenda se desfaz); a página de Bernal entra como papel (legível
// 618–622,6); «Lo que yo sí vi» Tochtli; «Muchos se iban al agua…» os que caem com ouro e afundam; «Uno cayó junto a mi
// canoa» o último cai junto da canoa. Dissolve para o perto (F15).
// =====================================================================================================================
const WL = 548; // linha d'água do vão (py da pintura) na profundidade 17,2
const cai = (src: string, px: number, tCai: number, tAgua: number, hp: number, flip = false, sinkAte = 1.0): Layer[] => {
  // queda (de cima da pedra do outro lado) até a água; depois afunda com a linha d'água fixa
  const f: Fg = { src, px, py: WL, d: 17.2, hp, flip };
  const caindo = fig(CN, { ...f, py: WL + 0.25 * hp }, { life: 0, shadow: false, from: tCai, to: tAgua,
    mv: (t) => { const p = lin(t, tCai, tAgua); return { dy: -kp(CN) * hp * 0.9 * (1 - p * p), rot: (flip ? -1 : 1) * 25 * p, dx: (flip ? -1 : 1) * 30 * kp(CN) * p }; } });
  const [x, y] = Wp(CN, px, WL, 17.2), hw = (hp * kp(CN) * 17.2) / F, ww = hw * asp(src);
  const afunda = htmlW((w, h) => <Afunda w={w} h={h} src={src} wl={0.58} sink={(t) => 0.25 + sinkAte * 0.75 * outC(lin(t, tAgua, tAgua + 2.2))} flip={flip} />,
    [x, y - hw * 0.08], 17.15, ww, hw, { from: tAgua });
  return [caindo, afunda,
    htmlW((w, h) => <Respingo w={w} h={h} a={tAgua} />, [x, y - ww * 0.6], 17.1, ww * 1.2, ww * 1.2, { from: tAgua, to: tAgua + 0.65 }),
    htmlW((w, h) => <Aneis w={w} h={h} a={tAgua + 0.1} dur={1.8} n={3} />, [x, y], 17.12, ww * 1.6, ww * 0.35, { from: tAgua, to: tAgua + 3.0 }),
    htmlW((w, h) => <Bolhas w={w} h={h} a={tAgua + 0.6} b={tAgua + 3.0} />, [x, y], 17.11, ww, ww * 0.3, { from: tAgua + 0.6, to: tAgua + 3.0 })];
};
const T15 = 638.2;
{
  const CANf: Fg = { ...CAN };
  const K618: Key = kc(CN, 618.3, [ALV_PE[0] - 60, ALV_PE[1] - 70], 10.6, "io");
  const cam: Key[] = [kc(CN, 613.05, [ALV_PE[0] - 10, ALV_PE[1] - 95], 12.6), kc(CN, 614.6, [ALV_PE[0] - 10, ALV_PE[1] - 85], 12.8, "l"),
    kc(CN, 616.1, [ALV_PE[0] - 4, ALV_PE[1] - 30], 13.6, "io"), kc(CN, 617.2, [ALV_PE[0] - 4, ALV_PE[1] - 26], 13.7, "l"), K618,
    [622.6, K618[1] + 6, K618[2], K618[3] + 0.1, 0, "l"], kc(CN, 624.1, em(CN, CANf, 0.43, 0.25), 13.0, "io"), kc(CN, 625.6, em(CN, CANf, 0.43, 0.25), 13.1, "l"),
    kc(CN, 626.7, em(CN, CANf, 0.43, 0.18), 14.1, "io"), kc(CN, 628.0, em(CN, CANf, 0.43, 0.2), 14.2, "l"),
    kc(CN, 629.0, Wp(CN, 560, 500, 17.2), 12.0, "io"), kc(CN, 630.8, Wp(CN, 560, 520, 17.2), 12.2, "l"),
    kc(CN, 631.7, Wp(CN, 880, 510, 17.2), 12.4, "io"), kc(CN, 633.3, Wp(CN, 880, 530, 17.2), 12.8, "l"),
    kc(CN, 634.4, em(CN, CANf, 0.4, 0.3), 12.9, "io"), kc(CN, 635.6, em(CN, CANf, 0.4, 0.3), 13.0, "l"),
    kc(CN, 636.7, Wp(CN, 590, 520, 17.2), 13.6, "io"), kc(CN, T15 + 0.2, Wp(CN, 600, 525, 17.2), 14.3, "io")];
  const rot2 = (t: number) => 4 * Math.sin(t * 1.9) + 9 * Math.exp(-Math.pow((t - 616.6) / 0.25, 2));
  S.push({ a: 613.05, b: T15 + 0.2, fade: 0, focus: 17.3, cam,
    layers: [
      FONTE,
      ...cen(CN, true),
      fig(CN, CANf, { life: 0, mv: remo(2), swap: [[615.6, png("tochtli-canoa-2")], [618.4, png("tochtli-canoa")], [620.9, png("tochtli-canoa-2")], [623.6, png("tochtli-canoa")],
        [626.9, png("tochtli-canoa-2")], [629.4, png("tochtli-canoa")], [632.0, png("tochtli-canoa-2")], [634.4, png("tochtli-canoa")], [636.6, png("tochtli-canoa-2")]] }),
      // Alvarado pendurado na lança que não acha o fundo; em «fondo» ela afunda um palmo, e a lenda se desfaz
      alvL("alvarado-salta-2", ALV_PE, ALV.hp, rot2, (t) => 18 * kp(CN) * outC(lin(t, 616.3, 617.0)), { to: 617.0 }, (t) => 1 - lin(t, 616.55, 617.0)),
      htmlW((w, h) => <Aneis w={w} h={h} a={613.05} dur={1.3} n={3} laco />, [ALV_PE[0], ALV_PE[1] + 2], 17.1, 70, 16, { to: 618.4 }),
      ...cai("soldado-cae-agua", 560, 628.75, 629.55, 130),
      ...cai("soldado-cae-agua-2", 880, 631.05, 631.7, 125, true),
      ...cai("soldado-cae-agua-2", 560, 636.25, 636.95, 125, false, 0.25),
      htmlS((w, h) => <Papel w={w} h={h} s="bernal-1632" a={617.45} sai={623.4} />, 1290, 540, 13.0, 430, 606, cam3(K618), { from: 617.45, to: 623.8 }),
      chuvaN(cam),
    ] });
}

// =====================================================================================================================
// F15 · 637,94 → 657,0 · falas 75 (2)–76 · perto, na canoa: «A un palmo» a mão dele a um palmo da cabeça do que afunda;
// «Lo agarré del pelo» agarra e puxa (dois desenhos alternados); «Era mi cuarto» o «4» dourado (ele para de puxar enquanto
// o número se lê); «Pesaba como tres hombres… el oro encima» puxa mais devagar; «Se me fue de las manos» a mão abre, ele
// afunda olhando; «Abrazado a su oro» só anéis e a mão vazia. Câmera pousada de 650,0 a 655,6 (lugar da animação pontual).
// =====================================================================================================================
const CNA: Fg = { src: "canoa-suelta", px: 628, py: WL + 0.31 * 150, d: 17.2, hp: 150 };
const T16 = 657.0;
{
  const K642: Key = kc(CN, 642.4, em(CN, CNA, 0.36, 0.4), 13.4, "io");
  const KP: Key = kc(CN, 650.0, em(CN, CNA, 0.34, 0.42), 13.7, "io");
  const cam: Key[] = [kc(CN, T15, em(CN, CNA, 0.4, 0.32), 14.0), kc(CN, 639.0, em(CN, CNA, 0.3, 0.4), 14.5, "io"), kc(CN, 639.75, em(CN, CNA, 0.3, 0.4), 14.55, "l"),
    kc(CN, 640.6, em(CN, CNA, 0.34, 0.36), 14.2, "io"), kc(CN, 641.7, em(CN, CNA, 0.34, 0.36), 14.25, "l"), K642, [644.3, K642[1], K642[2], K642[3] + 0.05, 0, "l"],
    kc(CN, 645.4, em(CN, CNA, 0.22, 0.5), 14.6, "io"), kc(CN, 647.5, em(CN, CNA, 0.28, 0.4), 14.0, "io"), kc(CN, 649.0, em(CN, CNA, 0.32, 0.42), 13.95, "l"),
    KP, [655.6, KP[1] + 3, KP[2], KP[3] + 0.08, 0, "l"], kc(CN, T16, em(CN, CNA, 0.3, 0.45), 14.3, "io")];
  const puxa: Tr = [[639.8, png("canoa-agarra")], ...alterna(640.22, 642.54, 0.42, png("canoa-agarra-2"), png("canoa-agarra")), [642.54, png("canoa-agarra-2")],
    ...alterna(644.45, 650.0, 0.7, png("canoa-agarra"), png("canoa-agarra-2")), [650.0, png("canoa-agarra-2")], [650.92, png("canoa-suelta")], [653.6, png("canoa-suelta-2")]];
  const S4 = cam3(K642);
  S.push({ a: T15, b: T16, fade: 0.3, focus: 17.2, cam,
    layers: [
      FONTE,
      ...cen(CN, true),
      fig(CN, CNA, { life: 0, shadow: false, semPop: true, swap: puxa,
        mv: (t) => ({ rot: 0.8 * Math.sin(t * 1.7) + (t > 644.45 && t < 650 ? 0.8 * Math.sin(t * 9) : 0), dy: 1.2 * kp(CN) * Math.sin(t * 1.3) }) }),
      htmlW((w, h) => <Aneis w={w} h={h} a={638.2} dur={1.6} n={3} laco />, em(CN, CNA, 0.25, 0.72), 17.1, 60, 14, { to: 650.8 }),
      htmlW((w, h) => <Aneis w={w} h={h} a={650.95} dur={1.8} n={3} laco />, em(CN, CNA, 0.25, 0.72), 17.1, 70, 16, { from: 650.9 }),
      htmlW((w, h) => <Bolhas w={w} h={h} a={651.4} b={656.5} />, em(CN, CNA, 0.25, 0.7), 17.1, 40, 12, { from: 651.4 }),
      htmlS((w, h) => <Num w={w} h={h} a={642.54} txt="4" cor={OURO} sai={644.1} />, 1560, 250, 16.9, 210, 210, S4, { from: 642.54, to: 644.45 }),
      chuvaN(cam, {}),
    ] });
}

// =====================================================================================================================
// F16 · 657,0 → 667,6 · falas 77–78 · a mesma água, mais aberta: «El oro no se come. No te abriga.» Tochtli na canoa, na
// chuva, tremendo; «y ellos se morían abrazados a él» a câmera desce aos anéis; «Esa noche pensamos que habíamos ganado»
// ele ergue o remo, a câmera sobe às canoas com tochas e à cidade; «Luego llegó» mergulho na água → o bairro.
// =====================================================================================================================
const T17 = 667.6;
const CB: Cena = { n: "barrio-enfermos", Hs: 1400 };
const ENF: Fg = { src: "enfermos-esteras", px: 470, py: 772, d: 8.95, hp: 215 };
const BAN: Fg = { src: "bano-enfermo", px: 1150, py: 812, d: 5.85, hp: 285 };
{
  const AGUA = Wp(CN, 720, 575, 17.2);
  const K666 = kc(CN, 666.7, [AGUA[0], AGUA[1] - 10], 12.5, "io");
  const cam: Key[] = [kc(CN, T16, em(CN, CAN, 0.42, 0.3), 13.0), kc(CN, 658.6, em(CN, CAN, 0.42, 0.28), 13.4, "l"), kc(CN, 660.1, em(CN, CAN, 0.43, 0.25), 13.9, "io"),
    kc(CN, 661.2, em(CN, CAN, 0.43, 0.26), 14.0, "l"), kc(CN, 662.4, Wp(CN, 560, 556, 17.2), 13.4, "io"), kc(CN, 663.5, Wp(CN, 560, 556, 17.2), 13.5, "l"),
    kc(CN, 664.9, Wp(CN, 700, 430, 17.4), 1.3, "io"), kc(CN, 665.9, Wp(CN, 740, 420, 17.4), 1.6, "l"), K666];
  S.push({ a: T16, b: T17, fade: 0.35, focus: (t) => (t < 664.2 || t > 666.2 ? 17.3 : 9.0), cam: [...cam, ...merg(666.75, T17 - U, cam3(K666), AGUA, 17.15, 110, CB.Hs)],
    layers: [
      ...cen(CN, true),
      fig(CN, { ...CAN, src: "tochtli-canoa-2" }, { life: 0, mv: soma(remo(3), (t) => ({ rot: t > 659.9 && t < 661.0 ? 1.4 * Math.sin(t * 31) : 0 })),
        swap: [[659.0, png("tochtli-canoa")], [661.4, png("tochtli-canoa-2")], [663.9, png("tochtli-canoa")], [666.4, png("tochtli-canoa-2")]] }),
      htmlW((w, h) => <Aneis w={w} h={h} a={657.0} dur={2.0} n={3} laco />, Wp(CN, 560, 556, 17.2), 17.1, 120, 26),
      htmlW((w, h) => <Bolhas w={w} h={h} a={661.5} b={664.5} />, Wp(CN, 560, 554, 17.2), 17.1, 60, 18, { from: 661.5, to: 664.5 }),
      portalW(AGUA, 17.15, 110, (w, h) => <Portal w={w} h={h} c={CB} figs={[ENF, BAN]} t0={666.55} t1={T17 - U} rx={40} ry={24} borda={BORDA_AGUA} />, { from: 666.55 }),
      chuvaN([...cam, ...merg(666.75, T17 - U, cam3(K666), AGUA, 17.15, 110, CB.Hs)], { to: 667.3 }),
    ] });
}

// =====================================================================================================================
// F17 · 667,6 → 685,15 · falas 79–81 · o bairro na manhã cinza: «la enfermedad» fumaça e silêncio; «Granos…» os doentes
// nas esteiras de longe (a mulher põe o pano molhado, dá água na cuia); «Los viejos nunca habían visto nada igual»;
// «Nos bañábamos una y otra vez» no degrau do canal, a mulher despeja água na cabeça do doente (dois desenhos, uma e outra
// vez); «Y morían más.» a câmera recua devagar.
// =====================================================================================================================
S.push({ a: T17, b: 685.15, fade: 0, focus: (t) => (t < 678 ? 8.95 : 5.9), atmos: { poeira: 5, seed: 80 },
  cam: [kc(CB, T17 - U, [0, 0], 0), kc(CB, 669.2, Wp(CB, 560, 640, 9.1), 0.8, "io"), kc(CB, 670.9, em(CB, ENF, 0.4, 0.45), 1.8, "io"),
    kc(CB, 672.4, em(CB, ENF, 0.2, 0.25), 3.3, "io"), kc(CB, 674.0, em(CB, ENF, 0.22, 0.26), 3.4, "l"), kc(CB, 675.4, em(CB, ENF, 0.62, 0.45), 2.6, "io"),
    kc(CB, 677.4, em(CB, ENF, 0.75, 0.45), 2.7, "l"), kc(CB, 678.95, em(CB, BAN, 0.42, 0.3), 2.6, "io"), kc(CB, 681.0, em(CB, BAN, 0.42, 0.32), 2.75, "l"),
    kc(CB, 683.3, Wp(CB, 820, 640, 9.1), 1.0, "io"), kc(CB, 685.15, Wp(CB, 800, 630, 9.1), 0.9, "l")],
  layers: [
    ...cen(CB, true),
    // sombra de contato sob as esteiras (crítico: pareciam coladas por cima do chão; a franja clara do recorte foi limpa)
    htmlC(CB, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,12,6,.72), rgba(20,12,6,.3) 50%, rgba(20,12,6,0) 72%)" }} />, ENF.px + 40, ENF.py - 10, ENF.d + 0.02, 340, 50),
    fig(CB, ENF, { life: 0, mv: vida(2, 0.4), swap: [[669.6, png("enfermos-esteras-2")], [671.6, png("enfermos-esteras")], [673.3, png("enfermos-esteras-2")],
      [675.6, png("enfermos-esteras")], [677.7, png("enfermos-esteras-2")], [680.0, png("enfermos-esteras")], [682.4, png("enfermos-esteras-2")], [684.6, png("enfermos-esteras")]] }),
    fig(CB, BAN, { life: 0, mv: soma(vida(4, 0.5), (t) => ({ rot: t > 682.9 ? 0.8 * Math.sin(t * 23) * lin(t, 682.9, 683.3) : 0 })),
      swap: [...alterna(T17, 678.8, 1.6, png("bano-enfermo"), png("bano-enfermo-2")), ...alterna(678.8, 685.2, 1.05, png("bano-enfermo-2"), png("bano-enfermo"))] }),
  ] });

// F18 · 685,15 → 690,9 · «Ellos mismos lo dicen: que como no la conocíamos, nos lavábamos mucho,» na sala de 1561: o
// velho comenta; na mesa do frei, a ilustração do livro XII do Códice Florentino (os doentes nas esteiras) como papel
S.push({ a: 685.15, b: 690.6, fade: 0, focus: 9.0,
  cam: [kl(685.15, [mid(VF, FF)[0] - 20, mid(VF, FF)[1] + 50], 3.0), kl(686.1, [PAPF[0], PAPF[1] + 30], 5.4, "io"), kl(689.3, [PAPF[0] + 2, PAPF[1] + 28], 5.5, "l"),
    kl(690.0, [VF[0] + 30, VF[1] + 24], 5.6, "io"), kl(690.6, [VF[0] + 32, VF[1] + 25], 5.65, "l")],
  layers: sala({ a: 685.15, vie: [[0, "viejo-habla"], [687.4, "viejo-encoge"], [689.9, "viejo-inclina"]], fra: [[0, "sahagun-escribe"], [686.7, "sahagun-escribe-3"], [689.0, "sahagun-escribe-2"]],
    esc: [[0, "escriba-2"], [687.8, "escriba"], [690.0, "escriba-3"]], escreveFra: (t) => t < 686.6 || (t > 687.2 && t < 688.9),
    extra: [htmlC(CS, (w, h) => <Papel w={w} h={h} s="codice-florentino-viruela" a={685.5} sai={689.9} />, 668, 432, 9.0, 152, 116, { from: 685.5, to: 690.25 })] }) });

// =====================================================================================================================
// F19 · 690,9 → 705,4 · falas 82 (2)–83 · corte seco de volta ao bairro: as esteiras vazias («se murió tanta gente»);
// «Xóchitl iba de casa en casa con su cántaro» ela acena na porta; «bañando a los niños» no degrau, despeja água numa
// criança na bacia (dois desenhos); «Yo le decía que no fuera» Tochtli pede com as mãos; «Ella me contestaba» ela, de
// cântaro no quadril, olha para ele e ergue o dedo: «El agua lo cura todo, Conejo» (pousa e segura); mergulho no cântaro.
// =====================================================================================================================
const T20 = 705.4;
const CZ: Cena = { n: "temazcal", Hs: 1400 };
{
  const XC1: Fg = { src: "xochitl-cantaro-2", px: 250, py: 702, d: 8.95, hp: 240 };
  const XBA: Fg = { src: "xochitl-bana", px: 1090, py: 838, d: 5.85, hp: 225 };
  const TPI: Fg = { src: "tochtli-pide", px: 720, py: 868, d: 5.85, hp: 330 };
  const XC2: Fg = { src: "xochitl-cantaro-2", px: 1000, py: 850, d: 5.85, hp: 315, flip: true };
  const K704 = kc(CB, 704.7, em(CB, XC2, 0.55, 0.22), 3.3, "l");
  const CANT = em(CB, XC2, 0.2, 0.47), dP = XC2.d - 0.05;
  const cam: Key[] = [kc(CB, 690.6, Wp(CB, 330, 650, 9.1), 1.7), kc(CB, 692.6, Wp(CB, 300, 640, 9.1), 2.0, "l"), kc(CB, 694.4, em(CB, XC1, 0.5, 0.32), 3.0, "io"),
    kc(CB, 696.3, em(CB, XC1, 0.5, 0.33), 3.1, "l"), kc(CB, 697.4, em(CB, XBA, 0.6, 0.42), 2.9, "io"), kc(CB, 698.6, em(CB, XBA, 0.6, 0.42), 3.0, "l"),
    kc(CB, 699.5, em(CB, TPI, 0.62, 0.25), 2.8, "io"), kc(CB, 700.5, em(CB, TPI, 0.62, 0.25), 2.85, "l"), kc(CB, 701.6, mid(em(CB, TPI, 0.6, 0.25), em(CB, XC2, 0.5, 0.22)), 2.2, "io"),
    kc(CB, 702.65, em(CB, XC2, 0.55, 0.22), 3.2, "io"), K704, ...merg(704.8, T20 - U, cam3(K704), CANT, dP, 50, CZ.Hs)];
  S.push({ a: 690.6, b: T20, fade: 0, focus: (t) => (t < 697 ? 8.95 : 5.9), atmos: { poeira: 4, seed: 83 }, cam,
    layers: [
      ...cen(CB),
      fig(CB, XC1, { life: 0, from: 693.3, to: 697.0, mv: soma(vida(1, 1.2), (t) => ({ rot: 2.5 * Math.sin(t * 5) })) }),
      fig(CB, XBA, { life: 0, from: 696.6, to: 700.6, semPop: true, swap: alterna(696.6, 700.6, 0.85, png("xochitl-bana-2"), png("xochitl-bana")) }),
      fig(CB, TPI, { life: 0, from: 697.6, mv: vida(3, 0.9), swap: [[699.9, png("tochtli-pide-2")], [702.9, png("tochtli-pide")]] }),
      fig(CB, XC2, { life: 0, from: 700.6, mv: vida(5, 0.7), swap: [[702.55, png("xochitl-cantaro")]] }),
      portalW(CANT, dP, 50, (w, h) => <Portal w={w} h={h} c={CZ} figs={[]} t0={704.8} t1={T20 - U} rx={28} ry={30} borda={BORDA_AGUA} />, { from: 704.8 }),
    ] });
}

// =====================================================================================================================
// F20 · 705,4 → 722,5 · falas 84–86 · o temazcal à noite: «Se enfermó en otoño.» o fogo da fornalha; «Ardía.» clarão
// (impacto); «Yo la cargué hasta el temazcal» Tochtli entra com ela no colo (dois desenhos do passo); «la bañé con el agua
// de su cántaro» na esteira, despeja e enxuga (dois desenhos); «El mismo de las flores» pousa no cântaro no chão.
// (A foto antiga do temazcal entra por cima em 710,4–712,9: a troca do colo para a esteira acontece debaixo dela.)
// =====================================================================================================================
const T21 = 722.5;
const CXO: Fg = { src: "tochtli-carga-xochitl", px: 0, py: 872, d: 5.85, hp: 520 };
const xX: Cm = [[708.7, 80], [711.9, 560]];
const TBX: Fg = { src: "tochtli-bana-xochitl", px: 800, py: 880, d: 5.85, hp: 420 };
const FORNO = Wp(CZ, 1197, 560, 18.0), PORTA = Wp(CZ, 722, 630, 12.5);
{
  S.push({ a: T20, b: T21, fade: 0, focus: (t) => (t < 708.5 ? 18.0 : 5.9), hits: [707.36], atmos: { poeira: 6, seed: 85 },
    cam: [kc(CZ, T20 - U, [0, 0], 0), kc(CZ, 706.8, [FORNO[0] - 60, FORNO[1]], 3.0, "io"), kc(CZ, 707.36, [FORNO[0] - 50, FORNO[1]], 3.3, "o"), kc(CZ, 708.4, [FORNO[0] - 40, FORNO[1] + 10], 3.4, "l"),
      kc(CZ, 709.6, emT(CZ, CXO, xX, 709.6, 0.5, 0.3), 1.8, "io"), kc(CZ, 711.2, emT(CZ, CXO, xX, 711.2, 0.5, 0.3), 1.9, "l"),
      kc(CZ, 712.6, em(CZ, TBX, 0.42, 0.42), 2.6, "io"), kc(CZ, 713.6, em(CZ, TBX, 0.38, 0.4), 3.0, "io"), kc(CZ, 715.0, em(CZ, TBX, 0.38, 0.42), 3.05, "l"),
      kc(CZ, 715.9, em(CZ, TBX, 0.62, 0.5), 2.8, "io"), kc(CZ, 717.4, em(CZ, TBX, 0.62, 0.51), 2.85, "l"), kc(CZ, 718.5, em(CZ, TBX, 0.4, 0.35), 3.4, "io"),
      kc(CZ, 721.6, em(CZ, TBX, 0.4, 0.36), 3.55, "l"), kc(CZ, T21, em(CZ, TBX, 0.4, 0.4), 3.4, "l")],
    layers: [
      ...cen(CZ, true),
      htmlW((w, h) => <Brilho w={w} h={h} cor="rgba(255,150,50,.85)" a={() => 0.55} soco={707.36} />, FORNO, 17.9, 260, 260),
      htmlW((w, h) => <Vapor w={w} h={h} />, [PORTA[0], PORTA[1] - 40], 12.4, 140, 220),
      fig(CZ, CXO, { life: 0, from: 708.6, to: 712.0, semPop: true, swap: ciclo(xX, 0.42, png("tochtli-carga-xochitl"), png("tochtli-carga-xochitl-2")), mv: anda(CZ, xX, 5, 7.3, 1.0) }),
      fig(CZ, TBX, { life: 0, from: 712.0, shadow: false, mv: vida(2, 0.4),
        swap: [[712.0, png("tochtli-bana-xochitl")], [713.4, png("tochtli-bana-xochitl-2")], [714.6, png("tochtli-bana-xochitl")], [715.6, png("tochtli-bana-xochitl-2")],
          [718.1, png("tochtli-bana-xochitl")], [720.2, png("tochtli-bana-xochitl-2")]] }),
    ] });
}

// F21 · 722,2 → 728,4 · fala 87 · a madrugada, em silêncio: o vulto coberto pela manta de flores na esteira, só a trança
// com o cordão vermelho escapando; Tochtli sentado com a mão na manta; o cântaro tombado no chão. «la de las flores por
// dentro» ele solta a mão e abraça os joelhos. Mergulho no vapor da portinha → o palácio.
const T22 = 728.4;
const CP3: Cena = { n: "palacio-axayacatl", Hs: 1400 };
const GW26a: Fg = { src: "guerreros-mercado", px: 330, py: 884, d: 7.95, hp: 400 };
const GW26b: Fg = { src: "guerreros-mercado", px: 1220, py: 890, d: 7.95, hp: 400, flip: true };
{
  const VEL: Fg = { src: "vela-madrugada", px: 800, py: 884, d: 5.85, hp: 300 };
  const OBJ: Fg = { src: "obj-cantaro-caido", px: 1150, py: 892, d: 5.83, hp: 92 };
  const K727 = kc(CZ, 727.55, [PORTA[0], PORTA[1] - 10], 4.0, "io");
  S.push({ a: 722.2, b: T22, fade: 0.6, focus: (t) => (t < 727 ? 5.9 : 12.5), tone: "brightness(1.1) saturate(0.78) contrast(0.92)",
    cam: [kc(CZ, 722.2, Wp(CZ, 800, 740, 6.0), 1.7), kc(CZ, 724.3, em(CZ, VEL, 0.5, 0.5), 2.6, "io"), kc(CZ, 726.3, em(CZ, VEL, 0.35, 0.58), 3.0, "io"),
      kc(CZ, 727.0, em(CZ, VEL, 0.35, 0.58), 3.05, "l"), K727, ...merg(727.6, T22 - U, cam3(K727), PORTA, 12.45, 70, CP3.Hs)],
    layers: [
      ...cen(CZ, true),
      htmlW((w, h) => <Brilho w={w} h={h} cor="rgba(255,140,60,.6)" a={() => 0.25} />, FORNO, 17.9, 200, 200),
      htmlW((w, h) => <Vapor w={w} h={h} forca={0.55} />, [PORTA[0], PORTA[1] - 40], 12.4, 140, 220),
      fig(CZ, OBJ, { life: 0, shadow: false }),
      fig(CZ, VEL, { life: 0, shadow: false, swap: [[725.3, png("vela-madrugada-2")]], mv: (t) => ({ rot: t > 725.3 ? 0.4 * Math.sin(t * 2) : 0 }) }),
      portalW(PORTA, 12.45, 70, (w, h) => <Portal w={w} h={h} c={CP3} figs={[GW26a, GW26b]} t0={727.6} t1={T22 - U} rx={30} ry={38} borda={BORDA_FUMO} />, { from: 727.6 }),
    ] });
}

// =====================================================================================================================
// F22 · 728,4 → 739,2 · fala 88 · o palácio, luz de luto: «Dicen que la misma enfermedad se llevó al rey…» o assento
// vazio no estrado, guardas na frente; «Pusieron en su lugar a Cuauhtémoc» a câmera atravessa o pátio e ele aparece
// sentado (boneco, não retrato): inclina, depois ergue a mão dando ordem. Mergulho na fumaça do braseiro → o lago.
// =====================================================================================================================
const T23 = 739.2;
const CL: Cena = { n: "lago-bergantins", Hs: 1400 };
{
  const CUA: Fg = { src: "cuauhtemoc", px: 768, py: 540, d: 32.4, hp: 122 };
  const FUMO = Wp(CP3, 1046, 400, 32.5);
  const K738 = kc(CP3, 738.1, em(CP3, CUA, 0.55, 0.3), 21.0, "l");
  S.push({ a: T22, b: T23, fade: 0, focus: (t) => (t < 730 ? 8 : 32.4), tone: "saturate(0.8) brightness(0.95)", atmos: { poeira: 8, seed: 88 },
    cam: [kc(CP3, T22 - U, [0, 0], 0), kc(CP3, 730.4, Wp(CP3, 768, 520, 32.5), 5.0, "io"), kc(CP3, 732.9, Wp(CP3, 768, 515, 32.5), 8.0, "l"),
      kc(CP3, 734.7, em(CP3, CUA, 0.5, 0.4), 14.0, "io"), kc(CP3, 735.8, em(CP3, CUA, 0.5, 0.33), 19.0, "io"), K738,
      ...merg(738.15, T23 - U, cam3(K738), FUMO, 32.45, 60, CL.Hs)],
    layers: [
      ...cen(CP3, true),
      htmlW((w, h) => <Vapor w={w} h={h} forca={0.7} />, [FUMO[0], FUMO[1] + 40], 32.45, 90, 160),
      fig(CP3, CUA, { life: 0, from: 734.0, mv: (t) => ({ o: lin(t, 734.0, 734.5), rot: 0.6 * Math.sin(t * 2.3) }),
        swap: [[736.2, png("cuauhtemoc-3")], [737.85, png("cuauhtemoc-2")]] }),
      fig(CP3, GW26a, { life: 0, mv: vida(1, 0.7), swap: alterna(T22, 734.0, 1.5, png("guerreros-mercado"), png("guerreros-mercado-2")) }),
      fig(CP3, GW26b, { life: 0, mv: vida(4, 0.7), swap: alterna(T22 + 0.7, 734.0, 1.5, png("guerreros-mercado"), png("guerreros-mercado-2")) }),
      portalW(FUMO, 32.45, 60, (w, h) => <Portal w={w} h={h} c={CL} figs={[]} t0={738.15} t1={T23 - U} rx={30} ry={36} borda={BORDA_FUMO} />, { from: 738.15 }),
    ] });
}

// =====================================================================================================================
// F23 · 739,2 → T_G · falas 89–90 · o lago na primavera: «los extranjeros volvieron con barcos para el lago» dois
// bergantins remando para a cidade (remos em duas fases); «miles de enemigos nuestros caminando a su lado» a fila de
// aliados deles pela margem da frente; «Yo ya no tenía con quién volver a casa…» Tochtli sozinho na margem, abraçado à
// manta de flores dobrada; «Pero lo seguía queriendo» ergue a cabeça; «no entiendo de mí» baixa. Mergulho na água do
// lago → a margem à noite (costura com G).
// =====================================================================================================================
{
  const BG1: Fg = { src: "bergantin", px: 0, py: 0, d: 8.4, hp: 220 };
  const BG2: Fg = { src: "bergantin", px: 0, py: 0, d: 17.9, hp: 110 };
  const xG1: Cm = [[T23, 1240], [T_G, 1000]], xG2_: Cm = [[T23, 900], [T_G, 790]];
  // bergantim com a linha d'água fixa em 0,80 da peça (os remos entram na água por baixo dela), andando pelo caminho P
  const barco = (f: Fg, wlPy: number, P: Cm, t0: number, per: number, k: number): Layer => {
    const hw = (f.hp * kp(CL) * f.d) / F, ww = hw * asp(f.src), [x0, y0] = Wp(CL, 0, wlPy, f.d);
    return htmlW((w, h) => <Afunda w={w} h={h} src={f.src} wl={0.86} sink={() => 0} troca={alterna(t0, T_G, per, "bergantin", "bergantin-2")} />,
      [x0, y0 - 0.3 * hw], f.d, ww, hw, { mv: (t) => ({ dx: px_(t, P) * kp(CL), dy: 1.4 * Math.sin(t * k), rot: 0.5 * Math.sin(t * k) }) });
  };
  const B1: Fg = { ...BG1, py: 690 + 0.2 * BG1.hp };
  const TOL: Fg = { src: "tochtli-lago", px: 250, py: 1004, d: 5.8, hp: 440, flip: true };
  // a fila dos aliados deles corre pela margem POR TRÁS dele (mais fundo) e sai à direita antes de a câmera pousar nele
  const xM: Cm[] = [0, 1, 2, 3].map((i) => [[743.3 + 0.28 * i, -250 - 230 * i], [747.2 + 0.28 * i, 1600]] as Cm);
  const MAR: Fg = { src: "tlax-huye", px: 0, py: 968, d: 5.88, hp: 360, flip: true };
  const AGUA = Wp(CL, 690, 840, 8.45);
  const K754 = kc(CL, 754.4, [AGUA[0] - 10, AGUA[1] - 30], 2.6, "io");
  const cam: Key[] = [kc(CL, T23 - U, [0, 0], 0), kc(CL, 740.6, Wp(CL, 900, 580, 17.9), 1.6, "io"), kc(CL, 742.4, emT(CL, B1, xG1, 742.4, 0.4, 0.45), 6.5, "io"),
    kc(CL, 743.4, emT(CL, B1, xG1, 743.4, 0.4, 0.45), 6.7, "l"), kc(CL, 744.8, Wp(CL, 430, 830, 6.0), 2.2, "io"), kc(CL, 746.9, Wp(CL, 420, 830, 6.0), 2.25, "l"),
    kc(CL, 748.0, em(CL, TOL, 0.5, 0.3), 2.6, "io"), kc(CL, 750.4, em(CL, TOL, 0.5, 0.2), 2.7, "io"), kc(CL, 752.6, em(CL, TOL, 0.5, 0.22), 2.8, "l"),
    kc(CL, 753.7, [AGUA[0] - 60, AGUA[1] - 60], 2.2, "io"), K754, ...merg(754.5, T_G - U, cam3(K754), AGUA, 8.4, 120, 1400)];
  S.push({ a: T23, b: T_G, fade: 0, focus: (t) => (t < 744 ? 8.4 : 6.0), atmos: { poeira: 6, seed: 89, raios: { x: 0.8, ang: 12, forca: 0.25 } }, cam,
    layers: [
      ...cen(CL, true),
      barco(BG2, 575, xG2_, T23 + 0.2, 0.55, 1.4),
      barco(BG1, 690, xG1, T23, 0.5, 1.2),
      ...xM.map((P, i) => fig(CL, MAR, { life: 0, from: 743.3, to: 748.4, semPop: true, swap: ciclo(P, 0.36 + 0.03 * i, png("tlax-huye"), png("tlax-huye-2")), mv: anda(CL, P, 6, 8 + i * 0.4) })),
      fig(CL, TOL, { life: 0, from: 744.0, mv: vida(2, 0.6), swap: [[746.3, png("tochtli-lago-2")], [748.2, png("tochtli-lago")], [750.42, png("tochtli-lago-2")], [752.7, png("tochtli-lago")]] }),
      portalW(AGUA, 8.4, 120, (w, h) => <Portal w={w} h={h} c={{ n: "orilla-noche", Hs: 1400 }} figs={[]} t0={754.5} t1={T_G - U} rx={40} ry={24} borda={BORDA_AGUA} />, { from: 754.5 }),
    ] });
}

export const SHOTS_F: Shot[] = S;
